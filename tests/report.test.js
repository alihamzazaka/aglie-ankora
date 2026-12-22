import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reportUrl, REPORTS_URL } from '../src/report.js';

// PB-13: a report opens the repository's issue form, already filled in, so the team sees it in one list.
const params = (url) => new URL(url).searchParams;

test('a guide report opens the guide-problem form with the guide and language filled in', () => {
  const url = reportUrl({ guide: 'permesso-di-soggiorno', lang: 'de' });
  assert.ok(url.startsWith('https://github.com/alihamzazaka/aglie-ankora/issues/new?'));
  const p = params(url);
  assert.equal(p.get('template'), 'guide-problem.yml');
  assert.equal(p.get('guide'), 'permesso-di-soggiorno');
  assert.equal(p.get('language'), 'de');
  assert.match(p.get('title'), /permesso-di-soggiorno/);
});

test('an empty search can be reported as missing information, with the search words', () => {
  const p = params(reportUrl({ query: 'SIM & tessera', lang: 'it' }));
  assert.equal(p.get('guide'), '(none: missing information)');
  assert.match(p.get('details'), /SIM & tessera/);
  assert.match(p.get('title'), /SIM & tessera/);
});

test('reports can be listed and resolved in one place', () => {
  assert.equal(REPORTS_URL, 'https://github.com/alihamzazaka/aglie-ankora/issues?q=label%3A%22guide+problem%22');
});
