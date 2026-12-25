import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateManifest, TARGETS } from '../src/manifest.mjs';

const version = '1.2.3';

test('gera todos os alvos com a mesma interface e permissões', () => {
  const [chromium, firefox, safari] = TARGETS.map((t) => generateManifest(t, { version }));
  for (const m of [chromium, firefox, safari]) {
    assert.equal(m.manifest_version, 3);
    assert.equal(m.version, version);
    assert.equal(m.action.default_popup, 'popup/popup.html');
    assert.equal(m.options_ui.page, 'options/options.html');
  }
  for (const m of [firefox, safari]) {
    // offscreen: só o Chromium precisa, para limpar a área de transferência.
    assert.deepEqual(chromium.permissions, [...m.permissions, 'offscreen']);
    assert.deepEqual(chromium.optional_host_permissions, m.optional_host_permissions);
    assert.deepEqual(chromium.content_security_policy, m.content_security_policy);
  }
});

test('Chromium usa service worker e não tem chaves do Firefox', () => {
  const m = generateManifest('chromium', { version });
  assert.deepEqual(m.background, { service_worker: 'background.js' });
  assert.equal(m.browser_specific_settings, undefined);
  assert.equal(m.storage.managed_schema, 'managed_schema.json');
});

test('Firefox usa background.scripts e define o ID gecko', () => {
  const m = generateManifest('firefox', { version, geckoId: 'x@y' });
  assert.deepEqual(m.background, { scripts: ['background.js'] });
  assert.equal(m.browser_specific_settings.gecko.id, 'x@y');
  assert.match(m.browser_specific_settings.gecko.strict_min_version, /^\d+\.0$/);
  assert.equal(m.storage, undefined);
  assert.equal(m.minimum_chrome_version, undefined);
});

test('Safari usa background.scripts e não tem chaves dos outros navegadores', () => {
  const m = generateManifest('safari', { version });
  assert.deepEqual(m.background, { scripts: ['background.js'] });
  assert.deepEqual(m.browser_specific_settings, { safari: { strict_min_version: '16.4' } });
  assert.equal(m.storage, undefined);
  assert.equal(m.minimum_chrome_version, undefined);
});

test('URL corporativa vira host_permission fixa e exige HTTPS', () => {
  const m = generateManifest('firefox', { version, teampassUrl: 'https://tp.exemplo.com.br/teampass' });
  assert.deepEqual(m.host_permissions, ['https://tp.exemplo.com.br/*']);
  assert.throws(() => generateManifest('chromium', { version, teampassUrl: 'http://tp.exemplo.com.br' }), /HTTPS/);
  // Firefox não aceita porta em match patterns: a permissão é sempre sem porta.
  assert.deepEqual(generateManifest('firefox', { version, teampassUrl: 'https://tp.local:8443/x' }).host_permissions, ['https://tp.local/*']);
});

test('rejeita alvo e versão inválidos', () => {
  assert.throws(() => generateManifest('netscape', { version }), /Alvo/);
  assert.throws(() => generateManifest('chromium', { version: '1.0.0-beta' }), /Versão/);
});

test('CSP das páginas da extensão não permite scripts externos nem inline', () => {
  const csp = generateManifest('chromium', { version }).content_security_policy.extension_pages;
  assert.match(csp, /script-src 'self'(;|$)/);
  assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval|https?:/);
});
