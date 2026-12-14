import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  funds, rounds, meetings, angel, docInventory, archive, sources,
  stats, roundViews, fundViews, meetingViews, lineViews, angelViews, nmClassification,
} from '../src/lib/data';
import { lineStatus, classifyNm, usd, DIRECT_SIC_TEXT, MONEY } from '../src/lib/rules';

const provisional = JSON.parse(readFileSync(new URL('../data/angel_provisional_secondary_history.json', import.meta.url), 'utf8'));

describe('starting counts, Dec 14 2026 snapshot', () => {
  it('funds', () => {
    expect(stats.funds).toBe(56);
    expect(stats.fundsQuantified).toBe(54);
    expect(stats.fundsTotalUsd).toBe(2_387_500_000);
    expect(usd(stats.fundsTotalUsd)).toBe('$2,387,500,000');
    expect(stats.fundsBlank.sort()).toEqual(['Cure Ventures Fund II', 'Greenoaks SMA / Greenoaks 6']);
    expect(Object.fromEntries(stats.fundsByYear.map((y) => [y.year, y.count]))).toEqual({ 2021: 4, 2022: 5, 2023: 8, 2024: 10, 2025: 23, 2026: 6 });
    expect(stats.fundsNm).toBe(4);
    expect(stats.fundsNational).toBe(52);
    expect(stats.fundsProgramNull).toBe(7);
  });
  it('rounds', () => {
    expect(stats.rounds).toBe(110);
    expect(stats.roundsNov6).toBe(99);
    expect(stats.roundsDec14).toBe(11);
    expect(stats.roundsNumeric).toBe(103);
    expect(stats.roundsDirectDisclosed).toBe(0);
    expect(stats.startupStrings).toBe(93);
    expect(stats.roundsWithSector).toBe(11);
    expect(stats.roundsWithOtherInvestors).toBe(10);
    expect(stats.roundsIsNmFlag).toBe(18);
  });
  it('meetings, line items, archive', () => {
    expect(stats.meetings).toBe(54);
    expect(stats.meetingsRelevant).toBe(33);
    expect(stats.lines).toBe(94);
    expect(stats.linesNull).toBe(9);
    expect(stats.docFolders).toBe(12);
    expect(stats.docs).toBe(123);
    expect(docInventory.documents_total).toBe(123);
    expect(stats.archiveFolders).toBe(92);
  });
  it('angel and sources', () => {
    expect(stats.angelRows).toBe(9);
    expect(stats.angelBusinesses).toBe(7);
    expect(stats.sources).toBe(9);
    expect(stats.notes).toBe(4);
  });
});

