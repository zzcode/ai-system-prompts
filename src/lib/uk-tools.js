// UK tools, reviewed 2026-12-14. SMP 2026/27 per GOV.UK.
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function under100(n){ if(n<20) return ONES[n]; return TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:''); }
function under1000(n){ if(n<100) return under100(n); const r=n%100; return ONES[Math.floor(n/100)]+' hundred'+(r?' and '+under100(r):''); }
export function britishWords(n){
  n=Math.floor(Math.abs(+n||0)); if(n===0) return 'zero';
  const scales=[[1e9,'billion'],[1e6,'million'],[1e3,'thousand']]; const parts=[]; let rest=n;
  for(const [v,name] of scales){ if(rest>=v){ const q=Math.floor(rest/v); parts.push(under1000(q)+' '+name); rest%=v; } }
  if(rest){ parts.push((parts.length&&rest<100?'and ':'')+under1000(rest)); }
  return parts.join(' ');
}
export function poundsWords(amount){
  const v=Math.max(0,Number(amount)||0);
  const pounds=Math.floor(v), pence=Math.round((v-pounds)*100);
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  if(pounds===0&&pence===0) return 'Zero pounds only';
  if(pounds===0) return cap(britishWords(pence))+(pence===1?' penny':' pence')+' only';
  let s=britishWords(pounds)+(pounds===1?' pound':' pounds');
  if(pence) s+=' and '+britishWords(pence)+(pence===1?' penny':' pence');
  return cap(s)+' only';
}
export const SMP_STANDARD_RATE=194.32, SMP_LEL=129;
const r2=n=>Math.round(n*100)/100;
export function statutoryMaternityPay(awe){
  const weekly=Math.max(0,Number(awe)||0);
  const first6Weekly=r2(weekly*0.9), restWeekly=r2(Math.min(SMP_STANDARD_RATE,weekly*0.9));
  return {awe:weekly,first6Weekly,restWeekly,first6Total:r2(first6Weekly*6),restTotal:r2(restWeekly*33),total:r2(first6Weekly*6+restWeekly*33),qualifiesEarnings:weekly>=SMP_LEL};
}

// Take-home pay 2026/27 (England/Wales/NI rates; Scotland differs).
// Personal allowance 12,570, taper 1 per 2 over 100,000; bands 20/40/45;
// employee NI 8% 12,570-50,270, 2% above. Reviewed 2026-12-14, GOV.UK.
export function personalAllowance(income, codeAllowance = 12570) {
  const inc = Math.max(0, Number(income) || 0);
  const taper = inc > 100000 ? Math.floor((inc - 100000) / 2) : 0;
  return Math.max(0, codeAllowance - taper);
}
export function ukIncomeTax(income, allowance = personalAllowance(income)) {
  const taxable = Math.max(0, (Number(income) || 0) - allowance);
  const basic = Math.min(taxable, 37700);
  const higher = Math.min(Math.max(taxable - 37700, 0), 125140 - 37700);
  const additional = Math.max(taxable - 125140, 0);
  return basic * 0.20 + higher * 0.40 + additional * 0.45;
}
export function ukNationalInsurance(income) {
  const inc = Math.max(0, Number(income) || 0);
  const main = Math.min(Math.max(inc - 12570, 0), 50270 - 12570);
  const upper = Math.max(inc - 50270, 0);
  return main * 0.08 + upper * 0.02;
}
export const STUDENT_LOANS = {
  none: null,
  plan1: { threshold: 26900, rate: 0.09 },
  plan2: { threshold: 29385, rate: 0.09 },
  plan4: { threshold: 33795, rate: 0.09 },
  plan5: { threshold: 25000, rate: 0.09 },
  postgraduate: { threshold: 21000, rate: 0.06 },
};
export function ukTakeHome(annualSalary, { pensionMode = 'none', pensionPercent = 0, studentLoan = 'none', postgraduateLoan = false, taxCodeAllowance = 12570 } = {}) {
  const gross = Math.max(0, Number(annualSalary) || 0);
  // Auto-enrolment minimum, relief at source: employee pays 4% of
  // qualifying earnings (6,240-50,270) from net pay, provider adds 1%
  // basic-rate relief, employer at least 3%. 'percent' = % of gross from net.
  const qualifying = Math.max(0, Math.min(gross, 50270) - 6240);
  const pension = pensionMode === 'auto' ? qualifying * 0.04
    : pensionMode === 'percent' ? gross * Math.max(0, Number(pensionPercent) || 0) / 100 : 0;
  const pensionCredited = pensionMode === 'auto' ? qualifying * 0.05 : pension;
  const allowance = personalAllowance(gross, taxCodeAllowance);
  const tax = ukIncomeTax(gross, allowance);
  const ni = ukNationalInsurance(gross);
  const loan = STUDENT_LOANS[studentLoan];
  const pg = STUDENT_LOANS.postgraduate;
  const studentLoanAmount = (loan && studentLoan !== 'postgraduate' ? Math.max(0, gross - loan.threshold) * loan.rate : 0)
    + (postgraduateLoan || studentLoan === 'postgraduate' ? Math.max(0, gross - pg.threshold) * pg.rate : 0);
  const netAnnual = gross - tax - ni - pension - studentLoanAmount;
  return { gross, allowance, tax, ni, pension, pensionCredited, qualifying, studentLoan: studentLoanAmount, netAnnual, netMonthly: netAnnual / 12, netWeekly: netAnnual / 52 };
}

