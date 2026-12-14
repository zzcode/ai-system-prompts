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
