/* Experimental: a field of finance & code symbols revealed around the mouse on the page background.
   Sharp near the cursor, fading with distance. Remove this file and its <script> tag to turn it off. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const FINE = matchMedia('(pointer:fine)').matches;
  const G = '01234567890123456789'.split('').concat(['%', '=', '+', '−', '×', '÷', 'Σ', 'Δ', '∑', '≈', '{', '}', '( )', '[ ]', 'Dr', 'Cr', 'SAR', 'VAT', 'P&L', 'KPI', 'ROI', 'DSO', 'fx', '=SUM', 'IF', 'SQL', 'BI', '0.00', '✓', '#', '→', '%Δ', '.xlsx', '1,000', 'ΣΔ']);
  const CELL = 32, R = 160, MAXA = 0.45, HC = 14, RH = 13;
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:0';
  document.body.prepend(cv);
  ['app', 'foot'].forEach(id => { const e = document.getElementById(id); if (e) { e.style.position = 'relative'; e.style.zIndex = '1'; } });
  // the sticky header gets its own canvas behind its links, drawn from the same symbol grid so the circle runs on seamlessly
  const hdr = document.querySelector('header.top'); let hc = null, hx = null, hw = 0, hh = 0;
  if (hdr) {
    hc = document.createElement('canvas'); hc.setAttribute('aria-hidden', 'true');
    hc.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
    hdr.prepend(hc); hx = hc.getContext('2d');
    const w = hdr.querySelector('.wrap'); if (w) { w.style.position = 'relative'; w.style.zIndex = '1'; }
  }
  const ft = document.querySelector('footer'); if (ft) { ft.style.position = 'relative'; ft.style.zIndex = '1'; }
  const cx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, cols = 0, rows = 0, cells = [], mx = -999, my = -999, tx = -999, ty = -999, vis = 0, want = 0, raf = 0;
  const pick = () => G[(Math.random() * G.length) | 0];
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / CELL) + 1; rows = Math.ceil(H / CELL) + 1;
    if (hc) { const b = hdr.getBoundingClientRect(); hw = b.width; hh = b.height; hc.width = hw * dpr; hc.height = hh * dpr; hx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    cells = Array.from({length: cols * rows}, () => ({g: pick(), t: Math.random() < .14}));
  }
  const css = getComputedStyle(document.documentElement);
  const ink = () => (css.getPropertyValue('--ink').trim() || '#1f2933');
  const teal = () => (css.getPropertyValue('--seaInk').trim() || '#0e7c7b');
  // figures hang down from the hero card's bottom edge to behind the "Results at work" cards, heavy to light until they fade out.
  // Drawn once onto a canvas that sits inside the page, so it scrolls with the card (no redraw, no jitter on phones).
  let HK = '', HM = new Map(), dc = null, dpend = 0;
  function drip() {
    dpend = 0;
    const app = document.getElementById('app'), el = document.querySelector('.sheet');
    if (!el || !app) { if (dc) { dc.remove(); dc = null; } return; }
    const ab = app.getBoundingClientRect(), b = el.getBoundingClientRect(), wg = document.querySelector('.wins .wgrid'), wt = document.querySelector('.wins .wtitle');
    const end = wg ? wg.getBoundingClientRect().bottom : b.bottom + 260, span = Math.max(0, end - b.bottom), w = b.width;
    if (!w || !span) return;
    if (!dc || !app.contains(dc)) { dc = document.createElement('canvas'); dc.setAttribute('aria-hidden', 'true'); dc.style.cssText = 'position:absolute;pointer-events:none;z-index:-1'; app.prepend(dc); }
    const d = Math.min(2, devicePixelRatio || 1);
    Object.assign(dc.style, {left: (b.left - ab.left) + 'px', top: (b.bottom - ab.top) + 'px', width: w + 'px', height: span + 'px'});
    dc.width = Math.round(w * d); dc.height = Math.round(span * d);
    const g = dc.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, span);
    const key = `${Math.round(w)}`; if (key !== HK) { HK = key; HM = new Map(); }
    const cs = getComputedStyle(el), col = cs.backgroundColor, red = cs.getPropertyValue('--mag').trim() || '#ff9d96';
    const tt = wt ? wt.getBoundingClientRect() : null, ncol = Math.floor(w / HC), nrow = Math.ceil(span / RH);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < ncol; i++) {
      let C = HM.get(i); if (!C) { C = {L: .25 + Math.pow(Math.random(), .7) * .75, red: Math.random() < .33, g: [], r: []}; HM.set(i, C); }
      const x = i * HC + HC / 2;
      for (let j = 0; j < nrow; j++) {
        if (C.g[j] === undefined) { C.g[j] = Math.random() < .88 ? G[(Math.random() * 20) | 0] : pick(); C.r[j] = Math.random(); }
        const t = (j * RH + RH / 2) / span; if (t > C.L) break;
        const f = 1 - t / C.L; if (C.r[j] > .12 + .6 * f) continue;
        const y = j * RH + RH / 2 + 2, vx = b.left + x, vy = b.bottom + y;
        if (tt && vy > tt.top - 6 && vy < tt.bottom + 6 && vx > tt.left - 6 && vx < tt.right + 6) continue;
        g.fillStyle = C.red ? red : col; g.globalAlpha = Math.pow(f, 1.3) * .95;
        g.font = `${f > .6 ? 700 : 600} ${(C.g[j].length > 2 ? 7 : 8) + 4 * f}px "IBM Plex Mono", ui-monospace, Menlo, monospace`;
        g.fillText(C.g[j], x, y);
      }
    }
  }
  const redrip = () => { if (!dpend) dpend = requestAnimationFrame(drip); };
  let lastW = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; redrip(); } });
  addEventListener('hashchange', () => setTimeout(redrip, 60));
  addEventListener('load', redrip);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redrip);
  { const app = document.getElementById('app'); if (app && 'MutationObserver' in window) new MutationObserver(m => { if (m.some(r => [...r.addedNodes].some(n => n !== dc))) redrip(); }).observe(app, {childList: true}); }
  setTimeout(redrip, 300);
  function frame() {
    raf = 0;
    mx += (tx - mx) * .25; my += (ty - my) * .25; vis += (want - vis) * .12;
    cx.clearRect(0, 0, W, H); if (hx) hx.clearRect(0, 0, hw, hh);
    const hb = hdr ? hdr.getBoundingClientRect() : null;
    if (hb && (hb.width !== hw || hb.height !== hh)) size();
    const A = new Map(), put = (i, a, k) => { const o = A.get(i); if (!o || o[0] < a) A.set(i, [a, Math.max(k, o ? o[1] : 0)]); };
    if (vis > .01) {
      const c0 = Math.max(0, Math.floor((mx - R) / CELL)), c1 = Math.min(cols - 1, Math.ceil((mx + R) / CELL));
      const r0 = Math.max(0, Math.floor((my - R) / CELL)), r1 = Math.min(rows - 1, Math.ceil((my + R) / CELL));
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
        const x = c * CELL + CELL / 2, y = r * CELL + CELL / 2, d = Math.hypot(x - mx, y - my);
        if (d > R) continue;
        const k = 1 - d / R; put(r * cols + c, MAXA * k * k * vis, k);
      }
    }
    if (A.size) {
      const I = ink(), T = teal();
      for (const g of [cx, hx]) if (g) { g.textAlign = 'center'; g.textBaseline = 'middle'; }
      for (const [i, [a, k]] of A) {
        const c = i % cols, r = (i / cols) | 0, x = c * CELL + CELL / 2, y = r * CELL + CELL / 2, cell = cells[i];
        if (Math.random() < .015 * k) cell.g = pick();
        const col = cell.t ? T : I;
        const f = `${cell.g.length > 2 ? 600 : 500} ${(cell.g.length > 3 ? 8 : cell.g.length > 2 ? 9 : 11) + 5 * k}px "IBM Plex Mono", ui-monospace, Menlo, monospace`;
        cx.globalAlpha = a; cx.fillStyle = col; cx.font = f; cx.fillText(cell.g, x, y);
        if (hx && y > hb.top - 12 && y < hb.bottom + 12) { hx.globalAlpha = a * .8; hx.fillStyle = col; hx.font = f; hx.fillText(cell.g, x - hb.left, y - hb.top); }
      }
      cx.globalAlpha = 1; if (hx) hx.globalAlpha = 1;
    }
    if (Math.abs(tx - mx) > .3 || Math.abs(ty - my) > .3 || Math.abs(want - vis) > .01 || want) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  function overBg(el) {
    // only on the plain page background, not over cards, the hero sheet, reports or text blocks with their own surface
    if (el?.closest?.('header.top')) return !el.closest('#lang');
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      if (e.matches?.('a') && !e.closest('header.top')) return false;
      if (e.matches?.('.sheet,.card,.dash,.win,.metrics div,.xl,.cta,.pbi,#splash,select,button,input,table,img,svg,.cover')) return false;
    }
    return true;
  }
  if (FINE) addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; if (mx < -900) { mx = tx; my = ty; } want = overBg(e.target) ? 1 : 0; kick(); }, {passive: true});
  addEventListener('pointerleave', () => { want = 0; kick(); });
  document.addEventListener('mouseleave', () => { want = 0; kick(); });
  addEventListener('scroll', kick, {passive: true});
  addEventListener('resize', () => { size(); kick(); });
  addEventListener('hashchange', () => setTimeout(kick, 50));
  document.addEventListener('visibilitychange', kick);
  size(); setTimeout(kick, 300);
})();
