import test from 'node:test';
import assert from 'node:assert/strict';
import { contributionsBreakdown, finalPay } from '../src/lib/ph-payroll.js';
import { ukTakeHome, ukIncomeTax, personalAllowance } from '../src/lib/uk-tools.js';
import { thaiNumberWords, bahtWords, salaryWithholding } from '../src/lib/th-tools.js';
import { aguinaldo, finiquito, vacationDays } from '../src/lib/es-tools.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `${a} != ${b}`);

test('PH contributions breakdown', () => {
  const r = contributionsBreakdown(30000);
  near(r.employeeTotal, 2450); near(r.employerTotal, 3980);
  near(contributionsBreakdown(8000).employeeTotal, 810);
  near(contributionsBreakdown(8000).employerTotal, 1220);
  near(contributionsBreakdown(120000).employeeTotal, 4450);
  near(contributionsBreakdown(1500).pagIbig.employee, 15);
});

test('PH final pay', () => {
  const r = finalPay({ monthlySalary: 30000, unpaidDays: 10, monthsWorkedThisYear: 6, unusedSilDays: 5, yearsOfService: 3 });
  near(r.thirteenth, 15000); near(r.net, 35689.66);
  const sep = finalPay({ monthlySalary: 30000, yearsOfService: 3, separation: 'authorized-full' });
  near(sep.separationPay, 90000);
  const half = finalPay({ monthlySalary: 30000, yearsOfService: 1, separation: 'authorized-half' });
  near(half.separationPay, 30000); // minimum one month
  const ret = finalPay({ monthlySalary: 26100, yearsOfService: 10, separation: 'retirement' });
  near(ret.separationPay, 26100 * 12 / 261 * 22.5 * 10);
});

test('UK take-home 2026/27 spec cases', () => {
  near(ukTakeHome(30000).netAnnual, 25119.60);
  near(ukTakeHome(50000).netAnnual, 39519.60);
  near(ukTakeHome(80000).netAnnual, 56957.40);
  near(ukTakeHome(50270).tax, 7540); near(ukTakeHome(50270).ni, 3016);
  near(personalAllowance(125140), 0);
  near(ukIncomeTax(125140, 0), 42516);
  const auto = ukTakeHome(30000, { pensionMode: 'auto' });
  near(auto.pension, 950.40); near(auto.pensionCredited, 1188);
  const loan = ukTakeHome(40000, { studentLoan: 'plan2', postgraduateLoan: true });
  near(loan.studentLoan, (40000 - 29385) * 0.09 + (40000 - 21000) * 0.06);
});

test('Thai amount in words', () => {
  assert.equal(thaiNumberWords(21), 'ยี่สิบเอ็ด');
  assert.equal(thaiNumberWords(101), 'หนึ่งร้อยเอ็ด');
  assert.equal(thaiNumberWords(1000001), 'หนึ่งล้านเอ็ด');
  assert.equal(thaiNumberWords(21000000), 'ยี่สิบเอ็ดล้าน');
  assert.equal(bahtWords(100), 'หนึ่งร้อยบาทถ้วน');
  assert.equal(bahtWords(1234.50), 'หนึ่งพันสองร้อยสามสิบสี่บาทห้าสิบสตางค์');
  assert.equal(bahtWords(0.75), 'เจ็ดสิบห้าสตางค์');
  assert.equal(bahtWords(0), 'ศูนย์บาทถ้วน');
});

test('Thai salary withholding (2026 SSO ceiling)', () => {
  const r = salaryWithholding(30000);
  near(r.ssoMonthly, 875); near(r.annualTax, 1975); near(r.netMonthly, 28960.42);
  near(salaryWithholding(15000).annualTax, 0);
  near(salaryWithholding(50000).annualTax, 20450);
});

test('Mexico aguinaldo and finiquito', () => {
  near(aguinaldo({ monthlySalary: 15000 }).amount, 7500);
  near(aguinaldo({ monthlySalary: 15000, daysWorked: 182 }).amount, 3739.73);
  assert.equal(vacationDays(1), 12); assert.equal(vacationDays(5), 20);
  assert.equal(vacationDays(6), 22); assert.equal(vacationDays(11), 24);
  const ren = finiquito({ monthlySalary: 15000, yearsOfService: 3, daysWorkedThisYear: 180, unpaidDays: 10, reason: 'renuncia' });
  near(ren.total, 13630.14); near(ren.primaAntiguedad, 0);
  const des = finiquito({ monthlySalary: 15000, yearsOfService: 3, daysWorkedThisYear: 180, unpaidDays: 10, reason: 'despido' });
  near(des.indemnizacion, 47342.47); near(des.primaAntiguedad, 18000);
});

import { freelancerBreakdown, latePayment } from '../src/lib/ph-payroll.js';
import { maternityAllowance, maternitySavings } from '../src/lib/uk-tools.js';
import { gosi, vatSaudi } from '../src/lib/ar-tools.js';
import { estimatedTax } from '../src/lib/us-tax.js';
import { unemploymentStatePages } from '../src/data/unemployment-state-pages.js';

test('PH freelancer both shares + tax', () => {
  const r = freelancerBreakdown(30000);
  near(r.contributions, 6430); near(r.annualTax, 0);
  near(freelancerBreakdown(80000).monthlyTax, 2872.33);
  near(latePayment({ amount: 25000, daysOverdue: 30, monthlyRatePercent: 2 }).interest, 500);
});
test('UK maternity allowance', () => {
  near(maternityAllowance(30000 / 52).total, 7578.48);
  near(maternityAllowance(0, { selfEmployed: true, class2Weeks: 5 }).total, 1053);
  near(maternitySavings({ monthlySpend: 2000, monthsOff: 9, maternityPayTotal: 7578.48 }).shortfall, 10421.52);
});
test('Saudi GOSI and VAT', () => {
  near(gosi({ basic: 8000, housing: 2000, system: 'old' }).employee, 975);
  near(gosi({ basic: 8000, housing: 2000, system: 'new' }).employee, 1075);
  near(gosi({ basic: 60000, system: 'new' }).employee, 4837.50);
  near(gosi({ basic: 10000, system: 'nonSaudi' }).employer, 200);
  near(vatSaudi(1000).gross, 1150); near(vatSaudi(1150, 'inclusive').vat, 150);
});
test('US gig set-aside and state pages', () => {
  near(estimatedTax({ netProfit: 40000 }).setAsideRate, 0.1983);
  assert.equal(unemploymentStatePages.length, 20);
  const wa = unemploymentStatePages.find((s) => s.slug === 'washington');
  assert.equal(wa.max, 1208);
  for (const s of unemploymentStatePages) {
    assert.ok(s.max > 0 && s.apply.startsWith('http') && s.related.length >= 3, s.slug);
  }
});
