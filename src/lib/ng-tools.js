// Nigeria tools (Phase 8 round 4b): JAMB aggregate + PAYE under the
// Nigeria Tax Act 2025. Pure functions, unit-tested with the spec vectors.
// There is NO national JAMB aggregate formula: each institution sets its
// own weights. These helpers only do the arithmetic for a stated formula.

function num(value, name) {
  const n = Number(value);
  if (!Number.isFinite(n)) throw new Error(`${name} must be a number.`);
  return n;
}
const round2 = (n) => Math.round(n * 100) / 100;

/**
 * Aggregate = UTME/400*wUtme + Post/postMax*wPost + olevelPoints.
 * Default 50/50: UTME 280 + Post 68/100 -> 35 + 34 = 69.00.
 */
export function jambAggregate({ utme, post, postMax = 100, wUtme = 50, wPost = 50, olevelPoints = 0 } = {}) {
  utme = num(utme, 'UTME score'); post = num(post, 'Post-UTME score');
  postMax = num(postMax, 'Post-UTME maximum');
  wUtme = num(wUtme, 'UTME weight'); wPost = num(wPost, 'Post-UTME weight');
  olevelPoints = num(olevelPoints, "O'Level points");
  if (utme < 0 || utme > 400) throw new Error('UTME score must be between 0 and 400.');
  if (postMax <= 0) throw new Error('Post-UTME maximum must be above 0.');
  if (post < 0 || post > postMax) throw new Error('Post-UTME score cannot exceed its maximum.');
  if (wUtme < 0 || wPost < 0 || olevelPoints < 0) throw new Error('Weights and points cannot be negative.');
  const utmePart = (utme / 400) * wUtme;
  const postPart = (post / postMax) * wPost;
  return {
    utmePart: round2(utmePart),
    postPart: round2(postPart),
    olevelPoints: round2(olevelPoints),
    aggregate: round2(utmePart + postPart + olevelPoints),
    maxAggregate: round2(wUtme + wPost + olevelPoints),
  };
}

/**
 * Reverse: Post-UTME score needed to reach a target aggregate.
 * 50/50, UTME 280, target 70 -> need 70/100.
 */
export function postUtmeNeeded({ utme, target, postMax = 100, wUtme = 50, wPost = 50, olevelPoints = 0 } = {}) {
  utme = num(utme, 'UTME score'); target = num(target, 'Target aggregate');
  postMax = num(postMax, 'Post-UTME maximum');
  wUtme = num(wUtme, 'UTME weight'); wPost = num(wPost, 'Post-UTME weight');
  olevelPoints = num(olevelPoints, "O'Level points");
  if (utme < 0 || utme > 400) throw new Error('UTME score must be between 0 and 400.');
  if (postMax <= 0 || wPost <= 0) throw new Error('Post-UTME maximum and weight must be above 0.');
  if (target < 0) throw new Error('Target aggregate cannot be negative.');
  const banked = (utme / 400) * wUtme + olevelPoints;
  const needed = ((target - banked) / wPost) * postMax;
  return {
    banked: round2(banked),
    needed: round2(Math.max(needed, 0)),
    postMax,
    reachable: needed <= postMax,
    alreadyReached: needed <= 0,
    maxAggregate: round2(banked + wPost),
  };
}

// Reported O'Level grade scales. Institutions publish their own table and
// they differ, so the scale is always user-selected, never assumed.
export const OLEVEL_SCALES = {
  // Five subjects, max 20 (A1=4.0 ... C6=2.0); below credit scores 0 here.
  scale20: { label: '20-point scale (A1 = 4.0)', max: 20, points: { A1: 4, B2: 3.6, B3: 3.2, C4: 2.8, C5: 2.4, C6: 2, D7: 0, E8: 0, F9: 0 } },
  // Five subjects, max 40 (A1=8 ... F9=0); rescale to your school's weight.
  scale40: { label: '40-point scale (A1 = 8)', max: 40, points: { A1: 8, B2: 7, B3: 6, C4: 5, C5: 4, C6: 3, D7: 2, E8: 1, F9: 0 } },
};

