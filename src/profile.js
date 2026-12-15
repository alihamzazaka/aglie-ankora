// Onboarding profile (PB-02): the four answers that decide which steps apply.
// Deliberately no name, passport number or documents (GDPR: collect only what is needed).

export const QUESTIONS = {
  citizenship: ['eu', 'non-eu'],
  programme: ['degree', 'exchange'],
  longStay: [true, false],
};

const STORAGE_KEY = 'ankora.profile.v1';

function isValidIsoDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// Returns { valid, errors } where errors maps a field name to a message for the user.
export function validateProfile(profile = {}) {
  const errors = {};
  if (!QUESTIONS.citizenship.includes(profile.citizenship)) {
    errors.citizenship = 'Please choose EU or non-EU citizenship.';
  }
  if (!QUESTIONS.programme.includes(profile.programme)) {
    errors.programme = 'Please choose degree or exchange programme.';
  }
  if (!QUESTIONS.longStay.includes(profile.longStay)) {
    errors.longStay = 'Please tell us whether you stay longer than 90 days.';
  }
  if (!isValidIsoDate(profile.arrivalDate)) {
    errors.arrivalDate = 'Please enter your (planned) arrival date.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

// Turns raw form values (strings) into a profile object. Unknown fields are dropped.
export function profileFromForm(values) {
  const longStay = values.longStay === 'yes' ? true : values.longStay === 'no' ? false : undefined;
  return {
    citizenship: values.citizenship || undefined,
    programme: values.programme || undefined,
    longStay,
    arrivalDate: values.arrivalDate || undefined,
  };
}

export function loadProfile(storage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const profile = JSON.parse(raw);
    return validateProfile(profile).valid ? profile : null;
  } catch {
    return null;
  }
}

export function saveProfile(storage, profile) {
  const { valid } = validateProfile(profile);
  if (!valid) throw new Error('Refusing to save an invalid profile');
  const { citizenship, programme, longStay, arrivalDate } = profile;
  storage.setItem(STORAGE_KEY, JSON.stringify({ citizenship, programme, longStay, arrivalDate }));
}
