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
