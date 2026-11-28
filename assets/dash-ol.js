{
window.DASH = window.DASH || {};
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f0 = v => v == null || !isFinite(v) ? '–' : Math.round(v).toLocaleString('en-US');
const f1 = v => v == null || !isFinite(v) ? '–' : v.toFixed(1);
const brl = v => { const a = Math.abs(v); return 'R$ ' + (a >= 1e6 ? (v / 1e6).toFixed(2) + 'M' : a >= 1e3 ? (v / 1e3).toFixed(a >= 1e4 ? 0 : 1) + 'k' : Math.round(v)); };
const pct = (v, d = 1) => v == null || !isFinite(v) ? '–' : (v * 100).toFixed(d) + '%';
const chg = v => v == null || !isFinite(v) ? '–' : (v > 0 ? '+' : '') + (v * 100).toFixed(0) + '%';
const PAGES = [['sa', 'Sales & customers'], ['pr', 'Products & sellers'], ['dl', 'Delivery & reviews'], ['dq', 'Data quality']];
const ST = {AC:'Acre',AL:'Alagoas',AM:'Amazonas',AP:'Amapá',BA:'Bahia',CE:'Ceará',DF:'Federal District',ES:'Espírito Santo',GO:'Goiás',MA:'Maranhão',MG:'Minas Gerais',MS:'Mato Grosso do Sul',MT:'Mato Grosso',PA:'Pará',PB:'Paraíba',PE:'Pernambuco',PI:'Piauí',PR:'Paraná',RJ:'Rio de Janeiro',RN:'Rio Grande do Norte',RO:'Rondônia',RR:'Roraima',RS:'Rio Grande do Sul',SC:'Santa Catarina',SE:'Sergipe',SP:'São Paulo',TO:'Tocantins'};
const PT = {credit_card: 'Credit card', boleto: 'Boleto (bank slip)', voucher: 'Voucher', debit_card: 'Debit card'};
const ML = m => ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m.slice(5) - 1] + ' ' + m.slice(2, 4);

window.DASH.ol = function (el) {
  if (!el) return; el.innerHTML = '<p class="muted">Loading orders…</p>';
  fetch('data/olist.json').then(r => r.json()).then(J => build(el, J)).catch(() => el.innerHTML = '<p class="muted">The data file could not be loaded. Open the site from its web address to see this report.</p>');
};

