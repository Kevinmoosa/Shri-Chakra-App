import { AV, CIRCLES, GRP, KH, OPEN, NITYA, TITHI, MV, PRESETS, PUJA, TEACH } from './content.js';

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

/* ---------- routing ---------- */
const VIEWS = { meru: 'The nine enclosures', khadgamala: 'Garland of names', puja: 'Guided worship', japa: 'Mantra counter', learn: 'Devīs & teachings' };
function route() {
  const v = location.hash.slice(1) in VIEWS ? location.hash.slice(1) : 'meru';
  $$('.view').forEach((s) => (s.hidden = s.id !== 'v-' + v));
  $$('.tabs a').forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === '#' + v ? 'page' : 'false'));
  $('#sub').textContent = VIEWS[v];
  if (v === 'meru') initMeru();
  if (v === 'learn') renderToday();
  scrollTo(0, 0);
}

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
    .then((m) => { meru = m; $('#load').hidden = true; if (R?.meru) follow(); else if (cur != null) m.select(cur); })
    .catch((e) => { meruErr = true; stageHome.prepend(stage); $('#load').innerHTML = `<span>The 3D Meru could not start here (${esc(e.message)}). Everything else works — use the arrows below to travel inward.</span>`; });
  return meruP;
}
const introHTML = () => `<p class="kick">Śrī Meru · 9 enclosures · ${DEVIS.length} devīs</p><h2>Walk into the Śrī Cakra</h2>
  <p>This is your own Meru, built from its 3D model. Each level is one āvaraṇa — an enclosure of devīs — rising from the earth-square at the base to the bindu at the summit. Tap any petal, triangle or line to see which devī sits there, or begin at the outer gate and travel inward.</p>
  <div class="row"><button class="pri" data-begin>Begin at the outer gate</button></div>`;
const facts = (a) => [['Form', a.shape], ['Yoginīs', `${a.yog} — ${a.yogEn}`], ['Cakreśvarī', a.cak], ['Siddhi', `${a.sid} — ${a.sidEn}`],
  ['Mudrā', `${a.mudra} — ${a.mudraEn} · <i>${a.mb}</i>`], ['Bījas', `<i>${a.bija}</i>`], ['In her body', a.body]];
const devLi = (d) => `<li><button class="dv" data-dv="${d.i}"><i style="background:${swatch(d.color)}"></i><span><b>${esc(d.name)}</b><small>${esc(d.quote || 'The bindu')}</small></span></button></li>`;
function avHTML(a) {
  const ds = byAv(a.n);
  const list = a.n === 1 ? Object.entries(GRP).map(([g, t]) => `<h4>${t}</h4><ul class="devis">${byAv(1, g).map(devLi).join('')}</ul>`).join('')
    : `<ul class="devis">${ds.map(devLi).join('')}</ul>`;
  return `<p class="kick">Āvaraṇa ${a.n} of 9</p><h2>${a.name} Cakra</h2><p class="en">${a.en}</p><p>${a.text}</p>
    ${a.extra ? `<p class="note">${a.extra}</p>` : ''}
    <dl class="facts">${facts(a).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
    <div class="row"><button class="pri" data-arc="${a.n}">Offer to each devī</button></div>
    <h3>${ds.length === 1 ? 'Who dwells here' : ds.length + ' devīs'}</h3>${list}`;
}
// a tap on the Meru finds the devī seated nearest to it (seats from tools/place_devis.py)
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
  $('#jt').innerHTML = k === 9 ? 'The three circles' : `<small>${a.n} / 9</small>${a.name}`;
  $('#avInfo').innerHTML = k === 9 ? `<p class="kick">Between āvaraṇas 1 and 2</p><h2>${CIRCLES.name}</h2><p class="en">${CIRCLES.en}</p><p>${CIRCLES.text}</p>` : avHTML(a);
  $$('#dots i').forEach((d, i) => d.classList.toggle('on', i === k));
}
$('#prev').onclick = () => showAv(cur == null || cur === 9 ? 0 : Math.max(0, cur - 1));
$('#next').onclick = () => showAv(cur == null ? 0 : cur === 9 ? 1 : Math.min(8, cur + 1));
$('#jt').onclick = () => showAv(cur ?? 0);

