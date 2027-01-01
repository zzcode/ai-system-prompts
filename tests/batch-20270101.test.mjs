import test from 'node:test';
import assert from 'node:assert/strict';
import { itpCocheEspana } from '../src/lib/es-tools.js';

test('ITP coche: valor fiscal manda si el precio pactado es menor', () => {
  const r = itpCocheEspana({ precio: 6000, precioMedio: 20000, antiguedadAnios: 5.5, tipo: 0.04 });
  assert.equal(r.porcentaje, 0.39);
  assert.equal(r.valorFiscal, 7800);
  assert.equal(r.base, 7800);
  assert.equal(r.impuesto, 312);
});

test('ITP coche: precio mayor que el valor fiscal tributa sobre el precio', () => {
  const r = itpCocheEspana({ precio: 9000, precioMedio: 20000, antiguedadAnios: 5.5, tipo: 0.04 });
  assert.equal(r.base, 9000);
  assert.equal(r.impuesto, 360);
});

test('ITP coche: antigüedad, uso especial y tipos autonómicos', () => {
  assert.equal(itpCocheEspana({ precioMedio: 20000, antiguedadAnios: 0.5 }).valorFiscal, 20000);
  assert.equal(itpCocheEspana({ precioMedio: 20000, antiguedadAnios: 13 }).valorFiscal, 2000);
  assert.equal(itpCocheEspana({ precioMedio: 20000, antiguedadAnios: 5.5, usoEspecial: true }).valorFiscal, 5460);
  assert.equal(itpCocheEspana({ precio: 6000, precioMedio: 20000, antiguedadAnios: 5.5, tipo: 0.05 }).impuesto, 390);
  assert.equal(itpCocheEspana({ precio: 6000, precioMedio: 20000, antiguedadAnios: 5.5, tipo: 0 }).impuesto, 0);
});
