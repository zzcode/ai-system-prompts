import { test } from 'node:test';
import assert from 'node:assert/strict';
import { geminiCost, GEMINI_MODELS } from '../src/lib/gemini-pricing.js';
import { pphFinalUmkm } from '../src/lib/id-pph-final-umkm.js';

const near = (a, b) => Math.abs(a - b) < 1e-9;

test('Gemini 3.8 Flash worked example: 100k in (80k cached) + 10k out = $0.117', () => {
  const r = geminiCost({ modelId: 'gemini-3.8-flash', inputTokens: 100000, cachedTokens: 80000, outputTokens: 10000, requestsPerMonth: 10000 });
  assert.ok(near(r.uncachedCost, 0.03));
  assert.ok(near(r.cachedCost, 0.012));
  assert.ok(near(r.outputCost, 0.075));
  assert.ok(near(r.perRequest, 0.117));
  assert.ok(near(r.perMonth, 1170));
  // December 2026 introductory prices: 0.015 + 0.012 + 0.0375 = 0.0645
  assert.ok(near(r.dec2026PerRequest, 0.0645));
  assert.ok(near(r.increasePerMonth, 525));
});

test('Gemini price table matches the 2027-01-02 checked rates', () => {
  const byId = Object.fromEntries(GEMINI_MODELS.map((m) => [m.id, m]));
  assert.deepEqual([byId['gemini-4-carbon'].input, byId['gemini-4-carbon'].output, byId['gemini-4-carbon'].cached], [4, 20, 0.2]);
  assert.deepEqual([byId['gemini-4-neon'].input, byId['gemini-4-neon'].output, byId['gemini-4-neon'].cached], [3, 15, 0.15]);
  assert.deepEqual([byId['gemini-4-hydrogen'].input, byId['gemini-4-hydrogen'].output, byId['gemini-4-hydrogen'].cached], [1.5, 7.5, 0.075]);
  assert.deepEqual([byId['gemini-helium'].input, byId['gemini-helium'].output, byId['gemini-helium'].cached], [1.5, 7.5, 0.075]);
  assert.deepEqual([byId['gemini-3.6-flash'].input, byId['gemini-3.6-flash'].output, byId['gemini-3.6-flash'].cached], [1.5, 7.5, 0.15]);
  assert.deepEqual([byId['gemini-3.5-flash-lite'].input, byId['gemini-3.5-flash-lite'].output, byId['gemini-3.5-flash-lite'].cached], [0.3, 2.5, 0.03]);
  assert.deepEqual([byId['gemini-3.1-flash-lite'].input, byId['gemini-3.1-flash-lite'].output, byId['gemini-3.1-flash-lite'].cached], [0.25, 1.5, 0.025]);
  assert.deepEqual([byId['gemini-3-flash-preview'].input, byId['gemini-3-flash-preview'].output, byId['gemini-3-flash-preview'].cached], [0.5, 3, 0.05]);
  assert.deepEqual([byId['gemini-2.5-flash-lite'].input, byId['gemini-2.5-flash-lite'].output, byId['gemini-2.5-flash-lite'].cached], [0.1, 0.4, 0.01]);
});

test('Gemini 3.1 Pro Preview switches tier above 200k input tokens', () => {
  const low = geminiCost({ modelId: 'gemini-3.1-pro-preview', inputTokens: 200000, outputTokens: 0 });
  assert.equal(low.rates.longContext, false);
  assert.ok(near(low.perRequest, 0.4));
  const high = geminiCost({ modelId: 'gemini-3.1-pro-preview', inputTokens: 200001, cachedTokens: 200001, outputTokens: 10000 });
  assert.equal(high.rates.longContext, true);
  assert.ok(near(high.cachedCost, 200001 / 1e6 * 0.4));
  assert.ok(near(high.outputCost, 0.18));
  assert.equal(high.dec2026PerRequest, null);
});

