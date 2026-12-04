// Funções puras de URL (sem dependência de APIs do navegador) — testáveis no Node.

export function parseLooseUrl(value) {
  if (!value || typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    return new URL(withScheme);
  } catch {
    return null;
  }
}

export function hostOf(value) {
  const url = parseLooseUrl(value);
  if (!url || !url.hostname) return '';
  return url.hostname.toLowerCase().replace(/^www\./, '').replace(/\.$/, '');
}

// O site da aba corresponde ao do item quando o host é igual ou é subdomínio dele.
export function hostMatches(pageUrl, itemUrl) {
  const page = hostOf(pageUrl);
  const item = hostOf(itemUrl);
  if (!page || !item) return false;
  return page === item || page.endsWith(`.${item}`);
}

export function isLocalHost(hostname) {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

// Páginas onde é seguro preencher sem confirmação: HTTPS (ou localhost).
export function isSecurePageUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol === 'https:') return true;
  return url.protocol === 'http:' && isLocalHost(url.hostname);
}

// Páginas onde nenhum navegador permite injeção de scripts.
export function isInjectableUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  return url.protocol === 'https:' || url.protocol === 'http:';
}

// Normaliza a URL base do TeamPass: exige HTTPS e remove barras/sufixos da API.
export function normalizeServerUrl(value) {
  const url = parseLooseUrl(value);
  if (!url) throw new Error('Informe a URL do TeamPass.');
  if (url.protocol !== 'https:') throw new Error('O TeamPass deve ser acessado por HTTPS.');
  let path = url.pathname.replace(/\/+$/, '');
  path = path.replace(/\/api(\/index\.php)?$/i, '').replace(/\/index\.php$/i, '');
  return `${url.origin}${path}`;
}

// Padrão de permissão de host SEM porta: o Firefox não aceita porta em match
// patterns (a permissão não casaria), e no Chromium o padrão sem porta cobre todas.
export function originPattern(serverUrl) {
  const url = new URL(serverUrl);
  return `${url.protocol}//${url.hostname}/*`;
}

// Comparação sem acentos e sem diferença de maiúsculas.
export function foldText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}
