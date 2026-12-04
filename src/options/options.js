import browser from '../shared/browser.js';
import { getSettings, saveSettings } from '../shared/settings.js';
import { normalizeServerUrl, originPattern } from '../shared/url.js';

const $ = (id) => document.getElementById(id);
const FIELDS = ['serverUrl', 'apiKey', 'login', 'autoLockMinutes'];
const PAGE_ORIGINS = ['https://*/*', 'http://*/*'];

async function showIntegration() {
  const granted = await browser.permissions.contains({ origins: PAGE_ORIGINS });
  const { pageIntegration } = await browser.storage.local.get('pageIntegration');
  $('pageIntegration').checked = Boolean(pageIntegration) && granted;
  $('integration-status').textContent = pageIntegration && !granted ? '⚠ Ativada, mas a permissão de acesso aos sites foi negada.' : '';
}

function showMessage(text, kind = 'error') {
  const el = $('message');
  el.textContent = text;
  el.className = `msg ${kind}`;
  el.hidden = !text;
}

async function showPermission(serverUrl) {
  if (!serverUrl) {
    $('permission').textContent = '';
    return;
  }
  try {
    const granted = await browser.permissions.contains({ origins: [originPattern(normalizeServerUrl(serverUrl))] });
    $('permission').textContent = granted ? '✓ Acesso ao servidor concedido' : '⚠ Acesso ao servidor pendente';
  } catch {
    $('permission').textContent = '';
  }
}

async function load() {
  const settings = await getSettings();
  for (const key of FIELDS) {
    $(key).value = settings[key] ?? '';
    $(key).disabled = settings.managedKeys.includes(key);
  }
  $('keepAlive').checked = Boolean(settings.keepAlive);
  $('keepAlive').disabled = settings.managedKeys.includes('keepAlive');
  $('autoLockMinutes').disabled ||= $('keepAlive').checked;
  $('managed').hidden = settings.managedKeys.length === 0;
  await showPermission(settings.serverUrl);
  await showIntegration();
}

$('pageIntegration').addEventListener('change', (event) => {
  const enable = event.target.checked;
  // Firefox: o pedido de permissão precisa ser síncrono no gesto do usuário.
  const request = enable ? browser.permissions.request({ origins: PAGE_ORIGINS }) : Promise.resolve(false);
  (async () => {
    const granted = await request;
    await browser.storage.local.set({ pageIntegration: enable && granted });
    await browser.runtime.sendMessage({ type: 'syncContentScripts' });
    await showIntegration();
    if (enable && !granted) showMessage('Permissão negada: a integração com páginas não foi ativada.', 'warn');
    else showMessage(enable ? 'Integração com páginas ativada. Recarregue as abas abertas.' : 'Integração com páginas desativada.', 'ok');
  })().catch((err) => showMessage(err.message || String(err)));
});

$('form').addEventListener('submit', (event) => {
  event.preventDefault();
  showMessage('');

  let serverUrl;
  try {
    serverUrl = normalizeServerUrl($('serverUrl').value);
  } catch (err) {
    showMessage(err.message);
    return;
  }

  // Firefox: permissions.request() só é aceito se for chamado de forma síncrona
  // dentro do evento do usuário — por isso vem antes de qualquer await.
  const permissionRequest = browser.permissions.request({ origins: [originPattern(serverUrl)] });

  (async () => {
    const granted = await permissionRequest;
    const minutes = Math.min(480, Math.max(1, Math.round(Number($('autoLockMinutes').value) || 15)));
    await saveSettings({
      serverUrl,
      apiKey: $('apiKey').value.trim(),
      login: $('login').value.trim(),
      autoLockMinutes: minutes,
      keepAlive: $('keepAlive').checked,
    });
    // Mudança de servidor/credenciais invalida a sessão atual.
    await browser.runtime.sendMessage({ type: 'logout' });
    $('serverUrl').value = serverUrl;
    $('autoLockMinutes').value = minutes;
    await showPermission(serverUrl);
    if (granted) showMessage('Configurações salvas.', 'ok');
    else showMessage('Configurações salvas, mas o acesso ao servidor foi negado. A extensão não conseguirá contatar o TeamPass.', 'warn');
  })().catch((err) => showMessage(err.message || String(err)));
});

$('keepAlive').addEventListener('change', () => {
  $('autoLockMinutes').disabled = $('keepAlive').checked;
});

load().catch((err) => showMessage(err.message || String(err)));
