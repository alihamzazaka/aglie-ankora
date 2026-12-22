import { steps } from '../content/steps.js';
import { documents } from '../content/documents.js';
import { places, cities, campusEmergency, EXCHANGE_EMAIL } from '../content/places.js';
import { reportUrl } from './report.js';
import { placesFor, pinUrl, directionsUrl, weeklyHours } from './offices.js';
import { buildChecklist, PHASES } from './checklist.js';
import { loadProfile, saveProfile } from './profile.js';
import { loadProgress, saveProgress, toggleDone, toggleDoc, toggleSub, summary, documentList, costTotal, clearAll, STORED, hasSavedData } from './store.js';
import { phraseGroups } from '../content/phrases.js';
import { dueInfo, todayIso, addWorkingDays, isWorkingDay, addDays, daysBetween } from './deadlines.js';
import { toIcs, calendarDates } from './calendar.js';
import { openState } from './hours.js';
import { buildIndex, search } from './search.js';
import { LANGUAGES, loadLanguage, saveLanguage, translator } from './i18n.js';
import { createScene } from './scene.js';
import { el, icon } from './dom.js';
import { stamp, celebrate } from './stamps.js';

const app = document.getElementById('app');
let tr = translator(loadLanguage(localStorage));
const t = (...args) => tr.t(...args);
const pick = (text) => tr.pick(text);
let scene = null;
let sceneKey = '';

const getProfile = () => loadProfile(localStorage);
const getProgress = () => loadProgress(localStorage);
const getJourney = (profile) => buildChecklist(profile, steps);

// --- Rendering ---------------------------------------------------------------

// Reuses the scene while the student stays on the same page, so the cabin glides instead of jumping.
function useScene(key, options) {
  if (sceneKey !== key) {
    scene?.destroy();
    scene = createScene(options);
    sceneKey = key;
  }
  return scene;
}

function show(view, { page, enter = true, withScene = false }) {
  if (!withScene) { scene?.destroy(); scene = null; sceneKey = ''; }
  const focusId = document.activeElement?.id;
  document.body.dataset.page = page;
  app.className = enter ? 'enter' : '';
  app.replaceChildren(...[view].flat());
  renderChrome(page);
  if (enter) {
    window.scrollTo(0, 0);
    const heading = app.querySelector('h1');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll: true });
  } else if (focusId) {
    document.getElementById(focusId)?.focus({ preventScroll: true });
  }
}

function renderChrome(page) {
  document.documentElement.lang = tr.lang;
  document.title = t('pageTitle');
  document.getElementById('skip').textContent = t('skip');
  const hasProfile = Boolean(getProfile());

  const link = (href, name, iconName, active) =>
    el('a', { href, 'aria-current': active ? 'page' : null }, icon(iconName), el('span', {}, name));
  document.getElementById('nav').replaceChildren(
    ...(hasProfile ? [
      link('#/checklist', t('navTrip'), 'trip', page === 'checklist' || page === 'step'),
      link('#/documents', t('navDocuments'), 'folder', page === 'documents'),
    ] : []),
    link('#/phrases', t('navPhrases'), 'chat', page === 'phrases'),
    link('#/help', t('navHelp'), 'help', page === 'help'),
    el('button', { type: 'button', id: 'open-search', onclick: openSearch }, icon('search'), el('span', {}, t('navSearch'))),
  );

  const names = { it: 'Italiano', de: 'Deutsch', en: 'English' };
  const languages = document.getElementById('languages');
  languages.setAttribute('aria-label', t('language'));
  languages.replaceChildren(...LANGUAGES.map((lang) => el('button', {
    type: 'button', id: `lang-${lang}`, lang, 'aria-pressed': String(lang === tr.lang), 'aria-label': names[lang], title: names[lang],
    onclick: () => {
      saveLanguage(localStorage, lang);
      tr = translator(lang);
      route({ enter: false });
    },
  }, lang.toUpperCase())));

  const canDelete = hasSavedData(localStorage);
  const footer = document.getElementById('footer');
  footer.replaceChildren(
    el('p', {}, t('disclaimer')),
    el('p', {}, t('privacy'), ' ', el('a', { href: '#/privacy' }, t('privacyLink')), canDelete ? ' · ' : null, canDelete
      ? el('button', { type: 'button', class: 'link', id: 'delete-data', onclick: askDelete }, t('deleteData')) : null),
  );
}

