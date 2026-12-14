# NM SIC funding — daily maintenance README

Space slug: `[internal space slug redacted]` (never create a duplicate; update this space via artifact.edit)
Goal: [internal goal redacted]. Daily cron already exists: [internal scheduled job redacted]. Do not create another schedule.

## Datasets (hidden_files/)
- funds.json — 56 SIC VC commitments (54 quantified, $2,387,500,000). Key: dedupe_key = normalized fund|commitment date/year.
- rounds.json — 110 rounds (99 Nov 6 + 11 Dec 14). Key: dedupe_key = normalized startup|round_date or type|amount. Origin field distinguishes.
- meetings_index.json — 54 entries, 33 relevant. Key: source URL|date|body. meetings/commitments_from_meetings.json 94 line items (9 null). meetings/document_inventory_2024_2026.json — 12 folders, 123 exact titles 2024-2026, PDF URLs only if opened. meetings/realfile_archive_inventory.json — 92 folders incl root, verified folder counts, opened primary agendas, API blocker.
- press/sic_press_releases.json; existing/sources.json; existing/, meetings/, press/ coverage .md files.
- angel_tax_credit/angel_tax_credit.json — OFFICIAL NM TRD list retrieved live browser Dec 14, 2026: 9 rows, 7 distinct businesses, footer 2nd Quarter QB 2026, no specific as-of date. Source https://klvg4oyd4j.execute-api.us-west-2.amazonaws.com/prod/PublicFiles/34821a9573ca43e7b06dfad20f5183fd/58c42738-af37-4965-92dc-26ed62c5c6c2/Angel%20Investment%20QB%20Listing%202nd%20Quarter.pdf via Forms & Publications TRD Public / Tax Credits (TC) / Angel Investment (JS folder navigation, live browser; exactly 2 files, other TRD-41404). Provisional 6 secondary records separate in angel_provisional_secondary_history.json. Overlap: only Build With Robots = Breezy Med in rounds.json.
- watermark.json, run_log.md

## Sources
- SIC meeting materials: https://www.sic.state.nm.us/council-committees/meeting-materials/ — live-browser inventoried Dec 14, 2026 (92 folders; counts in realfile_archive_inventory.json); 2024-2026 SIC/CIC titles captured folder-by-folder (123); most PDF GUIDs and older/Audit/Governance titles still require live-browser opening. No SIC minutes Jun-Nov 2026 as of Dec 14; PEIAC no folder exposed. Never claim all.
- Nov 6 Google Sheet: [private tracker spreadsheet URL redacted] (read-only unless clean non-destructive update)
- NM TRD Angel Investment Credit: https://www.tax.newmexico.gov/individuals/new-mexico-angel-investment-credit/ and Forms & Publications Tax Credits (TC)/Angel Investment folder.
- Press releases: original company/fund/SIC preferred over aggregators. Public sources only; browser search/open or live browser, never curl scraping.

## Money rules (never blur)
(a) SIC commitment to VC fund != (b) startup total round size (all investors) != (c) SIC direct amount to startup (null/not disclosed for all 110; SIC is LP) != angel tax credit != angel investment. Every dollar sourced; blank/undisclosed where unknown. Preserve conflicts: Antler $15M+$50M=$65M pending minutes; Greenoaks SMA/Cure II blank; Builders VC III $62M vs $60M; Casimir complaint unadjudicated.

## Daily update steps
1. Read watermark.json + run_log.md; if initial_build_state in progress and space build running, do not edit space concurrently.
2. Check SIC archive (live browser for RealFile), SIC press, fund/startup press since watermark, TRD Angel folder (live browser JS folder navigation: Forms & Publications → Tax Credits (TC) / Angel Investment; compare URL/rows/hash in watermark). Incremental/idempotent: upsert by dedupe_key, never duplicate, keep caveats.
3. Update watermark (last_checked, coverage counts, Angel URL/date/rows/hash), append run_log.md.
4. If datasets changed, artifact.edit slug [internal space slug redacted] instructing builder to re-embed hidden_files datasets exactly, keep caveats/gaps, counts must match. Verify render/filters.
5. Never claim all/census unless coverage files prove it.
