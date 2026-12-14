// Shared site index (Phase 5): guides hub + on-site search read the same
// list so every indexable page is discoverable within two clicks and
// searchable by task words in every market language we publish.
export const guides = [
  { href: '/guides/why-did-my-escrow-payment-go-up', topic: 'U.S. Homeowners', title: 'Why Did My Escrow Payment Go Up?', desc: 'Taxes, insurance or a temporary shortage installment — find which part of the increase stays and which part ends.' },
  { href: '/guides/escrow-shortage-lump-sum-vs-spread', topic: 'U.S. Homeowners', title: 'Escrow Shortage: Pay Lump Sum or Spread Over 12 Months?', desc: 'Compare the monthly payment impact of paying a shortage upfront versus spreading it, and when each choice wins.' },
  { href: '/guides/escrow-shortage-vs-deficiency', topic: 'U.S. Homeowners', title: "Escrow Shortage vs. Deficiency: What's the Difference?", desc: 'Below target is not below zero. How Regulation X treats each, repayment timelines, and what to check.' },
  { href: '/guides/how-much-unemployment-will-i-get', topic: 'U.S. Job Loss', title: 'How Much Unemployment Will I Get?', desc: 'How state weekly benefit amounts and durations are set, and where to find your official numbers.' },
  { href: '/guides/how-many-bags-of-concrete-per-fence-post', topic: 'DIY & Renovation', title: 'How Many Bags of Concrete per Fence Post?', desc: 'Chart for 4x4 and 6x6 posts, hole sizes and waste — about 2 bags of 80 lb mix for a typical post.' },
  { href: '/guides/how-much-paint-for-12x12-room', topic: 'DIY & Renovation', title: 'How Much Paint for a 12x12 Room?', desc: 'About 2 gallons for two coats on the walls. The math for ceilings, taller walls and coverage rates.' },
  { href: '/guides/how-much-house-can-i-afford', topic: 'Money Basics', title: 'How Much House Can I Afford?', desc: 'Work backwards from a monthly payment you can carry to a price range, including taxes and insurance.' },
  { href: '/guides/how-much-car-can-i-afford', topic: 'Money Basics', title: 'How Much Car Can I Afford?', desc: 'Total cost of ownership, loan terms and the payment share that keeps a car from crowding out savings.' },
  { href: '/guides/how-does-compound-interest-work', topic: 'Money Basics', title: 'How Does Compound Interest Work?', desc: 'Why growth accelerates, what compounding frequency changes, and worked examples with real numbers.' },
  { href: '/guides/how-much-will-my-savings-grow', topic: 'Money Basics', title: 'How Much Will My Savings Grow?', desc: 'Project deposits plus interest over time and see which lever — amount, rate or years — matters most.' },
  { href: '/guides/how-long-to-pay-off-credit-card', topic: 'Money Basics', title: 'How Long Will It Take to Pay Off My Credit Card?', desc: 'Minimum payments versus a fixed amount: months to debt-free and total interest either way.' },
  { href: '/guides/how-much-should-i-save-for-retirement', topic: 'Money Basics', title: 'How Much Should I Save for Retirement?', desc: 'Age-based savings multiples and contribution rates, translated into a monthly number.' },
  { href: '/guides/what-is-inflation', topic: 'Money Basics', title: 'What Is Inflation and How Does It Affect My Money?', desc: 'What rising prices do to savings, wages and loans — and how to keep purchasing power.' },
];

