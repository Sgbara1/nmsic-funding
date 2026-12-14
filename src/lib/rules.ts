// Pure, documented rules that derive display fields from canonical rows.
// Nothing here edits a source fact. Every derived value keeps the raw text beside it.

/* ---------- slugs ---------- */

export function slugify(s: string, max = 90): string {
  const out = s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return out.slice(0, max).replace(/-+$/g, '');
}

/** FNV-1a, 32 bit, base36. Deterministic short suffix for long dedupe keys. */
export function shortHash(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36).padStart(7, '0').slice(0, 7);
}

/* ---------- money ---------- */

export function usd(n: number): string {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function usdCompact(n: number): string {
  const a = Math.abs(n);
  const fmt = (v: number, unit: string) =>
    '$' + (Math.round(v * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + unit;
  if (a >= 1e9) return fmt(n / 1e9, 'B');
  if (a >= 1e6) return fmt(n / 1e6, 'M');
  if (a >= 1e3) return fmt(n / 1e3, 'K');
  return usd(n);
}

/** The five money categories. They never share a total, a chart axis or a label. */
export const MONEY = {
  commitment: { label: 'SIC commitment to a fund', short: 'SIC → fund' },
  round: { label: 'Startup round total, all investors', short: 'Round, all investors' },
  direct: { label: 'Direct SIC money to a startup', short: 'SIC → startup' },
  angelCredit: { label: 'Angel tax credit', short: 'Angel credit' },
  angelInvestment: { label: 'Angel investment amount', short: 'Angel investment' },
} as const;
export type MoneyKind = keyof typeof MONEY;

export const DIRECT_SIC_TEXT = 'Not disclosed: SIC is an LP in the fund.';

/* ---------- meeting line-item status ---------- */

export type LineStatus = 'confirmed' | 'reported' | 'secondary' | 'proposed' | 'out_of_scope' | 'unknown';

export const STATUS_LABEL: Record<LineStatus, string> = {
  confirmed: 'Minutes confirmed',
  reported: 'SIC reported',
  secondary: 'Secondary report only',
  proposed: 'Proposed',
  out_of_scope: 'Outside VC scope',
  unknown: 'Status unknown',
};

export const STATUS_HELP: Record<LineStatus, string> = {
  confirmed: 'Approval appears in SIC minutes.',
  reported: 'Committed or approved per an SIC press release, SIC record or SIC meeting reference. Not checked against minutes here.',
  secondary: 'Only a news or third-party report says it was approved or allocated. Not confirmed by minutes or an SIC release here, so it never enters a total.',
  proposed: 'Agenda item or staff recommendation. A proposal is not an approval and never enters a total.',
  out_of_scope: 'Approved in minutes, but not a venture capital fund (for example private equity or growth equity).',
  unknown: 'Status could not be read from the record.',
};

/**
 * Collapse the raw `action` strings into five visible states.
 * Order matters: scope first, then minutes, then SIC-release amounts, then agenda language.
 */
export function lineStatus(action: string, meetingType: string): LineStatus {
  const a = (action || '').toLowerCase();
  const t = (meetingType || '').toLowerCase();
  if (a.includes('out_of_scope')) return 'out_of_scope';
  if (a.startsWith('approved') && (a.includes('minutes') || t === 'minutes') && !a.includes('secondary')) return 'confirmed';
  if (a.includes('per_sic_release')) return 'reported';
  if (a.includes('agenda') || a.includes('proposed') || a.includes('recommendation')) return 'proposed';
  if (t.includes('secondary') || a.includes('secondary')) return 'secondary';
  if (/^(reported|approved|commitment|listed)/.test(a)) return 'reported';
  return 'unknown';
}

/* ---------- source quality ---------- */

export type SourceQuality = 'original' | 'secondary' | 'aggregator' | 'missing';

export const QUALITY_LABEL: Record<SourceQuality, string> = {
  original: 'Original source',
  secondary: 'News report',
  aggregator: 'Aggregator, re-verify',
  missing: 'Public source needed',
};

export function isPrivateRef(url: string | null | undefined): boolean {
  if (!url) return true;
  return /redacted|^local file|private tracker/i.test(url) || !/^https?:\/\//i.test(url);
}

export function roundSourceQuality(sourceType: string | null, url: string | null): SourceQuality {
  if (isPrivateRef(url)) return 'missing';
  const s = (sourceType || '').toLowerCase();
  if (s === 'aggregator') return 'aggregator';
  if (s.startsWith('news report')) return 'secondary';
  return 'original';
}

export function fundSourceQuality(url: string | null): SourceQuality {
  if (isPrivateRef(url)) return 'missing';
  if (/sic\.state\.nm\.us|edd\.newmexico\.gov|realfile/i.test(url!)) return 'original';
  return 'secondary';
}

/* ---------- conflicts ---------- */

export function hasConflict(text: string | null | undefined): boolean {
  return !!text && /discrepanc|conflict|unresolved|naming|vs tracker|versus/i.test(text);
}

/* ---------- firm aliases: sic_backed_funds text → funds.json firm ---------- */

/**
 * Round rows name a firm, rarely a fund vintage. These aliases map recorded names to
 * the `firm` field in funds.json. A parenthetical qualifier is kept as an attribution caveat.
 */
export const FIRM_ALIASES: Record<string, string> = {
  'tramway ventures': 'Tramway Venture Partners',
  'antler elevate': 'Antler',
  'dcvc climate': 'DCVC',
  'outlander ventures': 'Outlander VC',
  'roadrunner fund': 'Roadrunner Venture Studios',
};

export interface FirmRef {
  raw: string;
  firm: string;
  qualifier: string | null;
}

export function parseBackedFund(raw: string, knownFirms: Set<string>): FirmRef {
  const m = raw.match(/^([^(]+?)\s*(?:\((.*)\))?\s*$/);
  const base = (m?.[1] ?? raw).trim();
  const qualifier = m?.[2]?.trim() || null;
  const alias = FIRM_ALIASES[base.toLowerCase()];
  const firm = alias ?? (knownFirms.has(base) ? base : base);
  return { raw, firm, qualifier };
}

/* ---------- New Mexico connection ---------- */

/**
 * Display vocabulary. The 18 is_new_mexico rows use the reviewed classification in
 * data/nm_classification.json (Solomon, Dec 14 2026). Any other row that names New Mexico
 * is shown as an unreviewed mention with the derived rule beside it.
 */
export type NmKind = 'nm_based' | 'nm_connected' | 'unreviewed' | 'none';

export const NM_LABEL: Record<NmKind, string> = {
  nm_based: 'NM-based',
  nm_connected: 'NM-connected, not NM-based',
  unreviewed: 'NM mention, not reviewed',
  none: 'No NM connection recorded',
};

/** Derived by rule from location text, used for review and for rows outside the reviewed list. */
export type DerivedNmKind = 'hq_base' | 'operations' | 'history_link' | 'none' | 'unclassified';

export const DERIVED_NM_LABEL: Record<DerivedNmKind, string> = {
  hq_base: 'NM HQ or base, as sourced',
  operations: 'NM operations or project',
  history_link: 'NM history or link',
  none: 'No NM connection recorded',
  unclassified: 'NM mention, unclassified',
};

export interface NmClass {
  kind: DerivedNmKind;
  rule: string;
  evidence: string;
}

const NM_RE = /\bNM\b|New Mexico|Albuquerque|Santa Fe|Los Alamos|Sandia|Los Lunas|Sandoval County|\bUNM\b/;
const OPS_RE = /operations|project|campus|testbed|manufactur|build center|expan|device|deployment|plant|facility|propellant/i;
const HIST_RE = /founded in|spinout|spin-out|grant|formerly|history/i;

/**
 * Derived from `hq`, `nm_presence` and `hq_nm_presence` only. `is_new_mexico` is shown
 * beside it but never used, because it mixes HQ with operations and history.
 * The primary location is the text before the first "(" or ";".
 */
export function classifyNm(r: { hq_nm_presence: string | null; hq?: string | null; nm_presence?: string | null }): NmClass {
  const full = [r.hq_nm_presence, r.hq, r.nm_presence].filter(Boolean).join(' | ');
  const primary = (r.hq ?? (r.hq_nm_presence ?? '').split(/[(;]/)[0]).trim();
  if (/,\s*NM\b|New Mexico$/.test(primary)) {
    return { kind: 'hq_base', rule: 'Primary location is in New Mexico', evidence: primary };
  }
  if (!NM_RE.test(full)) return { kind: 'none', rule: 'No New Mexico place named', evidence: primary || 'Not recorded' };
  const rest = r.nm_presence ?? (r.hq_nm_presence ?? '').slice(primary.length);
  if (HIST_RE.test(rest) && !/expansion:|first device|campus|project/i.test(rest)) {
    return { kind: 'history_link', rule: 'NM named with founding, spinout or grant language', evidence: rest.replace(/^[\s(;]+|\)\s*$/g, '') };
  }
  if (OPS_RE.test(rest)) {
    return { kind: 'operations', rule: 'NM named with operations, project or facility language', evidence: rest.replace(/^[\s(;]+|\)\s*$/g, '') };
  }
  return { kind: 'unclassified', rule: 'NM named but no rule matched; needs review', evidence: rest || full };
}

/* ---------- dates ---------- */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Formats ISO-ish dates without inventing precision: "2025-06" stays month-only. */
export function fmtDate(d: string | null | undefined): string {
  if (!d) return 'Date not recorded';
  if (d.includes('/')) return d.split('/').map(fmtDate).join(' – ');
  let m = d.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return `${MONTHS[+m[2] - 1]} ${+m[3]}, ${m[1]}`;
  m = d.match(/^(\d{4})-(\d{2})$/);
  if (m) return `${MONTHS[+m[2] - 1]} ${m[1]} (month only)`;
  m = d.match(/^(\d{4})-Q(\d)$/);
  if (m) return `Q${m[2]} ${m[1]}`;
  return d;
}

export function sortKey(d: string | null | undefined): string {
  return (d ?? '').slice(0, 10);
}
