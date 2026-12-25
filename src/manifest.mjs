// Gera o manifest.json de cada navegador a partir de uma única definição.
// Usado pelo build (scripts/build.mjs) e pelos testes.

export const TARGETS = ['chromium', 'firefox', 'safari'];

export const FIREFOX_MIN_VERSION = '140.0';
export const CHROMIUM_MIN_VERSION = '116';
// 16.4: primeira versão com storage.session e scripting.registerContentScripts.
export const SAFARI_MIN_VERSION = '16.4';
export const DEFAULT_GECKO_ID = 'teampass-browser-extension@selfhosted';

// Valida e devolve a origem HTTPS (ex.: "https://teampass.exemplo.com.br").
export function httpsOrigin(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(`URL do TeamPass inválida: ${url}`);
  }
  if (parsed.protocol !== 'https:') {
    throw new Error(`O TeamPass deve ser acessado por HTTPS: ${url}`);
  }
  return parsed.origin;
}

/**
 * @param {'chromium'|'firefox'|'safari'} target
 * @param {{version: string, teampassUrl?: string, geckoId?: string}} options
 */
export function generateManifest(target, { version, teampassUrl = '', geckoId = DEFAULT_GECKO_ID }) {
  if (!TARGETS.includes(target)) {
    throw new Error(`Alvo desconhecido: ${target}. Use: ${TARGETS.join(', ')}`);
  }
  if (!/^\d+(\.\d+){0,3}$/.test(version)) {
    throw new Error(`Versão inválida para extensões: ${version}`);
  }

  const icons = { 16: 'icons/icon-16.png', 32: 'icons/icon-32.png', 48: 'icons/icon-48.png', 128: 'icons/icon-128.png' };

  const manifest = {
    manifest_version: 3,
    name: 'TeamPass',
    short_name: 'TeamPass',
    version,
    description: 'Cliente não oficial para o seu servidor TeamPass: busca, gerador, preenchimento e salvamento de senhas.',
    icons,
    action: {
      default_title: 'TeamPass',
      default_popup: 'popup/popup.html',
      default_icon: icons,
    },
    options_ui: {
      page: 'options/options.html',
      open_in_tab: true,
    },
    // Sem content scripts permanentes: o preenchimento é injetado sob demanda
    // (activeTab + scripting) apenas na aba em que o usuário clicou.
    permissions: ['storage', 'activeTab', 'scripting', 'alarms', 'clipboardWrite'],
    // Sem porta: o Firefox não aceita porta em match patterns.
    host_permissions: teampassUrl ? [`https://${new URL(httpsOrigin(teampassUrl)).hostname}/*`] : [],
    // Servidor configurado em tempo de execução: a permissão é pedida ao salvar as opções.
    // http também: a integração com páginas (opcional) detecta logins em qualquer site.
    optional_host_permissions: ['https://*/*', 'http://*/*'],
    content_security_policy: {
      extension_pages: "script-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'",
    },
    commands: {
      _execute_action: {
        suggested_key: { default: 'Alt+Shift+P' },
        description: 'Abrir o TeamPass',
      },
    },
  };

  if (target === 'chromium') {
    manifest.minimum_chrome_version = CHROMIUM_MIN_VERSION;
    manifest.background = { service_worker: 'background.js' };
    // Limpa a área de transferência mesmo com o painel fechado (ver src/offscreen).
    manifest.permissions.push('offscreen');
    // Configuração corporativa via política (storage.managed). O Firefox lê
    // esses valores do policies.json e não reconhece esta chave.
    manifest.storage = { managed_schema: 'managed_schema.json' };
  } else if (target === 'safari') {
    // Event page, como no Firefox. Sem `storage`: o Safari não tem storage.managed.
    manifest.background = { scripts: ['background.js'] };
    manifest.browser_specific_settings = { safari: { strict_min_version: SAFARI_MIN_VERSION } };
  } else {
    // O Firefox não usa service workers em extensões: usa "event page".
    manifest.background = { scripts: ['background.js'] };
    manifest.browser_specific_settings = {
      gecko: {
        id: geckoId,
        strict_min_version: FIREFOX_MIN_VERSION,
        data_collection_permissions: {
          required: ['authenticationInfo', 'websiteActivity'],
        },
      },
    };
  }

  return manifest;
}