/* ---------- devī sheet ---------- */
function sheet(html) { $('#sheetBody').innerHTML = html; $('#sheet').hidden = false; document.body.classList.add('lock'); $('#sheet .card').scrollTop = 0; $('#sheet .x').focus(); }
function closeSheet() { $('#sheet').hidden = true; document.body.classList.remove('lock'); }
function openDevi(i) {
  const d = DEVIS[i], a = AV[d.av - 1];
  if (meru && marked !== d && cur === d.av - 1 && !$('#v-meru').hidden) spot(d);
  const f = [['Colour', d.color], ['Seat', d.seat], ['Canopy', d.cover], ['Heads', d.heads], ['Arms', d.hands]].filter((x) => x[1]);
  const hold = d.attrs.map(([h, it]) => `<li><span>${esc(h.replace('RH', 'Right').replace('LH', 'Left'))}</span>${esc(it)}</li>`).join('');
  sheet(`<p class="kick">Āvaraṇa ${d.av} · ${a.name}${d.grp ? ' · ' + GRP[d.grp] : ''}</p><h2>${esc(d.name)}</h2>
    ${d.quote ? `<p class="en">${esc(d.quote)}</p>` : ''}${d.desc ? `<p>${esc(d.desc)}</p>` : ''}
    ${f.length ? `<dl class="facts">${f.map(([k, v]) => `<dt>${k}</dt><dd>${k === 'Colour' ? `<i class="sw" style="background:${swatch(v)}"></i>` : ''}${esc(v)}</dd>`).join('')}</dl>` : ''}
    ${hold ? `<h3>She holds</h3><ul class="hold">${hold}</ul>` : ''}
    <h3>Mantra</h3><p class="mantra">${esc(d.mantra)}</p>
    <div class="row"><button data-copy="${esc(d.mantra)}">Copy</button><button data-chant="${esc(d.mantra)}">Chant this</button><button data-spot="${d.i}">Show on the Meru</button></div>
    ${d.note ? `<p class="note">${esc(d.note)}</p>` : ''}
    <p class="src">As enshrined in the Śrī Meru at Devipuram — <i>Khaḍgamālā Devīs of Devipuram</i>, p. ${d.page}.</p>`);
}

/* ---------- reader (Khaḍgamālā & arcana) ---------- */
let R = null;
const PACE = [0, 4000, 2500, 1500], PACE_T = ['off', 'slow', 'steady', 'quick'];
function reader(items, onDone) {
  R = { items, i: 0, onDone, p: 0, t: null, meru: !meruErr };
  if (R.meru) { $('#rmeru').append(stage); initMeru(); }
  $('#reader').hidden = false; document.body.classList.add('lock'); rdraw(); $('#rtap').focus();
}
function rdraw() {
  const it = R.items[R.i];
  $('#rh').textContent = it.h; $('#rbig').textContent = it.big; $('#rsub').textContent = it.sub || '';
  $('#rprog').style.width = ((R.i + 1) / R.items.length * 100) + '%'; $('#rpos').textContent = `${R.i + 1} / ${R.items.length}`;
  $('#rauto').textContent = 'Auto: ' + PACE_T[R.p];
  follow();
}
// the Meru follows the recitation: each devī's seat, or the enclosure being sung
function follow() {
  if (!meru || !R?.meru || R.f === R.i) return;
  R.f = R.i; const it = R.items[R.i];
  if (it.dv != null) { const d = DEVIS[it.dv]; meru.select(d.av - 1, false); spot(d); }
  else meru.select(it.at ? it.at - 1 : null);
}
function rclose(done) {
  if (!R) return;
  clearInterval(R.t); const f = done ? R.onDone : null; R = null;
  $('#reader').hidden = true; document.body.classList.remove('lock');
  if (stage.parentNode !== stageHome) {
    stageHome.prepend(stage);
    if (cur != null) showAv(cur); else meru?.select(null);
  }
  f?.();
}
function rnext() { if (!R) return; if (R.i < R.items.length - 1) { R.i++; rdraw(); } else rclose(true); }
$('#rtap').onclick = rnext;
$('#rback').onclick = () => { if (R?.i > 0) { R.i--; rdraw(); } };
$('#rauto').onclick = () => { clearInterval(R.t); R.p = (R.p + 1) % PACE.length; if (PACE[R.p]) R.t = setInterval(rnext, PACE[R.p]); rdraw(); };
$('[data-rclose]').onclick = () => rclose(false);

