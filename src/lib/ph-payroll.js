// Philippines payroll math, reviewed 2026-12-14.
// SSS 15% (Circular 2024-006), PhilHealth 5% floor 10k/ceiling 100k (RA 11223),
// Pag-IBIG 1%/2% MFS 10k cap 200 (Circular 460), TRAIN tax (RR 8-2018).
import { sssContribution } from './ph-data.js';
const clamp=(n)=>Math.max(0,Number.isFinite(+n)?+n:0);
export const TAX_BRACKETS=[[250000,0,0],[400000,0,.15],[800000,22500,.20],[2000000,102500,.25],[8000000,402500,.30],[Infinity,2202500,.35]];
export function annualIncomeTax(taxable){
  const t=clamp(taxable); let prev=0;
  for(const [cap,base,rate] of TAX_BRACKETS){ if(t<=cap) return base+(t-prev)*rate; prev=cap; }
  return 0;
}
export function marginalRate(taxable){ const t=clamp(taxable); let prev=0;
  for(const [cap,,rate] of TAX_BRACKETS){ if(t<=cap) return rate; prev=cap; } return .35; }
export function philHealthEmployee(salary){ return Math.min(100000,Math.max(10000,clamp(salary)))*0.025; }
export function pagIbigEmployee(salary){ const s=clamp(salary); return Math.min(s,10000)*(s<=1500?0.01:0.02); }
export function salaryBreakdown(monthlySalary, otherTaxable=0){
  const salary=clamp(monthlySalary), other=clamp(otherTaxable);
  const sss=sssContribution(salary);
  const philHealth=philHealthEmployee(salary), pagIbig=pagIbigEmployee(salary);
  const monthlyTaxable=Math.max(0,salary+other-sss.employee-philHealth-pagIbig);
  const annualTax=annualIncomeTax(monthlyTaxable*12), monthlyTax=annualTax/12;
  const net=salary+other-sss.employee-philHealth-pagIbig-monthlyTax;
  const employerCost=salary+other+sss.employer+philHealth+Math.min(salary,10000)*0.02;
  return {salary,other,msc:sss.msc,sssEmployee:sss.employee,sssEmployer:sss.employer,philHealth,pagIbig,monthlyTaxable,annualTax,monthlyTax,net,employerCost,semiMonthly:net/2};
}
export function thirteenthMonth(annualBasic, otherBenefits=0){
  const basic=clamp(annualBasic), other=clamp(otherBenefits);
  const pay=basic/12, combined=pay+other;
  const taxFree=Math.min(combined,90000), taxable=Math.max(0,combined-90000);
  return {pay,combined,taxFree,taxable};
}

// Contributions breakdown (employee vs employer) for one monthly salary.
export function contributionsBreakdown(monthlySalary) {
  const salary = clamp(monthlySalary);
  const sss = sssContribution(salary);
  const philHealthTotal = Math.min(100000, Math.max(10000, salary)) * 0.05;
  const pagIbigBase = Math.min(salary, 10000);
  const pagIbigEmpRate = salary <= 1500 ? 0.01 : 0.02;
  return {
    salary,
    sss: { msc: sss.msc, employee: sss.employee, employer: sss.employer, total: sss.employee + sss.employer },
    philHealth: { base: Math.min(100000, Math.max(10000, salary)), employee: philHealthTotal / 2, employer: philHealthTotal / 2, total: philHealthTotal },
    pagIbig: { base: pagIbigBase, employee: pagIbigBase * pagIbigEmpRate, employer: pagIbigBase * 0.02, total: pagIbigBase * (pagIbigEmpRate + 0.02) },
    employeeTotal: sss.employee + philHealthTotal / 2 + pagIbigBase * pagIbigEmpRate,
    employerTotal: sss.employer + philHealthTotal / 2 + pagIbigBase * 0.02,
  };
}

