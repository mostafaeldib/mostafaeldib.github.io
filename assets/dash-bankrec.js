{
window.DASH = window.DASH || {};
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f2 = v => (v < 0 ? '(' : '') + Math.abs(v).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + (v < 0 ? ')' : '');
const f0 = v => (v < 0 ? '(' : '') + Math.round(Math.abs(v)).toLocaleString('en-US') + (v < 0 ? ')' : '');
const fk = v => { const a = Math.abs(v); return (v < 0 ? '-' : '') + (a >= 1e6 ? (a / 1e6).toFixed(2) + 'M' : a >= 1e3 ? Math.round(a / 1e3) + 'k' : Math.round(a)); };
const MN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fd = s => { if (!s) return ''; const [y, m, d] = s.split('-'); return `${+d} ${MN[+m - 1]}${y !== '2025' ? ' ' + y : ''}`; };
const D0 = Date.UTC(2025, 0, 1), DAY = 864e5;
const dstr = n => { if (n == null) return ''; const t = new Date(D0 + n * DAY); return `${t.getUTCDate()} ${MN[t.getUTCMonth()]}${t.getUTCFullYear() !== 2025 ? ' ' + t.getUTCFullYear() : ''}`; };
const monthOf = n => new Date(D0 + n * DAY).getUTCMonth();
const MSTART = Array.from({length: 13}, (_, m) => Math.round((Date.UTC(2025, m, 1) - D0) / DAY));
const PILL = {'Deposit in transit': 'p-dit', 'Outstanding cheque/transfer': 'p-oc', 'Not yet in books': 'p-nb', 'Book keying error': 'p-er'};
const PERIODS = [['all', 'Full year 2025'], ['q0', 'Q1'], ['q1', 'Q2'], ['q2', 'Q3'], ['q3', 'Q4'], ...MN.map((m, i) => ['m' + i, m + ' 2025'])];
const range = p => p === 'all' ? [0, 365] : p[0] === 'q' ? [MSTART[+p[1] * 3], MSTART[+p[1] * 3 + 3]] : [MSTART[+p.slice(1)], MSTART[+p.slice(1) + 1]];
const PAGES = [['rec', 'Reconciliation'], ['cash', 'Cash flow'], ['cp', 'Customers & suppliers'], ['tx', 'Transactions']];

window.DASH.bankrec = function (el) {
  const D = window.DATA_BANKREC; if (!el || !D) return;
  let page = 'rec', sel = D.months.length - 1, typ = 'All', T = null;
  const F = {period: 'all', party: null, cat: null, q: '', status: 'all', pg: 0};
  const ros = [];

  el.innerHTML = `
    <div class="rhead"><div><h3>Operating account report · FY2025</h3>
      <p class="small muted" style="margin:4px 0 0">${f0(D.lines.book)} cash book and ${f0(D.lines.bank)} bank lines · same logic as the Excel workbook · click any bar to filter</p></div></div>
    <div class="tabs" role="tablist" aria-label="Report pages">${PAGES.map(([k, l]) => `<button role="tab" class="tab" id="tab-${k}" data-p="${k}" aria-controls="pg-${k}">${l}</button>`).join('')}</div>
    <div class="slicers hide" id="sl">
      <label>Period <select id="f-period">${PERIODS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select></label>
      <label>Party <select id="f-party"><option value="">All customers & suppliers</option></select></label>
      <label>Category <select id="f-cat"><option value="">All categories</option></select></label>
      <button class="chip" id="f-clear" type="button">Clear filters</button>
    </div>
    <section id="pg-rec" role="tabpanel" aria-labelledby="tab-rec">
      <div class="months" role="group" aria-label="Month end">${D.months.map((m, i) => `<button class="mbtn" data-i="${i}">${MN[i]}<span class="ok">${Math.abs(m.diff) < .005 ? '0.00 ✓' : 'check'}</span></button>`).join('')}</div>
      <div class="kpis" id="br-k"></div>
      <div class="dgrid">
        <div><table class="stmt"><tbody id="br-s"></tbody></table></div>
        <div><div class="small" style="font-weight:700">Reconciling items at each month end, SAR</div>
          <div class="legend"><span><i style="background:var(--seaInk)"></i>Deposits in transit</span><span><i style="background:var(--mag)"></i>Outstanding payments</span></div>
          <div class="fig"><svg id="br-c" role="img" aria-label="Deposits in transit and outstanding payments at each month end in 2025"></svg></div></div>
      </div>
      <h3 style="margin-top:22px" id="br-oh"></h3>
      <div class="filt" id="br-f" role="group" aria-label="Filter open items"></div>
      <div class="scroll"><table class="otable stack"><thead><tr><th>Type</th><th>Reference</th><th>Date</th><th>Party / narrative</th><th class="a">Amount</th><th class="a">Age (days)</th><th>Follow-up</th></tr></thead><tbody id="br-t"></tbody></table></div>
    </section>
    <section id="pg-cash" role="tabpanel" aria-labelledby="tab-cash" class="hide">
      <div class="kpis" id="cf-k"></div>
      <div class="small" style="font-weight:700">Cash in and out by month, with month-end bank balance (SAR)</div>
      <div class="legend"><span><i style="background:var(--seaInk)"></i>Receipts</span><span><i style="background:var(--mag)"></i>Payments</span><span><i style="background:var(--ink);height:3px;vertical-align:3px"></i>Bank balance</span></div>
      <div class="fig" style="min-height:320px"><svg id="cf-c" role="img" aria-label="Monthly receipts and payments with month-end bank balance"></svg></div>
      <div class="dgrid" style="margin-top:18px">
        <div><div class="small" style="font-weight:700;margin-bottom:8px">Where the cash went</div><div id="cf-out"></div></div>
        <div><div class="small" style="font-weight:700;margin-bottom:8px">Where the cash came from</div><div id="cf-in"></div>
          <p class="tiny muted" style="margin-top:12px">Cash flow is taken from the bank statement, so it shows money that actually moved.</p></div>
      </div>
    </section>
    <section id="pg-cp" role="tabpanel" aria-labelledby="tab-cp" class="hide">
      <div class="kpis" id="cp-k"></div>
      <div class="dgrid">
        <div><div class="small" style="font-weight:700;margin-bottom:8px">Top customers by cash received</div><div id="cp-c"></div></div>
        <div><div class="small" style="font-weight:700;margin-bottom:8px">Top suppliers by cash paid</div><div id="cp-s"></div></div>
      </div>
      <div class="small" style="font-weight:700;margin:22px 0 8px">Supplier cheques: how long until they hit the bank</div>
      <div class="scroll"><table class="otable stack"><thead><tr><th>Supplier</th><th class="a">Cheques</th><th class="a">Value (SAR)</th><th class="a">Avg days to clear</th><th class="a">Longest</th><th class="a">Still open at 31 Dec</th></tr></thead><tbody id="cp-t"></tbody></table></div>
      <p class="tiny muted" style="margin-top:8px">Click a customer or supplier to open its transactions.</p>
    </section>
    <section id="pg-tx" role="tabpanel" aria-labelledby="tab-tx" class="hide">
      <div class="txbar"><label class="grow">Search <input id="f-q" type="search" placeholder="Reference or party" autocomplete="off"></label>
        <label>Status <select id="f-status"><option value="all">All lines</option><option value="cleared">Cleared in bank</option><option value="open">Not cleared at period end</option><option value="adj">Adjustments & corrections</option></select></label></div>
      <div class="kpis" id="tx-k"></div>
      <div class="scroll"><table class="otable stack"><thead><tr><th>Date</th><th>Reference</th><th>Party</th><th>Category</th><th class="a">Amount (SAR)</th><th>Cleared in bank</th><th class="a">Days</th></tr></thead><tbody id="tx-t"></tbody></table></div>
      <div class="pager"><button class="chip" id="tx-prev" type="button">← Previous</button><span id="tx-pi" class="small muted"></span><button class="chip" id="tx-next" type="button">Next →</button></div>
    </section>`;
  const $ = id => el.querySelector('#' + id);

  // ---------- tabs ----------
  function setPage(p) {
    page = p;
    PAGES.forEach(([k]) => { $('pg-' + k).classList.toggle('hide', k !== p); $('tab-' + k).setAttribute('aria-selected', k === p); $('tab-' + k).tabIndex = k === p ? 0 : -1; });
    $('sl').classList.toggle('hide', p === 'rec');
    if (p !== 'rec' && !T) load(); else draw();
  }
  el.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setPage(b.dataset.p)));
  el.querySelector('.tabs').addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = PAGES.findIndex(([k]) => k === page), n = (i + (e.key === 'ArrowRight' ? 1 : 3)) % 4;
    setPage(PAGES[n][0]); $('tab-' + PAGES[n][0]).focus();
  });

  // ---------- page 1: reconciliation ----------
  el.querySelectorAll('.mbtn').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.i; typ = 'All'; renderRec(); }));
  el.querySelector('.months').addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { sel = Math.max(0, Math.min(11, sel + (e.key === 'ArrowRight' ? 1 : -1))); renderRec(); el.querySelector(`.mbtn[data-i="${sel}"]`).focus(); }
  });
  function renderRec() {
    const m = D.months[sel], it = D.items[m.month] || [];
    el.querySelectorAll('.mbtn').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === sel));
    const oldest = it.length ? Math.max(...it.map(x => x.age)) : 0;
    $('br-k').innerHTML = kpis([[Math.abs(m.diff) < .005 ? '0.00' : f2(m.diff), `difference, ${MN[sel]} 2025`, 'stamp'], [it.length, 'open items to follow up'],
      [f0(-m.oc), 'SAR outstanding payments'], [oldest, 'days, oldest open item']]);
    const row = (t, v, cls = '', tk = '✓', n) => `<tr class="${cls}"><td class="tk">${tk}</td><td>${t}${n ? ` <span class="muted tiny">(${n})</span>` : ''}</td><td class="num">${f2(v)}</td></tr>`;
    $('br-s').innerHTML = row('Balance per bank statement', m.bank, '', 'B') + row('Add: deposits in transit', m.dit, '', '✓', m.n_dit) +
      row('Less: outstanding payments', m.oc, '', '✓', m.n_oc) + row('Adjusted bank balance', m.adj_bank, 'tot', 'F') + '<tr class="gap"><td colspan="3"></td></tr>' +
      row('Balance per cash book', m.book, '', 'GL') + row('Bank items not yet in books', m.unrec, '', '✓', m.n_unrec) +
      row('Keying errors not yet corrected', m.err, '', '✓') + row('Adjusted book balance', m.adj_book, 'tot', 'F') +
      `<tr class="diff"><td></td><td>Difference</td><td class="num">${f2(Math.abs(m.diff) < .005 ? 0 : m.diff)}</td></tr>`;
    const types = ['All', ...new Set(it.map(x => x.t))];
    if (!types.includes(typ)) typ = 'All';
    $('br-f').innerHTML = types.map(t => `<button class="chip" data-t="${esc(t)}" aria-pressed="${t === typ}">${esc(t)} (${t === 'All' ? it.length : it.filter(x => x.t === t).length})</button>`).join('');
    $('br-f').querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => { typ = b.dataset.t; renderRec(); }));
    $('br-oh').textContent = `Open items at ${MN[sel]} month end`;
    const rows = it.filter(x => typ === 'All' || x.t === typ).sort((a, b) => b.age - a.age);
    $('br-t').innerHTML = rows.length ? rows.map(x => {
      const fu = x.t === 'Not yet in books' ? (x.cl ? `Booked ${fd(x.cl)}` : 'Book in January')
        : x.t === 'Book keying error' ? (x.cl ? `Corrected ${fd(x.cl)}` : 'Correct in January') + (x.note ? ` · ${x.note}` : '')
        : (x.cl ? `Cleared ${fd(x.cl)}` : 'Not cleared by 31 Dec');
      return `<tr><td><span class="pill ${PILL[x.t] || ''}">${esc(x.t)}</span></td><td>${esc(x.ref)}</td><td class="num">${esc(fd(x.d))}</td><td>${esc(x.p)}</td>
        <td class="a num">${f2(x.a)}</td><td class="a num">${x.age}</td><td class="small">${esc(fu)}</td></tr>`;
    }).join('') : '<tr><td colspan="7" class="muted">No open items of this type.</td></tr>';
    drawRecChart();
  }
  function drawRecChart() {
    const s = $('br-c'), W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const narrow = W < 520, pl = narrow ? 34 : 46, pr = 6, pt = 10, pb = 26;
    const max = Math.max(...D.months.map(m => Math.max(m.dit, -m.oc))) * 1.08, step = max > 250000 ? 100000 : 50000;
    const iw = W - pl - pr, ih = H - pt - pb, gw = iw / 12, bw = Math.min(16, gw * .32), y = v => pt + ih - v / max * ih;
    let o = '';
    for (let v = 0; v <= max; v += step) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${fk(v)}</text>`;
    D.months.forEach((m, i) => {
      const cx = pl + gw * i + gw / 2, on = i === sel;
      if (on) o += `<rect x="${pl + gw * i + 1}" y="${pt}" width="${gw - 2}" height="${ih}" fill="var(--rule2)" rx="4"/>`;
      o += `<rect x="${cx - bw - 1}" y="${y(m.dit)}" width="${bw}" height="${y(0) - y(m.dit)}" fill="var(--seaInk)" rx="2"/><rect x="${cx + 1}" y="${y(-m.oc)}" width="${bw}" height="${y(0) - y(-m.oc)}" fill="var(--mag)" rx="2"/>
        <text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="12" font-weight="${on ? 800 : 400}" fill="var(--${on ? 'ink' : 'soft'})">${narrow ? MN[i][0] : MN[i]}</text>
        <rect x="${pl + gw * i}" y="${pt}" width="${gw}" height="${ih + pb}" fill="transparent" data-i="${i}" style="cursor:pointer"><title>${MN[i]}: deposits in transit ${f0(m.dit)}, outstanding payments ${f0(-m.oc)} SAR</title></rect>`;
    });
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
    s.querySelectorAll('[data-i]').forEach(r => r.addEventListener('click', () => { sel = +r.dataset.i; typ = 'All'; renderRec(); }));
  }

  // ---------- shared helpers ----------
  function kpis(list) { return list.map(([v, l, c]) => `<div class="kpi ${c || ''}"><b class="num">${v}</b><span>${l}</span></div>`).join(''); }
  function bars(list, kind, total) {
    if (!list.length) return '<p class="muted small">Nothing in this selection.</p>';
    const mx = Math.max(...list.map(x => Math.abs(x.v)));
    return list.map(x => `<button class="brow${x.on ? ' on' : ''}" data-k="${esc(kind)}" data-id="${x.id}" type="button">
      <span class="bl" title="${esc(x.l)}${x.n ? ' · ' + esc(x.n) : ''}">${esc(x.l)}</span>
      <span class="bt"><span class="bf" style="width:${(Math.abs(x.v) / mx * 100).toFixed(1)}%;background:${x.c}"></span></span>
      <span class="bv num">${f0(Math.abs(x.v))}${total ? ` <span class="muted tiny">${(Math.abs(x.v) / total * 100).toFixed(0)}%</span>` : ''}</span></button>`).join('');
  }
  function bindBars(box) {
    box.querySelectorAll('.brow').forEach(b => b.addEventListener('click', () => {
      const id = +b.dataset.id;
      if (b.dataset.k === 'cat') { F.cat = F.cat === id ? null : id; syncSlicers(); renderData(); }
      else { F.party = id; F.cat = null; F.pg = 0; syncSlicers(); setPage('tx'); renderData(); }
    }));
  }
  const inSel = (r, withPeriod = true) => {
    const [a, b] = range(F.period);
    return (!withPeriod || (r[0] >= a && r[0] < b)) && (F.party == null || r[2] === F.party) && (F.cat == null || r[3] === F.cat);
  };

  // ---------- data pages ----------
  function load() {
    ['cf-k', 'cp-k', 'tx-k'].forEach(k => $(k).innerHTML = '<p class="muted">Loading transactions…</p>');
    fetch('data/bank-rec-tx.json').then(r => r.json()).then(j => {
      T = j;
      $('f-party').innerHTML += T.parties.map((p, i) => [p, i]).filter(([p]) => p !== 'Bank').sort().map(([p, i]) => `<option value="${i}">${esc(p)}</option>`).join('');
      $('f-cat').innerHTML += T.cats.map((c, i) => `<option value="${i}">${esc(c)}</option>`).join('');
      renderData();
    }).catch(() => ['cf-k', 'cp-k', 'tx-k'].forEach(k => $(k).innerHTML = '<p class="muted">The transaction file could not be loaded. Open the site from its web address to see this page.</p>'));
  }
  function syncSlicers() { $('f-period').value = F.period; $('f-party').value = F.party ?? ''; $('f-cat').value = F.cat ?? ''; }
  $('f-period').addEventListener('change', e => { F.period = e.target.value; F.pg = 0; renderData(); });
  $('f-party').addEventListener('change', e => { F.party = e.target.value === '' ? null : +e.target.value; F.pg = 0; renderData(); });
  $('f-cat').addEventListener('change', e => { F.cat = e.target.value === '' ? null : +e.target.value; F.pg = 0; renderData(); });
  $('f-clear').addEventListener('click', () => { Object.assign(F, {period: 'all', party: null, cat: null, q: '', status: 'all', pg: 0}); $('f-q').value = ''; $('f-status').value = 'all'; syncSlicers(); renderData(); });
  $('f-q').addEventListener('input', e => { F.q = e.target.value.trim().toLowerCase(); F.pg = 0; renderTx(); });
  $('f-status').addEventListener('change', e => { F.status = e.target.value; F.pg = 0; renderTx(); });
  $('tx-prev').addEventListener('click', () => { F.pg = Math.max(0, F.pg - 1); renderTx(); });
  $('tx-next').addEventListener('click', () => { F.pg++; renderTx(); });

  function renderData() { if (!T) return; renderCash(); renderCp(); renderTx(); }

  function renderCash() {
    const rows = T.bank.filter(r => inSel(r)), inn = rows.filter(r => r[4] > 0), out = rows.filter(r => r[4] < 0);
    const sum = a => a.reduce((s, r) => s + r[4], 0), R = sum(inn), P = sum(out);
    const [, b] = range(F.period), close = T.opening + T.bank.filter(r => r[0] < b).reduce((s, r) => s + r[4], 0);
    $('cf-k').innerHTML = kpis([[fk(R), 'SAR received'], [fk(-P), 'SAR paid out'], [(R + P < 0 ? '-' : '+') + fk(Math.abs(R + P)), 'SAR net cash flow', R + P < 0 ? 'neg' : 'pos'],
      [fk(close), `SAR bank balance, ${F.period === 'all' ? '31 Dec' : 'period end'}${F.party != null || F.cat != null ? ' (all parties)' : ''}`]]);
    const group = (list, sign) => { const g = {}; list.forEach(r => { g[r[3]] = (g[r[3]] || 0) + r[4]; }); return Object.entries(g).map(([k, v]) => ({id: +k, l: T.cats[k], v, on: F.cat === +k, c: sign > 0 ? 'var(--seaInk)' : 'var(--mag)'})).sort((a, b) => Math.abs(b.v) - Math.abs(a.v)); };
    $('cf-out').innerHTML = bars(group(out, -1), 'cat', -P); $('cf-in').innerHTML = bars(group(inn, 1), 'cat', R);
    bindBars($('cf-out')); bindBars($('cf-in'));
    drawCash();
  }
  function drawCash() {
    const s = $('cf-c'); if (!T || page !== 'cash') return; const W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const rows = T.bank.filter(r => inSel(r, false)), rec = Array(12).fill(0), pay = Array(12).fill(0), bal = [];
    rows.forEach(r => { const m = monthOf(r[0]); if (r[4] > 0) rec[m] += r[4]; else pay[m] -= r[4]; });
    let run = T.opening; for (let m = 0; m < 12; m++) { run += T.bank.filter(r => r[0] >= MSTART[m] && r[0] < MSTART[m + 1]).reduce((s, r) => s + r[4], 0); bal.push(run); }
    const narrow = W < 520, pl = narrow ? 44 : 50, pr = narrow ? 44 : 52, pt = 12, pb = 26, iw = W - pl - pr, ih = H - pt - pb, gw = iw / 12, bw = Math.min(18, gw * .32);
    const mx = Math.max(...rec, ...pay, 1) * 1.1, bmx = Math.max(...bal) * 1.1, y = v => pt + ih - v / mx * ih, yb = v => pt + ih - v / bmx * ih;
    const step = [50e3, 100e3, 250e3, 500e3, 1e6, 2e6].find(s => mx / s <= 5) || 5e6;
    let o = '';
    for (let v = 0; v <= mx; v += step) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${fk(v)}</text>`;
    const bstep = [250e3, 500e3, 1e6].find(s => bmx / s <= 6) || 1e6;
    for (let v = 0; v <= bmx; v += bstep) o += `<text x="${W - pr + 6}" y="${yb(v) + 4}" font-size="12" fill="var(--soft)">${fk(v)}</text>`;
    const sp = F.period[0] === 'm' ? +F.period.slice(1) : F.period[0] === 'q' ? [+F.period[1] * 3, +F.period[1] * 3 + 1, +F.period[1] * 3 + 2] : null;
    for (let m = 0; m < 12; m++) {
      const cx = pl + gw * m + gw / 2, on = sp != null && [].concat(sp).includes(m);
      if (on) o += `<rect x="${pl + gw * m + 1}" y="${pt}" width="${gw - 2}" height="${ih}" fill="var(--rule2)" rx="4"/>`;
      o += `<rect x="${cx - bw - 1}" y="${y(rec[m])}" width="${bw}" height="${y(0) - y(rec[m])}" fill="var(--seaInk)" rx="2"/><rect x="${cx + 1}" y="${y(pay[m])}" width="${bw}" height="${y(0) - y(pay[m])}" fill="var(--mag)" rx="2"/>
        <text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="12" font-weight="${on ? 800 : 400}" fill="var(--${on ? 'ink' : 'soft'})">${narrow ? MN[m][0] : MN[m]}</text>`;
    }
    o += `<polyline fill="none" stroke="var(--ink)" stroke-width="2.5" points="${bal.map((v, m) => `${pl + gw * m + gw / 2},${yb(v)}`).join(' ')}"/>` + bal.map((v, m) => `<circle cx="${pl + gw * m + gw / 2}" cy="${yb(v)}" r="3.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>`).join('');
    for (let m = 0; m < 12; m++) o += `<rect x="${pl + gw * m}" y="${pt}" width="${gw}" height="${ih + pb}" fill="transparent" data-m="${m}" style="cursor:pointer"><title>${MN[m]}: received ${f0(rec[m])}, paid ${f0(pay[m])}, month-end balance ${f0(bal[m])} SAR</title></rect>`;
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
    s.querySelectorAll('[data-m]').forEach(r => r.addEventListener('click', () => { const v = 'm' + r.dataset.m; F.period = F.period === v ? 'all' : v; syncSlicers(); renderData(); }));
  }

  function renderCp() {
    const rows = T.bank.filter(r => inSel(r)), cust = {}, sup = {};
    rows.forEach(r => { const p = T.parties[r[2]]; if (p === 'Bank' || r[2] == null) return;
      if (r[4] > 0) (cust[r[2]] = cust[r[2]] || {v: 0, n: 0}, cust[r[2]].v += r[4], cust[r[2]].n++);
      else if (r[3] === T.cats.indexOf('Supplier transfers') || r[3] === T.cats.indexOf('Supplier cheques')) (sup[r[2]] = sup[r[2]] || {v: 0, n: 0}, sup[r[2]].v += r[4], sup[r[2]].n++); });
    const top = (g, c) => Object.entries(g).map(([k, x]) => ({id: +k, l: T.parties[k], v: x.v, n: x.n + ' payments', c})).sort((a, b) => Math.abs(b.v) - Math.abs(a.v)).slice(0, 10);
    const tc = Object.values(cust).reduce((s, x) => s + x.v, 0), ts = -Object.values(sup).reduce((s, x) => s + x.v, 0);
    const lc = top(cust, 'var(--seaInk)'), ls = top(sup, 'var(--mag)');
    // cheque clearance (cash book, issued in period)
    const ci = T.cats.indexOf('Supplier cheques'), [a, b] = range(F.period), ch = {};
    T.book.forEach(r => { if (r[3] !== ci || r[0] < a || r[0] >= b || (F.party != null && r[2] !== F.party)) return;
      const x = ch[r[2]] = ch[r[2]] || {n: 0, v: 0, d: [], open: 0}; x.n++; x.v -= r[4]; if (r[5] == null || r[5] > 364) x.open++; else x.d.push(r[5] - r[0]); });
    const all = Object.values(ch).flatMap(x => x.d), avg = all.length ? all.reduce((s, v) => s + v, 0) / all.length : 0;
    $('cp-k').innerHTML = kpis([[Object.keys(cust).length, 'customers paid us'], [lc.length ? Math.round(lc[0].v / tc * 100) + '%' : '–', `of receipts from the top customer${lc.length ? ' (' + esc(lc[0].l) + ')' : ''}`],
      [Object.keys(sup).length, 'suppliers paid'], [avg ? avg.toFixed(1) : '–', 'days, average cheque clearance']]);
    $('cp-c').innerHTML = bars(lc, 'party', tc); $('cp-s').innerHTML = bars(ls, 'party', ts); bindBars($('cp-c')); bindBars($('cp-s'));
    const tr = Object.entries(ch).map(([k, x]) => ({k, ...x, avg: x.d.length ? x.d.reduce((s, v) => s + v, 0) / x.d.length : null, mx: x.d.length ? Math.max(...x.d) : null})).sort((p, q) => (q.avg ?? 0) - (p.avg ?? 0));
    $('cp-t').innerHTML = tr.length ? tr.map(x => `<tr><td><button class="lnk" data-id="${x.k}" type="button">${esc(T.parties[x.k])}</button></td><td class="a num">${x.n}</td><td class="a num">${f0(x.v)}</td><td class="a num">${x.avg == null ? '–' : x.avg.toFixed(1)}</td><td class="a num">${x.mx ?? '–'}</td><td class="a num">${x.open}</td></tr>`).join('')
      : '<tr><td colspan="6" class="muted">No supplier cheques in this selection.</td></tr>';
    $('cp-t').querySelectorAll('.lnk').forEach(b => b.addEventListener('click', () => { F.party = +b.dataset.id; F.cat = ci; F.pg = 0; syncSlicers(); setPage('tx'); renderData(); }));
  }

  function renderTx() {
    if (!T) return;
    const [a, b] = range(F.period), q = F.q;
    const rows = T.book.filter(r => inSel(r) && (!q || r[1].toLowerCase().includes(q) || T.parties[r[2]].toLowerCase().includes(q)) &&
      (F.status === 'all' || (F.status === 'adj' ? 'BC'.includes(r[6]) : 'RP'.includes(r[6]) && (F.status === 'cleared' ? r[5] != null && r[5] < b : (r[5] == null || r[5] >= b)))))
      .sort((x, y) => y[0] - x[0] || (x[1] < y[1] ? 1 : -1));
    const inn = rows.reduce((s, r) => s + Math.max(r[4], 0), 0), out = rows.reduce((s, r) => s + Math.min(r[4], 0), 0);
    const cl = rows.filter(r => 'RP'.includes(r[6]) && r[5] != null && r[5] < 400).map(r => r[5] - r[0]);
    $('tx-k').innerHTML = kpis([[f0(rows.length), 'cash book lines'], [fk(inn), 'SAR in'], [fk(-out), 'SAR out'], [cl.length ? (cl.reduce((s, v) => s + v, 0) / cl.length).toFixed(1) : '–', 'days, average to clear in bank']]);
    const per = 25, pages = Math.max(1, Math.ceil(rows.length / per)); F.pg = Math.min(F.pg, pages - 1);
    $('tx-t').innerHTML = rows.slice(F.pg * per, F.pg * per + per).map(r => `<tr><td class="num">${dstr(r[0])}</td><td>${esc(r[1])}</td><td>${esc(T.parties[r[2]])}</td><td>${esc(T.cats[r[3]])}</td>
      <td class="a num">${f2(r[4])}</td><td class="num">${'RP'.includes(r[6]) ? (r[5] == null ? '<span class="pill p-oc">Not cleared</span>' : dstr(r[5])) : '<span class="muted">' + (r[6] === 'B' ? 'Bank adjustment' : 'Correction') + '</span>'}</td>
      <td class="a num">${'RP'.includes(r[6]) && r[5] != null ? r[5] - r[0] : ''}</td></tr>`).join('') || '<tr><td colspan="7" class="muted">No lines match these filters.</td></tr>';
    $('tx-pi').textContent = `Page ${F.pg + 1} of ${pages}`;
    $('tx-prev').disabled = F.pg === 0; $('tx-next').disabled = F.pg >= pages - 1;
  }

  function draw() { if (page === 'rec') drawRecChart(); if (page === 'cash') drawCash(); }
  [$('br-c'), $('cf-c')].forEach(s => { const ro = new ResizeObserver(draw); ro.observe(s); ros.push(ro); });
  renderRec(); setPage('rec');
};
}
