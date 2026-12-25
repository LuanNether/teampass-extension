// Escolha do item do TeamPass que corresponde a uma página ou a um login enviado.
// Funções puras (sem APIs do navegador), testáveis no Node.

import { foldText, hostOf, parseLooseUrl } from './url.js';

// Segundo nível reservado em domínios de país: exemplo.com.br, exemplo.co.uk.
const SECOND_LEVEL = new Set(['com', 'net', 'org', 'gov', 'edu', 'mil', 'co', 'ac', 'jus', 'leg', 'ind', 'adv', 'eng', 'inf', 'tur']);
const MAX_COMPARED = 8;

// Trecho a procurar no TeamPass, que testa "o endereço do item contém X". Precisa ser
// o domínio: com o endereço inteiro da página, o caminho (/login, ?next=…) impede o achado.
export function searchTermFor(pageUrl) {
  const host = hostOf(pageUrl);
  const labels = host.split('.');
  if (/^[\d.]+$/.test(host) || host.startsWith('[') || labels.length <= 2) return host;
  const [second, top] = labels.slice(-2);
  return labels.slice(top.length === 2 && SECOND_LEVEL.has(second) ? -3 : -2).join('.');
}

function closeness(pageUrl, itemUrl) {
  const page = parseLooseUrl(pageUrl);
  const item = parseLooseUrl(itemUrl);
  if (!page || !item) return 0;
  const path = item.pathname.replace(/\/+$/, '');
  return (
    (hostOf(pageUrl) === hostOf(itemUrl) ? 10_000 : 0) +
    (page.port === item.port ? 5_000 : 0) +
    (path && `${page.pathname}/`.startsWith(`${path}/`) ? Math.min(path.length, 4_000) : 0)
  );
}

// Mais parecidos primeiro: mesmo host, mesma porta, mesmo caminho.
export function sortByCloseness(pageUrl, items) {
  return items
    .map((item) => ({ item, score: closeness(pageUrl, item.url) }))
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}

// Portas diferentes no mesmo endereço costumam ser equipamentos diferentes.
function samePort(pageUrl, items) {
  const port = parseLooseUrl(pageUrl)?.port ?? '';
  const portOf = (item) => parseLooseUrl(item.url)?.port ?? '';
  const exact = items.filter((i) => portOf(i) === port);
  return exact.length ? exact : items.filter((i) => portOf(i) === '');
}

const sameLogin = (a, b) => foldText(a).trim() === foldText(b).trim();
// Sem usuário de um dos lados não há como afirmar que são contas diferentes.
const mayBeSameLogin = (a, b) => !a || !b || sameLogin(a, b);

// Decide se o login enviado já é conhecido, atualiza um item ou é novo.
// used: item preenchido ({ how: 'fill' }) ou copiado ({ how: 'copy' }) há pouco nesta aba.
// readItem(id): { id, label, login, password }, ou null se não puder ser lido.
export async function decideCapture({ url, username = '', password, matches, used = null, readItem }) {
  if (used) {
    const item = await readItem(used.id);
    if (item && mayBeSameLogin(item.login, username)) {
      if (item.password === password) return { kind: 'known', target: item };
      if (used.how === 'fill') return { kind: 'update', target: item };
    }
  }
  const candidates = samePort(url, sortByCloseness(url, matches)).filter((i) => mayBeSameLogin(i.login, username));
  const exact = candidates.filter((i) => sameLogin(i.login, username));
  const ordered = [...exact, ...candidates.filter((i) => !exact.includes(i))];
  const read = await Promise.all(ordered.slice(0, MAX_COMPARED).map((i) => readItem(i.id)));
  const known = read.find((i) => i && i.password === password);
  if (known) return { kind: 'known', target: known };
  const target = exact[0] ?? (!username && candidates.length === 1 ? candidates[0] : null);
  return target ? { kind: 'update', target } : { kind: 'new', target: null };
}
