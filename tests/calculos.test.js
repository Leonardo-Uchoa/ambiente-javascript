import assert from 'node:assert/strict';
import { test } from 'node:test';

import { dobro, triplo } from '../src/calculos.js';

test('Deve calcular o dobro', () => {
  assert.equal(dobro(5), 10);
});

test('Deve calcular o triplo', () => {
  assert.equal(triplo(5), 15);
});

test('Deve calcular o dobro de zero', () => {
  assert.equal(dobro(0), 0);
});

test('Deve calcular o triplo de um número negativo', () => {
  assert.equal(triplo(-5), -15);
});
