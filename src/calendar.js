// Calendar export (PB-18): one all-day event per deadline, in the iCalendar format (RFC 5545).
import { addDays } from './deadlines.js';

const escape = (text) => String(text).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const compact = (iso) => iso.replaceAll('-', '');

// Lines longer than 75 bytes must be folded.
function fold(line) {
  const encoder = new TextEncoder();
  const out = [];
  let current = '', size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 74) {
      out.push(current);
      current = ' ';
      size = 1;
    }
    current += char;
    size += bytes;
  }
  return [...out, current].join('\r\n');
}

// events: [{ id, date, title, description, url }]
// The dates to put in the calendar for a due date. A window that has not opened yet (housing applications,
// for example) gets two events: when it opens, and when it closes, which is the real deadline.
export function calendarDates(due) {
  if (due.until) return [{ date: due.date, kind: 'opens' }, { date: due.until, kind: 'deadline' }];
  return [{ date: due.date, kind: due.status === 'opens' ? 'opens' : 'deadline' }];
}

export function toIcs(events, stamp = new Date()) {
  const dtstamp = `${stamp.toISOString().slice(0, 19).replace(/[-:]/g, '')}Z`;
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ankora//Arrival checklist//EN', 'CALSCALE:GREGORIAN'];
  for (const event of events) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${event.id}-${event.date}@ankora`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART;VALUE=DATE:${compact(event.date)}`,
      `DTEND;VALUE=DATE:${compact(addDays(event.date, 1))}`,
      `SUMMARY:${escape(event.title)}`,
      `DESCRIPTION:${escape(event.description)}`,
      ...(event.url ? [`URL:${event.url}`] : []),
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${escape(event.title)}`, 'TRIGGER:-P2D', 'END:VALARM',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return `${lines.map(fold).join('\r\n')}\r\n`;
}
