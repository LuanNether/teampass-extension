import browser from '../shared/browser.js';
import { send } from '../shared/messaging.js';
import { isInjectableUrl, parseLooseUrl } from '../shared/url.js';
import { DEFAULT_OPTIONS, estimateBits, generatePassword, strengthLabel } from '../shared/generator.js';
import { icon, setIcon } from '../shared/icons.js';
import { copyText, IS_SAFARI } from '../shared/clipboard.js';

const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter((c) => c !== null && c !== undefined && c !== false));
  return node;
};

const state = {
  tab: 'site',
  folder: null, // { id, path } aberta na aba Pastas
  currentTab: null,
  editing: null, // item em edição (null = novo)
  returnTo: 'main',
};

// Avatar com a inicial do item.
function paintAvatar(node, label) {
  node.textContent = (String(label || '').match(/[\p{L}\p{N}]/u) || ['?'])[0];
}

// ---------- Utilidades de interface ----------

function showMessage(text, kind = 'error', link = null) {
  const box = $('message');
  box.replaceChildren(document.createTextNode(text || ''));
  if (link) box.append(' ', el('a', { href: link.href, target: '_blank', rel: 'noopener', textContent: link.text }));
  box.className = `msg ${kind}`;
  box.hidden = !text;
}

function showView(name) {
  for (const view of ['setup', 'login', 'main', 'detail', 'edit']) $(`view-${view}`).hidden = view !== name;
  const unlocked = ['main', 'detail', 'edit'].includes(name);
  $('btn-lock').hidden = !unlocked;
  $('btn-new').hidden = !unlocked;
}

function handleError(err) {
  if (err?.code === 'locked') render().catch(() => {});
  showMessage(err?.message || String(err), 'error', err?.webUrl ? { href: err.webUrl, text: 'Abrir no TeamPass' } : null);
}

// window.confirm() não funciona em popups do Firefox: confirmação no próprio DOM.
function askConfirm(lines, acceptLabel) {
  const box = $('confirm');
  $('confirm-text').replaceChildren(...lines.map((line) => el('p', { textContent: line })));
  $('confirm-accept').textContent = acceptLabel;
  box.hidden = false;
  $('confirm-cancel').focus();
  return new Promise((resolve) => {
    const done = (value) => {
      box.hidden = true;
      $('confirm-accept').onclick = null;
      $('confirm-cancel').onclick = null;
      resolve(value);
    };
    $('confirm-accept').onclick = () => done(true);
    $('confirm-cancel').onclick = () => done(false);
  });
}

// `source` pode ser uma Promise: não use `await` antes de chamar (ver shared/clipboard.js).
async function copy(source, what) {
  await copyText(source);
  if (IS_SAFARI) {
    // Sem gesto do usuário, o Safari recusa a limpeza automática.
    showMessage(`Copiado: ${what}. O Safari não permite limpar a área de transferência automaticamente.`, 'ok');
    return;
  }
  // O background limpa depois, mesmo com este painel fechado.
  await send('scheduleClipboardClear');
  showMessage(`Copiado: ${what}. A área de transferência é limpa em 30 s.`, 'ok');
}

const canFill = () => Boolean(state.currentTab?.url && isInjectableUrl(state.currentTab.url));

async function fillItem(id) {
  let result = await send('fill', { tabId: state.currentTab.id, id });
  if (result.needsConfirm) {
    if (!(await askConfirm(result.warnings, 'Preencher mesmo assim'))) return;
    result = await send('fill', { tabId: state.currentTab.id, id, confirmed: true });
  }
  window.close();
}

function meter(target, password) {
  const bits = estimateBits(password);
  const { level, text } = strengthLabel(bits);
  target.className = `s${level}`;
  target.style.width = password ? `${Math.min(100, Math.max(8, (bits / 100) * 100))}%` : '0';
  target.title = password ? `${text} (~${bits} bits)` : '';
  return { bits, text };
}

// Nome do ícone sob o mouse ou com foco do teclado. Fica fora da lista, que corta o que passa da borda.
function setupTips() {
  const tip = $('tip');
  const hide = () => {
    tip.hidden = true;
  };
  const show = (event) => {
    const button = event.target.closest?.('[data-tip]');
    if (!button) return hide();
    tip.textContent = button.dataset.tip;
    tip.hidden = false;
    const r = button.getBoundingClientRect();
    const left = r.left + r.width / 2 - tip.offsetWidth / 2;
    tip.style.left = `${Math.max(6, Math.min(left, document.documentElement.clientWidth - tip.offsetWidth - 6))}px`;
    const below = r.bottom + 4;
    tip.style.top = `${below + tip.offsetHeight > window.innerHeight ? r.top - tip.offsetHeight - 4 : below}px`;
  };
  document.addEventListener('mouseover', show);
  document.addEventListener('focusin', show);
  document.addEventListener('mouseleave', hide);
  document.addEventListener('click', hide);
  document.addEventListener('scroll', hide, true);
}