// Search entries beyond tools.json: market hubs, flagship pages and
// localized tools, with task-word keywords in the local language.
export const extraSearchEntries = [
  { href: '/finance/escrow-analysis-checker', name: 'Escrow Analysis Calculator', category: 'U.S. Money', desc: 'Check a mortgage escrow payment increase: taxes, insurance, shortage installment.', keywords: 'escrow shortage mortgage payment increase impound' },
  { href: '/finance/unemployment-benefits-by-state', name: 'Unemployment Benefits by State', category: 'U.S. Money', desc: 'Official unemployment filing info and verified weekly limits for every state.', keywords: 'unemployment benefits claim jobless weekly benefit amount state' },
  { href: '/ph', name: 'Philippines Tools', category: 'Philippines', desc: 'Invoice, receipt, quotation, payslip, salary, SSS and holidays for the Philippines.', keywords: 'philippines invoice receipt payslip sss salary 13th month' },
  { href: '/ph/salary-calculator', name: 'Philippines Salary Calculator', category: 'Philippines', desc: 'Take-home pay after SSS, PhilHealth, Pag-IBIG and withholding tax.', keywords: 'salary take home net pay philippines sweldo' },
  { href: '/ph/13th-month-pay-calculator', name: '13th Month Pay Calculator', category: 'Philippines', desc: 'Compute 13th month pay from basic salary earned during the year.', keywords: '13th month pay bonus philippines' },
  { href: '/ph/income-tax-calculator', name: 'Philippines Income Tax Calculator', category: 'Philippines', desc: 'Annual income tax under the TRAIN law graduated rates.', keywords: 'income tax bir train philippines' },
  { href: '/ph/zip-code', name: 'Philippines ZIP Codes', category: 'Philippines', desc: 'Find ZIP codes for Philippine cities and municipalities.', keywords: 'zip code postal code philippines' },
  { href: '/th', name: 'เครื่องมือภาษาไทย', category: 'ประเทศไทย', desc: 'สร้าง QR พร้อมเพย์ คำนวณ VAT หัก ณ ที่จ่าย แปลงปี พ.ศ. และหน่วยที่ดิน', keywords: 'promptpay qr vat withholding thai พร้อมเพย์ ภาษี' },
  { href: '/th/promptpay-qr', name: 'สร้าง QR พร้อมเพย์', category: 'ประเทศไทย', desc: 'สร้าง PromptPay QR รับเงินจากเบอร์มือถือหรือเลขบัตรประชาชน', keywords: 'promptpay qr พร้อมเพย์ คิวอาร์' },
  { href: '/th/vat-withholding-calculator', name: 'คำนวณ VAT และภาษีหัก ณ ที่จ่าย', category: 'ประเทศไทย', desc: 'คำนวณ VAT 7% และภาษีหัก ณ ที่จ่ายก่อนหรือหลัง VAT', keywords: 'vat withholding tax ภาษีมูลค่าเพิ่ม หัก ณ ที่จ่าย' },
  { href: '/es', name: 'Herramientas en español', category: 'Español', desc: 'Facturas, recibos, cartas de renuncia, números a letra, CURP y CLABE.', keywords: 'factura recibo carta renuncia numero letra curp clabe' },
  { href: '/es/convertir-numero-a-letra', name: 'Convertir número a letra', category: 'Español', desc: 'Escribe cualquier cantidad en letras para cheques y documentos.', keywords: 'numero a letra cantidad en letra convertir' },
  { href: '/es/factura', name: 'Generador de facturas', category: 'Español', desc: 'Crea una factura lista para imprimir o guardar en PDF.', keywords: 'factura generador invoice' },
  { href: '/es/recibo', name: 'Generador de recibos', category: 'Español', desc: 'Crea un recibo de pago con la cantidad en letra.', keywords: 'recibo de pago generador' },
  { href: '/es/carta-de-renuncia-peru', name: 'Carta de renuncia Perú', category: 'Español', desc: 'Modelo de carta de renuncia laboral para Perú, listo para imprimir.', keywords: 'carta renuncia peru trabajo' },
  { href: '/es/carta-de-renuncia-mexico', name: 'Carta de renuncia México', category: 'Español', desc: 'Modelo de carta de renuncia laboral para México.', keywords: 'carta renuncia mexico trabajo' },
  { href: '/es/carta-de-renuncia-colombia', name: 'Carta de renuncia Colombia', category: 'Español', desc: 'Modelo de carta de renuncia laboral para Colombia.', keywords: 'carta renuncia colombia trabajo' },
  { href: '/es/validar-curp', name: 'Validar CURP', category: 'Español', desc: 'Verifica el formato y dígito verificador de una CURP, sin salir de tu navegador.', keywords: 'curp validar mexico' },
  { href: '/es/validar-clabe', name: 'Validar CLABE', category: 'Español', desc: 'Verifica los 18 dígitos y el dígito de control de una CLABE.', keywords: 'clabe validar banco mexico' },
  { href: '/ar', name: 'أدوات بالعربية', category: 'العربية', desc: 'تفقيط المبلغ بالحروف وحاسبة الزكاة.', keywords: 'tafqit zakat تفقيط زكاة' },
  { href: '/ar/tafqit', name: 'تفقيط المبلغ', category: 'العربية', desc: 'حوّل أي مبلغ إلى كلمات عربية للشيكات والسندات.', keywords: 'tafqit amount words arabic تفقيط شيك' },
  { href: '/ar/hasibat-al-zakat', name: 'حاسبة الزكاة', category: 'العربية', desc: 'احسب زكاة المال والذهب مع النصاب بنسبة 2.5٪.', keywords: 'zakat calculator حاسبة الزكاة نصاب' },
  { href: '/uk', name: 'UK Tools', category: 'United Kingdom', desc: 'Amount in words for cheques and Statutory Maternity Pay.', keywords: 'uk amount words maternity pay cheque' },
  { href: '/uk/amount-in-words', name: 'UK Amount in Words', category: 'United Kingdom', desc: 'Write pounds and pence in words for cheques and documents.', keywords: 'amount in words pounds pence cheque uk' },
  { href: '/uk/statutory-maternity-pay-calculator', name: 'Statutory Maternity Pay Calculator', category: 'United Kingdom', desc: 'Estimate SMP for 2026/27 from official rates.', keywords: 'statutory maternity pay smp uk' },
  { href: '/guides', name: 'Guides', category: 'Guides', desc: 'Plain-English guides to escrow, unemployment, renovation quantities and money basics.', keywords: 'guides how much why' },
];
