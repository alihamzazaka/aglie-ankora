import { test } from 'node:test';
import assert from 'node:assert/strict';
import { steps } from '../content/steps.js';
import { documents } from '../content/documents.js';
import { places, cities } from '../content/places.js';
import { LANGUAGES } from '../src/i18n.js';

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const translated = (value, where) => {
  for (const lang of LANGUAGES) assert.ok(value?.[lang]?.trim(), `${where} is missing in ${lang}`);
};

test('step ids are unique and every requirement exists', () => {
  const ids = steps.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const s of steps) for (const r of s.requires) assert.ok(ids.includes(r), `${s.id} requires unknown ${r}`);
});

for (const step of steps) {
  test(`guide "${step.id}" is complete in Italian, German and English`, () => {
    const g = step.guide;
    translated(step.title, 'title');
    translated(step.when, 'when');
    for (const key of ['what', 'who', 'where', 'time']) translated(g[key], key);
    if (g.note) translated(g.note, 'note');
    assert.ok(g.steps.length >= 2);
    g.steps.forEach((s, i) => translated(s, `step ${i + 1}`));
    assert.ok(g.costs.length || g.costNote, 'a cost or a note about cost');
    if (g.costNote) translated(g.costNote, 'costNote');
    for (const c of g.costs) { translated(c.label, 'cost'); assert.ok(c.amount > 0); }
    for (const id of g.documents) assert.ok(documents[id], `unknown document ${id}`);
  });

  test(`guide "${step.id}" links to https sources and has honest review dates`, () => {
    const links = [...step.guide.sources, ...step.guide.actions];
    assert.ok(step.guide.sources.length >= 1);
    for (const link of links) {
      translated(link.label, 'link label');
      for (const lang of LANGUAGES) assert.match(link.url[lang], /^https:\/\//);
    }
    for (const key of ['sourceRead', 'lastVerified']) assert.ok(step.guide[key] === null || ISO.test(step.guide[key]), key);
    for (const w of step.windows || []) { translated(w.label, 'window'); assert.match(w.to, ISO); if (w.from) assert.ok(w.from <= w.to); }
  });
}

test('documents and offices are translated, and opening hours are valid', () => {
  for (const [id, d] of Object.entries(documents)) translated(d, id);
  for (const p of places) {
    assert.ok(cities[p.city], p.id);
    for (const key of ['name', 'purpose', 'address']) translated(p[key], `${p.id} ${key}`);
    for (const [day, from, to] of p.hours) assert.ok(day >= 1 && day <= 6 && from < to, p.id);
  }
});

test('guides only for EU citizens say they also cover EEA and Swiss citizens', () => {
  const words = { it: 'svizzer', de: 'schweiz', en: 'swiss' };
  for (const s of steps.filter((x) => x.appliesTo.citizenship?.join() === 'eu')) {
    for (const lang of LANGUAGES) assert.ok(s.guide.who[lang].toLowerCase().includes(words[lang]), `${s.id} (${lang})`);
  }
});

test('the phone guide does not tell EU/EEA students a new SIM is always cheaper, and cites the EU roaming rules', () => {
  const g = steps.find((s) => s.id === 'phone').guide;
  const words = { it: 'UE', de: 'EU', en: 'EU' };
  for (const lang of LANGUAGES) {
    assert.ok(g.what[lang].includes(words[lang]) && /roaming/i.test(g.what[lang]), `what (${lang})`);
    assert.ok(!/costa meno del roaming|günstiger als Roaming|costs less than roaming/.test(g.what[lang]), `blanket cost claim (${lang})`);
  }
  assert.ok(g.sources.some((s) => /europa\.eu\/youreurope\/.*roaming/.test(s.url.en ?? s.url)));
});
