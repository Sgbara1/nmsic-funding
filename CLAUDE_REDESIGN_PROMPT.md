# Claude prompt: redesign and build NMSIC Funding

Copy everything below the line into Claude on Solomon's Mac, with the unzipped `nmsic_funding_data_bundle_dec14` folder open as the working directory.

---

You are building **NMSIC Funding**, a world-class public-data product about New Mexico State Investment Council venture funding. Redesign the existing concept from scratch as a real, runnable website in a GitHub repository, using only the data bundle in this folder. Do the work, run it locally, inspect it visually, test it, commit it, and push it if authenticated. Do not return only mockups, a plan, or placeholder pages.

## 0. Repository first, with an honest stop rule

Repository: `Sgbara1/nmsic-funding`. Solomon created it Dec 14, 2026; it was verified public with default branch `main` that day. Verify the current state before changing anything, and do not change its visibility on your own.

1. Check `gh auth status`, the current Git remote, and the current contents of `Sgbara1/nmsic-funding`.
2. Inspect it before changing anything; never overwrite unrelated work. The redacted data bundle may already be present on `main`.
3. If `gh` is missing, unauthenticated, or lacks permission, stop the GitHub step and ask Solomon to authenticate. You may continue the local build while waiting only if he agrees.
4. Never ask him to paste a token or password into chat, code, a commit, or an environment file. Because the repository was verified public, never commit private tracker URLs, local paths, internal IDs, or secrets.

## 0A. Current state and Funding NM requirement (updated Dec 14, 2026)

This section supersedes any older statement below that no site exists, that deployment is only a later option, or that the New Mexico rows are unclassified. Verify the live repository before changing anything.

- Repository: `https://github.com/Sgbara1/nmsic-funding`, public, default branch `main`. It now contains the redacted Dec 14 data bundle plus a dependency-light static site: `index.html`, `assets/app.js`, `assets/styles.css`, canonical JSON read at runtime from `data/`, `scripts/validate.mjs`, `package.json`, and `netlify.toml`. No database, login, analytics, or runtime API. Preserve this working site and its data rules in any redesign; the Astro suggestion below is not a reason to discard verified behavior.
- Netlify: `netlify.toml` is configured with build command `node scripts/validate.mjs`, publish directory `.`, and basic headers, so failed validation stops a deploy. No Netlify site URL or confirmed GitHub-to-Netlify connection is recorded in the repository as of this update; README.md gives the one import step (Add new site, Import an existing project, GitHub, select `Sgbara1/nmsic-funding`). Do not claim a live Netlify deployment or invent a URL until Solomon confirms the connection. No environment variables or secrets are needed.
- Colors: use the existing NMSIC-site colors sampled from sic.state.nm.us on Dec 14, 2026: `#2F3E4A`, `#5B95C6`, `#09417F`, `#1C619B`, `#879FC0`, `#B1C0D6`, `#A6CADF`, `#FFFFFF`, `#FFFDF8`, `#000000`. These are sampled colors, not an official NMSIC palette; no official palette is published. Say so on the site. This supersedes the sand/clay/turquoise direction below.

### Required tab: Funding NM

Keep a **Funding NM** tab, grouped by startup, covering exactly the 18 `rounds.json` rows with `is_new_mexico: true`. The reviewed classification is stored separately in `data/nm_classification.json` (derived only from `hq_nm_presence`, `hq`, `nm_presence`, and row caveats; source facts in `rounds.json` are unchanged) and is enforced by `scripts/validate.mjs`. Do not invent headquarters or investors.

**NM-based, primary list: 8 startups, 9 rounds.** UbiQD (Los Alamos, NM); Space Kinetic (Albuquerque, NM); Bandelier Technologies (Santa Fe, NM); Daisy Genomics as one startup in two rounds, including Armonica Technologies (now Daisy Genomics); Nob Hill Therapeutics; Breezy Med (formerly Build With Robots); X-Bow Systems; Apaluma.