function khItems() {
  const out = [];
  KH.forEach((s) => {
    const ds = s.av ? byAv(s.av, s.grp) : []; let j = 0;
    s.items.forEach((it, ii) => {
      const d = typeof it === 'string' ? ds[j++] : null;
      out.push({ h: s.t, big: typeof it === 'string' ? it : it[0], sub: d ? `${d.name} — ${d.quote || 'the bindu'}` : it[1],
        dv: d?.i, at: s.climb ? Math.min(ii + 1, 9) : s.at || s.av });
    });
    if (s.close) out.push({ h: s.t, big: s.close, sub: 'Salutation to the Cakreśvarī and yoginīs of this enclosure', at: s.at || s.av });
  });
  return out;
}
function startKh() {
  reader(khItems(), () => {
    const k = LS.get('kh', { t: 0, d: {} }), td = dayKey(); k.t++; k.d = { [td]: (k.d[td] || 0) + 1 }; LS.set('kh', k);
    renderKhCount(); toast('Namaste namaste namaste namaḥ');
  });
}
function renderKhCount() { const k = LS.get('kh', { t: 0, d: {} }); $('#khCount').textContent = k.t ? `Recited ${k.d[dayKey()] || 0}× today · ${k.t} in all` : ''; }
function arcItems(only) {
  const out = [];
  AV.forEach((a) => {
    if (only && a.n !== only) return;
    const h = `Āvaraṇa ${a.n} · ${a.name}`;
    out.push({ h, big: a.bija, sub: `Enter the ${a.name} Cakra — ${a.shape.toLowerCase()}. Offer a petal or kuṅkuma at each name.`, at: a.n });
    byAv(a.n).forEach((d) => out.push({ h, big: d.name, sub: d.mantra, dv: d.i }));
    out.push({ h, big: a.cak, sub: `Cakreśvarī of this enclosure, with her ${a.yog.toLowerCase()} yoginīs. Show the ${a.mudra} mudrā.`, at: a.n });
  });
  return out;
}
function renderKh() {
  $('#khText').innerHTML = `<details class="opening"><summary>Viniyoga · Dhyāna · Pañcapūjā</summary>${OPEN.map(([t, x]) => `<h4>${t}</h4><p class="verse">${x}</p>`).join('')}</details>` +
    KH.map((s, si) => {
      const ds = s.av ? byAv(s.av, s.grp) : []; let j = 0;
      return `<section class="khs"><h3>${s.av ? `<button class="link" data-goto="${s.av - 1}">${s.t}</button>` : s.t}</h3><p class="chips">${s.items.map((it, ii) => {
        const d = typeof it === 'string' ? ds[j++] : null;
        return `<button class="chip" ${d ? `data-dv="${d.i}"` : `data-kh="${si}.${ii}"`}>${typeof it === 'string' ? it : it[0]}</button>`;
      }).join('')}</p>${s.close ? `<p class="close">${s.close}</p>` : ''}</section>`;
    }).join('');
  renderKhCount();
}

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
  $('#mv').innerHTML = MV.map((m, i) => `<details class="mv"><summary><b>${i + 1}. ${m.n}</b><small>${m.t}</small></summary><p><b>Form.</b> ${m.form}</p><p><b>Essence.</b> ${m.ess}</p><p class="mantra">${m.m}</p><div class="row"><button data-chant="${m.m}">Chant this</button></div></details>`).join('');
  $('#nity').innerHTML = NITYA.map((n, i) => `<li><b>${n}</b><small>Śukla ${i === 14 ? 'Pūrṇimā' : TITHI[i]} · Kṛṣṇa ${i === 0 ? 'Amāvāsyā' : TITHI[14 - i]}</small></li>`).join('') + '<li><b>Mahānityā</b><small>Lalitā herself — beyond the days</small></li>';
  $('#teach').innerHTML = TEACH.map(([q, s]) => `<blockquote><p>${q}</p><cite>Guruji · ${s}</cite></blockquote>`).join('');
  const draw = () => {
    const s = norm($('#q').value.trim());
    const hits = DEVIS.filter((d) => !s || norm([d.name, d.quote, d.color, d.seat, d.cover, d.desc, AV[d.av - 1].name, ...d.attrs.map((a) => a[1])].join(' ')).includes(s));
    $('#all').innerHTML = hits.map(devLi).join('') || '<li class="muted">No devī matches that.</li>';
  };
  $('#q').oninput = draw; draw(); renderToday();
}

