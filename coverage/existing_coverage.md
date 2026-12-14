# NMSIC/SIC existing research — coverage and reconciliation

Consolidated Dec 14, 2026 from existing data only. No web census was redone, and the Google Sheet was read read-only.

Sheet: [private tracker spreadsheet URL redacted]
Local: `[local research folder]/` (NM_Capital_Continuum.pdf, SIC_VC_Investments_2023_2024_PR.pdf, group-a/b/c portfolio files), `[local memory note, Nov 6 2026]` lines 66-93.

Personal email addresses present in the sheet's Sources tab were redacted in `sources.json` for webpage use; URLs are otherwise preserved exactly.

## Money distinction — do not conflate

- (a) `sic_commitment_usd` in funds.json = SIC commitment to a VC fund.
- (b) `round_amount_usd` in rounds_existing.json = startup's total round size, from all investors.
- (c) `sic_direct_amount_usd` = amount a startup received directly/indirectly from SIC. **This is null for all 99 existing rounds** — no existing source states it. SIC is an LP in the named fund(s); each row carries that note. Never present (b) as SIC money.
- Example kept null on purpose: Photon Queue's $500k NM EDD/Roadrunner funding is not stated to be SIC direct money.

## funds.json — 56 commitments, reconciled

- 56 rows; 54 with amounts, 2 blank (Greenoaks SMA / Greenoaks 6, Cure Ventures Fund II — unverified, excluded from total).
- Total quantified: **$2,387,500,000**, exactly matching the VC Firms tab TOTAL row.
- Reconciliation: original tracker tab 49 commitments, Feb 2021–May 2026, $2,052,500,000 (re-summed from the tab, matches its stated total) + 7 additions, of which 5 quantified at $335,000,000 (Lightspeed 2022 $60M; DCVC top-up $15M; Menlo $90M; TCG Crossover $50M; Lightspeed AI Renaissance $120M) and 2 blank = $2,387,500,000.
- Program: 49 original rows are labelled NM Strategic Venture Capital Program (original tracker tab). The 7 additions have `program: null` — the sheet does not state a program per row, so none was assumed. Context from the Jan 8, 2025 SIC PR: NM Private Equity Investment Program (NMPEIP), up to 11% of the ~$10B Severance Tax Permanent Fund; SIC ~$59B; $416.5M in 2024 to 12 funds, $350M+ in 2023, $774M across 20+ funds since Nov 2022. NM_Capital_Continuum.pdf is context only, not a source of commitment amounts.
- NM-HQ funds in sheet: Roadrunner Fund I, Tramway Ventures II, Dangerous Ventures New Mexico I, Acequia Capital Origin.
- Commitment years: 2021: 4, 2022: 5, 2023: 8, 2024: 10, 2025: 23, 2026: 6.

### Fund discrepancies (carried in per-row caveats)
- Antler U.S. New Mexico: PR Oct 2024 $15M vs tracker/annual report Jun 2025 $65M, unresolved; only $65M counted.
- J2 Ventures Argonne: PR $14.5M vs tracker $15M (used). Builders VC Fund III: PR $62M vs tracker $60M (used).
- Tramway: PR "Ventures III" vs tracker "Ventures II" (sheet uses II; Group A says III in fact).
- Frontier Fund I Alpha (PR) = America's Frontier Fund (tracker), same $50M, not separate.
- Lightspeed 2022 exact month/fund names unverified; DCVC top-up target fund unspecified; Greenoaks/Cure dates and amounts unverified.

## rounds_existing.json — 99 rounds, verified sample NOT census

- 99 rows, 86 unique startups, 2021–2026, each with a press-release/coverage link preserved exactly.
- 94 with exact numeric round amounts totalling **$9,190,100,000 in total round size (all investors, NOT SIC money; includes non-equity where noted, e.g. Fervo $255M = $135M equity + $120M debt/LOC, Carbogenics $3M equity+grants)**. Do not use this total as an SIC impact figure without that label.
- 5 null amounts: Delos Data (sheet ">$100,000,000"), Axiado Series C+ ("$100,000,000+") — lower bounds only, raw text kept in `round_amount_raw`; TravelX, Instrumental, Bandelier Technologies undisclosed.
- Source type: 45 original (company/fund site or wire), 54 aggregator (aggregator/database or news/trade coverage). Aggregator rows should be re-verified before external use.
- Sector is null for all rows and other_investors is empty: neither was systematically recorded in the existing sheet/group tables, and neither was invented. `investor_attribution_raw` preserves the sheet text verbatim; lead_investors is filled only where explicit in the sheet or group notes (55 of 99).
- NM: 4 NM-linked HQ companies / 5 rounds as recorded Nov 6 — Circular Genomics $8.3M (Albuquerque, Jan 2024) + $15M (HQ listed San Diego, Dec 2025), UbiQD $20M (Los Alamos), Space Kinetic $12M (Albuquerque), Bandelier undisclosed (Santa Fe). Other NM presence is operational, not HQ (Pacific Fusion, Castelion, Mesa Quantum, Photon Queue, XGS Energy, Qunnect testbed, Carbogenics grants).
- Largest rounds: Saronic $1.75B, Pacific Fusion $900M, Blue Energy $380M, Cato Networks $359M, Castelion $350M. Note Nov 6 memory listed Cato/Castelion/Together AI after Pacific Fusion and did not mention Blue Energy $380M; the sheet row exists and is included.

### Coverage caveats
- No fund is fully covered. Large national portfolios (Khosla, Lux, Lightspeed, 8VC, Crosslink, Antler 2,000+ globally, etc.) are sampled; many seed rounds are never press-released.
- Menlo, TCG, Greenoaks, and Cure have no portfolio rows.
- Fund-vintage attribution is generally not public — releases name the firm, not the specific SIC vintage. Some attributions are historic/existing/early investors, not confirmed participants in that round (flagged per row).
- Qunnect is NOT a confirmed Roadrunner Fund I portfolio company (tenant/coalition only); its `sic_backed_funds` is empty.
- Casimir $12M seed: June 2026 SEC whistleblower complaint, unadjudicated; round as announced, technology claims not verified.
- Unverified fields remain: e.g. Helicity Space and Focused Energy dates, several HQs, Basalt Health approximate date, Mesa Quantum $11.8M round type.
- Space Kinetic $12M cited reporting vs $12.9M PitchBook; Pacific Fusion $900M milestone-tranched.

## sources.json — 13 rows

13 Sources-tab rows, but only 9 are sources; 4 are verification/gap notes (labelled `row_type`). Nov 6 memory's "13 sources" counts all rows.

## Validation

All three JSON files parse (`python3 -m json.tool`). Counts and totals above were computed from the written files.