**NM-connected, not NM-based, separate section with the recorded reason for each: 8 startups, 9 rounds.** Qunnect (Brooklyn, NY; quantum testbed also in Albuquerque); Carbogenics (Edinburgh, United Kingdom; New Mexico Gas / NM EDD grants); Circular Genomics in two rounds (Albuquerque, NM in the 2024 row; San Diego, CA in the December 2025 row, founded in Albuquerque, UNM spinout); Photon Queue (Champaign, IL; NM expansion); Mesa Quantum (Boulder, CO; expanding NM characterisation/manufacturing); XGS Energy (Palo Alto, CA; 150 MW Meta project in NM); Pacific Fusion (Fremont, CA; Albuquerque campus / Los Lunas Build Center); Castelion (Torrance, CA; Project Ranger, Sandoval County, NM).

For every round show: the round as recorded, its total explicitly labelled an all-investor total and not SIC money, the SIC-backed VC firm attribution recorded in the data, the other investors named in the data, direct SIC money as not disclosed, caveats, and the source link. Show both counts (8 startups / 9 rounds in each section, 18 flagged rows total). Caveats control the attribution: Qunnect has no confirmed SIC-backed fund in the data (`sic_backed_funds` is empty; Roadrunner quantum-studio tenant/coalition link only), Tramway Ventures is recorded as a historic investor not named in Circular Genomics' December 2025 release, fund-vintage attribution is often not public, and older tracker rows do not systematically record other investors. Never present the 18 flagged rows as 18 New Mexico startups or an NM headquarters count.


## 1. Mission and audience

Make it possible to answer, in seconds and with sources:

- Which venture funds has the New Mexico SIC committed money to, how much, when, and under what program where known?
- Which startups in those funds' portfolios have verified, publicly reported financing rounds, who else invested where known, and what is the New Mexico connection?
- What did SIC agendas propose versus what do minutes or other primary sources confirm?
- Which businesses are on New Mexico's official Angel Investment Tax Credit qualified-business list?
- What is missing, conflicting, undisclosed, or only a verified sample?

Audience: New Mexico founders, investors, policymakers, journalists, researchers, and Solomon himself. Tone: precise, editorial, nonpartisan, useful. This is an independent tracker, not an official SIC or State of New Mexico site. Say so plainly. Do not use state seals, fund logos, company logos, photographs, or brand assets unless Solomon supplies licensed assets.

The 10-second test: a first-time visitor must understand what the SIC committed to funds, that startup rounds are a verified sample of all-investor totals, that direct SIC money per startup is not disclosed, and where to search.

## 2. Read these files before designing anything

Bundle structure:

```text
CLAUDE_REDESIGN_PROMPT.md
README.md
data/
  funds.json
  rounds.json
  meetings_index.json
  commitments_from_meetings.json
  realfile_archive_inventory.json
  document_inventory_2024_2026.json
  angel_tax_credit.json
  angel_provisional_secondary_history.json
  sic_press_releases.json
  sources.json
  watermark.json
  inputs/
    funds_existing.json
    rounds_existing.json
    rounds_new_dec14.json
coverage/
  project_readme.md
  existing_coverage.md
  press_coverage.md
  meetings_coverage.md
  angel_coverage.md
  run_log.md
```

Canonical site inputs are the files directly in `data/`, except `angel_provisional_secondary_history.json`, which is history only and must never be merged into the official Angel list. `data/inputs/` is provenance for audits, not a second set of rows to add. Do not double-count inputs and canonical files.

Private tracker spreadsheet URLs were redacted from the bundle. A redacted source is a data-quality flag, not a public citation. Do not invent a replacement URL; show that a primary public source still needs to be attached where applicable.

### Schemas

`funds.json` — 56 rows:
`fund, firm, sic_commitment_usd, commitment_date, commitment_year, program, program_note, domain_focus, stage, hq_nm_or_national, source_url, caveats, dedupe_key`

`rounds.json` — 110 rows. Common fields:
`startup, hq_nm_presence, sector, round_date, round_type, round_amount_usd, lead_investors, other_investors, sic_backed_funds, sic_direct_amount_usd, sic_direct_note, press_release_url, source_type, origin, is_new_mexico, dedupe_key`.
The 99 Nov 6 rows also carry `sector_note, round_amount_raw, other_investors_note, investor_attribution_raw, source_type_note, caveats`. The 11 Dec 14 rows also carry `hq, nm_presence, source_date`. Preserve optional fields; normalize in a typed loader without discarding caveats.