/* ---------- one click handler for everything ---------- */
document.addEventListener('click', (e) => {
  const t = e.target.closest('button,[data-close]'); if (!t) return;
  const ds = t.dataset;
  if ('close' in ds) closeSheet();
  else if (ds.dv) openDevi(+ds.dv);
  else if ('begin' in ds) showAv(0);
  else if (ds.spot) { const d = DEVIS[+ds.spot]; closeSheet(); rclose(false); location.hash = 'meru'; showAv(d.av - 1); initMeru().then(() => spot(d)); }
  else if (ds.goto) { closeSheet(); rclose(false); location.hash = 'meru'; showAv(+ds.goto); }
  else if (ds.arc) reader(arcItems(+ds.arc), () => toast(`Āvaraṇa ${ds.arc} offered`));
  else if (ds.chant) {
    J.mantra = ds.chant; if (!PRESETS.includes(ds.chant)) J.custom = [ds.chant, ...J.custom.filter((x) => x !== ds.chant)].slice(0, 12);
    jsave(); closeSheet(); jreset(); renderJapa(); location.hash = 'japa';
  } else if (ds.copy) {
    try { navigator.clipboard.writeText(ds.copy).then(() => toast('Mantra copied'), () => toast('Copying is blocked here')); } catch { toast('Copying is blocked here'); }
  } else if (ds.kh) { const [si, ii] = ds.kh.split('.').map(Number), it = KH[si].items[ii]; sheet(`<p class="kick">${KH[si].t}</p><h2>${it[0]}</h2><p class="en">${it[1]}</p>`); }
  else if (ds.step) {
    const i = +ds.step, st = pujaState(), s = st.includes(i) ? st.filter((x) => x !== i) : [...st, i];
    LS.set('puja', { d: dayKey(), s }); renderPuja();
  } else if (ds.act === 'arcana') reader(arcItems(), () => toast('Navāvaraṇa arcana complete'));
  else if (ds.act === 'khadga' || 'recite' in ds) startKh();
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
buildRing(); renderJapa(); renderHist(); renderPuja(); route();
fetch(new URL('../data/devis.json', import.meta.url))
  .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
  .then((d) => {
    DEVIS = d.map((x, i) => ({ ...x, i }));
    if (cur == null) $('#avInfo').innerHTML = introHTML(); else showAv(cur);
    renderKh(); renderLearn();
  })
  .catch((e) => { $('#avInfo').innerHTML = `<p class="note">Could not load the devī data (${esc(e.message)}).</p>`; });
try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch { /* sandboxed */ }
