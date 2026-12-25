import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TeamPassClient, TeamPassError, classifyError, customFieldsOf, decodeJwtExpiry, describeAuthFailure, flattenFolders, normalizeItem, parseLenientJson, privateKeyOf, searchItems, toList } from '../src/background/teampass.js';

function mockFetch(routes) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url: new URL(url), init });
    const u = new URL(url);
    const key = u.pathname.replace(/^.*\/api\/index\.php\//, '');
    const route = routes[key];
    if (!route) return new Response(JSON.stringify({ error: 'not found' }), { status: 404 });
    const { status = 200, body } = typeof route === 'function' ? route(u, init) : route;
    return new Response(typeof body === 'string' ? body : JSON.stringify(body), { status });
  };
  return { fetchImpl, calls };
}

const jwt = (payload) => `x.${Buffer.from(JSON.stringify(payload)).toString('base64url')}.y`;

test('authorize envia JSON para /api/index.php/authorize e devolve o token', async () => {
  const { fetchImpl, calls } = mockFetch({ authorize: { body: { token: 'T' } } });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local/teampass/', fetchImpl });
  assert.equal(await client.authorize({ login: 'u', password: 'p', apikey: 'k' }), 'T');
  assert.equal(calls[0].url.href, 'https://tp.local/teampass/api/index.php/authorize');
  assert.equal(calls[0].init.method, 'POST');
  assert.deepEqual(JSON.parse(calls[0].init.body), { login: 'u', password: 'p', apikey: 'k' });
  assert.equal(calls[0].init.credentials, 'omit');
});

test('requisições autenticadas usam Bearer token', async () => {
  const { fetchImpl, calls } = mockFetch({ 'item/get': { body: [{ id: 7, label: 'A', pwd: 's' }] } });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  const raw = await client.getItem('TOKEN', 7);
  assert.equal(raw.pwd, 's');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer TOKEN');
  assert.equal(calls[0].url.searchParams.get('id'), '7');
});

test('401 vira TeamPassError com code auth', async () => {
  const { fetchImpl } = mockFetch({ authorize: { status: 401, body: { error: 'Login failed' } } });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  await assert.rejects(client.authorize({ login: 'u', password: 'x', apikey: 'k' }), (err) => {
    assert.ok(err instanceof TeamPassError);
    assert.equal(err.code, 'auth');
    assert.equal(err.status, 401);
    assert.equal(err.detail, 'Login failed');
    return true;
  });
});

test('resposta HTML (URL errada) gera erro de formato', async () => {
  const { fetchImpl } = mockFetch({ authorize: { body: '<html>login</html>' } });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  await assert.rejects(client.authorize({ login: 'u', password: 'p', apikey: 'k' }), /não é JSON/);
});

test('falha de rede vira erro legível', async () => {
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl: async () => { throw new TypeError('Failed to fetch'); } });
  await assert.rejects(client.listFolders('T'), (err) => err.code === 'network');
});

test('itemsForUrl usa findByUrl quando disponível', async () => {
  const { fetchImpl, calls } = mockFetch({
    'item/findByUrl': { body: [{ id: 1, label: 'ERP', url: 'https://erp.exemplo.com.br', login: 'a', pwd: 'x' }] },
  });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  const items = await client.itemsForUrl('T', 'https://erp.exemplo.com.br/login');
  assert.equal(items.length, 1);
  assert.equal(items[0].label, 'ERP');
  assert.equal('pwd' in items[0], false, 'item normalizado não carrega a senha');
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.searchParams.get('url'), 'exemplo.com.br', 'procura pelo domínio, não pelo endereço inteiro');
});

test('itemsForUrl faz fallback para filtro local quando findByUrl não existe', async () => {
  const { fetchImpl, calls } = mockFetch({
    'item/findByUrl': { status: 404, body: { error: 'API requested action is not allowed for this user' } },
    'folder/listFolders': { body: [{ id: 3, title: 'Infra', isVisible: true, childrens: [] }, { id: 4, title: 'ERP', isVisible: true, childrens: [] }] },
    'item/inFolders': (u) => {
      assert.deepEqual(JSON.parse(u.searchParams.get('folders')), [3, 4]);
      return {
        body: [
          { id: 10, label: 'Mikrotik', url: 'https://rb.exemplo.com.br', login: 'admin', id_tree: 3 },
          { id: 11, label: 'ERP', url: 'erp.exemplo.com.br', login: 'fin', id_tree: 4 },
          { id: 11, label: 'ERP dup', url: 'erp.exemplo.com.br', login: 'fin', id_tree: 4 },
        ],
      };
    },
  });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  const items = await client.itemsForUrl('T', 'https://erp.exemplo.com.br/');
  assert.deepEqual(items.map((i) => i.id), [11]);
  assert.equal(calls[0].url.pathname.endsWith('item/findByUrl'), true);
});

