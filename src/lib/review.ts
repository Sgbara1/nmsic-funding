import { roundViews, lineViews } from './data';
import { DERIVED_NM_LABEL, NM_LABEL, STATUS_LABEL } from './rules';

/** Every round that names New Mexico anywhere, or carries is_new_mexico: true. */
export function buildNmReview() {
  const rows = roundViews
    .filter((r) => r.is_new_mexico || r.derivedNm.kind !== 'none')
    .map((r) => ({
      startup: r.startup,
      round_date: r.round_date,
      dedupe_key: r.dedupe_key,
      is_new_mexico_flag: r.is_new_mexico,
      reviewed_kind: r.nm.kind,
      reviewed_label: NM_LABEL[r.nm.kind],
      derived_kind: r.derivedNm.kind,
      derived_label: DERIVED_NM_LABEL[r.derivedNm.kind],
      rule: r.derivedNm.rule,
      evidence: r.derivedNm.evidence,
      rule_agrees_with_review:
        r.nm.kind === 'unreviewed' ? null : (r.nm.kind === 'nm_based') === (r.derivedNm.kind === 'hq_base'),
      needs_review: r.nm.kind === 'unreviewed',
    }));
  return {
    generated_by: 'scripts/derive.ts: reviewed kind from data/nm_classification.json, derived kind from src/lib/rules.ts classifyNm()',
    rule_summary:
      'hq_base: primary location (text before the first "(" or ";", or the hq field) is in NM. operations: NM named with operations, project, campus, testbed, manufacturing, expansion or device language. history_link: NM named with founding, spinout or grant language. unclassified: NM named, no rule matched. The is_new_mexico flag is shown for comparison only.',
    note: 'The site shows reviewed_kind. derived_kind is a cross-check by rule. needs_review is true for rows that name New Mexico but are outside the reviewed list. rule_agrees_with_review is false where the rule and the human review differ; the review wins.',
    counts: rows.reduce<Record<string, number>>((a, r) => ((a[r.reviewed_kind] = (a[r.reviewed_kind] ?? 0) + 1), a), {}),
    derived_counts: rows.reduce<Record<string, number>>((a, r) => ((a[r.derived_kind] = (a[r.derived_kind] ?? 0) + 1), a), {}),
    rows,
  };
}

/** Each raw action string and the status it maps to. */
export function buildStatusMap() {
  const m = new Map<string, { status: string; label: string; meeting_types: Set<string>; count: number }>();
  for (const l of lineViews) {
    const k = `${l.action}`;
    const e = m.get(k) ?? { status: l.status, label: STATUS_LABEL[l.status], meeting_types: new Set(), count: 0 };
    e.meeting_types.add(l.meeting_type);
    e.count++;
    m.set(k, e);
  }
  return [...m.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([action, v]) => ({ action, status: v.status, label: v.label, meeting_types: [...v.meeting_types].sort(), count: v.count }));
}
