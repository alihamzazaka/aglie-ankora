import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadProgress, saveProgress, toggleDone, toggleDoc, toggleSub, summary, documentList, costTotal, clearAll, STORED } from '../src/store.js';
import { saveProfile } from '../src/profile.js';
import { toIcs } from '../src/calendar.js';
import { buildIndex, search } from '../src/search.js';
import { messages, LANGUAGES, loadLanguage, saveLanguage, translator } from '../src/i18n.js';
import { buildChecklist } from '../src/checklist.js';
import { steps } from '../content/steps.js';
import { documents } from '../content/documents.js';
import { places } from '../content/places.js';

function memoryStorage(entries = {}) {
  const data = new Map(Object.entries(entries));
  return {
    getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, String(v)), removeItem: (k) => data.delete(k),
    key: (i) => [...data.keys()][i] ?? null, get length() { return data.size; },
  };
}
const journey = buildChecklist({ citizenship: 'non-eu', programme: 'degree', longStay: true }, steps);

test('progress is saved, toggled and restored', () => {
  const storage = memoryStorage();
  let p = loadProgress(storage);
  p = toggleSub(toggleDoc(toggleDone(p, 'codice-fiscale'), 'passport'), 'questura', 2);
  saveProgress(storage, p);
  assert.deepEqual(loadProgress(storage), { done: ['codice-fiscale'], sub: { questura: [2] }, docs: ['passport'] });
  assert.deepEqual(toggleDone(p, 'codice-fiscale').done, []);
});
test('corrupted progress is ignored', () => {
  assert.deepEqual(loadProgress(memoryStorage({ 'ankora.progress.v1': '{oops' })).done, []);
});
test('only required steps count towards progress', () => {
  const s = summary(journey, { done: ['codice-fiscale', 'bank'], sub: {}, docs: [] });
  assert.deepEqual([s.done, s.total], [1, 6]);
});
test('each document is listed once with every step that needs it', () => {
  const list = documentList(journey);
  assert.equal(new Set(list.map((d) => d.id)).size, list.length);
  assert.ok(list.find((d) => d.id === 'passport').neededFor.length >= 4);
});
test('required costs add up to the unibz figures: 130 insurance + 116.46 permit', () => {
  assert.equal(costTotal(journey), 246.46);
});
test('deleting data removes only Ankora keys', () => {
  const storage = memoryStorage({ 'ankora.lang': 'de', 'ankora.progress.v1': '{}', other: 'x' });
  clearAll(storage);
  assert.deepEqual([storage.length, storage.getItem('other')], [1, 'x']);
});

// PB-14: the privacy page lists exactly what the app keeps, so it cannot fall out of date.
test('the privacy page lists every key the app stores, and deleting removes them all', () => {
  const storage = memoryStorage();
  saveProfile(storage, { citizenship: 'eu', programme: 'degree', longStay: true, arrivalDate: '2027-02-20' });
  saveProgress(storage, { done: ['phone'], docs: [], sub: {} });
  saveLanguage(storage, 'en');
  const written = Array.from({ length: storage.length }, (_, i) => storage.key(i)).sort();
  assert.deepEqual(STORED.map((s) => s.key).sort(), written);
  for (const s of STORED) for (const lang of LANGUAGES) assert.ok(messages[lang][s.text], `${s.text} in ${lang}`);
  clearAll(storage);
  assert.equal(storage.length, 0);
});

test('calendar file is valid: CRLF, escaped text, folded lines', () => {
  const ics = toIcs([{ id: 'x', date: '2027-02-28', title: 'Permesso, subito; ok', description: 'ä'.repeat(90), url: 'https://example.org' }], new Date('2027-01-01T00:00:00Z'));
  assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
  assert.match(ics, /DTSTART;VALUE=DATE:20270228\r\nDTEND;VALUE=DATE:20270301/);
  assert.ok(ics.includes('SUMMARY:Permesso\\, subito\\; ok'));
  for (const line of ics.split('\r\n')) assert.ok(new TextEncoder().encode(line).length <= 75);
});

test('search works in each language and ignores accents', () => {
  const find = (lang, q) => search(buildIndex({ steps, documents, places }, lang), q).map((r) => r.href);
  assert.equal(find('it', 'studentato')[0], '#/step/housing');
  assert.ok(find('de', 'aufenthaltsgenehmigung').includes('#/step/permesso-di-soggiorno'));
  assert.ok(find('en', 'permesso').includes('#/step/permesso-di-soggiorno'));
  assert.ok(find('it', 'universita').some((h) => h.startsWith('#/help')));
  assert.deepEqual(find('en', '   '), []);
});

test('Italian is the default language and the choice is remembered', () => {
  const storage = memoryStorage();
  assert.equal(loadLanguage(storage), 'it');
  saveLanguage(storage, 'de');
  assert.equal(loadLanguage(storage), 'de');
  assert.equal(loadLanguage(memoryStorage({ 'ankora.lang': 'xx' })), 'it');
});
test('every interface text exists in all three languages with the same type', () => {
  const keys = Object.keys(messages.it).sort();
  for (const lang of LANGUAGES) {
    assert.deepEqual(Object.keys(messages[lang]).sort(), keys, lang);
    for (const key of keys) assert.equal(typeof messages[lang][key], typeof messages.it[key], `${lang}.${key}`);
  }
});
test('dates and money follow the language', () => {
  assert.equal(translator('it').date('2027-02-28'), '28 febbraio 2027');
  assert.equal(translator('de').date('2027-02-28'), '28. Februar 2027');
  assert.equal(translator('en').money(116.46), '€116.46');
  assert.equal(translator('de').weekday(1), 'Montag');
});
