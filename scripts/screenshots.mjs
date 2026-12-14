// Visual check: screenshots key routes at mobile and desktop widths and reports
// console errors and horizontal overflow. Needs a running preview (npm run preview).
// Usage: node scripts/screenshots.mjs [baseUrl] [outDir]  (CHROME_PATH to use a system Chrome)
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:8000';
const out = process.argv[3] ?? 'screenshots';
mkdirSync(out, { recursive: true });
const routes = (process.env.ROUTES ?? '/,/funds/,/startups/,/funds/antler-u-s-new-mexico-jun-2025/,/startups/castelion-2026-08-19-1000000000/,/meetings/,/angel/,/methodology/,/search/?q=breezy').split(',');
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
let problems = 0;
for (const [label, width, height] of [['mobile', 390, 844], ['desktop', 1366, 900]]) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  for (const r of routes) {
    errors.length = 0;
    await page.goto(base + r, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const name = `${label}-${r.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home'}.png`;
    await page.screenshot({ path: `${out}/${name}`, fullPage: process.env.FULL === '1' });
    const flag = overflow > 1 || errors.length ? 'PROBLEM' : 'ok';
    if (flag !== 'ok') problems++;
    console.log(`${flag} ${label} ${r} overflow=${overflow}px errors=${errors.length} ${errors.join(' | ')}`);
  }
  await page.close();
}
await browser.close();
process.exit(problems ? 1 : 0);
