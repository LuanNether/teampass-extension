// Só no Chromium: o service worker não acessa a área de transferência. Este documento
// invisível existe apenas durante a limpeza (navigator.clipboard exige foco; execCommand não).
import browser from '../shared/browser.js';

browser.runtime.onMessage.addListener((message, sender) => {
  if (sender.id !== browser.runtime.id || message?.type !== 'offscreen:clearClipboard') return undefined;
  let done = false;
  const onCopy = (event) => {
    event.preventDefault();
    // Um espaço: com texto vazio o Chromium manteria o conteúdo anterior.
    event.clipboardData.setData('text/plain', ' ');
    done = true;
  };
  document.addEventListener('copy', onCopy, { once: true });
  document.execCommand('copy');
  document.removeEventListener('copy', onCopy);
  return Promise.resolve({ ok: done });
});
