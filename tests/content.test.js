import { test } from 'node:test';
import assert from 'node:assert/strict';
import { steps } from '../content/steps.js';

// PB-03: every guide has the same sections, at least one official https source,
// and either a verification date or the draft marker (null).
const REQUIRED_TEXT = ['what', 'who', 'where', 'cost', 'time'];

test('Sprint 1 content covers the three urgent procedures', () => {
  assert.deepEqual(
    steps.map((s) => s.id).sort(),
    ['codice-fiscale', 'declaration-of-presence', 'permesso-di-soggiorno'],
  );
});

test('step ids are unique and every requirement points to an existing step', () => {
  const ids = steps.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const step of steps) {
    for (const req of step.requires) assert.ok(ids.includes(req), `${step.id} requires unknown ${req}`);
  }
});

for (const step of steps) {
  test(`guide "${step.id}" has every required section`, () => {
    assert.ok(step.title && step.deadline, 'title and deadline');
    assert.ok(['before-arrival', 'after-arrival'].includes(step.phase), 'phase');
    for (const key of REQUIRED_TEXT) {
      assert.equal(typeof step.guide[key], 'string', key);
      assert.ok(step.guide[key].trim().length > 0, `${key} is filled in`);
    }
    assert.ok(step.guide.steps.length >= 2, 'steps');
    assert.ok(step.guide.documents.length >= 1, 'documents');
  });

  test(`guide "${step.id}" links to at least one official https source`, () => {
    assert.ok(step.guide.sources.length >= 1);
    for (const source of step.guide.sources) {
      assert.match(source.url, /^https:\/\//);
      assert.ok(source.label);
    }
  });

  test(`guide "${step.id}" has a valid last-verified date or is marked draft`, () => {
    const v = step.guide.lastVerified;
    assert.ok(v === null || /^\d{4}-\d{2}-\d{2}$/.test(v));
  });
}
