# New Mexico Angel Investment Tax Credit — OFFICIAL list retrieved Dec 14, 2026

Supersedes the "not retrieved" status below (kept as history). Live browser, TRD Forms & Publications https://www.tax.newmexico.gov/forms-publications/ , breadcrumb TRD Public / Tax Credits (TC) / Angel Investment, exactly 2 files: (1) Angel Investment Approved Qualified Business https://klvg4oyd4j.execute-api.us-west-2.amazonaws.com/prod/PublicFiles/34821a9573ca43e7b06dfad20f5183fd/58c42738-af37-4965-92dc-26ed62c5c6c2/Angel%20Investment%20QB%20Listing%202nd%20Quarter.pdf (2) TRD-41404 application https://klvg4oyd4j.execute-api.us-west-2.amazonaws.com/prod/PublicFiles/34821a9573ca43e7b06dfad20f5183fd/b40ce45d-bf66-4fd6-8784-27f724fc6269/trd-41404.pdf

List: 1 page, footer "2nd Quarter QB 2026", no specific as-of date. Columns exactly: Year Approved | Qualified Business Name | Address | Phone Number. 9 rows, 7 distinct businesses (2025: Telemetry Insight, Inc; GridFlow, LLC; PXL8 Powders; Build With Robots, Inc; Nature's Toolbox, Inc.; YEEO Eco-Safe Inc. 2026: PXL8 POWDERS; Telemetry Insight, Inc; Eden Radioisotopes, LLC). Exact addresses/phones in angel_tax_credit.json. Extracted-rows SHA-256: 2fa83e315155c1f37c29894d9323e5d7ce4a1a4155fd28fb5cc1f3ef5c5d2dda

Not published by state in this file: specific date beyond 2nd Quarter QB 2026, approval month/day, email/website/contact, industry, investment/credit amounts, removals, pre-2025 rows.

SIC overlap rerun Dec 14 against rounds.json (110) and funds.json: only Build With Robots, Inc — former-name match supported by dataset row "Breezy Med (formerly Build With Robots)" (2025-03-04 strategic investments, amount undisclosed, CerraCap/Tramway, SIC direct not disclosed). Telemetry Insight, GridFlow, PXL8, Nature's Toolbox, YEEO Eco-Safe, Eden Radioisotopes: no exact/normalized/former-name match. Provisional secondary names Terra Vera, UbiQD, Parting Stone, BennuBio are NOT on this official current file; 6 provisional records kept separate in angel_provisional_secondary_history.json, never merge silently.

Daily check: JS folder links not in text fetch — live browser expand Tax Credits (TC) / Angel Investment, compare title/URL/rows/hash; reprocess only on change.

---

# New Mexico Angel Investment Tax Credit — coverage (Dec 14, 2026)

## Status: official full company list NOT retrieved — live-browser step required

This is **not** the full official state list. `angel_tax_credit.json` contains only 6 provisional, publicly named examples from a secondary source, each flagged `secondary_public_named_example_NOT_official_state_list` / `provisional_pending_official_TRD_approved_qualified_businesses_list`. Do not publish it as the state list.

What was actually observed:
- The official NM Taxation and Revenue Department (TRD) Angel Investment Credit page says: "A list of approved qualified businesses is published on the department's Forms & Publications page, under Tax Credits (TC) / Angel Investment."
- The fetched Forms & Publications text (38 lines, crawled 2026-12-14) contains only instructions to "Expand the folders below" — the folder contents / file links were **not present in the fetched text**. That is a limitation of the text fetch; it does not establish that the list is absent, login-gated, or unavailable in a live browser.
- Repeated `browser.search` queries (official TRD/EDD domains, the state's PublicFiles host, exact list titles, xlsx/csv variants) returned the program page, forms TRD-41404 / RPD-41320, statute, and the 2026 Tax Expenditure Report, but no indexed approved-businesses list file.
- No curl/scraping via exec was used, per task.

### Exact live-browser requirement for parent agent
A generic subagent cannot operate the live browser. Parent should delegate a browser task to:
1. Open https://www.tax.newmexico.gov/forms-publications/
2. Expand **Tax Credits (TC) → Angel Investment** (or use the folder search for "Angel Investment").
3. Record every file in that subfolder (title, date if shown), open/download the approved qualified businesses list, and capture its exact URL, as-of/revision date, all columns/fields exactly as published, and every row.
4. Also check Reports / Tax Expenditure Reports only if a newer list is referenced there.
5. Return the file/rows so the JSON can be rebuilt from the official list and the 6 provisional records reconciled or removed.

## Official sources retrieved

1. **TRD program page** — https://www.tax.newmexico.gov/individuals/new-mexico-angel-investment-credit/
   - Crawled 2026-12-14. Section 7-2-18.17 NMSA 1978. Personal income tax credit up to 25% of the qualified investment; page summary says "maximum of $62,000 per taxpayer," while the statute text reproduced on the same page says a credit for each qualified investment shall not exceed $62,500. Keep both wordings distinct; do not silently reconcile.
   - Up to five qualified investments per tax year, one per investment round; $2 million aggregate annual cap; qualified investments on or before December 31, 2030; carryforward up to five years; form TRD-41404.
   - "Angel Investment Tax Credit claims totaled more than $9.4 million from 2010 to 2025." This is a **tax-credit claims total**, not angel investment, not round totals, not SIC money.
   - Qualified business (statute): principal place of business / majority of full-time employees and tangible assets in NM; qualified research or manufacturing; excluded industries listed; ≤100 FTE; no gross revenues over $5,000,000 in any fiscal year ending on/before investment date.

2. **Forms & Publications** — https://www.tax.newmexico.gov/forms-publications/ (folder contents not in fetched text; see above)

3. **2026 NM Tax Expenditure Report** (TRD, Tax Analysis, Research and Statistics Office) — https://klvg4oyd4j.execute-api.us-west-2.amazonaws.com/prod/PublicFiles/34821a9573ca43e7b06dfad20f5183fd/85de7cf5-55f7-4492-ba82-6a0bc37e69bb/2026%20NM%20Tax%20&%20Rev%20Tax%20Expenditure%20Report.pdf
   - Tax Policy Examination, pp.29-34; Angel Investment Credit against PIT, pp.59-60. Aggregate only in the sections read; a find for "UbiQD" returned no match, and no company list was in the Angel sections read.
   - History: enacted 2007; amended 2012, 2015, 2020, 2024, 2025; 2020 amendment moved review/approval from EDD to Tax & Rev; 2024 extended eligibility to December 31, 2030. Before 2020 approval was determined by NM EDD.
   - Claims 2010-2025 totaling over $9.4 million; 2016-2025 averaged 127 claims/year, averaging $6,085 tax relief per claim; expenditures declined 68% from a peak in 2023 to 2025; tax year 2025 preliminary as of publication.
   - Fiscal impact (credit expenditure, thousands): Tax year 2023: 186 claims, $940; 2024: 96, $611; 2025: 46, $296. Fiscal year 2024: 155 claims, $1,071; 2025: 158, $875; 2026: 92, $580.

4. **TRD Tax Credits Overview & Forms** — https://www.tax.newmexico.gov/tax-professionals/tax-credits-overview-forms/
   - Angel Investment Credit listed under Business Credit Audit Team; folders below not in fetched text.

Secondary source used only for provisional named examples:
- https://nmangels.com/three-new-mexico-companies-qualify-for-angel-investment-tax-credit-program/ — Dec 20, 2025 Albuquerque Business First item republished by NM Angels, citing a Dec 16 New Mexico Angels press release. It says the credit has helped bring funding for "over 50 New Mexican Businesses" since 2007 (attributed to New Mexico Angels, not verified against TRD list). Note a third-party C&S Finance Group item found in search misattributes the announcement to NM EDD; the NM Angels page itself attributes it to a New Mexico Angels press release, so EDD attribution was not used.

## 2025 accredited investors (official TRD page, exact)

TRD: "In 2025, nine accredited investors were determined to be eligible for the credit." Amounts below are **approved tax-credit amounts per investor**, NOT investment amounts, NOT round totals, and TRD does not link them to named companies on that page:

- Erik B. Kulstad — $6,250.00; $18,750.00; and $6,250.00
- Ellen Kemper — $2,500.00
- Mark S. Benak — $430.00
- Frederick J. Siegele — $7,500
- Stephen C. Honig — $690.00
- Charles D. Cremer — $517.50
- Kulmeet Singh — $62,500.00
- Gary W. Clendenen — $10,000.00
- Andrew Tulchin — $2,500.00 and $3,750.00

Do not assign these investors or amounts to any company in the JSON; no retrieved source establishes that linkage.

## Aggregate sample, 2013-2019 (2026 Tax Expenditure Report, Table 1)

EDD-collected sample examined by Tax & Rev. Columns as published: # of Startups, # of Investments, Total Angel Investment Amount, Average Individual Angel Investment, No. of Investments per Startup, Average Investment per Startup, Total Approved AITC, AITC per Investment.

| Tax Year | # Startups | # Investments | Total Angel Investment Amount | Total Approved AITC |
|---|---|---|---|---|
| 2013 | 13 | 44 | $2,321,550 | $361,310 |
| 2014 | 22 | 68 | $3,950,640 | $658,000 |
| 2015 | 26 | 74 | $3,034,570 | $695,180 |
| 2016 | 31 | 102 | $5,199,260 | $1,328,440 |
| 2017 | 35 | 80 | $4,136,400 | $1,006,100 |
| 2018 | 39 | 179 | $8,122,310 | $1,723,950 |
| 2019 | 36 | 196 | $8,436,490 | $1,929,420 |
| TOTAL (as published) | 202 | 743 | $35,199,230 | $7,702,420 |

Caveats: 202 is the sum of annual startup counts as published — the report does not state these are unique companies, so do not present 202 as distinct companies. "Total Angel Investment Amount" ($35,199,230, 2013-2019 sample) is angel investment; "Total Approved AITC" ($7,702,420) is approved tax credit. Neither is a round total or SIC commitment. Report text: over $35 million invested, $7.7 million associated approved AITCs; average 106 investments in 29 startups per year; average investment $49,000; 3.6 angel investments per startup.
Industry mix in that analysis: high-tech R&D ~43% of startups, biotech 27%, software 23%, health 6%. Outcomes (averages): 35% open, 52% active business license, 25% exit via merger/acquired, 30% revoked/expired — percentages not mutually exclusive.

Counts by city: not available in any retrieved source. Counts by year: only the aggregate table above and claim counts; no company-level year list retrieved.

## Fields published / not published

Known from retrieved official sources:
- Published: program rules/statute; 2025 investor names + approved credit amounts; aggregate claims/expenditure; 2013-2019 aggregate investment vs approved credit; industry mix and outcomes in aggregate.
- TRD states an approved qualified businesses list exists in Tax Credits (TC) / Angel Investment, but its columns were not retrieved, so its fields (city, sector, certification year/date, amounts, investors) are **unknown**, not "not published."
- Not in retrieved sources: company-level city/location, sector, certification date, company-level credit or investment amounts, company-to-investor linkage. JSON uses null for all such fields; sector is filled only where the secondary article describes the company.

Amount discipline: tax credit ≠ angel investment ≠ financing round total ≠ SIC commitment/LP money. Never back into an investment amount from a credit amount (caps, partial claims, carryforwards), and never add AITC aggregates to SIC round totals.

## Provisional JSON and SIC overlap

6 records: Breezy Med, GridFlow, Terra Vera (recently named, Dec 2025 announcement — not a certification date), UbiQD, Parting Stone, BennuBio (previous recipients, no date).
Overlap checked programmatically against `[local project]/existing/rounds_existing.json` (99 rounds) and `[local project]/press/rounds_new.json` (11 rounds), normalized names:
- **Breezy Med** — overlap: "Breezy Med (formerly Build With Robots)" in rounds_new.json.
- **UbiQD** — overlap: UbiQD in rounds_existing.json.
- GridFlow, Terra Vera, Parting Stone, BennuBio — no exact/normalized match in those 110 rounds.
- Uncertain matches: none among the 6. This overlap check is only as complete as the 6 provisional names; rerun it on the full official list.

## Gaps / blocked

1. Full official approved qualified businesses list (rows, fields, as-of date, URL) — requires live browser folder navigation.
2. Company-level city, certification year/date, amounts, investors — unknown until list is retrieved.
3. Whether the list is current-only or historical, and whether companies repeat by year — unknown.
4. EDD-era (pre-2020) annual reports to the Legislative Finance Committee were not retrieved; statute historically required investor names/amounts and qualified business names. Search nmlegis.gov handouts if historical completeness is needed after the TRD list is seen.
5. $62,000 (TRD summary) vs $62,500 (statute text on same page) wording difference flagged, not resolved here.

## Update steps and watermark for daily agent

1. Live-browser: Forms & Publications → Tax Credits (TC) → Angel Investment; record file titles/dates/URLs; download the approved list. Do not curl/scrape if task restriction remains.
2. Watermark: store source URL + file title + as-of/revision date shown + row count + SHA-256 of downloaded file (or of extracted rows if download not possible) + retrieval date. Only reprocess when hash, date, or row count changes.
3. Dedupe key: `nm-aitc|<normalized-company>|<certification_year_or_date_if_published, else certification_year_unknown>` — normalized = lowercase, non-alphanumerics to `-`. If official list publishes a certificate/approval ID, prefer `nm-aitc|<that ID>` and keep company key as secondary.
4. Preserve exact published column names in `amounts_as_published`; label credit vs investment exactly as sourced; null where blank.
5. Reconcile provisional 6 against official rows (including former names, e.g. Build With Robots → Breezy Med); drop secondary-only records not on official list or keep them in a separate clearly labeled file, never merged silently.
6. Rerun SIC overlap against both round files; report exact, former-name, and uncertain matches separately.
7. Check TRD program page for a new investor year and the annual Tax Expenditure Report for updated aggregates; note preliminary tax years.
