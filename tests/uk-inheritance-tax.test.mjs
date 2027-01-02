import test from 'node:test';
import assert from 'node:assert/strict';
import { inheritanceTax, pensionIhtComparison, IHT_NRB, IHT_RNRB, IHT_TAPER_THRESHOLD, IHT_RATE } from '../src/lib/uk-tools.js';

// UK Inheritance Tax, GOV.UK thresholds checked 2026-12-20, frozen to 2030/31.
test('IHT parameters are locked to GOV.UK figures', () => {
  assert.equal(IHT_NRB, 325000);
  assert.equal(IHT_RNRB, 175000);
  assert.equal(IHT_TAPER_THRESHOLD, 2000000);
  assert.equal(IHT_RATE, 0.40);
});
test('single estate £600k with home to children: £100k taxable, £40k tax', () => {
  const r = inheritanceTax({ estate: 600000, homeToDescendants: 400000 });
  assert.equal(r.nrbAfterGifts, 325000);
  assert.equal(r.rnrb, 175000);
  assert.equal(r.allowances, 500000);
  assert.equal(r.taxable, 100000);
  assert.equal(r.tax, 40000);
});
test('below the bands the tax is zero', () => {
  assert.equal(inheritanceTax({ estate: 325000 }).tax, 0);
  assert.equal(inheritanceTax({ estate: 500000, homeToDescendants: 500000 }).tax, 0);
  assert.equal(inheritanceTax({ estate: 0 }).tax, 0);
});
test('no home to direct descendants means no residence band', () => {
  const r = inheritanceTax({ estate: 600000, homeToDescendants: 0 });
  assert.equal(r.rnrb, 0);
  assert.equal(r.tax, 110000); // (£600k - £325k) x 40%
});
test('residence band is capped at the home value left to descendants', () => {
  const r = inheritanceTax({ estate: 550000, homeToDescendants: 120000 });
  assert.equal(r.rnrb, 120000);
  assert.equal(r.rnrbCappedByHome, true);
  assert.equal(r.tax, 42000); // (£550k - £325k - £120k) x 40%
});
test('spouse transfer: couple can shelter £1m on the second death', () => {
  const r = inheritanceTax({ estate: 1000000, homeToDescendants: 600000, spouseUnusedNrbPercent: 100, spouseUnusedRnrbPercent: 100 });
  assert.equal(r.nrbTotal, 650000);
  assert.equal(r.rnrb, 350000);
  assert.equal(r.tax, 0);
  const half = inheritanceTax({ estate: 800000, homeToDescendants: 400000, spouseUnusedNrbPercent: 50, spouseUnusedRnrbPercent: 0 });
  assert.equal(half.nrbTotal, 487500);
  assert.equal(half.tax, 55000); // (£800k - £487.5k - £175k) x 40%
});
test('£2m taper: £1 of residence band lost per £2 over, gone at £2.35m single', () => {
  const r = inheritanceTax({ estate: 2350000, homeToDescendants: 800000 });
  assert.equal(r.taperReduction, 175000);
  assert.equal(r.rnrb, 0);
  assert.equal(r.tax, 810000); // (£2.35m - £325k) x 40%
  const mid = inheritanceTax({ estate: 2100000, homeToDescendants: 450000 });
  assert.equal(mid.rnrb, 125000); // £175k - (£100k / 2)
  // Taper cuts the maximum band before the home-value cap is applied.
  const capped = inheritanceTax({ estate: 2200000, homeToDescendants: 100000 });
  assert.equal(capped.rnrb, 75000);
  // Couple with both bands transferred: gone at £2.7m.
  const couple = inheritanceTax({ estate: 2700000, homeToDescendants: 900000, spouseUnusedNrbPercent: 100, spouseUnusedRnrbPercent: 100 });
  assert.equal(couple.rnrb, 0);
});
test('gifts in the last 7 years use the nil-rate band first', () => {
  const r = inheritanceTax({ estate: 400000, giftsLast7Years: 100000 });
  assert.equal(r.nrbAfterGifts, 225000);
  assert.equal(r.tax, 70000);
  const over = inheritanceTax({ estate: 400000, giftsLast7Years: 500000 });
  assert.equal(over.nrbAfterGifts, 0);
  assert.equal(over.giftsExceedNrb, true);
});
test('inputs are clamped: home cannot exceed estate, percents 0-100', () => {
  const r = inheritanceTax({ estate: 300000, homeToDescendants: 900000, spouseUnusedNrbPercent: 250, spouseUnusedRnrbPercent: -5 });
  assert.equal(r.home, 300000);
  assert.equal(r.nrbTotal, 650000);
  assert.equal(r.rnrbMax, 175000);
  assert.equal(r.tax, 0);
});