// Final pay estimate (DOLE Labor Advisory No. 06-20 components):
// unpaid salary, pro-rated 13th month, unused SIL (5 days/yr) conversion,
// optional separation/retirement pay, less deductions entered by user.
// Daily rate uses the common 261-day divisor for monthly-paid staff;
// the page lets users override the divisor.
export function finalPay({ monthlySalary = 0, unpaidDays = 0, monthsWorkedThisYear = 0, unusedSilDays = 0, yearsOfService = 0, separation = 'none', deductions = 0, divisor = 261 } = {}) {
  const salary = clamp(monthlySalary);
  const dailyRate = divisor > 0 ? salary * 12 / divisor : 0;
  const unpaid = dailyRate * clamp(unpaidDays);
  const thirteenth = salary * Math.min(clamp(monthsWorkedThisYear), 12) / 12;
  const sil = dailyRate * clamp(unusedSilDays);
  const years = clamp(yearsOfService);
  const roundedYears = Math.floor(years) + (years - Math.floor(years) >= 0.5 ? 1 : 0);
  let separationPay = 0;
  if (separation === 'authorized-half') separationPay = Math.max(salary, salary * 0.5 * roundedYears);
  else if (separation === 'authorized-full') separationPay = Math.max(salary, salary * roundedYears);
  else if (separation === 'retirement') separationPay = dailyRate * 22.5 * roundedYears;
  const gross = unpaid + thirteenth + sil + separationPay;
  const ded = clamp(deductions);
  return { dailyRate, unpaid, thirteenth, sil, separationPay, gross, deductions: ded, net: gross - ded, roundedYears };
}

// Freelancer / self-employed: pays both shares. SSS 15% of MSC + EC,
// PhilHealth full 5% (floor 10k, ceiling 100k), Pag-IBIG both shares
// up to 400. Tax estimate: annual income less expenses (or 40% OSD)
// less contributions, TRAIN rates. Estimate only.
export function freelancerBreakdown(monthlyIncome, { expenseMode = 'osd', expensesMonthly = 0 } = {}) {
  const income = clamp(monthlyIncome);
  const sss = sssContribution(income);
  const sssTotal = sss.employee + sss.employer;
  const philHealth = Math.min(100000, Math.max(10000, income)) * 0.05;
  const pagIbigBase = Math.min(income, 10000);
  const pagIbig = pagIbigBase * ((income <= 1500 ? 0.01 : 0.02) + 0.02);
  const contributions = sssTotal + philHealth + pagIbig;
  const annualIncome = income * 12;
  const expenses = expenseMode === 'osd' ? annualIncome * 0.40 : clamp(expensesMonthly) * 12;
  const taxable = Math.max(0, annualIncome - expenses - contributions * 12);
  const annualTax = annualIncomeTax(taxable);
  return { income, msc: sss.msc, sss: sssTotal, philHealth, pagIbig, contributions,
    annualIncome, expenses, taxable, annualTax, monthlyTax: annualTax / 12,
    netMonthly: income - contributions - annualTax / 12 };
}

// Late-payment interest (simple, user-agreed rate).
export function latePayment({ amount = 0, daysOverdue = 0, monthlyRatePercent = 0 } = {}) {
  const principal = clamp(amount);
  const interest = principal * clamp(monthlyRatePercent) / 100 * clamp(daysOverdue) / 30;
  return { principal, interest, total: principal + interest };
}

