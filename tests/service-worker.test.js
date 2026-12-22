import { test } from 'node:test';
import assert from 'node:assert/strict';
import { serviceWorker } from '../scripts/service-worker.js';

// Runs the generated service worker against fake caches for a given scope and returns the cache names left.
async function activate(scope, existing) {
  const names = new Set(existing);
  const handlers = {};
  const self = { registration: { scope }, addEventListener: (type, fn) => { handlers[type] = fn; }, skipWaiting() {}, clients: { claim() {} } };
  const caches = {
    keys: async () => [...names],
    delete: async (k) => names.delete(k),
    open: async (k) => { names.add(k); return { addAll: async () => {}, match: async () => undefined }; },
  };
  new Function('self', 'caches', 'location', serviceWorker('new', ['index.html']))(self, caches, new URL(scope));
  let done;
  handlers.activate({ waitUntil: (p) => { done = p; } });
  await done;
  return [...names].sort();
}

const MAIN = 'https://example.org/app/';
const PREVIEW = 'https://example.org/app/sprint-2/';

test('updating the main site keeps the preview\'s offline cache', async () => {
  const left = await activate(MAIN, [`ankora-${MAIN}-old`, `ankora-${PREVIEW}-old`]);
  assert.deepEqual(left, [`ankora-${PREVIEW}-old`]);
});

test('updating the preview keeps the main site\'s offline cache', async () => {
  const left = await activate(PREVIEW, [`ankora-${MAIN}-new`, `ankora-${PREVIEW}-old`]);
  assert.deepEqual(left, [`ankora-${MAIN}-new`]);
});

test('caches from the old naming are removed', async () => {
  assert.deepEqual(await activate(MAIN, ['ankora-0123456789ab']), []);
});
