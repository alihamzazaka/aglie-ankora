// Personalised checklist (PB-04).
// Which step applies to whom is defined in the content data (`appliesTo`), not here.

export const PHASES = ['before-arrival', 'after-arrival', 'settling'];

export function appliesTo(step, profile) {
  return Object.entries(step.appliesTo || {}).every(([field, allowed]) => allowed.includes(profile[field]));
}

// Orders steps so that every step comes after the steps it requires.
// Among steps that are ready, earlier phase first, then the `order` number, then the id.
export function orderSteps(selected) {
  const ids = new Set(selected.map((step) => step.id));
  const done = new Set();
  const result = [];
  let remaining = [...selected].sort(
    (a, b) => PHASES.indexOf(a.phase) - PHASES.indexOf(b.phase) || a.order - b.order || a.id.localeCompare(b.id));

  while (remaining.length > 0) {
    // A requirement that does not apply to this profile does not block the step.
    const next = remaining.find((step) => step.requires.every((req) => done.has(req) || !ids.has(req)));
    if (!next) throw new Error(`Circular step requirements: ${remaining.map((s) => s.id).join(', ')}`);
    result.push(next);
    done.add(next.id);
    remaining = remaining.filter((step) => step !== next);
  }
  return result;
}

export const buildChecklist = (profile, steps) => orderSteps(steps.filter((step) => appliesTo(step, profile)));
