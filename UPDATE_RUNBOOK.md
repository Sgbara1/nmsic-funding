# Update runbook

Updates are manual and reviewed. Nothing here runs on a schedule, and nothing is deployed automatically. Do not add a scraper, scheduled agent, secrets or deployment without Solomon's explicit approval.

## Each update

1. **Start from the watermark.** Read `data/watermark.json` (`last_checked`, counts, Angel file hash) and the latest entry in `coverage/run_log.md`.
2. **Check sources, politely.** One pass, no hammering, respect rate limits, never bypass access controls:
   - SIC meeting materials archive: https://www.sic.state.nm.us/council-committees/meeting-materials/ (RealFile; PDF links appear only after a file is opened in a live browser).
   - SIC press releases and publications.
   - Original fund and company press releases for new rounds.
   - NM TRD Forms & Publications, folder Tax Credits (TC) / Angel Investment.
3. **Hand off newly opened documents** in this shape (one JSON object per document) so a reviewer can merge them:
   ```json
   {"opened_at": "2026-12-20", "body": "State Investment Council", "folder": "Minutes 2026",
    "title": "exact title as listed", "pdf_url": "https://... as opened", "extracted": [
      {"fund": "...", "amount_usd": 50000000, "action": "approved_minutes", "page": 12, "quote": "short exact quote"}]}
   ```
4. **Upsert by `dedupe_key`.** Never create a second row for an existing key. Preserve caveats, conflicts, former names, source type, and proposed versus confirmed. A new agenda item is `agenda_vote`; it becomes a minutes-confirmed line item only when minutes say so, and it never changes `funds.json` on an agenda alone.
5. **Angel list.** Compare the file title, URL, row count and extracted-row SHA-256 with the watermark before reprocessing. Keep `angel_provisional_secondary_history.json` separate.
6. **Validate.** `npm run derive && npm test && npm run build`. Validation checks schema, counts, totals, duplicate keys, money rules and internal links. A failure stops publication. If a headline count legitimately changes, update the pinned values in `tests/data.test.ts` and `scripts/validate.mjs` in the same pull request and say why.
7. **Review New Mexico rows.** A new round with `is_new_mexico: true` must be added to `data/nm_classification.json` (NM-based or NM-connected with a reason) or validation fails. Check `data/derived/nm_connection_review.json` for rows with `needs_review: true`.
8. **Record the run.** Update `data/watermark.json` and append to `coverage/run_log.md`: sources checked, rows added or changed, blockers, exact coverage.
9. **Open a pull request** for any material change rather than pushing uncertain extractions straight to main.
10. **Notify** only on a meaningful change or a blocked source.
