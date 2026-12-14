// Fails the build if any internal link or asset in dist/ points to a file that was not built.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const pages = walk(dist).filter((f) => f.endsWith('.html'));
const bad = [];
let checked = 0;
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const url = decodeURI(m[1]);
    checked++;
    const target = join(dist, url);
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
    if (!ok) bad.push(`${p.replace(dist, '/')} -> ${url}`);
  }
}
if (bad.length) {
  console.error(`Broken internal links (${bad.length}):\n` + [...new Set(bad)].slice(0, 50).join('\n'));
  process.exit(1);
}
console.log(`Internal links OK: ${checked} links across ${pages.length} pages.`);
