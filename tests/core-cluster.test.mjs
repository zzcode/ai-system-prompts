import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { finalPay } from '../src/lib/ph-payroll.js';

// Single-point-breakthrough phase 1 (2026-12-25): core seed pages carry
// formula + worked example + official source/date; PH/ID payroll clusters
// interlink; guides never link to noindex pages.
const read = (p) => fs.readFileSync(p, 'utf8');

test('final pay worked example matches the calculator', () => {
  const r = finalPay({ monthlySalary: 30000, unpaidDays: 10, monthsWorkedThisYear: 6, unusedSilDays: 5, yearsOfService: 3 });
  assert.ok(Math.abs(r.dailyRate - 1379.31) < 0.01);
  assert.ok(Math.abs(r.unpaid - 13793.10) < 0.01);
  assert.ok(Math.abs(r.sil - 6896.55) < 0.01);
  assert.ok(Math.abs(r.net - 35689.66) < 0.01);
  const sep = finalPay({ monthlySalary: 30000, yearsOfService: 3, separation: 'authorized-half' });
  assert.equal(sep.separationPay, 45000);
  const html = read('src/pages/ph/final-pay-calculator.astro');
  for (const s of ['₱1,379.31', '₱13,793.10', '₱6,896.55', '₱35,689.66', 'https://www.dole.gov.ph'])
    assert.ok(html.includes(s), `final pay page missing ${s}`);
});

test('core seed pages carry formula/example/source modules', () => {
  const checks = {
    'src/pages/finance/unemployment-benefits-by-state.astro': ['How the weekly amount is calculated', '$7,800 ÷ 26', '$300 a week'],
    'src/pages/finance/escrow-analysis-checker.astro': ['The formula', 'Rules checked December 25, 2026', '/guides/why-did-my-escrow-payment-go-up'],
    'src/pages/tools/claude-5-6-request-checker.astro': ['Worked example: a request that breaks, fixed', 'tool_choice'],
    'src/pages/ph/13th-month-pay-calculator.astro': ['The DOLE formula', 'dole.gov.ph'],
    'src/pages/id/kalkulator-thr.astro': ['Permenaker 6/2016', 'Rp4.000.000'],
  };
  for (const [file, needles] of Object.entries(checks)) {
    const html = read(file);
    for (const n of needles) assert.ok(html.includes(n), `${file} missing ${n}`);
    assert.ok(!/no ads|ad-free|tanpa iklan/i.test(html), `${file} must not claim no ads`);
  }
});

test('PH and ID payroll clusters interlink every member', () => {
  const clusters = {
    ph: ['13th-month-pay-calculator', 'salary-calculator', 'final-pay-calculator', 'holiday-pay-calculator', 'tax-refund-calculator', 'contributions-calculator', 'sss-contribution-table', 'payslip-generator', 'income-tax-calculator', 'minimum-wage', 'freelancer-contributions-tax-calculator'],
    id: ['kalkulator-thr', 'kalkulator-gaji-bersih', 'kalkulator-pph21-ter', 'ump-2027', 'terbilang-rupiah'],
  };
  for (const [prefix, members] of Object.entries(clusters))
    for (const slug of members) {
      const html = read(`src/pages/${prefix}/${slug}.astro`);
      for (const other of members)
        if (other !== slug)
          assert.ok(html.includes(`href="/${prefix}/${other}"`), `${prefix}/${slug} must link ${other}`);
    }
});

test('escrow/unemployment guides and tools link both ways, never to noindex', () => {
  const pairs = [
    ['src/pages/finance/escrow-analysis-checker.astro', '/guides/why-did-my-escrow-payment-go-up'],
    ['src/pages/guides/why-did-my-escrow-payment-go-up.astro', '/finance/escrow-analysis-checker'],
    ['src/pages/finance/unemployment-benefits-by-state.astro', '/guides/how-much-unemployment-will-i-get'],
    ['src/pages/guides/how-much-unemployment-will-i-get.astro', '/finance/unemployment-benefits-by-state'],
  ];
  for (const [file, href] of pairs)
    assert.ok(read(file).includes(`href="${href}"`), `${file} must link ${href}`);
  assert.ok(!read('src/pages/guides/how-much-unemployment-will-i-get.astro')
    .includes('/guides/how-much-will-my-savings-grow'), 'guide must not link a noindex page');
});
