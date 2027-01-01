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

import { cekThrResign } from '../src/lib/id-tools.js';

test('THR resign: PKWTT dalam 30 hari berhak penuh, PKWT dikecualikan, lewat 30 hari gugur', () => {
  const pkwtt = cekThrResign({ statusKerja: 'PKWTT', tanggalBerakhir: '2027-02-20', tanggalHariRaya: '2027-03-10', masaKerjaBulan: 24, upahSebulan: 8000000 });
  assert.equal(pkwtt.selisihHari, 18);
  assert.equal(pkwtt.hasil, 'pkwtt-dalam-30-hari');
  assert.equal(pkwtt.jumlah, 8000000);
  const batas = cekThrResign({ statusKerja: 'PKWTT', tanggalBerakhir: '2027-02-08', tanggalHariRaya: '2027-03-10', masaKerjaBulan: 6, upahSebulan: 8000000 });
  assert.equal(batas.selisihHari, 30);
  assert.equal(batas.hasil, 'pkwtt-dalam-30-hari');
  assert.equal(batas.jumlah, 4000000);
  const pkwt = cekThrResign({ statusKerja: 'PKWT', tanggalBerakhir: '2027-03-05', tanggalHariRaya: '2027-03-10', masaKerjaBulan: 8, upahSebulan: 6000000 });
  assert.equal(pkwt.hasil, 'pkwt-tidak-berhak');
  const lewat = cekThrResign({ statusKerja: 'PKWTT', tanggalBerakhir: '2027-01-15', tanggalHariRaya: '2027-03-10', masaKerjaBulan: 24, upahSebulan: 8000000 });
  assert.equal(lewat.hasil, 'pkwtt-lebih-30-hari');
});
