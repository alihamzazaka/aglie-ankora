import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addWorkingDays, addMonths, easterSunday, isWorkingDay, dueInfo, daysBetween } from '../src/deadlines.js';
import { steps } from '../content/steps.js';

const step = (id) => steps.find((s) => s.id === id);
const arriving = (arrivalDate) => ({ arrivalDate });

test('weekends do not count as working days', () => {
  // Saturday 20 February 2027: day 1 is Monday 22, day 8 is Wednesday 3 March.
  assert.equal(addWorkingDays('2027-02-20', 8), '2027-03-03');
});
test('Italian public holidays do not count, including Easter Monday', () => {
  assert.equal(easterSunday(2027), '2027-03-28');
  assert.equal(isWorkingDay('2027-03-29'), false);
  assert.equal(addWorkingDays('2027-03-25', 2), '2027-03-30');
  assert.equal(addWorkingDays('2026-12-23', 2), '2026-12-28');
  assert.equal(isWorkingDay('2027-01-06'), false);
});
test('4 October is a holiday from 2026 only', () => {
  assert.equal(isWorkingDay('2027-10-04'), false);
  assert.equal(isWorkingDay('2024-10-04'), true);
});
test('months are added without overflowing short months', () => {
  assert.equal(addMonths('2026-10-31', 4), '2027-02-28');
  assert.equal(addMonths('2027-02-20', 4), '2027-06-20');
});
test('day differences are not affected by daylight saving time', () => {
  assert.equal(daysBetween('2027-03-27', '2027-03-29'), 2);
});
test('permit deadline moves from upcoming to soon to overdue', () => {
  const at = (today) => dueInfo(step('permesso-di-soggiorno'), arriving('2027-02-20'), today);
  assert.deepEqual(at('2027-02-20'), { date: '2027-03-03', daysLeft: 11, status: 'upcoming' });
  assert.equal(at('2027-02-28').status, 'soon');
  assert.equal(at('2027-03-03').daysLeft, 0);
  assert.equal(at('2027-03-04').status, 'overdue');
});
test('changing the arrival date recalculates the deadline', () => {
  assert.equal(dueInfo(step('permesso-di-soggiorno'), arriving('2027-02-22'), '2027-02-22').date, '2027-03-04');
});
test('short stays use 8 calendar days', () => {
  assert.equal(dueInfo(step('declaration-of-presence'), arriving('2027-02-20'), '2027-02-20').date, '2027-02-28');
});
test('EU temporary residence opens after four months', () => {
  assert.equal(dueInfo(step('residence-eu'), arriving('2027-02-20'), '2027-03-01').status, 'opens');
  assert.equal(dueInfo(step('residence-eu'), arriving('2027-02-20'), '2027-06-20').status, 'open');
});
test('housing shows the account deadline, then the application window, then nothing', () => {
  const at = (today) => dueInfo(step('housing'), arriving('2027-02-20'), today);
  assert.equal(at('2026-12-15').date, '2026-12-21');
  assert.deepEqual([at('2026-12-22').status, at('2026-12-22').date], ['opens', '2027-01-11']);
  assert.deepEqual([at('2027-01-20').status, at('2027-01-20').date], ['soon', '2027-01-22']);
  assert.equal(at('2027-01-23'), null);
});
test('steps without a date return null', () => {
  assert.equal(dueInfo(step('codice-fiscale'), arriving('2027-02-20'), '2027-02-20'), null);
});
