// Search across guides, documents and offices (PB-16), in the language the student is using.
const normalise = (text) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/’/g, "'");

export function buildIndex({ steps, documents, places }, lang) {
  const g = (value) => value?.[lang] || '';
  return [
    ...steps.map((s) => ({
      type: 'step', href: `#/step/${s.id}`, title: g(s.title), detail: g(s.when),
      // Titles in every language, so "permesso" also finds the German and English guides.
      // Everything the guide page shows is searchable: who it is for, when, how long it takes, costs and actions.
      text: [...Object.values(s.title), s.id.replaceAll('-', ' '), g(s.when), ...['what', 'who', 'where', 'time', 'note', 'costNote'].map((k) => g(s.guide[k])),
        ...s.guide.steps.map(g), ...s.guide.costs.map((c) => g(c.label)), ...s.guide.actions.map((a) => g(a.label)), ...s.guide.documents.map((d) => g(documents[d]))].join(' '),
    })),
    ...places.map((p) => ({ type: 'place', href: `#/help/${p.city}`, title: g(p.name), detail: `${g(p.address)} · ${g(p.purpose)}`, text: `${g(p.name)} ${g(p.address)} ${g(p.purpose)}` })),
    ...Object.entries(documents).map(([, d]) => ({ type: 'document', href: '#/documents', title: g(d), detail: '', text: g(d) })),
  ].map((item) => ({ ...item, key: normalise(item.title), text: normalise(item.text) }));
}

export function search(index, query) {
  const words = normalise(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return index
    .map((item) => ({
      item,
      score: words.every((w) => item.key.includes(w)) ? 2 : words.every((w) => `${item.key} ${item.text}`.includes(w)) ? 1 : 0,
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.item);
}
