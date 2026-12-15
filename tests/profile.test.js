import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateProfile, profileFromForm, loadProfile, saveProfile } from '../src/profile.js';

const good = { citizenship: 'non-eu', programme: 'degree', longStay: true, arrivalDate: '2027-02-20' };

function memoryStorage() {
  const data = new Map();
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
    dump: () => Object.fromEntries(data),
  };
}

test('a complete profile is valid', () => {
  assert.deepEqual(validateProfile(good), { valid: true, errors: {} });
});

test('every one of the four answers is required (PB-02)', () => {
  const { valid, errors } = validateProfile({});
  assert.equal(valid, false);
  assert.deepEqual(Object.keys(errors).sort(), ['arrivalDate', 'citizenship', 'longStay', 'programme']);
});

test('an impossible date is rejected', () => {
  assert.equal(validateProfile({ ...good, arrivalDate: '2027-02-30' }).valid, false);
  assert.equal(validateProfile({ ...good, arrivalDate: '20-02-2027' }).valid, false);
});

test('form values are converted, including the yes/no stay answer', () => {
  assert.deepEqual(
    profileFromForm({ citizenship: 'eu', programme: 'exchange', longStay: 'no', arrivalDate: '2027-03-01' }),
    { citizenship: 'eu', programme: 'exchange', longStay: false, arrivalDate: '2027-03-01' },
  );
  assert.equal(profileFromForm({}).longStay, undefined);
});

test('only the four answers are stored: no name, passport number or other data', () => {
  const storage = memoryStorage();
  saveProfile(storage, { ...good, name: 'Jane', passport: 'X123' });
  const stored = JSON.parse(Object.values(storage.dump())[0]);
  assert.deepEqual(Object.keys(stored).sort(), ['arrivalDate', 'citizenship', 'longStay', 'programme']);
});

test('a saved profile can be loaded and edited later', () => {
  const storage = memoryStorage();
  saveProfile(storage, good);
  assert.deepEqual(loadProfile(storage), good);
  saveProfile(storage, { ...good, longStay: false });
  assert.equal(loadProfile(storage).longStay, false);
});

test('invalid or corrupted stored data is ignored', () => {
  const storage = memoryStorage();
  assert.equal(loadProfile(storage), null);
  storage.setItem('ankora.profile.v1', '{not json');
  assert.equal(loadProfile(storage), null);
  assert.throws(() => saveProfile(storage, {}), /invalid/);
});