// Maternity Allowance 2026/27 (GOV.UK): employed/recently stopped =
// min(194.32, 90% AWE) for 39 weeks, tax-free. Self-employed with
// 13+ weeks Class 2 = full rate; otherwise from 27/week.
export function maternityAllowance(awe, { selfEmployed = false, class2Weeks = 13 } = {}) {
  const weekly = selfEmployed
    ? (class2Weeks >= 13 ? SMP_STANDARD_RATE : 27)
    : Math.min(SMP_STANDARD_RATE, Math.max(0, Number(awe) || 0) * 0.9);
  return { weekly: r2(weekly), weeks: 39, total: r2(weekly * 39) };
}
export function maternitySavings({ monthlySpend = 0, monthsOff = 9, maternityPayTotal = 0, otherIncomeMonthly = 0 } = {}) {
  const need = Math.max(0, Number(monthlySpend) || 0) * Math.max(0, Number(monthsOff) || 0);
  const covered = Math.max(0, Number(maternityPayTotal) || 0)
    + Math.max(0, Number(otherIncomeMonthly) || 0) * Math.max(0, Number(monthsOff) || 0);
  return { need, covered, shortfall: Math.max(0, need - covered) };
}

// Student loan + HICBC 2026/27 (GOV.UK, reviewed 2026-12-14).
export const STUDENT_LOAN_WRITE_OFF_YEARS = { plan1: 25, plan2: 30, plan4: 30, plan5: 40, postgraduate: 30 };
export function studentLoanInterestRate(plan, annualSalary = 0) {
  if (plan === 'plan2') {
    const s = Math.max(0, Number(annualSalary) || 0);
    if (s <= 29385) return 0.041;
    if (s >= 52885) return 0.06;
    return 0.041 + (s - 29385) / (52885 - 29385) * (0.06 - 0.041);
  }
  if (plan === 'postgraduate') return 0.06;
  return 0.041; // Plan 1, 4, 5 for 2026-09-01 to 2027-08-31
}
export function studentLoanRepayment({ annualSalary = 0, plan = 'plan2', postgraduate = false, balance = null, annualRaisePercent = 0, yearsToWriteOff = null } = {}) {
  const salary = Math.max(0, Number(annualSalary) || 0);
  const loan = STUDENT_LOANS[plan];
  const undergraduate = loan && plan !== 'postgraduate' ? Math.max(0, salary - loan.threshold) * loan.rate : 0;
  const pg = (postgraduate || plan === 'postgraduate') ? Math.max(0, salary - STUDENT_LOANS.postgraduate.threshold) * STUDENT_LOANS.postgraduate.rate : 0;
  const annual = undergraduate + pg;
  let projection = null;
  if (balance != null && Number(balance) > 0) {
    const limit = yearsToWriteOff != null && Number(yearsToWriteOff) > 0
      ? Math.min(60, Math.floor(Number(yearsToWriteOff)))
      : (STUDENT_LOAN_WRITE_OFF_YEARS[plan] || 30);
    let bal = Number(balance), pay = salary, totalPaid = 0, years = 0, paidOff = false;
    const raise = Math.max(-50, Math.min(50, Number(annualRaisePercent) || 0)) / 100;
    while (years < limit && bal > 0) {
      const r = studentLoanRepayment({ annualSalary: pay, plan, postgraduate });
      const interest = bal * studentLoanInterestRate(plan === 'postgraduate' ? 'postgraduate' : plan, pay);
      bal += interest;
      const paid = Math.min(bal, r.annual);
      bal -= paid; totalPaid += paid; years += 1;
      if (bal <= 0.005) { paidOff = true; bal = 0; break; }
      pay *= (1 + raise);
    }
    projection = { years, paidOff, totalPaid: r2(totalPaid), remainingAtWriteOff: r2(Math.max(0, bal)), limit };
  }
  return { salary, undergraduate: r2(undergraduate), postgraduate: r2(pg), annual: r2(annual), monthly: r2(annual / 12), projection };
}
export const CHILD_BENEFIT_WEEKLY_2026 = { first: 27.05, additional: 17.90 };
export function childBenefitAnnual(children = 1, weeks = 52) {
  const n = Math.max(0, Math.floor(Number(children) || 0));
  if (!n) return 0;
  return r2((CHILD_BENEFIT_WEEKLY_2026.first + CHILD_BENEFIT_WEEKLY_2026.additional * (n - 1)) * weeks);
}
export function hicbc({ income = 0, partnerIncome = 0, pensionGross = 0, giftAidGross = 0, children = 2, benefitReceived = null } = {}) {
  const higher = Math.max(Math.max(0, Number(income) || 0), Math.max(0, Number(partnerIncome) || 0));
  const deductions = Math.max(0, Number(pensionGross) || 0) + Math.max(0, Number(giftAidGross) || 0);
  const ani = Math.max(0, higher - deductions);
  const percent = Math.min(100, Math.floor(Math.max(0, ani - 60000) / 200));
  const benefit = benefitReceived != null && benefitReceived !== '' ? Math.max(0, Number(benefitReceived) || 0) : childBenefitAnnual(children);
  return { higherIncome: higher, ani, percent, benefit: r2(benefit), charge: r2(benefit * percent / 100), pensionToReach60000: Math.max(0, ani - 60000) };
}