// ---------- Listas ----------

function itemRow(item) {
  const li = $('item-template').content.firstElementChild.cloneNode(true);
  // textContent: dados do servidor nunca são interpretados como HTML.
  paintAvatar(li.querySelector('.avatar'), item.label);
  li.querySelector('.item-title').textContent = item.label || '(sem nome)';
  li.querySelector('.item-sub').textContent = [item.login, state.tab === 'folders' && !$('search').value ? item.url : item.folder || item.url]
    .filter(Boolean)
    .join(' · ');
  li.querySelector('.item-main').title = item.description || item.url || '';
  li.querySelector('.item-main').addEventListener('click', () => openDetail(item.id).catch(handleError));
  for (const button of li.querySelectorAll('[data-action]')) {
    const action = button.dataset.action;
    setIcon(button, { fill: 'fill', 'copy-login': 'user', 'copy-password': 'key', 'copy-key': 'fileKey' }[action]);
    if (action === 'fill' && !canFill()) button.hidden = true;
    if (action === 'copy-login' && !item.login) button.hidden = true;
    if (action === 'copy-key' && !item.hasPrivateKey) button.hidden = true;
    button.addEventListener('click', async () => {
      showMessage('');
      button.disabled = true;
      try {
        if (action === 'fill') await fillItem(item.id);
        if (action === 'copy-login') await copy(item.login, 'Usuário');
        if (action === 'copy-password') await copy(send('getSecret', { id: item.id, field: 'password', tabId: state.currentTab?.id }), 'Senha');
        if (action === 'copy-key') await copy(send('getSecret', { id: item.id, field: 'privateKey' }), 'Chave privada');
      } catch (err) {
        handleError(err);
      } finally {
        button.disabled = false;
      }
    });
  }
  return li;
}

function setList(nodes, emptyText, emptyAction = null) {
  $('list').replaceChildren(...nodes);
  const empty = $('empty');
  empty.hidden = nodes.length > 0;
  empty.replaceChildren(icon('inbox'), el('p', { textContent: emptyText || '' }));
  if (emptyAction && !nodes.length) empty.append(emptyAction);
}

async function renderTab() {
  const search = $('search').value.trim();
  for (const b of document.querySelectorAll('.tabs button')) b.classList.toggle('active', b.dataset.tab === state.tab && !search);
  $('panel-generator').hidden = state.tab !== 'generator' || Boolean(search);
  $('panel-list').hidden = !$('panel-generator').hidden;
  $('crumbs').hidden = true;

  if (search) {
    const items = await send('search', { query: search });
    setList(items.map(itemRow), 'Nenhum resultado.');
    return;
  }
  if (state.tab === 'generator') return renderGenerator();
  if (state.tab === 'site') return renderSite();
  return renderFolders();
}

async function renderSite() {
  if (!canFill()) {
    setList([], 'Esta página não aceita preenchimento. Use a busca ou as pastas.');
    return;
  }
  setList([], 'Carregando…');
  const items = await send('itemsForUrl', { url: state.currentTab.url, tabId: state.currentTab.id });
  const host = parseLooseUrl(state.currentTab.url)?.hostname || '';
  const add = el('button', { className: 'link', type: 'button', textContent: `+ Salvar uma credencial para ${host}` });
  add.addEventListener('click', () => openEdit(null).catch(handleError));
  setList(items.map(itemRow), 'Nenhuma credencial cadastrada para este site.', add);
}

function chevron() {
  const svg = icon('chevron');
  svg.classList.add('chev');
  return svg;
}

