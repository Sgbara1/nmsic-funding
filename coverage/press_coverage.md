# SIC press-release coverage expansion — Dec 14, 2026

## Exact coverage
- **11 NEW rounds** in `rounds_new.json`, not in the Nov 6 local sample (brief: 99 rounds in tracker; local files group-a/b/c read first). 6 are New Mexico-HQ (`is_new_mexico=true`, defined as NM HQ/base in source): Armonica Technologies 2021, Nob Hill Therapeutics 2024, Breezy Med 2025, X-Bow Systems 2025, Daisy Genomics 2025, Apaluma 2026. Others: XGS Energy, HavocAI, Perseus Materials, K2 Space, Castelion.
- **5 entries** in `sic_press_releases.json`: 2 SIC venture press releases, plus SVCP annual-report page, 2026 SVCP 2-pager, and press index (labelled as publications/index, not press releases).
- **Census NOT achieved.** This is a quality verified supplement, prioritising NM and 2025-2026. Large portfolios (Lightspeed, 8VC, Khosla, Lux, Antler etc.) remain far from complete, as prior files warned.
- Google Sheet was not read; duplicate check was against local .md files, which the brief said to read first and sheet was optional ("may").

## Money distinction (critical)
(a) SIC commitment to a fund (e.g. DCVC $50M) ≠ (b) startup round total in `round_amount_usd` ≠ (c) SIC direct amount to startup. For all 11 rows (c) is `null` — no source disclosed it. Do not present round totals as SIC dollars.

## Search strategy
Public web only via browser.search/browser.open (no curl/scraping). Queries: SIC Strategic Venture Capital / site:sic.state.nm.us press releases; NM startup funding 2025/2026; targeted gap names from prior files (X-Bow/Crosslink, K2/Lightspeed, XGS/Anzu, UP.Abundance, Tramway portfolio, Roadrunner, Antler NM, Scout/J2/Builders NM, Breezy Med, Perseus, Vitazi.ai, HavocAI, Nob Hill, Playground Genesis). Preferred original/company/fund press release; aggregators used only for discovery. No blocks/rate limits encountered in searches used.

## Duplicate-check method
Read group-a (30 rounds), group-b, group-c (29 rounds) in full; matched candidate by startup + round date/type/amount against those tables and notes. Excluded e.g. Mesa Quantum, Photon Queue, UbiQD $20M, Castelion Series B, K2 Series B, Space Kinetic, Bandelier, Circular Genomics (already present). New rounds for existing startups kept only if different round (Castelion C, K2 D, HavocAI $85M, XGS $13M).

## Caveats / conflicts flagged in JSON
- Apaluma: exact July 2026 day conflicts (16-21 July across sources) — date null.
- Castelion: headline $1B, components $800M equity + $250M credit.
- X-Bow: "over $105M" total Series B, recorded as 105,000,000 floor. A Nov/Dec 2026 SEC Form D raise was seen in aggregators with no public announcement — excluded (not a press release, investors undisclosed).
- XGS $13M: Anzu is historic investor; release says inside investors, does not name Anzu in round. Perseus: Roadrunner early/incubator, not named in Lockheed strategic round; HQ coverage conflicts Knoxville/Albuquerque.
- Vitazi.ai: only SEC Form D / databases found, no press-release round — excluded.
- Breezy Med and Perseus amounts undisclosed — null.

## Funds with no NEW rows in this pass
Antler, Dangerous, Next Frontier, TK MediaTech, J2, Acequia, Morpheus, Lux, Khosla, DCVC, Playground, At One, Thayer, Airbus, Builders, Lowercarbon, Root, Frist Cressey, Upfront, 8VC, UP.Abundance (launch release found, no new amount-verified round), America's Frontier Fund, KittyHawk. Absence means no new verified row in this pass, not no investments.

## Gaps
No distinct Antler U.S. New Mexico portfolio press release found; Roadrunner Fund I still no public portfolio list; SIC press index fetched text shows no venture press release newer than 2023-2024 item at top; 2025-2026 SIC commitments appear in board/reporting coverage rather than SIC press releases found here — do not treat third-party commitment reporting as SIC press releases without board materials.
