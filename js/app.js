import { AV, CIRCLES, GRP, GURU, KH, OPEN, NITYA, TITHI, MV, PRESETS, PUJA, TEACH } from './content.js';
import { deva } from './deva.js';

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const LS = {
  get(k, d) { try { const v = localStorage.getItem('sricakra:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('sricakra:' + k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2200); }
const COL = { White: '#f3ede2', Blue: '#4d78d8', Red: '#d9412e', Green: '#3aa065', Yellow: '#e9c53b', Golden: '#e3b45c', Gold: '#e3b45c', Black: '#151515', Pink: '#e78fb3', Orange: '#e8892f' };
const swatch = (c) => COL[String(c || '').split('/')[0]] || 'transparent';

let DEVIS = [];
const byAv = (av, grp) => DEVIS.filter((d) => d.av === av && (!grp || d.grp === grp));
const short = (a) => a.body.replace(' Cakra', '');
const MEDIT = TEACH.find((t) => t[1] === 'Meditation on a Devī');

/* ---------- routing ---------- */
const VIEWS = { khadgamala: 'Rising through her body', meru: 'The Meru', puja: 'Guided worship', japa: 'Mantra counter', learn: 'Teachings' };
function route() {
  const v = location.hash.slice(1) in VIEWS ? location.hash.slice(1) : 'khadgamala';
  $$('.view').forEach((s) => (s.hidden = s.id !== 'v-' + v));
  $$('.tabs a').forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === '#' + v ? 'page' : 'false'));
  $('#sub').textContent = VIEWS[v];
  if (v === 'meru') initMeru();
  if (v === 'learn') renderToday();
  scrollTo(0, 0);
}

/* ---------- settings; Sanskrit in Devanagari, IAST or both ---------- */
const S = Object.assign({ learn: false, script: 'both', view: 'form', full: false }, LS.get('khset', {}));
const ssave = () => LS.set('khset', S);
const MET = new Set(LS.get('met', []));   // names met in Learn mode, as "section.item"
const nm = (t) => S.script === 'iast' ? `<b>${esc(t)}</b>` : `<b class="dev" lang="sa">${esc(deva(t))}</b>${S.script === 'both' ? `<small>${esc(t)}</small>` : ''}`;   // stacked, in .nm
const nmi = (t) => S.script === 'iast' ? `<i>${esc(t)}</i>` : `<span class="dev" lang="sa">${esc(deva(t))}</span>${S.script === 'both' ? ` <i>${esc(t)}</i>` : ''}`;   // inline
const verse = (t, c = 'verse') => (S.script !== 'iast' ? `<p class="${c} dev" lang="sa">${esc(deva(t))}</p>` : '') + (S.script !== 'deva' ? `<p class="${c}">${esc(t)}</p>` : '');

/* ---------- as the book shows her: her form, the Devī's body, her place ---------- */
// Tiles come from one sprite per group (tools/extract_forms.py); percentages keep them right at any size.
const tile = (f, [x, y], w, h) => `background-image:url(${f.src});background-size:${f.w / w * 100}% ${f.h / h * 100}%;background-position:${f.w > w ? x / (f.w - w) * 100 : 0}% ${f.h > h ? y / (f.h - h) * 100 : 0}%`;
// her form: the book's drawing, the book's close-up of her mūrti in the circle and, where the blog has one, the whole mūrti
// (tools/blog_murtis.py), shown when the form is tapped; murti() fetches that photograph only once it is asked for.
const formHTML = (d) => `<i class="fd" style="${tile(d.form, d.form.d, 480, 640)}"></i>${d.murti ? `<i class="fm" data-src="${d.murti}"></i>` : ''}<i class="fp" style="${tile(d.form, d.form.p, 240, 240)}"></i>`;
const murti = (el) => el.querySelectorAll('.fm[data-src]').forEach((m) => { m.style.backgroundImage = `url("${m.dataset.src}")`; delete m.dataset.src; });

// The Devī's body, part by part, as the book draws it (tools/extract_forms.py): tiles 1–9 of body.webp are the nine
// āvaraṇas, from her feet in the bhūpura to Śrī Śrī Mahābhaṭṭārikā at the sahasrāra; tile 10 is the bindu's own
// page, an empty circle. Each devī's sprite also holds her placement diagram (form.g): that part of the body inside
// her āvaraṇa, with her seat marked. avFig: the large diagram of an āvaraṇa's table page, with every devī's mūrti.
const BODYPIC = { src: 'assets/forms/body.webp', w: 1500, h: 600 };
const pic = (style, label) => `<div class="bpic"><i style="${style}"></i>${label ? `<b>${esc(label)}</b>` : ''}</div>`;
const bodyHTML = (k, label = '') => pic(tile(BODYPIC, [(k - 1) % 5 * 300, Math.floor((k - 1) / 5) * 300], 300, 300), label);
const diagHTML = (d) => pic(tile(d.form, d.form.g, 300, 300));
const avFig = (k) => `<figure class="bookfig"><img src="assets/av/${k}.webp" alt="The book’s diagram of āvaraṇa ${k}: the Devī’s ${AV[k - 1].body.toLowerCase()} within the ${AV[k - 1].desc.toLowerCase()}, with the mūrti of each of its devīs" loading="lazy">
  <figcaption>The ${AV[k - 1].name} Cakra as the book draws it, p. ${AV[k - 1].pages[0] + 1}</figcaption></figure>`;

// her page, laid out as the book lays it out. STEP: the level of this Meru's square each group of āvaraṇa 1 goes round
// (tools/place_devis.py); the book draws them on one line, and at each gate a siddhi and a mudrā share a point.
const STEP = { siddhi: 'lowest', matrka: 'middle', mudra: 'top' }, WALL = { siddhi: 'first', matrka: 'second', mudra: 'third' };
// Guruji's practical worship of an aṣṭa mātṛkā: what she is worshipped for, her abhiṣeka mantra, how to offer it
const matrHTML = (n) => { const [w, m] = GURU.m[n], mt = `oṁ aiṁ hrīṁ śrīṁ aṁ āṁ sauḥ ${m} namaḥ`;
  return `<h3>Guruji’s practical worship</h3><blockquote><p>${w}</p><cite>Guruji · <a href="${GURU.matr}" target="_blank" rel="noopener">Aṣṭa Mātṛkās in the Śrīcakra and Their Practical Worship</a></cite></blockquote>
    ${verse(mt, 'mantra')}<p class="muted">“${GURU.matrDo}”</p><div class="row"><button data-chant="${mt}">Chant it 108 times</button></div>`; };
function pageHTML(d) {
  const a = AV[d.av - 1], g = byAv(d.av, d.grp), k = g.indexOf(d) + 1;
  const gen = [['Colour', d.color && `<i class="sw" style="background:${swatch(d.color)}"></i>${esc(d.color)}`], ['Heads', d.heads], ['Hands', d.hands],
    ['Seat', d.seat && esc(d.seat)], ['Cover', d.cover && esc(d.cover)], ['Abhiṣeka mūrti', d.abhi == null ? null : d.abhi ? 'Yes' : 'No']].filter((x) => x[1] != null && x[1] !== '');
  const pairs = {}; d.attrs.forEach(([h, it]) => { const [side, n = ''] = h.split(' '); (pairs[n] ||= {})[side] = it; });
  const rows = Object.keys(pairs).sort((x, y) => (+y || 0) - (+x || 0)).map((n) => `<tr><td>${esc(pairs[n].RH || '—')}</td><td>${esc(pairs[n].LH || '—')}</td></tr>`).join('');
  return `${d.quote ? `<p class="en">“${esc(d.quote)}”</p>` : ''}${d.desc ? `<p>${esc(d.desc)}</p>` : ''}
    <h3>General details</h3><dl class="facts">${gen.map(([x, v]) => `<dt>${x}</dt><dd>${v}</dd>`).join('')}</dl>
    ${rows ? `<h3>Attributes held</h3><table class="att"><thead><tr><th>Right hands</th><th>Left hands</th></tr></thead><tbody>${rows}</tbody></table>` : ''}
    <h3>Mantra</h3>${verse(d.mantra, 'mantra')}
    ${GURU.m[d.name] ? matrHTML(d.name) : ''}
    <h3>Placement</h3><div class="place">${diagHTML(d)}<p>${g.length > 1 ? `<b>${k}</b> of the ${g.length} ${d.grp ? GRP[d.grp].toLowerCase() : 'devīs'}` : 'Alone'} in the ${a.name} Cakra — ${a.desc.toLowerCase()}, the Devī’s ${a.body.toLowerCase()}. The diagram is the book’s, East at the bottom.${d.av === 1 ? ` Guruji places the ${GRP[d.grp].toLowerCase()} in the ${WALL[d.grp]} wall of the bhūpura; on this Meru she stands on its ${STEP[d.grp]} level.` : ''}</p></div>
    ${d.note ? `<p class="note">${esc(d.note)}</p>` : ''}`;
}

// an āvaraṇa, as the book's table gives it
function stationHTML(a) {
  const r = (k, v, en) => `<dt>${k}</dt><dd>${v}${en ? ` <span class="muted">[${en}]</span>` : ''}</dd>`;
  const g = GURU.av[a.n - 1];   // Guruji's meaning of the āvaraṇa
  return `${g ? `<blockquote><p>${g}</p><cite>Guruji · <a href="${GURU.nava}" target="_blank" rel="noopener">Meaning and symbolism of the nava āvaraṇa</a></cite></blockquote>` : ''}<dl class="facts">${r('Description', a.desc, a.descEn)}${r('Yoginīs', a.yog, a.yogEn)}${r('Cakreśvarī', a.cak)}${r('Siddhi devī', a.sid, a.sidEn)}
    ${r('Mantra', nmi(a.mantra))}${r('Mudrā', `${a.mudra} <span class="muted">[${a.mudraEn}]</span> · ${nmi(a.mb)}`)}${r('Devī’s body', `<b>${a.body}</b>`)}</dl>
    ${a.temple.map((t) => `<p class="note">${t}</p>`).join('')}`;
}
const devLi = (d, n) => `<li><button class="dv" data-dv="${d.i}"><i style="background:${swatch(d.color)}"></i><span><b>${n ? n + '. ' : ''}${esc(d.name)}</b><small>${esc(d.quote || 'Śrī Śrī Śrī Sahasrākṣī Rājarājeśvarī')}</small></span></button></li>`;
const devList = (k) => k === 1 ? Object.entries(GRP).map(([g, t]) => `<h4>${t}</h4><ul class="devis">${byAv(1, g).map((d, i) => devLi(d, i + 1)).join('')}</ul>`).join('')
  : `<ul class="devis">${byAv(k).map((d, i) => devLi(d, i + 1)).join('')}</ul>`;

/* ---------- Meru ---------- */
let meru = null, meruP = null, cur = null, meruErr = false;
const stage = $('#stage'), stageHome = stage.parentNode;   // the reader borrows the stage while reciting
function initMeru() {
  if (meruP) return meruP;
  meruP = import('./meru3d.js')
    .then(({ createMeru }) => createMeru($('#stage'), {
      onPick: pickAt,
      onProgress: (got, total) => {
        $('#bar').style.width = (total ? Math.min(100, got / total * 100) : 60) + '%';
        $('#loadtxt').textContent = `Bringing the Meru… ${(got / 1048576).toFixed(1)}${total ? ' of ' + (total / 1048576).toFixed(1) : ''} MB`;
      },
    }))
    .then((m) => { meru = m; $('#load').hidden = true; if (R) follow(); else if (cur != null) m.select(cur); })
    .catch((e) => { meruErr = true; stageHome.prepend(stage); if (R) rdraw(); $('#load').innerHTML = `<span>The 3D Meru could not start here (${esc(e.message)}). Everything else works — use the arrows below to travel inward.</span>`; });
  return meruP;
}
const introHTML = () => `<p class="kick">Śrī Meru · 9 āvaraṇas · ${DEVIS.length} devīs</p><h2>Walk into the Śrī Cakra</h2>
  <p>Your own Meru, built from its 3D model. Each level is an āvaraṇa, and each āvaraṇa is a part of the Devī’s body: her feet at the bhūpura, rising to her crown at the bindu. Tap any petal, triangle or line to see which devī sits there.</p>
  <div class="row"><button class="pri" data-begin>Begin at her feet</button></div>`;
function avHTML(a) {
  const n = byAv(a.n).length;
  return `<p class="kick">Āvaraṇa ${a.n} of 9 · the Devī’s ${a.body.toLowerCase()}</p><h2 class="nm">${nm(a.name + ' cakra')}</h2><p class="en">${a.en}</p>
    ${avFig(a.n)}${stationHTML(a)}${a.n === 1 ? '<p class="note">Guruji gives the bhūpura three walls: the siddhis in the first, the mātṛkās in the second, the mudrās in the third. On this Meru the walls are the square’s three levels: the siddhis go round the lowest step, the mātṛkās the middle one and the mudrās the top, each at the point the book’s diagram gives her. Beside each gate, where the book draws a siddhi and a mudrā at one point, they stand one above the other.</p>' : ''}<div class="row"><button class="pri" data-from="${a.n}">Recite from here</button><button data-arc="${a.n}">Offer to each devī</button></div>
    <h3>${n === 1 ? 'Who dwells here' : n + ' devīs'}</h3>${devList(a.n)}`;
}
// a tap on the Meru finds the devī seated nearest to it
function pickAt(k, p) {
  if (R) return;   // while reciting, the Meru only follows
  showAv(k);
  let best = null, bd = Infinity;
  for (const d of byAv(k + 1)) { const e = Math.hypot(d.pos[0] - p.x, d.pos[1] - p.y, d.pos[2] - p.z); if (e < bd) { bd = e; best = d; } }
  if (best) spot(best);
}
let marked = null;
function spot(d) {
  marked = d; meru?.mark(d.pos, `${byAv(d.av, d.grp).indexOf(d) + 1} · ${d.name}`, d.i);
  $$('#avInfo .dv').forEach((b) => b.classList.toggle('on', +b.dataset.dv === d.i));
}
function showAv(k) {
  cur = k; marked = null; meru?.select(k);
  const a = AV[k];
  $('#jt').innerHTML = k === 9 ? 'The three circles' : `<small>${a.n} / 9</small>${short(a)}`;
  $('#avInfo').innerHTML = k === 9 ? `<p class="kick">Between āvaraṇas 1 and 2</p><h2>${CIRCLES.name}</h2><p class="en">${CIRCLES.en}</p><p>${CIRCLES.text}</p>` : avHTML(a);
  $$('#dots i').forEach((d, i) => d.classList.toggle('on', i === k));
}
$('#prev').onclick = () => showAv(cur == null || cur === 9 ? 0 : Math.max(0, cur - 1));
$('#next').onclick = () => showAv(cur == null ? 0 : cur === 9 ? 1 : Math.min(8, cur + 1));
$('#jt').onclick = () => showAv(cur ?? 0);

/* ---------- sheets: a devī's page, an āvaraṇa ---------- */
function sheet(html) { $('#sheetBody').innerHTML = html; $('#sheet').hidden = false; document.body.classList.add('lock'); $('#sheet .card').scrollTop = 0; $('#sheet .x').focus(); }
function closeSheet() { $('#sheet').hidden = true; document.body.classList.remove('lock'); }
function openDevi(i) {
  const d = DEVIS[i], a = AV[d.av - 1];
  if (meru && marked !== d && cur === d.av - 1 && !$('#v-meru').hidden) spot(d);
  sheet(`<p class="kick">Āvaraṇa ${d.av} · the Devī’s ${a.body.toLowerCase()}${d.grp ? ' · ' + GRP[d.grp] : ''}</p>
    ${d.form ? `<div class="sform" data-ph title="Tap to see her mūrti"><div class="fbox">${formHTML(d)}</div></div>` : ''}
    <h2 class="nm">${nm(d.name)}</h2>${pageHTML(d)}
    <div class="row"><button data-copy="${esc(d.mantra)}">Copy mantra</button><button data-chant="${esc(d.mantra)}">Chant this</button><button data-spot="${d.i}">Show on the Meru</button></div>
    <p class="src"><i>Khaḍgamālā Devīs of Devipuram</i>, p. ${d.page} — drawing by Dewa Parta; photograph of her mūrti at Devipuram.${d.murti ? ` Tap her form for the whole mūrti, photographed before it was repainted: from the <a href="${GURU.page}" target="_blank" rel="noopener">Amritananda Natha Saraswati blog</a>.` : ''}</p>`);
}
function openStation(k) {
  const a = AV[k - 1], n = byAv(k).length;
  sheet(`<p class="kick">Āvaraṇa ${k} of 9 · the Devī’s ${a.body.toLowerCase()}</p><h2 class="nm">${nm(a.name + ' cakra')}</h2><p class="en">${a.en}</p>
    ${avFig(k)}${stationHTML(a)}
    <div class="row"><button class="pri" data-from="${k}">Recite from here</button><button data-lesson="${k}">Learn it slowly</button></div>
    <h3>${n === 1 ? 'Who dwells here' : n + ' devīs'}</h3>${devList(k)}
    <p class="src"><i>Khaḍgamālā Devīs of Devipuram</i>, pp. ${a.pages[0]}–${a.pages[1]}.</p>`);
}

/* ---------- the reader: the ascent, one āvaraṇa slowly, or the arcana ---------- */
// opts: make(learn) → items, learn, at (order to start from), save (remember the place; count a completed ascent), onDone.
// An item: h header, big (IAST, shown in the chosen script; en: plain text), sub, dv devī, st station on her body
// (1–9, 10 beyond), at āvaraṇa for the Meru, key "section.item" (names met), o order, more (Learn-mode html).
let R = null;
const PACE = [0, 4000, 2500, 1500], PACE_T = ['off', 'slow', 'steady', 'quick'], PRE = new Set();
const BEYOND = `<blockquote><p>The Khaḍgamālā is the equation I=World=Beyond. Regular practice protects you, nourishes you, and takes you beyond.</p><cite>Guruji · Introduction to the Khaḍgamālā</cite></blockquote>
  <div class="row" style="justify-content:center"><button class="pri" data-again>Begin again at her feet</button></div>`;
function build(o) {
  R.items = R.make(R.learn); R.items.forEach((x, j) => (x.o ??= j));
  R.i = Math.max(0, R.items.findIndex((x) => x.o >= o)); R.f = -1;
}
function reader(opts) {
  R = { p: 0, t: null, ...opts, learn: opts.learn ?? S.learn }; build(opts.at || 0);
  if (!meruErr) { $('#rmeru').append(stage); initMeru(); }
  $('#reader').hidden = false; document.body.classList.add('lock'); rdraw(); $('#rnext').focus();
}
function rdraw() {
  const it = R.items[R.i], d = it.dv != null ? DEVIS[it.dv] : null, st = it.st;
  const mode = it.beyond ? 'beyond' : S.view === 'meru' && !meruErr ? 'meru' : d?.form ? 'form' : 'body';
  $('#reader').classList.toggle('learn', R.learn); $('#reader').classList.toggle('beyond-on', !!it.beyond);
  $('#rh').textContent = it.h;
  const big = $('#rbig'), lat = S.script === 'iast' || it.en;
  big.className = lat ? '' : 'dev'; big.textContent = lat ? it.big : deva(it.big);
  $('#riast').textContent = S.script === 'both' && !it.en ? it.big : '';
  $('#rsub').textContent = it.sub || '';
  $('#rmore').innerHTML = it.beyond ? BEYOND : R.learn ? it.more || (d ? pageHTML(d) : '') : '';
  // what you see: her form; the Devī's body with this āvaraṇa lit; the Meru following; or, at the end, only the point
  $('#rform').hidden = mode !== 'form'; $('#rbmap').hidden = mode !== 'body'; $('#rbeyond').hidden = mode !== 'beyond';
  if (mode === 'form' && R.fd !== d) { R.fd = d; $('#rform .fbox').innerHTML = formHTML(d); if ($('#rform').classList.contains('ph')) murti($('#rform')); }
  const bk = st && st < 10 ? st : it.at || 9, bl = st && st < 10 ? `Devī’s ${AV[st - 1].body}` : '';   // traditional names: where they are worshipped
  if (mode === 'body' && R.bst !== bk + bl) { R.bst = bk + bl; $('#rbmap').innerHTML = bodyHTML(bk, bl); }
  const mk = mode === 'form' || mode === 'meru' ? d?.form ? 'd' + d.i : st && st < 10 ? 's' + st : '' : '';   // corner: her seat, as the book marks it
  $('#rmini').hidden = !mk;
  if (mk && R.mst !== mk) {   // Guruji: as each name is recited, a portion of Śrīcakra should spring up
    R.mst = mk; const m = $('#rmini'); m.innerHTML = d?.form ? diagHTML(d) : bodyHTML(st);
    m.classList.remove('spring'); void m.offsetWidth; m.classList.add('spring');
  }
  if (st && st < 10 && st !== R.lst) {   // a new part of her body
    const b = $('#rstn'); b.textContent = `Āvaraṇa ${st} · the Devī’s ${AV[st - 1].body.toLowerCase()}`; b.classList.add('on');
    clearTimeout(R.bt); R.bt = setTimeout(() => b.classList.remove('on'), 2400);
  }
  R.lst = st; if (it.beyond) $('#rstn').classList.remove('on');
  $('#rview').textContent = S.view === 'form' ? 'Meru' : 'Form'; $('#rview').hidden = meruErr || !!it.beyond;
  $('#rlearn').setAttribute('aria-pressed', R.learn);
  $('#rprog').style.width = ((R.i + 1) / R.items.length * 100) + '%'; $('#rpos').textContent = `${R.i + 1} / ${R.items.length}`;
  $('#rauto').textContent = 'Auto: ' + PACE_T[R.p];
  $('#rnext').textContent = R.i === R.items.length - 1 ? 'Finish' : 'Next ›';
  $('#rbody').scrollTop = 0;
  if (R.learn && it.key && !MET.has(it.key)) { MET.add(it.key); LS.set('met', [...MET]); }
  if (R.save) LS.set('khpos', it.beyond ? 0 : it.o);
  if (it.beyond && R.save && !R.done) {   // the garland is complete
    R.done = true; clearInterval(R.t); R.p = 0; $('#rauto').textContent = 'Auto: off';
    const k = LS.get('kh', { t: 0, d: {} }), td = dayKey(); k.t++; k.d = { [td]: (k.d[td] || 0) + 1 }; LS.set('kh', k);
    toast('Namaste namaste namaste namaḥ');
  }
  for (const x of R.items.slice(R.i, R.i + 4)) { const u = DEVIS[x.dv]?.form?.src; if (u && !PRE.has(u)) { PRE.add(u); new Image().src = u; } }
  follow();
}
// the Meru follows the recitation: each devī's seat, or the āvaraṇa being sung
function follow() {
  if (!meru || !R || R.f === R.i) return;
  R.f = R.i; const it = R.items[R.i];
  if (it.dv != null) { const d = DEVIS[it.dv]; meru.select(d.av - 1, false); spot(d); }
  else meru.select(it.at ? it.at - 1 : null);
}
function rclose(done) {
  if (!R) return;
  clearInterval(R.t); clearTimeout(R.bt); const f = done ? R.onDone : null;
  R = null;
  $('#reader').hidden = true; document.body.classList.remove('lock'); $('#rstn').classList.remove('on');
  if (stage.parentNode !== stageHome) {
    stageHome.prepend(stage);
    if (cur != null) showAv(cur); else meru?.select(null);
  }
  renderKh(); f?.();
}
function rnext() { if (!R) return; if (R.i < R.items.length - 1) { R.i++; rdraw(); } else rclose(true); }
$('#rtap').onclick = rnext; $('#rnext').onclick = rnext;
$('#rback').onclick = () => { if (R?.i > 0) { R.i--; rdraw(); } };
$('#rauto').onclick = () => { clearInterval(R.t); R.p = (R.p + 1) % PACE.length; if (PACE[R.p]) R.t = setInterval(rnext, PACE[R.p]); rdraw(); };
$('#rlearn').onclick = () => { clearInterval(R.t); R.p = 0; R.learn = S.learn = !R.learn; ssave(); build(R.items[R.i].o); rdraw(); };
$('#rview').onclick = () => { S.view = S.view === 'form' ? 'meru' : 'form'; ssave(); rdraw(); };
$('[data-rclose]').onclick = () => rclose(false);

// The garland as reader items. By default it is the ascent: āvaraṇa 1 at her feet up to the bindu at her crown, then
// beyond. full adds the stotra's traditional opening and closing names; only gives one āvaraṇa (a lesson). Every
// candidate gets the same order number o in every mode, so a saved place survives a change of mode.
function khItems({ learn = S.learn, full = S.full, only = null } = {}) {
  const out = []; let o = 0, prev = null;
  KH.forEach((s, si) => {
    const take = only != null ? s.av === only : full || !!s.av, st = s.av || null, at = s.at || s.av, a = st && AV[st - 1];
    const ds = s.av ? byAv(s.av, s.grp) : [], h = a ? `Āvaraṇa ${st} · ${short(a)}` : s.t, first = st && st !== prev;
    if (st) prev = st;
    o++; if (take && learn && first) out.push({ h, st, at, o, big: `${a.name} cakra`, sub: `${a.en} — at the Devī’s ${a.body.toLowerCase()}`, more: avFig(st) + stationHTML(a) });
    o++; if (take && learn && s.sa) out.push({ h, st, at, o, big: s.sa, sub: s.t, more: `${s.av ? '' : s.climb ? '<p class="kick">From the stotra · the cakreśvarīs of the book’s tables</p>' : '<p class="kick">From the traditional stotra · not in the book</p>'}<p>${s.d}</p>` });
    let j = 0;
    s.items.forEach((it, ii) => {
      const d = typeof it === 'string' ? ds[j++] : null, tr = !d && s.av && !s.drawn; o++;   // tr: not in the book
      if (take && (!tr || full)) out.push({ h, st: s.climb ? ii + 1 : st, at: s.climb ? Math.min(ii + 1, 9) : at, o, key: `${si}.${ii}`, dv: d?.i, big: typeof it === 'string' ? it : it[0],
        sub: d ? `${d.name} — ${d.quote || 'Brahmavidyā · Lalitā Mahātripurasundarī · Parā Bhaṭṭārikāmbā'}` : it[1] });
    });
    o++; if (take && s.close) out.push({ h, st, at, o, key: `${si}.c`, big: s.close, sub: a ? `To ${a.cak}, mistress of the ${a.name} Cakra, and its ${a.yog} yoginīs [${a.yogEn.toLowerCase()}]` : '' });
  });
  o++; if (only == null) out.push({ h: 'Beyond', st: 10, at: 9, o, beyond: true, en: true, big: 'Transcendence', sub: 'Bindu — transcendence. On the bindu’s own page the book draws only an empty circle.' });
  return out;
}
function startKh(at = 0) { closeSheet(); reader({ make: (l) => khItems({ learn: l }), at, save: true }); }
function fromStation(k) { startKh(khItems({ learn: S.learn }).find((x) => x.st === k)?.o || 0); }
function lesson(k) {
  closeSheet();
  reader({ make: (l) => khItems({ learn: l, only: k }), learn: true, onDone: () => {
    const nx = AV[k];
    sheet(`<p class="kick">Āvaraṇa ${k} of 9 learned</p><h2>The Devī’s ${AV[k - 1].body.toLowerCase()}</h2>
      <blockquote><p>${MEDIT[0]}</p><cite>Guruji · ${MEDIT[1]}</cite></blockquote>
      <div class="row">${nx ? `<button class="pri" data-lesson="${k + 1}">Next: her ${nx.body.toLowerCase()}</button>` : ''}<button data-recite="0">Recite the whole ascent</button></div>`);
  } });
}
function renderKhCount() { const k = LS.get('kh', { t: 0, d: {} }); $('#khCount').textContent = k.t ? `Completed ${k.d[dayKey()] || 0}× today · ${k.t} in all` : ''; }
function arcItems(only) {
  const out = [];
  AV.forEach((a) => {
    if (only && a.n !== only) return;
    const h = `Āvaraṇa ${a.n} · ${short(a)}`;
    out.push({ h, st: a.n, at: a.n, big: a.mantra, sub: `Enter the ${a.name} Cakra at the Devī’s ${a.body.toLowerCase()} — ${a.desc.toLowerCase()} [${a.descEn.toLowerCase()}]. Offer a petal or kuṅkuma at each name.` });
    byAv(a.n).forEach((d) => out.push({ h, st: a.n, big: d.name, sub: d.mantra, dv: d.i }));
    out.push({ h, st: a.n, at: a.n, big: a.cak, sub: `Cakreśvarī of this āvaraṇa, with its ${a.yog} yoginīs [${a.yogEn.toLowerCase()}]. Mudrā: ${a.mudra} [${a.mudraEn.toLowerCase()}].` });
  });
  return out;
}

/* ---------- home: the ascent ---------- */
function renderGo() {
  const pos = LS.get('khpos', 0), at = pos > 0 && khItems({ learn: false }).find((x) => x.o >= pos);
  const k = Math.min(at?.st || 1, 9); $('#khBody').innerHTML = bodyHTML(k) + `<p class="kick">Āvaraṇa ${k} · Devī’s ${AV[k - 1].body}</p>`;
  $('#khGo').innerHTML = at ? `<button class="pri go" data-recite="${pos}">Continue<small>${esc(at.h)} · ${esc(S.script === 'iast' ? at.big : deva(at.big))}</small></button><button class="link" data-recite="0">or begin again ${S.full ? 'from the start' : 'at her feet'}</button>`
    : `<button class="pri go" data-recite="0">Begin at her feet</button>`;
  $$('#khMode button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.learn === (S.learn ? '1' : '0')));
  $('#khModeTxt').textContent = S.learn ? 'Slowly: each āvaraṇa opens with its page from the book, and every devī shows her form, details, attributes, mantra and placement.'
    : 'One name at a time, with each devī’s form, rising āvaraṇa by āvaraṇa. Tap to go on, or set an automatic pace.';
  $$('#khScript button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.script === S.script));
  $('#khFull').checked = S.full;
  renderKhCount();
}
function renderKh() {
  renderGo();
  $('#khAscent').innerHTML = AV.map((a) => {
    const keys = khItems({ learn: false, only: a.n }).map((x) => x.key).filter(Boolean);
    const m = keys.filter((k) => MET.has(k)).length, n = byAv(a.n).length, all = m === keys.length;
    return `<li class="st${all ? ' done' : ''}"><button class="strow" data-st="${a.n}"><span class="sthumb">${bodyHTML(a.n)}</span><span><b>${a.n} · ${a.body}</b><small>${nmi(a.name + ' cakra')} · ${a.desc} [${a.descEn}] · ${n} ${n === 1 ? 'devī' : 'devīs'}</small></span></button>`
      + `<button class="sm" data-lesson="${a.n}" aria-label="Learn āvaraṇa ${a.n}">${all ? 'Learned ✓' : m ? `Learn · ${m}/${keys.length}` : 'Learn'}</button></li>`;
  }).join('') + `<li class="st beyond"><span class="sthumb">${bodyHTML(10)}</span><span><b>Beyond</b><small>Bindu · transcendence — on its page the book draws only an empty circle</small></span></li>`;
  $('#khText').innerHTML = `<h4>Viniyoga · Dhyāna · Pañcapūjā <span class="tag2">traditional · not in the book</span></h4>${OPEN.map(([t, x]) => `<p class="kick">${t}</p>${verse(x)}`).join('')}` +
    KH.map((s, si) => {
      const ds = s.av ? byAv(s.av, s.grp) : []; let j = 0;
      return `<section class="khs"><h4>${s.t}${s.av ? '' : s.climb ? ' <span class="tag2">the cakreśvarīs of the book’s tables</span>' : ' <span class="tag2">traditional · not in the book</span>'}</h4><p class="chips">${s.items.map((it, ii) => {
        const d = typeof it === 'string' ? ds[j++] : null;
        return `<button class="chip nm${!d && s.av && !s.drawn ? ' trad' : ''}" ${d ? `data-dv="${d.i}"` : `data-kh="${si}.${ii}"`}>${nm(typeof it === 'string' ? it : it[0])}</button>`;
      }).join('')}</p>${s.close ? `<p class="close nm">${nm(s.close)}</p>` : ''}</section>`;
    }).join('');
}
$('#khFull').onchange = (e) => { S.full = e.target.checked; ssave(); renderGo(); };


/* ---------- pūjā ---------- */
function pujaState() { const s = LS.get('puja', {}); return s.d === dayKey() ? s.s : []; }
function renderPuja() {
  const st = pujaState(), ACT = { arcana: 'Begin the Navāvaraṇa arcana', khadga: 'Recite the Khaḍgamālā', japa: 'Open the japa counter' };
  $('#pujaList').innerHTML = PUJA.map((p, i) => `<li class="${st.includes(i) ? 'done' : ''}"><div class="sh"><h3>${p.t}</h3><button class="chk" data-step="${i}" aria-pressed="${st.includes(i)}">${st.includes(i) ? 'Done' : 'Mark done'}</button></div>
    <p>${p.d}</p>${p.m ? `<p class="verse">${p.m}</p>` : ''}${p.act ? `<button class="pri" data-act="${p.act}">${ACT[p.act]}</button>` : ''}</li>`).join('');
  $('#pujaProg').textContent = `${st.length} of ${PUJA.length} steps done today`;
}
$('#pujaReset').onclick = () => { LS.set('puja', {}); renderPuja(); };

/* ---------- japa ---------- */
const J = Object.assign({ mantra: PRESETS[0], mode: 'mala', target: 108, minutes: 11, sound: true, haptic: true, custom: [] }, LS.get('japa', {}));
let jc = 0, jstart = 0, jend = 0, jtick = 0, ac = null, lock = null, beads = [], resetArm = 0;
const jsave = () => LS.set('japa', J);
function bell() {
  if (!J.sound) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); const t = ac.currentTime;
    [[528, .3], [1056, .1], [1587, .05]].forEach(([f, g]) => {
      const o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = f;
      v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0001, t + 2.8); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + 2.9);
    });
  } catch { /* audio unavailable */ }
}
const buzz = (p) => { if (J.haptic) try { navigator.vibrate?.(p); } catch { /* unsupported */ } };
function buildRing() {
  let s = '';
  for (let b = 0; b < 108; b++) { const a = (b + .5) / 108 * Math.PI * 2 - Math.PI / 2; s += `<circle class="b" cx="${(150 + 128 * Math.cos(a)).toFixed(1)}" cy="${(150 + 128 * Math.sin(a)).toFixed(1)}" r="3.3"/>`; }
  $('#ring').innerHTML = s + '<circle class="m" cx="150" cy="10" r="6.5"/>'; beads = $$('#ring .b');
}
const mmss = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function jdraw() {
  const n = J.mode === 'target' ? Math.round(Math.min(jc, J.target) / J.target * 108) : J.mode === 'timer' && jend ? Math.round(Math.min(1, (Date.now() - jstart) / (jend - jstart)) * 108) : jc % 108 || (jc ? 108 : 0);
  beads.forEach((b, i) => b.classList.toggle('on', i < n));
  $('#jn').textContent = jc;
  const m = Math.floor(jc / 108);
  $('#js').textContent = J.mode === 'timer' ? (jend ? `${mmss(jend - Date.now())} left` : `${J.minutes} min — tap to begin`)
    : J.mode === 'target' ? `of ${J.target}` : J.mode === 'mala' ? (jc ? `${m} mālā${m === 1 ? '' : 's'} · bead ${jc % 108}` : 'Tap the mālā') : 'counting freely';
  $('#jmt').textContent = J.mantra;
}
function jtap() {
  if (J.mode === 'timer' && jend && Date.now() >= jend) return toast('Time is complete — save or reset');
  if (!jstart) {
    jstart = Date.now();
    if (J.mode === 'timer') { jend = jstart + J.minutes * 60000; jtick = setInterval(() => { jdraw(); if (Date.now() >= jend) { clearInterval(jtick); bell(); buzz([200, 100, 200]); toast(`${J.minutes} minutes complete`); } }, 500); }
    try { navigator.wakeLock?.request('screen').then((l) => (lock = l), () => {}); } catch { /* not allowed */ }
  }
  jc++;
  const done = J.mode === 'target' ? jc === J.target : J.mode === 'mala' && jc % 108 === 0;
  buzz(done ? [80, 60, 160] : 12);
  if (done) { bell(); toast(J.mode === 'target' ? `${J.target} complete` : `Mālā ${jc / 108} complete`); }
  jdraw();
}
function jreset() { jc = 0; jstart = 0; jend = 0; clearInterval(jtick); lock?.release?.().catch(() => {}); lock = null; jdraw(); }
function renderJapa() {
  const opts = [...new Set([...PRESETS, ...J.custom, J.mantra])];
  $('#jm').innerHTML = opts.map((m) => `<option ${m === J.mantra ? 'selected' : ''}>${esc(m)}</option>`).join('') + '<option value="+">Add your own mantra…</option>';
  $$('#jmode button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === J.mode));
  $('#jopt').innerHTML = J.mode === 'target' ? `<label>Count to <input id="jtg" type="number" min="1" inputmode="numeric" value="${J.target}"></label>`
    : J.mode === 'timer' ? `<label>Minutes <input id="jmin" type="number" min="1" inputmode="numeric" value="${J.minutes}"></label>` : '';
  $('#jsound').checked = J.sound; $('#jhap').checked = J.haptic; jdraw();
}
function renderHist() {
  const h = LS.get('hist', []), td = dayKey(), sum = (k) => h.filter((x) => x.d === k).reduce((a, x) => a + x.c, 0);
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [dayKey(d), d]; });
  const max = Math.max(108, ...days.map(([k]) => sum(k)));
  $('#jhist').innerHTML = `<p><b>${sum(td) + jc}</b> repetitions today${jc ? ` (${jc} unsaved)` : ''} · ${h.length} saved session${h.length === 1 ? '' : 's'}</p>
    <div class="week">${days.map(([k, d]) => `<div title="${sum(k)}"><i style="height:${Math.round(sum(k) / max * 100)}%"></i><span>${d.toLocaleDateString(undefined, { weekday: 'narrow' })}</span></div>`).join('')}</div>
    ${h.length ? `<ul class="hlist">${h.slice(0, 8).map((x) => `<li><span>${esc(x.m)}</span><b>${x.c}</b><small>${x.d}${x.s > 59 ? ' · ' + Math.round(x.s / 60) + ' min' : ''}</small></li>`).join('')}</ul>` : '<p class="muted">Saved sessions appear here, kept on this device.</p>'}`;
}
$('#jtap').onclick = jtap;
$('#jundo').onclick = () => { if (jc) { jc--; jdraw(); } };
$('#jreset').onclick = () => {
  if (jc && Date.now() - resetArm > 3000) { resetArm = Date.now(); return toast('Tap Reset again to clear'); }
  jreset(); renderHist();
};
$('#jsave').onclick = () => {
  if (!jc) return toast('Nothing to save yet');
  const h = LS.get('hist', []); h.unshift({ d: dayKey(), m: J.mantra, c: jc, s: Math.round((Date.now() - jstart) / 1000) });
  LS.set('hist', h.slice(0, 500)); jreset(); renderHist(); toast('Session saved');
};
$('#jm').onchange = (e) => {
  if (e.target.value !== '+') { J.mantra = e.target.value; jsave(); return jdraw(); }
  $('#jadd').innerHTML = '<form class="row" id="jaddf"><input type="text" id="jnew" placeholder="Type your mantra" style="flex:1"><button class="pri">Add</button></form>';
  $('#jnew').focus();
  $('#jaddf').onsubmit = (ev) => {
    ev.preventDefault(); const m = $('#jnew').value.trim();
    if (m) { J.custom = [m, ...J.custom.filter((x) => x !== m)].slice(0, 12); J.mantra = m; jsave(); }
    $('#jadd').innerHTML = ''; renderJapa();
  };
};
$('#jmode').onclick = (e) => { const b = e.target.closest('[data-mode]'); if (!b) return; J.mode = b.dataset.mode; jsave(); jreset(); renderJapa(); };
$('#jopt').oninput = (e) => {
  const v = Math.max(1, Math.min(100000, parseInt(e.target.value, 10) || 0));
  if (!v) return; if (e.target.id === 'jtg') J.target = v; else J.minutes = Math.min(v, 600);
  jsave(); jdraw();
};
$('#jsound').onchange = (e) => { J.sound = e.target.checked; jsave(); };
$('#jhap').onchange = (e) => { J.haptic = e.target.checked; jsave(); };

