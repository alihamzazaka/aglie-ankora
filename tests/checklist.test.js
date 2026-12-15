import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildChecklist, orderSteps, appliesTo } from '../src/checklist.js';
import { steps } from '../content/steps.js';

const ids = (list) => list.map((s) => s.id);
const profile = (citizenship, programme, longStay) => ({ citizenship, programme, longStay, arrivalDate: '2027-02-20' });

// PB-04 acceptance criteria, for every profile combination (2 x 2 x 2 = 8).
const expected = {
  'non-eu|true': ['codice-fiscale', 'permesso-di-soggiorno'],
  'non-eu|false': ['codice-fiscale', 'declaration-of-presence'],
  'eu|true': ['codice-fiscale'],
  'eu|false': ['codice-fiscale'],
};

for (const citizenship of ['eu', 'non-eu']) {
  for (const programme of ['degree', 'exchange']) {
    for (const longStay of [true, false]) {
      test(`checklist for ${citizenship}, ${programme}, longStay=${longStay}`, () => {
        const result = ids(buildChecklist(profile(citizenship, programme, longStay), steps));
        assert.deepEqual(result, expected[`${citizenship}|${longStay}`]);
      });
    }
  }
}

test('non-EU student staying over 90 days sees the permesso, not the declaration', () => {
  const result = ids(buildChecklist(profile('non-eu', 'degree', true), steps));
  assert.ok(result.includes('permesso-di-soggiorno'));
  assert.ok(!result.includes('declaration-of-presence'));
});

test('EU student sees neither permesso nor declaration of presence', () => {
  const result = ids(buildChecklist(profile('eu', 'degree', true), steps));
  assert.ok(!result.includes('permesso-di-soggiorno'));
  assert.ok(!result.includes('declaration-of-presence'));
});

test('codice fiscale is always the first step', () => {
  for (const c of ['eu', 'non-eu']) {
    for (const s of [true, false]) {
      assert.equal(buildChecklist(profile(c, 'degree', s), steps)[0].id, 'codice-fiscale');
    }
  }
});

const mk = (id, extra = {}) => ({
  id, title: id, phase: 'after-arrival', order: 1, requires: [], appliesTo: {}, ...extra,
});

test('a step always comes after the steps it requires, even with a lower order number', () => {
  const list = [mk('b', { order: 1, requires: ['a'] }), mk('a', { order: 5 })];
  assert.deepEqual(ids(orderSteps(list)), ['a', 'b']);
});

test('before-arrival steps come before after-arrival steps when both are ready', () => {
  const list = [mk('late', { order: 1 }), mk('early', { order: 9, phase: 'before-arrival' })];
  assert.deepEqual(ids(orderSteps(list)), ['early', 'late']);
});

test('a requirement that does not apply to the profile does not block a step', () => {
  const list = [mk('x', { requires: ['not-in-list'] })];
  assert.deepEqual(ids(orderSteps(list)), ['x']);
});

test('circular requirements are reported instead of looping forever', () => {
  const list = [mk('a', { requires: ['b'] }), mk('b', { requires: ['a'] })];
  assert.throws(() => orderSteps(list), /Circular/);
});

test('appliesTo treats a missing rule as "applies to everyone"', () => {
  assert.equal(appliesTo(mk('any'), profile('eu', 'degree', true)), true);
});
