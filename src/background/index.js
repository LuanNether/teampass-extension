// Background único para os dois navegadores.
// Chromium: roda como service worker (pode ser encerrado a qualquer momento).
// Firefox: roda como event page (background.scripts).
// Por isso nenhum estado essencial fica só em memória: o token e as credenciais
// capturadas vivem em storage.session (memória do navegador, apagada ao fechá-lo).

import browser from '../shared/browser.js';
import { getSettings } from '../shared/settings.js';
import { hostMatches, hostOf, isInjectableUrl, isSecurePageUrl, normalizeServerUrl, originPattern } from '../shared/url.js';
import { decideCapture } from '../shared/match.js';
import { fillCredentials } from '../inject/fill.js';
import {
  TeamPassClient,
  TeamPassError,
  customFieldsOf,
  decodeJwtExpiry,
  describeAuthFailure,
  normalizeItem,
  privateKeyOf,
  searchItems,
  secretOf,
} from './teampass.js';

const SESSION_KEY = 'tpSession';
// Opção "Manter conectado até fechar o navegador": credenciais só em storage.session
// (memória do navegador, nunca em disco, apagada ao fechá-lo) para refazer o login
// quando o token do TeamPass vence.
const KEEP_KEY = 'tpKeep';
const RENEW_BEFORE_MS = 60_000;
const PENDING_PREFIX = 'pending:';
// Item usado há pouco em cada aba (só o id e a página, nunca a senha).
const USED_PREFIX = 'used:';
const USED_TTL_MS = 10 * 60_000;
const LOCK_ALARM = 'teampass-autolock';
const CLIPBOARD_ALARM = 'teampass-clear-clipboard';
const CLIPBOARD_KEY = 'tpClipboardClearAt';
const CLIPBOARD_CLEAR_MS = 30_000;
const CACHE_TTL_MS = 60_000;
const PENDING_TTL_MS = 3 * 60_000;
// Itens do site consultados um a um para saber se têm chave privada.
const KEY_LOOKUP_LIMIT = 5;
const DEFAULT_TOKEN_LIFETIME_MS = 60 * 60_000;
const CONTENT_SCRIPT_ID = 'teampass-page-integration';
/* global __TARGET__ */
export const PAGE_ORIGINS = ['https://*/*', 'http://*/*'];

let cache = null; // { at, token, folders, items } — só metadados, nunca senhas

class UserError extends Error {
  constructor(message, code = 'user', extra = {}) {
    super(message);
    this.code = code;
    Object.assign(this, extra);
  }
}

// ---------- Sessão ----------

async function readSession() {
  const { [SESSION_KEY]: session } = await browser.storage.session.get(SESSION_KEY);
  if (!session) return null;
  if (Date.now() >= session.lockAt) {
    if (session.keepAlive) return reauthenticate();
    await lock();
    return null;
  }
  return session;
}

async function touch(session) {
  if (session.keepAlive) {
    // Sem bloqueio por inatividade: renova o token um pouco antes de vencer.
    session.lockAt = Math.max(Date.now() + 30_000, session.tokenExpiresAt - RENEW_BEFORE_MS);
  } else {
    const settings = await getSettings();
    const idleMs = Math.max(1, Number(settings.autoLockMinutes) || 15) * 60_000;
    session.lockAt = Math.min(Date.now() + idleMs, session.tokenExpiresAt);
  }
  await browser.storage.session.set({ [SESSION_KEY]: session });
  await browser.alarms.create(LOCK_ALARM, { when: session.lockAt });
}

async function startSession({ serverUrl, login: user, password, apiKey, keepAlive }) {
  const client = new TeamPassClient({ baseUrl: serverUrl });
  const token = await client.authorize({ login: user, password, apikey: apiKey });
  const tokenExpiresAt = decodeJwtExpiry(token) ?? Date.now() + DEFAULT_TOKEN_LIFETIME_MS;
  const session = { token, serverUrl, login: user, tokenExpiresAt, lockAt: tokenExpiresAt, keepAlive: Boolean(keepAlive) };
  if (keepAlive) await browser.storage.session.set({ [KEEP_KEY]: { login: user, password } });
  else await browser.storage.session.remove(KEEP_KEY);
  await touch(session);
  invalidate();
  return session;
}

