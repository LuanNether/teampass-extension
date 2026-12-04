// Ponto único de acesso às WebExtensions APIs.
// No Firefox o polyfill devolve o `browser` nativo; no Chromium ele embrulha
// `chrome.*` com Promises e trata o retorno de Promise em runtime.onMessage.
import browser from 'webextension-polyfill';

export default browser;
