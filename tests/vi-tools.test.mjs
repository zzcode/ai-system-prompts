import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  PARAMS, formatVND, pitOnTaxable, employeeInsurance, grossToNet,
  netToGross, bonusTax, hoKinhDoanh, sellerProfit,
} from '../src/lib/vi-tools.js';

test('vi PIT 2026: 5 brackets, quick-deduction cross-check', () => {
  // 40tr taxable: 10tr*5% + 20tr*10% + 10tr*20% = 4.5tr
  assert.equal(pitOnTaxable(40_000_000).tax, 4_500_000);
  assert.equal(pitOnTaxable(10_000_000).tax, 500_000);
  assert.equal(pitOnTaxable(0).tax, 0);
  assert.equal(pitOnTaxable(150_000_000).marginalRate, 0.35);
  // 2025 table differs at the same taxable income
  assert.ok(pitOnTaxable(40_000_000, PARAMS.pit2025).tax > 4_500_000);
});

test('vi gross-to-net 2027 rules: allowance, insurance, caps', () => {
  const r = grossToNet({ gross: 20_000_000 });
  assert.equal(r.insurance.total, 2_100_000); // 10.5%
  assert.equal(r.taxable, 2_400_000); // 20 - 2.1 - 15.5
  assert.equal(r.tax, 120_000); // 5% bracket
  assert.equal(r.net, 17_780_000);
  // Below allowance + insurance: no tax
  assert.equal(grossToNet({ gross: 15_000_000 }).tax, 0);
  // One dependent removes the tax at 20tr gross
  assert.equal(grossToNet({ gross: 20_000_000, dependents: 1 }).tax, 0);
  // BHXH/BHYT base capped at 50.6tr, BHTN at 20x region-I minimum wage
  const ins = employeeInsurance(200_000_000, 1);
  assert.equal(ins.bhxh, 50_600_000 * 0.08);
  assert.equal(ins.bhtn, 114_000_000 * 0.01);
  // Region IV BHTN cap is lower
  assert.equal(employeeInsurance(200_000_000, 4).bhtn, 80_800_000 * 0.01);
});

test('vi net-to-gross round-trips', () => {
  const r = netToGross({ net: 20_000_000 });
  assert.ok(Math.abs(r.net - 20_000_000) < 1_000);
  assert.ok(r.gross > 20_000_000);
  assert.equal(netToGross({ net: 0 }).net, 0);
});

test('vi 13th-month bonus: withholding vs annual settlement', () => {
  const b = bonusTax({ monthlyGross: 20_000_000, bonus: 20_000_000, payYear: 2026 });
  assert.equal(b.withheldOnBonus, 1_620_000);
  assert.equal(b.annualTaxOnBonus, 1_000_000);
  assert.equal(b.settlementRefund, 620_000);
  // Bonus carries no insurance
  assert.equal(b.withBonus.insurance.total, b.normal.insurance.total);
  // Paid in Dec 2025 the old 7-bracket table applies and withholds more
  const old = bonusTax({ monthlyGross: 20_000_000, bonus: 20_000_000, payYear: 2025 });
  assert.equal(old.table, '2025');
  assert.ok(old.withheldOnBonus > b.withheldOnBonus);
});

test('vi household business: exempt group, methods A/B, 30% reduction', () => {
  const exempt = hoKinhDoanh({ revenue: 1_000_000_000, sector: 'retail', year: 2026 });
  assert.equal(exempt.exempt, true);
  assert.equal(exempt.total, 0);
  assert.equal(exempt.deadline, '31/01/2027');

  const r = hoKinhDoanh({ revenue: 2_000_000_000, sector: 'retail', costs: 1_600_000_000, year: 2026 });
  assert.equal(r.gtgt, 16_000_000); // 1% x 80% (2026 reduction) x 2 ty
  assert.equal(r.tncnA, 3_500_000); // (2-1) ty x 0.5% x 70%
  assert.equal(r.tncnB, 42_000_000); // 400tr profit x 15% x 70%
  assert.equal(r.bestMethod, 'A');
  assert.equal(r.total, 19_500_000);

  // 2027: no GTGT 20% reduction, choice ceiling rises to 10 ty
  const r27 = hoKinhDoanh({ revenue: 5_000_000_000, sector: 'services', costs: 3_000_000_000, year: 2027 });
  assert.equal(r27.gtgt, 250_000_000);
  assert.equal(r27.canChoose, true);
  assert.equal(r27.tncnA, 56_000_000); // 4 ty x 2% x 70%
  // Same revenue in 2026 could not choose (ceiling 3 ty)
  assert.equal(hoKinhDoanh({ revenue: 5_000_000_000, sector: 'services', costs: 3_000_000_000, year: 2026 }).canChoose, false);
  // Above 10 ty revenue the 30% reduction stops
  const big = hoKinhDoanh({ revenue: 20_000_000_000, sector: 'retail', costs: 18_000_000_000, year: 2027 });
  assert.equal(big.reductionApplied, false);
  assert.equal(big.tncnB, 2_000_000_000 * 0.17);
});

test('vi seller fees: Shopee and TikTok Shop per-order profit', () => {
  const s = sellerProfit({ platform: 'shopee', price: 200_000, cost: 100_000, categoryRate: 16.5 });
  assert.equal(s.categoryFee, 33_000);
  assert.equal(s.transactionFee, 12_000); // 6%
  assert.equal(s.perOrderFee, 3_000);
  assert.equal(s.taxWithheld, 3_000); // 1.5%
  assert.equal(s.profit, 49_000);
  // Voucher Xtra capped at 50,000
  const v = sellerProfit({ platform: 'shopee', price: 2_000_000, categoryRate: 10, voucherXtra: true });
  assert.equal(v.voucherFee, 50_000);
  // Company seller: no withholding
  assert.equal(sellerProfit({ platform: 'tiktok', price: 200_000, categoryRate: 14, withholding: false }).taxWithheld, 0);
  // Zero price: no fixed fees, no NaN margin
  const z = sellerProfit({ platform: 'shopee', price: 0, categoryRate: 16.5 });
  assert.equal(z.fees, 0);
  assert.equal(z.margin, 0);
});

test('vi formatting', () => {
  assert.equal(formatVND(17_780_000), '17.780.000 ₫');
  assert.equal(formatVND(0), '0 ₫');
});
