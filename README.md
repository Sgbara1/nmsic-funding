# NMSIC Funding data bundle — Dec 14, 2026 snapshot

Start with `CLAUDE_REDESIGN_PROMPT.md`.

Canonical data is directly under `data/`; `data/inputs/` is provenance only and must not be added again. `angel_provisional_secondary_history.json` is not the official Angel list. Coverage, gaps, conflicts, and money rules are in `coverage/` and the prompt.

Snapshot: 56 SIC fund commitments (54 quantified, $2,387,500,000), 110 verified-sample startup rounds (direct SIC amount not disclosed for all), 54 meeting entries (33 relevant) / 94 commitment line items (9 null) / 92 archive folders, a 2024–2026 document inventory of 12 folders and 123 exact titles (`data/document_inventory_2024_2026.json`), and 9 official Angel Tax Credit rows for 7 distinct businesses. The May 26, 2026 minutes are reconciled in the datasets and coverage notes: Outlander, AV/Airbus Ventures V, and DCVC were already recorded; Up Abundance is a reallocation within the existing $80M UP aggregate; 8VC Fund VII versus Fund V is flagged; Ampersand and Valiant remain outside the VC funds scope. Funds are unchanged.

Private tracker spreadsheet URLs, internal IDs, and local paths were redacted. Official public Angel business addresses and phones are preserved exactly as published. No credentials or secrets are included.

## Website

Dependency-light static site (HTML, CSS, vanilla JavaScript) reading the canonical JSON in `data/` at runtime. No database, login, analytics, or runtime API. Colors are sampled from sic.state.nm.us on Dec 14, 2026 (#2F3E4A, #5B95C6, #09417F, #1C619B, #879FC0, #B1C0D6, #A6CADF, #FFFFFF, #FFFDF8, #000000); no official NMSIC palette is published. Independent tracker, not an official SIC or State of New Mexico site.

Views: Overview, Funds, Startups, Funding NM, Meetings (entries, commitment line items, 123 document titles), Angel Tax Credit, Sources & methodology.

Funding NM groups exactly the 18 `is_new_mexico` rounds by startup, using the reviewed classification in `data/nm_classification.json` (source facts in `data/rounds.json` are unchanged; counts are enforced by `scripts/validate.mjs`):

- **NM-based: 8 startups, 9 rounds** — UbiQD (Los Alamos), Space Kinetic (Albuquerque), Bandelier Technologies (Santa Fe), Daisy Genomics as one startup in two rounds including Armonica Technologies (now Daisy Genomics), Nob Hill Therapeutics, Breezy Med (formerly Build With Robots), X-Bow Systems, Apaluma.
- **NM-connected, not NM-based: 8 startups, 9 rounds**, in a separate section with the recorded reason for each — Qunnect (Brooklyn), Carbogenics (Edinburgh), Circular Genomics in two rounds (Albuquerque in 2024, San Diego in December 2025), Photon Queue (Champaign), Mesa Quantum (Boulder), XGS Energy (Palo Alto), Pacific Fusion (Fremont), Castelion (Torrance).

Round totals there are labelled all-investor totals, not SIC money; direct SIC money is not disclosed for every row. Qunnect has no confirmed SIC-backed fund in the data, and Tramway Ventures is a historic investor not named in Circular Genomics' December 2025 release. Colors above are sampled from sic.state.nm.us, not an official NMSIC palette.

Run locally:

```bash
npm test
npm start
# open http://localhost:8000
```

## Hosting on Netlify

`netlify.toml` is already configured: build command `node scripts/validate.mjs`, publish directory `.`, plus basic headers. Validation failing stops the deploy.

One step in Netlify: **Add new site → Import an existing project → GitHub → select `Sgbara1/nmsic-funding`**, leave the detected build settings as-is, and deploy. No environment variables or secrets are needed. Future pushes to `main` will redeploy automatically once connected.

GitHub Pages is not enabled by this repo; Netlify is the intended host.
