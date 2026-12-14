# NMSIC meeting materials — exact coverage (Dec 14, 2026)

**'All' cannot be claimed.** The primary archive https://www.sic.state.nm.us/council-committees/meeting-materials/ was fetched Dec 14, 2026 and returned only introductory text (9 lines): it says the Council meets monthly in public, agendas/public materials are provided before each meeting, Investment and Audit Committee agendas and historical Private Equity Investment Advisory Committee agendas/minutes are available, and to click a document below. The document list itself did not appear in text fetch (apparently a JavaScript/RealFile widget), and this subagent cannot operate a live browser. No curl/scraping was used, per instructions.

Therefore this is an inventory of what public search/text fetch exposed: indexed primary RealFile PDFs, SIC calendar events, agenda mirrors, the SIC Jan 8, 2025 venture release, and clearly-labelled secondary reports of meeting materials. A live-browser agent must open the materials page, enumerate every folder/document in the widget, and download packets to claim exhaustive coverage.

## Counts in meetings_index.json

- Entries inventoried: **52** (includes month-only commitment records and referenced/calendar meetings, each typed as such)
- Relevant (PE/VC/NMPEIP/SVCP) entries: **30**
- Fund-commitment line items: **80** (8 with amount null)
- Detailed primary agenda/minutes extracts: Jan 24 2023 minutes, Apr 25 2023 minutes, Nov 28 2023 agenda, Jun 25 2024 agenda, Jun 24 2025 agenda, Oct 20 2026 Investment Committee agenda; plus agenda mirrors Mar 25, Apr 22, May 27, Aug 26 2025 (snippets incomplete for Mar/Apr).

## By year and body (entries, not meetings held)

| Year | Audit & Risk Committee | Audit Committee | Investment Committee | Private Equity Investment Advisory Committee | State Investment Council | Total |
|---|---|---|---|---|---|---|
| 2004 | 0 | 0 | 0 | 1 | 0 | 1 |
| 2005 | 0 | 0 | 0 | 1 | 0 | 1 |
| 2022 | 0 | 0 | 0 | 0 | 2 | 2 |
| 2023 | 0 | 0 | 0 | 0 | 11 | 11 |
| 2024 | 0 | 0 | 2 | 0 | 10 | 12 |
| 2025 | 0 | 0 | 0 | 0 | 12 | 12 |
| 2026 | 1 | 1 | 3 | 0 | 8 | 13 |

## Archive scope stated by SIC

