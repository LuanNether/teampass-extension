// Integração com páginas: ícone nos campos de login, lista de credenciais do
// site, gerador de senha em cadastros e oferta para salvar/atualizar no TeamPass.
// Toda a interface fica em Shadow DOM fechado (o CSS e os scripts da página
// não a alteram) e só reage a eventos reais do usuário (isTrusted).

import browser from '../shared/browser.js';
import { generatePassword } from '../shared/generator.js';

if (!window.__teampassExt && window.top === window) {
  window.__teampassExt = true;
  init();
}

function init() {
  // SVG criado no DOM (não usa data: URL, que o CSP de alguns sites bloqueia).
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const logo = () => {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const parts = [
      ['rect', { width: 24, height: 24, rx: 6, fill: '#0277bd' }],
      ['circle', { cx: 12, cy: 9.6, r: 3.8, fill: '#fff' }],
      ['path', { d: 'M10.6 11h2.8l1 7h-4.8z', fill: '#fff' }],
    ];
    for (const [tag, attrs] of parts) {
      const node = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
      svg.append(node);
    }
    return svg;
  };

  const host = document.createElement('teampass-ext');
  host.style.cssText = 'all:initial;position:absolute;top:0;left:0;width:0;height:0;z-index:2147483647;';
  const root = host.attachShadow({ mode: 'closed' });
  // Folha construída via JS: não é afetada pelo CSP de estilos da página.
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`
    :host { all: initial; }
    * { box-sizing: border-box; font: 13px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, sans-serif; }
    .icon { position: fixed; width: 18px; height: 18px; border: 0; padding: 0; margin: 0; cursor: pointer;
      background: none; opacity: .85; z-index: 2147483647; line-height: 0; }
    .icon svg { width: 100%; height: 100%; display: block; }
    .icon:hover { opacity: 1; }
    .menu, .bar { position: fixed; z-index: 2147483647; background: #fff; color: #1b2430; border: 1px solid #c9d3de;
      border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,.18); }
    .menu { min-width: 260px; max-width: 360px; max-height: 300px; overflow: auto; padding: 4px; }
    .menu button { display: block; width: 100%; text-align: left; border: 0; background: none; padding: 7px 9px;
      border-radius: 6px; cursor: pointer; color: inherit; }
    .menu button:hover, .menu button:focus { background: #e9f6fe; outline: none; }
    .t { font-weight: 600; } .s { color: #5d6b7a; font-size: 12px; }
    .info { padding: 8px 9px; color: #5d6b7a; }
    .sep { border-top: 1px solid #e3e8ee; margin: 4px 0; }
    .bar { top: 12px; right: 12px; width: 340px; padding: 12px; }
    .bar h3 { margin: 0 0 8px; font-weight: 700; font-size: 14px; display: flex; gap: 8px; align-items: center; }
    .bar h3 svg { width: 18px; height: 18px; flex: none; }
    .bar label { display: block; font-weight: 600; margin: 8px 0 3px; font-size: 12px; }
    .bar input, .bar select { width: 100%; padding: 6px 8px; border: 1px solid #c9d3de; border-radius: 6px; background: #fff; color: #1b2430; }
    .row { display: flex; gap: 8px; margin-top: 10px; justify-content: flex-end; flex-wrap: wrap; }
    .row button { border: 1px solid #c9d3de; background: #f5f7fa; color: #1b2430; padding: 6px 12px; border-radius: 6px; cursor: pointer; }
    .row button.p { background: #0277bd; border-color: #0277bd; color: #fff; font-weight: 600; }
    .msg { margin-top: 8px; font-size: 12px; } .err { color: #b42318; } .ok { color: #1a7f37; }
    a { color: #0277bd; }
    @media (prefers-color-scheme: dark) {
      .menu, .bar { background: #1f2630; color: #e6edf3; border-color: #2d3540; }
      .menu button:hover, .menu button:focus { background: #2b3644; }
      .s, .info { color: #9aa7b4; } .sep { border-color: #2d3540; }
      .bar input, .bar select { background: #161b22; color: #e6edf3; border-color: #2d3540; }
      .row button { background: #2b3644; color: #e6edf3; border-color: #2d3540; }
      .row button.p { background: #4fc3f7; border-color: #4fc3f7; color: #0b1220; }
      a { color: #4fc3f7; }
    }`);
  root.adoptedStyleSheets = [sheet];
  (document.body || document.documentElement).append(host);

  const send = async (type, payload = {}) => {
    const res = await browser.runtime.sendMessage({ type, ...payload });
    if (!res?.ok) {
      const err = new Error(res?.error?.message || 'Erro');
      err.code = res?.error?.code;
      err.webUrl = res?.error?.webUrl;
      throw err;
    }
    return res.data;
  };
  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter((c) => c !== null && c !== undefined));
    return node;
  };

  // ---------- Detecção de campos ----------

  const visible = (input) => {
    if (!input.isConnected || input.disabled || input.readOnly) return false;
    const r = input.getBoundingClientRect();
    if (r.width < 40 || r.height < 14) return false;
    const st = getComputedStyle(input);
    return st.visibility !== 'hidden' && st.display !== 'none' && Number(st.opacity) > 0.05;
  };
  const USER_SEL = 'input[type="email"], input[type="text"], input[type="tel"], input:not([type])';

  function findLoginFields() {
    const groups = new Map();
    for (const pass of document.querySelectorAll('input[type="password"]')) {
      if (!visible(pass)) continue;
      const scope = pass.form || document;
      if (!groups.has(scope)) groups.set(scope, { scope, passwords: [], user: null });
      groups.get(scope).passwords.push(pass);
    }
    for (const group of groups.values()) {
      const first = group.passwords[0];
      for (const input of group.scope.querySelectorAll(USER_SEL)) {
        if (visible(input) && input.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING) group.user = input;
      }
    }
    // Login em duas etapas: só o campo de usuário visível.
    if (!groups.size) {
      const lone = [...document.querySelectorAll(USER_SEL)].find(
        (i) => visible(i) && /user|login|email|usuario|username/i.test(`${i.name} ${i.id} ${i.autocomplete}`),
      );
      if (lone) groups.set(lone.form || document, { scope: lone.form || document, passwords: [], user: lone });
    }
    return [...groups.values()];
  }

  const isNewPasswordForm = (group) =>
    group.passwords.length >= 2 || group.passwords.some((p) => /new-password/i.test(p.autocomplete || ''));

  // ---------- Ícones ----------

  const icons = new Map(); // input -> { button, group }
  let menu = null;

  function placeIcon(input, button) {
    const r = input.getBoundingClientRect();
    const size = Math.min(18, Math.max(14, r.height - 8));
    button.style.width = button.style.height = `${size}px`;
    button.style.top = `${r.top + (r.height - size) / 2}px`;
    button.style.left = `${r.right - size - 6}px`;
    button.style.display = r.bottom < 0 || r.top > innerHeight ? 'none' : '';
  }

  function scan() {
    const groups = findLoginFields();
    const seen = new Set();
    for (const group of groups) {
      for (const input of [group.user, ...group.passwords].filter(Boolean)) {
        seen.add(input);
        let entry = icons.get(input);
        if (!entry) {
          const button = el('button', { className: 'icon', title: 'TeamPass', type: 'button' }, logo());
          button.addEventListener('mousedown', (e) => e.preventDefault());
          button.addEventListener('click', (e) => {
            if (!e.isTrusted) return;
            e.stopPropagation();
            openMenu(input, icons.get(input).group);
          });
          root.append(button);
          entry = { button, group };
          icons.set(input, entry);
        }
        entry.group = group;
        placeIcon(input, entry.button);
      }
    }
    for (const [input, entry] of icons) {
      if (!seen.has(input)) {
        entry.button.remove();
        icons.delete(input);
      }
    }
  }

  let raf = 0;
  const reposition = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      for (const [input, entry] of icons) placeIcon(input, entry.button);
      if (menu?.anchor) positionMenu(menu.anchor);
    });
  };
  let scanTimer = 0;
  const scheduleScan = () => {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(scan, 300);
  };
  addEventListener('scroll', reposition, true);
  addEventListener('resize', reposition);
  new MutationObserver(scheduleScan).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['type', 'style', 'class', 'hidden'] });
  scan();

  // ---------- Menu ----------

  function closeMenu() {
    menu?.node.remove();
    menu = null;
  }
  function positionMenu(input) {
    const r = input.getBoundingClientRect();
    menu.node.style.left = `${Math.max(8, Math.min(r.left, innerWidth - 370))}px`;
    menu.node.style.top = `${r.bottom + 4}px`;
  }
  document.addEventListener('mousedown', (e) => {
    if (menu && !e.composedPath().includes(host)) closeMenu();
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  }, true);

  function setValue(input, value) {
    if (!input) return;
    input.focus();
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value')?.set;
    if (setter) setter.call(input, value);
    else input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  async function openMenu(input, group) {
    closeMenu();
    const node = el('div', { className: 'menu', role: 'menu' });
    menu = { node, anchor: input };
    root.append(node);
    positionMenu(input);
    node.append(el('div', { className: 'info', textContent: 'Carregando…' }));

    let data;
    try {
      data = await send('cs:items');
    } catch (err) {
      node.replaceChildren(el('div', { className: 'info', textContent: err.message }));
      return;
    }
    node.replaceChildren();
    if (!data.unlocked) {
      node.append(el('div', { className: 'info', textContent: 'TeamPass bloqueado. Clique no ícone da extensão na barra do navegador para entrar.' }));
    } else if (!data.items.length) {
      node.append(el('div', { className: 'info', textContent: 'Nenhuma credencial do TeamPass para este site.' }));
    }
    for (const item of data.items) {
      const b = el('button', { type: 'button', role: 'menuitem' }, el('div', { className: 't', textContent: item.label || '(sem nome)' }), el('div', { className: 's', textContent: item.login || '' }));
      b.addEventListener('click', async (e) => {
        if (!e.isTrusted) return;
        try {
          const cred = await send('cs:fill', { id: item.id });
          if (group.user && cred.login) setValue(group.user, cred.login);
          if (group.passwords[0]) setValue(group.passwords[0], cred.password);
          closeMenu();
        } catch (err) {
          node.replaceChildren(el('div', { className: 'info', textContent: err.message }));
        }
      });
      node.append(b);
    }
    if (group.passwords.length) {
      node.append(el('div', { className: 'sep' }));
      const gen = el('button', { type: 'button' }, el('div', { className: 't', textContent: 'Gerar senha forte' }), el('div', { className: 's', textContent: isNewPasswordForm(group) ? 'Preenche os campos de nova senha' : 'Preenche o campo de senha' }));
      gen.addEventListener('click', async (e) => {
        if (!e.isTrusted) return;
        const { generatorOptions } = await browser.storage.local.get('generatorOptions');
        const pwd = generatePassword(generatorOptions || {});
        const targets = isNewPasswordForm(group) && group.passwords.length >= 3 ? group.passwords.slice(1) : group.passwords;
        for (const p of targets) setValue(p, pwd);
        closeMenu();
      });
      node.append(gen);
    }
  }

  // ---------- Captura ao enviar o login ----------

  let lastCapture = '';
  function collect(scopeHint) {
    const groups = findLoginFields().filter((g) => g.passwords.some((p) => p.value));
    const group = groups.find((g) => scopeHint && (g.scope === scopeHint || g.scope.contains?.(scopeHint))) || groups[0];
    if (!group) return null;
    const values = group.passwords.map((p) => p.value).filter(Boolean);
    let password = values[0];
    // Troca de senha (atual, nova, confirmação): usa a nova.
    if (values.length >= 3) password = values[1];
    else if (values.length === 2 && values[0] !== values[1]) password = values[1];
    return { username: group.user?.value.trim() || shownUsername(), password };
  }

  // Usuário fora do formulário ou somente leitura (login em duas etapas).
  function shownUsername() {
    const input = [...document.querySelectorAll(`${USER_SEL}, input[type="hidden"][autocomplete="username"]`)].find(
      (i) => i.value.trim() && /user|login|email|usuario/i.test(`${i.name} ${i.id} ${i.autocomplete}`),
    );
    return input?.value.trim() || '';
  }

  async function onSubmitLike(target) {
    const cred = collect(target?.form || target);
    if (!cred?.password) return;
    const sig = `${cred.username}\u0000${cred.password}`;
    if (sig === lastCapture) return;
    lastCapture = sig;
    try {
      await send('cs:capture', cred);
      // A oferta é exibida quando o background avisa (cs:showPending).
    } catch {
      // sessão bloqueada ou TeamPass indisponível: não incomoda o usuário
    }
  }

  document.addEventListener('submit', (e) => e.isTrusted && onSubmitLike(e.target), true);
  document.addEventListener('click', (e) => {
    if (!e.isTrusted) return;
    const btn = e.target.closest?.('button, input[type="submit"], input[type="button"], [role="button"]');
    if (!btn || e.composedPath().includes(host)) return;
    const text = `${btn.textContent || ''} ${btn.value || ''} ${btn.id} ${btn.name || ''}`.toLowerCase();
    if (btn.type === 'submit' || /entrar|login|log in|sign in|acessar|continuar|salvar|save|cadastr|registr|submit/.test(text)) {
      onSubmitLike(btn);
    }
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.isTrusted && e.key === 'Enter' && e.target instanceof HTMLInputElement && e.target.type === 'password') onSubmitLike(e.target);
  }, true);

  // ---------- Barra "Salvar no TeamPass?" ----------

  let bar = null;
  async function showPendingBar() {
    if (bar) return;
    let pending;
    try {
      pending = await send('cs:pending');
    } catch {
      return;
    }
    if (!pending || bar) return;

    const node = el('div', { className: 'bar', role: 'dialog' });
    bar = node;
    const close = () => {
      node.remove();
      bar = null;
    };
    const msg = el('div', { className: 'msg' });
    const header = el('h3', {}, logo(), document.createTextNode(pending.kind === 'new' ? 'Salvar no TeamPass?' : 'Atualizar senha no TeamPass?'));
    node.append(header);

    let labelInput;
    let folderSelect;
    if (pending.kind === 'new') {
      node.append(el('div', { className: 's', textContent: `${pending.username || '(sem usuário)'} em ${pending.host}` }));
      labelInput = el('input', { value: pending.host, maxLength: 200 });
      folderSelect = el('select');
      for (const f of pending.folders) {
        folderSelect.append(el('option', { value: String(f.id), textContent: f.path, selected: f.id === pending.lastFolderId }));
      }
      node.append(el('label', { textContent: 'Nome' }), labelInput, el('label', { textContent: 'Pasta' }), folderSelect);
      if (!pending.folders.length) msg.append(el('span', { className: 'err', textContent: 'Nenhuma pasta disponível para o seu usuário.' }));
    } else {
      node.append(el('div', { className: 's', textContent: `"${pending.itemLabel}" · ${pending.username}` }));
    }

    const primary = el('button', { className: 'p', type: 'button', textContent: pending.kind === 'new' ? 'Salvar' : 'Atualizar' });
    const later = el('button', { type: 'button', textContent: 'Agora não' });
    node.append(msg, el('div', { className: 'row' }, later, primary));
    root.append(node);

    later.addEventListener('click', async (e) => {
      if (!e.isTrusted) return;
      close();
      await send('cs:resolve', { action: 'dismiss' }).catch(() => {});
    });
    primary.addEventListener('click', async (e) => {
      if (!e.isTrusted) return;
      primary.disabled = true;
      msg.replaceChildren();
      try {
        await send('cs:resolve', {
          action: pending.kind === 'new' ? 'save' : 'update',
          label: labelInput?.value.trim(),
          folderId: folderSelect ? Number(folderSelect.value) : undefined,
        });
        msg.append(el('span', { className: 'ok', textContent: pending.kind === 'new' ? 'Salvo no TeamPass.' : 'Senha atualizada.' }));
        setTimeout(close, 1800);
      } catch (err) {
        primary.disabled = false;
        msg.append(el('span', { className: 'err', textContent: err.message }));
        if (err.webUrl) {
          msg.append(document.createTextNode(' '), el('a', { href: err.webUrl, target: '_blank', rel: 'noopener', textContent: 'Abrir no TeamPass' }));
          primary.remove();
        }
      }
    });
  }

  browser.runtime.onMessage.addListener((message, sender) => {
    if (sender.id === browser.runtime.id && message?.type === 'cs:showPending') showPendingBar();
  });
  showPendingBar();
}