function askDelete(event) {
  const button = event.currentTarget;
  const cancel = el('button', { type: 'button', class: 'link', onclick: () => route({ enter: false }) }, t('cancel'));
  button.replaceWith(el('span', { class: 'confirm', role: 'group' }, el('strong', {}, t('deleteConfirm')), ' ',
    el('button', { type: 'button', class: 'link danger', onclick: () => {
      const { lang } = tr;
      clearAll(localStorage);
      saveLanguage(localStorage, lang);
      if (location.hash === '#/') route(); else location.hash = '#/';
    } }, t('deleteYes')), ' ', cancel));
  cancel.focus();
}

// --- Shared parts ------------------------------------------------------------

// The step that was just finished, so only its postmark is thumped on.
let fresh = null;
function toggleStep(id) {
  const finishing = !getProgress().done.includes(id);
  fresh = finishing ? id : null;
  const before = summary(getJourney(getProfile()), getProgress());
  update((p) => toggleDone(p, id));
  const after = summary(getJourney(getProfile()), getProgress());
  if (finishing && after.done === after.total && before.done < before.total) celebrate();
  fresh = null;
}

const external = (href, label, className = 'link-out') =>
  el('a', { href, target: '_blank', rel: 'noopener noreferrer', class: className }, label, icon('external'), el('span', { class: 'sr' }, ` ${t('newTab')}`));

function countdown(due) {
  const n = Math.abs(due.daysLeft);
  if (due.status === 'overdue') return t('overdue', n);
  if (due.status === 'opens') return t('opensIn', n);
  if (due.status === 'open') return t('openNow');
  return t('daysLeft', n);
}
function dueDate(due) {
  if (due.until) return t('fromTo', tr.shortDate(due.date), tr.shortDate(due.until));
  return due.status === 'opens' || due.status === 'open' ? t('from', tr.date(due.date)) : t('by', tr.date(due.date));
}
const chip = (due) => el('span', { class: `chip chip-${due.status}` }, countdown(due));

function update(change) {
  saveProgress(localStorage, change(getProgress()));
  route({ enter: false });
}

// --- Home --------------------------------------------------------------------

// WCAG 2.2.2: the scene's clouds and cabin keep moving, so every page that shows it has a pause button.
function pauseButton(view) {
  const pause = el('button', { type: 'button', class: 'icon-button pause', id: 'pause', onclick: () => { view.togglePause(); label(); } });
  const label = () => {
    const text = t(view.isPaused() ? 'playScene' : 'pauseScene');
    pause.setAttribute('aria-label', text);
    pause.title = text;
    pause.replaceChildren(icon(view.isPaused() ? 'play' : 'pause'));
  };
  label();
  return pause;
}

function homeView({ enter }) {
  const profile = getProfile();
  const view = useScene('home', { loop: true, band: 280, drop: (w) => (w < 900 ? 0 : 195) });
  const start = (citizenship) => { draft = { citizenship }; question = 1; location.hash = '#/profile'; };
  show([el('div', { class: 'home', onpointermove: parallax },
    view.root,
    el('div', { class: 'home-copy' },
      el('h1', {}, t('homeTitle')),
      el('p', { class: 'lead' }, t('homeLead')),
      profile
        ? el('p', { class: 'home-actions' }, el('a', { href: '#/checklist', class: 'button', id: 'resume' }, t('resume'), icon('arrow')))
        : el('div', { class: 'home-start', role: 'group', 'aria-labelledby': 'start-label' },
          el('p', { id: 'start-label', class: 'question' }, t('homeQuestion')),
          el('div', { class: 'home-actions' },
            el('button', { type: 'button', class: 'button', id: 'start-non-eu', onclick: () => start('non-eu') }, t('nonEu')),
            el('button', { type: 'button', class: 'button button-light', id: 'start-eu', onclick: () => start('eu') }, t('eu'))),
          el('p', { class: 'small' }, t('homeNote')))),
    pauseButton(view)), stampsSection(), calculatorSection(), phrasesSection()],
  { page: 'home', enter, withScene: true });
}

// Every guide as a stamp: an overview that is also a way in.
function stampsSection() {
  return el('section', { class: 'band band-stamps' },
    el('h2', {}, t('stampsTitle')), el('p', { class: 'lead' }, t('stampsLead')),
    el('ul', { class: 'sheet' }, steps.map((step, i) => el('li', { style: { '--i': i } },
      el('a', { href: `#/step/${step.id}` }, stamp(step.id), el('span', {}, pick(step.title)))))));
}