describe('money and evidence rules', () => {
  it('no round discloses a direct SIC amount, and the label says so', () => {
    expect(rounds.every((r) => r.sic_direct_amount_usd == null)).toBe(true);
    expect(DIRECT_SIC_TEXT).toMatch(/Not disclosed/);
  });
  it('round totals are never labelled as SIC money', () => {
    expect(MONEY.round.label).toMatch(/all investors/i);
    expect(MONEY.round.label).not.toMatch(/SIC/);
  });
  it('agenda proposals never enter the confirmed funds total', () => {
    // Proposed line items exist (e.g. Cure Ventures II $50M, Greenoaks 7 $100M)...
    const proposed = lineViews.filter((l) => l.status === 'proposed' && l.amount_usd != null);
    expect(proposed.length).toBeGreaterThan(0);
    // ...and the funds total is the sum of funds.json alone.
    const total = funds.reduce((a, f) => a + (f.sic_commitment_usd ?? 0), 0);
    expect(stats.fundsTotalUsd).toBe(total);
    const cure = funds.find((f) => f.fund === 'Cure Ventures Fund II')!;
    expect(cure.sic_commitment_usd).toBeNull();
    expect(funds.some((f) => /Greenoaks 7/.test(f.fund))).toBe(false);
  });
  it('agenda actions map to proposed, minutes approvals to confirmed', () => {
    expect(lineStatus('agenda_vote', 'agenda')).toBe('proposed');
    expect(lineStatus('agenda_recommendation_requiring_vote', 'agenda')).toBe('proposed');
    expect(lineStatus('agenda_proposed_vote_not_minutes_confirmed', 'agenda')).toBe('proposed');
    expect(lineStatus('approved_minutes', 'minutes')).toBe('confirmed');
    expect(lineStatus('approved_up_to', 'minutes')).toBe('confirmed');
    expect(lineStatus('approved_minutes_out_of_scope', 'minutes')).toBe('out_of_scope');
    expect(lineStatus('commitment_up_to_per_SIC_release', 'commitment_record_month_only')).toBe('reported');
    expect(lineStatus('reported_approved', 'calendar_plus_secondary')).toBe('secondary');
    expect(lineViews.filter((l) => l.status === 'unknown')).toEqual([]);
    // Nov 2026 Greenoaks / Alpine / H.I.G. items are never shown as confirmed or SIC reported.
    const nov = lineViews.filter((l) => l.date.startsWith('2026-11'));
    expect(nov.length).toBeGreaterThan(0);
    expect(nov.every((l) => l.status === 'proposed' || l.status === 'secondary')).toBe(true);
  });
  it('the provisional Angel history never enters the official list', () => {
    const official = new Set(angel.map((a) => a.company.toLowerCase()));
    for (const p of provisional) {
      const name = String(p.company ?? p.business ?? p.name ?? '').toLowerCase();
      if (name) expect(official.has(name)).toBe(false);
    }
    expect(angel.some((a) => /terra vera|parting stone|bennubio|ubiqd/i.test(a.company))).toBe(false);
    expect(angel.every((a) => a.record_status === 'official')).toBe(true);
  });
  it('dedupe keys are unique within each canonical dataset', () => {
    for (const rows of [funds, rounds, meetings, angel, docInventory.documents] as { dedupe_key: string }[][]) {
      const keys = rows.map((r) => r.dedupe_key);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });
  it('slugs are unique and every line item links to a meeting entry', () => {
    for (const v of [fundViews, roundViews, meetingViews, angelViews] as { slug: string }[][]) {
      expect(new Set(v.map((x) => x.slug)).size).toBe(v.length);
    }
    expect(lineViews.every((l) => l.meetingSlug)).toBe(true);
  });
});

describe('New Mexico connection: reviewed list for the 18 flagged rows, rule as cross-check', () => {
  it('Funding NM is 8 NM-based startups / 9 rounds and 8 NM-connected / 9 rounds, covering exactly the 18 flagged rows', () => {
    const n = (gs: { dedupe_keys: string[] }[]) => gs.reduce((a, g) => a + g.dedupe_keys.length, 0);
    expect(nmClassification.nm_based.length).toBe(8);
    expect(nmClassification.nm_connected.length).toBe(8);
    expect(n(nmClassification.nm_based)).toBe(9);
    expect(n(nmClassification.nm_connected)).toBe(9);
    const flagged = roundViews.filter((r) => r.is_new_mexico);
    expect(flagged.length).toBe(18);
    expect(flagged.every((r) => r.nm.kind === 'nm_based' || r.nm.kind === 'nm_connected')).toBe(true);
    expect(roundViews.filter((r) => !r.is_new_mexico).every((r) => r.nm.kind === 'unreviewed' || r.nm.kind === 'none')).toBe(true);
    expect(nmClassification.nm_connected.every((g) => g.reason)).toBe(true);
  });
  it('groups Daisy Genomics and Circular Genomics as one startup each, two rounds', () => {
    expect(nmClassification.nm_based.find((g) => g.startup === 'Daisy Genomics')!.dedupe_keys.length).toBe(2);
    expect(nmClassification.nm_connected.find((g) => g.startup === 'Circular Genomics')!.dedupe_keys.length).toBe(2);
  });
  it('Qunnect has no confirmed SIC-backed fund', () => {
    expect(roundViews.find((r) => r.startup === 'Qunnect')!.firms).toEqual([]);
  });
  it('rule cross-check classifies known examples', () => {
    expect(classifyNm({ hq_nm_presence: 'Albuquerque, NM' }).kind).toBe('hq_base');
    expect(classifyNm({ hq_nm_presence: 'Fremont, CA ($1B Albuquerque, NM campus; Los Lunas Build Center)' }).kind).toBe('operations');
    expect(classifyNm({ hq_nm_presence: 'San Diego, CA (founded in Albuquerque, NM; UNM spinout)' }).kind).toBe('history_link');
    expect(classifyNm({ hq_nm_presence: 'New York, NY' }).kind).toBe('none');
  });
});

describe('specific rows travel with their caveats', () => {
  it('Breezy Med links to the Angel row by former name only', () => {
    const a = angelViews.find((x) => x.company === 'Build With Robots, Inc')!;
    expect(a.roundSlug).toBeTruthy();
    const r = roundViews.find((x) => x.slug === a.roundSlug)!;
    expect(r.startup).toMatch(/Breezy Med/);
    expect(r.round_amount_usd).toBeNull();
  });
  it('Qunnect keeps the not-Fund-I caveat; Castelion keeps its credit facility note', () => {
    expect(roundViews.find((r) => r.startup === 'Qunnect')!.allCaveats.join(' ')).toMatch(/NOT confirmed Roadrunner Fund I/);
    const c = roundViews.find((r) => r.startup === 'Castelion' && r.origin === 'dec14_press_expansion')!;
    expect(c.round_type).toMatch(/revolving credit/);
  });
  it('Antler keeps the unresolved $15M note and counts only $65M', () => {
    const a = fundViews.find((f) => f.fund === 'Antler U.S. New Mexico')!;
    expect(a.sic_commitment_usd).toBe(65_000_000);
    expect(a.conflict).toBe(true);
  });
  it('private tracker URLs show as a source gap, not a citation', () => {
    const redacted = fundViews.filter((f) => /redacted/.test(f.source_url ?? ''));
    expect(redacted.length).toBeGreaterThan(0);
    expect(redacted.every((f) => f.quality === 'missing')).toBe(true);
    expect(archive.folders_total_incl_root).toBe(92);
    expect(sources.length).toBe(13);
  });
});
