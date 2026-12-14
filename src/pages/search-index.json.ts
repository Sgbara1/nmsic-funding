import { fundViews, roundViews, meetingViews, lineViews, angelViews } from '../lib/data';
import { usd, fmtDate, STATUS_LABEL } from '../lib/rules';

// Static search index. k = kind, t = title, s = subtitle, u = url, x = searchable text.
export function GET() {
  const base = import.meta.env.BASE_URL ?? '/';
  const docs = [
    ...fundViews.map((f) => ({
      k: 'Fund', t: f.fund,
      s: `${f.firm} · SIC commitment ${f.sic_commitment_usd != null ? usd(f.sic_commitment_usd) : 'not stated'} · ${f.commitment_date ?? ''}`,
      u: `${base}funds/${f.slug}/`, x: [f.fund, f.firm, f.domain_focus, f.caveats, f.commitment_date].join(' '),
    })),
    ...roundViews.map((r) => ({
      k: 'Startup round', t: r.startup,
      s: `${fmtDate(r.round_date)} · ${r.round_type ?? ''} · all investors ${r.round_amount_usd != null ? usd(r.round_amount_usd) : 'undisclosed'}`,
      u: `${base}startups/${r.slug}/`,
      x: [r.startup, r.round_type, r.hq_nm_presence, r.nm_presence, ...r.lead_investors, ...r.other_investors, ...r.sic_backed_funds, r.investor_attribution_raw, r.caveats, r.round_amount_usd == null ? 'undisclosed null amount' : ''].join(' '),
    })),
    ...meetingViews.map((m) => ({
      k: 'Meeting', t: m.title, s: `${m.body} · ${fmtDate(m.date)}`, u: `${base}meetings/${m.slug}/`,
      x: [m.title, m.body, m.date, m.relevant_extracts].join(' '),
    })),
    ...lineViews.map((l) => ({
      k: 'Line item', t: l.fund, s: `${fmtDate(l.date)} · ${STATUS_LABEL[l.status]} · ${l.amount_usd != null ? usd(l.amount_usd) : 'no amount'}`,
      u: `${base}meetings/${l.meetingSlug}/`, x: [l.fund, l.action, l.body, l.reconciliation, STATUS_LABEL[l.status]].join(' '),
    })),
    ...angelViews.map((a) => ({
      k: 'Angel business', t: a.qualified_business_name_as_published, s: `Official Angel Tax Credit list · approved ${a.year_approved}`,
      u: `${base}angel/`, x: [a.company, a.qualified_business_name_as_published, a.address_as_published, a.sic_overlap_note].join(' '),
    })),
  ];
  return new Response(JSON.stringify(docs), { headers: { 'Content-Type': 'application/json' } });
}
