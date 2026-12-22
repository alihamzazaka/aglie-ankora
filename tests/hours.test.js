import { test } from 'node:test';
import assert from 'node:assert/strict';
import { romeNow, openState } from '../src/hours.js';

// Office hours are Italian local time: "open now" must not depend on the visitor's device timezone.
const hours = [[1, '08:00', '20:00'], [3, '10:00', '12:00']];

test('the clock is read in Europe/Rome, in winter and in summer', () => {
  assert.deepEqual(romeNow(new Date('2027-02-22T19:30:00Z')), { day: 1, time: '20:30' }); // CET, UTC+1
  assert.deepEqual(romeNow(new Date('2027-07-05T18:30:00Z')), { day: 1, time: '20:30' }); // CEST, UTC+2
});

test('the weekday changes at midnight in Italy, not in UTC', () => {
  assert.deepEqual(romeNow(new Date('2027-02-21T23:30:00Z')), { day: 1, time: '00:30' });
});

test('an office is closed once it is past closing time in Italy', () => {
  assert.deepEqual(openState(hours, new Date('2027-02-22T18:30:00Z')), { open: true, until: '20:00' });
  assert.deepEqual(openState(hours, new Date('2027-02-22T19:30:00Z')), { open: false, day: 3, from: '10:00' });
  assert.deepEqual(openState(hours, new Date('2027-07-05T18:30:00Z')), { open: false, day: 3, from: '10:00' });
});