// Refaz o login com as credenciais da sessão. Uma única tentativa por vez.
let renewing = null;
function reauthenticate() {
  renewing ??= (async () => {
    try {
      const { [KEEP_KEY]: keep } = await browser.storage.session.get(KEEP_KEY);
      const settings = await getSettings();
      if (!keep || !settings.keepAlive || !settings.serverUrl || !settings.apiKey) {
        await lock();
        return null;
      }
      return await startSession({
        serverUrl: normalizeServerUrl(settings.serverUrl),
        login: keep.login,
        password: keep.password,
        apiKey: settings.apiKey,
        keepAlive: true,
      });
    } catch (err) {
      // Senha trocada ou chave revogada: encerra. Falha de rede: mantém e tenta depois.
      if (err instanceof TeamPassError && err.code === 'auth') {
        await lock();
        return null;
      }
      throw err;
    } finally {
      renewing = null;
    }
  })();
  return renewing;
}

async function lock() {
  cache = null;
  const all = await browser.storage.session.get(null);
  await browser.storage.session.remove([SESSION_KEY, KEEP_KEY, ...Object.keys(all).filter((k) => k.startsWith(PENDING_PREFIX) || k.startsWith(USED_PREFIX))]);
  await browser.alarms.clear(LOCK_ALARM);
  await browser.action.setBadgeText({ text: '' });
}

async function requireSession() {
  const session = await readSession();
  if (!session) throw new UserError('Sessão bloqueada. Entre novamente.', 'locked');
  await touch(session);
  return session;
}

async function withClient(fn) {
  let session = await requireSession();
  const client = new TeamPassClient({ baseUrl: session.serverUrl });
  try {
    try {
      return await fn(client, session.token, session);
    } catch (err) {
      // Token recusado antes da hora (ex.: servidor reiniciado): renova e repete uma vez.
      if (!(err instanceof TeamPassError && err.code === 'auth' && session.keepAlive)) throw err;
      session = await reauthenticate();
      if (!session) throw err;
      return await fn(client, session.token, session);
    }
  } catch (err) {
    if (err instanceof TeamPassError && err.code === 'auth') {
      await lock();
      throw new UserError('A sessão no TeamPass expirou. Entre novamente.', 'locked');
    }
    if (err instanceof TeamPassError && err.code === 'forbidden') {
      throw new UserError(`O TeamPass recusou a operação (sem permissão): ${err.detail || err.message}`, 'forbidden');
    }
    throw err;
  }
}

async function hasHostPermission(serverUrl) {
  return browser.permissions.contains({ origins: [originPattern(serverUrl)] });
}

function itemWebUrl(serverUrl, item) {
  const url = new URL(`${serverUrl}/index.php`);
  url.searchParams.set('page', 'items');
  if (item.folderId) url.searchParams.set('group', String(item.folderId));
  url.searchParams.set('id', String(item.id));
  return url.toString();
}

// ---------- Cache de pastas e itens (metadados) ----------

async function loadData(client, token, { force = false } = {}) {
  if (!force && cache && cache.token === token && Date.now() - cache.at < CACHE_TTL_MS) return cache;
  const folders = await client.listFolders(token);
  const items = await client.allItems(token, folders);
  cache = { at: Date.now(), token, folders, items };
  return cache;
}

function invalidate() {
  cache = null;
}

// ---------- Operações da interface (popup/opções) ----------

async function status() {
  const settings = await getSettings();
  const session = await readSession();
  let permission = false;
  if (settings.serverUrl) {
    try {
      permission = await hasHostPermission(normalizeServerUrl(settings.serverUrl));
    } catch {
      permission = false;
    }
  }
  return {
    configured: Boolean(settings.serverUrl && settings.apiKey),
    permission,
    unlocked: Boolean(session),
    login: session?.login || settings.login,
    serverUrl: settings.serverUrl,
    lockAt: session?.lockAt ?? null,
    keepAlive: Boolean(session?.keepAlive),
    pageIntegration: Boolean(settings.pageIntegration),
  };
}

