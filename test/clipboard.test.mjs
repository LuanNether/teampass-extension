import { test } from 'node:test';
import assert from 'node:assert/strict';
import { copyText } from '../src/shared/clipboard.js';

class Item {
  constructor(data) {
    this.data = data;
  }
}

function fakeClipboard() {
  const calls = [];
  return {
    calls,
    writeText: async (text) => void calls.push(['writeText', text]),
    write: async ([item]) => {
      calls.push(['write']);
      calls.push(['texto', await (await item.data['text/plain']).text()]);
    },
  };
}

test('Safari: a cópia começa no gesto, antes de o texto chegar do servidor', async () => {
  const clipboard = fakeClipboard();
  let deliver;
  const done = copyText(new Promise((resolve) => (deliver = resolve)), { safari: true, clipboard, Item });
  assert.deepEqual(clipboard.calls, [['write']]);
  deliver('s3nha');
  await done;
  assert.deepEqual(clipboard.calls, [['write'], ['texto', 's3nha']]);
});

test('Safari: se o servidor falhar, o erro original é mantido', async () => {
  const failure = new Error('Sessão expirada');
  await assert.rejects(copyText(Promise.reject(failure), { safari: true, clipboard: fakeClipboard(), Item }), failure);
});

test('Safari: texto já disponível usa writeText', async () => {
  const clipboard = fakeClipboard();
  await copyText('usuario', { safari: true, clipboard, Item });
  assert.deepEqual(clipboard.calls, [['writeText', 'usuario']]);
});

test('Chromium e Firefox continuam usando writeText', async () => {
  const clipboard = fakeClipboard();
  await copyText(Promise.resolve('s3nha'), { safari: false, clipboard, Item });
  assert.deepEqual(clipboard.calls, [['writeText', 's3nha']]);
});