test('Gemini Batch/Flex is half of Standard; cached clamps to input', () => {
  const std = geminiCost({ modelId: 'gemini-4-carbon', inputTokens: 1000000, outputTokens: 100000 });
  const batch = geminiCost({ modelId: 'gemini-4-carbon', inputTokens: 1000000, outputTokens: 100000, tier: 'batch' });
  assert.ok(near(batch.perRequest, std.perRequest / 2));
  const clamped = geminiCost({ modelId: 'gemini-3.8-flash', inputTokens: 1000, cachedTokens: 5000 });
  assert.equal(clamped.cachedTokens, 1000);
  assert.equal(clamped.uncachedTokens, 0);
});

test('PPh final UMKM: orang pribadi omzet Rp1,8 miliar -> Rp6.500.000', () => {
  const r = pphFinalUmkm({ bentuk: 'orang-pribadi', tahunTerdaftar: 2024, omzetSetahun: 1800000000 });
  assert.equal(r.bisaTahunIni, true);
  assert.equal(r.tanpaBatas, true);
  assert.equal(r.pajakSetahun, 6500000);
  const kecil = pphFinalUmkm({ bentuk: 'orang-pribadi', tahunTerdaftar: 2026, omzetSetahun: 400000000 });
  assert.equal(kecil.pajakSetahun, 0);
});

test('PPh final UMKM: masa transisi CV 2023 dan PT biasa 2024 habis sebelum 2027', () => {
  const cv = pphFinalUmkm({ bentuk: 'cv', tahunTerdaftar: 2023, omzetSetahun: 1000000000 });
  assert.equal(cv.tahunTerakhir, 2026);
  assert.equal(cv.bisaTahunIni, false);
  assert.equal(cv.pajakSetahun, null);
  const pt = pphFinalUmkm({ bentuk: 'pt-biasa', tahunTerdaftar: 2024, omzetSetahun: 1000000000 });
  assert.equal(pt.tahunTerakhir, 2026);
  assert.equal(pt.bisaTahunIni, false);
  // Tabel transisi penuh
  assert.equal(pphFinalUmkm({ bentuk: 'cv', tahunTerdaftar: 2025 }).tahunTerakhir, 2028);
  assert.equal(pphFinalUmkm({ bentuk: 'firma', tahunTerdaftar: 2026 }).tahunTerakhir, 2029);
  assert.equal(pphFinalUmkm({ bentuk: 'pt-biasa', tahunTerdaftar: 2025 }).tahunTerakhir, 2027);
  assert.equal(pphFinalUmkm({ bentuk: 'pt-biasa', tahunTerdaftar: 2026 }).tahunTerakhir, 2028);
  assert.equal(pphFinalUmkm({ bentuk: 'pt-biasa', tahunTerdaftar: 2023 }).tahunTerakhir, 2025);
});

test('PPh final UMKM: koperasi 2024 bisa sampai 2027; daftar sesudah 22 Apr 2026 tidak bisa masuk', () => {
  const kop = pphFinalUmkm({ bentuk: 'koperasi', tahunTerdaftar: 2024, omzetSetahun: 2000000000 });
  assert.equal(kop.tahunTerakhir, 2027);
  assert.equal(kop.bisaTahunIni, true);
  assert.equal(kop.pajakSetahun, 10000000);
  for (const bentuk of ['cv', 'firma', 'pt-biasa', 'bumdes']) {
    const r = pphFinalUmkm({ bentuk, tahunTerdaftar: 2026, terdaftarSetelah22042026: true, omzetSetahun: 1000000000 });
    assert.equal(r.tidakPernahBisa, true, bentuk);
    assert.equal(r.bisaTahunIni, false, bentuk);
  }
  // PT perorangan tanpa batas; pekerjaan bebas dikecualikan
  const ptp = pphFinalUmkm({ bentuk: 'pt-perorangan', tahunTerdaftar: 2026, terdaftarSetelah22042026: true, omzetSetahun: 1000000000 });
  assert.equal(ptp.bisaTahunIni, true);
  assert.equal(ptp.pajakSetahun, 5000000);
  const bebas = pphFinalUmkm({ bentuk: 'orang-pribadi', tahunTerdaftar: 2020, omzetSetahun: 1000000000, pekerjaanBebas: true });
  assert.equal(bebas.bisaTahunIni, false);
});

