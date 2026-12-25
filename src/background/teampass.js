// Cliente da API REST do TeamPass 3.x. Não depende de APIs da extensão:
// recebe `fetch` por injeção, o que permite testá-lo no Node.
//
// Endpoints usados (TeamPass 3):
//   POST {base}/api/index.php/authorize           { login, password, apikey } -> { token }
//   GET  {base}/api/index.php/folder/listFolders
//   GET  {base}/api/index.php/item/inFolders?folders=[1,2]
//   GET  {base}/api/index.php/item/get?id=N
//   GET  {base}/api/index.php/item/findByUrl?url=...   (versões recentes; há fallback)

import { searchTermFor, sortByCloseness } from '../shared/match.js';
import { foldText, hostMatches, normalizeServerUrl } from '../shared/url.js';

export class TeamPassError extends Error {
  constructor(message, { status = 0, code = 'error', detail = '' } = {}) {
    super(message);
    this.name = 'TeamPassError';
    this.status = status;
    this.code = code;
    this.detail = detail;
  }
}

// O TeamPass 3.1.x, com display_errors ligado no PHP, às vezes imprime avisos
// ("Warning: Undefined array key ...") ANTES do JSON. Aproveita o JSON final.
export function parseLenientJson(text) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    // continua abaixo
  }
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch !== '{' && ch !== '[') continue;
    try {
      return JSON.parse(text.slice(i));
    } catch {
      // tenta a próxima posição
    }
  }
  return null;
}

// Traduz o motivo devolvido por /authorize do TeamPass 3.1.x.
export function describeAuthFailure(detail) {
  const d = String(detail || '');
  if (/password\s*:\s*not valid/i.test(d)) return 'Senha do TeamPass incorreta.';
  if (/not allowed to use api/i.test(d)) return 'Seu usuário não está habilitado para usar a API do TeamPass (peça ao administrador).';
  if (/user password is requested/i.test(d)) return 'Informe usuário, senha e chave de API.';
  if (/apikey\s*:\s*not valid/i.test(d)) {
    return 'Usuário não encontrado ou sem chave de API no TeamPass. Confira o nome de usuário (o mesmo do login no TeamPass).';
  }
  // Senha correta mas chave diferente: o TeamPass 3.1.4 responde "Login failed. ()".
  if (/login failed\.?\s*\(\s*\)/i.test(d) || /apikey/i.test(d)) {
    return 'A chave de API não corresponde ao seu usuário. Use a chave de API PESSOAL exibida no seu perfil do TeamPass.';
  }
  return `Falha no login do TeamPass${d ? `: ${d}` : '.'}`;
}

export function decodeJwtExpiry(token) {
  try {
    const payload = token.split('.')[1];
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = JSON.parse(atob(base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=')));
    return typeof json.exp === 'number' ? json.exp * 1000 : null;
  } catch {
    return null;
  }
}

// A API pode devolver lista, objeto indexado ou { data: [...] }.
export function toList(payload) {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === 'object') {
    if (Array.isArray(payload.data)) return payload.data;
    if (Array.isArray(payload.items)) return payload.items;
    return Object.values(payload).filter((v) => v && typeof v === 'object');
  }
  return [];
}

// Item sem segredo: é o que trafega até a interface.
export function normalizeItem(raw) {
  return {
    id: Number(raw.id ?? raw.item_id),
    label: decodeEntities(String(raw.label ?? raw.title ?? '')).trim(),
    login: String(raw.login ?? '').trim(),
    email: String(raw.email ?? '').trim(),
    url: String(raw.url ?? '').trim(),
    description: stripHtml(raw.description ?? ''),
    folderId: Number(raw.id_tree ?? raw.folder_id ?? raw.folderId ?? 0) || null,
    folder: decodeEntities(String(raw.path || raw.folder_label || raw.folder || '')).trim(),
    // Só indica se existe: o valor da chave nunca vai nas listas nem no cache.
    hasPrivateKey: privateKeyOf(raw) !== '',
  };
}

// Campos personalizados do item (TeamPass 3.2+). Valores vazios são ignorados.
export function customFieldsOf(raw) {
  return (Array.isArray(raw?.fields) ? raw.fields : [])
    .map((f) => ({
      id: Number(f?.id) || 0,
      title: decodeEntities(String(f?.title ?? '')).trim(),
      masked: Number(f?.masked) === 1,
      multiline: f?.type === 'textarea',
      value: String(f?.value ?? ''),
    }))
    .filter((f) => f.value !== '');
}

// A chave privada é reconhecida pelo nome do campo: "Chave privada" ou "Private key".
export function privateKeyOf(raw) {
  return customFieldsOf(raw).find((f) => /chave\s+privada|private\s*key/i.test(f.title))?.value ?? '';
}

export function secretOf(raw) {
  return String(raw.pwd ?? raw.password ?? '');
}

function stripHtml(value) {
  return String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200);
}

