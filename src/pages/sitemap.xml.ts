import { reviewedPages } from '../data/search-focus.js';

const SITE = 'https://www.kodatools.com';

const staticPages = [
  { url: '/', priority: '1.0', changefreq: 'weekly' },
  { url: '/finance', priority: '0.8', changefreq: 'weekly' },
  { url: '/health', priority: '0.8', changefreq: 'weekly' },
  { url: '/math', priority: '0.8', changefreq: 'weekly' },
  { url: '/date-time', priority: '0.8', changefreq: 'weekly' },
  { url: '/converters', priority: '0.8', changefreq: 'weekly' },
  { url: '/everyday', priority: '0.8', changefreq: 'weekly' },
  { url: '/construction', priority: '0.8', changefreq: 'weekly' },
  { url: '/finance/amazon-promotion-profit-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/quarterly-estimated-tax-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/mileage-deduction-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/gig-driver-tax-calculator', priority: '0.9', changefreq: 'monthly' },
  // Finance
  { url: '/finance/escrow-analysis-checker', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits-by-state', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/mortgage-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/loan-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/compound-interest-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/tip-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/salary-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/auto-loan-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/discount-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/sales-tax-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/hourly-to-salary-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/amortization-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/retirement-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/investment-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/savings-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/credit-card-payoff-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/inflation-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/finance/net-worth-calculator', priority: '0.9', changefreq: 'monthly' },
  // Health
  { url: '/health/bmi-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/calorie-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/bmr-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/tdee-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/body-fat-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/macro-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/ideal-weight-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/water-intake-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/pregnancy-due-date-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/ovulation-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/pace-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/health/sleep-calculator', priority: '0.9', changefreq: 'monthly' },
  // Math
  { url: '/math/percentage-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/math/fraction-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/math/gpa-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/math/grade-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/math/average-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/math/ratio-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/math/scientific-calculator', priority: '0.9', changefreq: 'monthly' },
  // Date & Time
  { url: '/date-time/age-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/date-time/date-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/date-time/days-from-today', priority: '0.9', changefreq: 'monthly' },
  { url: '/date-time/time-calculator', priority: '0.9', changefreq: 'monthly' },
  // Restored legacy tool, retaining its original canonical route.
  { url: '/tools/excel-to-json', priority: '0.9', changefreq: 'monthly' },
  // Converters
  { url: '/converters/unit-converter', priority: '0.9', changefreq: 'monthly' },
  // Everyday
  { url: '/everyday/word-counter', priority: '0.9', changefreq: 'monthly' },
  { url: '/everyday/password-generator', priority: '0.9', changefreq: 'monthly' },
  { url: '/everyday/random-number-generator', priority: '0.9', changefreq: 'monthly' },
  { url: '/everyday/case-converter', priority: '0.9', changefreq: 'monthly' },
  { url: '/everyday/lorem-ipsum-generator', priority: '0.9', changefreq: 'monthly' },
  { url: '/everyday/qr-code-generator', priority: '0.9', changefreq: 'monthly' },
  // Construction
  { url: '/construction/material-planner', priority: '0.9', changefreq: 'monthly' },
  { url: '/construction/square-footage-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/construction/concrete-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/construction/paint-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/construction/tile-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/guides', priority: '0.8', changefreq: 'weekly' },
  // Guides (long-tail informational content)
  { url: '/guides/why-did-my-escrow-payment-go-up', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/how-much-house-can-i-afford', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/how-much-unemployment-will-i-get', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/how-does-compound-interest-work', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/how-long-to-pay-off-credit-card', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/how-much-should-i-save-for-retirement', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/how-much-car-can-i-afford', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/what-is-inflation', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/how-much-will-my-savings-grow', priority: '0.8', changefreq: 'monthly' },
  // Thai pilot (small-merchant tools, native Thai content)
  { url: '/th', priority: '0.8', changefreq: 'weekly' },
  { url: '/th/promptpay-qr', priority: '0.8', changefreq: 'monthly' },
  { url: '/th/vat-withholding-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/th/buddhist-year-converter', priority: '0.7', changefreq: 'monthly' },
  { url: '/th/land-unit-converter', priority: '0.7', changefreq: 'monthly' },
  // Philippines document cluster (2026-12-14)
  { url: '/ph', priority: '0.8', changefreq: 'weekly' },
  { url: '/ph/invoice-generator', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/official-receipt-template', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/quotation-template', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/payslip-generator', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/amount-in-words-pesos', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/holidays-2026', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/sss-contribution-table', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/minimum-wage', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/salary-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/ph/13th-month-pay-calculator', priority: '0.9', changefreq: 'monthly' },
  { url: '/ph/income-tax-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/zip-code', priority: '0.8', changefreq: 'monthly' },
  { url: '/uk', priority: '0.7', changefreq: 'weekly' },
  { url: '/uk/amount-in-words', priority: '0.8', changefreq: 'monthly' },
  { url: '/uk/statutory-maternity-pay-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/es', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/convertir-numero-a-letra', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/factura', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/recibo', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/carta-de-renuncia-peru', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/carta-de-renuncia-mexico', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/carta-de-renuncia-colombia', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/validar-curp', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/validar-clabe', priority: '0.8', changefreq: 'monthly' },
  { url: '/ar', priority: '0.8', changefreq: 'monthly' },
  { url: '/ar/tafqit', priority: '0.8', changefreq: 'monthly' },
  { url: '/ar/hasibat-al-zakat', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/california', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/texas', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/new-york', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/florida', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/pennsylvania', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/illinois', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/ohio', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/georgia', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/north-carolina', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/michigan', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/escrow-shortage-lump-sum-vs-spread', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/escrow-shortage-vs-deficiency', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/how-many-bags-of-concrete-per-fence-post', priority: '0.8', changefreq: 'monthly' },
  { url: '/guides/how-much-paint-for-12x12-room', priority: '0.8', changefreq: 'monthly' },
  // Phase 6 round 2 (2026-12-14)
  { url: '/ph/contributions-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/final-pay-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/uk/take-home-pay-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/th/baht-amount-in-words', priority: '0.8', changefreq: 'monthly' },
  { url: '/th/salary-withholding-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/calculadora-finiquito', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/calculadora-aguinaldo', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/1099-tax-deadlines-2026', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/carta-de-renuncia-argentina', priority: '0.8', changefreq: 'monthly' },
  { url: '/es/carta-de-renuncia-chile', priority: '0.8', changefreq: 'monthly' },
  { url: '/ar/gosi-salary-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/ar/invoice-amount-in-words', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/arizona', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/washington', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/massachusetts', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/virginia', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/new-jersey', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/colorado', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/tennessee', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/indiana', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/missouri', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/unemployment-benefits/wisconsin', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/freelancer-contributions-tax-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/ph/payment-reminder-generator', priority: '0.8', changefreq: 'monthly' },
  { url: '/finance/gig-tax-set-aside-calculator', priority: '0.8', changefreq: 'monthly' },
  { url: '/uk/maternity-allowance-calculator', priority: '0.8', changefreq: 'monthly' },
  // Compliance
  { url: '/about', priority: '0.4', changefreq: 'yearly' },
  { url: '/contact', priority: '0.4', changefreq: 'yearly' },
  { url: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { url: '/terms', priority: '0.3', changefreq: 'yearly' }
];

export function GET() {
  // Phase 1 focus (2026-12-14): the 205 numeric /convert/ pages stay live and
  // reachable from the converters directory, but leave the main sitemap so
  // crawl and quality signals concentrate on core tools and guides. They are
  // GSC 2026-12-14: zero impressions across all 205, now noindexed (pages stay live).
  const allPages = staticPages;

  const urls = allPages
    .map(
      (p) => `  <url>
    <loc>${SITE}${p.url}</loc>${reviewedPages[p.url] ? `\n    <lastmod>${reviewedPages[p.url]}</lastmod>` : ''}
    <priority>${p.priority}</priority>
    <changefreq>${p.changefreq}</changefreq>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
}
