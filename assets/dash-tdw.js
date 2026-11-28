{
window.DASH = window.DASH || {};
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fm = (v, f) => v == null ? '–' : f === 'pct' ? (v * 100).toFixed(1) + '%' : f === 'x' ? v.toFixed(2) + 'x' : Math.round(v) + ' d';
const fn = v => v == null ? '–' : (v < 0 ? '(' : '') + Math.abs(v).toLocaleString('en-US', {maximumFractionDigits: Math.abs(v) < 100 ? 1 : 0}) + (v < 0 ? ')' : '');
const CC = ['var(--seaInk)', 'var(--mag)', 'var(--ink)', 'var(--soft)'];
const PAGES = [['sc', 'Scorecard'], ['tr', 'Trends'], ['map', 'Growth vs profit'], ['co', 'Company view']];
const median = a => { const s = a.filter(v => v != null).sort((x, y) => x - y); if (!s.length) return null; const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

window.DASH.tdw = function (el) {
  const D = window.DATA_TDW; if (!el || !D) return;
  const Y = D.years, CO = D.companies.map(c => c.name);
  let page = 'sc', yi = Y.length - 1, metric = 'om', co = 0;
  el.innerHTML = `
    <div class="rhead"><h3>Saudi food producers · FY2021–FY2025</h3><p class="small muted" style="margin:4px 0 0">${CO.join(', ')} · real published figures, SAR millions · ${esc(D.source)}</p></div>
    <div class="tabs" role="tablist" aria-label="Report pages">${PAGES.map(([k, l]) => `<button role="tab" class="tab" id="ttab-${k}" data-p="${k}">${l}</button>`).join('')}</div>
    <div class="slicers" id="t-sl" style="align-items:center;padding:8px 12px">
      <div class="months" id="t-years" role="group" aria-label="Fiscal year">${Y.map((y, i) => `<button class="mbtn" data-i="${i}" style="min-height:40px">FY${y}</button>`).join('')}</div>
      <label id="t-ml" class="hide">Ratio <select id="t-metric">${D.ratios.map(r => `<option value="${r.key}">${esc(r.label)}</option>`).join('')}</select></label>
      <label id="t-cl" class="hide">Company <select id="t-co">${CO.map((c, i) => `<option value="${i}">${esc(c)} (${D.companies[i].ticker})</option>`).join('')}</select></label>
    </div>
    <section id="tpg-sc" role="tabpanel"><div class="kpis" id="sc-k"></div><div class="scroll"><table class="otable heat"><thead><tr><th>Ratio</th>${CO.map(c => `<th class="a">${esc(c)}</th>`).join('')}<th class="a">Median</th></tr></thead><tbody id="sc-t"></tbody></table></div>
      <p class="tiny muted" style="margin-top:8px">Shading: darker teal = better than peers on that ratio, coral = weaker. Click a ratio to see its five-year trend.</p></section>
    <section id="tpg-tr" role="tabpanel" class="hide"><div class="legend" id="tr-l"></div><div class="fig" style="min-height:320px"><svg id="tr-c" role="img" aria-label="Five-year trend of the selected ratio by company"></svg></div><div id="tr-n" class="small muted" style="margin-top:8px"></div></section>
    <section id="tpg-map" role="tabpanel" class="hide"><div class="small" style="font-weight:700">Revenue growth (CAGR 2021–2025) against average operating margin · bubble size = FY2025 revenue</div>
      <div class="fig" style="min-height:360px;margin-top:8px"><svg id="map-c" role="img" aria-label="Growth against profitability for each company"></svg></div>
      <div class="dgrid" style="margin-top:14px"><div><div class="small" style="font-weight:700;margin-bottom:8px">Capex as % of revenue, FY${Y[0]}–FY${Y[Y.length - 1]} average</div><div id="map-capex"></div></div>
        <div><div class="small" style="font-weight:700;margin-bottom:8px">Cumulative free cash flow, 5 years (SAR m)</div><div id="map-fcf"></div></div></div></section>
    <section id="tpg-co" role="tabpanel" class="hide"><div class="kpis" id="co-k"></div><div class="scroll"><table class="otable"><thead><tr><th>SAR millions</th>${Y.map(y => `<th class="a">FY${y}</th>`).join('')}</tr></thead><tbody id="co-t"></tbody></table></div>
      <p class="small" style="margin-top:10px"><a id="co-src" href="#">Source page</a></p></section>`;
  const $ = id => el.querySelector('#' + id);
  const R = k => D.ratios.find(r => r.key === k);
  const val = (c, k, i) => D.values[CO[c]][k][i];

  function setPage(p) { page = p; PAGES.forEach(([k]) => { $('tpg-' + k).classList.toggle('hide', k !== p); $('ttab-' + k).setAttribute('aria-selected', k === p); $('ttab-' + k).tabIndex = k === p ? 0 : -1; });
    $('t-years').classList.toggle('hide', p !== 'sc'); $('t-ml').classList.toggle('hide', p !== 'tr'); $('t-cl').classList.toggle('hide', p !== 'co'); $('t-sl').classList.toggle('hide', p === 'map'); render(); }
  el.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setPage(b.dataset.p)));
  el.querySelector('.tabs').addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const i = PAGES.findIndex(([k]) => k === page), n = (i + (e.key === 'ArrowRight' ? 1 : 3)) % 4; setPage(PAGES[n][0]); $('ttab-' + PAGES[n][0]).focus(); });
  el.querySelectorAll('#t-years .mbtn').forEach(b => b.addEventListener('click', () => { yi = +b.dataset.i; render(); }));
  $('t-metric').addEventListener('change', e => { metric = e.target.value; render(); });
  $('t-co').addEventListener('change', e => { co = +e.target.value; render(); });
  const kpis = l => l.map(([v, t, c]) => `<div class="kpi ${c || ''}"><b class="num">${v}</b><span>${t}</span></div>`).join('');

  function renderSc() {
    el.querySelectorAll('#t-years .mbtn').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === yi));
    const best = k => { const r = R(k), v = CO.map((_, c) => val(c, k, yi)), ok = v.filter(x => x != null); if (!ok.length) return ['–', '']; const b = r.better === 'hi' ? Math.max(...ok) : Math.min(...ok); return [CO[v.indexOf(b)], fm(b, r.fmt)]; };
    const [g1, g2] = best('growth'), [o1, o2] = best('om'), [d1, d2] = best('de'), [f1, f2] = best('fcfm');
    $('sc-k').innerHTML = kpis([[esc(g1), `fastest growth${g2 ? ' · ' + g2 : ''}`], [esc(o1), `highest operating margin · ${o2}`], [esc(d1), `lowest debt to equity · ${d2}`], [esc(f1), `best free cash flow margin · ${f2}`]]);
    let grp = '', h = '';
    D.ratios.forEach(r => {
      if (r.group !== grp) { grp = r.group; h += `<tr class="grp"><td colspan="${CO.length + 2}">${esc(grp)}</td></tr>`; }
      const v = CO.map((_, c) => val(c, r.key, yi)), ok = v.filter(x => x != null), lo = Math.min(...ok), hi = Math.max(...ok);
      const shade = x => { if (x == null || hi === lo) return ''; let t = (x - lo) / (hi - lo); if (r.better === 'lo') t = 1 - t; return `background:color-mix(in srgb,${t >= .5 ? 'var(--seaInk)' : 'var(--mag)'} ${Math.round(Math.abs(t - .5) * 2 * 38)}%,transparent)`; };
      h += `<tr><td><button class="lnk" data-k="${r.key}" type="button">${esc(r.label)}</button></td>${v.map(x => `<td class="a num" style="${shade(x)}">${fm(x, r.fmt)}</td>`).join('')}<td class="a num muted">${fm(median(v), r.fmt)}</td></tr>`;
    });
    $('sc-t').innerHTML = h;
    $('sc-t').querySelectorAll('.lnk').forEach(b => b.addEventListener('click', () => { metric = b.dataset.k; $('t-metric').value = metric; setPage('tr'); }));
  }

  const NOTES = {
    om: 'Almarai holds a steady 13–15% operating margin every year. NADEC moved from a loss in 2021 to 11–14%. Tanmiah never passes 7.5%.',
    nm: 'NADEC\'s 2024 net income is well above its operating income, so its operating margin is the better guide to the trend that year.',
    de: 'NADEC cut debt to equity from 1.43x to about 0.1x as its equity nearly tripled in 2023. Tanmiah went the other way, to 2.44x by 2025.',
    fcfm: 'Almarai\'s free cash flow margin fell from 17.6% to 0.3% as capex climbed to about a quarter of revenue. Tanmiah has had negative free cash flow four years running.',
    growth: 'Tanmiah more than doubled revenue in four years; Halwani Bros is the only one that shrank over the period.',
    cr: 'NADEC\'s current ratio rose from under 1.0x to above 2.3x after 2023.',
    capex: 'Almarai is in a heavy investment phase: capex went from 13% to 24% of revenue.',
    invd: 'Almarai carries the most inventory relative to its cost of sales, around 145 days in most years.'};
  function renderTr() {
    const r = R(metric), data = CO.map((_, c) => Y.map((_, i) => val(c, metric, i)));
    $('tr-l').innerHTML = CO.map((c, i) => `<span><i style="background:${CC[i]}"></i>${esc(c)}</span>`).join('');
    $('tr-n').textContent = NOTES[metric] || '';
    const s = $('tr-c'), W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const all = data.flat().filter(v => v != null); let lo = Math.min(0, ...all), hi = Math.max(...all); const pad = (hi - lo) * .1 || 1; lo -= lo < 0 ? pad : 0; hi += pad;
    const pl = 56, pr = 12, pt = 12, pb = 28, iw = W - pl - pr, ih = H - pt - pb, x = i => pl + iw * (i + .5) / Y.length, y = v => pt + ih - (v - lo) / (hi - lo) * ih;
    let o = ''; for (let k = 0; k <= 5; k++) { const v = lo + (hi - lo) * k / 5; o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${fm(v, r.fmt)}</text>`; }
    if (lo < 0) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(0)}" y2="${y(0)}" stroke="var(--soft)"/>`;
    data.forEach((a, c) => { const pts = a.map((v, i) => v == null ? null : [x(i), y(v)]);
      let seg = []; const segs = []; pts.forEach(p => { if (p) seg.push(p); else if (seg.length) { segs.push(seg); seg = []; } }); if (seg.length) segs.push(seg);
      segs.forEach(sg => o += `<polyline fill="none" stroke="${CC[c]}" stroke-width="2.5" points="${sg.map(p => p.join(',')).join(' ')}"/>`);
      a.forEach((v, i) => { if (v != null) o += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${CC[c]}"><title>${CO[c]}, FY${Y[i]}: ${fm(v, r.fmt)}</title></circle>`; });
      const li = a.map((v, i) => v == null ? -1 : i).filter(i => i >= 0).pop(); if (li != null && W > 600) o += `<text x="${x(li) + 8}" y="${y(a[li]) + 4}" font-size="12" font-weight="700" fill="${CC[c]}">${fm(a[li], r.fmt)}</text>`; });
    Y.forEach((yy, i) => o += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="var(--soft)">FY${yy}</text>`);
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
  }

  function renderMap() {
    const n = Y.length - 1, pts = CO.map((c, i) => { const d = D.data[c]; return {c, i, g: Math.pow(d.Revenue[n] / d.Revenue[0], 1 / n) - 1, m: d.OperatingIncome.reduce((s, v, k) => s + v / d.Revenue[k], 0) / Y.length, rev: d.Revenue[n],
      capex: d.Capex.reduce((s, v, k) => s - v / d.Revenue[k], 0) / Y.length, fcf: d.FCF.reduce((s, v) => s + v, 0)}; });
    const bar = (l, key, f) => { const mx = Math.max(...l.map(p => Math.abs(p[key]))); return l.slice().sort((a, b) => b[key] - a[key]).map(p => `<div class="brow" style="cursor:default"><span class="bl">${esc(p.c)}</span><span class="bt"><span class="bf" style="width:${Math.abs(p[key]) / mx * 100}%;background:${p[key] < 0 ? 'var(--mag)' : CC[p.i]}"></span></span><span class="bv num">${f(p[key])}</span></div>`).join(''); };
    $('map-capex').innerHTML = bar(pts, 'capex', v => (v * 100).toFixed(1) + '%'); $('map-fcf').innerHTML = bar(pts, 'fcf', v => fn(v));
    const s = $('map-c'), W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const pl = 56, pr = 20, pt = 16, pb = 40, iw = W - pl - pr, ih = H - pt - pb;
    const gx = [-.1, .25], my = [0, .16], x = v => pl + (v - gx[0]) / (gx[1] - gx[0]) * iw, y = v => pt + ih - (v - my[0]) / (my[1] - my[0]) * ih, rmax = Math.max(...pts.map(p => p.rev));
    let o = ''; for (let v = -.1; v <= .25 + 1e-9; v += .05) o += `<line x1="${x(v)}" x2="${x(v)}" y1="${pt}" y2="${pt + ih}" stroke="var(--line)"/><text x="${x(v)}" y="${pt + ih + 16}" text-anchor="middle" font-size="12" fill="var(--soft)">${Math.round(v * 100)}%</text>`;
    for (let v = 0; v <= .16 + 1e-9; v += .04) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${Math.round(v * 100)}%</text>`;
    o += `<line x1="${x(0)}" x2="${x(0)}" y1="${pt}" y2="${pt + ih}" stroke="var(--soft)"/><text x="${pl + iw / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="var(--soft)">Revenue CAGR 2021–2025 →</text>
      <text x="14" y="${pt + ih / 2}" font-size="12" fill="var(--soft)" transform="rotate(-90 14 ${pt + ih / 2})" text-anchor="middle">Avg operating margin →</text>`;
    pts.forEach(p => { const r = 8 + Math.sqrt(p.rev / rmax) * 34; o += `<circle cx="${x(p.g)}" cy="${y(p.m)}" r="${r}" fill="${CC[p.i]}" fill-opacity=".25" stroke="${CC[p.i]}" stroke-width="2"><title>${p.c}: CAGR ${(p.g * 100).toFixed(1)}%, avg operating margin ${(p.m * 100).toFixed(1)}%, FY2025 revenue SAR ${fn(p.rev)}m</title></circle>
      <text x="${x(p.g)}" y="${y(p.m) - r - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${esc(p.c)}</text>`; });
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
  }

  function renderCo() {
    const c = CO[co], d = D.data[c], n = Y.length - 1, v = k => D.values[c][k][n];
    $('co-k').innerHTML = kpis([[fn(d.Revenue[n]), `SAR m revenue, FY${Y[n]}`], [fm(v('om'), 'pct'), 'operating margin'], [fm(v('roe'), 'pct'), 'return on equity', v('roe') < 0 ? 'neg' : ''], [fm(v('de'), 'x'), 'debt to equity', v('de') > 1.5 ? 'neg' : '']]);
    const rows = ['Revenue', 'GrossProfit', 'OperatingIncome', 'NetIncome', 'TotalAssets', 'TotalDebt', 'Equity', 'OCF', 'Capex', 'FCF', 'EPS', 'DPS'];
    $('co-t').innerHTML = rows.map(k => `<tr${['Revenue', 'NetIncome', 'FCF'].includes(k) ? ' class="tot"' : ''}><td>${esc(D.labels[k])}</td>${d[k].map(x => `<td class="a num${x != null && x < 0 ? ' hot' : ''}">${fn(x)}</td>`).join('')}</tr>`).join('');
    $('co-src').href = D.companies[co].url; $('co-src').textContent = `Source: StockAnalysis.com, ${c} (${D.companies[co].ticker}) financials`;
  }

  function render() { ({sc: renderSc, tr: renderTr, map: renderMap, co: renderCo})[page](); }
  const ro = new ResizeObserver(() => { if (page === 'tr') renderTr(); if (page === 'map') renderMap(); }); ro.observe($('tr-c')); ro.observe($('map-c'));
  setPage('sc');
};
}
