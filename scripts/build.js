// Builds the website into _site/. The folder is complete: upload its contents to any web host.
import { cpSync, rmSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, join, relative } from 'node:path';
import { serviceWorker } from './service-worker.js';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, '_site');

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const entry of ['index.html', 'manifest.webmanifest', 'src', 'content', 'assets']) {
  cpSync(resolve(root, entry), resolve(out, entry), { recursive: true });
}

// Offline support: the network is tried first, so visitors always get the newest version when they are online.
const files = readdirSync(out, { recursive: true, withFileTypes: true }).filter((f) => f.isFile())
  .map((f) => relative(out, join(f.parentPath, f.name)).replaceAll('\\', '/')).sort();
const version = files.reduce((hash, f) => hash.update(f).update(readFileSync(join(out, f))), createHash('sha256')).digest('hex').slice(0, 12);
writeFileSync(join(out, 'sw.js'), serviceWorker(version, files));
console.log(`Built _site/ (${files.length + 1} files)`);
