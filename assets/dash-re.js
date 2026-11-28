{
window.DASH = window.DASH || {};
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f0 = v => v == null ? '–' : Math.round(v).toLocaleString('en-US');
const fk = v => { const a = Math.abs(v); return (v < 0 ? '-' : '') + (a >= 1e3 ? (a / 1e3).toFixed(a >= 1e4 ? 0 : 1) + 'k' : Math.round(a)); };
const pct = v => v == null || !isFinite(v) ? '–' : (v > 0 ? '+' : '') + (v * 100).toFixed(1) + '%';
const ql = q => q.replace('-', ' ');
const PAGES = [['mk', 'Market'], ['rg', 'Regions & cities'], ['ry', 'Riyadh & deal sizes'], ['dq', 'Data quality']];
const CC = {Residential: 'var(--seaInk)', Commercial: 'var(--mag)', Agricultural: 'var(--soft)'};

window.DASH.re = function (el) {
  if (!el) return; el.innerHTML = '<p class="muted">Loading deals…</p>';
  fetch('data/realestate.json').then(r => r.json()).then(J => build(el, J)).catch(() => el.innerHTML = '<p class="muted">The data file could not be loaded. Open the site from its web address to see this report.</p>');
};

function build(el, J) {
  const Q = J.quarters, miss = q => J.missing.includes(q);
  let page = 'mk', qi = Q.length - 1, view = 'region';
  el.innerHTML = `
    <div class="rhead"><h3>Saudi real estate sales · Q1 2024 – Q1 2026</h3><p class="small muted" style="margin:4px 0 0">Ministry of Justice sale transactions, open data · ${f0(J.log.find(x => x[0].startsWith('Deals kept'))[1])} deals after cleaning</p></div>
    <div class="tabs" role="tablist" aria-label="Report pages">${PAGES.map(([k, l]) => `<button role="tab" class="tab" id="rtab-${k}" data-p="${k}">${l}</button>`).join('')}</div>
    <div class="slicers" id="r-sl" style="padding:8px 12px"><div class="months" id="r-q" role="group" aria-label="Quarter">${Q.map((q, i) => `<button class="mbtn" data-i="${i}" ${miss(q) ? 'disabled title="Source file for this quarter repeats Q2 2024"' : ''} style="min-height:40px">${ql(q)}${miss(q) ? '<span class="ok tiny" style="color:var(--mag)">no data</span>' : ''}</button>`).join('')}</div></div>
    <section id="rpg-mk" role="tabpanel"><div class="kpis" id="mk-k"></div>
      <div class="small" style="font-weight:700">Deals by quarter and property class</div>
      <div class="legend">${J.classes.map(c => `<span><i style="background:${CC[c]}"></i>${c}</span>`).join('')}<span><i style="background:var(--ink);height:3px;vertical-align:3px"></i>Value, SAR bn</span></div>
      <div class="fig" style="min-height:320px"><svg id="mk-c" role="img" aria-label="Deals by quarter and class with total value"></svg></div>
      <p class="tiny muted" style="margin-top:6px">Comparisons are with the same quarter a year earlier. Q2 2025 is missing from the source (see Data quality).</p></section>
    <section id="rpg-rg" role="tabpanel" class="hide">
      <div class="seg" role="group" aria-label="Level" style="margin-bottom:12px"><button class="chip" id="v-r" type="button">Regions</button><button class="chip" id="v-c" type="button">Top 12 cities</button></div>
      <div class="kpis" id="rg-k"></div>
      <div class="scroll"><table class="otable stack"><thead><tr><th id="rg-h">Region</th><th class="a">Deals</th><th>Share</th><th class="a">A year earlier</th><th class="a">Change</th><th class="a">Value (SAR m)</th><th class="a">Residential median SAR/sqm</th></tr></thead><tbody id="rg-t"></tbody></table></div>
      <div class="small" style="font-weight:700;margin:20px 0 4px">Riyadh region against the rest of the Kingdom · deals, Q1 2024 = 100</div>
      <div class="legend"><span><i style="background:var(--mag)"></i>Riyadh region</span><span><i style="background:var(--seaInk)"></i>Rest of the Kingdom</span></div>
      <div class="fig" style="min-height:260px"><svg id="rg-c" role="img" aria-label="Deal index for Riyadh region against the rest of the Kingdom"></svg></div></section>
    <section id="rpg-ry" role="tabpanel" class="hide"><div class="kpis" id="ry-k"></div>
      <div class="small" style="font-weight:700;margin-bottom:8px">Riyadh city, top 20 residential districts · deals in Q1, Q3 and Q4, 2024 against 2025</div>
      <div class="scroll"><table class="otable stack"><thead><tr><th>District</th><th class="a">Deals 2024</th><th class="a">Deals 2025</th><th>Change</th><th class="a">Median SAR/sqm 2024</th><th class="a">Median SAR/sqm 2025</th></tr></thead><tbody id="ry-t"></tbody></table></div>
      <p class="tiny muted" style="margin-top:6px">District names as published. Medians mix land plots, villas and apartments, so a shift in the mix moves them too.</p>
      <div class="small" style="font-weight:700;margin:20px 0 4px">Residential deals by price, Kingdom · Q1, Q3 and Q4</div>
      <div class="legend"><span><i style="background:var(--soft)"></i>2024</span><span><i style="background:var(--seaInk)"></i>2025</span></div>
      <div class="fig" style="min-height:260px"><svg id="ry-c" role="img" aria-label="Residential deals by price band, 2024 against 2025"></svg></div></section>
    <section id="rpg-dq" role="tabpanel" class="hide">
      <div class="callout"><b>Finding:</b> the file published as 2025 Q2 contains Q2 2024 deals. ${f0(J.overlap)} of its reference numbers already appear in the 2024 Q2 file, so they were removed as duplicates and Q2 2025 is shown as missing rather than double-counting 2024.</div>
      <div class="small" style="font-weight:700;margin:18px 0 8px">Cleaning steps</div>
      <div class="scroll"><table class="otable stack"><thead><tr><th>#</th><th>Step</th><th class="a">Rows</th></tr></thead><tbody id="dq-t"></tbody></table></div>
      <p class="small muted" style="margin-top:10px">Source: ${esc(J.source)}. Published under the KSA Open Data Licence.</p></section>`;
  const $ = id => el.querySelector('#' + id);
  const kpis = l => l.map(([v, t, c]) => `<div class="kpi ${c || ''}"><b class="num">${v}</b><span>${t}</span></div>`).join('');
  const sumQ = (q, f = () => true) => J.agg.filter(r => r[0] === q && f(r)).reduce((s, r) => [s[0] + r[3], s[1] + r[4]], [0, 0]);
  const prevQ = q => { const p = (+q.slice(0, 4) - 1) + q.slice(4); return Q.includes(p) && !miss(p) ? p : null; };

  function setPage(p) { page = p; PAGES.forEach(([k]) => { $('rpg-' + k).classList.toggle('hide', k !== p); $('rtab-' + k).setAttribute('aria-selected', k === p); $('rtab-' + k).tabIndex = k === p ? 0 : -1; });
    $('r-sl').classList.toggle('hide', p === 'ry' || p === 'dq'); render(); }
  el.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setPage(b.dataset.p)));
  el.querySelector('.tabs').addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const i = PAGES.findIndex(([k]) => k === page), n = (i + (e.key === 'ArrowRight' ? 1 : 3)) % 4; setPage(PAGES[n][0]); $('rtab-' + PAGES[n][0]).focus(); });
  el.querySelectorAll('#r-q .mbtn').forEach(b => b.addEventListener('click', () => { qi = +b.dataset.i; render(); }));
  $('v-r').addEventListener('click', () => { view = 'region'; render(); }); $('v-c').addEventListener('click', () => { view = 'city'; render(); });

  function renderMk() {
    const q = Q[qi], p = prevQ(q), [d, v] = sumQ(q), [pd, pv] = p ? sumQ(p) : [null, null], med = J.national_med.Residential[q], pm = p ? J.national_med.Residential[p] : null;
    $('mk-k').innerHTML = kpis([[f0(d), `deals in ${ql(q)}`], [pct(p ? d / pd - 1 : null), p ? `deals vs ${ql(p)}` : 'no prior-year quarter in the data', p && d < pd ? 'neg' : ''],
      [(v / 1e3).toFixed(1) + 'bn', `SAR value${p ? ' · ' + pct(v / pv - 1) + ' vs a year earlier' : ''}`, p && v < pv ? 'neg' : ''], [f0(med), `SAR per sqm, residential median${pm ? ' · ' + ql(p) + ': ' + f0(pm) : ''}`]]);
    const s = $('mk-c'), W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const data = Q.map(qq => miss(qq) ? null : J.classes.map(c => sumQ(qq, r => r[2] === c)[0])), val = Q.map(qq => miss(qq) ? null : sumQ(qq)[1] / 1e3);
    const narrow = W < 560, pl = 44, pr = 44, pt = 12, pb = 28, iw = W - pl - pr, ih = H - pt - pb, gw = iw / Q.length, mx = 80000, vmx = 90;
    const y = v => pt + ih - v / mx * ih, yv = v => pt + ih - v / vmx * ih;
    let o = ''; for (let v = 0; v <= mx; v += 20000) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${fk(v)}</text>`;
    for (let v = 0; v <= vmx; v += 30) o += `<text x="${W - pr + 6}" y="${yv(v) + 4}" font-size="12" fill="var(--soft)">${v}bn</text>`;
    data.forEach((a, i) => { const x0 = pl + gw * i + gw * .2, w = gw * .6;
      if (!a) { o += `<rect x="${x0}" y="${pt}" width="${w}" height="${ih}" fill="none" stroke="var(--mag)" stroke-dasharray="4 4" rx="3"/><text x="${x0 + w / 2}" y="${pt + ih / 2}" text-anchor="middle" font-size="11" fill="var(--mag)" transform="rotate(-90 ${x0 + w / 2} ${pt + ih / 2})">file missing</text>`; }
      else { let acc = 0; a.forEach((v, k) => { o += `<rect x="${x0}" y="${y(acc + v)}" width="${w}" height="${y(acc) - y(acc + v)}" fill="${CC[J.classes[k]]}" opacity="${i === qi ? 1 : .55}"><title>${ql(Q[i])} · ${J.classes[k]}: ${f0(v)} deals</title></rect>`; acc += v; }); }
      o += `<text x="${pl + gw * i + gw / 2}" y="${H - 8}" text-anchor="middle" font-size="12" font-weight="${i === qi ? 800 : 400}" fill="var(--${i === qi ? 'ink' : 'soft'})">${narrow ? Q[i].slice(2).replace('-', ' ') : ql(Q[i])}</text>`; });
    let seg = ''; val.forEach((v, i) => { if (v == null) { if (seg) o += `<polyline fill="none" stroke="var(--ink)" stroke-width="2.5" points="${seg}"/>`; seg = ''; } else seg += `${pl + gw * i + gw / 2},${yv(v)} `; });
    if (seg) o += `<polyline fill="none" stroke="var(--ink)" stroke-width="2.5" points="${seg}"/>`;
    val.forEach((v, i) => { if (v != null) o += `<circle cx="${pl + gw * i + gw / 2}" cy="${yv(v)}" r="3.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"><title>${ql(Q[i])}: SAR ${v.toFixed(1)}bn</title></circle>`; });
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
  }

  function renderRg() {
    $('v-r').setAttribute('aria-pressed', view === 'region'); $('v-c').setAttribute('aria-pressed', view === 'city'); $('rg-h').textContent = view === 'region' ? 'Region' : 'City';
    const q = Q[qi], p = prevQ(q), src = view === 'region' ? J.agg.map(r => [r[0], r[1], r[2], r[3], r[4], r[5]]) : J.cities;
    const names = [...new Set(src.map(r => r[1]))], tot = src.filter(r => r[0] === q).reduce((s, r) => s + r[3], 0);
    const rows = names.map(n => { const a = src.filter(r => r[0] === q && r[1] === n), b = p ? src.filter(r => r[0] === p && r[1] === n) : [];
      const res = a.find(r => r[2] === 'Residential'); return {n, d: a.reduce((s, r) => s + r[3], 0), v: a.reduce((s, r) => s + r[4], 0), pd: p ? b.reduce((s, r) => s + r[3], 0) : null, m: res ? res[5] : null}; }).sort((x, y) => y.d - x.d);
    const mx = Math.max(...rows.map(r => r.d), 1), worst = rows.filter(r => r.pd).sort((x, y) => (x.d / x.pd) - (y.d / y.pd))[0];
    $('rg-k').innerHTML = kpis([[esc(rows[0].n), `most deals in ${ql(q)} · ${(rows[0].d / tot * 100).toFixed(0)}% of the total`], [f0(rows.length), view === 'region' ? 'regions' : 'cities shown'],
      worst ? [esc(worst.n), `largest fall vs ${ql(p)} · ${pct(worst.d / worst.pd - 1)}`, 'neg'] : ['–', 'no prior-year quarter'], [f0(tot), `deals ${view === 'region' ? 'in the Kingdom' : 'in these cities'}`]]);
    $('rg-t').innerHTML = rows.map(r => `<tr><td>${esc(r.n)}</td><td class="a num">${f0(r.d)}</td><td><span class="mini"><span style="width:${r.d / mx * 100}%"></span></span></td><td class="a num">${p ? f0(r.pd) : '–'}</td><td class="a num${r.pd && r.d < r.pd ? ' hot' : ''}">${r.pd ? pct(r.d / r.pd - 1) : '–'}</td><td class="a num">${f0(r.v)}</td><td class="a num">${f0(r.m)}</td></tr>`).join('');
    const s = $('rg-c'), W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const ry = Q.map(qq => miss(qq) ? null : sumQ(qq, r => r[1] === 'Riyadh')[0]), rest = Q.map((qq, i) => miss(qq) ? null : sumQ(qq)[0] - ry[i]);
    const ix = a => a.map(v => v == null ? null : v / a[0] * 100), A = ix(ry), B = ix(rest);
    const pl = 40, pr = 10, pt = 10, pb = 28, iw = W - pl - pr, ih = H - pt - pb, x = i => pl + iw * (i + .5) / Q.length, y = v => pt + ih - v / 140 * ih;
    let o = ''; for (let v = 0; v <= 140; v += 20) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="${v === 100 ? 'var(--soft)' : 'var(--line)'}"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${v}</text>`;
    [[A, 'var(--mag)'], [B, 'var(--seaInk)']].forEach(([a, c]) => { let seg = ''; a.forEach((v, i) => { if (v == null) { if (seg) o += `<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${seg}"/>`; seg = ''; } else seg += `${x(i)},${y(v)} `; });
      if (seg) o += `<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${seg}"/>`; a.forEach((v, i) => { if (v != null) o += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${c}"><title>${ql(Q[i])}: ${v.toFixed(0)}</title></circle>`; }); });
    Q.forEach((qq, i) => o += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="var(--soft)">${W < 560 ? qq.slice(2).replace('-', ' ') : ql(qq)}</text>`);
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
  }

  function renderRy() {
    const D = J.riyadh_districts, t24 = D.reduce((s, r) => s + r.d24, 0), t25 = D.reduce((s, r) => s + r.d25, 0), up = D.filter(r => r.d25 > r.d24);
    const b = J.bands, s24 = b.y2024.reduce((s, v) => s + v, 0), s25 = b.y2025.reduce((s, v) => s + v, 0);
    $('ry-k').innerHTML = kpis([[pct(t25 / t24 - 1), 'deals in the top 20 Riyadh districts', 'neg'], [up.length, `district${up.length === 1 ? '' : 's'} with more deals in 2025${up.length ? ': ' + esc(up.map(r => r.d).join(', ')) : ''}`],
      [pct(s25 / s24 - 1), 'residential deals, Kingdom, same quarters', 'neg'], [((b.y2025[0] + b.y2025[1]) / s25 * 100).toFixed(0) + '%', 'of 2025 residential deals under SAR 500k']]);
    const mx = Math.max(...D.map(r => Math.max(r.d24, r.d25)));
    $('ry-t').innerHTML = D.map(r => `<tr><td dir="auto">${esc(r.d)}</td><td class="a num">${f0(r.d24)}</td><td class="a num">${f0(r.d25)}</td><td><span class="dual"><span class="a24" style="width:${r.d24 / mx * 100}%"></span><span class="a25" style="width:${r.d25 / mx * 100}%"></span></span> <span class="tiny${r.d25 < r.d24 ? ' hot' : ''}">${pct(r.d25 / r.d24 - 1)}</span></td><td class="a num">${f0(r.m24)}</td><td class="a num">${f0(r.m25)}</td></tr>`).join('');
    const s = $('ry-c'), W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const pl = 44, pr = 6, pt = 10, pb = 30, iw = W - pl - pr, ih = H - pt - pb, gw = iw / b.labels.length, bw = Math.min(18, gw * .32), m2 = Math.max(...b.y2024, ...b.y2025) * 1.1, y = v => pt + ih - v / m2 * ih;
    let o = ''; for (let v = 0; v <= m2; v += 10000) o += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--soft)">${fk(v)}</text>`;
    b.labels.forEach((l, i) => { const cx = pl + gw * i + gw / 2;
      o += `<rect x="${cx - bw - 1}" y="${y(b.y2024[i])}" width="${bw}" height="${y(0) - y(b.y2024[i])}" fill="var(--soft)" rx="2"><title>${l}, 2024: ${f0(b.y2024[i])}</title></rect><rect x="${cx + 1}" y="${y(b.y2025[i])}" width="${bw}" height="${y(0) - y(b.y2025[i])}" fill="var(--seaInk)" rx="2"><title>${l}, 2025: ${f0(b.y2025[i])}</title></rect>
        <text x="${cx}" y="${H - 12}" text-anchor="middle" font-size="11" fill="var(--soft)">${W < 560 ? l.replace('Under ', '<').split('-')[0] : l}</text>`; });
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = o;
  }

  function renderDq() {
    $('dq-t').innerHTML = J.log.map((r, i) => `<tr class="${/^(Rows in|Deals kept|Deals used)/.test(r[0]) ? 'tot' : ''}"><td>${i + 1}</td><td>${esc(r[0])}</td><td class="a num${r[1] < 0 ? ' hot' : ''}">${r[1] < 0 ? '−' + f0(-r[1]) : f0(r[1])}</td></tr>`).join('');
  }

  function render() {
    el.querySelectorAll('#r-q .mbtn').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === qi));
    ({mk: renderMk, rg: renderRg, ry: renderRy, dq: renderDq})[page]();
  }
  const ro = new ResizeObserver(() => { if (page === 'mk') renderMk(); if (page === 'rg') renderRg(); if (page === 'ry') renderRy(); });
  ro.observe($('mk-c')); ro.observe($('rg-c')); ro.observe($('ry-c'));
  setPage('mk');
}
}
