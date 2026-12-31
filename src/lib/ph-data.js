// Philippines reference data, reviewed 2026-12-14.
// Holidays: Proclamation No. 1006 (Sep 3, 2025) + Eid proclamations
// (Eid'l Fitr Mar 20, Eid'l Adha May 27, 2026).
// SSS: Circular No. 2024-006 (effective Jan 2025, still in force 2026):
// 15% of MSC, employee 5%, employer 10% + EC ₱10 (MSC ≤ ₱14,500) / ₱30 above.
// MSC ₱5,000–₱35,000 in ₱500 steps; bracket = salary rounded to nearest ₱500
// with the ₱250 boundary going up (e.g. ₱5,250 → MSC ₱5,500).

export const PH_HOLIDAYS_2026 = [
  ['2026-01-01', "New Year's Day", 'Regular holiday'],
  ['2026-02-17', 'Chinese New Year', 'Special non-working day'],
  ['2026-02-25', 'EDSA People Power Revolution Anniversary', 'Special working day'],
  ['2026-03-20', "Eid'l Fitr", 'Regular holiday'],
  ['2026-04-02', 'Maundy Thursday', 'Regular holiday'],
  ['2026-04-03', 'Good Friday', 'Regular holiday'],
  ['2026-04-04', 'Black Saturday', 'Special non-working day'],
  ['2026-04-09', 'Araw ng Kagitingan (Day of Valor)', 'Regular holiday'],
  ['2026-05-01', 'Labor Day', 'Regular holiday'],
  ['2026-05-27', "Eid'l Adha", 'Regular holiday'],
  ['2026-06-12', 'Independence Day', 'Regular holiday'],
  ['2026-08-21', 'Ninoy Aquino Day', 'Special non-working day'],
  ['2026-08-31', 'National Heroes Day', 'Regular holiday'],
  ['2026-11-01', "All Saints' Day", 'Special non-working day'],
  ['2026-11-02', "All Souls' Day", 'Special non-working day'],
  ['2026-11-30', 'Bonifacio Day', 'Regular holiday'],
  ['2026-12-08', 'Feast of the Immaculate Conception of Mary', 'Special non-working day'],
  ['2026-12-24', 'Christmas Eve', 'Special non-working day'],
  ['2026-12-25', 'Christmas Day', 'Regular holiday'],
  ['2026-12-30', 'Rizal Day', 'Regular holiday'],
  ['2026-12-31', 'Last Day of the Year', 'Special non-working day'],
];

const clamp = (n) => Math.max(0, Number.isFinite(+n) ? +n : 0);

export function sssContribution(monthlySalary) {
  const salary = clamp(monthlySalary);
  const msc = Math.min(35000, Math.max(5000, Math.round(salary / 500) * 500));
  const employee = msc * 0.05;
  const employerBase = msc * 0.10;
  const ec = msc <= 14500 ? 10 : 30;
  return { salary, msc, employee, employer: employerBase + ec, ec, total: employee + employerBase + ec };
}

export function sssTable() {
  const rows = [];
  for (let msc = 5000; msc <= 35000; msc += 500) {
    const employee = msc * 0.05;
    const ec = msc <= 14500 ? 10 : 30;
    const employer = msc * 0.10 + ec;
    rows.push({ msc, employee, employer, ec, total: employee + employer });
  }
  return rows;
}

// NCR minimum wage, Wage Order No. NCR-28 (effective Sep 26, 2026),
// NWPC/DOLE. Kasambahay: Wage Order NCR-DW-06 (effective Feb 7, 2026).
export const NCR_MINIMUM_WAGE_2026 = {
  nonAgriculture: 755,
  agricultureAndSmall: 718,
  kasambahayMonthly: 7800,
  order: 'Wage Order No. NCR-28',
  effective: 'September 26, 2026',
};

