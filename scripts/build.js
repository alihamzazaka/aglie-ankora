// Copies the files the browser needs into _site/ for deployment (GitHub Pages).
import { cpSync, rmSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, '_site');

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const entry of ['index.html', 'src', 'content']) {
  cpSync(resolve(root, entry), resolve(out, entry), { recursive: true });
}
console.log('Built _site/');