`meetings_index.json` — 54 entries:
`date, body, title, url, materials_urls, type, relevant, relevant_extracts, fund_commitments, dedupe_key`

`commitments_from_meetings.json` — 94 line items:
`date, body, meeting_type, fund, amount_usd, action, source_url`, plus `reconciliation` where recorded (including the May 26, 2026 minutes line items).

`realfile_archive_inventory.json` — archive object:
`source, inventoried_live_browser, api_attempt_2026_12_14, folders_total_incl_root, folder_tree, verified_document_counts, minutes_2026_dates, gaps, opened_primary_documents, document_inventory_2024_2026`

`document_inventory_2024_2026.json` — 12 folders, 123 documents:
`source, inventoried_live_browser, scope, documents_total, folder_counts, notes, documents`. Each document: `body, folder_type, year, folder_order, title, pdf_url, pdf_url_note, dedupe_key`. Titles are exactly as listed, in folder order; PDF URLs only for files actually opened.

`angel_tax_credit.json` — 9 official rows:
`company, qualified_business_name_as_published, year_approved, certification_year, certification_date, address_as_published, phone_number_as_published, city_location, sector, amounts_as_published, amount_notes, investors, source_url, source_title, source_type, record_status, as_of, retrieved, columns_as_published, notes, dedupe_key, sic_overlap, sic_overlap_note`

`sic_press_releases.json` — 5 entries: `title, date, url, summary, funds_amounts_mentioned`. Two are SIC venture press releases; the rest are labelled publications or an index. Keep that distinction.

`sources.json` — 13 rows: `source, url_or_reference, what_it_covers, row_type`. Only 9 are sources; 4 are verification or gap notes.

`watermark.json` — last checked date, counts, source state, Angel file hash, and gaps. Drive “data as of” and coverage UI from data where practical instead of hard-coding prose counts.

## 3. Exact current coverage, Dec 14, 2026

Compute displayed counts from the files and add tests for these starting values. If Solomon gives you newer files, newer files win and you must report what changed.

### Funds

- 56 SIC venture commitments, 54 quantified, **$2,387,500,000 in quantified SIC commitments to funds**.
- Blank and excluded from the total: Greenoaks SMA / Greenoaks 6 and Cure Ventures Fund II.
- Commitment years: 2021: 4; 2022: 5; 2023: 8; 2024: 10; 2025: 23; 2026: 6.
- 4 rows are labelled NM and 52 National in `hq_nm_or_national`.
- 49 original rows are labelled NM Strategic Venture Capital Program; 7 additions have `program: null`. Do not infer their program.
- Preserve conflicts in row caveats, including the May 26, 2026 minutes flags below (8VC Fund VII versus existing 8VC Fund V; Up Abundance $26M reallocation within the existing $80M UP aggregate; Outlander, AV/Airbus Ventures V, and DCVC Energy + Climate II already recorded), Antler $15M plus a $50M agenda top-up equalling $65M pending minutes, with only $65M counted; Builders VC III $62M press release versus $60M tracker/re-vote; J2 Argonne $14.5M versus $15M; Tramway II versus III naming; Frontier naming; unspecified DCVC top-up target.

### Startups and rounds

- 110 rounds: 99 from the Nov 6 tracker plus 11 Dec 14 press-expansion rounds. **Verified sample, not a census. No fund is fully covered.**
- 93 exact distinct `startup` strings, but former-name and naming variants mean this is not automatically a clean distinct-company count. Audit before publishing a company count.
- 103 rounds have a numeric `round_amount_usd`; 7 are null. Some numeric values include debt, credit, grants, tranches, or a reported floor. Read caveats and raw text. Do not create a heroic “capital unlocked” or SIC impact total.
- `sic_direct_amount_usd` is null for all 110. Display: **“Not disclosed — SIC is an LP in the fund.”**
- Sector is present for only 11 rows and `other_investors` is nonempty for only 10. Do not build a sector chart or investor leaderboard that implies completeness.
- Existing 99: 45 original company/fund/wire sources and 54 aggregator or news/trade sources. Aggregator rows need re-verification before strong external claims.
- Menlo, TCG, Greenoaks, and Cure have no portfolio rows in the existing data. Absence means no verified row here, not no investments.
- Fund-vintage attribution is generally not public. Some named funds are historic, existing, early, or incubator investors, not confirmed participants in that round. Surface row caveats.
- Qunnect is not a confirmed Roadrunner Fund I portfolio company. Casimir's announced $12M seed carries a June 2026 SEC whistleblower complaint caveat, unadjudicated. Castelion, X-Bow, Apaluma, Pacific Fusion, Space Kinetic, and others have row-specific caveats that must travel with the numbers.
- **New Mexico flag warning:** 18 rows have `is_new_mexico: true`, but that field mixes New Mexico HQ/base companies with out-of-state companies that have New Mexico operations, projects, grants, or history. Do not label 18 as “New Mexico startups” or “NM HQ.” Design separate, auditable concepts such as “NM HQ/base as sourced,” “NM operations or project,” and “NM history/link,” derive them transparently from `hq_nm_presence`, `hq`, and `nm_presence`, and include a review file for ambiguous rows. If you cannot classify a row from the bundle, leave it unclassified.

