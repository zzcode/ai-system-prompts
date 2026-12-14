// Thai amount-in-words (อ่านจำนวนเงินเป็นตัวอักษร) + salary withholding.
// Reviewed 2026-12-14. Thai reading rules: เอ็ด for unit 1 after tens,
// ยี่สิบ for 20, ล้าน cycles every 6 digits.
const DIGITS = ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'];
const PLACES = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน'];

function readGroup(n, hasHigher) {
  // n: 0..999999; hasHigher: a ล้าน group precedes, so a trailing 1 is เอ็ด
  if (n === 0) return '';
  const digits = String(n).padStart(6, '0').split('').map(Number);
  let out = '';
  for (let i = 0; i < 6; i++) {
    const d = digits[i];
    const place = 5 - i; // 5=แสน ... 0=หน่วย
    if (d === 0) continue;
    if (place === 1) {
      if (d === 1) out += 'สิบ';
      else if (d === 2) out += 'ยี่สิบ';
      else out += DIGITS[d] + 'สิบ';
    } else if (place === 0) {
      const tensOrHigher = n >= 10 || hasHigher;
      out += d === 1 && tensOrHigher ? 'เอ็ด' : DIGITS[d];
    } else {
      out += DIGITS[d] + PLACES[place];
    }
  }
  return out;
}

export function thaiNumberWords(n) {
  n = Math.floor(Math.abs(Number(n) || 0));
  if (n === 0) return 'ศูนย์';
  const groups = [];
  let rest = n;
  while (rest > 0) {
    groups.push(rest % 1000000);
    rest = Math.floor(rest / 1000000);
  }
  let out = '';
  for (let i = groups.length - 1; i >= 0; i--) {
    const g = groups[i];
    if (g === 0) continue;
    out += readGroup(g, i < groups.length - 1) + 'ล้าน'.repeat(i);
  }
  return out;
}

export function bahtWords(amount) {
  const v = Math.max(0, Number(amount) || 0);
  const baht = Math.floor(v);
  const satang = Math.round((v - baht) * 100);
  if (baht === 0 && satang === 0) return 'ศูนย์บาทถ้วน';
  if (satang === 100) return bahtWords(baht + 1);
  let out = '';
  if (baht > 0) out += thaiNumberWords(baht) + 'บาท';
  if (satang > 0) out += thaiNumberWords(satang) + 'สตางค์';
  else out += 'ถ้วน';
  return out;
}

// Salary withholding (ภาษีหัก ณ ที่จ่ายเงินเดือน): annualize, deduct
// expense 50% capped 100,000, personal allowance 60,000, social security
// 5% capped 875/month (wage ceiling 17,500 from 2026-01-01) (deductible), progressive PIT brackets.
export const TH_TAX_BRACKETS = [
  [150000, 0], [300000, 0.05], [500000, 0.10], [750000, 0.15],
  [1000000, 0.20], [2000000, 0.25], [5000000, 0.30], [Infinity, 0.35],
];
export function thaiAnnualTax(netIncome) {
  let tax = 0, prev = 0;
  const income = Math.max(0, Number(netIncome) || 0);
  for (const [cap, rate] of TH_TAX_BRACKETS) {
    if (income > prev) tax += (Math.min(income, cap) - prev) * rate;
    prev = cap;
    if (income <= cap) break;
  }
  return tax;
}
export function salaryWithholding(monthlySalary, { otherAllowances = 0, ssoRate = 0.05, ssoCap = 875 } = {}) {
  const salary = Math.max(0, Number(monthlySalary) || 0);
  const ssoMonthly = Math.min(salary * ssoRate, ssoCap);
  const annualIncome = salary * 12;
  const expense = Math.min(annualIncome * 0.5, 100000);
  const personal = 60000;
  const ssoAnnual = ssoMonthly * 12;
  const allowances = Math.max(0, Number(otherAllowances) || 0);
  const netIncome = Math.max(0, annualIncome - expense - personal - ssoAnnual - allowances);
  const annualTax = thaiAnnualTax(netIncome);
  const monthlyTax = annualTax / 12;
  return {
    salary, ssoMonthly, annualIncome, expense, personal, ssoAnnual,
    allowances, netIncome, annualTax, monthlyTax,
    netMonthly: salary - ssoMonthly - monthlyTax,
  };
}

// Thai small-merchant invoice + employer social security (2026).
// SSO Section 33: 5% each side, wage base clamped 1,650-17,500 baht
// from 2026-01-01, so each side caps at 875 baht/month.
export function thaiInvoiceTotals({ items = [], discount = 0, vatRegistered = true, vatInclusive = false, whtRate = 0 } = {}) {
  const subtotal = items.reduce((sum, it) => sum + Math.max(0, Number(it.qty) || 0) * Math.max(0, Number(it.price) || 0), 0);
  const disc = Math.min(subtotal, Math.max(0, Number(discount) || 0));
  const afterDiscount = subtotal - disc;
  let base, vat, total;
  if (vatRegistered && vatInclusive) { total = afterDiscount; base = total / 1.07; vat = total - base; }
  else if (vatRegistered) { base = afterDiscount; vat = base * 0.07; total = base + vat; }
  else { base = afterDiscount; vat = 0; total = base; }
  const wht = base * Math.max(0, Number(whtRate) || 0) / 100; // on pre-VAT base
  const r = (n) => Math.round(n * 100) / 100;
  return { subtotal: r(subtotal), discount: r(disc), base: r(base), vat: r(vat), total: r(total), wht: r(wht), netReceived: r(total - wht) };
}
export const SSO_WAGE_FLOOR = 1650, SSO_WAGE_CEILING = 17500, SSO_RATE = 0.05;
export function socialSecurityForWage(monthlyWage) {
  const wage = Math.max(0, Number(monthlyWage) || 0);
  if (!wage) return { wage: 0, base: 0, employee: 0, employer: 0, total: 0, employerCost: 0 };
  const base = Math.min(SSO_WAGE_CEILING, Math.max(SSO_WAGE_FLOOR, wage));
  const each = Math.round(base * SSO_RATE * 100) / 100;
  return { wage, base, employee: each, employer: each, total: each * 2, employerCost: wage + each };
}
export function socialSecurityEmployer(wages = []) {
  const rows = wages.map(socialSecurityForWage);
  const sum = (k) => Math.round(rows.reduce((s, r) => s + r[k], 0) * 100) / 100;
  return { rows, wages: sum('wage'), employee: sum('employee'), employer: sum('employer'), total: sum('total'), employerCost: sum('employerCost'), annualEmployerCost: sum('employerCost') * 12 };
}
