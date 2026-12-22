import { test } from 'node:test';
import assert from 'node:assert/strict';
import { places } from '../content/places.js';
import { steps } from '../content/steps.js';
import { placesFor, pinUrl, directionsUrl } from '../src/offices.js';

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