/* ---------- learn ---------- */
function tithi(date = new Date()) {   // 1–30, from low-precision sun and moon longitudes (±~0.3°)
  const d = date / 864e5 + 2440587.5 - 2451545, r = Math.PI / 180;
  const g = (357.529 + .98560028 * d) * r, sun = 280.459 + .98564736 * d + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g);
  const M = (134.963 + 13.064993 * d) * r, D = (297.85 + 12.190749 * d) * r, F = (93.272 + 13.22935 * d) * r;
  const moon = 218.316 + 13.176396 * d + 6.289 * Math.sin(M) + 1.274 * Math.sin(2 * D - M) + .658 * Math.sin(2 * D) + .214 * Math.sin(2 * M) - .186 * Math.sin(g) - .114 * Math.sin(2 * F);
  return Math.floor((((moon - sun) % 360) + 360) % 360 / 12) + 1;
}
function renderToday() {
  const t = tithi(), wax = t <= 15, n = wax ? t : t - 15, ni = wax ? n - 1 : 15 - n;
  $('#today').innerHTML = `<p class="kick">Today’s Nityā · ${wax ? 'Śukla' : 'Kṛṣṇa'} ${n === 15 ? (wax ? 'Pūrṇimā' : 'Amāvāsyā') : TITHI[n - 1]}</p><h2>${NITYA[ni]}</h2>
    <p>Each lunar day is ruled by one of the fifteen Nityās; Mahānityā — Lalitā herself — is the sixteenth, who holds them all. The moon’s phase is computed on this device for this moment; a pañcāṅga gives the tithi at sunrise.</p>`;
  $$('#nity li').forEach((li, i) => li.classList.toggle('on', i === ni));
}
function renderLearn() {
  $('#teach').innerHTML = TEACH.map(([q, s]) => `<blockquote><p>${q}</p><cite>Guruji · ${s}</cite></blockquote>`).join('');
  $('#mv').innerHTML = MV.map((m, i) => `<details class="mv"><summary><b>${i + 1}. ${m.n}</b><small>${m.t}</small></summary><p><b>Form.</b> ${m.form}</p><p><b>Essence.</b> ${m.ess}</p><p class="mantra">${m.m}</p><div class="row"><button data-chant="${m.m}">Chant this</button></div></details>`).join('');
  $('#nity').innerHTML = NITYA.map((n, i) => `<li><b>${n}</b><small>Śukla ${i === 14 ? 'Pūrṇimā' : TITHI[i]} · Kṛṣṇa ${i === 0 ? 'Amāvāsyā' : TITHI[14 - i]}</small></li>`).join('') + '<li><b>Mahānityā</b><small>Lalitā herself — beyond the days</small></li>';
  const draw = () => {
    const s = norm($('#q').value.trim());
    const hits = DEVIS.filter((d) => !s || norm([d.name, d.quote, d.color, d.seat, d.cover, d.desc, AV[d.av - 1].name, AV[d.av - 1].body, ...d.attrs.map((a) => a[1])].join(' ')).includes(s));
    $('#all').innerHTML = hits.map((d) => devLi(d)).join('') || '<li class="muted">No devī matches that.</li>';
  };
  $('#q').oninput = draw; draw(); renderToday();
}