async function login({ login: user, password }) {
  const settings = await getSettings();
  if (!settings.serverUrl || !settings.apiKey) {
    throw new UserError('Configure a URL do TeamPass e a chave de API nas opções.', 'config');
  }
  if (!user || !password) throw new UserError('Informe usuário e senha.');
  const serverUrl = normalizeServerUrl(settings.serverUrl);
  if (!(await hasHostPermission(serverUrl))) {
    throw new UserError('A extensão ainda não tem permissão para acessar o servidor TeamPass. Abra as opções e conceda o acesso.', 'permission');
  }

  try {
    await startSession({ serverUrl, login: user, password, apiKey: settings.apiKey, keepAlive: settings.keepAlive });
  } catch (err) {
    if (err instanceof TeamPassError && err.code === 'auth') throw new UserError(describeAuthFailure(err.detail), 'auth');
    if (err instanceof TeamPassError && err.status === 404 && /api usage is not allowed/i.test(err.detail)) {
      throw new UserError('A API está desativada no TeamPass (Administração → API).', 'config');
    }
    throw err;
  }

  await browser.storage.local.set({ login: user });
  return status();
}

async function folders() {
  return withClient(async (client, token) => {
    const data = await loadData(client, token);
    const counts = new Map();
    for (const item of data.items) counts.set(item.folderId, (counts.get(item.folderId) || 0) + 1);
    return data.folders.map((f) => ({ ...f, count: counts.get(f.id) || 0 }));
  });
}

async function itemsInFolder({ folderId }) {
  return withClient(async (client, token) => {
    const data = await loadData(client, token);
    return data.items.filter((i) => i.folderId === Number(folderId)).sort((a, b) => a.label.localeCompare(b.label));
  });
}

async function itemsForUrl({ url, tabId }) {
  if (!url || !isInjectableUrl(url)) return [];
  const items = await withClient((client, token) =>
    client.itemsForUrl(token, url, { loadAll: async () => (await loadData(client, token)).items }),
  );
  if (Number.isInteger(tabId)) await updateBadge(tabId, items.length);
  return items;
}

// Aba "Este site": a busca por URL da API não informa os campos personalizados.
async function siteItems({ url, tabId }) {
  const items = await itemsForUrl({ url, tabId });
  if (!items.length) return items;
  return withClient(async (client, token) => {
    const known = cache && cache.token === token ? new Map(cache.items.map((i) => [i.id, i.hasPrivateKey])) : new Map();
    return Promise.all(
      items.map(async (item, index) => {
        if (item.hasPrivateKey) return item;
        if (known.has(item.id)) return { ...item, hasPrivateKey: known.get(item.id) };
        if (index >= KEY_LOOKUP_LIMIT) return item;
        try {
          return { ...item, hasPrivateKey: privateKeyOf(await client.getItem(token, item.id)) !== '' };
        } catch (err) {
          if (err instanceof TeamPassError && err.code === 'auth') throw err;
          return item; // sem o botão da chave, o resto continua funcionando
        }
      }),
    );
  });
}

async function search({ query }) {
  return withClient(async (client, token) => searchItems((await loadData(client, token)).items, query));
}

// Item completo para a tela de detalhes/edição (inclui a senha).
async function getItem({ id }) {
  return withClient(async (client, token, session) => {
    const raw = await client.getItem(token, id);
    const item = normalizeItem(raw);
    const known = cache?.items.find((i) => i.id === item.id);
    if (known?.folder) item.folder = known.folder;
    return { ...item, password: secretOf(raw), fields: customFieldsOf(raw), webUrl: itemWebUrl(session.serverUrl, item) };
  });
}

