
// Arabic tafqit (amount in words, SAR) + zakat. Reviewed 2026-12-14;
// native-speaker proofread pending — pages carry a review disclaimer.
// Riyal is masculine, halala feminine; number gender follows Arabic rules.
const M1=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة'];
const F1=['','واحدة','اثنتان','ثلاث','أربع','خمس','ست','سبع','ثماني','تسع'];
const TENS=['','','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
const HUND=['','مائة','مائتان','ثلاثمائة','أربعمائة','خمسمائة','ستمائة','سبعمائة','ثمانمائة','تسعمائة'];
// words for 1..999 counting a masculine noun (riyal/alf/million), no noun attached
function groupM(n){
  if(n===0) return '';
  if(n===200) return 'مائتا'; // dual construct state before noun
  const parts=[]; const h=Math.floor(n/100), r=n%100;
  if(h) parts.push(HUND[h]);
  if(r){
    if(r<10) parts.push(M1[r]);
    else if(r===10) parts.push('عشرة');
    else if(r===11) parts.push('أحد عشر');
    else if(r===12) parts.push('اثنا عشر');
    else if(r<20) parts.push(M1[r-10]+' عشر');
    else { const u=r%10,t=Math.floor(r/10); parts.push(u?M1[u]+' و'+TENS[t]:TENS[t]); }
  }
  return parts.join(' و');
}
// attach masculine noun ريال سعودي with correct case form
function withRiyal(n){
  if(n===1) return 'ريال سعودي واحد';
  if(n===2) return 'ريالان سعوديان';
  const last=n%100;
  if(n<1000){
    if(last>=3&&last<=10) return groupM(n)+' ريالات سعودية';
    if(last===0&&n>=100) return groupM(n)+' ريال سعودي';
    return groupM(n)+' ريالاً سعودياً';
  }
  return null; // handled by caller for >=1000
}
function withHalala(n){
  if(n===1) return 'هللة واحدة';
  if(n===2) return 'هللتان';
  if(n>=3&&n<=10) return F1[n]+' هللات';
  if(n===11) return 'إحدى عشرة هللةً';
  if(n===12) return 'اثنتا عشرة هللةً';
  if(n<20) return F1[n-10]+' عشرة هللةً';
  const u=n%10,t=Math.floor(n/10);
  const ones=u===1?'إحدى':u===2?'اثنتان':F1[u];
  return (u?ones+' و'+TENS[t]:TENS[t])+' هللةً';
}
function scaleWords(n){
  // returns words for n>=1000 ending with riyal form determined by last group
  const millions=Math.floor(n/1e6), thousands=Math.floor(n%1e6/1000), rest=n%1000;
  const parts=[];
  if(millions){
    if(millions===1) parts.push('مليون');
    else if(millions===2) parts.push(rest||thousands?'مليونان':'مليونا');
    else if(millions<=10) parts.push(groupM(millions)+' ملايين');
    else parts.push(groupM(millions)+' مليون');
  }
  if(thousands){
    if(thousands===1) parts.push('ألف');
    else if(thousands===2) parts.push(rest?'ألفان':'ألفا');
    else if(thousands<=10) parts.push(groupM(thousands)+' آلاف');
    else if(thousands<100) parts.push(groupM(thousands)+(rest?' ألفاً':' ألف'));
    else parts.push(groupM(thousands)+' ألف');
  }
  if(rest){
    // noun form by rest
    if(rest===1) parts.push('ريال سعودي واحد');
    else if(rest===2) parts.push('ريالان سعوديان');
    else {
      const last=rest%100;
      if(last>=3&&last<=10) parts.push(groupM(rest)+' ريالات سعودية');
      else if(last===0) parts.push(groupM(rest)+' ريال سعودي');
      else parts.push(groupM(rest)+' ريالاً سعودياً');
    }
    return parts.join(' و');
  }
  // ends with scale word: attach riyal in genitive singular
  return parts.join(' و')+' ريال سعودي';
}
export function tafqit(amount){
  const v=Math.max(0,Number(amount)||0);
  const whole=Math.floor(v), cents=Math.round((v-whole)*100);
  let main='';
  if(whole>0) main=whole<1000?withRiyal(whole):scaleWords(whole);
  if(cents) main=main?main+' و'+withHalala(cents):withHalala(cents);
  if(!main) main='صفر ريال سعودي';
  return main;
}
export function tafqitCheque(amount){ return 'فقط '+tafqit(amount)+' لا غير'; }

export function zakat({cash=0,goldGrams=0,goldKarat=24,goldPrice=0,silverGrams=0,silverPrice=0,trade=0,receivables=0,debts=0,basis='lower'}={}){
  const pureGold=Math.max(0,goldGrams)*(Math.max(0,goldKarat)/24);
  const goldValue=pureGold*Math.max(0,goldPrice);
  const silverValue=Math.max(0,silverGrams)*Math.max(0,silverPrice);
  const total=Math.max(0,cash)+goldValue+silverValue+Math.max(0,trade)+Math.max(0,receivables)-Math.max(0,debts);
  const goldNisab=85*Math.max(0,goldPrice), silverNisab=595*Math.max(0,silverPrice);
  const nisab=basis==='gold'?goldNisab:basis==='silver'?silverNisab:Math.min(goldNisab||Infinity,silverNisab||Infinity);
  const reached=Number.isFinite(nisab)&&total>=nisab&&total>0;
  return {pureGold,goldValue,silverValue,total:Math.max(0,total),goldNisab,silverNisab,nisab:Number.isFinite(nisab)?nisab:0,reached,amount:reached?Math.max(0,total)*0.025:0};
}

// Saudi GOSI contributions, reviewed 2026-12-14 (GOSI awareness portal).
// Old system (contribution record before 2024-07-03): employee 9.75%,
// employer 11.75%. New-law entrants from 2026-07-01: pension 10% each
// + SANED 0.75% each; employer adds 2% occupational hazards.
// Non-Saudi: employer 2% hazards only. Wage cap SAR 45,000.
export const GOSI_RATES = {
  old: { employee: 0.0975, employer: 0.1175 },
  new: { employee: 0.1075, employer: 0.1275 },
  nonSaudi: { employee: 0, employer: 0.02 },
};
export function gosi({ basic = 0, housing = 0, system = 'old' } = {}) {
  const wage = Math.max(0, Number(basic) || 0) + Math.max(0, Number(housing) || 0);
  const contributory = Math.min(wage, 45000);
  const rates = GOSI_RATES[system] || GOSI_RATES.old;
  const employee = contributory * rates.employee;
  const employer = contributory * rates.employer;
  return { wage, contributory, employeeRate: rates.employee, employerRate: rates.employer, employee, employer, net: wage - employee, employerCost: wage + employer };
}

// VAT 15% (ZATCA): add or extract.
export function vatSaudi(amount, mode = 'exclusive') {
  const v = Math.max(0, Number(amount) || 0);
  if (mode === 'inclusive') {
    const vat = v * 15 / 115;
    return { net: v - vat, vat, gross: v };
  }
  const vat = v * 0.15;
  return { net: v, vat, gross: v + vat };
}

// Saudi RETT 5% (ZATCA), checked 2026-12-19. State bears tax on first
// SAR 1,000,000 for a Saudi citizen's first home.
export function rettSaudi({ value = 0, firstHomeCitizen = false, exempt = false } = {}) {
  const v = Math.max(0, Number(value) || 0);
  if (exempt) return { value: v, tax: 0, stateBears: 0, taxable: 0 };
  const covered = firstHomeCitizen ? Math.min(v, 1000000) : 0;
  const taxable = v - covered;
  return { value: v, taxable, tax: taxable * 0.05, stateBears: covered * 0.05, totalWithTax: v + taxable * 0.05 };
}

// Saudi white land fees (رسوم الأراضي البيضاء), checked 2026-12-25 against
// MOMAH announcements via Umm Al-Qura reporting: implementing regulations
// (22 Aug 2025) Art. 6 set five priority bands — 10% / 7.5% / 5% / 2.5% of
// assessed land value per year, band 5 outside priority areas pays nothing
// but still counts toward the owner's total. Applies to undeveloped land in
// announced zones when the owner's combined white land in the city is
// >= 5,000 m². Riyadh zones expanded 22 Nov 2026 (>21M m² added), invoices
// for the added zones from 1 Jan 2027; already-issued Riyadh invoices due
// 31 Dec 2026. Since 27 Nov 2026 the fee must be paid before notarising a
// transfer of fee-subject undeveloped land (ministerial exceptions aside).
// Band and assessed value are set by the programme — check idlelands portal.
export const WHITE_LAND_BANDS = { 1: 0.10, 2: 0.075, 3: 0.05, 4: 0.025, 5: 0 };
export function whiteLandFee({ landValue = 0, band = 1, totalAreaSqm = 0 } = {}) {
  const v = Math.max(0, Number(landValue) || 0);
  const rate = WHITE_LAND_BANDS[band] ?? 0;
  const meetsThreshold = (Number(totalAreaSqm) || 0) >= 5000;
  return { rate, meetsThreshold, annualFee: meetsThreshold ? v * rate : 0 };
}