export function searchItems(items, query, limit = 50) {
  const terms = foldText(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return items
    .filter((item) => {
      const haystack = foldText(`${item.label} ${item.login} ${item.email} ${item.url} ${item.folder} ${item.description}`);
      return terms.every((t) => haystack.includes(t));
    })
    .slice(0, limit);
}

export class TeamPassClient {
  constructor({ baseUrl, fetchImpl = globalThis.fetch?.bind(globalThis), timeoutMs = 15000 }) {
    this.baseUrl = normalizeServerUrl(baseUrl);
    this.fetch = fetchImpl;
    this.timeoutMs = timeoutMs;
  }

  url(path, params = {}) {
    const url = new URL(`${this.baseUrl}/api/index.php/${path}`);
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    return url.toString();
  }

  async call(path, { method = 'GET', token, params, body } = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);
    let response;
    try {
      response = await this.fetch(this.url(path, params), {
        method,
        headers: {
          Accept: 'application/json',
          ...(body ? { 'Content-Type': 'application/json' } : {}),
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        credentials: 'omit',
        cache: 'no-store',
        redirect: 'error',
        signal: controller.signal,
      });
    } catch (err) {
      if (err?.name === 'AbortError') {
        throw new TeamPassError('Tempo esgotado ao contatar o TeamPass.', { code: 'timeout' });
      }
      throw new TeamPassError('Não foi possível conectar ao TeamPass (rede, certificado ou permissão de acesso ao site).', {
        code: 'network',
      });
    } finally {
      clearTimeout(timer);
    }

    const text = await response.text();
    const data = parseLenientJson(text);

    if (!response.ok) {
      const detail = String((data && (data.error_message || data.error || data.message)) || response.statusText || '');
      const status = response.status;
      throw new TeamPassError(`TeamPass respondeu ${status}${detail ? `: ${detail}` : ''}`, {
        status,
        code: classifyError(path, status, detail),
        detail,
      });
    }
    // Algumas ações respondem 200 com { error: true, error_message } (ex.: item/create).
    if (data && typeof data === 'object' && !Array.isArray(data) && data.error) {
      const detail = String(data.error === true ? data.error_message || 'erro' : data.error);
      throw new TeamPassError(`TeamPass: ${detail}`, { status: response.status, code: 'api', detail });
    }
    if (text && data === null) {
      const snippet = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
      throw new TeamPassError(`Resposta inválida do TeamPass (não é JSON): ${snippet}`, { code: 'format', detail: snippet });
    }
    return data;
  }

  async authorize({ login, password, apikey }) {
    const data = await this.call('authorize', { method: 'POST', body: { login, password, apikey } });
    const token = data?.token;
    if (!token) throw new TeamPassError('O TeamPass não retornou um token de sessão.', { code: 'auth' });
    return token;
  }

  // Árvore de pastas (id, title, isVisible, childrens) achatada com caminho e nível.
  async listFolders(token) {
    return flattenFolders(toList(await this.call('folder/listFolders', { token })));
  }

  async itemsInFolders(token, folderIds) {
    const result = [];
    for (let i = 0; i < folderIds.length; i += 50) {
      const chunk = folderIds.slice(i, i + 50);
      const data = await this.call('item/inFolders', { token, params: { folders: JSON.stringify(chunk) } });
      result.push(...toList(data));
    }
    return result;
  }

  async getItem(token, id) {
    const list = toList(await this.call('item/get', { token, params: { id: String(id) } }));
    const raw = list.find((r) => Number(r.id) === Number(id)) ?? list[0];
    if (!raw) throw new TeamPassError('Item não encontrado ou sem permissão.', { status: 404, code: 'notfound' });
    return raw;
  }

  async findByUrl(token, pageUrl) {
    return toList(await this.call('item/findByUrl', { token, params: { url: pageUrl } }));
  }

  // TeamPass exige todos os campos, mesmo vazios. JSON no corpo evita o
  // "escape" que a API aplica a parâmetros de query string (quebraria senhas).
  async createItem(token, item) {
    const body = {
      label: String(item.label ?? '').trim(),
      folder_id: Number(item.folderId),
      password: String(item.password ?? ''),
      description: String(item.description ?? ''),
      login: String(item.login ?? ''),
      email: String(item.email ?? ''),
      url: String(item.url ?? ''),
      tags: String(item.tags ?? ''),
      anyone_can_modify: item.anyoneCanModify ? '1' : '0',
      icon: '',
    };
    const data = await this.call('item/create', { method: 'POST', token, body });
    return { id: Number(data?.newId ?? data?.id ?? 0) || null };
  }

  // Disponível a partir do TeamPass 3.1.7. PUT: a 3.1.7 aceita PUT ou POST, a 3.2 só PUT.
  async updateItem(token, id, fields) {
    const body = { id: Number(id) };
    const map = { label: 'label', password: 'password', description: 'description', login: 'login', email: 'email', url: 'url', tags: 'tags', folderId: 'folder_id' };
    for (const [key, apiKey] of Object.entries(map)) {
      if (fields[key] !== undefined) body[apiKey] = key === 'folderId' ? Number(fields[key]) : String(fields[key]);
    }
    try {
      return await this.call('item/update', { method: 'PUT', token, body });
    } catch (err) {
      // Versões antigas: ação inexistente (404 "not allowed" ou erro 500 do PHP).
      const methodRejected = err instanceof TeamPassError && /method .*not supported/i.test(err.detail || '');
      if (err instanceof TeamPassError && (err.code === 'unsupported' || err.code === 'forbidden' || err.status === 500 || methodRejected)) {
        throw new TeamPassError(
          'Este servidor TeamPass não permite atualizar itens pela API (recurso disponível a partir da versão 3.1.7) ou seu usuário não tem essa permissão. Edite o item no TeamPass.',
          { status: err.status, code: 'update-unsupported', detail: err.detail },
        );
      }
      throw err;
    }
  }

  // Lista todos os itens acessíveis (sem senhas), com o caminho da pasta.
  async allItems(token, folders) {
    const list = folders ?? (await this.listFolders(token));
    const visible = list.filter((f) => f.visible);
    if (!visible.length) return [];
    const paths = new Map(list.map((f) => [f.id, f.path]));
    const raw = await this.itemsInFolders(token, visible.map((f) => f.id));
    const seen = new Set();
    return raw
      .map((r) => {
        const item = normalizeItem(r);
        if (item.folderId && paths.has(item.folderId)) item.folder = paths.get(item.folderId);
        return item;
      })
      .filter((item) => item.id && !seen.has(item.id) && seen.add(item.id));
  }

  // Itens para a página atual: usa findByUrl quando disponível; senão filtra localmente.
  async itemsForUrl(token, pageUrl, { loadAll } = {}) {
    try {
      // Procura pelo domínio e filtra aqui: o servidor só testa "o endereço do item contém X".
      const found = (await this.findByUrl(token, searchTermFor(pageUrl))).map(normalizeItem).filter((i) => i.id);
      return sortByCloseness(pageUrl, found.filter((i) => hostMatches(pageUrl, i.url)));
    } catch (err) {
      if (!(err instanceof TeamPassError) || !['unsupported', 'forbidden', 'http', 'api'].includes(err.code)) throw err;
    }
    const all = loadAll ? await loadAll() : await this.allItems(token);
    return sortByCloseness(pageUrl, all.filter((i) => hostMatches(pageUrl, i.url)));
  }
}

// TeamPass 3.1.x: token inválido/expirado volta como 404 "Access denied";
// ação não permitida (ou inexistente na versão) volta como 404 "...not allowed...".
export function classifyError(path, status, detail) {
  if (path === 'authorize' && (status === 401 || status === 403)) return 'auth';
  if (/^access denied\d*$/i.test(detail.trim()) || /token|jwt|expired/i.test(detail)) return 'auth';
  if (/not allowed|forbidden/i.test(detail) || status === 403) return 'forbidden';
  if (/mandatory|expected parameters|not valid|too low|too long|already exists|empty password/i.test(detail)) return 'invalid';
  if (status === 401) return 'forbidden';
  if (status === 404 || status === 405 || status === 501) return 'unsupported';
  return 'http';
}

export function flattenFolders(tree, parentPath = '', level = 0, out = []) {
  for (const node of tree || []) {
    const id = Number(node.id ?? node.ID);
    if (!Number.isFinite(id) || id <= 0) continue;
    const title = decodeEntities(String(node.title ?? node.label ?? id));
    const path = parentPath ? `${parentPath} / ${title}` : title;
    out.push({ id, title, path, level, visible: node.isVisible !== false });
    const children = node.childrens ?? node.children ?? [];
    if (Array.isArray(children) && children.length) flattenFolders(children, path, level + 1, out);
  }
  return out;
}

function decodeEntities(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}