async function getSecret({ id, field, tabId }) {
  return withClient(async (client, token) => {
    const raw = await client.getItem(token, id);
    if (field === 'password') {
      await rememberUsed(tabId, id, 'copy');
      return secretOf(raw);
    }
    if (field === 'login') return normalizeItem(raw).login;
    if (field === 'privateKey') {
      const key = privateKeyOf(raw);
      if (!key) throw new UserError('Este item não tem chave privada cadastrada.', 'nokey');
      return key;
    }
    throw new UserError('Campo inválido.');
  });
}

function validateItem(item, { partial = false } = {}) {
  if (!partial || item.label !== undefined) {
    if (!String(item.label ?? '').trim()) throw new UserError('Informe o nome do item.', 'invalid');
  }
  if (!partial || item.folderId !== undefined) {
    if (!Number(item.folderId)) throw new UserError('Escolha a pasta.', 'invalid');
  }
  if (!partial || item.password !== undefined) {
    if (!String(item.password ?? '')) throw new UserError('A senha não pode ficar vazia.', 'invalid');
  }
}

function explainSaveError(err) {
  if (err instanceof TeamPassError && (err.code === 'invalid' || err.code === 'api')) {
    const d = err.detail || err.message;
    if (/too low/i.test(d)) return new UserError('A senha não atende à complexidade exigida pela pasta. Gere uma senha mais forte.', 'invalid');
    if (/already exists/i.test(d)) return new UserError('Já existe um item com esse nome nessa pasta.', 'invalid');
    if (/not allowed in this folder/i.test(d)) return new UserError('Você não tem permissão para criar itens nessa pasta.', 'forbidden');
    return new UserError(`O TeamPass recusou os dados: ${d}`, 'invalid');
  }
  return err;
}

async function createItem({ item }) {
  validateItem(item);
  return withClient(async (client, token, session) => {
    try {
      const { id } = await client.createItem(token, item);
      await browser.storage.local.set({ lastFolderId: Number(item.folderId) });
      invalidate();
      return { id, webUrl: id ? itemWebUrl(session.serverUrl, { id, folderId: Number(item.folderId) }) : null };
    } catch (err) {
      if (err instanceof TeamPassError && err.code === 'forbidden') {
        throw new UserError('Seu usuário não tem permissão de criação na API do TeamPass (ou nessa pasta).', 'forbidden');
      }
      throw explainSaveError(err);
    }
  });
}

async function updateItem({ id, fields }) {
  validateItem(fields, { partial: true });
  return withClient(async (client, token, session) => {
    try {
      await client.updateItem(token, id, fields);
      invalidate();
      return { id };
    } catch (err) {
      if (err instanceof TeamPassError && err.code === 'update-unsupported') {
        const known = cache?.items.find((i) => i.id === Number(id)) || { id, folderId: fields.folderId };
        throw new UserError(err.message, 'update-unsupported', { webUrl: itemWebUrl(session.serverUrl, known) });
      }
      throw explainSaveError(err);
    }
  });
}

async function fill({ tabId, id, confirmed = false }) {
  const tab = await browser.tabs.get(tabId);
  if (!tab?.url || !isInjectableUrl(tab.url)) {
    throw new UserError('Esta página não permite preenchimento automático.', 'page');
  }
  return withClient(async (client, token) => {
    const raw = await client.getItem(token, id);
    const item = normalizeItem(raw);
    const warnings = [];
    if (!isSecurePageUrl(tab.url)) warnings.push('A página não usa HTTPS: a senha pode trafegar sem criptografia.');
    if (item.url && !hostMatches(tab.url, item.url)) {
      warnings.push(`O site atual não corresponde à URL cadastrada no item (${item.url}).`);
    }
    if (warnings.length && !confirmed) return { needsConfirm: true, warnings };

    const [result] = await browser.scripting.executeScript({
      target: { tabId },
      func: fillCredentials,
      args: [item.login, secretOf(raw)],
    });
    const filled = result?.result || { user: false, password: false };
    if (!filled.user && !filled.password) throw new UserError('Nenhum campo de login encontrado nesta página.', 'nofields');
    await rememberUsed(tabId, id, 'fill');
    return { filled };
  });
}