// Shows which days count towards the permit deadline, one tile per day.
let arrivalGuess = null;
function calculatorSection() {
  const days = el('ol', { class: 'days' });
  const result = el('p', { class: 'calc-result', role: 'status' });
  const input = el('input', { type: 'date', id: 'calc', value: arrivalGuess || getProfile()?.arrivalDate || todayIso(), oninput: draw });
  function draw() {
    const arrival = input.value;
    if (!/^20\d\d-\d\d-\d\d$/.test(arrival)) return;
    arrivalGuess = arrival;
    const end = addWorkingDays(arrival, 8);
    let count = 0;
    days.replaceChildren(...Array.from({ length: daysBetween(arrival, end) + 1 }, (_, i) => {
      const date = addDays(arrival, i);
      const counts = i > 0 && isWorkingDay(date);
      if (counts) count += 1;
      return el('li', { class: i === 0 ? 'day is-arrival' : counts ? (date === end ? 'day is-last' : 'day') : 'day is-off', style: { '--i': i } },
        el('span', {}, tr.dayShort(date)), el('strong', {}, String(Number(date.slice(8)))), el('span', {}, i === 0 ? t('calcArrive') : counts ? `${count}/8` : t('calcOff')));
    }));
    result.textContent = t('calcResult', tr.dayDate(end));
  }
  draw();
  return el('section', { class: 'band band-calc' },
    el('div', { class: 'calc-copy' }, el('h2', {}, t('calcTitle')), el('p', { class: 'lead' }, t('calcLead')),
      el('label', { for: 'calc' }, t('calcLabel')), input),
    el('div', {}, days, result, el('a', { href: '#/step/permesso-di-soggiorno', class: 'button' }, t('openGuide'), icon('arrow'))));
}

function phrasesSection() {
  const office = phraseGroups[0].phrases;
  return el('section', { class: 'band band-phrases' },
    el('div', {}, el('h2', {}, t('phrasesTeaser')), el('p', { class: 'lead' }, t('phrasesTeaserLead')),
      el('a', { href: '#/phrases', class: 'button' }, t('phrasesAll'), icon('arrow'))),
    el('ul', { class: 'bubbles' }, phraseCard(office[0], 'it', 0), phraseCard(office[2], 'de', 1), phraseCard(office[4], 'it', 2)));
}

function parallax(event) {
  if (event.pointerType !== 'mouse') return;
  event.currentTarget.style.setProperty('--px', (event.clientX / innerWidth - 0.5).toFixed(3));
}

// --- Profile: one question at a time -------------------------------------------

let draft = null;
let question = 0;

const QUESTIONS = [
  { field: 'citizenship', title: 'qCitizenship', options: [['eu', 'eu', 'euHint'], ['non-eu', 'nonEu', 'nonEuHint']] },
  { field: 'programme', title: 'qProgramme', options: [['degree', 'degree', 'degreeHint'], ['exchange', 'exchange', 'exchangeHint']] },
  { field: 'longStay', title: 'qLongStay', options: [[true, 'long', 'longHint'], [false, 'short', 'shortHint']] },
  { field: 'arrivalDate', title: 'qArrival' },
];

function profileView({ enter, direction = 'forward', error = false } = {}) {
  if (!draft) { draft = { ...getProfile() }; question = 0; }
  const { field, title, options } = QUESTIONS[question];
  const last = question === QUESTIONS.length - 1;

  const move = (delta) => {
    question += delta;
    profileView({ enter: true, direction: delta > 0 ? 'forward' : 'backward' });
  };
  const submit = (event) => {
    event?.preventDefault();
    if (last) draft.arrivalDate = document.getElementById('arrivalDate').value || undefined;
    if (draft[field] === undefined) {
      profileView({ enter: false, error: true });
      document.querySelector('.choice input, #arrivalDate')?.focus();
      return;
    }
    if (!last) { move(1); return; }
    saveProfile(localStorage, draft);
    draft = null;
    question = 0;
    location.hash = '#/checklist';
  };

  const input = options
    ? el('div', { class: 'choices' }, options.map(([value, label, hint]) => el('label', { class: 'choice' },
      el('input', {
        type: 'radio', name: field, value: String(value), checked: draft[field] === value, 'aria-describedby': error ? 'error' : null,
        onchange: () => { draft[field] = value; document.getElementById('error')?.remove(); },
      }),
      el('span', { class: 'choice-text' }, el('strong', {}, t(label)), el('span', {}, t(hint))),
      el('span', { class: 'choice-mark' }, icon('check')))))
    : el('div', { class: 'date-field' },
      el('input', { type: 'date', id: 'arrivalDate', name: 'arrivalDate', value: draft.arrivalDate || '', onchange: (e) => { if (draft) draft.arrivalDate = e.target.value || undefined; }, 'aria-labelledby': 'question', 'aria-describedby': error ? 'hint error' : 'hint' }),
      el('p', { id: 'hint', class: 'small' }, t('qArrivalHint')));

  show(el('form', { class: `wizard wizard-${direction}`, novalidate: true, onsubmit: submit },
    el('div', { class: 'wizard-line', style: { '--at': question / (QUESTIONS.length - 1) }, 'aria-hidden': 'true' }, QUESTIONS.map((_, i) => el('i', { class: i <= question ? 'on' : '' })), el('b')),
    el('p', { class: 'small' }, t('questionOf', question + 1, QUESTIONS.length)),
    el('fieldset', {},
      el('legend', {}, el('h1', { id: 'question' }, t(title))),
      input,
      error ? el('p', { class: 'error', id: 'error', role: 'alert' }, t(last ? 'errorDate' : 'errorChoice')) : null),
    el('div', { class: 'wizard-actions' },
      question > 0
        ? el('button', { type: 'button', class: 'button button-quiet', id: 'wizard-back', onclick: () => move(-1) }, icon('back'), t('back'))
        : el('a', { href: getProfile() ? '#/checklist' : '#/', class: 'button button-quiet' }, icon('back'), t('back')),
      el('button', { type: 'submit', class: 'button', id: 'wizard-next' }, t(last ? 'showTrip' : 'next'), icon('arrow')))),
  { page: 'profile', enter });
}

