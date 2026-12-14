// Philippine document calculations. Pure functions, unit-tested.
// VAT rate: 12% standard rate (BIR). Contribution amounts (SSS/PhilHealth/
// Pag-IBIG) are user-entered from official tables, never hard-coded here.
export const VAT_RATE = 0.12;

export function computeTotals(items, { discount = 0, vatMode = 'none' } = {}) {
  const rows = (items || []).map((it) => {
    const qty = Math.max(0, Number(it.qty) || 0);
    const price = Math.max(0, Number(it.price) || 0);
    return { desc: String(it.desc || ''), qty, price, amount: qty * price };
  }).filter((r) => r.desc.trim() || r.amount > 0);
  const subtotal = rows.reduce((a, r) => a + r.amount, 0);
  const safeDiscount = Math.min(Math.max(0, Number(discount) || 0), subtotal);
  let vat = 0, net = subtotal - safeDiscount, total = net;
  if (vatMode === 'exclusive') { vat = net * VAT_RATE; total = net + vat; }
  if (vatMode === 'inclusive') { vat = total * VAT_RATE / (1 + VAT_RATE); net = total - vat; }
  return { rows, subtotal, discount: safeDiscount, vat, net, total, vatMode };
}

export function computePayslip(earnings, deductions) {
  const clean = (list) => (list || []).map(([label, v]) => [label, Math.max(0, Number(v) || 0)]);
  const e = clean(earnings), d = clean(deductions);
  const gross = e.reduce((a, [, v]) => a + v, 0);
  const totalDeduct = d.reduce((a, [, v]) => a + v, 0);
  return { earnings: e, deductions: d, gross, totalDeduct, net: gross - totalDeduct };
}