test('toList, normalizeItem e searchItems', () => {
  assert.deepEqual(toList({ data: [{ id: 1 }] }), [{ id: 1 }]);
  assert.deepEqual(toList({ a: { id: 1 }, b: { id: 2 } }), [{ id: 1 }, { id: 2 }]);
  assert.deepEqual(toList(null), []);
  const item = normalizeItem({ id: '5', label: ' Rádio ', login: 'adm', description: '<p>Torre&nbsp;norte</p>', id_tree: '9' });
  assert.equal(item.id, 5);
  assert.equal(item.label, 'Rádio');
  assert.equal(item.description, 'Torre norte');
  assert.equal(item.folderId, 9);
  assert.deepEqual(searchItems([item], 'radio NORTE').map((i) => i.id), [5]);
  assert.deepEqual(searchItems([item], ''), []);
});

test('decodeJwtExpiry lê exp em milissegundos', () => {
  assert.equal(decodeJwtExpiry(jwt({ exp: 1700000000 })), 1700000000000);
  assert.equal(decodeJwtExpiry('invalido'), null);
});

test('flattenFolders percorre a árvore (inclui subpastas) com caminho e nível', () => {
  const tree = [
    { id: 1, title: 'Clientes', isVisible: false, childrens: [
      { id: 5, title: 'Sul &amp; Norte', isVisible: true, childrens: [{ id: 9, title: 'Rádios', isVisible: true, childrens: [] }] },
    ] },
    { id: 2, title: 'Infra', isVisible: true, childrens: [] },
  ];
  assert.deepEqual(flattenFolders(tree), [
    { id: 1, title: 'Clientes', path: 'Clientes', level: 0, visible: false },
    { id: 5, title: 'Sul & Norte', path: 'Clientes / Sul & Norte', level: 1, visible: true },
    { id: 9, title: 'Rádios', path: 'Clientes / Sul & Norte / Rádios', level: 2, visible: true },
    { id: 2, title: 'Infra', path: 'Infra', level: 0, visible: true },
  ]);
});

test('allItems busca itens só das pastas visíveis, inclusive subpastas, com caminho', async () => {
  const { fetchImpl } = mockFetch({
    'folder/listFolders': { body: [{ id: 1, title: 'Clientes', isVisible: false, childrens: [{ id: 5, title: 'Sul', isVisible: true, childrens: [] }] }] },
    'item/inFolders': (u) => {
      assert.deepEqual(JSON.parse(u.searchParams.get('folders')), [5]);
      return { body: [{ id: 3, label: 'RB', id_tree: 5, folder_label: 'Sul', pwd: 'x' }] };
    },
  });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  const items = await client.allItems('T');
  assert.equal(items[0].folder, 'Clientes / Sul');
  assert.equal('pwd' in items[0], false);
});

test('createItem envia todos os campos obrigatórios em JSON e devolve newId', async () => {
  const { fetchImpl, calls } = mockFetch({ 'item/create': { body: { error: false, message: 'Item added successfully', newId: 42 } } });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  const res = await client.createItem('T', { label: 'Novo', folderId: '5', password: 'a&b<c>"d', login: 'u' });
  assert.deepEqual(res, { id: 42 });
  const body = JSON.parse(calls[0].init.body);
  assert.equal(calls[0].init.method, 'POST');
  assert.equal(calls[0].init.headers['Content-Type'], 'application/json');
  assert.equal(body.password, 'a&b<c>"d', 'senha não pode ser alterada/escapada');
  assert.equal(body.folder_id, 5);
  for (const k of ['label', 'folder_id', 'password', 'description', 'login', 'email', 'url', 'tags', 'anyone_can_modify', 'icon']) assert.ok(k in body, k);
});

test('createItem: erro com HTTP 200 { error: true, error_message } vira exceção legível', async () => {
  const { fetchImpl } = mockFetch({ 'item/create': { body: { error: true, error_header: 'HTTP/1.1 422', error_message: 'Password strength is too low' } } });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  await assert.rejects(client.createItem('T', { label: 'x', folderId: 1, password: '1' }), (err) => err.code === 'api' && /too low/.test(err.detail));
});

test('updateItem: TeamPass 3.1.4 (sem a ação) vira update-unsupported', async () => {
  for (const route of [{ status: 404, body: { error: 'API requested action is not allowed for this user' } }, { status: 500, body: '<b>Fatal error</b>' }]) {
    const { fetchImpl } = mockFetch({ 'item/update': route });
    const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
    await assert.rejects(client.updateItem('T', 7, { password: 'n' }), (err) => err.code === 'update-unsupported');
  }
});

test('updateItem envia só os campos alterados', async () => {
  const { fetchImpl, calls } = mockFetch({ 'item/update': { body: { error: false } } });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  await client.updateItem('T', 7, { password: 'nova', folderId: '3' });
  assert.equal(calls[0].init.method, 'PUT', 'TeamPass 3.2 só aceita PUT em item/update');
  assert.deepEqual(JSON.parse(calls[0].init.body), { id: 7, password: 'nova', folder_id: 3 });
});

