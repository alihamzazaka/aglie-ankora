// Personalised checklist (PB-04).
// Which step applies to whom is defined in the content data (`appliesTo`), not here.

const PHASE_RANK = { 'before-arrival': 0, 'after-arrival': 1 };

export function appliesTo(step, profile) {
  const rule = step.appliesTo || {};
  return Object.entries(rule).every(([field, allowed]) => allowed.includes(profile[field]));
}

// Orders steps so that every step comes after the steps it requires.
// Among steps that are ready, earlier phase first, then the `order` number, then title.
export function orderSteps(selected) {
  const byId = new Map(selected.map((step) => [step.id, step]));
  const remaining = new Set(selected.map((step) => step.id));
  const done = new Set();
  const result = [];
  const compare = (a, b) =>
    PHASE_RANK[a.phase] - PHASE_RANK[b.phase] || a.order - b.order || a.title.localeCompare(b.title);

  while (remaining.size > 0) {
    // A requirement that does not apply to this profile does not block the step.
    const ready = [...remaining]
      .map((id) => byId.get(id))
      .filter((step) => step.requires.every((req) => done.has(req) || !byId.has(req)))
      .sort(compare);
    if (ready.length === 0) {
      throw new Error(`Circular step requirements: ${[...remaining].join(', ')}`);
    }
    const next = ready[0];
    result.push(next);
    done.add(next.id);
    remaining.delete(next.id);
  }
  return result;
}

export function buildChecklist(profile, steps) {
  return orderSteps(steps.filter((step) => appliesTo(step, profile)));
}

export const PHASE_LABEL = {
  'before-arrival': 'Before arrival',
  'after-arrival': 'After arrival',
};