// SDLT residential (England & NI), rates from 2025-04-01, checked 2026-12-19
// against GOV.UK. Bands sliced; FTB relief 0% to £300k, 5% £300-500k, lost
// entirely above £500k. Additional property +5pp, non-UK resident +2pp.
export const SDLT_BANDS = [[125000,0],[250000,0.02],[925000,0.05],[1500000,0.10],[Infinity,0.12]];
export function sdlt({ price = 0, buyer = 'main', nonResident = false } = {}) {
  const p = Math.max(0, Number(price) || 0);
  const surcharge = (buyer === 'additional' ? 0.05 : 0) + (nonResident ? 0.02 : 0);
  let tax = 0; const rows = [];
  if (buyer === 'first' && p <= 500000) {
    const taxable = Math.max(0, p - 300000);
    tax = taxable * (0.05 + surcharge);
    if (surcharge) tax += Math.min(p, 300000) * surcharge;
    rows.push({ slice: Math.min(p,300000), rate: surcharge, tax: Math.min(p,300000)*surcharge });
    if (taxable) rows.push({ slice: taxable, rate: 0.05 + surcharge, tax: taxable * (0.05 + surcharge) });
  } else {
    let prev = 0;
    for (const [cap, rate] of SDLT_BANDS) {
      const slice = Math.max(0, Math.min(p, cap) - prev);
      if (slice > 0) { const t = slice * (rate + surcharge); tax += t; rows.push({ from: prev, to: cap === Infinity ? null : cap, slice, rate: rate + surcharge, tax: t }); }
      prev = cap; if (p <= cap) break;
    }
  }
  tax = Math.floor(tax);
  return { price: p, tax, effectiveRate: p ? tax / p : 0, rows, reliefLost: buyer === 'first' && p > 500000 };
}

