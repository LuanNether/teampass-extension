// Cópia para a área de transferência a partir de um texto ou de uma Promise.
//
// O Safari só aceita a cópia se ela começar dentro do gesto do usuário. Quando o
// texto ainda vem do servidor (ex.: senha), esperar a resposta antes de copiar
// perde o gesto e a cópia é recusada. Por isso, no Safari, a escrita começa na
// hora e recebe a Promise do texto (ClipboardItem). Chame sem `await` antes.

/* global __TARGET__ */
export const IS_SAFARI = typeof __TARGET__ !== 'undefined' && __TARGET__ === 'safari';

export async function copyText(source, { safari = IS_SAFARI, clipboard = navigator.clipboard, Item = globalThis.ClipboardItem } = {}) {
  if (!safari || typeof source === 'string') {
    await clipboard.writeText(await source);
    return;
  }
  const text = Promise.resolve(source);
  const blob = text.then((value) => new Blob([value], { type: 'text/plain' }));
  // Se o texto falhar, o erro mostrado deve ser o original, não o da cópia.
  blob.catch(() => {});
  await Promise.all([text, clipboard.write([new Item({ 'text/plain': blob })])]);
}
