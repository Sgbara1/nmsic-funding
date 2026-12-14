import {readFileSync} from 'node:fs';
const j=n=>JSON.parse(readFileSync(new URL(`../data/${n}.json`,import.meta.url),'utf8'));
const funds=j('funds'),rounds=j('rounds'),meetings=j('meetings_index'),lines=j('commitments_from_meetings'),docs=j('document_inventory_2024_2026'),archive=j('realfile_archive_inventory'),angel=j('angel_tax_credit');
const assert=(c,m)=>{if(!c)throw new Error(m)};
// Schema: every row carries the documented required fields (null allowed, missing not).
const req={
  funds:['fund','firm','sic_commitment_usd','commitment_date','commitment_year','program','program_note','domain_focus','stage','hq_nm_or_national','source_url','caveats','dedupe_key'],
  rounds:['startup','hq_nm_presence','sector','round_date','round_type','round_amount_usd','lead_investors','other_investors','sic_backed_funds','sic_direct_amount_usd','sic_direct_note','press_release_url','source_type','origin','is_new_mexico','dedupe_key'],
  meetings_index:['date','body','title','url','materials_urls','type','relevant','relevant_extracts','fund_commitments','dedupe_key'],
  commitments_from_meetings:['date','body','meeting_type','fund','amount_usd','action','source_url'],
  angel_tax_credit:['company','qualified_business_name_as_published','year_approved','address_as_published','phone_number_as_published','source_url','record_status','as_of','dedupe_key','sic_overlap'],
};
for(const [n,keys] of Object.entries(req)){
  j(n).forEach((r,i)=>keys.forEach(k=>assert(k in r,`${n}[${i}] missing field ${k}`)));
}
const num=v=>v==null||(typeof v==='number'&&Number.isFinite(v)&&v>=0);
assert(j('funds').every(f=>num(f.sic_commitment_usd)),'funds: amounts must be null or non-negative numbers');
assert(j('rounds').every(r=>num(r.round_amount_usd)&&Array.isArray(r.sic_backed_funds)),'rounds: bad amount or investor array');
assert(j('commitments_from_meetings').every(l=>num(l.amount_usd)),'line items: bad amount');
assert(funds.length===56,'funds count');
assert(funds.filter(f=>f.sic_commitment_usd!=null).length===54,'quantified funds');
assert(funds.reduce((a,f)=>a+(f.sic_commitment_usd||0),0)===2387500000,'funds total');
assert(rounds.length===110&&rounds.filter(r=>r.round_amount_usd!=null).length===103,'rounds');
assert(rounds.every(r=>r.sic_direct_amount_usd==null),'direct SIC must remain undisclosed');
assert(meetings.length===54&&meetings.filter(m=>m.relevant).length===33,'meetings');
assert(lines.length===94&&lines.filter(m=>m.amount_usd==null).length===9,'line items');
assert(docs.documents.length===123&&docs.documents_total===123,'document inventory');
assert(archive.folders_total_incl_root===92,'archive folders');
assert(angel.length===9&&new Set(angel.map(a=>a.company.toLowerCase())).size===7,'angel list');
for(const [n,rows] of Object.entries({funds,rounds,meetings,angel})){
  const keys=rows.map(r=>r.dedupe_key).filter(Boolean);
  assert(new Set(keys).size===keys.length,`${n} duplicate dedupe keys`);
}
assert(!angel.some(a=>/Terra Vera|Parting Stone|BennuBio|UbiQD/i.test(a.company)),'provisional Angel row leaked');
console.log('Data validation passed: 56 funds / $2,387,500,000, 110 rounds, 54 meetings, 94 lines, 123 documents, 9 Angel rows.');
