{
window.DASH = window.DASH || {};
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f0 = v => (v < 0 ? '(' : '') + Math.round(Math.abs(v)).toLocaleString('en-US') + (v < 0 ? ')' : '');
const fk = v => { const a = Math.abs(v); return (v < 0 ? '-' : '') + (a >= 1e6 ? (a / 1e6).toFixed(2) + 'M' : a >= 1e3 ? Math.round(a / 1e3) + 'k' : Math.round(a)); };
const pc = v => (v * 100).toFixed(1) + '%';
const MN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const PAGES = [['ov', 'Overview'], ['pl', 'P&L'], ['dept', 'Departments'], ['line', 'Product lines']];

window.DASH.bva = function (el) {
  const D = window.DATA_BVA; if (!el || !D) return;
  let page = 'ov', sel = 11, ytd = true, acct = null, dsel = null;
  const NR = D.nrev, NC = D.ncogs, isRev = a => a < NR, isCogs = a => a >= NR && a < NR + NC, isOpex = a => a >= NR + NC;
  el.innerHTML = `
    <div class="rhead"><h3>Budget vs actual · FY2025</h3><p class="small muted" style="margin:4px 0 0">P&L by month, department and account · same figures as the Excel workbook</p></div>
    <div class="tabs" role="tablist" aria-label="Report pages">${PAGES.map(([k, l]) => `<button role="tab" class="tab" id="btab-${k}" data-p="${k}">${l}</button>`).join('')}</div>
    <div class="slicers" style="align-items:center;padding:8px 12px">
      <div class="seg" role="group" aria-label="View"><button class="chip" id="b-m" type="button">Month</button><button class="chip" id="b-y" type="button">Year to date</button></div>
      <div class="months" id="b-months" role="group" aria-label="Month" style="flex:1 1 400px">${MN.map((m, i) => `<button class="mbtn" data-i="${i}" style="min-height:40px">${m}</button>`).join('')}</div>
    </div>
    <section id="bpg-ov" role="tabpanel"><div class="kpis" id="ov-k"></div>
      <div class="dgrid"><div><div class="small" style="font-weight:700">Revenue by month, SAR</div>
        <div class="legend"><span><i style="background:var(--seaInk)"></i>Actual</span><span><i style="background:transparent;border-top:2px dashed var(--soft);height:0;vertical-align:3px"></i>Budget</span></div>
        <div class="fig" style="min-height:280px"><svg id="ov-c" role="img" aria-label="Monthly revenue, actual against budget"></svg></div></div>
      <div><div class="small" style="font-weight:700">Net profit: budget to actual, SAR</div><div class="legend"><span>Bars show what moved profit in the selected period</span></div>
        <div class="fig" style="min-height:280px"><svg id="ov-w" role="img" aria-label="Net profit bridge from budget to actual"></svg></div></div></div>
      <div class="small" style="font-weight:700;margin:18px 0 8px">Largest variances in the period</div><div id="ov-top"></div></section>
    <section id="bpg-pl" role="tabpanel" class="hide"><div class="scroll"><table class="otable stack pl"><thead><tr><th>Line</th><th class="a">Actual</th><th class="a">Budget</th><th class="a">Fav / (adv)</th><th class="a">Var %</th><th>Flag</th></tr></thead><tbody id="pl-t"></tbody></table></div>
      <div id="pl-d"></div></section>
    <section id="bpg-dept" role="tabpanel" class="hide"><div class="kpis" id="dp-k"></div>
      <div class="small" style="font-weight:700;margin-bottom:8px">Operating costs: actual against budget · click a department</div><div id="dp-b"></div><div id="dp-a"></div></section>
    <section id="bpg-line" role="tabpanel" class="hide"><div class="kpis" id="ln-k"></div>
      <div class="small" style="font-weight:700">Gross margin by product line, each month</div>
      <div class="legend" id="ln-l"></div><div class="fig" style="min-height:280px"><svg id="ln-c" role="img" aria-label="Gross margin by product line by month"></svg></div>
      <div class="scroll" style="margin-top:14px"><table class="otable stack"><thead><tr><th>Product line</th><th class="a">Revenue</th><th class="a">vs budget</th><th class="a">Gross margin</th><th class="a">Budget margin</th><th class="a">Gross profit vs budget</th></tr></thead><tbody id="ln-t"></tbody></table></div></section>`;
  const $ = id => el.querySelector('#' + id);
  const LC = ['var(--mag)', 'var(--soft)', 'var(--seaInk)'];

  const range = () => [ytd ? 0 : sel, sel];
  const sum = (rows, f) => rows.reduce((s, r) => s + (f(r) ? r[3] : 0), 0);
  const inP = r => r[0] >= range()[0] && r[0] <= range()[1];
  function totals(m0, m1, dept) {
    const g = rows => { const f = r => r[0] >= m0 && r[0] <= m1 && (dept == null || r[1] === dept);
      const rev = sum(rows, r => f(r) && isRev(r[2])), cogs = sum(rows, r => f(r) && isCogs(r[2])), opex = sum(rows, r => f(r) && isOpex(r[2]));
      return {rev, cogs, opex, gp: rev - cogs, np: rev - cogs - opex, gm: rev ? (rev - cogs) / rev : 0}; };
    return {a: g(D.act), b: g(D.bud)};
  }
  const byAcct = (rows, a) => sum(rows, r => inP(r) && r[2] === a);
  const kpis = l => l.map(([v, t, c]) => `<div class="kpi ${c || ''}"><b class="num">${v}</b><span>${t}</span></div>`).join('');
  const per = () => ytd ? `Jan–${MN[sel]} 2025` : `${MN[sel]} 2025`;
  const varOf = a => { const x = byAcct(D.act, a), y = byAcct(D.bud, a); return {x, y, v: isRev(a) ? x - y : y - x}; };
  const flag = (v, b) => Math.abs(v) >= D.threshold && Math.abs(v) >= .05 * Math.abs(b) ? (v < 0 ? 'Investigate' : 'Ahead') : '';

  function setPage(p) { page = p; PAGES.forEach(([k]) => { $('bpg-' + k).classList.toggle('hide', k !== p); $('btab-' + k).setAttribute('aria-selected', k === p); $('btab-' + k).tabIndex = k === p ? 0 : -1; }); render(); }
  el.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setPage(b.dataset.p)));
  el.querySelector('.tabs').addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const i = PAGES.findIndex(([k]) => k === page), n = (i + (e.key === 'ArrowRight' ? 1 : 3)) % 4; setPage(PAGES[n][0]); $('btab-' + PAGES[n][0]).focus(); });
  el.querySelectorAll('#b-months .mbtn').forEach(b => b.addEventListener('click', () => { sel = +b.dataset.i; render(); }));
  $('b-m').addEventListener('click', () => { ytd = false; render(); }); $('b-y').addEventListener('click', () => { ytd = true; render(); });

  function renderOv() {
    const {a, b} = totals(...range());
    $('ov-k').innerHTML = kpis([[fk(a.rev), `SAR revenue, ${per()} · ${a.rev >= b.rev ? '+' : ''}${pc((a.rev - b.rev) / b.rev)} vs budget`, a.rev < b.rev ? 'neg' : 'pos'],
      [pc(a.gm), `gross margin · budget ${pc(b.gm)}`, a.gm < b.gm ? 'neg' : 'pos'], [fk(a.opex), `SAR operating costs · ${f0(b.opex - a.opex)} ${b.opex >= a.opex ? 'under' : 'over'} budget`, a.opex > b.opex ? 'neg' : 'pos'],
      [fk(a.np), `SAR net profit · budget ${fk(b.np)}`, a.np < b.np ? 'neg' : 'pos']]);
    const top = Array.from({length: D.accounts.length}, (_, i) => ({i, ...varOf(i)})).sort((p, q) => Math.abs(q.v) - Math.abs(p.v)).slice(0, 5);
    const mx = Math.max(...top.map(x => Math.abs(x.v)), 1);
    $('ov-top').innerHTML = top.map(x => `<button class="brow" type="button" data-a="${x.i}"><span class="bl">${esc(D.accounts[x.i])}</span><span class="bt"><span class="bf" style="width:${(Math.abs(x.v) / mx * 100).toFixed(1)}%;background:${x.v < 0 ? 'var(--mag)' : 'var(--seaInk)'}"></span></span><span class="bv num">${x.v < 0 ? '' : '+'}${f0(x.v)}</span></button>`).join('');
    $('ov-top').querySelectorAll('.brow').forEach(b => b.addEventListener('click', () => { acct = +b.dataset.a; setPage('pl'); }));
    // revenue chart
    const s = $('ov-c'), W = s.clientWidth, H = s.clientHeight;
    if (W) {
      const ra = MN.map((_, m) => totals(m, m).a.rev), rb = MN.map((_, m) => totals(m, m).b.rev);
      const pl = 44, pr = 6, pt = 10, pb = 26, iw = W - pl - pr, ih = H - pt - pb, gw = iw / 12, mx2 = Math.max(...ra, ...rb) * 1.12, y = v => pt + ih - v / mx2 * ih;
      let o = ''; for (let v = 0; v <= mx2; v += 1e6) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${fk(v)}</text>`;
      ra.forEach((v, m) => { const on = m >= range()[0] && m <= range()[1];
        o += `<rect x="${pl + gw * m + gw * .2}" y="${y(v)}" width="${gw * .6}" height="${y(0) - y(v)}" fill="var(--seaInk)" opacity="${on ? 1 : .35}" rx="2"><title>${MN[m]}: actual ${f0(v)}, budget ${f0(rb[m])}</title></rect>
        <text x="${pl + gw * m + gw / 2}" y="${H - 8}" text-anchor="middle" font-size="12" fill="var(--soft)">${W < 520 ? MN[m][0] : MN[m]}</text>`; });
      o += `<polyline fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="5 4" points="${rb.map((v, m) => `${pl + gw * m + gw / 2},${y(v)}`).join(' ')}"/>`;
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
    }
    // bridge
    const w = $('ov-w'), W2 = w.clientWidth, H2 = w.clientHeight;
    if (W2) {
      const dep = [1, 2, 3].map(d => { const t = totals(...range(), d); return t.b.opex - t.a.opex; });
      const steps = [['Budget profit', b.np, 't'], ['Revenue volume', (a.rev - b.rev) * b.gm], ['Margin rate', a.rev * (a.gm - b.gm)],
        ['Sales & Mktg costs', dep[0]], ['Warehouse costs', dep[1]], ['Admin & Fin costs', dep[2]], ['Actual profit', a.np, 't']];
      let run = 0; const bars = steps.map(([l, v, t]) => { const from = t ? 0 : run, to = t ? v : run + v; run = t ? v : run + v; return {l, v, from, to, t}; });
      const lo = Math.min(0, ...bars.map(x => Math.min(x.from, x.to))), hi = Math.max(...bars.map(x => Math.max(x.from, x.to))) * 1.15;
      const pl = 44, pt = 18, pb = 40, iw = W2 - pl - 6, ih = H2 - pt - pb, gw = iw / bars.length, y = v => pt + ih - (v - lo) / (hi - lo) * ih;
      let o = `<line x1="${pl}" x2="${W2 - 6}" y1="${y(0)}" y2="${y(0)}" stroke="var(--line)"/>`;
      const st = [50e3, 100e3, 250e3, 500e3].find(v => (hi - lo) / v <= 6) || 1e6;
      for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) o += `<text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${fk(v)}</text>`;
      bars.forEach((x, i) => { const top = y(Math.max(x.from, x.to)), h = Math.max(2, Math.abs(y(x.from) - y(x.to))), c = x.t ? 'var(--ink)' : x.v < 0 ? 'var(--mag)' : 'var(--seaInk)';
        o += `<rect x="${pl + gw * i + gw * .18}" y="${top}" width="${gw * .64}" height="${h}" fill="${c}" rx="2"><title>${x.l}: ${f0(x.v)} SAR</title></rect>
          <text x="${pl + gw * i + gw / 2}" y="${top - 5}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">${x.t ? fk(x.v) : (x.v < 0 ? '' : '+') + fk(x.v)}</text>
          <text x="${pl + gw * i + gw / 2}" y="${H2 - 22}" text-anchor="middle" font-size="11" fill="var(--soft)">${W2 < 560 ? x.l.split(' ')[0] : x.l.split(' ').slice(0, 2).join(' ')}</text>
          ${W2 >= 560 && x.l.split(' ').length > 2 ? `<text x="${pl + gw * i + gw / 2}" y="${H2 - 8}" text-anchor="middle" font-size="11" fill="var(--soft)">${x.l.split(' ').slice(2).join(' ')}</text>` : ''}`; });
      w.setAttribute('viewBox', `0 0 ${W2} ${H2}`); w.innerHTML = o;
    }
  }

  function renderPl() {
    const row = (label, x, y, rev, cls = '', id = null, pct = false) => {
      const v = pct ? x - y : rev ? x - y : y - x, fl = pct ? '' : flag(v, y);
      return `<tr class="${cls}${id != null && id === acct ? ' sel' : ''}"><td>${id != null ? `<button class="lnk" data-a="${id}" type="button">${esc(label)}</button>` : `<b>${esc(label)}</b>`}</td>
        <td class="a num">${pct ? pc(x) : f0(x)}</td><td class="a num">${pct ? pc(y) : f0(y)}</td><td class="a num${v < 0 ? ' hot' : ''}">${pct ? (v * 100).toFixed(1) + ' pts' : f0(v)}</td>
        <td class="a num">${pct || !y ? '' : pc(v / Math.abs(y))}</td><td>${fl ? `<span class="pill ${fl === 'Investigate' ? 'p-er' : 'p-dit'}">${fl}</span>` : ''}</td></tr>`; };
    const {a, b} = totals(...range()); let h = '';
    for (let i = 0; i < NR; i++) { const v = varOf(i); h += row(D.accounts[i], v.x, v.y, true, '', i); }
    h += row('Revenue', a.rev, b.rev, true, 'tot');
    for (let i = NR; i < NR + NC; i++) { const v = varOf(i); h += row(D.accounts[i], v.x, v.y, false, '', i); }
    h += row('Cost of sales', a.cogs, b.cogs, false, 'tot') + row('Gross profit', a.gp, b.gp, true, 'tot') + row('Gross margin', a.gm, b.gm, true, '', null, true);
    for (let i = NR + NC; i < D.accounts.length; i++) { const v = varOf(i); h += row(D.accounts[i], v.x, v.y, false, '', i); }
    h += row('Operating expenses', a.opex, b.opex, false, 'tot') + row('Net profit', a.np, b.np, true, 'tot') + row('Net margin', a.rev ? a.np / a.rev : 0, b.rev ? b.np / b.rev : 0, true, '', null, true);
    $('pl-t').innerHTML = h;
    $('pl-t').querySelectorAll('.lnk').forEach(x => x.addEventListener('click', () => { acct = acct === +x.dataset.a ? null : +x.dataset.a; renderPl(); }));
    if (acct == null) { $('pl-d').innerHTML = '<p class="tiny muted" style="margin-top:8px">Click any line to see it month by month.</p>'; return; }
    const xa = MN.map((_, m) => sum(D.act, r => r[0] === m && r[2] === acct)), xb = MN.map((_, m) => sum(D.bud, r => r[0] === m && r[2] === acct)), mx = Math.max(...xa, ...xb, 1);
    $('pl-d').innerHTML = `<div class="small" style="font-weight:700;margin:18px 0 8px">${esc(D.accounts[acct])} by month · actual (bar) against budget (mark)</div>
      <div class="mgrid">${MN.map((m, i) => `<div class="mcol${i >= range()[0] && i <= range()[1] ? ' on' : ''}" title="${m}: actual ${f0(xa[i])}, budget ${f0(xb[i])}"><span class="mbar" style="height:${xa[i] / mx * 100}%"></span><span class="mmark" style="bottom:${xb[i] / mx * 100}%"></span><em>${m}</em></div>`).join('')}</div>`;
  }

  function renderDept() {
    const ds = [1, 2, 3].map(d => ({d, ...totals(...range(), d)}));
    const tot = totals(...range());
    $('dp-k').innerHTML = kpis([[fk(tot.a.opex), `SAR operating costs, ${per()}`], ...ds.map(x => [(x.b.opex - x.a.opex >= 0 ? '+' : '') + fk(x.b.opex - x.a.opex), `SAR vs budget · ${D.depts[x.d]}`, x.a.opex > x.b.opex ? 'neg' : 'pos'])]);
    const mx = Math.max(...ds.map(x => Math.max(x.a.opex, x.b.opex)));
    $('dp-b').innerHTML = ds.map(x => `<button class="bullet${dsel === x.d ? ' on' : ''}" type="button" data-d="${x.d}"><span class="bl">${esc(D.depts[x.d])}</span>
      <span class="bt"><span class="bf" style="width:${(x.a.opex / mx * 100).toFixed(1)}%;background:${x.a.opex > x.b.opex ? 'var(--mag)' : 'var(--seaInk)'}"></span><span class="bm" style="left:${(x.b.opex / mx * 100).toFixed(1)}%"></span></span>
      <span class="bv num">${f0(x.a.opex)} <span class="muted tiny">of ${f0(x.b.opex)}</span></span></button>`).join('') + '<p class="tiny muted">Bar = actual, mark = budget.</p>';
    $('dp-b').querySelectorAll('.bullet').forEach(b => b.addEventListener('click', () => { dsel = dsel === +b.dataset.d ? null : +b.dataset.d; renderDept(); }));
    if (dsel == null) { $('dp-a').innerHTML = ''; return; }
    const ids = [...new Set(D.act.concat(D.bud).filter(r => r[1] === dsel).map(r => r[2]))];
    const li = ids.map(i => { const x = sum(D.act, r => inP(r) && r[1] === dsel && r[2] === i), y = sum(D.bud, r => inP(r) && r[1] === dsel && r[2] === i); return {i, x, y, v: y - x}; }).sort((p, q) => q.x - p.x);
    $('dp-a').innerHTML = `<div class="small" style="font-weight:700;margin:18px 0 8px">${esc(D.depts[dsel])} by account</div><div class="scroll"><table class="otable stack"><thead><tr><th>Account</th><th class="a">Actual</th><th class="a">Budget</th><th class="a">Fav / (adv)</th><th>Flag</th></tr></thead><tbody>
      ${li.map(x => { const fl = flag(x.v, x.y); return `<tr><td>${esc(D.accounts[x.i])}</td><td class="a num">${f0(x.x)}</td><td class="a num">${f0(x.y)}</td><td class="a num${x.v < 0 ? ' hot' : ''}">${f0(x.v)}</td><td>${fl ? `<span class="pill ${fl === 'Investigate' ? 'p-er' : 'p-dit'}">${fl}</span>` : ''}</td></tr>`; }).join('')}</tbody></table></div>`;
  }

  function renderLine() {
    const L = D.lines.map((l, k) => { const g = rows => { const rv = sum(rows, r => inP(r) && r[2] === k), cs = sum(rows, r => inP(r) && r[2] === NR + k); return {rv, gp: rv - cs, gm: rv ? (rv - cs) / rv : 0}; }; return {l, k, a: g(D.act), b: g(D.bud)}; });
    const worst = L.slice().sort((p, q) => (p.a.gm - p.b.gm) - (q.a.gm - q.b.gm))[0];
    $('ln-k').innerHTML = kpis(L.map(x => [pc(x.a.gm), `${x.l} margin · budget ${pc(x.b.gm)}`, x.a.gm < x.b.gm - .002 ? 'neg' : 'pos']).concat([[worst.l.split(' ')[0], 'line with the biggest margin gap']]));
    $('ln-t').innerHTML = L.map(x => `<tr><td>${esc(x.l)}</td><td class="a num">${f0(x.a.rv)}</td><td class="a num${x.a.rv < x.b.rv ? ' hot' : ''}">${f0(x.a.rv - x.b.rv)}</td><td class="a num">${pc(x.a.gm)}</td><td class="a num">${pc(x.b.gm)}</td><td class="a num${x.a.gp < x.b.gp ? ' hot' : ''}">${f0(x.a.gp - x.b.gp)}</td></tr>`).join('');
    $('ln-l').innerHTML = D.lines.map((l, k) => `<span><i style="background:${LC[k]}"></i>${esc(l)}</span>`).join('');
    const s = $('ln-c'), W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const gm = D.lines.map((_, k) => MN.map((_, m) => { const rv = sum(D.act, r => r[0] === m && r[2] === k), cs = sum(D.act, r => r[0] === m && r[2] === NR + k); return rv ? (rv - cs) / rv : 0; }));
    const lo = .20, hi = .32, pl = 40, pr = 8, pt = 10, pb = 26, iw = W - pl - pr, ih = H - pt - pb, x = i => pl + iw * (i + .5) / 12, y = v => pt + ih - (v - lo) / (hi - lo) * ih;
    let o = ''; for (let v = lo; v <= hi + 1e-9; v += .02) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${Math.round(v * 100)}%</text>`;
    o += `<rect x="${x(6) - iw / 24}" y="${pt}" width="${iw / 4}" height="${ih}" fill="var(--rule2)"/><text x="${x(7)}" y="${pt + 14}" text-anchor="middle" font-size="11" fill="var(--soft)">Jul–Sep</text>`;
    gm.forEach((a, k) => o += `<polyline fill="none" stroke="${LC[k]}" stroke-width="2.5" points="${a.map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/>` + a.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="${LC[k]}"><title>${D.lines[k]}, ${MN[i]}: ${pc(v)}</title></circle>`).join(''));
    MN.forEach((m, i) => o += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="var(--soft)">${W < 520 ? m[0] : m}</text>`);
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
  }

  function render() {
    $('b-m').setAttribute('aria-pressed', !ytd); $('b-y').setAttribute('aria-pressed', ytd);
    el.querySelectorAll('#b-months .mbtn').forEach(b => { const i = +b.dataset.i; b.setAttribute('aria-pressed', i === sel); b.classList.toggle('inrange', ytd && i < sel); });
    ({ov: renderOv, pl: renderPl, dept: renderDept, line: renderLine})[page]();
  }
  const ro = new ResizeObserver(() => { if (page === 'ov') renderOv(); if (page === 'line') renderLine(); });
  ro.observe($('ov-c')); ro.observe($('ln-c'));
  setPage('ov');
};
}
