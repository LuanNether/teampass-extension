// Testa o build real de todos os navegadores em um diretório temporário.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, stat } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { buildTarget } from '../scripts/build.mjs';
import { TARGETS } from '../src/manifest.mjs';

const tmp = await mkdtemp(path.join(os.tmpdir(), 'teampass-build-'));
test.after(() => rm(tmp, { recursive: true, force: true }));

for (const target of TARGETS) {
  test(`build ${target}: arquivos referenciados pelo manifest existem`, async () => {
    const dir = await buildTarget(target, { outRoot: tmp, teampassUrl: '' });
    const manifest = JSON.parse(await readFile(path.join(dir, 'manifest.json'), 'utf8'));
    const referenced = [
      manifest.action.default_popup,
      manifest.options_ui.page,
      ...(manifest.background.scripts || [manifest.background.service_worker]),
      ...Object.values(manifest.icons),
      ...(manifest.storage ? [manifest.storage.managed_schema] : []),
    ];
    for (const file of referenced) assert.ok((await stat(path.join(dir, file))).isFile(), `${file} ausente`);
  });

  test(`build ${target}: HTML sem scripts inline nem recursos externos (CSP)`, async () => {
    const dir = path.join(tmp, target);
    for (const page of ['popup/popup.html', 'options/options.html']) {
      const html = await readFile(path.join(dir, page), 'utf8');
      assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>/i, `${page} tem script inline`);
      assert.doesNotMatch(html, /\son[a-z]+=/i, `${page} tem handler inline`);
      assert.doesNotMatch(html, /(src|href)="https?:/i, `${page} carrega recurso externo`);
      for (const [, ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
        assert.ok((await stat(path.resolve(path.dirname(path.join(dir, page)), ref))).isFile(), `${page}: ${ref} ausente`);
      }
    }
  });

  test(`build ${target}: bundles sem eval/Function e sem imports soltos`, async () => {
    const dir = path.join(tmp, target);
    for (const file of ['background.js', 'popup/popup.js', 'options/options.js', 'content.js']) {
      const js = await readFile(path.join(dir, file), 'utf8');
      assert.doesNotMatch(js, /\beval\(|new Function\(/, `${file} usa eval`);
      assert.doesNotMatch(js, /^\s*import\s/m, `${file} tem import não empacotado`);
    }
  });
}

test('ícones PNG válidos', async () => {
  const files = await readdir(path.join(tmp, 'chromium', 'icons'));
  assert.equal(files.length, 4);
  const png = await readFile(path.join(tmp, 'chromium', 'icons', 'icon-128.png'));
  assert.deepEqual([...png.subarray(1, 4)], [0x50, 0x4e, 0x47]);
  assert.equal(png.readUInt32BE(16), 128);
});
