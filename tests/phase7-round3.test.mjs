import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { mulchEstimate, gravelEstimate, deckEstimate } from '../src/lib/materials.js';
import { studentLoanRepayment, hicbc, childBenefitAnnual } from '../src/lib/uk-tools.js';
import { thaiInvoiceTotals, socialSecurityEmployer, socialSecurityForWage } from '../src/lib/th-tools.js';
import { holidayPay } from '../src/lib/ph-payroll.js';
import { REGIONAL_MINIMUM_WAGE } from '../src/lib/ph-data.js';
import { addDaysISO, daysBetweenISO, cobroTotals, amountInWordsEs } from '../src/lib/es-tools.js';
import { unemploymentStatePages } from '../src/data/unemployment-state-pages.js';
import { reviewedPages } from '../src/data/search-focus.js';
import { extraSearchEntries } from '../src/data/site-index.js';
const near = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `${a} != ${b}`);

test('US unemployment: all 51 jurisdictions with spec figures', () => {
  assert.equal(unemploymentStatePages.length, 51);
  const by = Object.fromEntries(unemploymentStatePages.map(s => [s.slug, s]));
  // Conflict口径: state figure wins over DOL July 2026 snapshot
  assert.equal(by.kentucky.max, 746); assert.equal(by.minnesota.max, 983);
  assert.equal(by.montana.max, 805); assert.equal(by['north-dakota'].max, 800);
  assert.equal(by.utah.max, 806); assert.equal(by.mississippi.max, 235);
  assert.equal(by['district-of-columbia'].max, 444);
  assert.equal(by.idaho.weeksTitle, '21 Weeks'); // current sliding tier
  assert.equal(by.minnesota.min, null);
  for (const s of unemploymentStatePages) {
    assert.match(s.apply, /^https:\/\//, s.slug);
    assert.match(s.source, /^https:\/\//, s.slug);
    assert.equal(s.related.length, 3, s.slug);
    for (const r of s.related) assert.ok(by[r], `${s.slug} -> ${r}`);
    assert.ok(reviewedPages[`/finance/unemployment-benefits/${s.slug}`], s.slug);
  }
});

test('construction spec vectors', () => {
  const m = mulchEstimate({ areaSqFt: 200, depthIn: 3, bagCuFt: 2, wastePercent: 10 });
  near(m.cubicFeet, 50); near(m.cubicYards, 1.85); assert.equal(m.netBags, 25); assert.equal(m.bags, 28);
  const g = gravelEstimate({ lengthFt: 40, widthFt: 10, depthIn: 4, densityTonsPerCuYd: 1.4, wastePercent: 5, compactionPercent: 10 });
  near(g.netCubicYards, 4.94); near(g.orderCubicYards, 5.70); near(g.tons, 7.99);
  const d = deckEstimate({ deckLengthFt: 16, deckWidthFt: 12, runAlong: 'length', boardWidthIn: 5.5, gapIn: 0.125, boardLengthFt: 16, wastePercent: 10, joistSpacingIn: 16 });
  assert.equal(d.rows, 26); assert.equal(d.boards, 29); assert.equal(d.screws, 676); assert.equal(d.screwsWithWaste, 744);
  assert.equal(mulchEstimate({ areaSqFt: 0, depthIn: 3 }), null);
  assert.equal(gravelEstimate({ lengthFt: -1, widthFt: 10 }), null);
});

test('UK student loan + HICBC spec vectors', () => {
  near(studentLoanRepayment({ annualSalary: 45000, plan: 'plan2' }).annual, 1405.35);
  near(studentLoanRepayment({ annualSalary: 45000, plan: 'plan2', postgraduate: true }).annual, 2845.35);
  near(studentLoanRepayment({ annualSalary: 29385, plan: 'plan2' }).annual, 0);
  near(studentLoanRepayment({ annualSalary: 25000, plan: 'plan5' }).annual, 0);
  const proj = studentLoanRepayment({ annualSalary: 45000, plan: 'plan2', balance: 42000, annualRaisePercent: 3 });
  assert.ok(proj.projection.years > 0 && proj.projection.limit === 30);
  near(childBenefitAnnual(2), 2337.40);
  const h = hicbc({ income: 70000, children: 2, benefitReceived: 2337.40 });
  assert.equal(h.percent, 50); near(h.charge, 1168.70);
  assert.equal(hicbc({ income: 60199, children: 1 }).charge, 0);
  assert.equal(hicbc({ income: 85000, children: 1 }).percent, 100);
  const pension = hicbc({ income: 70000, pensionGross: 10000, children: 2 });
  near(pension.ani, 60000); near(pension.charge, 0);
  // Individual, not household: two £60k earners pay nothing
  near(hicbc({ income: 60000, partnerIncome: 60000, children: 2 }).charge, 0);
});

test('Thai invoice + employer SSO spec vectors', () => {
  const t = thaiInvoiceTotals({ items: [{ qty: 1, price: 10000 }, { qty: 2, price: 2500 }], vatRegistered: true, whtRate: 3 });
  near(t.base, 15000); near(t.vat, 1050); near(t.total, 16050); near(t.wht, 450); near(t.netReceived, 15600);
  const noVat = thaiInvoiceTotals({ items: [{ qty: 1, price: 15000 }], vatRegistered: false, whtRate: 3 });
  near(noVat.vat, 0); near(noVat.total, 15000); near(noVat.netReceived, 14550);
  const incl = thaiInvoiceTotals({ items: [{ qty: 1, price: 10700 }], vatRegistered: true, vatInclusive: true });
  near(incl.base, 10000); near(incl.vat, 700);
  const page = fs.readFileSync('src/pages/th/invoice-generator.astro', 'utf8');
  assert.match(page, /ไม่ได้จด VAT ห้ามใช้คำว่าใบกำกับภาษี/);
  assert.match(page, /const title=vat\?'ใบกำกับภาษี':'ใบแจ้งหนี้'/);
  near(socialSecurityForWage(20000).base, 17500);
  near(socialSecurityForWage(20000).employee, 875);
  near(socialSecurityForWage(12000).employee, 600);
  near(socialSecurityForWage(1000).base, 1650);
  near(socialSecurityForWage(1000).employee, 82.50);
  const team = socialSecurityEmployer([20000, 12000]);
  near(team.total, 1750 + 1200); near(team.employerCost, 32000 + 875 + 600);
});

test('PH holiday pay matrix + regional wages', () => {
  const worked = holidayPay({ dailyWage: 755, dayType: 'regular', worked: true, overtimeHours: 2 });
  near(worked.basePay, 1510); near(worked.total, 2000.75);
  near(holidayPay({ dailyWage: 755, dayType: 'regular', worked: false, priorDay: 'present' }).total, 755);
  near(holidayPay({ dailyWage: 755, dayType: 'regular', worked: false, priorDay: 'absent' }).total, 0);
  near(holidayPay({ dailyWage: 1000, dayType: 'regular', worked: true, restDay: true }).total, 2600);
  near(holidayPay({ dailyWage: 1000, dayType: 'special-non-working', worked: true }).total, 1300);
  near(holidayPay({ dailyWage: 1000, dayType: 'special-non-working', worked: true, restDay: true }).total, 1500);
  near(holidayPay({ dailyWage: 1000, dayType: 'special-non-working', worked: false }).total, 0);
  near(holidayPay({ dailyWage: 1000, dayType: 'special-working', worked: true }).total, 1000);
  near(holidayPay({ dailyWage: 1000, dayType: 'double-regular', worked: true }).total, 3000);
  near(holidayPay({ dailyWage: 1000, dayType: 'double-regular', worked: false }).total, 2000);
  const monthly = holidayPay({ monthlySalary: 755 * 313 / 12, factor: 313, payBasis: 'monthly', dayType: 'regular', worked: true, overtimeHours: 2 });
  near(monthly.dailyWage, 755); near(monthly.due, 1245.75);
  assert.equal(REGIONAL_MINIMUM_WAGE.length, 17);
  const ncr = REGIONAL_MINIMUM_WAGE[0];
  assert.deepEqual(ncr.nonAgri, [718, 755]);
  assert.ok(REGIONAL_MINIMUM_WAGE.every(r => r.sourceUrl.startsWith('https://nwpc.dole.gov.ph/')));
  const all = REGIONAL_MINIMUM_WAGE.flatMap(r => [r.nonAgri[0], r.agri[0]]);
  assert.equal(Math.min(...all), 426);
  // Region III-27 took effect Dec 30, 2026 (+₱45/day, kasambahay DW-06)
  const r3 = REGIONAL_MINIMUM_WAGE.find(r => r.id === 'region-iii');
  assert.equal(r3.wageOrder, 'III-27');
  assert.equal(r3.effective, 'Dec 30, 2026');
  assert.deepEqual(r3.nonAgri, [605, 645]);
  assert.deepEqual(r3.agri, [590, 615]);
  assert.deepEqual(r3.kasambahay, [7500, 7500]);
  // January 2027 tranches stay in nextChange, not as current rates
  const car = REGIONAL_MINIMUM_WAGE.find(r => r.id === 'car');
  assert.deepEqual(car.nonAgri, [505, 505]);
  assert.match(car.nextChange, /Jan 2, 2027: ₱545/);
  const caraga = REGIONAL_MINIMUM_WAGE.find(r => r.id === 'region-xiii');
  assert.deepEqual(caraga.nonAgri, [475, 475]);
  assert.match(caraga.nextChange, /Jan 4, 2027: ₱498/);
});

test('Spanish letter helpers', () => {
  assert.equal(addDaysISO('2026-12-14', 15), '2026-12-29');
  assert.equal(daysBetweenISO('2026-11-14', '2026-12-14'), 30);
  const c = cobroTotals({ amount: 10000, annualRatePercent: 10, daysOverdue: 365 });
  near(c.interest, 1000); near(c.total, 11000);
  assert.match(amountInWordsEs(1500, 'soles'), /mil quinientos soles/);
  assert.match(amountInWordsEs(40, 'euros'), /cuarenta euros/);
});

test('round 3 pages exist and are indexed', () => {
  const routes = [
    '/construction/mulch-calculator', '/construction/gravel-calculator', '/construction/deck-board-calculator',
    '/uk/student-loan-repayment-calculator', '/uk/child-benefit-tax-charge-calculator',
    '/th/invoice-generator', '/th/social-security-calculator', '/ph/holiday-pay-calculator',
    '/es/carta-de-renuncia-espana', '/es/solicitud-permiso-laboral-peru', '/es/solicitud-permiso-laboral-colombia',
    '/es/solicitud-permiso-laboral-espana', '/es/carta-de-recomendacion-peru', '/es/carta-de-recomendacion-colombia',
    '/es/carta-de-cobro-peru', '/es/carta-de-cobro-colombia', '/es/carta-de-cobro-espana',
  ];
  const tools = JSON.parse(fs.readFileSync('src/data/tools.json', 'utf8'));
  const sitemap = fs.readFileSync('src/data/sitemap-pages.js', 'utf8');
  for (const r of routes) {
    assert.ok(fs.existsSync(`src/pages${r}.astro`), r);
    assert.ok(reviewedPages[r], `search-focus ${r}`);
    assert.ok(sitemap.includes(`'${r}'`), `sitemap ${r}`);
    assert.ok(tools.some(t => t.href === r), `tools.json ${r}`);
    assert.ok(extraSearchEntries.some(e => e.href === r), `site-index ${r}`);
    const html = fs.readFileSync(`src/pages${r}.astro`, 'utf8');
    assert.match(html, /2026/, r);
  }
});
