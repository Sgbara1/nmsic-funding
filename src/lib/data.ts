// Typed loader over the canonical JSON in /data. Builds derived views; never edits facts.
// data/inputs/ is provenance only and is deliberately NOT imported here.
// data/angel_provisional_secondary_history.json is history only and is NOT imported here.

import fundsJson from '../../data/funds.json';
import roundsJson from '../../data/rounds.json';
import meetingsJson from '../../data/meetings_index.json';
import linesJson from '../../data/commitments_from_meetings.json';
import angelJson from '../../data/angel_tax_credit.json';
import pressJson from '../../data/sic_press_releases.json';
import sourcesJson from '../../data/sources.json';
import watermarkJson from '../../data/watermark.json';
import docsJson from '../../data/document_inventory_2024_2026.json';
import archiveJson from '../../data/realfile_archive_inventory.json';
import nmJson from '../../data/nm_classification.json';

import type {
  Fund, Round, MeetingEntry, LineItem, AngelRow, PressRelease, SourceRow,
  Watermark, DocumentInventory, ArchiveInventory, NmClassification, NmGroup,
} from './types';
import {
  slugify, shortHash, classifyNm, lineStatus, parseBackedFund, roundSourceQuality,
  fundSourceQuality, hasConflict, sortKey,
  type NmClass, type NmKind, type LineStatus, type FirmRef, type SourceQuality,
} from './rules';

export const funds = fundsJson as unknown as Fund[];
export const rounds = roundsJson as unknown as Round[];
export const meetings = meetingsJson as unknown as MeetingEntry[];
export const lineItems = linesJson as unknown as LineItem[];
export const angel = angelJson as unknown as AngelRow[];
export const press = pressJson as unknown as PressRelease[];
export const sources = sourcesJson as unknown as SourceRow[];
export const watermark = watermarkJson as unknown as Watermark;
export const docInventory = docsJson as unknown as DocumentInventory;
export const archive = archiveJson as unknown as ArchiveInventory;
export const nmClassification = nmJson as unknown as NmClassification;

const reviewedNm = new Map<string, { kind: 'nm_based' | 'nm_connected'; group: NmGroup }>();
for (const g of nmClassification.nm_based) for (const k of g.dedupe_keys) reviewedNm.set(k, { kind: 'nm_based', group: g });
for (const g of nmClassification.nm_connected) for (const k of g.dedupe_keys) reviewedNm.set(k, { kind: 'nm_connected', group: g });

/* ---------- funds ---------- */

export interface FundView extends Fund {
  slug: string;
  quality: SourceQuality;
  conflict: boolean;
  roundSlugs: string[];
}

/* ---------- rounds ---------- */

export interface NmDisplay {
  kind: NmKind;
  /** Reviewed group name (e.g. Daisy Genomics for the Armonica row), if reviewed. */
  group: string | null;
  /** Recorded reason (NM-connected) or the derived rule's evidence (unreviewed). */
  reason: string | null;
}

export interface RoundView extends Round {
  slug: string;
  nm: NmDisplay;
  derivedNm: NmClass;
  firms: FirmRef[];
  quality: SourceQuality;
  conflict: boolean;
  /** The all-investor total, by its own text, includes debt, credit, grants, tranches or a floor. */
  nonEquity: boolean;
  allCaveats: string[];
}

const knownFirms = new Set(funds.map((f) => f.firm));

function nmDisplay(r: Round): NmDisplay {
  const rev = reviewedNm.get(r.dedupe_key);
  if (rev) return { kind: rev.kind, group: rev.group.startup, reason: rev.group.reason ?? rev.group.note ?? null };
  const d = classifyNm(r);
  if (d.kind === 'none') return { kind: 'none', group: null, reason: null };
  return { kind: 'unreviewed', group: null, reason: `${d.evidence} (derived rule: ${d.rule})` };
}

export const roundViews: RoundView[] = rounds
  .map((r) => {
    const firms = r.sic_backed_funds.map((s) => parseBackedFund(s, knownFirms));
    const allCaveats = [
      r.caveats,
      ...firms.filter((f) => f.qualifier).map((f) => `${f.firm}: ${f.qualifier}`),
      r.investor_attribution_raw && firms.length === 0 ? `Attribution as recorded: ${r.investor_attribution_raw}` : null,
    ].filter((x): x is string => !!x);
    return {
      ...r,
      slug: slugify(r.dedupe_key),
      nm: nmDisplay(r),
      derivedNm: classifyNm(r),
      firms,
      quality: roundSourceQuality(r.source_type, r.press_release_url),
      conflict: hasConflict(r.caveats),
      nonEquity: /debt|credit|grant|loan|tranche|floor|\+\s*\$|minimum|at least|>|\+$/i.test([r.round_type, r.round_amount_raw, r.caveats].filter(Boolean).join(' ')),
      allCaveats,
    };
  })
  .sort((a, b) => sortKey(b.round_date).localeCompare(sortKey(a.round_date)) || a.startup.localeCompare(b.startup));

