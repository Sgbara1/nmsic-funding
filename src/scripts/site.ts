// The only client JavaScript on the site: list filters, column sort, copy citation, search.
// Every page works without it; tables render in full on the server.

const norm = (s: string) =>
  s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();

/* ---------- filterable tables ---------- */

function initFilters(root: HTMLElement) {
  const table = root.querySelector<HTMLTableElement>('table[data-filter-table]');
  if (!table) return;
  const tbody = table.tBodies[0];
  const rows = Array.from(tbody.rows);
  const controls = Array.from(root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-filter]'));
  const countEl = root.querySelector<HTMLElement>('[data-count]');
  const chipsEl = root.querySelector<HTMLElement>('[data-chips]');
  const emptyEl = root.querySelector<HTMLElement>('[data-empty]');
  const noun = root.dataset.noun ?? 'rows';
  const params = new URLSearchParams(location.search);

  for (const c of controls) {
    const v = params.get(c.dataset.filter!);
    if (v == null) continue;
    if (c instanceof HTMLInputElement && c.type === 'checkbox') c.checked = v === '1';
    else c.value = v;
  }

  const labelFor = (c: HTMLInputElement | HTMLSelectElement) => {
    if (c instanceof HTMLSelectElement) return `${c.dataset.label}: ${c.selectedOptions[0]?.textContent ?? c.value}`;
    if (c.type === 'checkbox') return c.dataset.label ?? c.dataset.filter!;
    return `“${c.value}”`;
  };

  function apply(push = true) {
    const active = controls.filter((c) => (c instanceof HTMLInputElement && c.type === 'checkbox' ? c.checked : c.value !== ''));
    const tokens = norm(controls.find((c) => c.dataset.filter === 'q')?.value ?? '').split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const r of rows) {
      let ok = tokens.every((t) => (r.dataset.search ?? '').includes(t));
      for (const c of active) {
        const k = c.dataset.filter!;
        if (k === 'q' || !ok) continue;
        const want = c instanceof HTMLInputElement && c.type === 'checkbox' ? '1' : c.value;
        const have = (r.dataset[k] ?? '').split(' ');
        ok = have.includes(want);
      }
      r.hidden = !ok;
      if (ok) shown++;
    }
    if (countEl) countEl.textContent = `${shown} of ${rows.length} ${noun}`;
    if (emptyEl) emptyEl.classList.toggle('show', shown === 0);
    if (chipsEl) {
      chipsEl.replaceChildren(
        ...active.map((c) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'active-chip';
          b.textContent = labelFor(c);
          b.setAttribute('aria-label', `Remove filter ${labelFor(c)}`);
          b.addEventListener('click', () => {
            if (c instanceof HTMLInputElement && c.type === 'checkbox') c.checked = false;
            else c.value = '';
            apply();
            c.focus();
          });
          return b;
        }),
      );
      if (active.length > 1) {
        const clear = document.createElement('button');
        clear.type = 'button';
        clear.className = 'btn ghost small';
        clear.textContent = 'Clear all';
        clear.addEventListener('click', () => {
          for (const c of controls) {
            if (c instanceof HTMLInputElement && c.type === 'checkbox') c.checked = false;
            else c.value = '';
          }
          apply();
        });
        chipsEl.append(clear);
      }
    }
    if (push) {
      const p = new URLSearchParams(location.search);
      for (const c of controls) {
        const k = c.dataset.filter!;
        const v = c instanceof HTMLInputElement && c.type === 'checkbox' ? (c.checked ? '1' : '') : c.value;
        if (v) p.set(k, v); else p.delete(k);
      }
      const qs = p.toString();
      history.replaceState(null, '', qs ? `?${qs}` : location.pathname);
    }
  }

  for (const c of controls) c.addEventListener(c instanceof HTMLSelectElement || (c as HTMLInputElement).type === 'checkbox' ? 'change' : 'input', () => apply());
  root.querySelector('form')?.addEventListener('submit', (e) => e.preventDefault());

  // Column sort
  table.querySelectorAll<HTMLButtonElement>('th button.sort').forEach((btn) => {
    btn.addEventListener('click', () => {
      const th = btn.closest('th')!;
      const idx = Array.from(th.parentElement!.children).indexOf(th);
      const asc = th.getAttribute('aria-sort') !== 'ascending';
      table.querySelectorAll('th[aria-sort]').forEach((x) => x.removeAttribute('aria-sort'));
      th.setAttribute('aria-sort', asc ? 'ascending' : 'descending');
      const numeric = th.dataset.type === 'num';
      const val = (r: HTMLTableRowElement) => r.cells[idx]?.dataset.sort ?? r.cells[idx]?.textContent ?? '';
      rows.sort((a, b) => {
        const va = val(a), vb = val(b);
        if (numeric) {
          const na = va === '' ? -Infinity : Number(va), nb = vb === '' ? -Infinity : Number(vb);
          return asc ? na - nb : nb - na;
        }
        return asc ? va.localeCompare(vb) : vb.localeCompare(va);
      });
      tbody.append(...rows);
    });
  });

  apply(false);
}