async function renderFolders() {
  if (state.folder) {
    const crumbs = $('crumbs');
    const back = el('button', { type: 'button' }, icon('back'), ' Pastas');
    back.addEventListener('click', () => {
      state.folder = null;
      renderTab().catch(handleError);
    });
    crumbs.replaceChildren(back, el('span', { textContent: state.folder.path }));
    crumbs.hidden = false;
    const items = await send('itemsInFolder', { folderId: state.folder.id });
    const add = el('button', { className: 'link', type: 'button', textContent: '+ Novo item nesta pasta' });
    add.addEventListener('click', () => openEdit(null, { folderId: state.folder.id }).catch(handleError));
    setList(items.map(itemRow), 'Pasta vazia.', add);
    return;
  }
  setList([], 'Carregando…');
  const folders = await send('folders');
  const rows = folders.map((f) => {
    const li = el(
      'li',
      { className: `folder${f.visible ? '' : ' disabled'}`, title: f.visible ? f.path : `${f.path} (sem acesso)` },
      icon('folder'),
      el('span', { className: 'name', textContent: f.title }),
      f.visible ? el('span', { className: 'count', textContent: String(f.count) }) : null,
      f.visible ? chevron() : null,
    );
    li.style.paddingLeft = `${12 + f.level * 18}px`;
    if (f.visible) {
      li.tabIndex = 0;
      const open = () => {
        state.folder = { id: f.id, path: f.path };
        renderTab().catch(handleError);
      };
      li.addEventListener('click', open);
      li.addEventListener('keydown', (e) => e.key === 'Enter' && open());
    }
    return li;
  });
  setList(rows, 'Nenhuma pasta acessível.');
}

// ---------- Gerador ----------

async function generatorOptions() {
  const { generatorOptions: saved } = await browser.storage.local.get('generatorOptions');
  return { ...DEFAULT_OPTIONS, ...(saved || {}) };
}

async function renderGenerator() {
  const panel = $('panel-generator');
  const opts = await generatorOptions();
  const output = el('code');
  const metaLine = el('div', { className: 'gen-meta' });
  const bar = el('span');
  const regen = el('button', { className: 'icon-btn', type: 'button', title: 'Gerar outra' }, icon('refresh'));
  const copyBtn = el('button', { className: 'icon-btn', type: 'button', title: 'Copiar' }, icon('copy'));
  const lenValue = el('strong', { textContent: String(opts.length) });
  const len = el('input', { type: 'range', min: 8, max: 64, value: opts.length });
  const checks = [
    ['upper', 'Maiúsculas (A-Z)'],
    ['lower', 'Minúsculas (a-z)'],
    ['digits', 'Números (0-9)'],
    ['symbols', 'Símbolos (!@#…)'],
    ['avoidAmbiguous', 'Evitar ambíguos (l, 1, O, 0)'],
  ].map(([key, label]) => {
    const input = el('input', { type: 'checkbox', checked: Boolean(opts[key]) });
    input.dataset.key = key;
    return el('label', {}, input, document.createTextNode(label));
  });
  const useBtn = el('button', { className: 'primary', type: 'button', textContent: 'Usar em novo item' });

  const read = () => {
    const o = { length: Number(len.value) };
    for (const label of checks) {
      const input = label.querySelector('input');
      o[input.dataset.key] = input.checked;
    }
    return o;
  };
  const generate = () => {
    try {
      const o = read();
      lenValue.textContent = String(o.length);
      output.textContent = generatePassword(o);
      const { bits, text } = meter(bar, output.textContent);
      metaLine.textContent = `${text} · ~${bits} bits de entropia`;
      browser.storage.local.set({ generatorOptions: o });
    } catch (err) {
      output.textContent = '';
      metaLine.textContent = err.message;
    }
  };
  len.addEventListener('input', generate);
  for (const label of checks) label.querySelector('input').addEventListener('change', generate);
  regen.addEventListener('click', generate);
  copyBtn.addEventListener('click', () => copy(output.textContent, 'Senha').catch(handleError));
  useBtn.addEventListener('click', () => openEdit(null, { password: output.textContent }).catch(handleError));

  panel.replaceChildren(
    el(
      'div',
      { className: 'card gen-card' },
      el('div', { className: 'gen-output' }, output, regen, copyBtn),
      el('div', { className: 'strength' }, bar),
      metaLine,
      el('div', { className: 'gen-len' }, el('span', { textContent: 'Tamanho' }), len, lenValue),
      el('div', { className: 'gen-opts' }, ...checks),
      el('div', { className: 'row' }, useBtn),
    ),
  );
  generate();
}

// ---------- Detalhes ----------

