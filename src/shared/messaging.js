import browser from './browser.js';

// Envia uma mensagem ao background e converte { ok:false } em exceção.
export async function send(type, payload = {}) {
  const response = await browser.runtime.sendMessage({ type, ...payload });
  if (!response) throw new Error('Sem resposta do background.');
  if (!response.ok) {
    const err = new Error(response.error?.message || 'Erro desconhecido');
    err.code = response.error?.code;
    err.webUrl = response.error?.webUrl;
    throw err;
  }
  return response.data;
}
