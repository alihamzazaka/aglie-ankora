// Offices and contacts for the help page (PB-17). Source: unibz Study Guide, read 15 December 2026.
// hours: [weekday, opens, closes], weekday 1 = Monday ... 6 = Saturday.
// steps: the guides that show this office (PB-17).
const L = (it, de, en) => ({ it, de, en });
const STUDENT_SUPPORT = 'https://outlook.office365.com/owa/calendar/StudentSupport1@scientificnet.onmicrosoft.com/bookings/';
const days = (list, from, to) => list.map((d) => [d, from, to]);

export const cities = {
  bz: L('Bolzano', 'Bozen', 'Bolzano'),
  bx: L('Bressanone', 'Brixen', 'Bressanone'),
  bk: L('Brunico', 'Bruneck', 'Brunico'),
};

const OFFICE_HOURS = [[1, '10:00', '12:00'], [3, '10:00', '12:00'], [4, '14:00', '16:00']];
const SUPPORT = L('Permesso, residenza, assicurazione', 'Aufenthalt, Wohnsitz, Versicherung', 'Permit, residence, insurance');
const ENROLMENT = L('Iscrizione e Student Card', 'Immatrikulation und Student Card', 'Enrolment and Student Card');
const CLINIC = L('Casa della Comunità', 'Gemeinschaftshaus (Casa della Comunità)', 'Community Health Centre');
const OFFICE = L('Segreteria studenti', 'Studierendensekretariat', 'Student Office');

export const places = [
  {
    id: 'support-bz', city: 'bz', steps: ['health-non-eu', 'permesso-di-soggiorno', 'residence-eu', 'residence-non-eu'], name: L('Student Support', 'Student Support', 'Student Support'), purpose: SUPPORT,
    address: L('Piazza Università 1', 'Universitätsplatz 1', 'Piazza Università 1'), map: '46.4984569,11.3508779',
    phone: '+39 0471 012900', email: 'study@unibz.it', book: STUDENT_SUPPORT,
    hours: [[2, '14:00', '16:00'], [4, '10:00', '12:00']],
  },
  {
    id: 'support-noi', city: 'bz', steps: ['health-non-eu', 'permesso-di-soggiorno', 'residence-eu', 'residence-non-eu'], name: L('Student Support, NOI Techpark', 'Student Support, NOI Techpark', 'Student Support, NOI Techpark'), purpose: SUPPORT,
    address: L('Via Bruno Buozzi 1', 'Bruno-Buozzi-Straße 1', 'Via Bruno Buozzi 1'), map: '46.4794378,11.3295714',
    phone: '+39 0471 012900', email: 'study@unibz.it', book: STUDENT_SUPPORT,
    hours: [[3, '10:00', '12:00']],
  },
  {
    id: 'office-bz', city: 'bz', steps: ['enrolment'], name: OFFICE, purpose: ENROLMENT,
    address: L('Piazza Università 1', 'Universitätsplatz 1', 'Piazza Università 1'), map: '46.4984569,11.3508779',
    phone: '+39 0471 012200', email: 'studentoffice@unibz.it', hours: OFFICE_HOURS,
  },
  {
    id: 'health-bz', city: 'bz', name: CLINIC,
    purpose: L('Cure non urgenti, gratis e senza appuntamento', 'Nicht dringende Behandlung, kostenlos und ohne Termin', 'Non-urgent care, free, no appointment needed'),
    address: L('Piazza Loew-Cadonna 12', 'Loew-Cadonna-Platz 12', 'Piazza Loew-Cadonna 12'), map: 'Piazza Loew-Cadonna 12, Bolzano',
    hours: days([1, 2, 3, 4, 5, 6], '08:00', '20:00'),
  },
  {
    id: 'office-bx', city: 'bx', steps: ['enrolment'], name: OFFICE, purpose: ENROLMENT,
    address: L('Via S. Croce 7', 'Kreuzgasse 7', 'Via S. Croce 7'), map: '46.7158325,11.6540936',
    phone: '+39 0472 012200', email: 'studentofficeBX@unibz.it', hours: OFFICE_HOURS,
  },
  {
    id: 'health-bx', city: 'bx', name: CLINIC,
    purpose: L('Cure non urgenti, gratis: telefona prima', 'Nicht dringende Behandlung, kostenlos: vorher anrufen', 'Non-urgent care, free: call first'),
    address: L('Via Roma 5', 'Romstraße 5', 'Via Roma 5'), map: 'Via Roma 5, Bressanone',
    phone: '+39 0472 813671', hours: days([1, 2, 3, 4, 5], '08:00', '19:00'),
  },
  {
    id: 'office-bk', city: 'bk', steps: ['enrolment'], name: L('Segreteria di Facoltà', 'Fakultätssekretariat', 'Faculty Secretariat'), purpose: ENROLMENT,
    address: L('Piazzetta dell’Università 1', 'Universitätsplatz 1', 'Piazzetta dell’Università 1'), map: '46.7954966,11.9368896',
    phone: '+39 0474 013600', email: 'tourism@unibz.it', hours: OFFICE_HOURS,
  },
];

export const campusEmergency = { bz: '+39 0471 011011', bx: '+39 0472 011777', bk: '+39 0472 011777' };
export const EXCHANGE_EMAIL = 'international.relations@unibz.it';
