import test from 'node:test';
import assert from 'node:assert/strict';
import { itpCocheEspana } from '../src/lib/es-tools.js';
import { readFileSync } from 'node:fs';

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

test('ITP coche: presets de todas las comunidades y Ceuta/Melilla (verificados 2027-01-01)', () => {
  const page = readFileSync(new URL('../src/pages/es/calculadora-itp-coche-segunda-mano.astro', import.meta.url), 'utf8');
  const presets = [
    'Andalucía — 4 %', 'Andalucía, más de 15 caballos fiscales — 8 %', 'Andalucía, distintivo 0 emisiones — 1 %',
    'Aragón — 4 %', 'Asturias — 4 %', 'Asturias, más de 15 caballos fiscales — 8 %',
    'Illes Balears — 4 %', 'Illes Balears, distintivo ECO — 2 %', 'Illes Balears, distintivo 0 emisiones — 0 %',
    'Canarias — 5,5 %', 'Cantabria — 6 %', 'Castilla-La Mancha — 6 %',
    'Castilla y León — 5 %', 'Cataluña — 5 %', 'Ceuta — 2 % efectivo', 'Extremadura — 6 %',
    'Galicia — 3 %', 'Galicia, distintivo 0 emisiones — 0 %', 'Comunidad de Madrid — 4 %',
    'Melilla — 2 % efectivo', 'Región de Murcia — 4 %', 'Navarra — 4 %',
    'País Vasco: Álava — 4 %', 'País Vasco: Bizkaia — 4 %', 'País Vasco: Gipuzkoa — 4 %',
    'La Rioja — 4 %', 'Comunitat Valenciana — 6 %', 'Comunitat Valenciana — 8 %',
  ];
  for (const p of presets) assert.ok(page.includes(p), `falta preset: ${p}`);
  assert.ok(page.includes('value="5.5"'), 'Canarias debe precargar 5.5');
  // Aragón 2027: cuota fija, ya no exención hasta 1.000 cc
  assert.ok(page.includes('60 € en turismos de hasta 1.500 cc'));
  assert.ok(!page.includes('no se paga por coches de más de 10 años y hasta 1.000 cc'));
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
