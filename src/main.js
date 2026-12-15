import { steps } from '../content/steps.js';
import { buildChecklist, PHASE_LABEL } from './checklist.js';
import { loadProfile, saveProfile, validateProfile, profileFromForm } from './profile.js';

const app = document.getElementById('app');

// Small DOM helper: builds elements without innerHTML, so content is never parsed as HTML.
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'className') node.className = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

function render(...nodes) {
  app.replaceChildren(...nodes);
  const heading = app.querySelector('h1');
  if (heading) {
    heading.setAttribute('tabindex', '-1');
    heading.focus();
  }
  window.scrollTo(0, 0);
}

const LABELS = {
  citizenship: { eu: 'EU / EEA / Swiss citizen', 'non-eu': 'Non-EU citizen' },
  programme: { degree: 'Degree programme', exchange: 'Exchange or visiting programme' },
  longStay: { true: 'Staying more than 90 days', false: 'Staying 90 days or less' },
};

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}

// --- Views -----------------------------------------------------------------

function homeView() {
  const profile = loadProfile(localStorage);
  render(
    el('h1', {}, 'Welcome to Ankora'),
    el('p', { className: 'lead' },
      'Your arrival checklist for studying at unibz: the steps that apply to you, in the right order, with what to bring.'),
    profile
      ? el('p', {}, el('a', { href: '#/checklist', className: 'button' }, 'Continue to my checklist'))
      : el('p', {}, el('a', { href: '#/profile', className: 'button' }, 'Start')),
    el('p', { className: 'muted' }, 'Takes about one minute. We do not ask for your name or passport number.'),
  );
}

function radioGroup(name, legend, options, current, error) {
  const errorId = `${name}-error`;
  return el('fieldset', { className: error ? 'field has-error' : 'field', 'aria-describedby': error ? errorId : null },
    el('legend', {}, legend),
    options.map(([value, label]) =>
      el('label', { className: 'choice' },
        el('input', { type: 'radio', name, value, checked: current === value }),
        ' ', label)),
    error ? el('p', { className: 'error', id: errorId }, error) : null,
  );
}

function profileView(values = null, errors = {}) {
  const saved = loadProfile(localStorage);
  const v = values || (saved
    ? { ...saved, longStay: saved.longStay ? 'yes' : 'no' }
    : {});

  const form = el('form', { novalidate: true, onsubmit: onProfileSubmit },
    radioGroup('citizenship', 'What is your citizenship?',
      [['eu', LABELS.citizenship.eu], ['non-eu', LABELS.citizenship['non-eu']]], v.citizenship, errors.citizenship),
    radioGroup('programme', 'What are you coming to study?',
      [['degree', LABELS.programme.degree], ['exchange', LABELS.programme.exchange]], v.programme, errors.programme),
    radioGroup('longStay', 'Will you stay in Italy for more than 90 days?',
      [['yes', 'Yes, more than 90 days'], ['no', 'No, 90 days or less']], v.longStay, errors.longStay),
    el('div', { className: errors.arrivalDate ? 'field has-error' : 'field' },
      el('label', { for: 'arrivalDate', className: 'legend' }, 'When do you arrive (or when did you arrive) in Bolzano?'),
      el('input', {
        type: 'date', id: 'arrivalDate', name: 'arrivalDate', value: v.arrivalDate || '',
        'aria-describedby': errors.arrivalDate ? 'arrivalDate-error' : null,
      }),
      errors.arrivalDate ? el('p', { className: 'error', id: 'arrivalDate-error' }, errors.arrivalDate) : null,
    ),
    el('button', { type: 'submit', className: 'button' }, saved ? 'Update my checklist' : 'Show my checklist'),
  );

  render(
    el('p', {}, el('a', { href: '#/' }, '← Back')),
    el('h1', {}, saved ? 'Edit your answers' : 'Tell us about your situation'),
    el('p', { className: 'muted' }, 'Four questions. Ankora only shows the steps that apply to you.'),
    Object.keys(errors).length
      ? el('p', { className: 'error-summary', role: 'alert' }, 'Please answer all questions marked below.')
      : null,
    form,
  );
}

function onProfileSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const values = Object.fromEntries(data.entries());
  const profile = profileFromForm(values);
  const { valid, errors } = validateProfile(profile);
  if (!valid) {
    profileView(values, errors);
    return;
  }
  saveProfile(localStorage, profile);
  location.hash = '#/checklist';
}

function checklistView() {
  const profile = loadProfile(localStorage);
  if (!profile) {
    location.hash = '#/profile';
    return;
  }
  const list = buildChecklist(profile, steps);
  render(
    el('h1', {}, 'Your arrival checklist'),
    el('p', { className: 'profile-summary' },
      `${LABELS.citizenship[profile.citizenship]} · ${LABELS.programme[profile.programme]} · ` +
      `${LABELS.longStay[profile.longStay]} · Arrival ${formatDate(profile.arrivalDate)} `,
      el('a', { href: '#/profile' }, 'Edit answers')),
    el('ol', { className: 'checklist' },
      list.map((step) =>
        el('li', {},
          el('a', { href: `#/step/${step.id}`, className: 'step-link' },
            el('span', { className: `phase phase-${step.phase}` }, PHASE_LABEL[step.phase]),
            el('span', { className: 'step-title' }, step.title),
            el('span', { className: 'step-deadline' }, step.deadline))))),
    el('p', { className: 'muted' },
      'More steps (residence registration, health coverage, completing enrolment, bank and phone) are being added.'),
  );
}

function section(title, ...content) {
  return el('section', { className: 'guide-section' }, el('h2', {}, title), ...content);
}

function stepView(id) {
  const step = steps.find((s) => s.id === id);
  if (!step) {
    render(el('h1', {}, 'Step not found'), el('p', {}, el('a', { href: '#/checklist' }, 'Back to my checklist')));
    return;
  }
  const g = step.guide;
  render(
    el('p', {}, el('a', { href: '#/checklist' }, '← Back to my checklist')),
    el('h1', {}, step.title),
    el('p', { className: 'deadline-box' }, el('strong', {}, 'When: '), step.deadline),
    section('What it is', el('p', {}, g.what)),
    section('Who needs it', el('p', {}, g.who)),
    section('Where to go', el('p', {}, g.where)),
    section('Steps', el('ol', {}, g.steps.map((s) => el('li', {}, s)))),
    section('Documents to bring', el('ul', {}, g.documents.map((d) => el('li', {}, d)))),
    section('Cost', el('p', {}, g.cost)),
    section('How long it takes', el('p', {}, g.time)),
    g.note ? el('p', { className: 'note' }, el('strong', {}, 'Note: '), g.note) : null,
    section('Official sources',
      el('ul', {}, g.sources.map((s) =>
        el('li', {}, el('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, s.label, ' ↗'))))),
    el('p', { className: g.lastVerified ? 'verified' : 'unverified' },
      g.lastVerified
        ? `Last verified: ${formatDate(g.lastVerified)}`
        : 'Draft: not yet verified by the Ankora team. Check the official sources.'),
    el('p', { className: 'disclaimer' },
      'Guidance only, not legal advice. Rules are set by public authorities and can change; the official sources above are authoritative.'),
  );
}

// --- Router ----------------------------------------------------------------

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const [, page, param] = hash.split('/');
  if (page === 'profile') profileView();
  else if (page === 'checklist') checklistView();
  else if (page === 'step' && param) stepView(decodeURIComponent(param));
  else homeView();
}

window.addEventListener('hashchange', route);
route();
