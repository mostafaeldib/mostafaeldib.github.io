{
const BASE = window.SITE, AR = window.SITE_AR || {}, app = document.getElementById('app');
let LANG = 'en'; try { LANG = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'; } catch (e) {}
let S, P;
const merge = (a, b) => { if (b == null) return a; if (Array.isArray(b) || typeof b !== 'object' || a == null || typeof a !== 'object' || Array.isArray(a)) return b;
  const o = {...a}; for (const k of Object.keys(b)) o[k] = merge(a[k], b[k]); return o; };
function setup() {
  if (LANG === 'ar') {
    const ar = {...AR}; delete ar.projects; delete ar.tools;
    S = merge(BASE, ar); S.projects = BASE.projects.map(p => merge(p, (AR.projects || {})[p.id]));
  } else S = BASE;
  P = S.profile;
  const de = document.documentElement; de.lang = LANG; de.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  if (LANG === 'ar') { if (!document.getElementById('arfont')) { const l = document.createElement('link'); l.id = 'arfont'; l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap'; document.head.appendChild(l); }
    de.style.setProperty('--font', '"IBM Plex Sans Arabic","IBM Plex Sans"'); } else de.style.removeProperty('--font');
  document.title = LANG === 'ar' ? 'مصطفى الديب — ملف الأعمال' : 'Mostafa Eldib — Portfolio';
  const N = U[LANG].nav; document.querySelectorAll('[data-nav]').forEach(a => { const v = N[a.dataset.nav], tx = Array.isArray(v) ? v.join('') : v; a.dataset.text = tx; a.innerHTML = `<span class="nt">${Array.isArray(v) ? `${v[0]}<span class="me">${v[1]}</span>` : v}</span>`; });
  const lb = document.getElementById('lang'); if (lb) { lb.innerHTML = '<span class="lk" aria-hidden="true"></span><span class="lo" lang="en">EN</span><span class="lo" lang="ar">عربي</span>'; lb.dataset.cur = LANG; lb.dir = 'ltr'; lb.setAttribute('aria-label', LANG === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'); }
  const br = document.getElementById('brand'); if (br) br.firstChild.textContent = P.name;
  document.getElementById('foot').textContent = `© ${new Date().getFullYear()} ${P.name} · ${P.location} · ${t('foot')}`;
}
const U = {
  en: { nav: {work: 'Work', skills: 'Skills', about: 'About', contact: ['Contact', '.me']}, foot: 'Projects use sample or public data only.',
    prepared: 'Prepared by', locationL: 'Location', wp: 'Ref:', wpv: 'Portfolio 2026', reviewed: 'Reviewed by', you: 'you',
    work: 'Work', workSub: 'Each project uses sample or public data and shows the full method, with files you can open.', all: 'All', filterAria: 'Filter projects',
    skills: 'Skills', skillsSub: 'What I have done on the job, and where you can see it in this portfolio.', where: 'Where each skill shows up', skill: 'Skill',
    dlcv: 'Download CV', xlnote: 'Screenshots of the workbook · download it below to use the filters and formulas', xlsheets: 'Workbook sheets', wins: 'Results at work', about: 'About', edu: 'Education & certifications', langs: 'Languages', contact: 'Contact', email: 'Email', phone: 'Phone', ctaH: 'Let’s work together', ctaP: 'Email or call me directly, or connect on LinkedIn. Both CVs are one click away.', copy: 'Copy', copied: 'Copied ✓', cvs: 'Download CV', pdf: 'PDF', noContact: 'Contact details will be added here.',
    interactive: 'Interactive report', xlbadge: 'Excel workbook', openxl: 'Open project →', pbibadge: 'Power BI report', openpbi: 'Watch the report →', pbiwalk: 'Walkthrough', pbipages: 'Pages', pbichap: 'Chapters', pbinote: 'Recorded in Power BI Desktop', pbiplay: 'Play', pbipause: 'Pause', open: 'Open report →', back: '← All work', problem: 'The problem', data: 'The data', built: 'What I built', results: 'Results', files: 'Files', tools: 'Tools',
    dashNote: '', inProgress: 'In progress', preview: 'Preview',
    fig: ['Bank reconciliation · 31 Dec 2025 · SAR', 'Balance per bank', 'Outstanding payments', 'Deposits in transit', 'Adjusted bank', 'Balance per books', 'Bank fees not yet booked', 'Keying error', 'Adjusted books', 'RECONCILED', 'difference 0.00'] },
  ar: { nav: {work: 'المشاريع', skills: 'المهارات', about: 'نبذة', contact: ['تواصل', '.معي']}, foot: 'المشاريع تستخدم بيانات تجريبية أو عامة فقط.',
    prepared: 'إعداد', locationL: 'الموقع', wp: 'المرجع:', wpv: 'ملف الأعمال 2026', reviewed: 'مراجعة', you: 'أنت',
    work: 'المشاريع', workSub: 'كل مشروع يستخدم بيانات تجريبية أو عامة، ويعرض طريقة العمل كاملة مع ملفات يمكنك فتحها.', all: 'الكل', filterAria: 'تصفية المشاريع',
    skills: 'المهارات', skillsSub: 'ما قمت به فعليًا في العمل، وأين تراه في هذا الملف.', where: 'أين تظهر كل مهارة', skill: 'المهارة',
    dlcv: 'تحميل السيرة الذاتية', xlnote: 'صور من ملف Excel · حمّله من الأسفل لتستخدم الفلاتر والمعادلات', xlsheets: 'أوراق الملف', wins: 'نتائج من العمل', about: 'نبذة', edu: 'التعليم والشهادات', langs: 'اللغات', contact: 'تواصل', email: 'البريد الإلكتروني', phone: 'الجوال', ctaH: 'لنعمل معًا', ctaP: 'راسلني أو اتصل بي مباشرة، أو تواصل معي على LinkedIn. والسيرتان الذاتيتان بضغطة واحدة.', copy: 'نسخ', copied: 'تم النسخ ✓', cvs: 'تحميل السيرة الذاتية', pdf: 'PDF', noContact: 'ستُضاف بيانات التواصل هنا.',
    interactive: 'تقرير تفاعلي', xlbadge: 'ملف Excel', openxl: 'افتح المشروع ←', pbibadge: 'تقرير Power BI', openpbi: 'شاهد التقرير ←', pbiwalk: 'جولة بالفيديو', pbipages: 'الصفحات', pbichap: 'المحطات', pbinote: 'مسجّل من Power BI Desktop', pbiplay: 'تشغيل', pbipause: 'إيقاف', open: 'افتح التقرير ←', back: 'كل المشاريع →', problem: 'المشكلة', data: 'البيانات', built: 'ما الذي بنيته', results: 'النتائج', files: 'الملفات', tools: 'الأدوات',
    dashNote: 'التقرير التفاعلي باللغة الإنجليزية، كما هو معتاد في التقارير المالية.', inProgress: 'قيد التنفيذ', preview: 'معاينة',
    fig: ['التسوية البنكية · 31 ديسمبر 2025 · ريال', 'الرصيد حسب البنك', 'مدفوعات معلّقة', 'إيداعات في الطريق', 'رصيد البنك المعدّل', 'الرصيد حسب الدفاتر', 'رسوم بنكية لم تُقيَّد', 'خطأ إدخال', 'رصيد الدفاتر المعدّل', 'تمت التسوية', 'الفرق 0.00'] }
};
const t = k => U[LANG][k];
const tt = x => LANG === 'ar' && AR.tools && AR.tools[x] ? AR.tools[x] : x;
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const audLabel = id => ((S || BASE).audiences.find(a => a.id === id) || {}).label || id;
const sar = (v, d = 0) => (v < 0 ? '(' : '') + Math.abs(v).toLocaleString('en-US', {minimumFractionDigits: d, maximumFractionDigits: d}) + (v < 0 ? ')' : '');
let filter = 'all', view = '';
const FONTS = {powerbi:'Inter:wght@400;600;700;800', excel:'Source+Sans+3:wght@400;600;700;800', emerald:'Manrope:wght@400;600;700;800', slate:'IBM+Plex+Sans:wght@400;600;700', desert:'Tajawal:wght@400;500;700;800'};
function applySkin(k) {
  if (!FONTS[k]) { document.documentElement.removeAttribute('data-skin'); return; }
  document.documentElement.dataset.skin = k;
  if (!document.getElementById('skinfont')) { const l = document.createElement('link'); l.id = 'skinfont'; l.rel = 'stylesheet'; document.head.appendChild(l); }
  document.getElementById('skinfont').href = `https://fonts.googleapis.com/css2?family=${FONTS[k]}&display=swap`;
}
applySkin(BASE.theme);
window.applySkin = k => { applySkin(k); heroFig(); };

function contactLinks() {
  const I = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4.2-2 1.4a12 12 0 0 0 6.3 6.3l1.4-2 4.2 1.4v2.6a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0"/></svg>' };
  const tile = (ic, k, href, v, extra = '') => `<div class="ctile"><a href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}><span class="cic">${I[ic]}</span><span class="ctx"><b>${k}</b><span dir="ltr">${esc(v)}</span></span></a>${extra}</div>`;
  const out = [];
  if (P.email) out.push(tile('mail', t('email'), `mailto:${P.email}`, P.email, `<button class="ccopy" type="button" data-copy="${esc(P.email)}">${t('copy')}</button>`));
  if (P.phone) out.push(tile('phone', t('phone'), `tel:${P.phone.replace(/\s/g, '')}`, P.phone));
  if (P.linkedin) out.push(tile('link', 'LinkedIn', P.linkedin, P.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')));
  const cv = (P.cv || []).map((c, i) => `<a class="ccv${i ? ' alt' : ''}" href="${esc(BASE.profile.cv[i].href)}" download aria-label="${esc(t('cvs') + ': ' + c.label)} (PDF)"><span class="cpdf">${t('pdf')}</span><b>${esc(c.label)}</b><span class="carr" aria-hidden="true">↓</span></a>`).join('');
  if (!out.length) return `<span class="muted">${t('noContact')}</span>`;
  return `<div class="cta"><div class="cta-l"><span class="cta-k">${t('contact')}</span><h2 class="cta-h">${t('ctaH')}<i aria-hidden="true"></i></h2><p class="cta-p">${t('ctaP')}</p>
    <div class="ctiles">${out.join('')}</div></div>
    ${cv ? `<div class="cta-r"><span class="cta-k">${t('cvs')}</span>${cv}</div>` : ''}</div>`;
}

function coverSvg(c) {
  const W = 320, H = 112, pb = 16, ih = H - pb - 6, n = (c.values || c.labels).length, gw = W / n;
  const lab = c.labels.map((l, i) => `<text x="${gw * i + gw / 2}" y="${H - 3}" text-anchor="middle" class="cl">${esc(l)}</text>`).join('');
  const tl = i => esc((c.tips || c.labels)[i]);
  const fmt = v => c.unit === '$M' ? '$' + v.toFixed(2) + 'M' : c.unit === '★' ? v.toFixed(1) + ' ★' : c.unit === '%' ? v.toFixed(1) + '%' : Math.round(v).toLocaleString('en-US') + (c.unit === 'SAR k' ? 'k' : '');
  let o = '';
  if (c.chart === 'bars') {
    const mx = Math.max(...c.values.filter(v => v != null)), y = v => 6 + ih - v / mx * ih;
    c.values.forEach((v, i) => { const x = gw * i + gw * .18, w = gw * .64;
      o += v == null ? `<rect x="${x}" y="8" width="${w}" height="${ih - 2}" rx="3" class="gap"/><text x="${x + w / 2}" y="${6 + ih / 2}" text-anchor="middle" class="cl" transform="rotate(-90 ${x + w / 2} ${6 + ih / 2})">no file</text>`
        : `<rect x="${x}" y="${y(v)}" width="${w}" height="${6 + ih - y(v)}" rx="2" class="b${(c.neg || []).includes(i) ? ' neg' : i === n - 1 && !c.neg ? ' hi' : ''}" style="--d:${i * 40}ms" data-v="${tl(i)} · ${fmt(v)}"/>`; });
  } else if (c.chart === 'line') {
    const all = c.values.concat(c.threshold || []), lo = Math.min(...all) * .9, hi = Math.max(...all) * 1.04, y = v => 6 + ih - (v - lo) / (hi - lo) * ih, x = i => gw * i + gw / 2;
    const pts = c.values.map((v, i) => `${x(i)},${y(v)}`).join(' '), mi = c.values.indexOf(Math.min(...c.values));
    o += `<polygon points="${x(0)},${6 + ih} ${pts} ${x(n - 1)},${6 + ih}" class="area"/><polyline points="${pts}" class="ln"/>`;
    if (c.threshold) o += `<line x1="0" x2="${W}" y1="${y(c.threshold)}" y2="${y(c.threshold)}" class="thr"/>`;
    c.values.forEach((v, i) => o += `<circle cx="${x(i)}" cy="${y(v)}" r="${i === mi ? 5 : 3}" class="pt${i === mi ? ' lo' : ''}" data-v="${tl(i)} · ${fmt(v)}"/>`);
  } else if (c.chart === 'waterfall') {
    let run = 0; const bars = c.values.map((v, i) => { const t = i === 0 || i === n - 1, from = t ? 0 : run, to = t ? v : run + v; run = t ? v : run + v; return {v, from, to, t}; });
    const mx = Math.max(...bars.map(b => Math.max(b.from, b.to))) * 1.08, y = v => 6 + ih - v / mx * ih;
    bars.forEach((b, i) => { const x = gw * i + gw * .2, w = gw * .6, top = y(Math.max(b.from, b.to)), h = Math.max(2, Math.abs(y(b.from) - y(b.to)));
      o += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="2" class="${b.t ? 'b tot' : b.v < 0 ? 'b neg' : 'b'}" style="--d:${i * 50}ms" data-v="${esc(c.labels[i])} · ${b.v > 0 && !b.t ? '+' : ''}${fmt(b.v)}"/>`; });
  } else if (c.chart === 'multiline') {
    const all = c.series.flatMap(s => s[1]), lo = Math.min(...all) - 1, hi = Math.max(...all) + 1, y = v => 6 + ih - (v - lo) / (hi - lo) * ih, x = i => gw * i + gw / 2;
    o += `<line x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}" class="thr" style="stroke-dasharray:none;opacity:.35"/>`;
    c.series.slice().reverse().forEach(([nm, a], k) => { const first = k === c.series.length - 1;
      o += `<polyline points="${a.map((v, i) => `${x(i)},${y(v)}`).join(' ')}" class="${first ? 'ln' : 'ln mute'}"/>` + a.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="${first ? 3.5 : 2.5}" class="${first ? 'pt' : 'pt mute'}" data-v="${esc(nm)} ${esc(c.labels[i])} · ${fmt(v)}"/>`).join(''); });
  }
  return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}${lab}</svg>`;
}

function card(p) {
  const live = p.status === 'live', c = p.cover;
  const th = c ? `<div class="cover"><div class="ctop"><span class="cbadge">${t(p.pbi ? 'pbibadge' : p.shots ? 'xlbadge' : 'interactive')}</span><span class="cread" aria-live="polite">${esc(c.caption)}</span></div>
      <div class="ckpi"><b>${esc(c.kpi)}</b><span>${esc(c.kpiLabel)}</span></div>${coverSvg(c)}
      <div class="cstats">${(c.stats || []).map(([v, l]) => `<span><b>${esc(v)}</b> ${esc(l)}</span>`).join('')}</div>
      ${live ? `<span class="copen">${t(p.pbi ? 'openpbi' : p.shots ? 'openxl' : 'open')}</span>` : ''}</div>`
    : p.thumb ? `<div class="thumb"><img src="${esc(p.thumb)}" alt="Dashboard preview: ${esc(p.title)}" loading="lazy"></div>`
    : `<div class="thumb empty"><span>${live ? t('preview') : t('inProgress')}</span></div>`;
  const inner = `${th}<div class="cbody"><div class="aud">${p.audiences.map(audLabel).map(esc).join(' · ')}</div>
    <h3>${esc(p.title)}</h3><p class="muted small">${esc(p.summary)}</p>
    <div class="tags">${p.tools.map(x => `<span class="tag">${esc(tt(x))}</span>`).join('')}</div></div>`;
  return live ? `<a class="card" href="#${esc(p.id)}" data-id="${esc(p.id)}" data-aud="${esc(p.audiences.join(' '))}">${inner}</a>`
              : `<div class="card soon" data-id="${esc(p.id)}" data-aud="${esc(p.audiences.join(' '))}" aria-label="${esc(p.title)} (in progress)">${inner}</div>`;
}

function home() {
  const tools = [...new Set(S.projects.flatMap(p => p.tools))];
  app.innerHTML = `
  <section class="band" id="top"><div class="wrap">
    <div class="sheet">
      <div class="wphead"><span>${t('prepared')} <b>${esc(P.name)}</b></span><span>${t('locationL')} <b>${esc(P.location)}</b></span>
        <span>${t('wp')} <b>${t('wpv')}</b></span></div>
      <div class="hero">
        <div>
          <h1>${esc(P.name)}</h1>
          <div class="role">${esc(P.role)}</div>
          <p class="pitch">${esc(P.pitch)}</p>
          <div class="doors">${S.audiences.map(a => `<button class="btn${a.id === 'analysis' ? ' ghost' : ''}" data-door="${esc(a.id)}"><span>${esc(a.door)}</span> <span class="arr" aria-hidden="true">${LANG === 'ar' ? '←' : '→'}</span></button>`).join('')}<a class="btn ghost" href="cv/"><span>${t('dlcv')}</span> <span class="arr dn" aria-hidden="true">↓</span></a></div>
          <div class="facts">${P.facts.map(f => `<div><b>${esc(f.v)}</b><span>${esc(f.l)}</span></div>`).join('')}</div>
        </div>
        <div class="recfig" dir="ltr" role="img" aria-label="Bank reconciliation for December 2025: balance per bank and balance per books both adjust to the same figure, difference 0.00"><svg id="hero-svg"></svg></div>
      </div>
    </div>
    ${(P.wins || []).length ? `<div class="wins" aria-label="${t('wins')}"><h2 class="wtitle hc hc-wins">${t('wins')}</h2><div class="wgrid">${P.wins.map(w => `<div class="win"><b>${esc(w.v)}</b><span>${esc(w.l)}</span><em>${esc(w.w)}</em></div>`).join('')}</div></div>` : ''}
  </div></section>

  <section class="band" id="work"><div class="wrap">
    <div class="sechead"><div><h2 class="hc hc-work">${t('work')}</h2><p class="muted" style="margin-top:8px">${t('workSub')}</p></div>
      <div class="chips" role="group" aria-label="${t('filterAria')}">
        <button class="chip" data-f="all">${t('all')}</button>${S.audiences.map(a => `<button class="chip" data-f="${esc(a.id)}">${esc(a.label)}</button>`).join('')}
      </div></div>
    <p class="callout hide" id="aud-intro" style="margin:-4px 0 18px"></p>
    <div class="grid" id="grid">${S.projects.map(card).join('')}</div>
  </div></section>

  <section class="band" id="skills"><div class="wrap">
    <h2 class="hc hc-skills">${t('skills')}</h2><p class="muted" style="margin:8px 0 20px">${t('skillsSub')}</p>
    <div class="skills">${(S.skills || []).map(g => `<div class="sgroup" data-aud="${esc(g.aud)}"><h3>${esc(g.group)}</h3>${(g.subs || [{items: g.items}]).map(sb => `${sb.name ? `<h4>${esc(sb.name)}</h4>` : ''}<ul class="ticks">${sb.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('')}</div>`).join('')}</div>
    <h3 style="margin:34px 0 10px">${t('where')}</h3>
    <div class="scroll map-scroll"><table class="map"><thead><tr><th class="sk">${t('skill')}</th>${S.projects.map(p => `<th class="p">${esc(p.title.split(/[:،]/)[0])}</th>`).join('')}</tr></thead>
    <tbody>${tools.map(x => `<tr><td>${esc(tt(x))}</td>${S.projects.map(p => `<td class="t">${p.tools.includes(x) ? '✓' : ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  </div></section>

  <section class="band" id="about"><div class="wrap two">
    <div class="abt${P.photo ? '' : ' nophoto'}">${P.photo ? `<div class="abph"><img src="${esc(P.photo)}" alt="${esc(P.name)}" loading="lazy"></div>` : ''}<div><h2 class="hc hc-about">${t('about')}</h2>${(P.about || []).map(t => `<p style="margin-top:12px">${esc(t)}</p>`).join('')}</div></div>
    <div><ul class="tl">${P.experience.map(e => `<li><span class="w">${esc(e.when)}</span><div><b>${esc(e.what)}</b> · ${esc(e.where)}${e.note ? `<div class="muted small">${esc(e.note)}</div>` : ''}</div></li>`).join('')}</ul></div>
  </div></section>

  ${(P.education || []).length ? `<section class="band" id="education"><div class="wrap two">
    <div><h2 class="hc hc-edu">${t('edu')}</h2></div>
    <ul class="tl">${P.education.map(e => `<li><span class="w">${esc(e.when)}</span><div><b>${esc(e.what)}</b>${e.img ? ` <button type="button" class="tag certbtn" data-cert="${esc(e.img)}" data-ratio="${esc(e.ratio)}" data-title="${esc(e.what)}" aria-haspopup="dialog" aria-label="${esc(e.note)} — ${esc(e.what)}">${esc(e.note)}</button>` : e.note ? ` <span class="tag">${esc(e.note)}</span>` : ''}<div class="muted small">${esc(e.where)}</div></div></li>`).join('')}${(P.languages || []).length ? `<li class="lrow"><span class="w">${t('langs')}</span><div class="lgs">${P.languages.map(l => `<span><b>${esc(l.what)}</b> <span class="tag">${esc(l.level)}</span></span>`).join('')}</div></li>` : ''}</ul>
  </div></section>` : ''}

  <section class="band" id="contact"><div class="wrap">
    ${contactLinks()}
  </div></section>`;
  app.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.f)));
  app.querySelectorAll('[data-cert]').forEach(b => b.addEventListener('click', () => openCert(b)));
  app.querySelectorAll('[data-door]').forEach(b => b.addEventListener('click', () => { setFilter(b.dataset.door); document.getElementById('work').scrollIntoView(); }));
  setFilter(filter);
  app.querySelectorAll('.ccopy').forEach(b => b.addEventListener('click', async () => { const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); } catch (e) { const ta = document.createElement('textarea'); ta.value = v; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (_) {} ta.remove(); }
    b.textContent = t('copied'); b.classList.add('ok'); clearTimeout(b._t); b._t = setTimeout(() => { b.textContent = t('copy'); b.classList.remove('ok'); }, 1800); }));
  { const tb = app.querySelector('.map'), hd = document.querySelector('header.top');
    if (tb && hd) { const hh = () => document.documentElement.style.setProperty('--hh', hd.getBoundingClientRect().height + 'px');
      const st = () => { const th = tb.querySelector('thead th'); if (!th) return; const r = th.getBoundingClientRect(), t = tb.getBoundingClientRect(); tb.classList.toggle('stuck', t.top < r.top - 1); };
      hh(); st(); if (!window.__mapw) { window.__mapw = 1; addEventListener('resize', hh); }
      if (window.__mapst) removeEventListener('scroll', window.__mapst); window.__mapst = st; addEventListener('scroll', st, {passive: true}); const sc = tb.closest('.map-scroll'); const xs = () => { sc.classList.toggle('xs', Math.abs(sc.scrollLeft) > 2); sc.classList.toggle('ys', sc.scrollTop > 2); st(); }; sc.addEventListener('scroll', xs, {passive: true}); xs(); } }
  app.querySelectorAll('.cta,.sheet').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y', (e.clientY - r.top) + 'px'); }));
  heroFig();
  app.querySelectorAll('.cover').forEach(cv => {
    const rd = cv.querySelector('.cread'), base = rd.textContent;
    cv.querySelectorAll('[data-v]').forEach(m => { m.addEventListener('mouseenter', () => { rd.textContent = m.dataset.v; m.classList.add('on'); });
      m.addEventListener('mouseleave', () => { rd.textContent = base; m.classList.remove('on'); }); });
  });
  const reveal = () => app.querySelectorAll('.cover:not(.in)').forEach(c => { const r = c.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) c.classList.add('in'); });
  requestAnimationFrame(() => requestAnimationFrame(reveal));
  if (!window.__rv) addEventListener('scroll', () => window.__rv(), {passive: true}); window.__rv = reveal; setTimeout(() => app.querySelectorAll('.cover').forEach(c => c.classList.add('in')), 4000);
}

function setFilter(f) {
  filter = f;
  const a = S.audiences.find(x => x.id === f), grid = app.querySelector('#grid'), intro = app.querySelector('#aud-intro');
  if (intro) { intro.textContent = a ? a.intro || '' : ''; intro.classList.toggle('hide', !a); }
  if (grid) { const ord = a && a.order ? a.order : S.projects.map(p => p.id);
    [...grid.children].sort((x, y) => { const i = ord.indexOf(x.dataset.id), j = ord.indexOf(y.dataset.id); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }).forEach(c => grid.appendChild(c)); }
  app.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
  app.querySelectorAll('#grid .card').forEach(c => c.classList.toggle('hide', f !== 'all' && !c.dataset.aud.split(' ').includes(f)));
  app.querySelectorAll('.sgroup').forEach(g => g.classList.toggle('on', f !== 'all' && (g.dataset.aud === f || g.dataset.aud === 'both')));
}

let heroRO;
function heroFig() {
  const s = document.getElementById('hero-svg'), D = window.DATA_BANKREC;
  if (!s || !D) return;
  const m = D.months[D.months.length - 1];
  const draw = () => {
    const W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const F = t('fig'), narrow = W < 420, fs = narrow ? 12 : 14, x0 = 8, xr = W - 8;
    const rows = [
      [F[1], m.bank, 'b'], [F[2], m.oc, ''], [F[3], m.dit, ''], [F[4], m.adj_bank, 't'],
      null,
      [F[5], m.book, 'b'], [F[6], m.unrec, ''], [F[7], m.err, ''], [F[8], m.adj_book, 't']];
    const lh = Math.min(30, (H - 110) / rows.length);
    let y = 34, out = `<text x="${x0}" y="20" font-size="${fs}" font-weight="700" fill="var(--soft)">${F[0]}</text>`;
    rows.forEach(r => {
      if (!r) { y += lh * .5; return; }
      const [l, v, k] = r, yy = y + lh * .65;
      if (k === 't') out += `<line x1="${xr - 150}" x2="${xr}" y1="${y + 2}" y2="${y + 2}" stroke="var(--ink)"/>`;
      out += `<text x="${x0 + 22}" y="${yy}" font-size="${fs}" font-weight="${k ? 800 : 400}" fill="var(--ink)">${l}</text>
        <text x="${xr}" y="${yy}" font-size="${fs}" text-anchor="end" font-weight="${k ? 800 : 400}" fill="var(--ink)" style="font-variant-numeric:tabular-nums">${sar(v, 2)}</text>
        <text x="${x0}" y="${yy}" font-size="${fs + 2}" font-weight="800" fill="var(--tick)">${k === 't' ? 'F' : '✓'}</text>`;
      if (k === 't') out += `<line x1="${xr - 150}" x2="${xr}" y1="${y + lh - 1}" y2="${y + lh - 1}" stroke="var(--ink)"/><line x1="${xr - 150}" x2="${xr}" y1="${y + lh + 2}" y2="${y + lh + 2}" stroke="var(--ink)"/>`;
      y += lh;
    });
    const sw = narrow ? 150 : 188, sx = Math.max(x0, W - sw - 30), sy = y + 40;
    out += `<g id="stamp" style="transform-origin:${sx + sw / 2}px ${sy}px;transform:rotate(-8deg);animation:stampin .5s .3s both">
      <rect x="${sx}" y="${sy - 26}" width="${sw}" height="${narrow ? 42 : 50}" rx="6" fill="none" stroke="var(--mag)" stroke-width="3"/>
      <text x="${sx + sw / 2}" y="${sy - 4}" text-anchor="middle" font-size="${narrow ? 15 : 19}" font-weight="800" fill="var(--mag)" letter-spacing="${LANG === 'ar' ? 0 : 1}">${F[9]}</text>
      <text x="${sx + sw / 2}" y="${sy + (narrow ? 12 : 16)}" text-anchor="middle" font-size="${narrow ? 11 : 13}" font-weight="700" fill="var(--mag)">${F[10]}</text></g>`;
    s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = out;
  };
  heroRO?.disconnect(); heroRO = new ResizeObserver(draw); heroRO.observe(s);
}

function project(p) {
  app.innerHTML = `
  <section class="band"><div class="wrap">
    <a class="back" href="#work"><span class="arr" aria-hidden="true">${LANG === 'ar' ? '→' : '←'}</span><span class="bl">${t('back').replace(/[←→]/g, '').trim()}</span></a>
    <div class="cs-head"><div class="aud">${p.audiences.map(audLabel).map(esc).join(' · ')}</div><h1>${esc(p.title)}</h1><p class="pitch">${esc(p.summary)}</p></div>
    <div class="metrics">${(p.metrics || []).map(m => `<div><b>${esc(m.v)}</b><span>${esc(m.l)}</span></div>`).join('')}</div>
  </div></section>
  ${p.dashboard ? `<section class="band" style="padding-top:0"><div class="wrap"><div class="dash" id="dash" dir="${LANG === 'ar' ? 'rtl' : 'ltr'}" lang="${LANG}"></div>
    <p class="tiny muted" style="margin-top:8px">${esc(p.dataNote || '')}</p></div></section>` : ''}
  ${p.pbi ? pbiSection(p) : ''}
  ${p.shots ? `<section class="band" style="padding-top:0"><div class="wrap"><div class="xl" id="xl">
    <div class="xlbar"><span class="xlic">X</span><b>${esc(BASE.projects.find(q => q.id === p.id).files[0].href.split('/').pop())}</b><span class="muted small">${t('xlnote')}</span></div>
    <figure class="xlview"><img id="xl-img" alt="" src="${esc(BASE.projects.find(q => q.id === p.id).shots[0].src)}"><figcaption id="xl-cap" class="small muted">${esc(p.shots[0].caption)}</figcaption></figure>
    <div class="xltabs" role="tablist" aria-label="${t('xlsheets')}">${p.shots.map((x, i) => `<button role="tab" class="xltab" data-i="${i}" aria-selected="${i === 0}">${esc(x.sheet)}</button>`).join('')}</div>
  </div><p class="tiny muted" style="margin-top:8px">${esc(p.dataNote || '')}</p></div></section>` : ''}
  <section class="band" style="padding-top:0"><div class="wrap cs-grid">
    <div><h3>${t('problem')}</h3><p>${esc(p.problem)}</p><h3 style="margin-top:22px">${t('data')}</h3><p>${esc(p.data)}</p></div>
    <div><h3>${t('built')}</h3><ol class="steps">${(p.approach || []).map(a => `<li>${esc(a)}</li>`).join('')}</ol></div>
    <div><h3>${t('results')}</h3><ul class="ticks">${(p.results || []).map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>
    <div><h3>${t('files')}</h3><div class="files">${(p.files || []).map((f, i) => `<a href="${esc(BASE.projects.find(q => q.id === p.id).files[i].href)}"><b>${esc(f.label)}</b><span class="muted small">${esc(f.note)}</span></a>`).join('')}</div>
      <h3 style="margin-top:22px">${t('tools')}</h3><div class="tags">${p.tools.map(x => `<span class="tag">${esc(tt(x))}</span>`).join('')}</div></div>
  </div></section>`;
  if (p.shots) { const B = BASE.projects.find(q => q.id === p.id).shots, img = document.getElementById('xl-img'), cap = document.getElementById('xl-cap');
    const pick = i => { img.src = B[i].src; img.alt = p.shots[i].caption; cap.textContent = p.shots[i].caption; document.querySelectorAll('.xltab').forEach(b => b.setAttribute('aria-selected', +b.dataset.i === i)); };
    document.querySelectorAll('.xltab').forEach(b => b.addEventListener('click', () => pick(+b.dataset.i))); pick(0); }
  if (window.__pbio) { window.__pbio.disconnect(); window.__pbio = null; }
  if (p.pbi) pbiWire(p);
  if (window.__dmo) { window.__dmo.disconnect(); window.__dmo = null; }
  const dash = document.getElementById('dash');
  if (p.dashboard && window.DASH && window.DASH[p.dashboard]) { window.DASH[p.dashboard](dash); if (LANG === 'ar' && window.DASH_AR) window.__dmo = window.DASH_AR(dash); }
  window.scrollTo(0, 0);
}

const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function pbiSection(p) {
  const B = BASE.projects.find(q => q.id === p.id).pbi, rtl = LANG === 'ar';
  return `<section class="band" style="padding-top:0"><div class="wrap"><div class="pbi" id="pbi" data-mode="walk">
    <div class="pbibar" dir="ltr"><span class="pbic" aria-hidden="true"><i></i><i></i><i></i></span><b>${esc(B.file)}</b><span class="pbisub" dir="auto">${t('pbinote')}</span>
      <div class="pbimode" role="tablist" dir="${rtl ? 'rtl' : 'ltr'}"><button role="tab" data-m="walk" aria-selected="true">${t('pbiwalk')}</button><button role="tab" data-m="pages" aria-selected="false">${t('pbipages')}</button></div></div>
    <div class="pbibody">
      <div class="pbistage">
        <div class="pbiscreen" data-v>
          <video id="pbi-v" src="${esc(B.video)}" poster="${esc(B.poster)}" muted loop playsinline preload="metadata" aria-label="${esc(p.title)}"></video>
          <button class="pbibig" id="pbi-big" aria-label="${t('pbiplay')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>
          <div class="pbictl" dir="ltr"><button class="pbipp" id="pbi-pp" aria-label="${t('pbipause')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pa" d="M7 5h4v14H7zM13 5h4v14h-4z"/><path class="i-pl" d="M8 5v14l11-7z"/></svg></button>
            <div class="pbitrack" id="pbi-track" role="slider" tabindex="0" aria-label="${t('pbiwalk')}" aria-valuemin="0" aria-valuemax="92" aria-valuenow="0"><span class="pbifill" id="pbi-fill"></span>${B.chapters.map(c => `<i class="pbitick" style="left:${c.t / 92.7 * 100}%"></i>`).join('')}</div>
            <span class="pbitime" id="pbi-time">0:00</span></div>
        </div>
        <figure class="pbiscreen pbipage" data-p hidden><img id="pbi-img" alt="" src="${esc(B.pages[0].src)}"><figcaption id="pbi-cap">${esc(p.pbi.pages[0].caption)}</figcaption></figure>
      </div>
      <ol class="pbilist" data-v aria-label="${t('pbichap')}">${p.pbi.chapters.map((c, i) => `<li><button class="pbich" data-i="${i}"><span class="pbit">${mmss(B.chapters[i].t)}</span><b>${esc(c.title)}</b><span class="pbin">${esc(c.note)}</span><span class="pbiprog"><span></span></span></button></li>`).join('')}</ol>
      <ol class="pbilist" data-p hidden aria-label="${t('pbipages')}">${p.pbi.pages.map((x, i) => `<li><button class="pbipg" data-i="${i}" aria-selected="${i === 0}"><img src="${esc(B.pages[i].src)}" alt="" loading="lazy"><b>${esc(x.name)}</b></button></li>`).join('')}</ol>
    </div></div>
    <p class="tiny muted" style="margin-top:8px">${esc(p.dataNote || '')}</p></div></section>`;
}
function pbiWire(p) {
  const B = BASE.projects.find(q => q.id === p.id).pbi, root = document.getElementById('pbi'), v = document.getElementById('pbi-v');
  const ch = [...root.querySelectorAll('.pbich')], fill = document.getElementById('pbi-fill'), time = document.getElementById('pbi-time'), track = document.getElementById('pbi-track');
  const T = B.chapters.map(c => c.t), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let user = false;
  const sync = () => { const d = v.duration || 92.7, c = v.currentTime; fill.style.width = (c / d * 100) + '%'; time.textContent = mmss(c); track.setAttribute('aria-valuenow', Math.round(c));
    let k = 0; T.forEach((x, i) => { if (c >= x) k = i; });
    ch.forEach((b, i) => { b.classList.toggle('on', i === k); b.classList.toggle('done', i < k);
      const end = T[i + 1] ?? d; b.querySelector('.pbiprog span').style.width = i === k ? Math.min(100, (c - T[i]) / (end - T[i]) * 100) + '%' : '0'; }); };
  const state = () => root.classList.toggle('playing', !v.paused);
  const play = () => { const r = v.play(); if (r && r.catch) r.catch(() => {}); };
  v.addEventListener('timeupdate', sync); v.addEventListener('play', state); v.addEventListener('pause', state); v.addEventListener('loadedmetadata', sync);
  document.getElementById('pbi-big').addEventListener('click', () => { user = true; play(); });
  document.getElementById('pbi-pp').addEventListener('click', () => { user = true; v.paused ? play() : v.pause(); });
  v.addEventListener('click', () => { user = true; v.paused ? play() : v.pause(); });
  ch.forEach((b, i) => b.addEventListener('click', () => { user = true; v.currentTime = T[i] + .05; sync(); play(); }));
  const seek = e => { const r = track.getBoundingClientRect(); v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (v.duration || 92.7); sync(); };
  track.addEventListener('pointerdown', e => { user = true; seek(e); track.setPointerCapture(e.pointerId); const mv = ev => seek(ev), up = () => { track.removeEventListener('pointermove', mv); track.removeEventListener('pointerup', up); }; track.addEventListener('pointermove', mv); track.addEventListener('pointerup', up); });
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); v.currentTime = Math.max(0, v.currentTime + (e.key === 'ArrowRight' ? 5 : -5)); sync(); } });
  if (!calm && 'IntersectionObserver' in window) { window.__pbio = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!user && root.dataset.mode === 'walk') play(); } else if (!v.paused) v.pause(); }, {threshold: .45}); window.__pbio.observe(v); }
  const img = document.getElementById('pbi-img'), cap = document.getElementById('pbi-cap'), pg = [...root.querySelectorAll('.pbipg')];
  const pick = i => { img.src = B.pages[i].src; img.alt = p.pbi.pages[i].caption; cap.textContent = p.pbi.pages[i].caption; pg.forEach(b => b.setAttribute('aria-selected', +b.dataset.i === i)); };
  pg.forEach(b => b.addEventListener('click', () => pick(+b.dataset.i)));
  root.querySelectorAll('.pbimode button').forEach(b => b.addEventListener('click', () => { const m = b.dataset.m; root.dataset.mode = m;
    root.querySelectorAll('.pbimode button').forEach(x => x.setAttribute('aria-selected', x === b));
    root.querySelectorAll('[data-v]').forEach(e => e.hidden = m !== 'walk'); root.querySelectorAll('[data-p]').forEach(e => e.hidden = m !== 'pages');
    if (m === 'pages') v.pause(); else play(); }));
  sync();
}

function openCert(b) {
  const d = document.createElement('dialog'), x = LANG === 'ar' ? 'إغلاق' : 'Close';
  d.className = 'certdlg'; d.setAttribute('aria-label', b.dataset.title);
  d.innerHTML = `<div class="certbar"><b>${esc(b.dataset.title)}</b><button type="button" class="certx" aria-label="${x}">✕</button></div><img src="${esc(b.dataset.cert)}" alt="${esc(b.dataset.title)}" style="aspect-ratio:${esc(b.dataset.ratio)};--r:${esc(b.dataset.ratio)}">`;
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('.certx')) d.close(); });
  const shut = () => d.close(); window.addEventListener('hashchange', shut);
  d.addEventListener('close', () => { window.removeEventListener('hashchange', shut); document.documentElement.style.overflow = ''; d.remove(); b.focus({preventScroll: true}); });
  document.body.appendChild(d); document.documentElement.style.overflow = 'hidden'; d.showModal();
}

function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const p = S.projects.find(x => x.id === h && x.status === 'live');
  if (p) { view = p.id; project(p); return; }
  if (view !== 'home') { view = 'home'; home(); }
  const el = h && document.getElementById(h);
  if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
}
setup();
document.getElementById('lang')?.addEventListener('click', () => { LANG = LANG === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('lang', LANG); } catch (e) {} setup(); view = ''; route(); });
window.addEventListener('hashchange', route);
route();
}
