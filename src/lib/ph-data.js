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