### Meetings

- 54 meeting or referenced-meeting entries, 33 relevant; 94 commitment line items, 9 with null amounts. Entries are not the same as meetings held.
- Bodies in the index: State Investment Council 45, Investment Committee 5, Private Equity Investment Advisory Committee 2, Audit Committee 1, Audit & Risk Committee 1.
- Live archive inventory Dec 14: 92 folders including root. SIC agendas 2013–2026, packets 2014–2026, minutes 2013–2026 plus archived minutes 2003–2012; Council Investment Committee agendas only 2015–2026; Governance 2015, 2016, 2017, 2018, 2024, 2025, 2026; Audit 2015–2026.
- 2024–2026 folder-by-folder title inventory completed Dec 14: 12 folders, 123 documents, exact titles in folder order in `document_inventory_2024_2026.json`. SIC agendas 2026: 11, 2025: 12, 2024: 11; SIC meeting materials 2026: 10, 2025: 10, 2024: 10; SIC minutes 2026: 5, 2025: 11, 2024: 11; Council Investment Committee agendas 2026: 10, 2025: 12, 2024: 10. Also verified: Audit 2026: 3; Governance 2026: 5. No July SIC documents in 2024–2026 (the Council Investment Committee does list July 15, 2025); no December 2026 documents as of Dec 14. PDF URLs only for files actually opened; GUIDs were not invented.
- 2026 minutes found through May 26 only; no June–November 2026 minutes in the archive as of Dec 14. PEIAC is mentioned in page prose, but no PEIAC folder was exposed.
- Full-archive per-document census still not achieved. RealFile hides PDF GUIDs until a file is opened in a live browser, and no documented listing endpoint was found. Remaining: most PDF GUIDs, older/Audit/Governance titles, packet/minute extraction beyond spot-checks, June–November 2026 minutes, and PEIAC. Never say “all meeting notes.”
- May 26, 2026 minutes reconciliation: Outlander IV/Opportunity I $50M, AV/Airbus Ventures V $20M, and DCVC Energy + Climate II $50M were already recorded as May 2026 SVCP; Up Abundance $26M is a reallocation from Up Labs within the existing $80M November 2024 UP aggregate; 8VC Fund VII $40M conflicts with the existing 8VC Fund V $40M name and is flagged, not renamed or double-counted; Ampersand 2026 $75M (healthcare private equity) and Valiant Peregrine Fund 3 $50M (growth equity) are kept as minutes line items outside the VC funds scope. Funds are unchanged: 56, $2,387,500,000. November 17/24, 2026 Greenoaks/Alpine/H.I.G. items remain proposals or recommendations, not totals.
- Agenda vote items are proposals unless minutes or another primary source confirm approval. Cure Ventures II $50M and Greenoaks 7 $100M agenda items were not added to the funds total. Keep proposed, approved, reported, and unknown statuses visually and verbally distinct.

### Angel Investment Tax Credit