// Inheritance Tax (UK-wide), thresholds checked 2026-12-20 against GOV.UK:
// NRB £325,000, RNRB up to £175,000 (home to direct descendants, capped at
// the home's value), both frozen to 2030/31; RNRB tapered £1 per £2 of net
// estate over £2,000,000 (taper cuts the maximum band, incl. any transferred
// share, before the home-value cap); rate 40% above the bands. Unused NRB /
// RNRB transfer from a spouse or civil partner as a percentage. Gifts in the
// 7 years before death use the NRB first (tax on gifts above the NRB, with
// taper relief, is NOT calculated here). Charity 36% rate not modelled.
export const IHT_NRB = 325000, IHT_RNRB = 175000, IHT_TAPER_THRESHOLD = 2000000, IHT_RATE = 0.40;
export function inheritanceTax({ estate = 0, exempt = 0, homeToDescendants = 0, spouseUnusedNrbPercent = 0, spouseUnusedRnrbPercent = 0, giftsLast7Years = 0 } = {}) {
  // estate = value after debts/funeral costs but BEFORE spouse/charity exemptions.
  // HMRC (IHTM46012): the £2m RNRB taper test uses that pre-exemption value;
  // exemptions only reduce the chargeable estate.
  const e = Math.max(0, Number(estate) || 0);
  const ex = Math.min(e, Math.max(0, Number(exempt) || 0));
  const chargeable = e - ex;
  const home = Math.min(e, Math.max(0, Number(homeToDescendants) || 0));
  const pct = (v) => Math.min(100, Math.max(0, Number(v) || 0)) / 100;
  const nrbTotal = IHT_NRB * (1 + pct(spouseUnusedNrbPercent));
  const gifts = Math.max(0, Number(giftsLast7Years) || 0);
  const nrbAfterGifts = Math.max(0, nrbTotal - gifts);
  const rnrbMax = IHT_RNRB * (1 + pct(spouseUnusedRnrbPercent));
  const taperReduction = Math.min(rnrbMax, Math.max(0, (e - IHT_TAPER_THRESHOLD) / 2));
  const rnrbAfterTaper = rnrbMax - taperReduction;
  const rnrb = Math.min(home, rnrbAfterTaper);
  const allowances = nrbAfterGifts + rnrb;
  const taxable = Math.max(0, chargeable - allowances);
  const tax = Math.round(taxable * IHT_RATE);
  return {
    estate: e, exempt: ex, chargeable, home, nrbTotal, gifts, nrbAfterGifts,
    giftsExceedNrb: gifts > nrbTotal,
    rnrbMax, taperReduction, rnrbAfterTaper, rnrb,
    rnrbCappedByHome: home > 0 && home < rnrbAfterTaper,
    allowances, taxable, tax, rate: IHT_RATE,
    effectiveRate: e ? tax / e : 0,
  };
}