- Meeting calendar: Council at least 10 times/year, traditionally 4th Tuesday 9am; Investment, Audit and Governance committees (https://www.sic.state.nm.us/council-committees/meeting-calendar/).
- About page snippet: agendas, materials and minutes from the past decade are available — not verified document-by-document here.
- Governance Committee: **0 documents extracted**. Audit/Audit & Risk: calendar dates only. Historical PEIAC: only 2004-04-07 and 2005-03-09 mirrors found.

## Gaps / unreachable

1. Entire RealFile document list on the materials page (folders, packets, minutes, notes) — listed in live UI presumably, unreachable via text fetch; exact document count unknown.
2. Most 2021-2022, 2024-2026 monthly packets/minutes, committee packets, and vote outcomes for agenda-only items.
3. 2021 venture commitments in the prior tracker (e.g. Scout/Anzu/CerraCap/KittyHawk) were found only in a secondary timeline, not primary meeting docs, so they were not entered as meetings here.
4. Cure Ventures Fund II amount/date: listed in Dakota Q4 2025 with no per-fund amount; PitchBook snippet shows NMSIC as LP with blank commitment. **Still null.**
5. Greenoaks SMA: Dakota lists the name with no amount; PEI Oct 30, 2025 reports up to $75M to a Greenoaks fund of one. Retrieved snippets do not prove SMA = that fund of one, so kept separate/null for SMA.
6. Builders VC III conflict: SIC PR $62M (Sep 2024) vs Dakota October re-vote $60M.
7. Oct 27, 2026 body label conflicts in secondary sources (council vs investment committee).

## Caveat checks

- **Antler resolved arithmetically, pending minutes:** $15M Oct 2024 (SIC PR + Dakota Oct 29 materials) + $50M top-up on primary Jun 24, 2025 agenda = $65M, matching SVCP annual report $65M July 2025 (https://www.edd.newmexico.gov/wp-content/uploads/2026/05/SVCP-Annual-Report-2025.pdf). Do not count $65M as a third commitment.
- Frontier/Roadrunner Aug 2024 was reported as a split/reallocation of a prior $100M Frontier commitment; avoid double-counting.
- Agenda amounts are recommendations requiring a vote unless a source says approved; `action` fields preserve that distinction.
- Prior tracker (56 VC commitments, $2,387,500,000, Feb 2021-May 2026) was not in the workspace files available here and was not reconciled line-by-line.

## Update Dec 14, 2026 — live-browser archive inventory + API attempt

Full structured inventory: `meetings/realfile_archive_inventory.json`.

- **92 folders incl. root** (Meeting Materials, Minutes & Agendas): SIC Agendas 2013-2026 (14), Meeting Materials/packets 2014-2026 (13), Minutes 2013-2026 (14) + Archived Minutes 2012-2003 (File 10 - 2012, 2003-2011); Council Investment Committee agendas only 2015-2026 (12); Governance 2026, 2025, 2024, 2018, 2017, 2016, 2015; Audit 2015-2026 (12). **PEIAC is mentioned in page prose but no folder is exposed.**
- Verified document counts (folders checked live): SIC Agendas 2026=11, 2025=12; Packets 2026=10, 2025=10; Minutes 2026=5 (Jan 27, Feb 24, Mar 24, Apr 28, May 26 — **none Jun-Nov 2026 as of Dec 14**), 2025=11, 2024=11; CIC 2026=10; Audit 2026=3; Governance 2026=5. These are verified folder counts, not a per-document census.
- API attempt: account/root/widget IDs confirmed from the site's public WordPress API (root 8be2922a-b52b-4897-83f4-2d8a6b5a4b56, widget 709d9eb6-9e87-4d2e-a163-9532fe66e3a4; slight transcription differences from the handoff). No documented RealFile listing endpoint found; a small number of ordinary public GET attempts to plausible listing paths returned 404 (no 403/429, no credentials, no bypass, no further probing). Blocker: Open File is javascript:void(0), PDF GUID appears only after live-browser opening; a census needs live-browser folder-by-folder opening or browser network inspection of the widget.
- Primary agendas now in datasets: Nov 25, 2025 SIC (Acequia $15MM, Frist Cressey IV $40MM, Morpheus III $15MM, Anzu amount not shown, Cure Ventures II $50MM, Lux IX $50MM, Scout V $15MM — proposed votes, not minutes-confirmed), Oct 20, 2026 CIC (incl. Arcmont debt $150MM), Nov 17, 2026 CIC, Nov 24, 2026 SIC (Greenoaks 7 $100MM re-up, Alpine X $100MM, HIG Infra II $150MM + $165MM co-invest, SVCP annual review — proposed; approvals secondary-reported only).
- Dataset counts after update: **53 meeting entries, 31 relevant, 87 commitment line items (9 null)**. funds.json unchanged in count/total: 56 commitments, $2,387,500,000. Cure II and Greenoaks SMA remain blank/not counted; agenda proposals were NOT added to totals. Greenoaks 7 is flagged in caveats, not in funds total.

## Update Dec 14, 2026 — 2024-2026 folder-by-folder title inventory (supersedes title gaps above for these folders)

- All 12 folders opened live: SIC Agendas 2026=11, 2025=12, 2024=11; SIC Meeting Materials 2026=10, 2025=10, 2024=10; SIC Minutes 2026=5 (Jan 27-May 26, no Jun-Nov 2026), 2025=11, 2024=11; Council Investment Committee agendas 2026=10, 2025=12, 2024=10. **123 documents**, exact titles in folder order in `meetings/document_inventory_2024_2026.json`. No July SIC documents 2024-2026 (CIC does list July 15, 2025); no December 2026 documents as of Dec 14. PDF URLs only for files actually opened; GUIDs not invented.
- May 26, 2026 minutes reconciliation: Outlander IV/Opportunity I $50M, AV/Airbus Ventures V $20M, DCVC Energy + Climate II $50M already recorded May 2026 SVCP; Up Abundance $26M is a reallocation from Up Labs within the existing $80M Nov 2024 UP aggregate; 8VC Fund VII $40M conflicts with existing 8VC Fund V $40M name (flagged, not renamed/double-counted); Ampersand 2026 $75M (healthcare private equity) and Valiant Peregrine Fund 3 $50M (growth equity) kept as minutes line items out of VC funds scope. Nov 17/24, 2026 Greenoaks/Alpine/H.I.G. remain proposals/recommendations, not totals.
- Counts: **54 meeting entries, 33 relevant, 94 commitment line items (9 null)**. Funds unchanged: **56, $2,387,500,000**. Remaining: most PDF GUIDs, older/Audit/Governance titles, packet/minute extraction beyond spot-checks, Jun-Nov 2026 minutes, PEIAC.