function build(el, J) {
  const M = J.months, states = [...new Set(J.sm.map(r => r[0]))];
  const byRev = states.map(s => [s, J.sm.filter(r => r[0] === s).reduce((a, r) => a + r[3], 0)]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  let page = 'sa', st = 'ALL', cat = J.cats[0][0], allSt = false;
  const kept = J.log[J.log.length - 1][1];
  el.innerHTML = `
    <div class="rhead"><h3>Olist marketplace, Brazil · Jan 2017 – Aug 2018</h3><p class="small muted" style="margin:4px 0 0">Real public e-commerce data · ${f0(kept)} delivered orders after cleaning · values in Brazilian reais (R$)</p></div>
    <div class="tabs" role="tablist" aria-label="Report pages">${PAGES.map(([k, l]) => `<button role="tab" class="tab" id="otab-${k}" data-p="${k}">${l}</button>`).join('')}</div>
    <div class="slicers" id="o-sl" style="padding:8px 12px;display:flex;align-items:center;gap:12px"><label class="small" for="o-st" style="font-weight:700">Customer state</label>
      <select id="o-st"><option value="ALL">All Brazil</option>${byRev.map(s => `<option value="${s}">${s} · ${esc(ST[s] || s)}</option>`).join('')}</select></div>
    <section id="opg-sa" role="tabpanel"><div class="kpis" id="sa-k"></div>
      <div class="small" style="font-weight:700">Revenue and orders by month</div>
      <div class="legend"><span><i style="background:var(--seaInk)"></i>Revenue (R$)</span><span><i style="background:var(--mag);height:3px;vertical-align:3px"></i>Orders</span></div>
      <div class="fig" style="min-height:300px"><svg id="sa-c" role="img" aria-label="Revenue and orders by month"></svg></div>
      <div class="two" style="gap:28px;margin-top:22px">
        <div><div class="small" style="font-weight:700;margin-bottom:8px">How customers pay · share of orders</div><div id="sa-p"></div></div>
        <div><div class="small" style="font-weight:700;margin-bottom:8px">Card instalments · all Brazil</div>
          <div class="scroll"><table class="otable stack"><thead><tr><th>Instalments</th><th class="a">Orders</th><th>Share</th><th class="a">Avg order (R$)</th></tr></thead><tbody id="sa-i"></tbody></table></div></div>
      </div></section>
    <section id="opg-pr" role="tabpanel" class="hide"><div class="kpis" id="pr-k"></div>
      <div class="small" style="font-weight:700;margin-bottom:8px">Top 15 product categories · click a row to see its months</div>
      <div class="scroll"><table class="otable stack"><thead><tr><th>Category</th><th class="a">Revenue (R$)</th><th>Share</th><th class="a">Items sold</th><th class="a">Avg item (R$)</th><th class="a">Jan–Aug 2018 vs 2017</th></tr></thead><tbody id="pr-t"></tbody></table></div>
      <div class="small" style="font-weight:700;margin:18px 0 4px" id="pr-ct"></div>
      <div class="fig" style="min-height:200px"><svg id="pr-c" role="img" aria-label="Monthly revenue for the selected category"></svg></div>
      <div class="small" style="font-weight:700;margin:22px 0 4px">Seller concentration · share of revenue against number of sellers, largest first</div>
      <div class="fig" style="min-height:240px"><svg id="pr-s" role="img" aria-label="Cumulative share of revenue by number of sellers"></svg></div></section>
    <section id="opg-dl" role="tabpanel" class="hide"><div class="kpis" id="dl-k"></div>
      <div class="small" style="font-weight:700">Average review score by delivery against the promised date</div>
      <div class="legend"><span><i style="background:var(--seaInk)"></i>Early or on time</span><span><i style="background:var(--mag)"></i>Late</span><span class="tiny muted">Label above each bar: share of 1–2 star reviews</span></div>
      <div class="fig" style="min-height:280px"><svg id="dl-c" role="img" aria-label="Average review score by days early or late"></svg></div>
      <div class="small" style="font-weight:700;margin:20px 0 4px">Late deliveries by month</div>
      <div class="fig" style="min-height:220px"><svg id="dl-m" role="img" aria-label="Share of orders delivered late, by month"></svg></div>
      <div class="small" style="font-weight:700;margin:20px 0 8px">By customer state · click a row to filter</div>
      <div class="scroll"><table class="otable stack"><thead><tr><th>State</th><th class="a">Orders</th><th class="a">Median days to deliver</th><th class="a">Late</th><th class="a">Freight / price</th><th class="a">Avg review</th></tr></thead><tbody id="dl-t"></tbody></table></div><button class="btn ghost" type="button" id="dl-more" style="margin-top:12px">Show all 27 states</button></section>
    <section id="opg-dq" role="tabpanel" class="hide">
      <div class="small" style="font-weight:700;margin-bottom:8px">Source tables · also 99,441 customers, 32,951 products and 3,095 sellers</div>
      <div class="kpis" id="dq-k"></div>
      <div class="small" style="font-weight:700;margin:18px 0 8px">Cleaning steps · orders</div>
      <div class="scroll"><table class="otable stack"><thead><tr><th>#</th><th>Step</th><th class="a">Orders</th></tr></thead><tbody id="dq-t"></tbody></table></div>
      <div class="small" style="font-weight:700;margin:18px 0 8px">Checks</div>
      <ul class="ticks" id="dq-c"></ul>
      <p class="small muted" style="margin-top:10px">Source: ${esc(J.source)}.</p></section>`;
  const $ = id => el.querySelector('#' + id);
  const kpis = l => l.map(([v, t, c]) => `<div class="kpi ${c || ''}"><b class="num">${v}</b><span>${t}</span></div>`).join('');
  const rowsSt = () => J.sm.filter(r => st === 'ALL' || r[0] === st);
  const sumM = (m, rows) => rows.filter(r => r[1] === m).reduce((a, r) => [a[0] + r[2], a[1] + r[3], a[2] + r[6], a[3] + r[7]], [0, 0, 0, 0]);
  const inRange = (m, y) => m.startsWith(y) && +m.slice(5) <= 8;
  const stName = () => st === 'ALL' ? 'all Brazil' : st + ' · ' + (ST[st] || st);

  function setPage(p) { page = p; PAGES.forEach(([k]) => { $('opg-' + k).classList.toggle('hide', k !== p); $('otab-' + k).setAttribute('aria-selected', k === p); $('otab-' + k).tabIndex = k === p ? 0 : -1; });
    $('o-sl').classList.toggle('hide', p === 'pr' || p === 'dq'); render(); }
  el.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setPage(b.dataset.p)));
  el.querySelector('.tabs').addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const i = PAGES.findIndex(([k]) => k === page), n = (i + (e.key === 'ArrowRight' ? 1 : 3)) % 4; setPage(PAGES[n][0]); $('otab-' + PAGES[n][0]).focus(); });
  $('o-st').addEventListener('change', e => { st = e.target.value; render(); });
  $('dl-more').addEventListener('click', () => { allSt = !allSt; renderDl(); });

  function axisY(o, W, pl, pr, y, mx, step, fmt, right) { for (let v = 0; v <= mx + 1e-9; v += step) o.push(right ? `<text x="${W - pr + 6}" y="${y(v) + 4}" font-size="12" fill="var(--soft)">${fmt(v)}</text>` : `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${fmt(v)}</text>`); }
  const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; };

  function renderSa() {
    const R = rowsSt(), mm = M.map(m => sumM(m, R)), rev = mm.reduce((a, x) => a + x[1], 0), n = mm.reduce((a, x) => a + x[0], 0);
    const y17 = M.filter(m => inRange(m, '2017')).reduce((a, m) => a + sumM(m, R)[1], 0), y18 = M.filter(m => inRange(m, '2018')).reduce((a, m) => a + sumM(m, R)[1], 0);
    const best = mm.reduce((b, x, i) => x[1] > mm[b][1] ? i : b, 0);
    $('sa-k').innerHTML = kpis([[brl(rev), `revenue, ${esc(stName())} · goods and freight`], [f0(n), 'delivered orders'], ['R$ ' + f0(rev / n), 'average order value'],
      [chg(y17 ? y18 / y17 - 1 : null), 'revenue, Jan–Aug 2018 against Jan–Aug 2017']]);
    const s = $('sa-c'), W = s.clientWidth, H = s.clientHeight; if (W) {
      const pl = 56, pr = 48, pt = 12, pb = 28, iw = W - pl - pr, ih = H - pt - pb, gw = iw / M.length;
      const rmx = nice(Math.max(...mm.map(x => x[1])) * 1.05), nmx = nice(Math.max(...mm.map(x => x[0])) * 1.05), y = v => pt + ih - v / rmx * ih, yn = v => pt + ih - v / nmx * ih;
      const o = []; axisY(o, W, pl, pr, y, rmx, rmx / 4, v => brl(v).replace('R$ ', '')); axisY(o, W, pl, pr, yn, nmx, nmx / 4, f0, true);
      mm.forEach((x, i) => { const x0 = pl + gw * i + gw * .18, w = gw * .64;
        o.push(`<rect x="${x0}" y="${y(x[1])}" width="${w}" height="${y(0) - y(x[1])}" fill="var(--seaInk)" rx="2"><title>${ML(M[i])}: ${brl(x[1])} · ${f0(x[0])} orders</title></rect>`);
        if (W > 1100 || i % 2 === 0) o.push(`<text x="${pl + gw * i + gw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--soft)">${W < 700 ? ML(M[i]).slice(0, 3) : ML(M[i])}</text>`); });
      o.push(`<polyline fill="none" stroke="var(--mag)" stroke-width="2.5" points="${mm.map((x, i) => `${pl + gw * i + gw / 2},${yn(x[0])}`).join(' ')}"/>`);
      mm.forEach((x, i) => o.push(`<circle cx="${pl + gw * i + gw / 2}" cy="${yn(x[0])}" r="3" fill="var(--mag)"><title>${ML(M[i])}: ${f0(x[0])} orders</title></circle>`));
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o.join(''); }
    const P = J.pt.filter(r => st === 'ALL' || r[0] === st), tp = {}; P.forEach(r => tp[r[1]] = (tp[r[1]] || 0) + r[2]); const tn = Object.values(tp).reduce((a, b) => a + b, 0);
    $('sa-p').innerHTML = Object.entries(tp).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="brow" style="cursor:default"><span class="bl">${esc(PT[k] || k)}</span><span class="bt"><span class="bf" style="width:${v / tn * 100}%;background:var(--seaInk)"></span></span><span class="bv num">${pct(v / tn)}</span></div>`).join('');
    const it = J.inst.reduce((a, r) => a + r[1], 0);
    $('sa-i').innerHTML = J.inst.map(r => `<tr><td>${esc(r[0])}</td><td class="a num">${f0(r[1])}</td><td><span class="mini"><span style="width:${r[1] / it * 100}%"></span></span></td><td class="a num">${f0(r[2])}</td></tr>`).join('');
  }

  function renderPr() {
    const tot = J.cats.reduce((a, c) => a + c[1].reduce((x, y) => x + y, 0), 0), top = J.cats.slice(0, 15);
    const g = c => { const a = c[1].filter((v, i) => inRange(M[i], '2017')).reduce((x, y) => x + y, 0), b = c[1].filter((v, i) => inRange(M[i], '2018')).reduce((x, y) => x + y, 0); return a ? b / a - 1 : null; };
    const t15 = top.reduce((a, c) => a + c[1].reduce((x, y) => x + y, 0), 0);
    $('pr-k').innerHTML = kpis([[f0(J.cats.length), 'product categories'], [pct(t15 / tot, 0), 'of item revenue from the top 15'],
      [f0(J.sel.n80) + ' / ' + f0(J.sel.n), 'sellers make 80% of revenue'], [pct(J.sel.top10, 0), 'of revenue from the top 10% of sellers']]);
    const mx = Math.max(...top.map(c => c[1].reduce((x, y) => x + y, 0)));
    $('pr-t').innerHTML = top.map(c => { const r = c[1].reduce((x, y) => x + y, 0), n = c[2].reduce((x, y) => x + y, 0), gg = g(c);
      return `<tr class="click${c[0] === cat ? ' sel' : ''}" data-c="${esc(c[0])}" tabindex="0"><td>${esc(c[0])}</td><td class="a num">${f0(r)}</td><td><span class="mini"><span style="width:${r / mx * 100}%"></span></span> <span class="tiny">${pct(r / tot)}</span></td><td class="a num">${f0(n)}</td><td class="a num">${f0(r / n)}</td><td class="a num${gg != null && gg < 0 ? ' hot' : ''}">${chg(gg)}</td></tr>`; }).join('');
    el.querySelectorAll('#pr-t tr').forEach(tr => { const go = () => { cat = tr.dataset.c; renderPr(); }; tr.addEventListener('click', go); tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
    const c = J.cats.find(x => x[0] === cat); $('pr-ct').textContent = `Monthly item revenue · ${cat}`;
    let s = $('pr-c'), W = s.clientWidth, H = s.clientHeight; if (W) {
      const pl = 52, pr = 10, pt = 10, pb = 26, iw = W - pl - pr, ih = H - pt - pb, gw = iw / M.length, mx2 = nice(Math.max(...c[1]) * 1.05), y = v => pt + ih - v / mx2 * ih, o = [];
      axisY(o, W, pl, pr, y, mx2, mx2 / 4, v => brl(v).replace('R$ ', ''));
      c[1].forEach((v, i) => { o.push(`<rect x="${pl + gw * i + gw * .2}" y="${y(v)}" width="${gw * .6}" height="${y(0) - y(v)}" fill="var(--seaInk)" rx="2"><title>${ML(M[i])}: ${brl(v)} · ${f0(c[2][i])} items</title></rect>`);
        if (W > 1100 || i % 2 === 0) o.push(`<text x="${pl + gw * i + gw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--soft)">${W < 700 ? ML(M[i]).slice(0, 3) : ML(M[i])}</text>`); });
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o.join(''); }
    s = $('pr-s'); W = s.clientWidth; H = s.clientHeight; if (W) {
      const pl = 44, pr = 14, pt = 10, pb = 30, iw = W - pl - pr, ih = H - pt - pb, x = n => pl + n / J.sel.n * iw, y = v => pt + ih - v * ih, o = [];
      for (let v = 0; v <= 1.001; v += .25) o.push(`<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${v * 100}%</text>`);
      for (let n = 0; n <= J.sel.n; n += 500) o.push(`<text x="${x(n)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="var(--soft)">${f0(n)}</text>`);
      o.push(`<polyline fill="none" stroke="var(--seaInk)" stroke-width="2.5" points="${[[0, 0], ...J.pareto].map(([n, v]) => `${x(n)},${y(v)}`).join(' ')}"/>`);
      o.push(`<line x1="${x(J.sel.n80)}" x2="${x(J.sel.n80)}" y1="${y(0)}" y2="${y(.8)}" stroke="var(--mag)" stroke-dasharray="4 3"/><line x1="${pl}" x2="${x(J.sel.n80)}" y1="${y(.8)}" y2="${y(.8)}" stroke="var(--mag)" stroke-dasharray="4 3"/>`);
      o.push(`<circle cx="${x(J.sel.n80)}" cy="${y(.8)}" r="4" fill="var(--mag)"/><text x="${x(J.sel.n80) + 8}" y="${y(.8) + 16}" font-size="12" fill="var(--mag)" font-weight="700">${f0(J.sel.n80)} sellers → 80%</text>`);
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o.join(''); }
  }

  function renderDl() {
    const B = J.bk.filter(r => st === 'ALL' || r[0] === st), lab = J.bklab, agg = lab.map((l, i) => B.filter(r => r[1] === i).reduce((a, r) => [a[0] + r[2], a[1] + r[3], a[2] + r[4]], [0, 0, 0]));
    const on = agg.slice(0, 4).reduce((a, x) => [a[0] + x[0], a[1] + x[1], a[2] + x[2]], [0, 0, 0]), lt = agg.slice(4).reduce((a, x) => [a[0] + x[0], a[1] + x[1], a[2] + x[2]], [0, 0, 0]), all = on[0] + lt[0];
    $('dl-k').innerHTML = kpis([[pct(lt[0] / all), `of orders arrived late · ${esc(stName())}`, lt[0] / all > .08 ? 'neg' : ''], [f1(on[1] / on[0]) + ' → ' + (lt[0] ? f1(lt[1] / lt[0]) : '–') + ' ★', 'average review, on time → late', 'neg'], [pct(lt[0] ? lt[2] / (on[2] + lt[2]) : 0, 0), 'of 1–2 star reviews come from late orders'], [f1(J.med[st]) + ' days', 'median time from purchase to delivery']]);
    let s = $('dl-c'), W = s.clientWidth, H = s.clientHeight; if (W) {
      const pl = 34, pr = 8, pt = 22, pb = 42, iw = W - pl - pr, ih = H - pt - pb, gw = iw / lab.length, y = v => pt + ih - v / 5 * ih, o = [];
      for (let v = 0; v <= 5; v++) o.push(`<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${v}</text>`);
      agg.forEach((a, i) => { if (!a[0]) return; const v = a[1] / a[0], x0 = pl + gw * i + gw * .18, w = gw * .64;
        o.push(`<rect x="${x0}" y="${y(v)}" width="${w}" height="${y(0) - y(v)}" fill="var(--${i < 4 ? 'seaInk' : 'mag'})" rx="2"><title>${lab[i]}: ${f0(a[0])} orders · average ${v.toFixed(2)} · ${pct(a[2] / a[0], 0)} gave 1–2 stars</title></rect>`);
        o.push(`<text x="${x0 + w / 2}" y="${y(v) - 6}" text-anchor="middle" font-size="11" fill="var(--ink)" font-weight="700">${pct(a[2] / a[0], 0)}</text>`);
        const t = lab[i].replace(' days', 'd').replace('On the estimated day', 'On the day'); const p = t.split(' ');
        o.push(`<text x="${x0 + w / 2}" y="${H - 24}" text-anchor="middle" font-size="11" fill="var(--soft)">${esc(p[0])}</text><text x="${x0 + w / 2}" y="${H - 10}" text-anchor="middle" font-size="11" fill="var(--soft)">${esc(p.slice(1).join(' '))}</text>`); });
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o.join(''); }
    const R = rowsSt(), lm = M.map(m => { const x = R.filter(r => r[1] === m).reduce((a, r) => [a[0] + r[2], a[1] + r[6]], [0, 0]); return x[0] ? x[1] / x[0] : 0; });
    s = $('dl-m'); W = s.clientWidth; H = s.clientHeight; if (W) {
      const pl = 44, pr = 10, pt = 10, pb = 26, iw = W - pl - pr, ih = H - pt - pb, gw = iw / M.length, mx = Math.ceil(Math.max(...lm) * 1.1 / .05) * .05, y = v => pt + ih - v / mx * ih, o = [];
      axisY(o, W, pl, pr, y, mx, .05, v => (v * 100).toFixed(0) + '%');
      o.push(`<polyline fill="none" stroke="var(--mag)" stroke-width="2.5" points="${lm.map((v, i) => `${pl + gw * i + gw / 2},${y(v)}`).join(' ')}"/>`);
      lm.forEach((v, i) => { o.push(`<circle cx="${pl + gw * i + gw / 2}" cy="${y(v)}" r="3.5" fill="var(--mag)"><title>${ML(M[i])}: ${pct(v)} late</title></circle>`);
        if (W > 1100 || i % 2 === 0) o.push(`<text x="${pl + gw * i + gw / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--soft)">${W < 700 ? ML(M[i]).slice(0, 3) : ML(M[i])}</text>`); });
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o.join(''); }
    const rows = byRev.map(k => { const a = J.sm.filter(r => r[0] === k).reduce((t, r) => [t[0] + r[2], t[1] + r[4], t[2] + r[5], t[3] + r[6], t[4] + r[7]], [0, 0, 0, 0, 0]); return {k, n: a[0], fr: a[1] / a[2], late: a[3] / a[0], sc: a[4] / a[0], d: J.med[k]}; });
    $('dl-more').textContent = allSt ? 'Show the top 10 states' : 'Show all 27 states';
    $('dl-t').innerHTML = (allSt ? rows : rows.slice(0, 10)).map(r => `<tr class="click${r.k === st ? ' sel' : ''}" data-s="${r.k}" tabindex="0"><td>${r.k} · ${esc(ST[r.k] || r.k)}</td><td class="a num">${f0(r.n)}</td><td class="a num${r.d > 15 ? ' hot' : ''}">${f1(r.d)}</td><td class="a num${r.late > .1 ? ' hot' : ''}">${pct(r.late)}</td><td class="a num${r.fr > .22 ? ' hot' : ''}">${pct(r.fr, 0)}</td><td class="a num">${r.sc.toFixed(2)}</td></tr>`).join('');
    el.querySelectorAll('#dl-t tr').forEach(tr => { const go = () => { st = st === tr.dataset.s ? 'ALL' : tr.dataset.s; $('o-st').value = st; render(); }; tr.addEventListener('click', go); tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
  }

  function renderDq() {
    const T = J.rows; $('dq-k').innerHTML = kpis([[f0(T.orders), 'orders'], [f0(T.items), 'order items'], [f0(T.payments), 'payments'], [f0(T.reviews), 'reviews']]);
    $('dq-t').innerHTML = J.log.map((r, i) => `<tr class="${/^(Orders in|Orders kept)/.test(r[0]) ? 'tot' : ''}"><td>${i + 1}</td><td>${esc(r[0])}</td><td class="a num${r[1] < 0 ? ' hot' : ''}">${r[1] < 0 ? '−' + f0(-r[1]) : f0(r[1])}</td></tr>`).join('');
    const q = J.dq, p = J.pay_diff;
    $('dq-c').innerHTML = [
      `${f0(q.dup_reviews)} orders had more than one review; kept the latest answer for each order.`,
      `${f0(q.untranslated_items)} items had a category with no English name in the translation table; mapped by hand (pc gamer, kitchen appliances portable).`,
      `${f0(q.nocat_items)} items have no category in the product table; kept as “unknown” so revenue still adds up.`,
      `Payments agree with goods plus freight for all but ${f0(p.n)} orders (difference over R$ 1; net R$ ${f0(p.net)}), mostly vouchers and instalment interest. Revenue uses goods plus freight.`,
      `${f0(J.cust.unique)} unique customers placed these orders; only ${f0(J.cust.repeat)} (${pct(J.cust.repeat / J.cust.unique)}) ordered more than once.`
    ].map(t => `<li>${esc(t)}</li>`).join('');
  }

  function render() { ({sa: renderSa, pr: renderPr, dl: renderDl, dq: renderDq})[page](); }
  const ro = new ResizeObserver(() => { if (page !== 'dq') render(); });
  ['sa-c', 'pr-c', 'pr-s', 'dl-c', 'dl-m'].forEach(id => ro.observe($(id)));
  setPage('sa');
}
}