// Pensions and IHT from 6 April 2027 (Finance Act 2026, Royal Assent
// 18 March 2026), checked 2027-01-02 against GOV.UK/HMRC technical note
// "Inheritance tax on pensions" and the policy paper "Inheritance tax:
// unused pension funds and death benefits": for deaths on or after
// 6 April 2027 most unused pension funds and pension death benefits form
// part of the estate (notional pension property); deaths before that date
// keep the old rules even if the pension is paid later. Death-in-service
// benefits and a dependant's scheme pension (DB/CDC) stay out. Pension
// passing to a spouse, civil partner or charity is exempt but, like other
// exempt value, still counts in the pre-exemption estate that the £2m RNRB
// taper is tested on — so a pension can taper the residence band away.
// estateExcludingPension / exempt exclude the pension; the pension share
// passing to a spouse or charity is passed separately and added to exempt
// only in the "after" run.
export function pensionIhtComparison({ estateExcludingPension = 0, unusedPension = 0, pensionToSpouseOrCharity = 0, exempt = 0, homeToDescendants = 0, spouseUnusedNrbPercent = 0, spouseUnusedRnrbPercent = 0 } = {}) {
  const estate = Math.max(0, Number(estateExcludingPension) || 0);
  const pension = Math.max(0, Number(unusedPension) || 0);
  const pensionExempt = Math.min(pension, Math.max(0, Number(pensionToSpouseOrCharity) || 0));
  const shared = { homeToDescendants, spouseUnusedNrbPercent, spouseUnusedRnrbPercent };
  const before = inheritanceTax({ estate, exempt, ...shared });
  const after = inheritanceTax({ estate: estate + pension, exempt: Math.max(0, Number(exempt) || 0) + pensionExempt, ...shared });
  const chargeablePension = pension - pensionExempt;
  return {
    before, after, pension, pensionExempt, chargeablePension,
    difference: after.tax - before.tax,
    pushedOverTaperThreshold: before.estate <= IHT_TAPER_THRESHOLD && after.estate > IHT_TAPER_THRESHOLD,
    rnrbLost: Math.max(0, before.rnrb - after.rnrb),
    // Illustrative only: the after-2027 bill spread pro-rata over the
    // chargeable estate, so allowances are shared with the pension rather
    // than used by the rest of the estate first. Not HMRC's assessment.
    pensionProportionalTax: after.chargeable > 0 ? Math.round(after.tax * chargeablePension / after.chargeable) : 0,
  };
}

// SDLT higher-rates refund (England & NI), checked 2026-12-25 against GOV.UK
// "Higher rates of SDLT" + "Apply for a refund of the higher rates": sell or
// give away the previous main home within 3 years of buying the new home
// (period begins day after effective date, so last day = 3rd anniversary);
// claim must reach HMRC within 12 months of the later of the sale date and
// the filing date of the new-home return (filing date = 14 days after the
// effective date). Refund = higher-rates tax minus standard-rates tax at the
// rates in force on the purchase date; this uses current bands (+5pp since
// 31 Oct 2024; it was +3pp before), so pre-Nov-2024 purchases differ.
function addYearsClamped(d, years) {
  const r = new Date(Date.UTC(d.getUTCFullYear() + years, d.getUTCMonth(), d.getUTCDate()));
  if (r.getUTCMonth() !== d.getUTCMonth()) r.setUTCDate(0); // 29 Feb -> 28 Feb
  return r;
}
const isoDay = (d) => d.toISOString().slice(0, 10);
export function sdltRefund({ price = 0, completionDate = '', saleDate = '' } = {}) {
  const refund = sdlt({ price, buyer: 'additional' }).tax - sdlt({ price, buyer: 'main' }).tax;
  const completion = completionDate ? new Date(completionDate + 'T00:00:00Z') : null;
  if (!completion || isNaN(completion)) return { refund, sellBy: null, filingDate: null, claimBy: null, soldInTime: null };
  const sellBy = addYearsClamped(completion, 3);
  const filingDate = new Date(completion.getTime() + 14 * 86400000);
  let claimBy = null, soldInTime = null;
  const sale = saleDate ? new Date(saleDate + 'T00:00:00Z') : null;
  if (sale && !isNaN(sale)) {
    soldInTime = sale <= sellBy;
    const fromSale = addYearsClamped(sale, 1);
    const fromFiling = addYearsClamped(filingDate, 1);
    claimBy = isoDay(fromSale > fromFiling ? fromSale : fromFiling);
  }
  return { refund, sellBy: isoDay(sellBy), filingDate: isoDay(filingDate), claimBy, soldInTime };
}