- Official NM Taxation and Revenue Department list retrieved Dec 14, 2026: 9 rows, 7 distinct businesses, footer “2nd Quarter QB 2026,” no specific as-of date.
- Published columns only: Year Approved, Qualified Business Name, Address, Phone Number.
- 2025: Telemetry Insight, Inc; GridFlow, LLC; PXL8 Powders; Build With Robots, Inc; Nature's Toolbox, Inc.; YEEO Eco-Safe Inc. 2026: PXL8 POWDERS; Telemetry Insight, Inc; Eden Radioisotopes, LLC.
- The state file does not publish approval month/day, email, website, contact, industry, investment or credit amounts, removals, or pre-2025 rows.
- Only SIC-round overlap found: Build With Robots, Inc = Breezy Med, formerly Build With Robots. Its round amount and direct SIC amount are undisclosed.
- The 6 provisional secondary records are not the official list. Terra Vera, Parting Stone, and BennuBio must not appear as current official rows, and UbiQD must not be presented as on this official file.
- Public business addresses and phones are exactly as published. You may show them with the source and quarter, but do not enrich them with personal data.

## 4. Non-negotiable money and evidence rules

Never blur these categories in copy, charts, tooltips, totals, URLs, metadata, or social cards:

1. **SIC commitment to a fund**.
2. **Startup round total from all investors**, sometimes including debt, credit, grants, or tranches.
3. **Direct or look-through SIC money to a startup**: not disclosed for all 110 current rounds.
4. **Angel tax credit**.
5. **Angel investment amount**.

Every dollar needs a source link or an explicit “primary public source still needed” flag, plus its status and caveat. Blank means undisclosed or unverified, never zero. Do not estimate SIC's share of a round from fund size, commitment size, ownership, or any other proxy. Do not add agenda proposals to confirmed commitment totals. Do not add Angel figures to SIC figures. Do not call the startup sample a portfolio census, impact total, leverage ratio, jobs result, or return.

## 5. Design direction

Build an editorial data product with the clarity of a great newspaper database and the speed of a modern dashboard. New Mexico identity through restraint: high-desert light, sand, clay, turquoise used sparingly, deep ink, generous space, strong typography. No kitsch, no stock desert hero, no gradients as decoration, no fake maps, no logo wall.

Requirements:

- First viewport: name, one-sentence explanation, data-as-of date, three or four numbers with context, and universal search. The money distinction must be visible without opening a methodology page.
- Views, as routes rather than one endless tab pile where practical: Overview, Funds, Startups/Rounds, Meetings, Angel Tax Credit, Sources and Methodology. Detail pages or durable detail views for each fund, startup/round, and meeting entry, with stable slugs derived from dedupe keys.
- Universal search across funds, firms, startups, investors as recorded, meetings, and Angel businesses. Fast filters, sorting, clear active-filter chips, shareable query parameters, useful empty states, and keyboard access.
- Funds: commitment, date/year, program or “not stated,” focus, stage, NM/national label, caveats, source, linked verified rounds with a sample warning.
- Startups: round total labelled “all investors,” date/type, SIC-backed fund attribution and its limits, lead/other investors only where recorded, NM connection type, direct SIC amount not disclosed, source type, caveats.
- Meetings: body, date, type, relevant extracts, line items, action/status, original document links, archive coverage visualization that shows folders and verified counts without pretending every document was extracted.
- Timeline: SIC commitments by year is supported. Meeting proposals may be overlaid only if status is unmistakable and totals cannot be confused.
- Charts only where data supports them: quantified commitments by year, fund count by year, coverage completeness, archive folders/counts. No sector donut from 11 populated rows. No map unless locations are structured and audited; Angel addresses alone do not justify a decorative map. Every chart needs a table or text equivalent, source, denominator, and caveat.
- Make uncertainty beautiful and legible: source quality, proposed versus confirmed, undisclosed, conflict, sample, and missing-primary-source states should be a designed system, not footnotes in gray 10px type.
- Mobile first in practice, not a squeezed desktop table. Accessible color contrast, focus states, semantic headings, labels, reduced motion, and WCAG 2.2 AA intent. Light and dark themes only if both are genuinely polished; otherwise ship one excellent theme.
- Performance: static HTML, minimal JavaScript, no client framework payload for static prose, no external font or chart dependency unless justified. The full dataset is small; search should feel instant.
- Print and citation views are welcome if they do not compromise the core. Each detail page should make “copy citation” easy.

## 6. Tech choice

Use **Astro with TypeScript and static output**. Justification: the data is small, public, and JSON-based; Astro gives durable routes, fast static pages, typed data loading, and small interactive islands for search and filters without running a server or database. Use vanilla TypeScript islands or one small framework only where interaction earns it. Prefer custom accessible SVG charts over a heavy chart library.