// --- Journey -------------------------------------------------------------------

function journeyView({ enter }) {
  const profile = getProfile();
  if (!profile) { location.replace('#/profile'); return; }
  const progress = getProgress();
  const list = getJourney(profile);
  const today = todayIso();
  const { done, total, ratio } = summary(list, progress);
  const isDone = (s) => progress.done.includes(s.id);
  const next = list.find((s) => !s.optional && !isDone(s));
  const complete = !next;

  const view = useScene(`trip-${total}`, { stops: total, progress: 0, drop: () => 60 });
  requestAnimationFrame(() => requestAnimationFrame(() => view.setProgress(ratio)));

  const dated = list.filter((s) => !isDone(s)).map((step) => ({ step, due: dueInfo(step, profile, today) }))
    .filter(({ due }) => due && due.status !== 'open').sort((a, b) => a.due.date.localeCompare(b.due.date));
  const nextDue = next && dueInfo(next, profile, today);
  const total$ = costTotal(list);

  const item = (step) => {
    const due = isDone(step) ? null : dueInfo(step, profile, today);
    const finished = isDone(step);
    return el('li', { class: finished ? 'card is-done' : step === next ? 'card is-next' : 'card', style: { '--i': list.indexOf(step) } },
      stamp(step.id, { number: list.indexOf(step) + 1, done: finished, fresh: fresh === step.id }),
      el('a', { href: `#/step/${step.id}`, class: 'stop-link' },
        el('strong', { class: 'step-title' }, pick(step.title)),
        el('span', { class: 'stop-when' }, due ? dueDate(due) : pick(step.when)),
        due ? chip(due) : null),
      el('button', { type: 'button', class: 'tick', id: `tick-${step.id}`, 'aria-pressed': String(finished), 'aria-label': `${t(finished ? 'markUndone' : 'markDone')}: ${pick(step.title)}`,
        onclick: () => toggleStep(step.id) }, icon('check'), el('span', {}, t(finished ? 'markUndone' : 'markDone'))));
  };
  const phases = { 'before-arrival': 'phaseBefore', 'after-arrival': 'phaseAfter', settling: 'phaseSettling' };

  show([
    el('header', { class: complete ? 'trip-hero is-complete' : 'trip-hero' }, view.root, pauseButton(view),
      el('div', { class: 'trip-copy' },
        el('h1', {}, complete ? t('tripDone') : t('tripTitle')),
        el('p', { class: 'trip-progress', role: 'status' }, complete ? t('tripDoneText') : t('progress', done, total)))),
    el('div', { class: 'trip' },
      el('div', { class: 'trip-main' },
        PHASES.map((phase) => {
          const group = list.filter((s) => s.phase === phase);
          return group.length ? el('section', {}, el('h2', {}, t(phases[phase])), el('ol', { class: 'trail' }, group.map(item))) : null;
        })),
      el('aside', { class: 'trip-side' },
        next ? el('section', { class: 'next' },
          stamp(next.id),
          el('h2', {}, t('nextStop')),
          el('p', { class: 'next-title' }, pick(next.title)),
          el('p', {}, nextDue ? `${countdown(nextDue)}. ${dueDate(nextDue)}.` : `${pick(next.when)}.`),
          el('a', { href: `#/step/${next.id}`, class: 'button button-light' }, t('openGuide'), icon('arrow'))) : null,
        dated.length ? el('section', { class: 'dates' },
          el('h2', {}, t('dates')),
          el('ul', {}, dated.slice(0, 4).map(({ step, due }) => el('li', {},
            el('a', { href: `#/step/${step.id}` }, due.label ? pick(due.label) : pick(step.title)),
            el('span', {}, dueDate(due)), chip(due)))),
          el('button', { type: 'button', class: 'button button-quiet', id: 'calendar', onclick: () => downloadCalendar(dated) }, icon('calendar'), t('calendar'))) : null,
        profile.programme === 'exchange' ? el('p', { class: 'notice' }, t('exchangeNotice'), ' ', el('a', { href: `mailto:${EXCHANGE_EMAIL}` }, EXCHANGE_EMAIL)) : null,
        el('p', { class: 'costs' }, t('costs'), el('strong', {}, total$ ? tr.money(total$) : t('noCosts'))),
        el('p', { class: 'answers' },
          [t(profile.citizenship === 'eu' ? 'eu' : 'nonEu'), t(profile.programme), t(profile.longStay ? 'long' : 'short'), `${t('arrival')} ${tr.date(profile.arrivalDate)}`].join(', '),
          el('a', { href: '#/profile', id: 'edit' }, icon('edit'), t('editAnswers'))))),
  ], { page: 'checklist', enter, withScene: true });
}

