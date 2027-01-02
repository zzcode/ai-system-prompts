// Dynamic per-market navigation (Phase 13): the header is not one fixed
// menu. Each market shows only its own hub + tool clusters, labelled in
// that market's language; cross-market switching belongs to the
// top-right globe switcher. Topic row likewise lists that market's
// actual tools, not a global English topic list.
export const MARKET_NAV = {
  us: {
    hub: '/finance',
    primary: [
      { href: '/finance/escrow-analysis-checker', label: 'Escrow' },
      { href: '/finance/unemployment-benefits-by-state', label: 'Unemployment' },
      { href: '/finance/quarterly-estimated-tax-calculator', label: '1099 Tax' },
      { href: '/construction', label: 'Construction' },
    ],
    topics: [
      { href: '/finance', label: 'Finance' },
      { href: '/construction', label: 'Construction' },
      { href: '/health', label: 'Health' },
      { href: '/math', label: 'Math' },
      { href: '/date-time', label: 'Date & Time' },
      { href: '/converters', label: 'Converters' },
      { href: '/everyday', label: 'Everyday' },
      { href: '/guides', label: 'Guides' },
      { href: '/tools/gemini-api-cost-calculator', label: 'Gemini API Cost' },
      { href: '/finance/no-tax-on-overtime-calculator', label: 'Overtime Tax' },
    ],
  },
  ph: {
    hub: '/ph',
    primary: [
      { href: '/ph/salary-calculator', label: 'Salary' },
      { href: '/ph/invoice-generator', label: 'Invoice' },
      { href: '/ph/sss-contribution-table', label: 'SSS' },
      { href: '/ph/13th-month-pay-calculator', label: '13th Month' },
    ],
    topics: [
      { href: '/ph/payslip-generator', label: 'Payslip' },
      { href: '/ph/final-pay-calculator', label: 'Final Pay' },
      { href: '/ph/holidays-2026', label: 'Holidays 2026' },
      { href: '/ph/minimum-wage', label: 'Minimum Wage' },
      { href: '/ph/salary-grade-2027', label: 'Salary Grade 2027' },
      { href: '/ph/amount-in-words-pesos', label: 'Amount in Words' },
      { href: '/ph/zip-code', label: 'ZIP Code' },
    ],
  },
  th: {
    hub: '/th',
    primary: [
      { href: '/th/promptpay-qr', label: 'QR พร้อมเพย์' },
      { href: '/th/invoice-generator', label: 'ใบแจ้งหนี้' },
      { href: '/th/vat-withholding-calculator', label: 'VAT / หัก ณ ที่จ่าย' },
      { href: '/th/social-security-calculator', label: 'ประกันสังคม' },
    ],
    topics: [
      { href: '/th/baht-amount-in-words', label: 'จำนวนเงินเป็นตัวอักษร' },
      { href: '/th/land-unit-converter', label: 'แปลงหน่วยที่ดิน' },
      { href: '/th/buddhist-year-converter', label: 'แปลงปี พ.ศ.' },
      { href: '/th/salary-withholding-calculator', label: 'ภาษีเงินเดือน' },
      { href: '/th/employee-welfare-fund-calculator', label: 'กองทุนสงเคราะห์ลูกจ้าง' },
    ],
  },
  es: {
    hub: '/es',
    primary: [
      { href: '/es/factura', label: 'Factura' },
      { href: '/es/convertir-numero-a-letra', label: 'Número a letra' },
      { href: '/es/calculadora-finiquito', label: 'Finiquito' },
      { href: '/es/carta-de-renuncia-peru', label: 'Cartas de renuncia' },
    ],
    topics: [
      { href: '/es/calculadora-itp-vivienda', label: 'ITP vivienda' },
      { href: '/es/calculadora-itp-coche-segunda-mano', label: 'ITP coche usado' },
      { href: '/es/calculadora-cuota-autonomos-2027', label: 'Cuota autónomos 2027' },
      { href: '/es/calculadora-aguinaldo', label: 'Aguinaldo' },
      { href: '/es/calculadora-liquidacion-colombia', label: 'Liquidación Colombia' },
      { href: '/es/recibo', label: 'Recibo' },
      { href: '/es/validar-curp', label: 'Validar CURP' },
      { href: '/es/validar-clabe', label: 'Validar CLABE' },
    ],
  },
  ar: {
    hub: '/ar',
    primary: [
      { href: '/ar/tafqit', label: 'تفقيط المبلغ' },
      { href: '/ar/hasibat-al-zakat', label: 'حاسبة الزكاة' },
      { href: '/ar/gosi-salary-calculator', label: 'التأمينات GOSI' },
      { href: '/ar/invoice-amount-in-words', label: 'مبلغ الفاتورة' },
    ],
    topics: [
      { href: '/ar/tafqit', label: 'تفقيط الشيكات' },
      { href: '/ar/hasibat-al-zakat', label: 'زكاة المال' },
      { href: '/ar/real-estate-transaction-tax-calculator', label: 'ضريبة التصرفات العقارية' },
      { href: '/ar/gosi-salary-calculator', label: 'خصم التأمينات' },
    ],
  },
  uk: {
    hub: '/uk',
    primary: [
      { href: '/uk/take-home-pay-calculator', label: 'Take-home Pay' },
      { href: '/uk/statutory-maternity-pay-calculator', label: 'Maternity Pay' },
      { href: '/uk/amount-in-words', label: 'Amount in Words' },
      { href: '/uk/student-loan-repayment-calculator', label: 'Student Loan' },
    ],
    topics: [
      { href: '/uk/stamp-duty-calculator', label: 'Stamp Duty' },
      { href: '/uk/inheritance-tax-calculator', label: 'Inheritance Tax' },
      { href: '/uk/self-assessment-penalty-calculator', label: 'SA Penalties' },
      { href: '/uk/dividend-tax-calculator', label: 'Dividend Tax' },
      { href: '/uk/making-tax-digital-checker', label: 'MTD Checker' },
      { href: '/uk/capital-gains-tax-calculator', label: 'Capital Gains Tax' },
      { href: '/uk/child-benefit-tax-charge-calculator', label: 'Child Benefit Tax' },
      { href: '/uk/maternity-allowance-calculator', label: 'Maternity Allowance' },
    ],
  },
  ng: {
    hub: '/ng',
    primary: [
      { href: '/ng/paye-salary-calculator', label: 'PAYE Salary' },
      { href: '/ng/jamb-aggregate-calculator', label: 'JAMB Aggregate' },
      { href: '/ng/ui-aggregate-calculator', label: 'UI Aggregate' },
      { href: '/ng/post-utme-score-needed', label: 'Post-UTME Score' },
    ],
    topics: [
      { href: '/ng/olevel-points-calculator', label: 'O-Level Points' },
    ],
  },
  ke: {
    hub: '/ke',
    primary: [
      { href: '/ke/net-pay-calculator', label: 'Net Pay' },
      { href: '/ke/employer-cost-calculator', label: 'Employer Cost' },
      { href: '/ke/kuccps-cluster-calculator', label: 'KUCCPS Cluster' },
      { href: '/ke/kcse-points-calculator', label: 'KCSE Points' },
    ],
    topics: [
      { href: '/ke/net-pay-calculator', label: 'PAYE & NSSF' },
      { href: '/ke/kuccps-cluster-calculator', label: 'University Admission' },
    ],
  },
  vi: {
    hub: '/vi',
    primary: [
      { href: '/vi/tinh-thue-ho-kinh-doanh', label: 'Thuế hộ kinh doanh' },
      { href: '/vi/tinh-luong-gross-net', label: 'Lương Gross → Net' },
      { href: '/vi/tinh-thue-luong-thang-13-thuong-tet', label: 'Thuế lương tháng 13' },
      { href: '/vi/tinh-phi-san-shopee-tiktok-shop', label: 'Phí sàn Shopee' },
    ],
    topics: [
      { href: '/vi/lich-nghi-le-2027', label: 'Lịch nghỉ lễ 2027' },
      { href: '/vi/tinh-thue-ho-kinh-doanh', label: 'Hộ kinh doanh 2026–2027' },
      { href: '/vi/tinh-luong-gross-net', label: 'Thuế TNCN & bảo hiểm' },
    ],
  },
  id: {
    hub: '/id',
    primary: [
      { href: '/id/kalkulator-gaji-bersih', label: 'Gaji Bersih' },
      { href: '/id/kalkulator-pph21-ter', label: 'PPh 21 TER' },
      { href: '/id/surat-lamaran-kerja', label: 'Surat Lamaran' },
      { href: '/id/terbilang-rupiah', label: 'Terbilang Rupiah' },
    ],
    topics: [
      { href: '/id/kalkulator-gaji-bersih', label: 'BPJS & PPh 21' },
      { href: '/id/surat-lamaran-kerja', label: 'Surat Kerja' },
      { href: '/id/ump-2027', label: 'UMP 2027' },
      { href: '/id/kalkulator-pph-final-umkm', label: 'PPh Final UMKM' },
    ],
  },
};

export function marketNavFor(market) {
  return MARKET_NAV[market] ?? MARKET_NAV.us;
}