export const fundViews: FundView[] = funds
  .map((f) => ({
    ...f,
    slug: slugify(f.dedupe_key),
    quality: fundSourceQuality(f.source_url),
    conflict: hasConflict(f.caveats),
    roundSlugs: roundViews.filter((r) => r.firms.some((x) => x.firm === f.firm)).map((r) => r.slug),
  }))
  .sort((a, b) => (b.commitment_year ?? 0) - (a.commitment_year ?? 0) || a.fund.localeCompare(b.fund));

/* ---------- meetings ---------- */

export interface LineView extends LineItem {
  status: LineStatus;
  meetingSlug: string;
}

export interface MeetingView extends MeetingEntry {
  slug: string;
  lines: LineView[];
}

function meetingSlug(m: MeetingEntry): string {
  return `${slugify(`${m.date}-${m.body}-${m.title}`, 72)}-${shortHash(m.dedupe_key)}`;
}

const mSlugByKey = new Map<string, string>();
for (const m of meetings) mSlugByKey.set(`${m.date}|${m.body}`, meetingSlug(m));

export const lineViews: LineView[] = lineItems.map((l) => ({
  ...l,
  status: lineStatus(l.action, l.meeting_type),
  meetingSlug: mSlugByKey.get(`${l.date}|${l.body}`) ?? '',
}));

export const meetingViews: MeetingView[] = meetings
  .map((m) => {
    const slug = meetingSlug(m);
    return { ...m, slug, lines: lineViews.filter((l) => l.meetingSlug === slug) };
  })
  .sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date)));

/* ---------- angel ---------- */

export interface AngelView extends AngelRow {
  slug: string;
  roundSlug: string | null;
}

export const angelViews: AngelView[] = angel
  .map((a) => {
    // Only the documented former-name overlap is linked. No fuzzy matching.
    const r = a.sic_overlap ? roundViews.find((x) => /formerly build with robots/i.test(x.startup) && /build with robots/i.test(a.company)) : undefined;
    return { ...a, slug: slugify(a.dedupe_key), roundSlug: r?.slug ?? null };
  })
  .sort((a, b) => b.year_approved - a.year_approved || a.company.localeCompare(b.company));

/* ---------- derived stats (computed, never typed in) ---------- */

export const stats = (() => {
  const quantified = funds.filter((f) => f.sic_commitment_usd != null);
  const byYear = new Map<number, { count: number; quantified: number; usd: number }>();
  for (const f of funds) {
    const y = f.commitment_year ?? 0;
    const e = byYear.get(y) ?? { count: 0, quantified: 0, usd: 0 };
    e.count++;
    if (f.sic_commitment_usd != null) { e.quantified++; e.usd += f.sic_commitment_usd; }
    byYear.set(y, e);
  }
  return {
    funds: funds.length,
    fundsQuantified: quantified.length,
    fundsTotalUsd: quantified.reduce((a, f) => a + (f.sic_commitment_usd as number), 0),
    fundsBlank: funds.filter((f) => f.sic_commitment_usd == null).map((f) => f.fund),
    fundsByYear: [...byYear.entries()].sort((a, b) => a[0] - b[0]).map(([year, v]) => ({ year, ...v })),
    fundsNm: funds.filter((f) => f.hq_nm_or_national === 'NM').length,
    fundsNational: funds.filter((f) => f.hq_nm_or_national === 'National').length,
    fundsProgramNull: funds.filter((f) => f.program == null).length,
    rounds: rounds.length,
    roundsNumeric: rounds.filter((r) => r.round_amount_usd != null).length,
    roundsDirectDisclosed: rounds.filter((r) => r.sic_direct_amount_usd != null).length,
    roundsNov6: rounds.filter((r) => r.origin === 'nov6_tracker').length,
    roundsDec14: rounds.filter((r) => r.origin === 'dec14_press_expansion').length,
    startupStrings: new Set(rounds.map((r) => r.startup)).size,
    roundsWithSector: rounds.filter((r) => r.sector).length,
    roundsWithOtherInvestors: rounds.filter((r) => r.other_investors.length > 0).length,
    roundsIsNmFlag: rounds.filter((r) => r.is_new_mexico).length,
    nmCounts: roundViews.reduce<Record<string, number>>((acc, r) => ((acc[r.nm.kind] = (acc[r.nm.kind] ?? 0) + 1), acc), {}),
    meetings: meetings.length,
    meetingsRelevant: meetings.filter((m) => m.relevant).length,
    lines: lineItems.length,
    linesNull: lineItems.filter((l) => l.amount_usd == null).length,
    lineStatusCounts: lineViews.reduce<Record<string, number>>((acc, l) => ((acc[l.status] = (acc[l.status] ?? 0) + 1), acc), {}),
    docs: docInventory.documents.length,
    docFolders: Object.keys(docInventory.folder_counts).length,
    archiveFolders: archive.folders_total_incl_root,
    angelRows: angel.length,
    angelBusinesses: new Set(angel.map((a) => a.company.toLowerCase())).size,
    sources: sources.filter((s) => s.row_type === 'source').length,
    notes: sources.filter((s) => s.row_type !== 'source').length,
  };
})();

export const asOf = watermark.last_checked;

export const fundBySlug = new Map(fundViews.map((f) => [f.slug, f]));
export const roundBySlug = new Map(roundViews.map((r) => [r.slug, r]));
export const meetingBySlug = new Map(meetingViews.map((m) => [m.slug, m]));
