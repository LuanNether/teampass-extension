import { test } from 'node:test';
import assert from 'node:assert/strict';
import { foldText, hostMatches, hostOf, isInjectableUrl, isSecurePageUrl, normalizeServerUrl, originPattern } from '../src/shared/url.js';

test('hostOf aceita URLs sem esquema e remove www', () => {
  assert.equal(hostOf('www.Exemplo.com.br/login'), 'exemplo.com.br');
  assert.equal(hostOf('https://erp.exemplo.com.br:8443/x'), 'erp.exemplo.com.br');
  assert.equal(hostOf(''), '');
});

test('hostMatches: mesmo host ou subdomínio, nunca sufixo parcial', () => {
  assert.ok(hostMatches('https://www.exemplo.com.br/a', 'exemplo.com.br'));
  assert.ok(hostMatches('https://erp.exemplo.com.br', 'https://exemplo.com.br'));
  assert.ok(!hostMatches('https://exemplo.com.br.evil.com', 'exemplo.com.br'));
  assert.ok(!hostMatches('https://evilexemplo.com.br', 'exemplo.com.br'));
  assert.ok(!hostMatches('https://exemplo.com.br', 'erp.exemplo.com.br'));
});

test('páginas seguras e injetáveis', () => {
  assert.ok(isSecurePageUrl('https://a.com'));
  assert.ok(isSecurePageUrl('http://localhost:8080'));
  assert.ok(!isSecurePageUrl('http://a.com'));
  assert.ok(isInjectableUrl('http://a.com'));
  assert.ok(!isInjectableUrl('chrome://settings'));
  assert.ok(!isInjectableUrl('about:addons'));
  assert.ok(!isInjectableUrl('moz-extension://x/popup.html'));
});

test('normalizeServerUrl exige HTTPS e remove sufixos da API', () => {
  assert.equal(normalizeServerUrl('teampass.exemplo.com.br/'), 'https://teampass.exemplo.com.br');
  assert.equal(normalizeServerUrl('https://srv/teampass/api/index.php'), 'https://srv/teampass');
  assert.equal(normalizeServerUrl('https://srv/teampass/api/'), 'https://srv/teampass');
  assert.throws(() => normalizeServerUrl('http://srv'), /HTTPS/);
  assert.throws(() => normalizeServerUrl(''), /URL/);
  assert.equal(originPattern('https://srv:8443/teampass'), 'https://srv/*');
});

test('foldText ignora acentos e maiúsculas', () => {
  assert.equal(foldText('Roteador Ação'), 'roteador acao');
});
