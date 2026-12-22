import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildChecklist, orderSteps, appliesTo } from '../src/checklist.js';
import { steps } from '../content/steps.js';

const ids = (list) => list.map((s) => s.id);
const profile = (citizenship, programme, longStay) => ({ citizenship, programme, longStay, arrivalDate: '2027-02-20' });

// PB-04: the full journey for every profile combination (2 x 2 x 2 = 8).
const expected = {
  'eu|degree|true': ['codice-fiscale', 'housing', 'health-eu', 'phone', 'enrolment', 'residence-eu', 'transport', 'bank'],
  'eu|degree|false': ['codice-fiscale', 'housing', 'health-eu', 'phone', 'enrolment', 'transport'],
  'eu|exchange|true': ['codice-fiscale', 'health-eu', 'phone', 'residence-eu', 'transport', 'bank'],
  'eu|exchange|false': ['codice-fiscale', 'health-eu', 'phone', 'transport'],
  'non-eu|degree|true': ['codice-fiscale', 'housing', 'health-non-eu', 'phone', 'permesso-di-soggiorno', 'enrolment', 'questura', 'residence-non-eu', 'transport', 'bank'],
  'non-eu|degree|false': ['codice-fiscale', 'housing', 'phone', 'declaration-of-presence', 'enrolment', 'transport'],
  'non-eu|exchange|true': ['codice-fiscale', 'health-non-eu', 'phone', 'permesso-di-soggiorno', 'questura', 'residence-non-eu', 'transport', 'bank'],
  'non-eu|exchange|false': ['codice-fiscale', 'phone', 'declaration-of-presence', 'transport'],
};

for (const [key, list] of Object.entries(expected)) {
  const [citizenship, programme, long] = key.split('|');
  test(`journey for ${key}`, () => {
    assert.deepEqual(ids(buildChecklist(profile(citizenship, programme, long === 'true'), steps)), list);
  });
}

const mk = (id, extra = {}) => ({ id, phase: 'after-arrival', order: 1, requires: [], appliesTo: {}, ...extra });

test('a step always comes after the steps it requires, even with a lower order number', () => {
  assert.deepEqual(ids(orderSteps([mk('b', { requires: ['a'] }), mk('a', { order: 5 })])), ['a', 'b']);
});
test('earlier phases come first', () => {
  assert.deepEqual(ids(orderSteps([mk('late'), mk('early', { order: 9, phase: 'before-arrival' })])), ['early', 'late']);
});
test('a requirement that does not apply to the profile does not block a step', () => {
  assert.deepEqual(ids(orderSteps([mk('x', { requires: ['not-in-list'] })])), ['x']);
});
test('circular requirements are reported instead of looping forever', () => {
  assert.throws(() => orderSteps([mk('a', { requires: ['b'] }), mk('b', { requires: ['a'] })]), /Circular/);
});
test('a step without a rule applies to everyone', () => {
  assert.equal(appliesTo(mk('any'), profile('eu', 'degree', true)), true);
});
