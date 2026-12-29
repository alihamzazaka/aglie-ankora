// Progress saved in the browser (PB-06): finished steps, ticked sub-steps and packed documents.
// Nothing leaves the device.
const KEY = 'ankora.progress.v1';
const empty = () => ({ done: [], sub: {}, docs: [] });
const strings = (list) => (Array.isArray(list) ? list.filter((x) => typeof x === 'string') : []);

export function loadProgress(storage) {
  try {
    const raw = JSON.parse(storage.getItem(KEY));
    if (!raw || typeof raw !== 'object') return empty();
    const sub = {};
    for (const [id, list] of Object.entries(raw.sub || {})) {
      if (Array.isArray(list)) sub[id] = list.filter(Number.isInteger);
    }
    return { done: strings(raw.done), sub, docs: strings(raw.docs) };
  } catch {
    return empty();
  }
}

export const saveProgress = (storage, progress) => storage.setItem(KEY, JSON.stringify(progress));

const toggled = (list, item) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

export const toggleDone = (p, id) => ({ ...p, done: toggled(p.done, id) });
export const toggleDoc = (p, id) => ({ ...p, docs: toggled(p.docs, id) });
export const toggleSub = (p, id, index) => ({ ...p, sub: { ...p.sub, [id]: toggled(p.sub[id] || [], index) } });

// Only required steps count towards progress; recommended ones are a bonus.
export function summary(list, progress) {
  const required = list.filter((s) => !s.optional);
  const done = required.filter((s) => progress.done.includes(s.id)).length;
  return { done, total: required.length, ratio: required.length ? done / required.length : 0 };
}

// Each document once, with the steps that need it (PB-10).
export function documentList(list) {
  const map = new Map();
  for (const step of list) {
    for (const id of step.guide.documents) map.set(id, [...(map.get(id) || []), step]);
  }
  return [...map].map(([id, neededFor]) => ({ id, neededFor }));
}

export function costTotal(list) {
  const cents = list.filter((s) => !s.optional).flatMap((s) => s.guide.costs)
    .reduce((sum, c) => sum + Math.round(c.amount * 100), 0);
  return cents / 100;
}

// Everything Ankora keeps, all in this browser only. The privacy page (PB-14) is built from this list.
export const STORED = [
  { key: 'ankora.profile.v1', text: 'privacyProfile' },
  { key: 'ankora.progress.v1', text: 'privacyProgress' },
  { key: 'ankora.lang', text: 'privacyLang' },
];

// True when there are answers or progress to delete. A visitor can tick tasks in a guide without a profile,
// so this does not depend on the profile. The language choice alone is not counted.
export function hasSavedData(storage) {
  return STORED.filter((s) => s.key !== 'ankora.lang').some((s) => storage.getItem(s.key) !== null);
}

export function clearAll(storage) {
  const keys = [];
  for (let i = 0; i < storage.length; i += 1) keys.push(storage.key(i));
  keys.filter((k) => k.startsWith('ankora.')).forEach((k) => storage.removeItem(k));
}