async function updateBadge(tabId, count) {
  try {
    await browser.action.setBadgeBackgroundColor({ tabId, color: '#0277bd' });
    await browser.action.setBadgeText({ tabId, text: count ? String(count) : '' });
  } catch {
    // aba fechada
  }
}

// ---------- Integração com páginas (ícone nos campos, salvar senha) ----------

export async function syncContentScripts() {
  const settings = await getSettings();
  const granted = await browser.permissions.contains({ origins: PAGE_ORIGINS });
  const wanted = Boolean(settings.pageIntegration) && granted;
  const registered = await browser.scripting.getRegisteredContentScripts({ ids: [CONTENT_SCRIPT_ID] });
  if (wanted && !registered.length) {
    await browser.scripting.registerContentScripts([
      { id: CONTENT_SCRIPT_ID, matches: PAGE_ORIGINS, js: ['/content.js'], runAt: 'document_idle', allFrames: false },
    ]);
  } else if (!wanted && registered.length) {
    await browser.scripting.unregisterContentScripts({ ids: [CONTENT_SCRIPT_ID] });
  }
  return { enabled: wanted };
}

async function pageItems(pageUrl) {
  const session = await readSession();
  if (!session) return { unlocked: false, items: [] };
  const items = await itemsForUrl({ url: pageUrl });
  return { unlocked: true, items: items.map(({ id, label, login }) => ({ id, label, login })) };
}

const pendingKey = (tabId) => `${PENDING_PREFIX}${tabId}`;

async function readPending(tabId) {
  const key = pendingKey(tabId);
  const { [key]: pending } = await browser.storage.session.get(key);
  if (!pending) return null;
  if (Date.now() - pending.at > PENDING_TTL_MS) {
    await browser.storage.session.remove(key);
    return null;
  }
  return pending;
}

const usedKey = (tabId) => `${USED_PREFIX}${tabId}`;

// Lembra qual item foi usado na aba: se o login enviado for dele, não é uma senha nova,
// mesmo que o item não tenha o endereço do site.
async function rememberUsed(tabId, id, how) {
  if (!Number.isInteger(tabId)) return;
  const tab = await browser.tabs.get(tabId).catch(() => null);
  const host = hostOf(tab?.url);
  if (host) await browser.storage.session.set({ [usedKey(tabId)]: { id: Number(id), how, host, at: Date.now() } });
}

async function readUsed(tabId, pageUrl) {
  const { [usedKey(tabId)]: used } = await browser.storage.session.get(usedKey(tabId));
  if (!used || Date.now() - used.at > USED_TTL_MS || used.host !== hostOf(pageUrl)) return null;
  return used;
}

// A página enviou um login: decide se é novo, atualização ou já conhecido.
async function capture(sender, { username, password }) {
  if (!password || !sender.tab) return { stored: false };
  if (!(await readSession())) return { stored: false, reason: 'locked' };
  const url = sender.url || sender.tab.url;
  const used = await readUsed(sender.tab.id, url);
  const { kind, target } = await withClient(async (client, token) =>
    decideCapture({
      url,
      username,
      password,
      used,
      matches: await client.itemsForUrl(token, url, { loadAll: async () => (await loadData(client, token)).items }),
      readItem: async (id) => {
        try {
          const raw = await client.getItem(token, id);
          return { ...normalizeItem(raw), password: secretOf(raw) };
        } catch (err) {
          // Item apagado ou sem acesso não impede a decisão; sessão e rede, sim.
          if (err instanceof TeamPassError && ['auth', 'network', 'timeout'].includes(err.code)) throw err;
          return null;
        }
      },
    }),
  );
  if (kind === 'known') return { stored: false, reason: 'known' };
  const pending = {
    kind,
    url,
    host: hostOf(url),
    username: username || '',
    password,
    itemId: target?.id ?? null,
    itemLabel: target?.label ?? '',
    at: Date.now(),
  };
  await browser.storage.session.set({ [pendingKey(sender.tab.id)]: pending });
  // A consulta ao TeamPass pode terminar depois que a próxima página já carregou
  // (comum no Firefox): avisa a aba para mostrar a oferta. Erros = página trocando.
  notifyPending(sender.tab.id);
  return { stored: true };
}

