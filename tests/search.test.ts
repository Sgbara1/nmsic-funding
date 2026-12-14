import { describe, it, expect } from 'vitest';
import { GET } from '../src/pages/search-index.json';

type Doc = { k: string; t: string; s: string; u: string; x: string };
const norm = (s: string) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
// Same matching rule as src/scripts/site.ts: every token must appear in the record text.
const search = (docs: Doc[], q: string) => {
  const tokens = norm(q).split(/\s+/).filter(Boolean);
  return docs.filter((d) => tokens.every((t) => norm(d.x).includes(t)));
};

describe('universal search index, real examples', async () => {
  const docs = (await GET().json()) as Doc[];
  it('Breezy Med finds the round and Build With Robots finds both the round and the Angel row', () => {
    expect(search(docs, 'Breezy Med').some((d) => d.k === 'Startup round')).toBe(true);
    const bwr = search(docs, 'Build With Robots');
    expect(bwr.some((d) => d.k === 'Startup round')).toBe(true);
    expect(bwr.some((d) => d.k === 'Angel business')).toBe(true);
  });
  it('Cure Ventures finds the blank fund and the proposed agenda item', () => {
    const r = search(docs, 'Cure Ventures');
    expect(r.some((d) => d.k === 'Fund' && /not stated/.test(d.s))).toBe(true);
    expect(r.some((d) => d.k === 'Line item' && /Proposed/.test(d.s))).toBe(true);
  });
  it('Greenoaks, Antler, Eden Radioisotopes', () => {
    expect(search(docs, 'Greenoaks').length).toBeGreaterThan(1);
    expect(search(docs, 'Antler').some((d) => d.k === 'Fund')).toBe(true);
    expect(search(docs, 'Eden Radioisotopes').some((d) => d.k === 'Angel business')).toBe(true);
  });
  it('a null amount and a conflict are searchable', () => {
    expect(search(docs, 'Delos undisclosed').length).toBe(1);
    expect(search(docs, 'Builders discrepancy').some((d) => d.k === 'Fund')).toBe(true);
  });
  it('an empty result stays empty', () => {
    expect(search(docs, 'zzqx nonexistent')).toEqual([]);
  });
  it('round results never describe the total as SIC money', () => {
    for (const d of docs.filter((d) => d.k === 'Startup round')) expect(d.s).toMatch(/all investors/);
  });
});
