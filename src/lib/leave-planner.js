// 2027 long-weekend / leave planner (Phase 24, daily intel 2026-12-19).
// Fixed-date statutory holidays are exact; movable religious dates that are
// proclaimed per year are flagged `tentative: true` and the pages label them
// as expected dates to confirm, never as official. Users can toggle any
// holiday off, so results stay correct for their employer/region.

export const HOLIDAYS_2027 = {
  ph: [
    ['2027-01-01', "New Year's Day", 'regular'],
    ['2027-02-06', 'Chinese New Year', 'special', true],
    ['2027-03-20', "Eid'l Fitr", 'regular', true],
    ['2027-03-25', 'Maundy Thursday', 'regular'],
    ['2027-03-26', 'Good Friday', 'regular'],
    ['2027-03-27', 'Black Saturday', 'special'],
    ['2027-04-09', 'Araw ng Kagitingan', 'regular'],
    ['2027-05-01', 'Labor Day', 'regular'],
    ['2027-05-17', "Eid'l Adha", 'regular', true],
    ['2027-06-12', 'Independence Day', 'regular'],
    ['2027-08-21', 'Ninoy Aquino Day', 'special'],
    ['2027-08-30', "National Heroes' Day", 'regular'],
    ['2027-11-01', "All Saints' Day", 'special'],
    ['2027-11-30', 'Bonifacio Day', 'regular'],
    ['2027-12-08', 'Feast of the Immaculate Conception', 'special'],
    ['2027-12-24', 'Christmas Eve', 'special'],
    ['2027-12-25', 'Christmas Day', 'regular'],
    ['2027-12-30', 'Rizal Day', 'regular'],
    ['2027-12-31', "Last Day of the Year", 'special'],
  ],
  es: [
    ['2027-01-01', 'Año Nuevo', 'nacional'],
    ['2027-01-06', 'Epifanía del Señor (Reyes)', 'nacional'],
    ['2027-03-25', 'Jueves Santo', 'nacional'],
    ['2027-03-26', 'Viernes Santo', 'nacional'],
    ['2027-05-01', 'Fiesta del Trabajo', 'nacional'],
    ['2027-08-15', 'Asunción de la Virgen', 'nacional'],
    ['2027-10-12', 'Fiesta Nacional de España', 'nacional'],
    ['2027-11-01', 'Todos los Santos', 'nacional'],
    ['2027-12-06', 'Día de la Constitución', 'nacional'],
    ['2027-12-08', 'Inmaculada Concepción', 'nacional'],
    ['2027-12-25', 'Natividad del Señor', 'nacional'],
  ],
  id: [
    ['2027-01-01', 'Tahun Baru Masehi', 'nasional'],
    ['2027-01-05', "Isra Mi'raj Nabi Muhammad SAW", 'nasional', true],
    ['2027-02-06', 'Tahun Baru Imlek', 'nasional', true],
    ['2027-03-08', 'Hari Suci Nyepi', 'nasional', true],
    ['2027-03-20', 'Idul Fitri 1448 H (hari pertama)', 'nasional', true],
    ['2027-03-21', 'Idul Fitri 1448 H (hari kedua)', 'nasional', true],
    ['2027-03-26', 'Wafat Yesus Kristus', 'nasional'],
    ['2027-05-01', 'Hari Buruh Internasional', 'nasional'],
    ['2027-05-06', 'Kenaikan Yesus Kristus', 'nasional'],
    ['2027-05-17', 'Idul Adha 1448 H', 'nasional', true],
    ['2027-05-20', 'Hari Raya Waisak', 'nasional', true],
    ['2027-06-01', 'Hari Lahir Pancasila', 'nasional'],
    ['2027-06-06', 'Tahun Baru Islam 1449 H', 'nasional', true],
    ['2027-08-16', 'Maulid Nabi Muhammad SAW', 'nasional', true],
    ['2027-08-17', 'Hari Kemerdekaan RI', 'nasional'],
    ['2027-12-25', 'Hari Raya Natal', 'nasional'],
  ],
  uk: [
    ['2027-01-01', "New Year's Day", 'bank holiday'],
    ['2027-03-26', 'Good Friday', 'bank holiday'],
    ['2027-03-29', 'Easter Monday', 'bank holiday'],
    ['2027-05-03', 'Early May bank holiday', 'bank holiday'],
    ['2027-05-31', 'Spring bank holiday', 'bank holiday'],
    ['2027-08-30', 'Summer bank holiday', 'bank holiday'],
    ['2027-12-27', 'Christmas Day (substitute day)', 'bank holiday'],
    ['2027-12-28', 'Boxing Day (substitute day)', 'bank holiday'],
  ],
  vi: [
    ['2027-01-01', 'Tết Dương lịch', 'nghỉ lễ'],
    // Tet 2027: 5 statutory days, official break 04-10/02 incl. weekend
    // (Thông báo 11483/TB-BNV, civil-service schedule; employers choose
    // the split of days before/after within the statutory total).
    ['2027-02-04', 'Tết Nguyên đán', 'nghỉ lễ'],
    ['2027-02-05', 'Tết Nguyên đán', 'nghỉ lễ'],
    ['2027-02-08', 'Tết Nguyên đán', 'nghỉ lễ'],
    ['2027-02-09', 'Tết Nguyên đán', 'nghỉ lễ'],
    ['2027-02-10', 'Tết Nguyên đán', 'nghỉ lễ'],
    ['2027-04-16', 'Giỗ Tổ Hùng Vương', 'nghỉ lễ'],
    ['2027-04-30', 'Ngày Giải phóng miền Nam', 'nghỉ lễ'],
    ['2027-05-01', 'Ngày Quốc tế Lao động', 'nghỉ lễ'],
    ['2027-05-03', 'Nghỉ bù 01/05', 'nghỉ bù'],
    // New from 2027 (labour-law amendment effective 2027-03-01).
    ['2027-07-27', 'Ngày Tổ quốc tri ân – Thương binh, liệt sĩ', 'nghỉ lễ', true],
    ['2027-09-02', 'Quốc khánh', 'nghỉ lễ'],
    // Adjacent day: official break takes 03/09; employers may take 01/09.
    ['2027-09-03', 'Nghỉ Quốc khánh (ngày kề)', 'nghỉ lễ', true],
    ['2027-11-24', 'Ngày Văn hóa Việt Nam', 'nghỉ lễ'],
  ],
};