export function olevelPoints(grades, scaleKey = 'scale20') {
  const scale = OLEVEL_SCALES[scaleKey];
  if (!scale) throw new Error('Choose an O\'Level scale.');
  if (!Array.isArray(grades) || grades.length !== 5) throw new Error('Enter exactly five subject grades.');
  const perSubject = grades.map((g) => {
    const key = String(g).toUpperCase().trim();
    if (!(key in scale.points)) throw new Error(`Unknown grade: ${g}`);
    return scale.points[key];
  });
  return { perSubject, total: round2(perSubject.reduce((a, b) => a + b, 0)), max: scale.max };
}

/** Rescale O'Level points to an institution weight, e.g. 34/40 -> 8.5/10. */
export function rescalePoints(points, fromMax, toWeight) {
  points = num(points, 'Points'); fromMax = num(fromMax, 'Scale maximum'); toWeight = num(toWeight, 'Weight');
  if (fromMax <= 0 || points < 0 || points > fromMax) throw new Error('Points must be within the scale.');
  return round2((points / fromMax) * toWeight);
}

// Nigeria Tax Act 2025 (from 1 Jan 2026), Fourth Schedule bands on annual
// chargeable income. Section 30 deductions: employee pension (8% of basic
// + housing + transport), NHF (2.5% of basic, if deducted), NHIS, and rent
// relief of 20% of annual rent paid capped at NGN 500,000.
export const PAYE_BANDS = [
  { width: 800000, rate: 0 },
  { width: 2200000, rate: 0.15 },
  { width: 9000000, rate: 0.18 },
  { width: 13000000, rate: 0.21 },
  { width: 25000000, rate: 0.23 },
  { width: Infinity, rate: 0.25 },
];

export function payeTaxOnChargeable(chargeable) {
  chargeable = num(chargeable, 'Chargeable income');
  if (chargeable < 0) throw new Error('Chargeable income cannot be negative.');
  let remaining = chargeable, tax = 0;
  const bands = [];
  for (const band of PAYE_BANDS) {
    const inBand = Math.min(remaining, band.width);
    if (inBand > 0) bands.push({ inBand: round2(inBand), rate: band.rate, tax: round2(inBand * band.rate) });
    tax += inBand * band.rate;
    remaining -= inBand;
    if (remaining <= 0) break;
  }
  return { tax: round2(tax), bands };
}

/**
 * Monthly PAYE estimate. pensionableMonthly = basic+housing+transport;
 * basicMonthly is the NHF base; annualRent drives rent relief (a tax
 * deduction, not a cash deduction from pay).
 */
export function nigeriaPaye({
  grossMonthly, pensionableMonthly, basicMonthly,
  annualRent = 0, nhf = false, nhisMonthly = 0, minimumWageMonthly = 70000,
} = {}) {
  grossMonthly = num(grossMonthly, 'Gross monthly pay');
  pensionableMonthly = pensionableMonthly === undefined ? grossMonthly : num(pensionableMonthly, 'Basic + housing + transport');
  basicMonthly = basicMonthly === undefined ? grossMonthly : num(basicMonthly, 'Basic salary');
  annualRent = num(annualRent, 'Annual rent');
  nhisMonthly = num(nhisMonthly, 'NHIS contribution');
  if ([grossMonthly, pensionableMonthly, basicMonthly, annualRent, nhisMonthly].some((v) => v < 0)) {
    throw new Error('Amounts cannot be negative.');
  }
  const pensionMonthly = round2(pensionableMonthly * 0.08);
  const nhfMonthly = nhf ? round2(basicMonthly * 0.025) : 0;
  const rentRelief = round2(Math.min(annualRent * 0.2, 500000));
  const annualGross = grossMonthly * 12;
  const chargeable = Math.max(0, annualGross - pensionMonthly * 12 - nhfMonthly * 12 - nhisMonthly * 12 - rentRelief);
  // Employment income at or below the national minimum wage is exempt.
  const exempt = grossMonthly <= minimumWageMonthly;
  const { tax: annualTax, bands } = exempt ? { tax: 0, bands: [] } : payeTaxOnChargeable(chargeable);
  const taxMonthly = round2(annualTax / 12);
  const netMonthly = round2(grossMonthly - pensionMonthly - nhfMonthly - nhisMonthly - taxMonthly);
  return {
    grossMonthly, pensionMonthly, nhfMonthly, nhisMonthly,
    rentRelief, annualGross, chargeable: round2(chargeable),
    annualTax, taxMonthly, netMonthly, exempt, bands,
    effectiveRate: annualGross ? round2((annualTax / annualGross) * 100) : 0,
  };
}
