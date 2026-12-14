'use strict';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=v=>v==null||v===''?'Not disclosed':new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(v);
const short=v=>v>=1e9?'$'+(v/1e9).toFixed(4).replace(/0+$/,'').replace(/\.$/,'')+'B':v>=1e6?'$'+(v/1e6).toFixed(1).replace(/\.0$/,'')+'M':money(v);
const arr=v=>Array.isArray(v)?v.filter(Boolean):v?[v]:[];
const link=(u,t='Source')=>/^https?:\/\//.test(u||'')?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`:(u?'<span class="tag warn">Primary public source still needed</span>':'—');
const has=(o,q)=>!q||JSON.stringify(o).toLowerCase().includes(q.toLowerCase());
const views=[['overview','Overview'],['funds','Funds'],['startups','Startups'],['funding-nm','Funding NM'],['meetings','Meetings'],['angel','Angel Tax Credit'],['sources','Sources & methodology']];
let D={};
async function load(){
  const names=['funds','rounds','meetings_index','commitments_from_meetings','document_inventory_2024_2026','realfile_archive_inventory','angel_tax_credit','sic_press_releases','sources','watermark','nm_classification'];
  const vals=await Promise.all(names.map(async n=>{const r=await fetch(`data/${n}.json`);if(!r.ok)throw new Error(n+' '+r.status);return r.json()}));
  names.forEach((n,i)=>D[n]=vals[i]);
  $('#asof').textContent=`Data as of ${D.watermark.last_checked} · ${D.funds.length} fund commitments · ${D.rounds.length} verified-sample rounds · ${D.document_inventory_2024_2026.documents_total} inventoried 2024–2026 documents`;
  render();
}
function route(){const p=new URLSearchParams(location.hash.slice(1));return{view:views.some(v=>v[0]===p.get('view'))?p.get('view'):'overview',q:p.get('q')||''}}
function go(view,q=''){location.hash=new URLSearchParams({view,...(q?{q}:{})}).toString()}
function controls(q,extra=''){return `<div class="controls"><label class="grow">Search<input id="filter-q" type="search" value="${esc(q)}" placeholder="Search this section"></label>${extra}</div><p class="count" id="count"></p><div id="results"></div>`}
function wire(fn){document.querySelectorAll('.controls input,.controls select').forEach(e=>e.addEventListener('input',fn));fn()}
function overview(){
  const quantified=D.funds.filter(f=>f.sic_commitment_usd!=null),total=quantified.reduce((a,f)=>a+f.sic_commitment_usd,0);
  const byYear={};D.funds.forEach(f=>{byYear[f.commitment_year]??={n:0,sum:0};byYear[f.commitment_year].n++;byYear[f.commitment_year].sum+=f.sic_commitment_usd||0});
  const max=Math.max(...Object.values(byYear).map(x=>x.sum));
  return `<h2>The money, kept separate</h2><p class="intro">The SIC commits capital to venture funds as a limited partner. Startup rounds below are all-investor totals from a verified sample — not SIC money, and not a census.</p>
  <section class="stats">
   <div class="stat"><span>SIC commitments to funds</span><b>${short(total)}</b><p>${D.funds.length} commitments, ${quantified.length} quantified. Blank amounts are excluded, never treated as zero.</p></div>
   <div class="stat"><span>Startup rounds</span><b>${D.rounds.length}</b><p>Verified sample, not a census. No fund is fully covered.</p></div>
   <div class="stat"><span>Direct SIC money per startup</span><b>Not disclosed</b><p>For all ${D.rounds.length} rounds. SIC is an LP in the fund.</p></div>
   <div class="stat"><span>Meeting archive</span><b>${D.realfile_archive_inventory.folders_total_incl_root} folders</b><p>${D.meetings_index.length} entries, ${D.commitments_from_meetings.length} commitment line items, ${D.document_inventory_2024_2026.documents_total} titles inventoried for 2024–2026.</p></div>
  </section>
  <div class="callout"><strong>Agenda proposals are not approvals.</strong> Cure Ventures II and Greenoaks agenda items are not in the funds total. The May 26, 2026 minutes name 8VC Fund VII, $40M, against an existing 8VC Fund V, $40M record — flagged, not renamed or double-counted.</div>
  <h3>Quantified SIC commitments by year</h3><div class="bars">${Object.entries(byYear).sort().map(([y,x])=>`<div class="bar"><span>${y}</span><i style="width:${max?x.sum/max*100:0}%"></i><span>${short(x.sum)} · ${x.n} funds</span></div>`).join('')}</div>
  <p class="small">Denominator: ${quantified.length} quantified commitments of ${D.funds.length}. Source links and conflicts are on each fund row.</p>`;
}
function funds(q){
  $('#app').innerHTML=`<h2>Funds</h2><p class="intro">SIC commitments to venture funds only. Program is shown only where recorded; conflicts travel with the row.</p>`+controls(q,`<label>Year<select id="year"><option value="">All years</option>${[...new Set(D.funds.map(f=>f.commitment_year))].sort().map(y=>`<option>${y}</option>`).join('')}</select></label><label>Label<select id="place"><option value="">NM + National</option><option>NM</option><option>National</option></select></label><label>Sort<select id="sort"><option value="date">Newest</option><option value="amount">Largest commitment</option><option value="name">Name</option></select></label>`);
  wire(()=>{let rows=D.funds.filter(f=>has(f,$('#filter-q').value)&&(!$('#year').value||f.commitment_year==$('#year').value)&&(!$('#place').value||f.hq_nm_or_national===$('#place').value));
    rows.sort((a,b)=>$('#sort').value==='amount'?(b.sic_commitment_usd||0)-(a.sic_commitment_usd||0):$('#sort').value==='name'?a.fund.localeCompare(b.fund):b.commitment_year-a.commitment_year||a.fund.localeCompare(b.fund));
    $('#count').textContent=`${rows.length} of ${D.funds.length} commitments`;
    $('#results').innerHTML=rows.length?`<div class="tablewrap"><table><thead><tr><th>Fund</th><th>SIC commitment</th><th>Date</th><th>Focus / stage</th><th>Source</th></tr></thead><tbody>${rows.map(f=>`<tr><td><strong>${esc(f.fund)}</strong><br>${esc(f.firm||'')}<br><span class="tag">${esc(f.hq_nm_or_national||'Not stated')}</span><div class="small">${esc(f.program||'Program not stated')}</div>${f.caveats?`<div class="caveat">${esc(f.caveats)}</div>`:''}</td><td class="money">${money(f.sic_commitment_usd)}</td><td>${esc(f.commitment_date||f.commitment_year)}</td><td>${esc(f.domain_focus||'—')}<br><span class="small">${esc(f.stage||'')}</span></td><td>${link(f.source_url)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">No funds match. Clear the search or filters.</p>'});
}
function startups(q){
  $('#app').innerHTML=`<h2>Startups & rounds</h2><p class="intro">A verified sample, not a census. Round totals are from all investors and may include debt, credit, grants, or tranches where caveated. Direct SIC money is not disclosed for every row.</p>`+controls(q,`<label>New Mexico connection<select id="nm"><option value="">All rows</option><option value="1">NM connection flagged</option></select></label><label>Sort<select id="sort"><option value="date">Newest</option><option value="amount">Largest round</option><option value="name">Name</option></select></label>`);
  wire(()=>{let rows=D.rounds.filter(r=>has(r,$('#filter-q').value)&&(!$('#nm').value||r.is_new_mexico));
    rows.sort((a,b)=>$('#sort').value==='amount'?(b.round_amount_usd||0)-(a.round_amount_usd||0):$('#sort').value==='name'?a.startup.localeCompare(b.startup):String(b.round_date||'').localeCompare(String(a.round_date||'')));
    $('#count').textContent=`${rows.length} of ${D.rounds.length} rounds · NM flag mixes HQ, operations, projects, and history — read each row`;
    $('#results').innerHTML=rows.length?`<div class="tablewrap"><table><thead><tr><th>Startup</th><th>Round total (all investors)</th><th>SIC-backed fund attribution</th><th>Investors recorded</th><th>Direct SIC</th><th>Source</th></tr></thead><tbody>${rows.map(r=>`<tr><td><strong>${esc(r.startup)}</strong><br><span class="small">${esc(r.hq_nm_presence||r.hq||r.nm_presence||'')}</span><br>${r.is_new_mexico?'<span class="tag">NM connection flagged</span>':''}${r.caveats?`<div class="caveat">${esc(r.caveats)}</div>`:''}</td><td><span class="money">${money(r.round_amount_usd)}</span><br>${esc(r.round_date||'')} ${esc(r.round_type||'')}</td><td>${arr(r.sic_backed_funds).map(esc).join('<br>')||esc(r.investor_attribution_raw||'—')}</td><td>${[...arr(r.lead_investors),...arr(r.other_investors)].map(esc).join('<br>')||'Not systematically recorded'}</td><td>Not disclosed — SIC is an LP in the fund</td><td>${link(r.press_release_url)}<br><span class="small">${esc(r.source_type||'')}</span></td></tr>`).join('')}</tbody></table></div>`:'<p class="empty">No rounds match.</p>'});
}
function fundingNM(q){
  const C=D.nm_classification, byKey=new Map(D.rounds.map(r=>[r.dedupe_key,r]));
  const norm=v=>String(v||'').toLowerCase().replace('tramway venture partners','tramway ventures').trim();
  const otherNamed=r=>{const sic=new Set(arr(r.sic_backed_funds).map(norm));
    return [...arr(r.lead_investors).map(n=>[n,'lead, as recorded']),...arr(r.other_investors).map(n=>[n,'named in data'])]
      .filter(([n])=>!sic.has(norm(n)));};
  const roundHtml=r=>`<tr>
    <td><strong>${esc(r.startup)}</strong><br>${esc(r.round_date||'Date not recorded exactly')}<br>${esc(r.round_type||'')}<div class="small">${esc(r.hq_nm_presence||r.hq||r.nm_presence||'')}</div>${r.caveats?`<div class="caveat">${esc(r.caveats)}</div>`:''}</td>
    <td><span class="money">${money(r.round_amount_usd)}</span><br><span class="small">Round total, all investors — not SIC money</span></td>
    <td>${arr(r.sic_backed_funds).length?arr(r.sic_backed_funds).map(esc).join('<br>'):'None confirmed in data'}${r.investor_attribution_raw?`<div class="small">${esc(r.investor_attribution_raw)}</div>`:''}</td>
    <td>${otherNamed(r).length?otherNamed(r).map(([n,t])=>`${esc(n)} <span class="small">(${esc(t)})</span>`).join('<br>'):'No other investors named in the data for this row'}</td>
    <td>Not disclosed — SIC is an LP in the fund</td>
    <td>${link(r.press_release_url)}<br><span class="small">${esc(r.source_type||'')}</span></td></tr>`;
  const groupHtml=(g,connected)=>g.map(item=>{
    const rounds=item.dedupe_keys.map(k=>byKey.get(k)).filter(Boolean);
    return `<section class="startup-group"><h4>${esc(item.startup)} <span class="tag">${rounds.length} round${rounds.length===1?'':'s'}</span></h4>
    ${item.note?`<p class="small">${esc(item.note)}</p>`:''}
    ${connected&&item.reason?`<p><strong>Why it is in the NM-connected section:</strong> ${esc(item.reason)}</p>`:''}
    <div class="tablewrap"><table><thead><tr><th>Round as recorded</th><th>Round total (all investors)</th><th>SIC-backed VC firm attribution in data</th><th>Other named investors in data</th><th>Direct SIC</th><th>Source</th></tr></thead><tbody>${rounds.map(roundHtml).join('')}</tbody></table></div></section>`;}).join('');
  const n=g=>g.reduce((a,x)=>a+x.dedupe_keys.length,0);
  $('#app').innerHTML=`<h2>Funding NM</h2>
  <p class="intro">The New Mexico rows in the verified startup-round sample, split honestly. <strong>${C.nm_based.length} NM-based startups in ${n(C.nm_based)} rounds</strong> are the primary list. A separate <strong>${C.nm_connected.length} NM-connected startups in ${n(C.nm_connected)} rounds</strong> are not counted as NM-based. Together that is all ${n(C.nm_based)+n(C.nm_connected)} rows flagged <code>is_new_mexico</code> in the data.</p>
  <div class="callout"><strong>Round totals are all-investor totals, not SIC money.</strong> Direct SIC money per startup is not disclosed for every row here. SIC-backed firm attribution is shown exactly as recorded, with its caveats: fund-vintage attribution is often not public, a historic investor is not necessarily a participant in that round, and Qunnect has no confirmed SIC-backed fund in the data. Investor lists are only the investors named in the data, which does not systematically record other investors for the older tracker rows.</div>
  <p class="small">${esc(C.basis)} Classification reviewed ${esc(C.reviewed)}; it lives in <code>data/nm_classification.json</code> and does not edit source facts in <code>data/rounds.json</code>.</p>
  <h3>NM-based startups — ${C.nm_based.length} startups, ${n(C.nm_based)} rounds</h3>${groupHtml(C.nm_based,false)}
  <h3>NM-connected, not NM-based — ${C.nm_connected.length} startups, ${n(C.nm_connected)} rounds</h3>
  <p class="intro">Kept separate so operations, projects, grants, expansions, and history are never presented as a New Mexico headquarters. Each startup states why it is here, from the recorded row.</p>
  ${groupHtml(C.nm_connected,true)}`;
}

function meetings(q){
  $('#app').innerHTML=`<h2>Meetings</h2><p class="intro">${D.meetings_index.length} entries (${D.meetings_index.filter(m=>m.relevant).length} relevant), ${D.commitments_from_meetings.length} commitment line items, and ${D.document_inventory_2024_2026.documents_total} exact 2024–2026 document titles. This is not all meeting notes: most PDF links, older folders, June–November 2026 minutes, and PEIAC remain gaps.</p>`+controls(q,`<label>Show<select id="kind"><option value="entries">Meeting entries</option><option value="lines">Commitment line items</option><option value="docs">2024–2026 document titles</option></select></label>`);
  wire(()=>{const q=$('#filter-q').value,k=$('#kind').value;let html='',n=0;
    if(k==='entries'){const rows=D.meetings_index.filter(m=>has(m,q));n=rows.length;html=`<div class="tablewrap"><table><thead><tr><th>Date / body</th><th>Title</th><th>Type</th><th>Extract</th><th>Document</th></tr></thead><tbody>${rows.map(m=>`<tr><td>${esc(m.date)}<br><strong>${esc(m.body)}</strong></td><td>${esc(m.title)} ${m.relevant?'<span class="tag">Relevant</span>':''}</td><td>${esc(m.type)}</td><td class="small">${esc(m.relevant_extracts||'')}</td><td>${link(m.url,'Open')}</td></tr>`).join('')}</tbody></table></div>`}
    else if(k==='lines'){const rows=D.commitments_from_meetings.filter(m=>has(m,q));n=rows.length;html=`<div class="tablewrap"><table><thead><tr><th>Date / body</th><th>Fund</th><th>Amount</th><th>Action / status</th><th>Source</th></tr></thead><tbody>${rows.map(m=>`<tr><td>${esc(m.date)}<br>${esc(m.body)}</td><td><strong>${esc(m.fund)}</strong>${m.reconciliation?`<div class="caveat">${esc(typeof m.reconciliation==='string'?m.reconciliation:JSON.stringify(m.reconciliation))}</div>`:''}</td><td class="money">${money(m.amount_usd)}</td><td>${esc(m.action)}<br><span class="small">${esc(m.meeting_type)}</span></td><td>${link(m.source_url)}</td></tr>`).join('')}</tbody></table></div>`}
    else{const rows=D.document_inventory_2024_2026.documents.filter(m=>has(m,q));n=rows.length;html=`<div class="tablewrap"><table><thead><tr><th>Year</th><th>Body / folder</th><th>Exact title</th><th>PDF</th></tr></thead><tbody>${rows.map(m=>`<tr><td>${esc(m.year)}</td><td>${esc(m.body)}<br><span class="tag">${esc(m.folder_type)}</span></td><td>${esc(m.title)}</td><td>${m.pdf_url?link(m.pdf_url,'PDF'):'<span class="small">Link only appears when opened in archive</span>'}</td></tr>`).join('')}</tbody></table></div>`}
    $('#count').textContent=`${n} results`;$('#results').innerHTML=n?html:'<p class="empty">Nothing matches.</p>'});
}
function angel(q){
  $('#app').innerHTML=`<h2>Angel Investment Tax Credit</h2><p class="intro">Official New Mexico Taxation and Revenue Department qualified-business list, 2nd Quarter QB 2026. The state publishes year, name, address, and phone only — no investment or credit amounts.</p>`+controls(q);
  wire(()=>{const rows=D.angel_tax_credit.filter(r=>has(r,$('#filter-q').value));$('#count').textContent=`${rows.length} of ${D.angel_tax_credit.length} official rows · 7 distinct businesses`;
  $('#results').innerHTML=rows.length?`<div class="cards">${rows.map(r=>`<article class="card"><span class="tag">${esc(r.year_approved)}</span><h3>${esc(r.qualified_business_name_as_published)}</h3><p>${esc(r.address_as_published)}<br>${esc(r.phone_number_as_published)}</p>${r.sic_overlap?`<div class="caveat">${esc(r.sic_overlap_note||'Also in SIC rounds sample')}</div>`:''}<p>${link(r.source_url,'Official TRD list')}</p></article>`).join('')}</div>`:'<p class="empty">No official rows match.</p>'});
}
function sources(){
  return `<h2>Sources & methodology</h2><p class="intro">Canonical JSON lives in <code>data/</code>; coverage notes live in <code>coverage/</code>. Inputs are provenance only, and provisional Angel history is never merged into the official list.</p>
  <div class="callout"><strong>Known gaps.</strong> Startup rounds are a verified sample. Sector and other-investor fields are sparse. Fund-vintage attribution is often not public. The meeting archive is inventoried, not fully extracted. 2026 SIC minutes were posted through May 26 as of Dec 14, 2026.</div>
  <h3>Sources and gap notes</h3><div class="tablewrap"><table><thead><tr><th>Source</th><th>Covers</th><th>Type</th></tr></thead><tbody>${D.sources.map(s=>`<tr><td>${/^https?:/.test(s.url_or_reference||'')?link(s.url_or_reference,s.source):esc(s.source)}</td><td>${esc(s.what_it_covers)}</td><td><span class="tag">${esc(s.row_type)}</span></td></tr>`).join('')}</tbody></table></div>
  <h3>SIC press releases and publications</h3><div class="cards">${D.sic_press_releases.map(s=>`<article class="card"><span class="tag">${esc(s.date)}</span><h3>${esc(s.title)}</h3><p>${esc(s.summary)}</p><p>${link(s.url,'Open')}</p></article>`).join('')}</div>`;
}
function render(){
  const {view,q}=route();
  $('#tabs').innerHTML=views.map(([id,label])=>`<a href="#view=${id}" ${id===view?'aria-current="page"':''}>${label}</a>`).join('');
  if(view==='funds')funds(q);else if(view==='startups')startups(q);else if(view==='funding-nm')fundingNM(q);else if(view==='meetings')meetings(q);else if(view==='angel')angel(q);
  else $('#app').innerHTML=view==='sources'?sources():overview()+(q?`<h3>Search: ${esc(q)}</h3><p>${['funds','startups','meetings','angel'].map(v=>`<button data-go="${v}">${v}</button>`).join(' ')}</p>`:'');
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go,q));
}
$('#global-search').addEventListener('submit',e=>{e.preventDefault();const q=$('#q').value.trim();
  if(D.funds?.some(x=>has(x,q))&&!D.rounds.some(x=>has(x,q)))go('funds',q);
  else if(D.angel_tax_credit?.some(x=>has(x,q))&&!D.rounds.some(x=>has(x,q)))go('angel',q);
  else go('startups',q);});
addEventListener('hashchange',render);
load().catch(e=>{$('#app').innerHTML=`<p class="empty"><strong>Data could not load.</strong> ${esc(e.message)}. Serve this folder over HTTP rather than opening the file directly.</p>`});