function field(label, value, { secret = false, mono = false, multiline = false, link = false, copyAs = '', copyValue = null } = {}) {
  if (!value && !secret) return null;
  const dd = el('dd', { className: mono || secret ? 'mono' : '' });
  let revealed = false;
  const paint = () => {
    dd.textContent = secret && !revealed ? '••••••••••••' : value;
  };
  paint();
  const actions = [];
  if (secret) {
    const eye = el('button', { className: 'icon-btn', type: 'button', title: 'Mostrar/ocultar' }, icon('eye'));
    eye.addEventListener('click', () => {
      revealed = !revealed;
      setIcon(eye, revealed ? 'eyeOff' : 'eye');
      paint();
    });
    actions.push(eye);
  }
  if (link) {
    const href = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    const open = el('button', { className: 'icon-btn', type: 'button', title: 'Abrir' }, icon('external'));
    open.addEventListener('click', () => browser.tabs.create({ url: href }).then(() => window.close()));
    actions.push(open);
  }
  const copyBtn = el('button', { className: 'icon-btn', type: 'button', title: 'Copiar' }, icon('copy'));
  copyBtn.addEventListener('click', () => copy(copyValue ? copyValue() : value, copyAs || label).catch(handleError));
  actions.push(copyBtn);
  return el('div', { className: multiline ? 'multiline' : '' }, el('div', { className: 'val' }, el('dt', { textContent: label }), dd), ...actions);
}

async function openDetail(id) {
  showMessage('');
  const item = await send('getItem', { id });
  state.returnTo = 'main';
  $('detail-title').textContent = item.label || '(sem nome)';
  paintAvatar($('detail-avatar'), item.label);
  $('detail-folder').replaceChildren(...(item.folder ? [icon('folder'), document.createTextNode(item.folder)] : []));
  $('detail-fields').replaceChildren(
    ...[
      field('Usuário', item.login, { mono: true }),
      field('Senha', item.password, {
        secret: true,
        copyValue: () => send('getSecret', { id: item.id, field: 'password', tabId: state.currentTab?.id }),
      }),
      field('URL', item.url, { link: true }),
      field('E-mail', item.email),
      ...(item.fields || []).map((f) => field(f.title, f.value, { secret: f.masked, mono: f.multiline, multiline: f.multiline })),
      field('Descrição', item.description, { multiline: true }),
    ].filter(Boolean),
  );
  $('detail-fill').hidden = !canFill();
  $('detail-fill').onclick = () => fillItem(item.id).catch(handleError);
  $('detail-web').href = item.webUrl;
  $('detail-edit').onclick = () => openEdit(item).catch(handleError);
  showView('detail');
}

// ---------- Novo / editar ----------

async function openEdit(item, prefill = {}) {
  showMessage('');
  state.editing = item;
  state.returnTo = item ? 'detail' : 'main';
  const folders = (await send('folders')).filter((f) => f.visible);
  const select = $('f-folder');
  select.replaceChildren(...folders.map((f) => el('option', { value: String(f.id), textContent: f.path })));
  const { lastFolderId } = await browser.storage.local.get('lastFolderId');

  const page = canFill() ? parseLooseUrl(state.currentTab.url) : null;
  const values = item
    ? { ...item }
    : {
        label: page?.hostname || '',
        url: page ? page.origin : '',
        login: '',
        email: '',
        description: '',
        folderId: prefill.folderId ?? lastFolderId ?? folders[0]?.id,
        password: prefill.password || generatePassword(await generatorOptions()),
      };
  $('edit-title').textContent = item ? `Editar: ${item.label}` : 'Novo item';
  $('f-label').value = values.label || '';
  select.value = String(values.folderId ?? '');
  $('f-login').value = values.login || '';
  $('f-password').value = values.password || '';
  $('f-password').type = item ? 'password' : 'text';
  $('f-url').value = values.url || '';
  $('f-email').value = values.email || '';
  $('f-description').value = values.description || '';
  meter($('f-meter'), $('f-password').value);
  $('edit-note').hidden = !item;
  $('edit-note').textContent = item
    ? 'A atualização pela API exige TeamPass 3.1.7 ou superior. Em versões anteriores, use "Abrir no TeamPass".'
    : '';
  if (!folders.length) showMessage('Nenhuma pasta disponível para criar itens com o seu usuário.');
  showView('edit');
  $('f-label').focus();
}

