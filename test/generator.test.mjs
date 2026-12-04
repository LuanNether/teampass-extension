import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHARSETS, estimateBits, generatePassword, strengthLabel } from '../src/shared/generator.js';

test('respeita o tamanho e inclui todos os tipos escolhidos', () => {
  for (let i = 0; i < 200; i++) {
    const p = generatePassword({ length: 12, lower: true, upper: true, digits: true, symbols: true, avoidAmbiguous: false });
    assert.equal(p.length, 12);
    assert.match(p, /[a-z]/);
    assert.match(p, /[A-Z]/);
    assert.match(p, /\d/);
    assert.ok([...p].some((c) => CHARSETS.symbols.includes(c)));
  }
});

test('somente os tipos marcados e sem ambíguos', () => {
  for (let i = 0; i < 200; i++) {
    const p = generatePassword({ length: 30, lower: false, upper: false, digits: true, symbols: false, avoidAmbiguous: true });
    assert.match(p, /^[2-9]{30}$/);
  }
});

test('limites de tamanho e erro sem tipos', () => {
  assert.equal(generatePassword({ length: 1 }).length, 4);
  assert.equal(generatePassword({ length: 999 }).length, 128);
  assert.throws(() => generatePassword({ lower: false, upper: false, digits: false, symbols: false }), /tipo/);
});

test('senhas não se repetem e a distribuição é uniforme o bastante', () => {
  const seen = new Set();
  for (let i = 0; i < 500; i++) seen.add(generatePassword({ length: 16 }));
  assert.equal(seen.size, 500);
  const counts = new Map();
  for (let i = 0; i < 20000; i++) {
    const c = generatePassword({ length: 4, lower: false, upper: false, digits: true, symbols: false, avoidAmbiguous: false })[0];
    counts.set(c, (counts.get(c) || 0) + 1);
  }
  for (const n of counts.values()) assert.ok(n > 1600 && n < 2400, `contagem ${n}`);
});

test('força estimada', () => {
  assert.equal(strengthLabel(estimateBits('123456')).text, 'Fraca');
  assert.equal(strengthLabel(estimateBits(generatePassword({ length: 20 }))).text, 'Forte');
});