// Self Assessment late filing / late payment penalties (traditional regime,
// checked 2026-12-31 against GOV.UK "Self Assessment tax returns: Penalties"
// and HMRC interest rates page: late payment interest 8.00% from 24 Nov 2026).
// Filing: £100 at once (even with no tax due), £10/day after 3 months for up
// to 90 days (£900 max), then 5% of tax due or £300 (higher) at 6 and again
// at 12 months. Late payment: 5% of tax unpaid at 30 days, 6 months and
// 12 months after the 31 January payment deadline, plus daily interest.
// MTD for Income Tax taxpayers are under the points regime instead for tax
// years they are in MTD; this function is the traditional regime only.
export const SA_LATE_INTEREST_RATE = 0.08; // from 24 Nov 2026, checked 2026-12-31
function addMonthsClamped(d, months) {
  const r = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + months, d.getUTCDate()));
  if (r.getUTCDate() !== d.getUTCDate()) r.setUTCDate(0);
  return r;
}
const parseDay = (s) => { const d = s ? new Date(s + 'T00:00:00Z') : null; return d && !isNaN(d) ? d : null; };
export function selfAssessmentPenalties({ filingDeadline = '', filedDate = '', paymentDeadline = '', paidDate = '', taxDue = 0, paidByDeadline = 0, interestRate = SA_LATE_INTEREST_RATE } = {}) {
  const tax = Math.max(0, Number(taxDue) || 0);
  const unpaid = Math.max(0, tax - Math.max(0, Number(paidByDeadline) || 0));
  const fd = parseDay(filingDeadline), filed = parseDay(filedDate);
  const pd = parseDay(paymentDeadline), paid = parseDay(paidDate);
  let filing = { initial: 0, dailyDays: 0, daily: 0, sixMonth: 0, twelveMonth: 0, total: 0, daysLate: 0 };
  if (fd && filed && filed > fd) {
    const daysLate = Math.round((filed - fd) / 86400000);
    const dailyStart = addMonthsClamped(fd, 3);
    const dailyDays = Math.min(90, Math.max(0, Math.round((filed - dailyStart) / 86400000)));
    const sixMonth = filed > addMonthsClamped(fd, 6) ? Math.max(300, tax * 0.05) : 0;
    const twelveMonth = filed > addMonthsClamped(fd, 12) ? Math.max(300, tax * 0.05) : 0;
    filing = { initial: 100, dailyDays, daily: dailyDays * 10, sixMonth, twelveMonth, daysLate,
      total: 100 + dailyDays * 10 + sixMonth + twelveMonth };
  }
  let payment = { thirtyDay: 0, sixMonth: 0, twelveMonth: 0, total: 0, daysLate: 0, interest: 0, unpaid };
  if (pd && paid && paid > pd && unpaid > 0) {
    const daysLate = Math.round((paid - pd) / 86400000);
    const thirtyDay = daysLate > 30 ? unpaid * 0.05 : 0;
    const sixMonth = paid > addMonthsClamped(pd, 6) ? unpaid * 0.05 : 0;
    const twelveMonth = paid > addMonthsClamped(pd, 12) ? unpaid * 0.05 : 0;
    payment = { thirtyDay, sixMonth, twelveMonth, daysLate, unpaid,
      total: thirtyDay + sixMonth + twelveMonth,
      interest: unpaid * interestRate * daysLate / 365 };
  }
  return { filing, payment, interestRate,
    total: filing.total + payment.total + payment.interest };
}