/* ---------- one click handler for everything ---------- */
document.addEventListener('click', (e) => {
  const t = e.target.closest('button,[data-close],[data-ph]'); if (!t) return;
  const ds = t.dataset;
  if ('close' in ds) closeSheet();
  else if ('ph' in ds) { t.classList.toggle('ph'); murti(t); }   // her mūrti photograph, large or small
  else if (ds.dv) openDevi(+ds.dv);
  else if (ds.st) openStation(+ds.st);
  else if (ds.recite != null) startKh(+ds.recite);
  else if (ds.from) { rclose(false); fromStation(+ds.from); }
  else if (ds.lesson) lesson(+ds.lesson);
  else if ('again' in ds) { if (R) { R.done = false; R.i = Math.max(0, R.items.findIndex((x) => x.st === 1)); rdraw(); } }
  else if (ds.learn) { S.learn = ds.learn === '1'; ssave(); renderGo(); }
  else if (ds.script) { S.script = ds.script; ssave(); renderKh(); if (cur != null && cur !== 9) showAv(cur); }
  else if ('begin' in ds) showAv(0);
  else if (ds.spot) { const d = DEVIS[+ds.spot]; closeSheet(); rclose(false); location.hash = 'meru'; showAv(d.av - 1); initMeru().then(() => spot(d)); }
  else if (ds.arc) reader({ make: () => arcItems(+ds.arc), onDone: () => toast(`Āvaraṇa ${ds.arc} offered`) });
  else if (ds.chant) {
    J.mantra = ds.chant; if (!PRESETS.includes(ds.chant)) J.custom = [ds.chant, ...J.custom.filter((x) => x !== ds.chant)].slice(0, 12);
    jsave(); closeSheet(); jreset(); renderJapa(); location.hash = 'japa';
  } else if (ds.copy) {
    try { navigator.clipboard.writeText(ds.copy).then(() => toast('Mantra copied'), () => toast('Copying is blocked here')); } catch { toast('Copying is blocked here'); }
  } else if (ds.kh) { const [si, ii] = ds.kh.split('.').map(Number), it = KH[si].items[ii]; sheet(`<p class="kick">${KH[si].t}</p><h2 class="nm">${nm(it[0])}</h2><p class="en">${it[1]}</p>`); }
  else if (ds.step) {
    const i = +ds.step, st = pujaState(), s = st.includes(i) ? st.filter((x) => x !== i) : [...st, i];
    LS.set('puja', { d: dayKey(), s }); renderPuja();
  } else if (ds.act === 'arcana') reader({ make: () => arcItems(), onDone: () => toast('Navāvaraṇa arcana complete') });
  else if (ds.act === 'khadga') startKh(0);
  else if (ds.act === 'japa') location.hash = 'japa';
});
document.addEventListener('keydown', (e) => {
  if (R) {
    if (e.key === 'Escape') rclose(false);
    else if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); rnext(); }
    else if (e.key === 'ArrowLeft') $('#rback').click();
  } else if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet();
});
addEventListener('hashchange', route);

/* ---------- boot ---------- */
buildRing(); renderJapa(); renderHist(); renderPuja(); renderGo(); route(); $('#rbeyond').innerHTML = bodyHTML(10);
fetch(new URL('../data/devis.json', import.meta.url))
  .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
  .then((d) => {
    DEVIS = d.map((x, i) => ({ ...x, i }));
    if (cur == null) $('#avInfo').innerHTML = introHTML(); else showAv(cur);
    renderKh(); renderLearn();
  })
  .catch((e) => { $('#avInfo').innerHTML = `<p class="note">Could not load the devī data (${esc(e.message)}).</p>`; });
try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch { /* sandboxed */ }