function notifyPending(tabId) {
  for (const delay of [0, 1500, 4000]) {
    setTimeout(() => browser.tabs.sendMessage(tabId, { type: 'cs:showPending' }, { frameId: 0 }).catch(() => {}), delay);
  }
}

async function pendingForPage(sender) {
  const pending = await readPending(sender.tab.id);
  if (!pending || !hostMatches(sender.url || sender.tab.url, pending.url)) return null;
  const { lastFolderId } = await browser.storage.local.get('lastFolderId');
  let folderList = [];
  if (pending.kind === 'new') {
    folderList = (await folders()).filter((f) => f.visible).map(({ id, path }) => ({ id, path }));
  }
  const { password, ...safe } = pending;
  return { ...safe, folders: folderList, lastFolderId: lastFolderId ?? null };
}

async function resolvePending(sender, { action, label, folderId }) {
  const key = pendingKey(sender.tab.id);
  const pending = await readPending(sender.tab.id);
  if (!pending) throw new UserError('A credencial capturada expirou.', 'expired');
  if (action === 'dismiss') {
    await browser.storage.session.remove(key);
    return { done: true };
  }
  try {
    let result;
    if (action === 'save' && pending.kind === 'new') {
      result = await createItem({
        item: {
          label: label || pending.host,
          folderId,
          login: pending.username,
          password: pending.password,
          url: new URL(pending.url).origin,
          description: '',
        },
      });
    } else if (action === 'update' && pending.kind === 'update') {
      result = await updateItem({ id: pending.itemId, fields: { password: pending.password } });
    } else {
      throw new UserError('Ação inválida.');
    }
    await browser.storage.session.remove(key);
    return { done: true, ...result };
  } catch (err) {
    // Atualização impossível nesta versão do TeamPass: descarta a senha capturada.
    if (err.code === 'update-unsupported') await browser.storage.session.remove(key);
    throw err;
  }
}

async function contentFill(sender, { id }) {
  const pageUrl = sender.url || sender.tab?.url;
  if (!isSecurePageUrl(pageUrl)) {
    throw new UserError('Página sem HTTPS: use o botão da extensão para preencher, com confirmação.', 'insecure');
  }
  return withClient(async (client, token) => {
    const raw = await client.getItem(token, id);
    const item = normalizeItem(raw);
    // Só entrega credenciais do próprio site que pediu.
    if (!item.url || !hostMatches(pageUrl, item.url)) {
      throw new UserError('Esta credencial não pertence a este site.', 'mismatch');
    }
    await rememberUsed(sender.tab?.id, id, 'fill');
    return { login: item.login, password: secretOf(raw) };
  });
}

// ---------- Limpeza da área de transferência ----------

// Fica aqui, e não no painel, porque o painel fecha assim que o usuário clica na página.
// O temporizador é preciso, mas some se o navegador encerrar o background: o alarme garante a limpeza.
async function scheduleClipboardClear() {
  const at = Date.now() + CLIPBOARD_CLEAR_MS;
  await browser.storage.session.set({ [CLIPBOARD_KEY]: at });
  await browser.alarms.create(CLIPBOARD_ALARM, { when: at + 1000 });
  setTimeout(() => clearClipboardIfDue().catch(() => {}), CLIPBOARD_CLEAR_MS);
  return true;
}

let clearing = null;
function clearClipboardIfDue() {
  clearing ??= (async () => {
    const { [CLIPBOARD_KEY]: at } = await browser.storage.session.get(CLIPBOARD_KEY);
    // Outra cópia feita depois adia a limpeza; sem registro, já foi limpa.
    if (!at || Date.now() < at - 50) return;
    await writeEmptyClipboard();
    // Cópia nova durante a limpeza: mantém o agendamento dela.
    const { [CLIPBOARD_KEY]: latest } = await browser.storage.session.get(CLIPBOARD_KEY);
    if (latest !== at) return;
    await browser.storage.session.remove(CLIPBOARD_KEY);
    await browser.alarms.clear(CLIPBOARD_ALARM);
  })().finally(() => {
    clearing = null;
  });
  return clearing;
}

