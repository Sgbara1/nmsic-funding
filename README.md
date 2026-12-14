# NMSIC Funding

An independent public-data site about New Mexico State Investment Council (SIC) venture funding. It is not an official SIC or State of New Mexico site.

It answers, with a source on every number:

- Which venture funds the SIC committed to, how much, when, and under what program where known.
- Which startups backed by those firms have verified, publicly reported rounds (a sample, not a census).
- What SIC agendas proposed versus what minutes or other primary sources confirm.
- Which businesses are on New Mexico's official Angel Investment Tax Credit qualified business list.
- What is missing, conflicting, undisclosed, or only sampled.

## Run it

Node 22.23.4 or newer (Astro 7 requirement; `.nvmrc` pins 22).

```bash
npm ci
npm test            # vitest: counts, money rules, search, derived-file drift
npm run check       # astro check (TypeScript)
npm run build       # validate data -> build static site -> check internal links
npm run preview     # http://localhost:8000
```

`npm run dev` starts the dev server. Visual check, with a preview running:
`CHROME_PATH=/path/to/chrome node scripts/screenshots.mjs http://localhost:8000 screenshots`
(set `FULL=1` for full-page shots). It fails on console errors or horizontal overflow.

## What is in the data (Dec 14, 2026 snapshot)

| Dataset | Count |
|---|---|
| SIC fund commitments (`data/funds.json`) | 56, 54 quantified, $2,387,500,000 |
| Startup rounds (`data/rounds.json`) | 110 (99 Nov 6 + 11 Dec 14), 103 with a number, 0 with a direct SIC amount |
| Meeting entries (`data/meetings_index.json`) | 54, 33 relevant |
| Meeting line items (`data/commitments_from_meetings.json`) | 94, 9 with no amount |
| 2024–2026 archive titles (`data/document_inventory_2024_2026.json`) | 123 titles in 12 folders |
| Archive folders (`data/realfile_archive_inventory.json`) | 92 including root |
| Angel Tax Credit list (`data/angel_tax_credit.json`) | 9 rows, 7 businesses |

Every count on the site is computed from these files. Tests pin the starting values above, so a data change that moves a headline number fails loudly and has to be acknowledged.

Not loaded by the site, on purpose:

- `data/inputs/`: provenance for audits only. Adding it would double-count.
- `data/angel_provisional_secondary_history.json`: six secondary records. Never merged into the official Angel list (a test enforces this).

## Rules the code enforces

Five kinds of money are never added together, charted on one axis, or labelled with each other's words: SIC commitment to a fund; startup round total from all investors; direct SIC money per startup (not disclosed for any round: "Not disclosed: SIC is an LP in the fund."); Angel tax credit; Angel investment amount. Blank means undisclosed or unverified, never zero.

- **Proposed versus confirmed.** Meeting line items show one of five states: Minutes confirmed, SIC reported, Secondary report only, Proposed, Outside VC scope. The raw `action` text is always shown beside it. Mapping: `lineStatus()` in `src/lib/rules.ts`, written out in `data/derived/line_item_status_map.json`. Proposals never enter the funds total.
- **Funding NM.** `is_new_mexico` mixes HQ with operations and history, so it is not used for labels. The 18 flagged rows use the reviewed classification in `data/nm_classification.json`: **NM-based, 8 startups / 9 rounds** (UbiQD, Space Kinetic, Bandelier Technologies, Daisy Genomics in two rounds including Armonica Technologies, Nob Hill Therapeutics, Breezy Med, X-Bow Systems, Apaluma) and **NM-connected, not NM-based, 8 startups / 9 rounds** with a recorded reason each (Qunnect, Carbogenics, Circular Genomics in two rounds, Photon Queue, Mesa Quantum, XGS Energy, Pacific Fusion, Castelion). They are on `/funding-nm/`, grouped by startup. `scripts/validate.mjs` and the tests enforce these counts. A rule (`classifyNm()`) cross-checks every row; the 3 other rows that mention New Mexico show as "NM mention, not reviewed". Everything is written out in `data/derived/nm_connection_review.json`.
- **Sources.** Private tracker links were redacted from the bundle. Rows that rest on them show "Primary public source still needed". No replacement URL is invented.
- **Caveats travel.** Row caveats, attribution qualifiers and conflicts appear on every detail page.

`npm run derive` regenerates the two derived files; a test fails if the committed copies drift from the code.

## Layout

```
data/                 canonical JSON, watermark, derived review files
coverage/             coverage and methodology notes from the research run
scripts/              validate.mjs, derive.ts, check-links.mjs, screenshots.mjs
src/lib/              typed loader (data.ts), rules (rules.ts), review builders
src/pages/            routes: /, /funds/, /funds/[slug]/, /startups/, /startups/[slug]/,
                      /funding-nm/, /meetings/, /meetings/[slug]/, /angel/, /methodology/, /search/
src/scripts/site.ts   the only client JS: filters, sort, copy citation, search
tests/                vitest suites
DATA_DICTIONARY.md    every field
UPDATE_RUNBOOK.md     how to update the data safely
```

Detail-page slugs come from each row's `dedupe_key`, so they stay stable as long as the key does.

## Design

Layout and type follow the ValidSync design system (DM Sans and DM Mono, self-hosted through `@fontsource`, ledger rows, calm cards). Colors are NMSIC's, sampled from sic.state.nm.us on Dec 14, 2026 (#2F3E4A, #5B95C6, #09417F, #1C619B, #879FC0, #B1C0D6, #A6CADF, #FFFFFF, #FFFDF8, #000000); no official palette is published. No seals, logos, photos or brand assets. Uncertainty is shown with shapes and words as well as color: dashed for proposed, hatched for undisclosed, dotted for a missing public source, ≠ for a conflict.

## Deploy

The build output is plain static files in `dist/`. Any static host works: Netlify (`netlify.toml` is set up), GitHub Pages, Vercel or Cloudflare Pages. No environment variables, secrets, database, analytics, cookies or runtime API.

Nothing is deployed or scheduled by this repository. The GitHub Action only validates, tests and builds.

## Coverage, honestly

The startup rounds are a verified sample; no fund is fully covered. The meeting archive is not fully extracted: 2026 minutes run through May 26 only, most archive PDF links are hidden until opened in a live browser, and older, Audit and Governance folder titles are not inventoried. See `/methodology/` and `coverage/`.
