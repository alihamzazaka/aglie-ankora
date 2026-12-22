// Walks through the app in headless Chrome (DevTools protocol, no dependencies) and saves screenshots.
// Usage: node scripts/browser-check.js <chrome path> <base url> <screenshot folder>
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [chromePath, baseUrl, outDir] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const port = 9300 + Math.floor(Math.random() * 600);
const userData = join(tmpdir(), `ankora-check-${Date.now()}`);
const chrome = spawn(chromePath, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${userData}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let page;
for (let i = 0; i < 60 && !page; i += 1) {
  try { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((p) => p.type === 'page'); } catch { /* not ready yet */ }
  await sleep(200);
}
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pending = new Map(), errors = [];
ws.addEventListener('message', ({ data }) => {
  const msg = JSON.parse(data);
  if (pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') errors.push(JSON.stringify(msg.params.args));
});
const send = (method, params = {}) => new Promise((r) => { id += 1; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const run = async (expression) => {
  const { result } = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) errors.push(`check failed: ${expression}\n${result.exceptionDetails.exception?.description}`);
  return result.result?.value;
};
const size = (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: width < 500 ? 2 : 1, mobile: width < 900, screenWidth: width, screenHeight: height });
const go = async (hash, wait = 900) => { await run(`location.hash = '${hash}'`); await sleep(wait); };
const click = async (selector, wait = 450) => { await run(`document.querySelector('${selector}').click()`); await sleep(wait); };
const shot = async (name, full = false) => {
  if (full) { await size(360, await run('document.documentElement.scrollHeight')); await sleep(1800); }
  const { result } = await send('Page.captureScreenshot', { format: 'png' });
  if (full) await size(360, 780);
  writeFileSync(join(outDir, `${name}.png`), Buffer.from(result.data, 'base64'));
};
// Waits until a condition holds instead of a fixed pause, so a slow load does not fail a check.
const waitFor = async (expression, timeout = 8000) => {
  for (const end = Date.now() + timeout; Date.now() < end; await sleep(150)) if (await run(`!!(${expression})`)) return true;
  return false;
};
const results = [];
const check = (name, ok) => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
// Compared with the screen, not innerWidth: a phone zooms out when the page is too wide, so innerWidth grows with it.
const fits = () => run('document.documentElement.scrollWidth <= screen.width && innerWidth <= screen.width');
const titles = () => run(`[...document.querySelectorAll('.step-title')].map((e) => e.textContent)`);

await send('Runtime.enable');
await send('Page.enable');
await size(1440, 900);
await send('Page.navigate', { url: `${baseUrl}/#/` });
await waitFor(`document.querySelector('h1')`); await sleep(1000);
check('Italian is the default language', await run(`document.documentElement.lang === 'it' && /tappa/.test(document.querySelector('h1').textContent)`));
await shot('01-home-desktop');

const before = await run(`document.querySelector('.cabin').getAttribute('transform')`);
await sleep(6500);
check('the cable car moves on the home page', before !== await run(`document.querySelector('.cabin').getAttribute('transform')`));
await shot('01-home-desktop-dusk');
await click('#pause', 200);
const paused = await run(`document.querySelector('.cabin').getAttribute('transform')`); await sleep(700);
check('the animation can be paused', paused === await run(`document.querySelector('.cabin').getAttribute('transform')`));
await click('#pause', 700);
check('the animation can be resumed', paused !== await run(`document.querySelector('.cabin').getAttribute('transform')`));

check('the poster and text fonts load', await run(`document.fonts.check('20px Shrikhand') && document.fonts.check('20px Figtree')`));
check('every step has its own stamp', await run(`document.querySelectorAll('.sheet .stamp svg').length === 13 && new Set([...document.querySelectorAll('.sheet .stamp svg')].map((e) => e.innerHTML)).size === 13`));
await run(`{ const c = document.querySelector('#calc'); c.value = '2026-12-14'; c.dispatchEvent(new Event('input')); }`);
check('the deadline calculator counts 8 working days', await run(`/24 dicembre/.test(document.querySelector('.calc-result').textContent) && [...document.querySelectorAll('.day')].filter((d) => /\\/8/.test(d.textContent)).length === 8`));
for (const [i, part] of ['stamps', 'calc', 'phrases'].entries()) { await run(`document.querySelector('.band-${part}').scrollIntoView({ block: 'center' })`); await sleep(1300); await shot(`01-home-section-${i + 1}`); }
await run('scrollTo(0, 0)');
await size(360, 780); await sleep(500);
await shot('02-home-phone');
check('home fits 360 px', await fits());
check('the phone menu is visible on the home page', await run(`document.querySelector('.nav').getBoundingClientRect().bottom <= visualViewport.height + 1 && innerWidth === 360`));
check('home text stays above the mountains', await run(`document.querySelector('.home-copy').getBoundingClientRect().bottom <= document.querySelector('.scene svg').getBoundingClientRect().top + 38`));
await click('#start-non-eu', 900);
check('choosing on the home page answers question 1', await run(`document.querySelector('[name=programme]') !== null`));
await click('#wizard-next');
check('a missing answer shows an error and does not continue', await run(`document.querySelector('#error') !== null && document.querySelector('[name=programme]') !== null`));
await shot('03-question-error-phone');
await click('[name=programme][value=degree]', 100); await click('#wizard-next', 700);
await click('[name=longStay][value=true]', 100); await click('#wizard-next', 700);
check('the questions fit 360 px', await fits());
check('no name or passport number is asked', await run(`[...document.querySelectorAll('main input')].every((i) => ['citizenship', 'programme', 'longStay', 'arrivalDate'].includes(i.name))`));
// Arrived yesterday, so the permit countdown is running whatever the day of the check.
await run(`{ const d = new Date(Date.now() - 864e5); document.querySelector('#arrivalDate').value = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); }`);
await click('#wizard-next', 2600);
const all = await titles();
check(`non-EU degree journey has 10 stops (${all.length})`, all.length === 10 && /codice fiscale/.test(all[0]));
await size(1440, 900); await sleep(300);
check('tick buttons line up', await run(`new Set([...document.querySelectorAll('.tick')].map((e) => Math.round(e.getBoundingClientRect().left))).size <= 2`));
await size(360, 780); await sleep(300);
check('journey fits 360 px', await fits());
await shot('04-journey-phone', true);
check('tap targets are at least 44 px', await run(`[...document.querySelectorAll('.tick, .nav a, .nav button')].every((e) => e.getBoundingClientRect().height >= 44)`));

await click('#tick-codice-fiscale'); await click('#tick-health-non-eu', 1900);
check('ticking two stops updates the progress', await run(`document.querySelector('.trip-progress').textContent === '2 di 6 tappe'`));
check('the cabin climbs with progress', await run(`Math.abs(parseFloat(document.querySelector('.scene').style.getPropertyValue('--dusk')) - 1 / 3) < 0.01`));
check('keyboard focus stays on the button after ticking', await run(`(() => { const b = document.querySelector('#tick-enrolment'); b.focus(); b.click(); const same = document.activeElement.id === 'tick-enrolment'; document.querySelector('#tick-enrolment').click(); return same; })()`));
check('the checklist animation can be paused too', await run(`(() => { const b = document.querySelector('.trip-hero #pause'); if (!b) return false; b.click(); const ok = document.querySelector('.scene').classList.contains('is-paused') && getComputedStyle(document.querySelector('.cloud')).animationPlayState === 'paused'; b.click(); return ok; })()`));
await size(1440, 900); await run('scrollTo(0, 0)'); await sleep(1600);
await shot('05-journey-desktop');

await go('#/step/permesso-di-soggiorno');
check('guide adds up the permit cost to 116,46 €', await run(`/116,46/.test(document.querySelector('.sum').textContent)`));
check('external links open safely in a new tab', await run(`[...document.querySelectorAll('main a[href^=http]')].every((a) => a.target === '_blank' && a.rel.includes('noopener'))`));
await click('#sub-0'); await click('#doc-passport');
await shot('06-guide-desktop');
await size(360, 780); await sleep(300);
check('guide fits 360 px', await fits());
await shot('06-guide-phone', true);

await go('#/documents');
check('a document ticked in a guide is ticked in the folder', await run(`document.querySelector('#doc-passport').checked`));
check('documents fit 360 px', await fits());
await shot('07-documents-phone');
await go('#/help/bz');
check('help fits 360 px', await fits());
check('office hours show open or closed in Italian time', await run(`[...document.querySelectorAll('.places .hours')].every((e) => /Aperto ora|Chiuso ora/.test(e.textContent) && /\\d\\d:\\d\\d/.test(e.textContent))`));
await shot('08-help-phone');
check('PB-17: every office shows its weekly opening hours', await run(`[...document.querySelectorAll('.places > li')].every((li) => li.querySelectorAll('.week li').length >= 1)`));
await go('#/step/permesso-di-soggiorno');
check('PB-17: the permit guide shows its two offices', await run(`document.querySelectorAll('.places-guide > li').length === 2`));
check('PB-17: no map is loaded before a tap', await run(`document.querySelectorAll('.place-map').length === 0`));
await run(`document.querySelector('.places-guide .place-links button').click()`); await sleep(1500);
check('PB-17: tapping shows the map pin', await run(`document.querySelectorAll('.place-map').length === 1`));
await run(`document.querySelector('.places-guide').scrollIntoView()`); await sleep(500);
await shot('15-guide-offices-phone');
await go('#/phrases');
check('phrases fit 360 px', await fits());
check('an Italian reader is offered German phrases', await run(`document.querySelector('#speak-de').getAttribute('aria-pressed') === 'true'`));
await shot('12-phrases-phone');
await click('.phrase-actions button:last-child');
check('a phrase opens full screen', await run(`document.querySelector('#board').open`));
await shot('13-phrase-board-phone');
await run(`document.querySelector('#board').close()`);

for (const [lang, word] of [['de', 'Etappen'], ['en', 'journey'], ['it', 'percorso']]) {
  await go('#/checklist', 700);
  await click(`#lang-${lang}`);
  check(`${lang}: text and page language change`, await run(`document.documentElement.lang === '${lang}' && document.querySelector('h1').textContent.includes('${word}')`));
  if (lang === 'de') { await go('#/step/permesso-di-soggiorno'); await shot('09-guide-german-phone'); }
  for (const hash of ['#/checklist', '#/step/questura', '#/step/enrolment', '#/documents', '#/help/bx', '#/phrases', '#/', '#/profile']) {
    await go(hash, 450);
    for (const width of [320, 360, 390, 430, 600, 768]) {
      await size(width, 780); await sleep(120);
      if (!await fits()) check(`${lang}: ${hash} fits ${width} px`, false);
    }
    await size(360, 780);
  }
}
await click('#lang-de'); await size(1440, 900); await go('#/checklist', 1900); check('long German titles stay inside their card', await run(`(() => { const c = document.querySelector('.next'); return c.scrollWidth <= c.clientWidth + 8 && c.getBoundingClientRect().width <= 352; })()`));
await shot('09-journey-german');
await click('#open-search');
await run(`{ const q = document.querySelector('#query'); q.value = 'wohn'; q.dispatchEvent(new Event('input')); }`); await sleep(500);
check('search finds guides in German', await run(`document.querySelectorAll('#search li').length >= 2`));
await shot('10-search');
await run(`document.querySelector('#search').close()`);
await send('Page.reload'); await waitFor(`document.querySelector('#tick-codice-fiscale')`); await sleep(600);
check('language and progress survive a reload', await run(`document.documentElement.lang === 'de' && document.querySelectorAll('.card.is-done').length >= 2`));

await run(`document.querySelectorAll('.tick[aria-pressed=false]').length`);
for (const step of ['permesso-di-soggiorno', 'enrolment', 'questura', 'residence-non-eu']) await click(`#tick-${step}`, 150);
await sleep(1900);
check('finishing every required stop reaches the top', await run(`document.querySelector('.trip-hero.is-complete') !== null`));
await click('#lang-it'); await sleep(300); await shot('11-complete');

// Sprint 3: phone guide (PB-08), problem reports (PB-13, PB-16), privacy (PB-14), office pins (PB-17).
await size(360, 780);
await go('#/step/phone');
check('PB-08: the phone/SIM guide opens', await run(`/SIM/.test(document.querySelector('h1').textContent)`));
check('PB-13: the guide links to the problem form for this guide', await run(`[...document.querySelectorAll('a')].some((a) => a.href.includes('template=guide-problem.yml') && a.href.includes('guide=phone'))`));
await shot('14-guide-phone-sim', true);
await click('#open-search');
await run(`{ const q = document.querySelector('#query'); q.value = 'xyzqq'; q.dispatchEvent(new Event('input')); }`); await sleep(500);
check('PB-16: an empty search links to "report missing information"', await run(`[...document.querySelectorAll('#search a')].some((a) => a.href.includes('details='))`));
check('PB-16: pressing Enter in an empty search does not open the report form', await run(`(() => { let opened = false; document.querySelector('#search a[href*="details="]').addEventListener('click', (e) => { opened = true; e.preventDefault(); }); document.querySelector('#search form').requestSubmit(); return !opened && document.querySelector('#search').open; })()`));
await shot('16-search-empty-report');
await run(`document.querySelector('#search').close()`);
await go('#/privacy');
check('PB-14: the privacy page lists the three things Ankora keeps', await run(`document.querySelectorAll('.page ul li').length === 3`));
check('PB-14: the privacy page offers to delete the data', await run(`document.querySelector('#delete-data-page') !== null`));
await shot('17-privacy-phone', true);
await run(`localStorage.removeItem('ankora.profile.v1'); localStorage.setItem('ankora.progress.v1', JSON.stringify({ done: [], docs: ['passport'], sub: {} }))`);
await go('#/help');
await go('#/privacy');
check('PB-14: progress saved without a profile can be deleted', await run(`document.querySelector('#delete-data') !== null && document.querySelector('#delete-data-page') !== null`));

await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await go('#/', 600);
const still = await run(`document.querySelector('.cabin').getAttribute('transform')`); await sleep(900);
check('reduced motion stops the cable car', still === await run(`document.querySelector('.cabin').getAttribute('transform')`));
await click('#delete-data', 100); await click('.confirm .danger', 500);
check('deleting data clears answers and progress, keeps the language', await run(`localStorage.length === 1 && localStorage.getItem('ankora.lang') === 'it'`));
check(`no JavaScript errors (${errors.length})`, errors.length === 0);

console.log(results.join('\n'));
if (errors.length) console.log(errors.join('\n'));
ws.close();
chrome.kill();
await sleep(500);
try { rmSync(userData, { recursive: true, force: true }); } catch { /* Windows may still hold the folder */ }
process.exit(results.some((r) => r.startsWith('FAIL')) ? 1 : 0);
