// English amount-in-words for Philippine peso documents (cheques, receipts).
const ONES = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const SCALES = ['','thousand','million','billion','trillion'];

function under1000(n) {
  const parts = [];
  if (n >= 100) { parts.push(ONES[Math.floor(n / 100)] + ' hundred'); n %= 100; }
  if (n >= 20) { parts.push(TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '')); }
  else if (n > 0) parts.push(ONES[n]);
  return parts.join(' ');
}

export function numberToWords(value) {
  let n = Math.floor(Math.abs(Number(value) || 0));
  if (n === 0) return 'zero';
  const groups = [];
  let scale = 0;
  while (n > 0 && scale < SCALES.length) {
    const group = n % 1000;
    if (group) groups.unshift(under1000(group) + (SCALES[scale] ? ' ' + SCALES[scale] : ''));
    n = Math.floor(n / 1000);
    scale += 1;
  }
  return groups.join(' ');
}

export function pesoWords(amount) {
  const value = Math.max(0, Number(amount) || 0);
  const pesos = Math.floor(value);
  const centavos = Math.round((value - pesos) * 100);
  const pesoPart = numberToWords(pesos) + (pesos === 1 ? ' peso' : ' pesos');
  if (!centavos) return capitalize(pesoPart) + ' only';
  return capitalize(pesoPart) + ' and ' + numberToWords(centavos) + (centavos === 1 ? ' centavo' : ' centavos') + ' only';
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

export function formatPeso(amount) {
  return '₱' + (Number(amount) || 0).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
