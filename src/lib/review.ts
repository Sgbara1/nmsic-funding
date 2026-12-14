import { roundViews, lineViews } from './data';
import { NM_LABEL, STATUS_LABEL } from './rules';

/** Every round that names New Mexico anywhere, or carries is_new_mexico: true. */
export function buildNmReview() {
  const rows = roundViews
    .filter((r) => r.is_new_mexico || r.nm.kind !== 'none')
    .map((r) => ({
      startup: r.startup,
      round_date: r.round_date,
      dedupe_key: r.dedupe_key,
      is_new_mexico_flag: r.is_new_mexico,
      derived_kind: r.nm.kind,
      derived_label: NM_LABEL[r.nm.kind],
      rule: r.nm.rule,
      evidence: r.nm.evidence,
      flag_differs_from_hq_call: (r.is_new_mexico === true) !== (r.nm.kind === 'hq_base'),
      needs_review: r.nm.kind === 'unclassified' || (r.is_new_mexico === true && r.nm.kind === 'none') || (r.is_new_mexico !== true && r.nm.kind === 'hq_base'),
    }));
  return {
    generated_by: 'scripts/derive.ts from src/lib/rules.ts classifyNm()',
    rule_summary:
      'hq_base: primary location (text before the first "(" or ";", or the hq field) is in NM. operations: NM named with operations, project, campus, testbed, manufacturing, expansion or device language. history_link: NM named with founding, spinout or grant language. unclassified: NM named, no rule matched. The is_new_mexico flag is shown for comparison only.',
    note: 'flag_differs_from_hq_call shows where is_new_mexico: true is not an NM HQ (expected: the flag mixes concepts). needs_review is true when no rule matched, or when the flag and the derived call contradict each other outright. A person should confirm these before any headline uses them.',
    counts: rows.reduce<Record<string, number>>((a, r) => ((a[r.derived_kind] = (a[r.derived_kind] ?? 0) + 1), a), {}),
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
