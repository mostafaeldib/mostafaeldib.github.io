{
window.DASH = window.DASH || {};
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const neg = v => Math.round(v) ? '(' + Math.round(v).toLocaleString('en-US') + ')' : '–';
const f0 = v => (v < 0 ? '(' : '') + Math.round(Math.abs(v)).toLocaleString('en-US') + (v < 0 ? ')' : '');
const f2 = v => (v < 0 ? '(' : '') + Math.abs(v).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + (v < 0 ? ')' : '');
const fk = v => { const a = Math.abs(v); return (v < 0 ? '-' : '') + (a >= 1e6 ? (a / 1e6).toFixed(2) + 'M' : a >= 1e3 ? Math.round(a / 1e3) + 'k' : Math.round(a)); };
const MN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const D0 = Date.UTC(2025, 0, 1), DAY = 864e5;
const dstr = n => { if (n == null) return ''; const t = new Date(D0 + n * DAY); return `${t.getUTCDate()} ${MN[t.getUTCMonth()]}${t.getUTCFullYear() !== 2025 ? ' ' + t.getUTCFullYear() : ''}`; };
const MEND = Array.from({length: 12}, (_, m) => Math.round((Date.UTC(2025, m + 1, 1) - D0) / DAY) - 1);
const BK = ['Current', '1–30', '31–60', '61–90', '90+'];
const bucket = od => od <= 0 ? 0 : od <= 30 ? 1 : od <= 60 ? 2 : od <= 90 ? 3 : 4;
const PAGES = [['ar', 'Receivables'], ['ap', 'Payables'], ['beh', 'Payment behaviour'], ['fc', '13-week cash forecast']];

window.DASH.arap = function (el) {
  if (!el) return;
  el.innerHTML = '<p class="muted">Loading invoices…</p>';
  fetch('data/arap.json').then(r => r.json()).then(J => build(el, J))
    .catch(() => el.innerHTML = '<p class="muted">The invoice file could not be loaded. Open the site from its web address to see this report.</p>');
};

function build(el, J) {
  let page = 'ar', sel = 11, party = {ar: null, ap: null};
  const WI = {delay: 0, growth: 0, buffer: J.forecast.threshold};
  const names = {ar: J.customers, ap: J.suppliers};
  el.innerHTML = `
    <div class="rhead"><h3>Receivables, payables & cash forecast</h3>
      <p class="small muted" style="margin:4px 0 0">${J.ar.length} sales and ${J.ap.length} purchase invoices · each paid one settled by a real line in the Project 1 cash book · same logic as the Excel workbook</p></div>
    <div class="tabs" role="tablist" aria-label="Report pages">${PAGES.map(([k, l]) => `<button role="tab" class="tab" id="atab-${k}" data-p="${k}">${l}</button>`).join('')}</div>
    <div class="months" id="a-months" role="group" aria-label="Aging date">${MN.map((m, i) => `<button class="mbtn" data-i="${i}">${m}<span class="ok tiny" style="color:var(--soft)">2025</span></button>`).join('')}</div>
    ${['ar', 'ap'].map(k => `<section id="apg-${k}" role="tabpanel" class="hide">
      <div class="kpis" id="${k}-k"></div>
      <div class="dgrid"><div><div class="small" style="font-weight:700;margin-bottom:8px">Open balance by age, SAR</div><div id="${k}-b"></div></div>
        <div><div class="small" style="font-weight:700;margin-bottom:8px">${k === 'ar' ? 'Overdue by customer' : 'Due soonest by supplier'}</div><div id="${k}-top"></div></div></div>
      <div class="small" style="font-weight:700;margin:20px 0 8px">${k === 'ar' ? 'Customer' : 'Supplier'} aging · click a row for its open invoices</div>
      <div class="scroll"><table class="otable stack"><thead><tr><th>${k === 'ar' ? 'Customer' : 'Supplier'}</th><th class="a">Terms</th><th class="a">Open</th>${BK.map(b => `<th class="a">${b}</th>`).join('')}<th class="a">Avg days late, 2025</th></tr></thead><tbody id="${k}-t"></tbody></table></div>
      <div id="${k}-inv"></div></section>`).join('')}
    <section id="apg-beh" role="tabpanel" class="hide">
      <div class="kpis" id="beh-k"></div>
      <div class="small" style="font-weight:700">DSO and DPO at each month end (days)</div>
      <div class="legend"><span><i style="background:var(--seaInk)"></i>DSO: days of sales unpaid</span><span><i style="background:var(--mag)"></i>DPO: days of purchases unpaid</span></div>
      <div class="fig" style="min-height:260px"><svg id="beh-c" role="img" aria-label="DSO and DPO by month end in 2025"></svg></div>
      <div class="dgrid" style="margin-top:18px">
        <div><div class="small" style="font-weight:700;margin-bottom:8px">Customers: average days paid after due date (2025)</div><div id="beh-c1"></div></div>
        <div><div class="small" style="font-weight:700;margin-bottom:8px">Suppliers: average days we paid after due date (2025)</div><div id="beh-c2"></div></div>
      </div></section>
    <section id="apg-fc" role="tabpanel" class="hide">
      <div class="slicers" style="align-items:center">
        <label>Customers pay later by <span><input type="range" id="wi-d" min="0" max="30" step="5" value="0"> <b id="wi-dv">0</b> days</span></label>
        <label>New sales vs 2025 <span><input type="range" id="wi-g" min="-20" max="20" step="5" value="0"> <b id="wi-gv">0%</b></span></label>
        <label>Minimum cash buffer <select id="wi-b">${[1e6, 1.5e6, 2e6, 2.5e6].map(v => `<option value="${v}"${v === WI.buffer ? ' selected' : ''}>SAR ${fk(v)}</option>`).join('')}</select></label>
        <button class="chip" id="wi-r" type="button">Reset to base case</button>
      </div>
      <div class="kpis" id="fc-k"></div>
      <div class="small" style="font-weight:700">Cash in, cash out and closing cash by week, SAR</div>
      <div class="legend"><span><i style="background:var(--seaInk)"></i>Cash in</span><span><i style="background:var(--mag)"></i>Cash out</span><span><i style="background:var(--ink);height:3px;vertical-align:3px"></i>Closing cash</span><span><i style="background:transparent;border-top:2px dashed var(--mag);height:0;vertical-align:3px"></i>Minimum buffer</span></div>
      <div class="fig" style="min-height:320px"><svg id="fc-c" role="img" aria-label="13-week cash forecast"></svg></div>
      <div class="scroll" style="margin-top:14px"><table class="otable stack"><thead><tr><th>Week</th><th>Starts</th><th class="a">Open receivables</th><th class="a">New sales</th><th class="a">Open payables</th><th class="a">New purchases</th><th class="a">Payroll & fixed</th><th class="a">Closing cash</th><th>Status</th></tr></thead><tbody id="fc-t"></tbody></table></div>
      <p class="tiny muted" style="margin-top:8px">Base case equals the Excel workbook. Returned-cheque invoices are left out of collections.</p></section>`;
  const $ = id => el.querySelector('#' + id);

  function setPage(p) {
    page = p;
    PAGES.forEach(([k]) => { $('apg-' + k).classList.toggle('hide', k !== p); $('atab-' + k).setAttribute('aria-selected', k === p); $('atab-' + k).tabIndex = k === p ? 0 : -1; });
    $('a-months').classList.toggle('hide', !(p === 'ar' || p === 'ap'));
    render();
  }
  el.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setPage(b.dataset.p)));
  el.querySelector('.tabs').addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = PAGES.findIndex(([k]) => k === page), n = (i + (e.key === 'ArrowRight' ? 1 : 3)) % 4; setPage(PAGES[n][0]); $('atab-' + PAGES[n][0]).focus(); });
  el.querySelectorAll('#a-months .mbtn').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.i; render(); }));

  const openAt = (rows, asof) => rows.filter(r => r[2] <= asof && (r[5] == null || r[5] > asof));
  const kpis = l => l.map(([v, t, c]) => `<div class="kpi ${c || ''}"><b class="num">${v}</b><span>${t}</span></div>`).join('');
  const bars = (list, color, total) => { if (!list.length) return '<p class="muted small">Nothing to show.</p>'; const mx = Math.max(...list.map(x => Math.abs(x.v)), 1);
    return list.map(x => `<div class="brow" style="cursor:default"><span class="bl" title="${esc(x.l)}">${esc(x.l)}</span><span class="bt"><span class="bf" style="width:${(Math.abs(x.v) / mx * 100).toFixed(1)}%;background:${x.c || color}"></span></span><span class="bv num">${x.txt ?? f0(x.v)}${total ? ` <span class="muted tiny">${(x.v / total * 100).toFixed(0)}%</span>` : ''}</span></div>`).join(''); };
  function dso(k, asof) {
    const rows = J[k], open = openAt(rows, asof).reduce((s, r) => s + r[4], 0);
    const s90 = rows.filter(r => r[2] > asof - 90 && r[2] <= asof).reduce((s, r) => s + r[4], 0);
    return s90 ? open / s90 * 90 : 0;
  }

  function renderAging(k) {
    const asof = MEND[sel], rows = openAt(J[k], asof), b = [0, 0, 0, 0, 0], per = {};
    rows.forEach(r => { const i = bucket(asof - (r[2] + r[3])); b[i] += r[4]; (per[r[1]] = per[r[1]] || [0, 0, 0, 0, 0])[i] += r[4]; });
    const tot = b.reduce((s, v) => s + v, 0), od = tot - b[0];
    $(k + '-k').innerHTML = kpis([[fk(tot), `SAR ${k === 'ar' ? 'receivable' : 'payable'} at ${MN[sel]} month end`], [(tot ? od / tot * 100 : 0).toFixed(1) + '%', 'overdue', od / tot > .15 ? 'neg' : ''],
      [dso(k, asof).toFixed(1), k === 'ar' ? 'days DSO' : 'days DPO'], [fk(b[4]), 'SAR over 90 days', b[4] ? 'neg' : '']]);
    $(k + '-b').innerHTML = bars(BK.map((l, i) => ({l: l === 'Current' ? 'Not yet due' : l + ' days overdue', v: b[i], c: i === 0 ? 'var(--seaInk)' : 'color-mix(in srgb,var(--mag) ' + (40 + i * 15) + '%,transparent)'})), null, tot);
    const nm = names[k], late = J['late_' + k], terms = J['terms_' + k];
    if (k === 'ar') $(k + '-top').innerHTML = bars(Object.entries(per).map(([p, v]) => ({l: nm[p], v: v[1] + v[2] + v[3] + v[4]})).filter(x => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 8), 'var(--mag)');
    else { const soon = {}; rows.forEach(r => { const d = r[2] + r[3] - asof; if (d >= 0 && d <= 30) soon[r[1]] = (soon[r[1]] || 0) + r[4]; });
      $(k + '-top').innerHTML = bars(Object.entries(soon).map(([p, v]) => ({l: nm[p], v})).sort((a, b) => b.v - a.v).slice(0, 8), 'var(--seaInk)') + '<p class="tiny muted">Falling due in the next 30 days.</p>'; }
    const list = Object.keys(per).map(Number).sort((a, b) => per[b].reduce((s, v) => s + v, 0) - per[a].reduce((s, v) => s + v, 0));
    $(k + '-t').innerHTML = list.map(p => { const v = per[p], t = v.reduce((s, x) => s + x, 0);
      return `<tr class="${party[k] === p ? 'sel' : ''}"><td><button class="lnk" data-p="${p}" type="button">${esc(nm[p])}</button></td><td class="a num">${terms[nm[p]]}</td><td class="a num"><b>${f0(t)}</b></td>${v.map((x, i) => `<td class="a num${i >= 3 && x ? ' hot' : ''}">${x ? f0(x) : '–'}</td>`).join('')}<td class="a num">${late[nm[p]] != null ? late[nm[p]].toFixed(1) : '–'}</td></tr>`; }).join('')
      + `<tr class="tot"><td><b>Total</b></td><td></td><td class="a num"><b>${f0(tot)}</b></td>${b.map(x => `<td class="a num"><b>${x ? f0(x) : '–'}</b></td>`).join('')}<td></td></tr>`;
    $(k + '-t').querySelectorAll('.lnk').forEach(x => x.addEventListener('click', () => { party[k] = party[k] === +x.dataset.p ? null : +x.dataset.p; renderAging(k); $(k + '-inv').scrollIntoView({block: 'nearest'}); }));
    if (party[k] == null) { $(k + '-inv').innerHTML = ''; return; }
    const inv = rows.filter(r => r[1] === party[k]).sort((a, b) => a[2] - b[2]);
    $(k + '-inv').innerHTML = `<div class="small" style="font-weight:700;margin:18px 0 8px">Open invoices · ${esc(nm[party[k]])} · ${MN[sel]} month end</div>
      <div class="scroll"><table class="otable stack"><thead><tr><th>Invoice</th><th>Date</th><th>Due</th><th class="a">Days overdue</th><th class="a">Amount (SAR)</th><th>Note</th></tr></thead><tbody>
      ${inv.map(r => { const od = asof - r[2] - r[3]; return `<tr><td>${esc(r[0])}</td><td class="num">${dstr(r[2])}</td><td class="num">${dstr(r[2] + r[3])}</td><td class="a num">${od > 0 ? od : '–'}</td><td class="a num">${f2(r[4])}</td><td class="small">${r[6] ? '<span class="pill p-er">Cheque returned</span>' : r[5] != null ? 'Paid ' + dstr(r[5]) : 'Open at year end'}</td></tr>`; }).join('')}</tbody></table></div>`;
  }

  function renderBeh() {
    const ds = MEND.map(d => dso('ar', d)), dp = MEND.map(d => dso('ap', d));
    const ontime = k => { const p = J[k].filter(r => r[5] != null && r[5] <= 364 && r[5] >= 0); return p.filter(r => r[5] <= r[2] + r[3]).length / p.length * 100; };
    $('beh-k').innerHTML = kpis([[ds[11].toFixed(1), 'days DSO at 31 Dec'], [dp[11].toFixed(1), 'days DPO at 31 Dec'], [ontime('ar').toFixed(0) + '%', 'customer invoices paid by due date'], [ontime('ap').toFixed(0) + '%', 'supplier invoices we paid by due date']]);
    const lb = (o, c) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([p, v]) => ({l: p, v, txt: (v > 0 ? '+' : '') + v.toFixed(1) + ' d', c: v > 15 ? 'var(--mag)' : v > 0 ? 'color-mix(in srgb,var(--mag) 45%,transparent)' : 'var(--seaInk)'}));
    $('beh-c1').innerHTML = bars(lb(J.late_ar, 'color-mix(in srgb,var(--mag) 55%,var(--seaInk))')); $('beh-c2').innerHTML = bars(lb(J.late_ap, 'color-mix(in srgb,var(--mag) 55%,var(--seaInk))'));
    const s = $('beh-c'), W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const pl = 36, pr = 10, pt = 12, pb = 26, iw = W - pl - pr, ih = H - pt - pb, mx = Math.ceil(Math.max(...ds, ...dp) / 10) * 10 + 10, x = i => pl + iw * (i + .5) / 12, y = v => pt + ih - v / mx * ih;
    let o = ''; for (let v = 0; v <= mx; v += 10) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${v}</text>`;
    [[ds, 'var(--seaInk)'], [dp, 'var(--mag)']].forEach(([a, c]) => { o += `<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${a.map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/>` + a.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="var(--paper)" stroke="${c}" stroke-width="2"><title>${MN[i]}: ${v.toFixed(1)} days</title></circle>`).join(''); });
    MN.forEach((m, i) => o += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="var(--soft)">${W < 520 ? m[0] : m}</text>`);
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
  }

  // ---- forecast (mirrors the Excel model) ----
  function forecast() {
    const A = J.forecast.assumptions, start = 364, late = {ar: J.late_ar, ap: J.late_ap};
    const exp = (k, extra) => openAt(J[k], start).filter(r => !r[6]).map(r => [Math.max(start + 1, r[2] + r[3] + (late[k][names[k][r[1]]] || 0) + extra), r[4]]);
    const ea = exp('ar', WI.delay), ep = exp('ap', 0), sched = J.forecast.sched.map(([d, n, v]) => [Math.round((Date.parse(d) - D0) / DAY), v]);
    let bal = J.forecast.open; const out = [];
    for (let w = 0; w < 13; w++) {
      const a = start + 1 + 7 * w, b = a + 6, ramp = d => Math.min(1, Math.max(0, ((b - start) - d) / 7));
      const sum = (l) => l.filter(([d]) => d >= a && d < b + 1).reduce((s, [, v]) => s + v, 0);
      const ca = sum(ea), cn = A.weekly_sales * (1 + WI.growth / 100) * ramp(A.days_collect + WI.delay), pa = sum(ep), pn = A.weekly_purch * ramp(A.days_pay), sc = sum(sched);
      const close = bal + ca + cn - pa - pn - sc; out.push({w: w + 1, a, ca, cn, pa, pn, sc, inn: ca + cn, out: pa + pn + sc, open: bal, close}); bal = close;
    }
    return out;
  }
  function renderFc() {
    const F = forecast(), low = F.reduce((m, x) => x.close < m.close ? x : m), below = F.filter(x => x.close < WI.buffer).length;
    $('fc-k').innerHTML = kpis([[fk(J.forecast.open), 'SAR reconciled cash, 31 Dec'], [fk(low.close), `SAR lowest point, week ${low.w} (${dstr(low.a)})`, low.close < WI.buffer ? 'neg' : ''],
      [below, `week${below === 1 ? '' : 's'} below the SAR ${fk(WI.buffer)} buffer`, below ? 'neg' : 'pos'], [fk(F[12].close), 'SAR closing cash, week 13']]);
    $('fc-t').innerHTML = F.map(x => `<tr><td>W${x.w}</td><td class="num">${dstr(x.a)}</td><td class="a num">${f0(x.ca)}</td><td class="a num">${Math.round(x.cn) ? f0(x.cn) : '–'}</td><td class="a num">${neg(x.pa)}</td><td class="a num">${neg(x.pn)}</td><td class="a num">${neg(x.sc)}</td><td class="a num"><b>${f0(x.close)}</b></td><td>${x.close < WI.buffer ? '<span class="pill p-er">Below buffer</span>' : '<span class="small muted">OK</span>'}</td></tr>`).join('');
    const s = $('fc-c'), W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const narrow = W < 520, pl = narrow ? 44 : 52, pr = narrow ? 44 : 56, pt = 12, pb = 26, iw = W - pl - pr, ih = H - pt - pb, gw = iw / 13, bw = Math.min(16, gw * .32);
    const mx = Math.max(...F.map(x => Math.max(x.inn, x.out))) * 1.1, bmx = Math.max(...F.map(x => x.close), WI.buffer) * 1.15;
    const y = v => pt + ih - v / mx * ih, yb = v => pt + ih - v / bmx * ih;
    let o = ''; const st = [250e3, 500e3, 1e6].find(v => mx / v <= 5) || 1e6;
    for (let v = 0; v <= mx; v += st) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${fk(v)}</text>`;
    const st2 = [500e3, 1e6].find(v => bmx / v <= 6) || 1e6;
    for (let v = 0; v <= bmx; v += st2) o += `<text x="${W - pr + 6}" y="${yb(v) + 4}" font-size="12" fill="var(--soft)">${fk(v)}</text>`;
    F.forEach((x, i) => { const cx = pl + gw * i + gw / 2;
      o += `<rect x="${cx - bw - 1}" y="${y(x.inn)}" width="${bw}" height="${y(0) - y(x.inn)}" fill="var(--seaInk)" rx="2"/><rect x="${cx + 1}" y="${y(x.out)}" width="${bw}" height="${y(0) - y(x.out)}" fill="var(--mag)" rx="2"/>
      <text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="12" fill="var(--soft)">${narrow ? x.w : 'W' + x.w}</text>`; });
    o += `<line x1="${pl}" x2="${W - pr}" y1="${yb(WI.buffer)}" y2="${yb(WI.buffer)}" stroke="var(--mag)" stroke-width="1.5" stroke-dasharray="6 4"/>`;
    o += `<polyline fill="none" stroke="var(--ink)" stroke-width="2.5" points="${F.map((x, i) => `${pl + gw * i + gw / 2},${yb(x.close)}`).join(' ')}"/>`;
    o += F.map((x, i) => `<circle cx="${pl + gw * i + gw / 2}" cy="${yb(x.close)}" r="4" fill="${x.close < WI.buffer ? 'var(--mag)' : 'var(--paper)'}" stroke="var(--ink)" stroke-width="2"><title>W${x.w}: in ${f0(x.inn)}, out ${f0(x.out)}, closing ${f0(x.close)} SAR</title></circle>`).join('');
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
  }
  $('wi-d').addEventListener('input', e => { WI.delay = +e.target.value; $('wi-dv').textContent = WI.delay; renderFc(); });
  $('wi-g').addEventListener('input', e => { WI.growth = +e.target.value; $('wi-gv').textContent = (WI.growth > 0 ? '+' : '') + WI.growth + '%'; renderFc(); });
  $('wi-b').addEventListener('change', e => { WI.buffer = +e.target.value; renderFc(); });
  $('wi-r').addEventListener('click', () => { WI.delay = 0; WI.growth = 0; WI.buffer = J.forecast.threshold; $('wi-d').value = 0; $('wi-g').value = 0; $('wi-dv').textContent = '0'; $('wi-gv').textContent = '0%'; $('wi-b').value = String(WI.buffer); renderFc(); });

  function render() {
    el.querySelectorAll('#a-months .mbtn').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === sel));
    if (page === 'ar' || page === 'ap') renderAging(page); else if (page === 'beh') renderBeh(); else renderFc();
  }
  const ro = new ResizeObserver(() => { if (page === 'beh') renderBeh(); if (page === 'fc') renderFc(); });
  ro.observe($('beh-c')); ro.observe($('fc-c'));
  setPage('ar');
}
}
