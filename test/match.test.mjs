import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decideCapture, searchTermFor, sortByCloseness } from '../src/shared/match.js';

const base = [
  { id: 1, label: 'Central', login: '', password: 'a', url: 'http://10.0.0.5' },
  { id: 2, label: 'Porta 8081', login: 'admin', password: 'b', url: 'http://10.0.0.9:8081' },
  { id: 3, label: 'Porta 8082', login: 'admin', password: 'c', url: 'http://10.0.0.9:8082' },
  { id: 4, label: 'Sem endereço', login: 'joao', password: 'd', url: '' },
];
const decide = (url, username, password, ids, used) =>
  decideCapture({ url, username, password, used, matches: base.filter((i) => ids.includes(i.id)), readItem: async (id) => base.find((i) => i.id === id) ?? null })
    .then(({ kind, target }) => `${kind}:${target?.id ?? ''}`);

test('searchTermFor usa o domínio registrado, o IP ou o nome inteiro', () => {
  assert.equal(searchTermFor('https://www.exemplo.com.br/login?x=1'), 'exemplo.com.br');
  assert.equal(searchTermFor('https://erp.filial.exemplo.com.br/a'), 'exemplo.com.br');
  assert.equal(searchTermFor('https://app.exemplo.com/a'), 'exemplo.com');
  assert.equal(searchTermFor('http://10.0.0.5:8080/login'), '10.0.0.5');
  assert.equal(searchTermFor('http://servidor/login'), 'servidor');
});

test('sortByCloseness: mesma porta e mesmo caminho primeiro', () => {
  const items = [{ id: 1, url: 'https://a.test' }, { id: 2, url: 'https://a.test/zabbix' }, { id: 3, url: 'https://a.test:8443' }];
  assert.equal(sortByCloseness('https://a.test/zabbix/login', items)[0].id, 2);
  assert.equal(sortByCloseness('https://a.test:8443/x', items)[0].id, 3);
});

test('item sem usuário: mesma senha é conhecida, senha nova atualiza', async () => {
  assert.equal(await decide('http://10.0.0.5/login', '', 'a', [1]), 'known:1');
  assert.equal(await decide('http://10.0.0.5/login', 'admin', 'a', [1]), 'known:1');
  assert.equal(await decide('http://10.0.0.5/login', '', 'z', [1]), 'update:1');
  assert.equal(await decide('http://10.0.0.5/login', 'outro', 'z', [1]), 'new:');
});

test('portas diferentes não se misturam', async () => {
  assert.equal(await decide('http://10.0.0.9:8082/', 'admin', 'z', [2, 3]), 'update:3');
  assert.equal(await decide('http://10.0.0.9:8083/', 'admin', 'b', [2, 3]), 'new:');
});

test('item usado pela busca, sem endereço cadastrado', async () => {
  const url = 'https://portal.test/login';
  assert.equal(await decide(url, 'joao', 'd', []), 'new:');
  assert.equal(await decide(url, 'joao', 'd', [], { id: 4, how: 'copy' }), 'known:4');
  assert.equal(await decide(url, 'joao', 'z', [], { id: 4, how: 'fill' }), 'update:4');
  assert.equal(await decide(url, 'joao', 'z', [], { id: 4, how: 'copy' }), 'new:');
  assert.equal(await decide(url, 'maria', 'd', [], { id: 4, how: 'fill' }), 'new:');
  assert.equal(await decide(url, 'joao', 'd', [], { id: 99, how: 'fill' }), 'new:');
});