async function writeEmptyClipboard() {
  if (__TARGET__ !== 'chromium') {
    await navigator.clipboard.writeText('');
    return;
  }
  // chrome.*: o webextension-polyfill não conhece a API offscreen.
  const { offscreen } = globalThis.chrome;
  if (!(await offscreen.hasDocument())) {
    await offscreen.createDocument({
      url: 'offscreen/offscreen.html',
      reasons: ['CLIPBOARD'],
      justification: 'Limpar a senha ou chave copiada da área de transferência.',
    });
  }
  try {
    const result = await browser.runtime.sendMessage({ type: 'offscreen:clearClipboard' });
    if (!result?.ok) throw new Error('A área de transferência não foi limpa.');
  } finally {
    await offscreen.closeDocument();
  }
}

// ---------- Mensagens ----------

const pageHandlers = {
  status,
  login,
  logout: async () => {
    await lock();
    return status();
  },
  folders,
  itemsInFolder,
  itemsForUrl: siteItems,
  search,
  getItem,
  getSecret,
  createItem,
  updateItem,
  fill,
  syncContentScripts,
  scheduleClipboardClear,
  refresh: async () => {
    invalidate();
    return true;
  },
};

const contentHandlers = {
  'cs:items': (msg, sender) => pageItems(sender.url || sender.tab.url),
  'cs:fill': (msg, sender) => contentFill(sender, msg),
  'cs:capture': (msg, sender) => capture(sender, msg),
  'cs:pending': (msg, sender) => pendingForPage(sender),
  'cs:resolve': (msg, sender) => resolvePending(sender, msg),
};

function respond(promise) {
  return Promise.resolve(promise).then(
    (data) => ({ ok: true, data }),
    (err) => ({
      ok: false,
      error: { message: err?.message || String(err), code: err?.code || 'error', webUrl: err?.webUrl },
    }),
  );
}

browser.runtime.onMessage.addListener((message, sender) => {
  if (sender.id !== browser.runtime.id || typeof message?.type !== 'string') return undefined;
  const fromExtensionPage = typeof sender.url === 'string' && sender.url.startsWith(browser.runtime.getURL(''));
  if (fromExtensionPage) {
    const handler = pageHandlers[message.type];
    return handler ? respond(handler(message)) : undefined;
  }
  // Content scripts: apenas o conjunto restrito "cs:*", sempre vinculado à aba de origem.
  if (sender.tab && Number.isInteger(sender.tab.id)) {
    const handler = contentHandlers[message.type];
    return handler ? respond(handler(message, sender)) : undefined;
  }
  return undefined;
});

browser.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === CLIPBOARD_ALARM) {
    await clearClipboardIfDue();
    return;
  }
  if (alarm.name !== LOCK_ALARM) return;
  const { [SESSION_KEY]: session } = await browser.storage.session.get(SESSION_KEY);
  if (session && Date.now() < session.lockAt - 1000) {
    await browser.alarms.create(LOCK_ALARM, { when: session.lockAt });
  } else if (session?.keepAlive) {
    // Renovação antecipada; em falha de rede tenta de novo em 1 minuto.
    await reauthenticate().catch(() => browser.alarms.create(LOCK_ALARM, { when: Date.now() + 60_000 }));
  } else {
    await lock();
  }
});

browser.tabs.onRemoved.addListener((tabId) => browser.storage.session.remove([pendingKey(tabId), usedKey(tabId)]));

browser.permissions.onRemoved.addListener(() => syncContentScripts().catch(() => {}));

browser.runtime.onInstalled.addListener(async ({ reason }) => {
  if (reason === 'install') {
    const settings = await getSettings();
    if (!settings.serverUrl || !settings.apiKey) await browser.runtime.openOptionsPage();
  }
});

// Garante o registro do content script a cada carga do background
// (Firefox e Chromium tratam a persistência de forma diferente).
syncContentScripts().catch(() => {});
