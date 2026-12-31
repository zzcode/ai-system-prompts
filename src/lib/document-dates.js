// A document belongs to a calendar day. Slicing a UTC timestamp can backdate
// early-morning work in Manila or Indonesia by one day.
export function localDateInput(now = new Date(), days = 0) {
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(n => String(n).padStart(2, '0')).join('-');
}

export function philippineDate(value) {
  if (!value) return '—';
  const date = new Date(value + 'T00:00:00Z');
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
