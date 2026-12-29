// Deadline calculation (PB-07). Dates are ISO strings (YYYY-MM-DD) handled in UTC,
// so the result never depends on the time zone of the device.

const DAY = 86400000;
const toMs = (iso) => Date.parse(`${iso}T00:00:00Z`);
const toIso = (ms) => new Date(ms).toISOString().slice(0, 10);
const pad = (n) => String(n).padStart(2, '0');

export const addDays = (iso, n) => toIso(toMs(iso) + n * DAY);
export const daysBetween = (from, to) => Math.round((toMs(to) - toMs(from)) / DAY);

export function todayIso(now = new Date()) {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// Gregorian Easter Sunday (Meeus/Jones/Butcher algorithm).
export function easterSunday(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return `${year}-${pad(month)}-${pad(day)}`;
}

const FIXED_HOLIDAYS = ['01-01', '01-06', '04-25', '05-01', '06-02', '08-15', '11-01', '12-08', '12-25', '12-26'];

export function isHoliday(iso) {
  const year = Number(iso.slice(0, 4));
  if (FIXED_HOLIDAYS.includes(iso.slice(5))) return true;
  if (year >= 2026 && iso.slice(5) === '10-04') return true; // San Francesco, national holiday from 2026
  return iso === addDays(easterSunday(year), 1);
}

export function isWorkingDay(iso) {
  const weekday = new Date(toMs(iso)).getUTCDay();
  return weekday !== 0 && weekday !== 6 && !isHoliday(iso);
}

// The day of arrival does not count: day 1 is the next working day.
export function addWorkingDays(iso, n) {
  let date = iso;
  for (let left = n; left > 0;) {
    date = addDays(date, 1);
    if (isWorkingDay(date)) left -= 1;
  }
  return date;
}

export function addMonths(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  const last = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate();
  return toIso(Date.UTC(y, m - 1 + n, Math.min(d, last)));
}

export const SOON_DAYS = 7;
const statusFor = (daysLeft) => (daysLeft < 0 ? 'overdue' : daysLeft <= SOON_DAYS ? 'soon' : 'upcoming');

// Returns { date, daysLeft, status, label? } or null when a step has no computable date.
// status: overdue | soon | upcoming (a deadline) or opens | open (a start date).
export function dueInfo(step, profile, today) {
  if (step.windows) {
    const next = step.windows.find((w) => w.to >= today);
    if (!next) return null;
    if (next.from && next.from > today) {
      return { date: next.from, until: next.to, daysLeft: daysBetween(today, next.from), status: 'opens', label: next.label };
    }
    const daysLeft = daysBetween(today, next.to);
    return { date: next.to, daysLeft, status: statusFor(daysLeft), label: next.label };
  }
  if (!step.due || !profile?.arrivalDate) return null;
  const { type, days, months } = step.due;
  if (type === 'opensAfterMonths') {
    const date = addMonths(profile.arrivalDate, months);
    const daysLeft = daysBetween(today, date);
    return { date, daysLeft, status: daysLeft > 0 ? 'opens' : 'open' };
  }
  const date = type === 'workingDays' ? addWorkingDays(profile.arrivalDate, days) : addDays(profile.arrivalDate, days);
  const daysLeft = daysBetween(today, date);
  return { date, daysLeft, status: statusFor(daysLeft) };
}
