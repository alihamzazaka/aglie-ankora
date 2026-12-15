// Drives headless Chrome over the DevTools protocol to walk through the Sprint 1 flow on a phone-sized screen.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [chromePath, baseUrl, outDir] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const port = 9333;
const profileDir = join(process.env.TEMP || '.', `ankora-smoke-${Date.now()}`);
const chrome = spawn(chromePath, [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profileDir}`,
  '--no-first-run', '--disable-gpu', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pages;
for (let i = 0; i < 50; i++) {
  try { pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); if (pages.length) break; } catch {}
  await sleep(200);
}
const page = pages.find((p) => p.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map(); const errors = [];
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.exception?.description || 'exception');
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') errors.push(JSON.stringify(msg.params.args));
});
const send = (method, params = {}) => new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;

await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 780, deviceScaleFactor: 2, mobile: true });

async function shot(name) {
  await sleep(300);
  const { result } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
  writeFileSync(join(outDir, `${name}.png`), Buffer.from(result.data, 'base64'));
}
const go = async (hash) => { await evaluate(`location.hash = '${hash}'`); await sleep(300); };
const noSideScroll = () => evaluate('document.documentElement.scrollWidth <= window.innerWidth');
const results = [];
const check = (name, ok) => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}`);

await send('Page.navigate', { url: `${baseUrl}/#/` }); await sleep(1200);
await evaluate('localStorage.clear()'); await send('Page.reload'); await sleep(1000);
check('home shows Start button', (await evaluate(`document.querySelector('a.button')?.textContent`)) === 'Start');
check('home: no sideways scrolling at 360 px', await noSideScroll());
await shot('01-home');

await go('#/profile');
await evaluate(`document.querySelector('form button[type=submit]').click()`); await sleep(300);
check('empty form shows 4 field errors and is not submitted',
  (await evaluate(`document.querySelectorAll('.error').length`)) === 4 && (await evaluate('location.hash')) === '#/profile');
check('profile form asks no name or passport number',
  (await evaluate(`[...document.querySelectorAll('input')].every(i => ['citizenship','programme','longStay','arrivalDate'].includes(i.name))`)));
await shot('02-profile-validation');

await evaluate(`
  document.querySelector('input[name=citizenship][value=non-eu]').click();
  document.querySelector('input[name=programme][value=degree]').click();
  document.querySelector('input[name=longStay][value=yes]').click();
  document.querySelector('#arrivalDate').value = '2027-02-20';
  document.querySelector('form button[type=submit]').click();`);
await sleep(500);
const nonEu = await evaluate(`[...document.querySelectorAll('.step-title')].map(e => e.textContent)`);
check(`non-EU >90 days checklist: ${JSON.stringify(nonEu)}`,
  (await evaluate('location.hash')) === '#/checklist' && nonEu.length === 2 && /tax code/.test(nonEu[0]) && /residence permit/.test(nonEu[1]));
check('checklist: no sideways scrolling at 360 px', await noSideScroll());
await shot('03-checklist-non-eu');

await evaluate(`document.querySelectorAll('.step-link')[1].click()`); await sleep(400);
const headings = await evaluate(`[...document.querySelectorAll('.guide-section h2')].map(e => e.textContent)`);
check(`guide sections in fixed order: ${headings.join(' > ')}`,
  headings.join('|') === 'What it is|Who needs it|Where to go|Steps|Documents to bring|Cost|How long it takes|Official sources');
check('guide source links open in a new tab',
  await evaluate(`[...document.querySelectorAll('.guide-section a[href^=http]')].every(a => a.target === '_blank')`));
check('guide shows "Guidance only, not legal advice"', await evaluate(`document.body.innerText.includes('Guidance only, not legal advice')`));
check('guide: no sideways scrolling at 360 px', await noSideScroll());
await shot('04-guide-permesso');
await evaluate(`document.querySelector('a[href="#/checklist"]').click()`); await sleep(300);
check('back link returns to the checklist', (await evaluate('location.hash')) === '#/checklist');

await go('#/profile');
check('edit form is pre-filled with saved answers', await evaluate(`document.querySelector('input[name=citizenship][value=non-eu]').checked`));
await evaluate(`document.querySelector('input[name=longStay][value=no]').click(); document.querySelector('form button[type=submit]').click();`);
await sleep(400);
const shortStay = await evaluate(`[...document.querySelectorAll('.step-title')].map(e => e.textContent)`);
check(`non-EU <=90 days checklist: ${JSON.stringify(shortStay)}`, shortStay.length === 2 && /Declare your presence/.test(shortStay[1]));

await go('#/profile');
await evaluate(`document.querySelector('input[name=citizenship][value=eu]').click(); document.querySelector('form button[type=submit]').click();`);
await sleep(400);
const eu = await evaluate(`[...document.querySelectorAll('.step-title')].map(e => e.textContent)`);
check(`EU checklist updates after editing answers: ${JSON.stringify(eu)}`, eu.length === 1 && /tax code/.test(eu[0]));
await shot('05-checklist-eu');

await send('Page.reload'); await sleep(800);
check('answers are kept after reload', (await evaluate(`document.querySelectorAll('.step-title').length`)) === 1);

check(`no JavaScript errors in the console (${errors.length})`, errors.length === 0);
console.log(results.join('\n'));
if (errors.length) console.log(errors.join('\n'));
ws.close(); chrome.kill();
process.exit(results.some((r) => r.startsWith('FAIL')) ? 1 : 0);