test('PPh final UMKM: omzet lewat Rp4,8 miliar ditandai untuk tarif umum tahun berikutnya', () => {
  const r = pphFinalUmkm({ bentuk: 'orang-pribadi', tahunTerdaftar: 2020, omzetSetahun: 6000000000 });
  assert.equal(r.lewatBatasOmzet, true);
  assert.equal(r.pajakSetahun, 27500000);
});

import { cuotaAutonomos2027, rendimientoComputableMensual, regularizacionAutonomos2027, AUTONOMOS_TRAMOS_2027 } from '../src/lib/es-tools.js';

test('Cuota autónomos 2027: 1.200 €/mes -> general 1, base 950,98, cuota 300,51', () => {
  const r = cuotaAutonomos2027({ rendimientoMensual: 1200 });
  assert.equal(r.tramo.id, 'general-1');
  assert.equal(r.baseMin, 950.98);
  assert.equal(r.baseMax, 1300);
  assert.equal(r.cuotaMin, 300.51);
  assert.equal(r.cuotaMax, 410.8);
});

test('Cuota autónomos 2027: extremos 206,53 (<=670) y 609,28 (>6.000), base máxima 11/12 pendiente', () => {
  assert.equal(cuotaAutonomos2027({ rendimientoMensual: 670 }).cuotaMin, 206.53);
  assert.equal(cuotaAutonomos2027({ rendimientoMensual: 0 }).tramo.id, 'reducida-1');
  const top = cuotaAutonomos2027({ rendimientoMensual: 6000.01 });
  assert.equal(top.tramo.id, 'general-12');
  assert.equal(top.cuotaMin, 609.28);
  assert.equal(top.baseMax, null);
  assert.equal(top.cuotaMax, null);
  assert.equal(AUTONOMOS_TRAMOS_2027.length, 15);
  // 1.166,70 belongs to general 1, just below stays in reducida 3
  assert.equal(cuotaAutonomos2027({ rendimientoMensual: 1166.69 }).tramo.id, 'reducida-3');
  assert.equal(cuotaAutonomos2027({ rendimientoMensual: 1166.70 }).tramo.id, 'general-1');
  // chosen base clamps inside the tramo; in tramo 11 it is used as entered
  assert.equal(cuotaAutonomos2027({ rendimientoMensual: 1200, baseElegida: 2000 }).baseAplicada, 1300);
  assert.equal(cuotaAutonomos2027({ rendimientoMensual: 5000, baseElegida: 3000 }).cuota, 948);
});

test('Rendimientos computables: 12.000 + 3.600 cuotas, -7% -> 1.209 €/mes; -3% societario', () => {
  assert.equal(rendimientoComputableMensual({ rendimientoNetoAnual: 12000, cuotasAnuales: 3600, gastosGenericos: 0.07 }), 1209);
  assert.equal(rendimientoComputableMensual({ rendimientoNetoAnual: 12000, cuotasAnuales: 3600, gastosGenericos: 0.03 }), 1261);
  assert.equal(cuotaAutonomos2027({ rendimientoMensual: 1209 }).cuotaMin, 300.51);
});

test('Regularización: pagó mínima general 1, real 2.500 -> general 7, +128,05/mes, 1.536,60/año', () => {
  const r = regularizacionAutonomos2027({ cuotaPagadaMensual: 300.51, rendimientoMensualReal: 2500, meses: 12 });
  assert.equal(r.tramo.id, 'general-7');
  assert.equal(r.baseMin, 1356.21);
  assert.equal(r.cuotaDebidaMin, 428.56);
  assert.equal(r.diferenciaMensual, 128.05);
  assert.equal(r.total, 1536.6);
  const devolucion = regularizacionAutonomos2027({ cuotaPagadaMensual: 428.56, rendimientoMensualReal: 1200, meses: 12 });
  assert.equal(devolucion.total, -1536.6);
});
