import { test } from 'node:test';
import assert from 'node:assert/strict';
import { places } from '../content/places.js';
import { steps } from '../content/steps.js';
import { placesFor, pinUrl, directionsUrl, weeklyHours } from '../src/offices.js';

// PB-17: each guide shows the offices that handle it, with a pin, address, hours and directions.
test('every office points only to guides that exist', () => {
  const ids = new Set(steps.map((s) => s.id));
  for (const p of places) for (const id of p.steps || []) assert.ok(ids.has(id), `${p.id} -> ${id}`);
});

test('the permit and enrolment guides show their offices', () => {
  assert.deepEqual(placesFor('permesso-di-soggiorno', places).map((p) => p.id), ['support-bz', 'support-noi']);
  assert.deepEqual(placesFor('enrolment', places).map((p) => p.city), ['bz', 'bx', 'bk']);
  assert.deepEqual(placesFor('bank', places), []);
});

test('a pin is an OpenStreetMap map centred on the office, with a marker', () => {
  const url = new URL(pinUrl('46.4984569,11.3508779'));
  assert.equal(url.origin, 'https://www.openstreetmap.org');
  assert.equal(url.searchParams.get('marker'), '46.4984569,11.3508779');
  const [w, s, e, n] = url.searchParams.get('bbox').split(',').map(Number);
  assert.ok(w < 11.3508779 && e > 11.3508779 && s < 46.4984569 && n > 46.4984569);
});

test('an office known only by its address has directions but no pin', () => {
  assert.equal(pinUrl('Via Roma 5, Bressanone'), null);
  assert.match(directionsUrl('Via Roma 5, Bressanone'), /^https:\/\/www\.google\.com\/maps\/dir\/\?api=1&destination=Via%20Roma%205%2C%20Bressanone$/);
});

// PB-17: students plan a visit, so each office shows its whole week, not only the next opening.
test('the weekly schedule lists every opening, one line per day', () => {
  assert.deepEqual(weeklyHours([[4, '10:00', '12:00'], [2, '14:00', '16:00']]),
    [{ from: 2, to: 2, slots: ['14:00–16:00'] }, { from: 4, to: 4, slots: ['10:00–12:00'] }]);
});

test('days in a row with the same hours are shown as one range; two openings on a day stay together', () => {
  const week = [1, 2, 3, 4, 5].flatMap((d) => [[d, '09:00', '12:00'], [d, '14:00', '16:00']]).concat([[6, '09:00', '12:00']]);
  assert.deepEqual(weeklyHours(week),
    [{ from: 1, to: 5, slots: ['09:00–12:00', '14:00–16:00'] }, { from: 6, to: 6, slots: ['09:00–12:00'] }]);
});