async function saveEdit() {
  const values = {
    label: $('f-label').value.trim(),
    folderId: Number($('f-folder').value),
    login: $('f-login').value.trim(),
    password: $('f-password').value,
    url: $('f-url').value.trim(),
    email: $('f-email').value.trim(),
    description: $('f-description').value,
  };
  const button = $('edit-save');
  button.disabled = true;
  showMessage('');
  try {
    if (state.editing) {
      const fields = {};
      for (const [key, value] of Object.entries(values)) {
        if (String(state.editing[key] ?? '') !== String(value ?? '')) fields[key] = value;
      }
      if (!Object.keys(fields).length) {
        showMessage('Nada foi alterado.', 'ok');
        return;
      }
      await send('updateItem', { id: state.editing.id, fields });
      await openDetail(state.editing.id);
      showMessage('Item atualizado no TeamPass.', 'ok');
    } else {
      const { id } = await send('createItem', { item: values });
      showView('main');
      await renderTab();
      if (id) await openDetail(id);
      showMessage('Item salvo no TeamPass.', 'ok');
    }
  } catch (err) {
    handleError(err);
  } finally {
    button.disabled = false;
  }
}

// ---------- Estado geral ----------

async function render() {
  const status = await send('status');
  if (!status.configured || !status.permission) {
    showView('setup');
    if (status.configured && !status.permission) {
      showMessage('Falta conceder à extensão acesso ao servidor TeamPass (em Opções).', 'warn');
    }
    return;
  }
  if (!status.unlocked) {
    showView('login');
    $('login-user').value = status.login || '';
    $('login-server').textContent = `Servidor: ${new URL(status.serverUrl).host}`;
    (status.login ? $('login-pass') : $('login-user')).focus();
    return;
  }
  showView('main');
  $('search').focus();
  await renderTab();
}

function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

async function init() {
  [state.currentTab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!canFill()) state.tab = 'folders';

  setupTips();
  $('search-wrap').prepend(icon('search'));
  setIcon($('btn-new'), 'plus');
  setIcon($('btn-lock'), 'lock');
  setIcon($('btn-settings'), 'settings');
  setIcon($('detail-back'), 'back');
  setIcon($('detail-edit'), 'edit');
  setIcon($('edit-back'), 'back');
  setIcon($('f-reveal'), 'eye');
  setIcon($('f-generate'), 'refresh');
  $('detail-web').prepend(icon('external'), ' ');

  const openOptions = () => browser.runtime.openOptionsPage().then(() => window.close());
  $('btn-settings').addEventListener('click', openOptions);
  $('open-options').addEventListener('click', openOptions);
  $('btn-new').addEventListener('click', () => openEdit(null, state.folder ? { folderId: state.folder.id } : {}).catch(handleError));
  $('btn-lock').addEventListener('click', async () => {
    await send('logout');
    showMessage('Sessão bloqueada.', 'ok');
    await render();
  });

  $('view-login').addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = $('login-submit');
    button.disabled = true;
    showMessage('');
    try {
      await send('login', { login: $('login-user').value.trim(), password: $('login-pass').value });
      $('login-pass').value = '';
      await render();
    } catch (err) {
      showMessage(err.message);
    } finally {
      button.disabled = false;
    }
  });

  for (const tab of document.querySelectorAll('.tabs button')) {
    tab.addEventListener('click', () => {
      state.tab = tab.dataset.tab;
      $('search').value = '';
      showMessage('');
      renderTab().catch(handleError);
    });
  }
  $('search').addEventListener('input', debounce(() => renderTab().catch(handleError), 250));

  const backToMain = () => {
    showMessage('');
    showView('main');
    renderTab().catch(handleError);
  };
  $('detail-back').addEventListener('click', backToMain);
  const leaveEdit = () => {
    if (state.returnTo === 'detail' && state.editing) openDetail(state.editing.id).catch(handleError);
    else backToMain();
  };
  $('edit-back').addEventListener('click', leaveEdit);
  $('edit-cancel').addEventListener('click', leaveEdit);
  $('view-edit').addEventListener('submit', (e) => {
    e.preventDefault();
    saveEdit();
  });
  $('f-reveal').addEventListener('click', () => {
    const input = $('f-password');
    input.type = input.type === 'password' ? 'text' : 'password';
    setIcon($('f-reveal'), input.type === 'password' ? 'eye' : 'eyeOff');
  });
  $('f-generate').addEventListener('click', async () => {
    $('f-password').value = generatePassword(await generatorOptions());
    $('f-password').type = 'text';
    meter($('f-meter'), $('f-password').value);
  });
  $('f-password').addEventListener('input', () => meter($('f-meter'), $('f-password').value));

  await render();
}

init().catch(handleError);