// Dividend tax 2026/27 (checked 2026-12-31 against GOV.UK "Tax on
// dividends" and HMRC rates annex): £500 dividend allowance at 0% (still
// uses band space), then 10.75% basic / 35.75% higher / 39.35% additional.
// Rates and bands are UK-wide: Scottish taxpayers pay Scottish rates on
// salary but UK dividend rates in UK bands. Gross pension contributions
// extend the basic and higher rate limits and reduce adjusted net income
// for the £100,000 personal allowance taper. Personal allowance is set
// against salary/other income first. Employer NI 15% above £5,000
// secondary threshold; Employment Allowance up to £10,500 (not for a
// single-director company with no other employees above £5,000).
export const SCOTTISH_BANDS_2026 = [[3967,0.19],[16956,0.20],[31092,0.21],[62430,0.42],[125140,0.45],[Infinity,0.48]];
function bandTax(taxable, bands, extension = 0) {
  let tax = 0, prev = 0;
  for (const [limit, rate] of bands) {
    const cap = limit === Infinity ? Infinity : limit + extension;
    const slice = Math.max(0, Math.min(taxable, cap) - prev);
    tax += slice * rate; prev = cap;
    if (taxable <= cap) break;
  }
  return tax;
}
export function dividendTax({ salary = 0, otherIncome = 0, dividends = 0, pensionGross = 0, scotland = false, employmentAllowance = false } = {}) {
  const sal = Math.max(0, salary || 0), other = Math.max(0, otherIncome || 0);
  const div = Math.max(0, dividends || 0), pension = Math.max(0, pensionGross || 0);
  const total = sal + other + div;
  const adjustedNet = Math.max(0, total - pension);
  const personalAllowance = adjustedNet <= 100000 ? 12570
    : Math.max(0, 12570 - Math.floor((adjustedNet - 100000) / 2));
  const taxableOther = Math.max(0, sal + other - personalAllowance);
  const paLeftForDividends = Math.max(0, personalAllowance - (sal + other));
  const otherTax = scotland
    ? bandTax(taxableOther, SCOTTISH_BANDS_2026, pension)
    : bandTax(taxableOther, [[37700,0.20],[125140,0.40],[Infinity,0.45]], pension);
  // Dividend slices stacked on taxable other income, in UK bands.
  let remaining = Math.max(0, div - paLeftForDividends);
  let position = taxableOther;
  const slices = { allowance: 0, basic: 0, higher: 0, additional: 0 };
  const allowanceSlice = Math.min(500, remaining);
  slices.allowance = allowanceSlice; remaining -= allowanceSlice; position += allowanceSlice;
  const basicLimit = 37700 + pension, higherLimit = 125140 + pension;
  slices.basic = Math.min(remaining, Math.max(0, basicLimit - position));
  remaining -= slices.basic; position += slices.basic;
  slices.higher = Math.min(remaining, Math.max(0, higherLimit - position));
  remaining -= slices.higher;
  slices.additional = remaining;
  const dividendTaxDue = slices.basic * 0.1075 + slices.higher * 0.3575 + slices.additional * 0.3935;
  const employeeNI = Math.max(0, Math.min(sal, 50270) - 12570) * 0.08 + Math.max(0, sal - 50270) * 0.02;
  let employerNI = Math.max(0, sal - 5000) * 0.15;
  if (employmentAllowance) employerNI = Math.max(0, employerNI - 10500);
  return { total, personalAllowance, taxableOther, otherTax, slices, dividendTax: dividendTaxDue,
    employeeNI, employerNI,
    totalTaxAndNI: otherTax + dividendTaxDue + employeeNI,
    takeHome: sal + div - otherTax - dividendTaxDue - employeeNI };
}

