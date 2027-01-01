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

import { escrowRefundEstimate, escrowRefundDeadline } from '../src/lib/escrow-analysis.js';

test('escrow refund estimate: balance + deposits - disbursements', () => {
  const r = escrowRefundEstimate({ balance: 2400, monthlyDeposit: 450, paymentsSinceStatement: 2, disbursementsSinceStatement: 1800 });
  assert.equal(r.deposits, 900);
  assert.equal(r.refund, 1500);
  assert.equal(escrowRefundEstimate({ balance: -200 }).refund, -200);
});

test('escrow refund deadline: 20 Regulation X business days (Sundays and federal holidays excluded)', () => {
  assert.equal(escrowRefundDeadline('2027-01-01'), '2027-01-26');
  assert.equal(escrowRefundDeadline('2026-12-24'), '2027-01-20');
});