Keep canonical JSON in the repository under `data/`. Validate it at build time with schemas. Derived classifications and slugs must be generated by documented code or stored in a separate reviewed file, never by silently editing source facts.

Suggested structure:

```text
data/                 canonical JSON and watermark
coverage/             coverage and methodology source notes
scripts/              validation, audit, and update helpers
src/
  components/
  layouts/
  lib/                typed loaders, money/status formatting, search index
  pages/
tests/
README.md
DATA_DICTIONARY.md
UPDATE_RUNBOOK.md
```

No database, login, analytics, cookies, or external API at runtime unless Solomon asks. Deployment can come later; make static output deployable to GitHub Pages, Netlify, Vercel, or Cloudflare Pages without locking the code to one host.

## 7. Daily update system design

Document and scaffold, but do not falsely claim automation is live.

The update pipeline must be incremental and idempotent:

1. Read `data/watermark.json` and the run log.
2. Check the SIC meeting materials archive, SIC publications, original fund/company press releases, and the official TRD Forms & Publications folder `Tax Credits (TC) / Angel Investment`.
3. RealFile and the TRD folder may require a live browser or an agent because document links are not exposed in ordinary text. Design an agent handoff format for newly opened documents; do not build brittle scraping, bypass access controls, ignore rate limits, or hammer public sites.
4. Upsert by `dedupe_key`; preserve caveats, conflicts, former names, source type, and proposed versus confirmed status.
5. Compare Angel file title, URL, row count, and extracted-row hash before reprocessing.
6. Validate schemas, counts, totals, duplicate keys, broken internal links, and money-rule invariants. A failed validation must stop publication.
7. Update watermark and append a run log with sources checked, rows added/changed, blockers, and exact coverage. Open a pull request or produce a review diff for material changes rather than silently publishing uncertain extractions.
8. Notify Solomon only on meaningful change or a blocked source.

If you add GitHub Actions, limit the first version to validation and build checks. Do not schedule a scraper or agent, add secrets, or enable deployment without Solomon's explicit approval.

## 8. Verification and acceptance criteria

Do not say done until all of these pass:

- Repository state and visibility verified (public on Dec 14, 2026); no secrets, personal emails, tokens, private spreadsheet URLs, local paths, or internal IDs in the tree or history.
- `npm install`, typecheck, data validation, tests, production build, and local preview all succeed from a clean checkout.
- Tests prove starting counts: 56 funds, 54 quantified, $2,387,500,000; 110 rounds, 103 numeric round totals, 0 disclosed direct SIC startup amounts; 54 meeting entries, 33 relevant, 94 line items, 9 null line-item amounts; 12 inventoried 2024–2026 folders and 123 document titles; 9 Angel rows and 7 distinct businesses; 92 archive folders.
- Tests fail if agenda proposals enter the confirmed funds total, Angel provisional history enters the official list, duplicate dedupe keys appear within a canonical dataset, or a round total is labelled SIC money.
- Search and filters tested with real examples, including Breezy Med / Build With Robots, Cure Ventures, Greenoaks, Antler, Eden Radioisotopes, a null amount, a conflict, and an empty result.
- Every route and detail page builds; internal links checked; external source URLs preserved exactly except redacted private tracker links.
- Visual screenshot check at mobile and desktop widths for overview, funds, startups, a detail page, meetings, Angel, and methodology. Fix overflow, contrast, focus, table, and chart-label problems you see.
- Keyboard-only search and filters work. Charts have text/table equivalents. No console errors.
- README explains local run, data rules, coverage, update process, and deployment options without claiming a census or live automation.
- Commit with a clear message and push if authenticated. Report the repository URL, branch, commit, local run command, test results, screenshots or where to view them, and every remaining gap.

## 9. Stop rules

Stop and ask Solomon if: GitHub authentication or repository ownership is unclear; the repository contains unrelated work; a newer dataset conflicts with this snapshot; you need to make anything public; a source requires credentials, payment, or bypassing a control; a classification would change a headline number; or deployment, analytics, a custom domain, scheduled automation, or secrets are involved.

Start by reading the bundle and reporting back the counts and three design risks you found. Then build.