// Making Tax Digital for Income Tax (checked 2026-12-31 against GOV.UK MTD
// guidance and penalties pages, updated 19 Nov 2026): mandatory from
// 6 Apr 2026 for qualifying income over £50,000, over £30,000 from Apr 2027,
// over £20,000 from Apr 2028. Late submission: 1 point per missed quarterly
// update or tax return, £200 at 4 points and per further miss; no points
// for late quarterly updates in the first MTD year. Late payment (balancing
// payments, not payments on account): no penalty up to 15 days (30 in the
// first year), then 3% of tax owed at day 15 and day 30 for 2026/27 (4%
// each for 2027/28), plus 10% a year charged daily from day 31 for up to
// 2 years, plus late payment interest from day 1.
export function mtdEligibility(qualifyingIncome = 0) {
  const q = Math.max(0, qualifyingIncome || 0);
  if (q > 50000) return { mandatoryFrom: '6 April 2026', firstTaxYear: '2026/27' };
  if (q > 30000) return { mandatoryFrom: '6 April 2027', firstTaxYear: '2027/28' };
  if (q > 20000) return { mandatoryFrom: '6 April 2028', firstTaxYear: '2028/29' };
  return { mandatoryFrom: null, firstTaxYear: null };
}
export function mtdLatePayment({ taxOwed = 0, daysLate = 0, taxYear = '2026/27', firstYear = false } = {}) {
  const owed = Math.max(0, taxOwed || 0), days = Math.max(0, Math.round(daysLate || 0));
  const pct = taxYear === '2026/27' ? 0.03 : 0.04;
  let penalty = 0;
  if (days > 30) penalty = owed * pct * 2;
  else if (days > 15 && !firstYear) penalty = owed * pct;
  const dailyCharge = days > 30 ? owed * 0.10 * Math.min(days - 30, 730) / 365 : 0;
  const interest = owed * SA_LATE_INTEREST_RATE * days / 365;
  return { penalty, dailyCharge, interest, total: penalty + dailyCharge + interest, pct };
}
export function mtdPoints({ missedQuarterly = 0, missedReturns = 0, firstYear = false } = {}) {
  const points = (firstYear ? 0 : Math.max(0, missedQuarterly || 0)) + Math.max(0, missedReturns || 0);
  const penalty = points >= 4 ? 200 * (points - 3) : 0;
  return { points, penalty };
}

// Capital Gains Tax 2026/27 (checked 2026-12-31 against GOV.UK "Capital
// Gains Tax" and HMRC rates guidance): £3,000 annual exempt amount, 18%
// within the unused basic rate band (£37,700) and 24% above, same for
// residential property and other assets; Business Asset Disposal Relief
// 18% up to £1m lifetime. Current-year losses must be set against gains
// even if that wastes the exempt amount; brought-forward losses only
// reduce gains down to the exempt amount, preserving the rest. Losses
// must be claimed within 4 years of the tax year they arose in.
export function capitalGainsTax({ gains = 0, currentLosses = 0, broughtForwardLosses = 0, taxableIncome = 0, badrGain = 0, pensionGross = 0 } = {}) {
  const totalGains = Math.max(0, gains || 0);
  const badr = Math.min(totalGains, Math.max(0, badrGain || 0));
  let other = totalGains - badr;
  let badrLeft = badr;
  const useAgainstOtherFirst = (amount) => {
    const fromOther = Math.min(other, amount); other -= fromOther;
    const rest = amount - fromOther;
    const fromBadr = Math.min(badrLeft, rest); badrLeft -= fromBadr;
    return amount - fromOther - fromBadr;
  };
  const currentUnused = useAgainstOtherFirst(Math.max(0, currentLosses || 0));
  const afterCurrent = other + badrLeft;
  const bfAvailable = Math.max(0, broughtForwardLosses || 0);
  const bfUsed = Math.min(bfAvailable, Math.max(0, afterCurrent - 3000));
  useAgainstOtherFirst(bfUsed);
  const aeaUsed = Math.min(3000, other + badrLeft);
  useAgainstOtherFirst(aeaUsed);
  const room = Math.max(0, 37700 + Math.max(0, pensionGross || 0) - Math.max(0, taxableIncome || 0));
  const basicSlice = Math.min(other, Math.max(0, room - badrLeft));
  const higherSlice = other - basicSlice;
  const tax = badrLeft * 0.18 + basicSlice * 0.18 + higherSlice * 0.24;
  return { tax, badrTaxable: badrLeft, basicSlice, higherSlice, aeaUsed,
    bfUsed, bfRemaining: bfAvailable - bfUsed,
    currentLossCarriedForward: currentUnused,
    taxableGains: other + badrLeft };
}