test('token expirado do TeamPass 3.1 (404 "Access denied") é tratado como sessão expirada', async () => {
  const { fetchImpl } = mockFetch({ 'folder/listFolders': { status: 404, body: { error: 'Access denied' } } });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  await assert.rejects(client.listFolders('T'), (err) => err.code === 'auth');
  assert.equal(classifyError('item/get', 404, 'Access denied2'), 'auth');
  assert.equal(classifyError('item/findByUrl', 404, 'API requested action is not allowed for this user'), 'forbidden');
  assert.equal(classifyError('item/create', 401, 'User is not allowed in this folder'), 'forbidden');
  assert.equal(classifyError('item/x', 404, ''), 'unsupported');
});

test('aviso do PHP antes do JSON não quebra a leitura (TeamPass com display_errors)', async () => {
  const body = '<br />\n<b>Warning</b>:  Undefined array key "info" in AuthController.php on line 52<br />\n{"error":"Login failed. ()"}';
  assert.deepEqual(parseLenientJson(body), { error: 'Login failed. ()' });
  assert.equal(parseLenientJson('<html>nada</html>'), null);
  const { fetchImpl } = mockFetch({ authorize: { status: 401, body } });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  await assert.rejects(client.authorize({ login: 'u', password: 'p', apikey: 'k' }), (err) => {
    assert.equal(err.code, 'auth');
    assert.match(describeAuthFailure(err.detail), /chave de API não corresponde/);
    return true;
  });
});

test('describeAuthFailure explica cada motivo do /authorize', () => {
  assert.match(describeAuthFailure('Login failed. (password : Not valid)'), /Senha do TeamPass incorreta/);
  assert.match(describeAuthFailure('Login failed. (apikey : Not valid)'), /Usuário não encontrado/);
  assert.match(describeAuthFailure('Login failed. (User not allowed to use API)'), /não está habilitado/);
});

test('TeamPass 3.2: token vencido (401 "Invalid or expired token") e erros RFC 7807', async () => {
  const { fetchImpl } = mockFetch({
    'folder/listFolders': { status: 401, body: { error: 'Invalid or expired token' } },
    'item/get': { status: 403, body: { type: 'about:blank', title: 'Forbidden', status: 403, detail: 'Access denied to this item', error: 'Access denied to this item' } },
  });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  await assert.rejects(client.listFolders('T'), (err) => err.code === 'auth');
  await assert.rejects(client.getItem('T', 1), (err) => err.code === 'forbidden' && err.detail === 'Access denied to this item');
});

test('TeamPass 3.2: item com campos novos (totp, revision, fields) é normalizado sem vazar segredos', () => {
  const item = normalizeItem({ id: 4, label: 'VPN', login: 'u', pwd: 'p', totp: 'JBSWY3DPEHPK3PXP', revision: 3, fields: [], id_tree: 2 });
  assert.equal(item.id, 4);
  assert.ok(!JSON.stringify(item).includes('JBSWY3DP'), 'segredo TOTP não pode ir para a lista');
  assert.ok(!JSON.stringify(item).includes('"p"'));
});

test('updateItem: servidor que recusa o método vira update-unsupported', async () => {
  const { fetchImpl } = mockFetch({ 'item/update': { status: 422, body: { error: 'Method not supported' } } });
  const client = new TeamPassClient({ baseUrl: 'https://tp.local', fetchImpl });
  await assert.rejects(client.updateItem('T', 7, { password: 'n' }), (err) => err.code === 'update-unsupported');
});

const KEY = '-----BEGIN TESTE-----\nlinha+1/=\n  linha 2\n-----END TESTE-----\n';
const withFields = { id: 9, label: 'NetBox', fields: [
  { id: 2, title: 'Chave pública', type: 'textarea', masked: 0, value: 'publica' },
  { id: 1, title: 'Chave privada', type: 'textarea', masked: 1, value: KEY },
  { id: 3, title: 'Vazio', type: 'text', masked: 0, value: '' },
] };

test('chave privada: devolvida sem alterar quebras de linha e sem confundir com a pública', () => {
  assert.equal(privateKeyOf(withFields), KEY);
  assert.equal(privateKeyOf({ fields: [{ title: 'Private Key', value: 'x' }] }), 'x');
  assert.equal(privateKeyOf({ fields: [withFields.fields[0]] }), '');
});

test('campos personalizados: ignora vazios e aceita servidores sem o recurso', () => {
  assert.deepEqual(customFieldsOf(withFields).map((f) => [f.title, f.masked, f.multiline]), [['Chave pública', false, true], ['Chave privada', true, true]]);
  for (const raw of [undefined, {}, { fields: null }, { fields: {} }]) assert.deepEqual(customFieldsOf(raw), []);
});

test('listas só informam que a chave existe, nunca o valor', () => {
  const item = normalizeItem(withFields);
  assert.equal(item.hasPrivateKey, true);
  assert.doesNotMatch(JSON.stringify(item), /BEGIN TESTE|publica/);
  assert.equal(normalizeItem({ id: 1, label: 'A' }).hasPrivateKey, false);
});
