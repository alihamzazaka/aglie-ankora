// Small DOM helpers. Elements are built without innerHTML, so content is never parsed as HTML.
// Soft hyphens show the browser where long German words may break on a narrow phone.
const LONG_WORDS = [['Aufenthalts', 'genehmigung'], ['Kranken', 'versicherungs', 'karte'], ['Kranken', 'versicherung'], ['Staats', 'bürgerschaft'], ['Behörden', 'gang'], ['Wohn', 'geld'], ['Studierenden', 'sekretariat'], ['Fakultäts', 'sekretariat'], ['Immatrikulations', 'bestätigung']];
const soften = (text) => LONG_WORDS.reduce((s, parts) => s.replaceAll(parts.join(''), parts.join('\u00AD')), text);

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'style') for (const [k, v] of Object.entries(value)) node.style.setProperty(k, v);
    else node.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false || child === '') continue;
    node.append(typeof child === 'string' ? soften(child) : child);
  }
  return node;
}

const ICONS = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  trip: 'M3 7l18-4M12 5v5M7 10h10a2 2 0 012 2v5a2 2 0 01-2 2H7a2 2 0 01-2-2v-5a2 2 0 012-2zM5 15h14',
  folder: 'M3 7a2 2 0 012-2h4l2 2.5h8a2 2 0 012 2V17a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  help: 'M12 21s7-6.2 7-11.5A7 7 0 005 9.500C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4',
  calendar: 'M5 6h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1zM4 11h16M8 3v5M16 3v5',
  print: 'M7 9V4h10v5M7 18H5a1 1 0 01-1-1v-6a2 2 0 012-2h12a2 2 0 012 2v6a1 1 0 01-1 1h-2M7 15h10v5H7z',
  external: 'M9 6H6a1 1 0 00-1 1v11a1 1 0 001 1h11a1 1 0 001-1v-3M13 5h6v6M19 5l-9 9',
  edit: 'M5 19h3.500L19 8.500 15.500 5 5 15.500z',
  pause: 'M8 5v14M16 5v14',
  play: 'M7 5l12 7-12 7z',
  speak: 'M4 10v4h4l5 4V6L8 10zM16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11',
  chat: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5',
  expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  close: 'M6 6l12 12M18 6L6 18',
};

export function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', `icon icon-${name}`);
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', ICONS[name]);
  svg.append(path);
  return svg;
}