// Regional minimum wages, snapshot reviewed 2026-12-31 against NWPC
// regional pages (nwpc.dole.gov.ph) cross-checked with published wage
// orders. Ranges reflect city/municipality and establishment-size
// tiers inside a region. Confirm your exact tier on the NWPC regional
// page before payroll. nextChange is only set where NWPC published a
// scheduled tranche; NCR-27's ₱780 is court-frozen, not scheduled.
export const REGIONAL_MINIMUM_WAGE = [
  { id: 'ncr', region: 'NCR — Metro Manila', board: 'NCR', wageOrder: 'NCR-28', effective: 'Sep 26, 2026', nonAgri: [718, 755], agri: [718, 718], kasambahay: [7800, 7800], nextChange: '₱780 (NCR-27) is court-frozen — not scheduled', sourceUrl: 'https://nwpc.dole.gov.ph/ncr/' },
  { id: 'car', region: 'CAR — Cordillera', board: 'CAR', wageOrder: 'CAR-24', effective: 'Dec 30, 2025', nonAgri: [505, 505], agri: [505, 505], kasambahay: [6600, 6600], nextChange: 'Jan 2, 2027: ₱545 all sectors (CAR-25); kasambahay ₱7,000', sourceUrl: 'https://nwpc.dole.gov.ph/car/' },
  { id: 'region-i', region: 'Region I — Ilocos', board: 'I', wageOrder: 'I-25', effective: 'Dec 14, 2026', nonAgri: [505, 545], agri: [505, 505], kasambahay: [7150, 7150], nextChange: 'May 20, 2027: small establishments/agriculture ₱515', sourceUrl: 'https://nwpc.dole.gov.ph/region-i/' },
  { id: 'region-ii', region: 'Region II — Cagayan Valley', board: 'II', wageOrder: 'II-25', effective: 'Dec 16, 2026', nonAgri: [520, 530], agri: [520, 530], kasambahay: [7000, 7000], nextChange: 'May 1, 2027: +₱10 tranche', sourceUrl: 'https://nwpc.dole.gov.ph/region-ii/' },
  { id: 'region-iii', region: 'Region III — Central Luzon', board: 'III', wageOrder: 'III-27', effective: 'Dec 30, 2026', nonAgri: [605, 645], agri: [590, 615], kasambahay: [7500, 7500], nextChange: 'Retail/service ₱560 (Aurora) – ₱635', sourceUrl: 'https://nwpc.dole.gov.ph/region-iii/' },
  { id: 'region-iv-a', region: 'Region IV-A — CALABARZON', board: 'IV-A', wageOrder: 'IV-A-23', effective: 'Oct 26, 2026', nonAgri: [550, 645], agri: [550, 550], kasambahay: [7500, 7500], nextChange: null, sourceUrl: 'https://nwpc.dole.gov.ph/region-iva/' },
  { id: 'region-iv-b', region: 'Region IV-B — MIMAROPA', board: 'IV-B', wageOrder: 'IV-B-13', effective: 'Jan 1, 2026', nonAgri: [455, 455], agri: [455, 455], kasambahay: [7000, 7000], nextChange: null, sourceUrl: 'https://nwpc.dole.gov.ph/region-ivb/' },
  { id: 'region-v', region: 'Region V — Bicol', board: 'V', wageOrder: 'V-23', effective: 'Dec 1, 2026', nonAgri: [480, 480], agri: [480, 480], kasambahay: [6000, 6000], nextChange: null, sourceUrl: 'https://nwpc.dole.gov.ph/region-v/' },
  { id: 'region-vi', region: 'Region VI — Western Visayas', board: 'VI', wageOrder: 'VI-30', effective: 'Nov 20, 2026', nonAgri: [565, 590], agri: [565, 565], kasambahay: [7000, 7000], nextChange: 'Covers Negros Occidental / Bacolod City', sourceUrl: 'https://nwpc.dole.gov.ph/region-vi/' },
  { id: 'region-vii', region: 'Region VII — Central Visayas', board: 'VII', wageOrder: 'VII-27', effective: 'Oct 14, 2026', nonAgri: [542, 582], agri: [542, 582], kasambahay: [7500, 7500], nextChange: null, sourceUrl: 'https://nwpc.dole.gov.ph/region-vii/' },
  { id: 'region-viii', region: 'Region VIII — Eastern Visayas', board: 'VIII', wageOrder: 'VIII-25', effective: '2026', nonAgri: [470, 470], agri: [440, 440], kasambahay: [5800, 6400], nextChange: null, sourceUrl: 'https://nwpc.dole.gov.ph/region-viii/' },
  { id: 'region-ix', region: 'Region IX — Zamboanga Peninsula', board: 'IX', wageOrder: 'IX-24', effective: '2026', nonAgri: [464, 464], agri: [451, 451], kasambahay: [5500, 6000], nextChange: null, sourceUrl: 'https://nwpc.dole.gov.ph/region-ix/' },
  { id: 'region-x', region: 'Region X — Northern Mindanao', board: 'X', wageOrder: 'X-24', effective: 'May 1, 2026', nonAgri: [485, 500], agri: [485, 500], kasambahay: [6500, 6500], nextChange: null, sourceUrl: 'https://nwpc.dole.gov.ph/region-x/' },
  { id: 'region-xi', region: 'Region XI — Davao', board: 'XI', wageOrder: 'XI-24', effective: 'Sep 1, 2026', nonAgri: [540, 540], agri: [525, 525], kasambahay: [6500, 6500], nextChange: null, sourceUrl: 'https://nwpc.dole.gov.ph/region-xi/' },
  { id: 'region-xii', region: 'Region XII — SOCCSKSARGEN', board: 'XII', wageOrder: 'XII-26', effective: 'Nov 22, 2026', nonAgri: [476, 476], agri: [459, 459], kasambahay: [6450, 6450], nextChange: 'Jan 1, 2027: ₱501 non-agriculture / ₱484 agriculture', sourceUrl: 'https://nwpc.dole.gov.ph/region-xii/' },
  { id: 'region-xiii', region: 'Region XIII — Caraga', board: 'XIII', wageOrder: 'XIII-20', effective: 'May 1, 2026', nonAgri: [475, 475], agri: [475, 475], kasambahay: [6500, 6500], nextChange: 'Jan 4, 2027: ₱498 all sectors (RXIII-21), then ₱518 on May 1, 2027; kasambahay ₱7,000', sourceUrl: 'https://nwpc.dole.gov.ph/region-xiii/' },
  { id: 'barmm', region: 'BARMM', board: 'BARMM', wageOrder: 'BARMM-05', effective: 'Dec 1, 2026', nonAgri: [436, 461], agri: [426, 436], kasambahay: [5500, 5500], nextChange: null, sourceUrl: 'https://nwpc.dole.gov.ph/barmm/' },
];
export function wageRangeLabel([min, max]) {
  return min === max ? `₱${min.toLocaleString('en-PH')}` : `₱${min.toLocaleString('en-PH')}–₱${max.toLocaleString('en-PH')}`;
}