function downloadCalendar(dated) {
  const base = location.href.split('#')[0];
  const ics = toIcs(dated.flatMap(({ step, due }) => calendarDates(due).map(({ date, kind }) => {
    const name = due.label ? pick(due.label) : pick(step.title);
    return {
      id: step.id, date,
      title: `Ankora: ${kind === 'opens' ? t('calendarOpens', name) : name}`,
      description: `${dueDate(due)}. ${pick(step.guide.where)}`,
      url: `${base}#/step/${step.id}`,
    };
  })));
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const link = el('a', { href: url, download: 'ankora.ics' });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// --- Guide ---------------------------------------------------------------------

function stepView({ enter }, id) {
  const step = steps.find((s) => s.id === id);
  if (!step) { notFoundView({ enter }); return; }
  const profile = getProfile();
  const progress = getProgress();
  const list = profile ? getJourney(profile) : [];
  const index = list.indexOf(step);
  const following = index >= 0 ? list[index + 1] : null;
  const due = profile ? dueInfo(step, profile, todayIso()) : null;
  const finished = progress.done.includes(id);
  const ticked = progress.sub[id] || [];
  const g = step.guide;
  const section = (title, name, ...content) => el('section', { class: `part part-${name}` }, el('h2', {}, t(title)), ...content);
  const sum = g.costs.reduce((a, c) => a + c.amount, 0);
  const offices = placesFor(step.id, places);

  show(el('article', { class: 'guide' },
    el('a', { href: profile ? '#/checklist' : '#/', class: 'back' }, icon('back'), t('backToTrip')),
    el('header', { class: 'guide-head' },
      stamp(step.id, { number: index >= 0 ? index + 1 : null, done: finished, fresh: fresh === id }),
      el('div', {}, el('h1', {}, pick(step.title)), el('p', { class: 'guide-what' }, pick(g.what)))),
    el('div', { class: 'guide-body' },
      el('div', { class: 'guide-main' },
        section('todo', 'todo', el('ol', { class: 'tasks' }, g.steps.map((s, i) => el('li', {},
          el('label', {}, el('input', { type: 'checkbox', id: `sub-${i}`, checked: ticked.includes(i), onchange: () => update((p) => toggleSub(p, id, i)) }), el('span', {}, pick(s))))))),
        g.actions.length ? el('p', { class: 'actions' }, g.actions.map((a, i) => external(pick(a.url), pick(a.label), i ? 'button button-quiet' : 'button'))) : null,
        section('bring', 'bring', el('ul', { class: 'tasks' }, g.documents.map((d) => el('li', {},
          el('label', {}, el('input', { type: 'checkbox', id: `doc-${d}`, checked: progress.docs.includes(d), onchange: () => update((p) => toggleDoc(p, d)) }), el('span', {}, pick(documents[d]))))))),
        g.note ? el('p', { class: 'note' }, el('strong', {}, t('goodToKnow')), pick(g.note)) : null),
      el('aside', { class: 'guide-side' },
        el('section', { class: due ? `when when-${due.status}` : 'when' }, el('h2', {}, t('when')),
          due ? [el('p', { class: 'when-count' }, countdown(due)), el('p', {}, due.label ? `${pick(due.label)}: ${dueDate(due)}` : dueDate(due)), due.status === 'overdue' ? el('p', {}, t('overdueHelp')) : null] : el('p', {}, pick(step.when))),
        section('where', 'where', el('p', {}, pick(g.where)),
          offices.length ? el('ul', { class: 'places places-guide' }, offices.map((p, i) => placeCard(p, i, { heading: 'h3', showCity: true }))) : null),
        section('cost', 'cost',
          g.costs.length ? el('dl', {}, g.costs.map((c) => el('div', {}, el('dt', {}, pick(c.label)), el('dd', {}, tr.money(c.amount)))),
            g.costs.length > 1 ? el('div', { class: 'sum' }, el('dt', {}, t('total')), el('dd', {}, tr.money(sum))) : null) : null,
          g.costNote ? el('p', {}, pick(g.costNote)) : null),
        section('time', 'time', el('p', {}, pick(g.time))),
        section('who', 'who', el('p', {}, pick(g.who))),
        section('sources', 'sources', el('ul', {}, g.sources.map((s) => el('li', {}, external(pick(s.url), pick(s.label))))),
          el('p', { class: 'small' }, g.lastVerified ? t('verified', tr.date(g.lastVerified)) : g.sourceRead ? t('unverified', tr.date(g.sourceRead)) : t('unverifiedNoDate')),
          el('p', { class: 'small' }, external(reportUrl({ guide: step.id, lang: tr.lang }), t('reportProblem')))))),
    index >= 0 ? el('footer', { class: 'guide-foot' },
      el('button', { type: 'button', id: 'toggle-done', class: finished ? 'button button-done' : 'button', 'aria-pressed': String(finished), onclick: () => toggleStep(id) }, icon('check'), t(finished ? 'markUndone' : 'markDone')),
      following ? el('a', { href: `#/step/${following.id}`, class: 'next-link' }, el('span', { class: 'small' }, t('nextStep')), el('strong', {}, pick(following.title)), icon('arrow')) : null) : null),
  { page: 'step', enter });
}

// --- Documents -------------------------------------------------------------------

function documentsView({ enter }) {
  const profile = getProfile();
  if (!profile) { location.replace('#/profile'); return; }
  const progress = getProgress();
  const list = documentList(getJourney(profile));
  const ready = list.filter((d) => progress.docs.includes(d.id)).length;
  show(el('div', { class: 'page' },
    el('h1', {}, t('documentsTitle')),
    el('p', { class: 'lead' }, t('documentsLead')),
    el('div', { class: 'folder-bar' },
      el('div', { class: 'meter', style: { '--value': list.length ? ready / list.length : 0 }, 'aria-hidden': 'true' }),
      el('p', { role: 'status' }, t('ready', ready, list.length)),
      el('button', { type: 'button', class: 'button button-quiet', onclick: () => print() }, icon('print'), t('print'))),
    el('ul', { class: 'tasks folder' }, list.map(({ id, neededFor }, i) => el('li', { style: { '--i': i } },
      el('label', {}, el('input', { type: 'checkbox', id: `doc-${id}`, checked: progress.docs.includes(id), onchange: () => update((p) => toggleDoc(p, id)) }),
        el('span', {}, el('strong', {}, pick(documents[id])))),
      el('p', { class: 'small' }, `${t('neededFor')}: `, neededFor.map((s, k) => [k ? ', ' : '', el('a', { href: `#/step/${s.id}` }, pick(s.title))])))))),
  { page: 'documents', enter });
}

// --- Phrases ------------------------------------------------------------------------

let spoken = null;
function speak(text, lang) {
  const synth = window.speechSynthesis;
  const note = document.getElementById('voice-note');
  const voices = synth?.getVoices() ?? [];
  const voice = voices.find((v) => v.lang.toLowerCase().startsWith(lang));
  if (!synth || (voices.length && !voice)) { if (note) note.textContent = t('noVoice'); return; }
  if (note) note.textContent = '';
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === 'it' ? 'it-IT' : 'de-DE';
  if (voice) utterance.voice = voice;
  utterance.rate = 0.85;
  synth.speak(utterance);
}

const board = document.getElementById('board');
function showBoard(text, lang) {
  board.replaceChildren(
    el('p', { lang }, text),
    el('button', { type: 'button', class: 'button button-light', onclick: () => board.close() }, icon('close'), t('close')));
  board.setAttribute('aria-label', text);
  board.showModal();
}
board.addEventListener('click', (event) => { if (event.target === board) board.close(); });

function phraseCard(phrase, lang, i) {
  return el('li', { class: `phrase phrase-${lang}`, style: { '--i': i } },
    el('p', { class: 'phrase-text', lang }, phrase[lang]),
    tr.lang === lang ? null : el('p', { class: 'phrase-meaning' }, pick(phrase)),
    el('div', { class: 'phrase-actions' },
      el('button', { type: 'button', 'aria-label': `${t('listen')}: ${phrase[lang]}`, onclick: () => speak(phrase[lang], lang) }, icon('speak'), t('listen')),
      el('button', { type: 'button', 'aria-label': `${t('showBig')}: ${phrase[lang]}`, onclick: () => showBoard(phrase[lang], lang) }, icon('expand'), t('showBig'))));
}

function phrasesView({ enter }) {
  // Someone reading in Italian most likely wants German, and the other way round.
  const lang = spoken ?? (tr.lang === 'it' ? 'de' : 'it');
  const names = { it: 'Italiano', de: 'Deutsch' };
  show(el('div', { class: 'page page-wide' },
    el('h1', {}, t('phrasesTitle')), el('p', { class: 'lead' }, t('phrasesLead')),
    el('div', { class: 'switch', role: 'group', 'aria-label': t('phrasesSpeak') }, el('span', {}, t('phrasesSpeak')), ['it', 'de'].map((l) =>
      el('button', { type: 'button', id: `speak-${l}`, lang: l, 'aria-pressed': String(l === lang), onclick: () => { spoken = l; phrasesView({ enter: false }); } }, names[l]))),
    el('p', { id: 'voice-note', class: 'small', role: 'status' }),
    phraseGroups.map((group) => el('section', { class: 'phrase-group' }, el('h2', {}, pick(group.name)),
      el('ul', { class: 'bubbles' }, group.phrases.map((p, i) => phraseCard(p, lang, i)))))),
  { page: 'phrases', enter });
}

// --- Help ---------------------------------------------------------------------------

// Office hours are Italian local time; openState (hours.js) reads the clock in Europe/Rome.
function hoursText(hours) {
  const state = openState(hours);
  return { open: state.open, text: state.open ? t('closesAt', state.until) : t('opensAt', tr.weekday(state.day), state.from) };
}

const tel = (n) => `tel:${n.replace(/\s/g, '')}`;

// One office: address, opening hours now, directions, contacts, and a map pin on request (PB-17).
function placeCard(p, i = 0, { heading = 'h2', showCity = false } = {}) {
  const state = hoursText(p.hours);
  const days = ({ from, to }) => (from === to ? tr.weekday(from) : `${tr.weekday(from)}–${tr.weekday(to)}`);
  const pin = pinUrl(p.map);
  const mapButton = pin ? el('button', { type: 'button', class: 'link', onclick: (event) => {
    event.currentTarget.replaceWith(el('iframe', { class: 'place-map', src: pin, title: `${t('map')}: ${pick(p.name)}`, loading: 'lazy' }));
  } }, t('showMap')) : null;
  return el('li', { style: { '--i': i } },
    el('div', {}, el(heading, {}, pick(p.name), showCity ? ` · ${pick(cities[p.city])}` : ''), el('p', {}, pick(p.purpose)), el('p', { class: 'small' }, pick(p.address))),
    el('p', { class: state.open ? 'hours is-open' : 'hours' }, el('strong', {}, t(state.open ? 'open' : 'closed')), state.text),
    el('ul', { class: 'week', 'aria-label': t('openingHours') }, weeklyHours(p.hours).map((row) =>
      el('li', {}, el('span', {}, days(row)), el('span', {}, row.slots.join(', '))))),
    el('p', { class: 'place-links' },
      external(directionsUrl(p.map), t('directions')),
      mapButton,
      p.phone ? el('a', { href: tel(p.phone) }, t('call'), ' ', p.phone) : null,
      p.email ? el('a', { href: `mailto:${p.email}` }, p.email) : null,
      p.book ? external(p.book, t('book')) : null));
}

function helpView({ enter }, city = 'bz') {
  const selected = cities[city] ? city : 'bz';
  show(el('div', { class: 'page' },
    el('h1', {}, t('helpTitle')),
    el('p', { class: 'lead' }, t('helpLead')),
    el('p', { class: 'emergency' },
      el('a', { href: 'tel:112', class: 'sos' }, '112'),
      el('span', {}, el('strong', {}, t('emergencyText')), ' ', t('campusEmergency'), ': ', el('a', { href: tel(campusEmergency[selected]) }, campusEmergency[selected]))),
    el('nav', { class: 'cities', 'aria-label': t('where') }, Object.entries(cities).map(([id, name]) =>
      el('a', { href: `#/help/${id}`, id: `city-${id}`, 'aria-current': id === selected ? 'true' : null }, pick(name)))),
    el('ul', { class: 'places' }, places.filter((p) => p.city === selected).map((p, i) => placeCard(p, i))),
    el('p', { class: 'small' }, t('holidayNote')),
    el('section', { class: 'civis' }, el('h2', {}, t('civis')), el('p', {}, t('civisText')), external(`https://mycivis.civis.bz.it/${tr.lang}/Services/`, 'mycivis.civis.bz.it'))),
  { page: 'help', enter });
}

// --- Privacy (PB-14) ----------------------------------------------------------------

function privacyView({ enter }) {
  show(el('div', { class: 'page' },
    el('h1', {}, t('privacyTitle')),
    el('p', { class: 'lead' }, t('privacyLead')),
    el('h2', {}, t('privacyStored')),
    el('ul', {}, STORED.map((s) => el('li', {}, t(s.text)))),
    el('p', {}, t('privacyNotSent')),
    el('p', {}, t('privacyCalendar')),
    el('p', {}, t('privacyReports')),
    hasSavedData(localStorage) ? el('p', {}, el('button', { type: 'button', class: 'button button-quiet', id: 'delete-data-page', onclick: askDelete }, t('deleteData'))) : null),
  { page: 'privacy', enter });
}

function notFoundView({ enter }) {
  show(el('div', { class: 'page' }, el('h1', {}, t('notFound')), el('p', { class: 'lead' }, t('notFoundText')),
    el('p', {}, el('a', { href: getProfile() ? '#/checklist' : '#/', class: 'button' }, t('backToTrip')))), { page: 'missing', enter });
}

// --- Search ---------------------------------------------------------------------------

const dialog = document.getElementById('search');

function openSearch() {
  if (dialog.open) return;
  const index = buildIndex({ steps, documents, places }, tr.lang);
  const types = { step: 'typeStep', place: 'typePlace', document: 'typeDocument' };
  const status = el('p', { class: 'small', role: 'status' });
  const results = el('ul', {});
  const input = el('input', { type: 'search', id: 'query', 'aria-label': t('searchTitle'), placeholder: t('searchPlaceholder'), autocomplete: 'off', oninput: run });
  function run() {
    const q = input.value.trim();
    const found = search(index, q).slice(0, 8);
    status.textContent = !q ? '' : found.length ? t('searchResults', found.length) : t('searchEmpty', q);
    results.replaceChildren(...found.map((r, i) => el('li', { style: { '--i': i } }, el('a', { href: r.href, class: 'search-result', onclick: () => dialog.close() },
      el('span', { class: 'small' }, t(types[r.type])), el('strong', {}, r.title), r.detail ? el('span', { class: 'small' }, r.detail) : null))));
    // PB-16: nothing found, so the student can tell us what is missing (form from PB-13).
    // Only a click opens it: Enter in the search field opens the first real result, never the report form.
    if (q && !found.length) results.replaceChildren(el('li', {}, external(reportUrl({ query: q, lang: tr.lang }), t('reportMissing'))));
  }
  dialog.setAttribute('aria-label', t('searchTitle'));
  dialog.replaceChildren(
    el('form', { method: 'dialog', onsubmit: (e) => { e.preventDefault(); results.querySelector('a.search-result')?.click(); } }, icon('search'), input,
      el('button', { type: 'button', class: 'icon-button', 'aria-label': t('close'), onclick: () => dialog.close() }, icon('close'))),
    status, results);
  dialog.showModal();
  input.focus();
}
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
document.addEventListener('keydown', (event) => {
  const typing = event.target.closest?.('input, textarea, select');
  if ((event.key === 'k' && (event.ctrlKey || event.metaKey)) || (event.key === '/' && !typing)) {
    event.preventDefault();
    openSearch();
  }
});

// --- Router ---------------------------------------------------------------------------

function route({ enter = true } = {}) {
  const [, page = '', param] = location.hash.replace(/^#/, '').split('/');
  if (page !== 'profile') { draft = null; question = 0; }
  if (page === '') homeView({ enter });
  else if (page === 'profile') profileView({ enter });
  else if (page === 'checklist') journeyView({ enter });
  else if (page === 'step') stepView({ enter }, param);
  else if (page === 'documents') documentsView({ enter });
  else if (page === 'phrases') phrasesView({ enter });
  else if (page === 'help') helpView({ enter }, param);
  else if (page === 'privacy') privacyView({ enter });
  else notFoundView({ enter });
}

// The app uses the address hash for pages, so the skip link moves focus instead of changing it.
document.getElementById('skip').addEventListener('click', (event) => { event.preventDefault(); app.focus(); });

window.addEventListener('hashchange', () => {
  if (dialog.open) dialog.close();
  if (board.open) board.close();
  window.speechSynthesis?.cancel();
  // Cross-fades between pages where the browser supports it.
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // The browser may skip the fade, for example while the window is resized. The page still changes.
    document.startViewTransition(() => route()).ready.catch(() => {});
  } else route();
});
route();

// Works offline after the first visit. The build writes sw.js, so there is none during development.
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