// HMRC IHTM46012: RNRB taper tested on estate after debts, BEFORE spouse/charity exemptions.
test('exempt spouse share does not save the residence band from taper', () => {
  const r = inheritanceTax({ estate: 2400000, exempt: 800000, homeToDescendants: 1000000 });
  assert.equal(r.chargeable, 1600000);
  assert.equal(r.rnrb, 0);
  assert.equal(r.tax, 510000);
});

// Pensions join the estate for deaths on/after 6 April 2027 (Finance Act
// 2026), GOV.UK/HMRC technical note checked 2027-01-02.
test('pension comparison: £600k estate + £600k pension, tax £40k before, £280k after', () => {
  const r = pensionIhtComparison({ estateExcludingPension: 600000, unusedPension: 600000, homeToDescendants: 400000 });
  assert.equal(r.before.tax, 40000);
  assert.equal(r.after.estate, 1200000);
  assert.equal(r.after.allowances, 500000);
  assert.equal(r.after.tax, 280000); // (£1.2m - £500k) x 40%
  assert.equal(r.difference, 240000);
  assert.equal(r.pushedOverTaperThreshold, false);
  assert.equal(r.rnrbLost, 0);
  assert.equal(r.pensionProportionalTax, 140000); // half the chargeable estate, half the bill
});
test('pension comparison: pension pushes estate over £2m and tapers the residence band', () => {
  const r = pensionIhtComparison({ estateExcludingPension: 1900000, unusedPension: 300000, homeToDescendants: 400000 });
  assert.equal(r.before.allowances, 500000);
  assert.equal(r.before.tax, 560000); // (£1.9m - £500k) x 40%
  assert.equal(r.after.estate, 2200000);
  assert.equal(r.after.rnrb, 75000); // £175k - (£200k over £2m / 2)
  assert.equal(r.after.allowances, 400000);
  assert.equal(r.after.tax, 720000); // (£2.2m - £400k) x 40%
  assert.equal(r.difference, 160000); // £120k on the pension + £40k from £100k of lost residence band
  assert.equal(r.pushedOverTaperThreshold, true);
  assert.equal(r.rnrbLost, 100000);
});
test('pension to spouse or charity is exempt but still counts for the taper test', () => {
  const r = pensionIhtComparison({ estateExcludingPension: 1900000, unusedPension: 300000, pensionToSpouseOrCharity: 300000, homeToDescendants: 400000 });
  assert.equal(r.chargeablePension, 0);
  assert.equal(r.after.chargeable, 1900000);
  assert.equal(r.after.rnrb, 75000); // taper tested on £2.2m before exemptions
  assert.equal(r.after.tax, 600000); // (£1.9m - £400k) x 40%
  assert.equal(r.pensionProportionalTax, 0);
  // Pension-to-spouse input is clamped to the pension itself.
  const clamped = pensionIhtComparison({ estateExcludingPension: 600000, unusedPension: 100000, pensionToSpouseOrCharity: 900000, homeToDescendants: 400000 });
  assert.equal(clamped.pensionExempt, 100000);
  assert.equal(clamped.after.tax, 40000);
});