document.querySelectorAll<HTMLElement>('[data-filter-root]').forEach(initFilters);

/* ---------- copy citation ---------- */

document.querySelectorAll<HTMLButtonElement>('button[data-cite]').forEach((b) => {
  b.hidden = false;
  b.addEventListener('click', async () => {
    const out = b.parentElement?.querySelector('output');
    try {
      await navigator.clipboard.writeText(b.dataset.cite!);
      if (out) out.textContent = 'Citation copied.';
    } catch {
      if (out) out.textContent = b.dataset.cite!;
    }
  });
});

/* ---------- universal search ---------- */

interface Doc { k: string; t: string; s: string; u: string; x: string }

const searchRoot = document.querySelector<HTMLElement>('[data-search-root]');
if (searchRoot) {
  const input = searchRoot.querySelector<HTMLInputElement>('input[name=q]')!;
  const list = searchRoot.querySelector<HTMLElement>('[data-results]')!;
  const status = searchRoot.querySelector<HTMLElement>('[data-status]')!;
  const kindSel = searchRoot.querySelector<HTMLSelectElement>('select[name=kind]');
  let docs: Doc[] = [];
  const q0 = new URLSearchParams(location.search).get('q') ?? '';
  input.value = q0;
  if (kindSel) kindSel.value = new URLSearchParams(location.search).get('kind') ?? '';

  const render = () => {
    const tokens = norm(input.value).split(/\s+/).filter(Boolean);
    const kind = kindSel?.value ?? '';
    const p = new URLSearchParams();
    if (input.value) p.set('q', input.value);
    if (kind) p.set('kind', kind);
    history.replaceState(null, '', p.toString() ? `?${p}` : location.pathname);
    if (!tokens.length) {
      list.replaceChildren();
      status.textContent = `Type to search ${docs.length} records: funds, firms, startups, investors as recorded, meetings, line items and Angel businesses.`;
      return;
    }
    const hits = docs
      .filter((d) => (!kind || d.k === kind) && tokens.every((t) => d.x.includes(t)))
      .map((d) => ({ d, score: tokens.reduce((a, t) => a + (norm(d.t).includes(t) ? 3 : 0) + (norm(d.t).startsWith(t) ? 2 : 0), 0) }))
      .sort((a, b) => b.score - a.score || a.d.t.localeCompare(b.d.t));
    status.textContent = hits.length
      ? `${hits.length} result${hits.length === 1 ? '' : 's'} for “${input.value}”.`
      : `No records match “${input.value}”. Absence here means no verified row in this dataset, not that no investment exists. Try a firm name, a former company name, or fewer words.`;
    list.replaceChildren(
      ...hits.slice(0, 200).map(({ d }) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = d.u;
        a.className = 'name';
        a.textContent = d.t;
        const kindEl = document.createElement('span');
        kindEl.className = 'chip e-secondary';
        kindEl.textContent = d.k;
        const sub = document.createElement('span');
        sub.className = 'when';
        sub.textContent = d.s;
        const left = document.createElement('div');
        left.append(a, document.createElement('br'), sub);
        li.append(left, kindEl);
        return li;
      }),
    );
  };

  fetch(searchRoot.dataset.index!)
    .then((r) => r.json())
    .then((j: Doc[]) => {
      docs = j.map((d) => ({ ...d, x: norm(d.x) }));
      render();
    })
    .catch(() => (status.textContent = 'Search index failed to load. Browse the Funds, Startups and Meetings pages instead.'));
  input.addEventListener('input', render);
  kindSel?.addEventListener('change', render);
  searchRoot.querySelector('form')?.addEventListener('submit', (e) => { e.preventDefault(); render(); });
}