const DAY = 86400000;
export const parseISO = (iso) => new Date(iso + 'T00:00:00Z');
export const toISO = (d) => d.toISOString().slice(0, 10);
const isWeekend = (d) => [0, 6].includes(d.getUTCDay());

// Find bridge opportunities: stretches of non-working days (weekends +
// holidays) separated by a short run of working days. Taking those working
// days as leave merges the stretches into one long break. Also reports
// zero-leave long weekends (3+ days) so users see free breaks too.
export function findBridges(holidayISOs, { year = 2027, maxLeavePerBreak = 4 } = {}) {
  const holidays = new Set(holidayISOs);
  const start = Date.UTC(year, 0, 1) - 10 * DAY;
  const end = Date.UTC(year, 11, 31) + 10 * DAY;
  const days = [];
  for (let t = start; t <= end; t += DAY) {
    const d = new Date(t);
    const iso = toISO(d);
    days.push({ iso, off: isWeekend(d) || holidays.has(iso), holiday: holidays.has(iso), year: d.getUTCFullYear() });
  }
  // Maximal off-stretches that touch the target year and contain a holiday
  // or last 3+ days.
  const stretches = [];
  let i = 0;
  while (i < days.length) {
    if (!days[i].off) { i++; continue; }
    let j = i;
    while (j + 1 < days.length && days[j + 1].off) j++;
    stretches.push({ from: i, to: j });
    i = j + 1;
  }
  const results = [];
  const seen = new Set();
  const push = (fromIdx, toIdx, leaveIdxs) => {
    const key = days[fromIdx].iso + '|' + days[toIdx].iso;
    if (seen.has(key)) return;
    seen.add(key);
    const total = toIdx - fromIdx + 1;
    if (total < 3) return;
    if (!days.slice(fromIdx, toIdx + 1).some((d) => d.year === year)) return;
    if (leaveIdxs.some((k) => days[k].year !== year)) return;
    if (!days.slice(fromIdx, toIdx + 1).some((d) => d.holiday)) return;
    results.push({
      start: days[fromIdx].iso,
      end: days[toIdx].iso,
      totalDays: total,
      leaveDays: leaveIdxs.length,
      leaveDates: leaveIdxs.map((k) => days[k].iso),
      holidays: days.slice(fromIdx, toIdx + 1).filter((d) => d.holiday).map((d) => d.iso),
    });
  };
  for (let s = 0; s < stretches.length; s++) {
    const st = stretches[s];
    push(st.from, st.to, []);
    // Merge forward across short working gaps while leave stays in budget.
    let leave = [];
    let to = st.to;
    for (let n = s + 1; n < stretches.length; n++) {
      const gap = [];
      for (let k = to + 1; k < stretches[n].from; k++) gap.push(k);
      if (leave.length + gap.length > maxLeavePerBreak) break;
      leave = leave.concat(gap);
      to = stretches[n].to;
      push(st.from, to, leave);
    }
  }
  // Keep only Pareto-useful rows: drop a row if another covers it with
  // no more leave and at least as many total days.
  const useful = results.filter((r) => !results.some((o) => o !== r &&
    o.start <= r.start && o.end >= r.end && o.leaveDays <= r.leaveDays &&
    (o.totalDays > r.totalDays || o.leaveDays < r.leaveDays)));
  return useful.sort((a, b) => a.start.localeCompare(b.start) || a.leaveDays - b.leaveDays);
}

// Greedy plan within a total leave budget: best days-off-per-leave first,
// non-overlapping. Returns chosen breaks + totals.
export function planWithinBudget(bridges, budget) {
  const ranked = bridges
    .filter((b) => b.leaveDays > 0)
    .sort((a, b) => (b.totalDays / b.leaveDays) - (a.totalDays / a.leaveDays) || b.totalDays - a.totalDays);
  const chosen = [];
  let used = 0;
  for (const b of ranked) {
    if (used + b.leaveDays > budget) continue;
    if (chosen.some((c) => b.start <= c.end && c.start <= b.end)) continue;
    chosen.push(b);
    used += b.leaveDays;
  }
  chosen.sort((a, b) => a.start.localeCompare(b.start));
  return {
    chosen,
    leaveUsed: used,
    totalDaysOff: chosen.reduce((s, b) => s + b.totalDays, 0),
  };
}