// Holiday pay (Labor Code art. 86/87/93/94 + DOLE handbook matrix,
// reviewed 2026-12-14). Multipliers of the basic daily wage for the
// first 8 hours; overtime/night are multipliers of the hourly rate.
export const HOLIDAY_PAY_RATES = {
  'regular':            { notWorked: 1,   worked: 2,   workedRest: 2.6,  overtime: 2.6,  overtimeRest: 3.38, night: 2.2,  nightRest: 2.86 },
  'special-non-working':{ notWorked: 0,   worked: 1.3, workedRest: 1.5,  overtime: 1.69, overtimeRest: 1.95, night: 1.43, nightRest: 1.65 },
  'special-working':    { notWorked: 0,   worked: 1,   workedRest: 1.3,  overtime: 1.25, overtimeRest: 1.69, night: 1.1,  nightRest: 1.43 },
  'double-regular':     { notWorked: 2,   worked: 3,   workedRest: 3.9,  overtime: 3.9,  overtimeRest: 5.07, night: 3.3,  nightRest: 4.29 },
};
export function holidayPay({ dailyWage = null, monthlySalary = null, factor = 313, payBasis = 'daily', dayType = 'regular', worked = true, restDay = false, priorDay = 'present', overtimeHours = 0, nightHours = 0 } = {}) {
  const daily = dailyWage != null && dailyWage !== '' ? clamp(dailyWage)
    : (factor > 0 ? clamp(monthlySalary) * 12 / factor : 0);
  const rates = HOLIDAY_PAY_RATES[dayType] || HOLIDAY_PAY_RATES.regular;
  const hourly = daily / 8;
  const eligibleUnworked = priorDay === 'present' || priorDay === 'paid-leave';
  let baseMultiplier;
  if (!worked) baseMultiplier = (dayType === 'regular' || dayType === 'double-regular') && !eligibleUnworked ? 0 : rates.notWorked;
  else baseMultiplier = restDay ? rates.workedRest : rates.worked;
  const basePay = daily * baseMultiplier;
  const otHours = worked ? clamp(overtimeHours) : 0;
  const nHours = worked ? clamp(nightHours) : 0;
  const overtimePay = hourly * (restDay ? rates.overtimeRest : rates.overtime) * otHours;
  const nightPay = hourly * (restDay ? rates.nightRest : rates.night) * nHours;
  const total = basePay + overtimePay + nightPay;
  // Monthly-paid staff already have the ordinary day in their salary,
  // so the extra cash due is the premium above 100% of the daily rate.
  const incremental = Math.max(0, total - daily);
  return { dailyWage: daily, hourly, baseMultiplier, basePay, overtimePay, nightPay, total, incremental, due: payBasis === 'monthly' ? incremental : total, eligibleUnworked };
}

// Year-end annualization (Tax Code Sec. 79(H); RR 2-98 as amended by
// RR 11-2018): before the last December payroll the employer recomputes
// tax on the whole year's taxable compensation and compares it with tax
// already withheld Jan-Nov. Excess is refunded on or before 25 January
// of the next year; a shortfall is withheld from the December pay.
// 13th month + other benefits are exempt up to a combined PHP 90,000.
// Estimate only: minimum-wage earners are exempt and are not modelled;
// overtime/allowances go in otherTaxableAnnual.
export function yearEndTaxAdjustment({ monthlySalary = 0, monthsWorked = 12, otherTaxableAnnual = 0, thirteenthAndBonuses = null, taxWithheldJanNov = null, prevEmployerTaxable = 0, prevEmployerWithheld = 0 } = {}) {
  const salary = clamp(monthlySalary);
  const months = Math.min(12, Math.max(0, clamp(monthsWorked)));
  const b = salaryBreakdown(salary);
  const contributionsMonthly = b.sssEmployee + b.philHealth + b.pagIbig;
  const bonuses = thirteenthAndBonuses == null || thirteenthAndBonuses === '' ? salary * months / 12 : clamp(thirteenthAndBonuses);
  const bonusTaxable = Math.max(0, bonuses - 90000);
  const taxable = Math.max(0, salary * months + clamp(otherTaxableAnnual) + bonusTaxable - contributionsMonthly * months + clamp(prevEmployerTaxable));
  const taxDue = annualIncomeTax(taxable);
  // Default withheld estimate: the annualized monthly withholding the
  // salary calculator shows, for every month before December worked.
  const withheldEstimated = taxWithheldJanNov == null || taxWithheldJanNov === '';
  const withheldJanNov = withheldEstimated ? b.monthlyTax * Math.max(0, months - 1) : clamp(taxWithheldJanNov);
  const withheldTotal = withheldJanNov + clamp(prevEmployerWithheld);
  const difference = taxDue - withheldTotal;
  return { salary, months, contributionsMonthly, bonuses, bonusTaxable, taxable, taxDue, withheldJanNov, withheldEstimated, withheldTotal, decemberWithholding: Math.max(0, difference), refund: Math.max(0, -difference) };
}
