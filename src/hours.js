// Office opening hours (PB-17). Hours are Italian local time, so "open now" is worked out in Europe/Rome,
// whatever timezone the visitor's device is set to; daylight saving is handled by Intl.
const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const DAYS = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

// { day: 1 (Monday) to 7 (Sunday), time: 'HH:MM' } in Italy.
export function romeNow(now = new Date()) {
  const parts = Object.fromEntries(clock.formatToParts(now).map((p) => [p.type, p.value]));
  return { day: DAYS[parts.weekday], time: `${parts.hour}:${parts.minute}` };
}

// hours: [[day, 'HH:MM' from, 'HH:MM' to], ...]. Returns { open: true, until } or { open: false, day, from }.
export function openState(hours, now = new Date()) {
  const { day, time } = romeNow(now);
  const current = hours.find(([d, from, to]) => d === day && time >= from && time < to);
  if (current) return { open: true, until: current[2] };
  const distance = ([d, from]) => { const ahead = (d - day + 7) % 7; return ahead === 0 && from <= time ? 7 : ahead; };
  const [nextDay, from] = [...hours].sort((a, b) => distance(a) - distance(b) || a[1].localeCompare(b[1]))[0];
  return { open: false, day: nextDay, from };
}
