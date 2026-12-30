import test from 'node:test';
import assert from 'node:assert/strict';
import { employeeWelfareFund, EWF_RATE_2027, EWF_RATE_2032 } from '../src/lib/th-tools.js';
import { UMP_2027, UMK_2027, cekUpahMinimum } from '../src/lib/id-tools.js';

// Thai Employee Welfare Fund (กองทุนสงเคราะห์ลูกจ้าง), from 2027-01-01:
// 0.25% each side to 2031, 0.50% each from 2032; 10+ employees and no
// provident fund; no wage ceiling. Checked 2026-12-21.
test('EWF: 30,000 baht wage pays 75 baht each side at 0.25%', () => {
  const r = employeeWelfareFund({ monthlyWage: 30000, employees: 10 });
  assert.equal(r.applicable, true);
  assert.equal(r.perEmployee, 75);
  assert.equal(r.perEmployer, 75);
});

test('EWF: 12 employees at 30,000 baht = 900/month each side', () => {
  const r = employeeWelfareFund({ monthlyWage: 30000, employees: 12 });
  assert.equal(r.monthlyEmployee, 900);
  assert.equal(r.monthlyEmployer, 900);
  assert.equal(r.monthlyTotal, 1800);
  assert.equal(r.annualTotal, 21600);
  assert.equal(r.annualEach, 10800);
});

test('EWF: no wage ceiling (unlike SSO 17,500 cap)', () => {
  const r = employeeWelfareFund({ monthlyWage: 100000, employees: 10 });
  assert.equal(r.perEmployee, 250);
});

test('EWF: 2032 rate doubles to 0.50% each', () => {
  const r = employeeWelfareFund({ monthlyWage: 30000, employees: 12, rate: EWF_RATE_2032 });
  assert.equal(r.perEmployee, 150);
  assert.equal(r.monthlyEach ?? r.monthlyEmployee, 1800);
  assert.equal(EWF_RATE_2027, 0.0025);
});

test('EWF: exempt under 10 employees or with provident fund', () => {
  const small = employeeWelfareFund({ monthlyWage: 30000, employees: 9 });
  assert.equal(small.applicable, false);
  assert.deepEqual(small.reasons, ['too-few-employees']);
  assert.equal(small.monthlyTotal, 0);
  assert.equal(small.hypotheticalPerPerson, 75);
  const pf = employeeWelfareFund({ monthlyWage: 30000, employees: 50, hasProvidentFund: true });
  assert.equal(pf.applicable, false);
  assert.deepEqual(pf.reasons, ['provident-fund']);
  const both = employeeWelfareFund({ monthlyWage: 30000, employees: 3, hasProvidentFund: true });
  assert.deepEqual(both.reasons, ['too-few-employees', 'provident-fund']);
});

// UMP 2027: 38 provinces, official Bakom RI list 2026-12-10 (Kemnaker
// recap 2026-12-08); Papua Tengah frozen at the 2026 rate by Keputusan
// Gubernur No. 100.3.3.1/309 Tahun 2026 (signed 2026-11-20); Papua
// Pegunungan Rp4.285.850, the only province that fell (-4.94%).
test('UMP 2027: 38 provinces all confirmed, percentages recompute', () => {
  assert.equal(UMP_2027.length, 38);
  assert.deepEqual(UMP_2027.filter((r) => r.ump2027 == null), []);
  const tengah = UMP_2027.find((r) => r.provinsi === 'Papua Tengah');
  assert.equal(tengah.ump2027, 4285848);
  assert.equal(tengah.kenaikanPersen, 0);
  const pegunungan = UMP_2027.find((r) => r.provinsi === 'Papua Pegunungan');
  assert.equal(pegunungan.ump2026, 4508714);
  assert.equal(pegunungan.ump2027, 4285850);
  assert.equal(pegunungan.kenaikanPersen, -4.94);
  assert.equal(pegunungan.ump2027 - tengah.ump2027, 2); // Rp2 apart
  assert.deepEqual(UMP_2027.filter((r) => r.ump2027 < r.ump2026).map((r) => r.provinsi), ['Papua Pegunungan']);
  for (const r of UMP_2027) {
    const pct = (r.ump2027 / r.ump2026 - 1) * 100;
    assert.ok(Math.abs(pct - r.kenaikanPersen) < 0.01, `${r.provinsi}: ${pct} vs ${r.kenaikanPersen}`);
  }
  // Table is sorted by 2027 rate, highest first.
  for (let i = 1; i < UMP_2027.length; i++) {
    assert.ok(UMP_2027[i - 1].ump2027 > UMP_2027[i].ump2027, UMP_2027[i].provinsi);
  }
  assert.equal(new Set(UMP_2027.map((r) => r.provinsi)).size, 38);
});

test('UMP 2027: spot values DKI, Bali, Jawa Barat, NTT lowest', () => {
  const by = Object.fromEntries(UMP_2027.map((r) => [r.provinsi, r]));
  assert.equal(by['DKI Jakarta'].ump2027, 6136941);
  assert.equal(by['Bali'].ump2027, 4559287);
  assert.equal(by['Jawa Barat'].ump2027, 3000000);
  const confirmed = UMP_2027.filter((r) => r.ump2027 != null);
  const lowest = confirmed.reduce((a, b) => (b.ump2027 < a.ump2027 ? b : a));
  assert.equal(lowest.provinsi, 'Nusa Tenggara Timur');
  assert.equal(lowest.ump2027, 2602441);
  const highest = confirmed.reduce((a, b) => (b.ump2027 > a.ump2027 ? b : a));
  assert.equal(highest.provinsi, 'DKI Jakarta');
});

test('cekUpahMinimum: compliance, shortfall, Papua Pegunungan decrease', () => {
  const ok = cekUpahMinimum('DKI Jakarta', 6500000);
  assert.equal(ok.memenuhi, true);
  assert.equal(ok.selisih, 6500000 - 6136941);
  const under = cekUpahMinimum('Jawa Barat', 2800000);
  assert.equal(under.memenuhi, false);
  assert.equal(under.selisih, -200000);
  const exact = cekUpahMinimum('Bali', 4559287);
  assert.equal(exact.memenuhi, true);
  assert.equal(exact.selisih, 0);
  const pegunungan = cekUpahMinimum('Papua Pegunungan', 4285850);
  assert.equal(pegunungan.terkonfirmasi, true);
  assert.equal(pegunungan.basis, 4285850); // confirmed 2027 rate, down from 2026
  assert.equal(pegunungan.memenuhi, true);
  assert.equal(pegunungan.selisih, 0);
  const pegununganUnder = cekUpahMinimum('Papua Pegunungan', 4200000);
  assert.equal(pegununganUnder.memenuhi, false);
  assert.equal(pegununganUnder.selisih, -85850);
  const frozen = cekUpahMinimum('Papua Tengah', 4285848);
  assert.equal(frozen.terkonfirmasi, true);
  assert.equal(frozen.basis, 4285848); // confirmed 2027 rate, same as 2026
  assert.equal(frozen.memenuhi, true);
  assert.equal(frozen.selisih, 0);
  assert.throws(() => cekUpahMinimum('Atlantis', 1000000));
});

test('UMK 2027: 18 industrial cities, Bekasi highest', () => {
  assert.equal(UMK_2027.length, 18);
  assert.equal(UMK_2027[0].daerah, 'Kota Bekasi');
  assert.equal(UMK_2027[0].umk2027, 6480058);
  for (let i = 1; i < UMK_2027.length; i++) {
    assert.ok(UMK_2027[i - 1].umk2027 > UMK_2027[i].umk2027, UMK_2027[i].daerah);
  }
});
