'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const COLORS = ['#e8506a', '#f48fb1', '#ffffff', '#ffd54f', '#ff9a3c', '#b388eb', '#7aa7ff', '#c62a47'];
const PAPERS = ['#f7c6d0', '#fff3d6', '#cfe8d5', '#d8d0f0', '#2d3a4a', '#e9c9a4', '#e8506a', '#b7d4f0'];
const WRAPS = [['paper', 'Paper'], ['vase', 'Glass vase'], ['jar', 'Jar'], ['basket', 'Basket']];
const LPS = [['cream', 'Cream'], ['floral', 'Floral'], ['night', 'Night'], ['kraft', 'Kraft'], ['blue', 'Blue'], ['plain', 'Plain']];
const FONTS = [['classic', 'Classic'], ['script', 'Script'], ['hand', 'Handwritten'], ['type', 'Typewriter']];
const MAX_FLOWERS = 18, MAX_PHOTOS = 6, MAX_FLOWER_PHOTOS = 4;
const STYLES = [['color', 'Color'], ['pressed', 'Pressed flower']];
const LAYOUTS = [['polaroid', 'Polaroids'], ['strip', 'Photo strip']];
const SEALS = [['none', 'None'], ['wax', 'Wax'], ['heart', 'Heart'], ['stamp', 'Stamp']];
const SEAL_COLORS = ['#b3263e', '#7a2a3a', '#2d3a4a', '#3d7d48', '#c9741f', '#5f43a8'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// traditional birth flower, short meaning, closest drawn flower, color
const BIRTH = [
  ['Carnation', 'fascination and love', 'peony', '#f48fb1'], ['Violet', 'faithfulness and modesty', 'lavender', '#b388eb'],
  ['Daffodil', 'new beginnings', 'tulip', '#ffd54f'], ['Daisy', 'innocence and loyal love', 'daisy', '#ffffff'],
  ['Lily of the valley', 'sweetness and happiness', 'lily', '#ffffff'], ['Rose', 'love and gratitude', 'rose', '#e8506a'],
  ['Larkspur', 'an open heart', 'lavender', '#7aa7ff'], ['Poppy', 'imagination and remembrance', 'poppy', '#ff9a3c'],
  ['Aster', 'patience and love', 'daisy', '#b388eb'], ['Marigold', 'warmth and creativity', 'sunflower', '#ff9a3c'],
  ['Chrysanthemum', 'loyalty and joy', 'peony', '#ffd54f'], ['Narcissus', 'hope and good wishes', 'cherry', '#ffffff'],
];

const HEART = 'M50 86C18 64 8 42 20 27C31 14 46 20 50 32C54 20 69 14 80 27C92 42 82 64 50 86Z';
const ENVS = {
  classic:  { n: 'Classic', env: 'classic',     paper: '#ffffff', flap: '#f1ece8', ink: '#2b2b2b', acc: '#3a3a3a', lining: 'plain',   stamp: false },
  love:     { n: 'Love letter', paper: '#fbdde2', flap: '#f6c3cc', ink: '#8a2a3f', acc: '#c62a47', lining: 'hearts',  stamp: true },
  kraft:    { n: 'Kraft',       paper: '#e2c49a', flap: '#d6b687', ink: '#4a3320', acc: '#8a5a2b', lining: 'plain',   stamp: false },
  airmail:  { n: 'Airmail',     paper: '#ffffff', flap: '#f4f4f4', ink: '#1f3a6b', acc: '#c62a47', lining: 'stripes', stamp: true },
  midnight: { n: 'Midnight',    paper: '#1f2740', flap: '#2b3555', ink: '#f2dfa5', acc: '#f2dfa5', lining: 'dots',    stamp: false },
  vintage:  { n: 'Vintage',     paper: '#efe3cf', flap: '#e4d3b3', ink: '#5a3d2b', acc: '#8a3b2b', lining: 'lines',   stamp: true },
};
const ENV_COLORS = ['#fbdde2', '#e2c49a', '#dfe9f5', '#e3efe0', '#e9e0f5', '#f6e7c1', '#1f2740', '#ffffff'];
const THEMES = {
  classic:    { n: 'Classic',     bg: ['#fbf8f6', '#fbf8f6'], stage: ['#ffffff', '#f4eeea'], accent: '#3a3a3a', wrap: 'paper',  paper: '#f7c6d0', lp: 'cream',  font: 'classic', color: '#e8506a', starter: '' },
  valentine:  { n: 'Valentine', env: 'love',   bg: ['#fdf6f7', '#fdf6f7'], stage: ['#ffffff', '#f9e4e8'], accent: '#b3263e', wrap: 'paper',  paper: '#e8506a', lp: 'floral', font: 'script',  color: '#c62a47', starter: 'Every day with you feels like Valentine’s Day. Thank you for being mine.' },
  birthday:   { n: 'Birthday', env: 'classic',    bg: ['#fffcf3', '#fffcf3'], stage: ['#ffffff', '#fff3d1'], accent: '#c9741f', wrap: 'jar',    paper: '#fff3d6', lp: 'blue',   font: 'hand',    color: '#ffd54f', starter: 'Happy birthday! I hope today is full of everything that makes you smile.' },
  anniversary:{ n: 'Anniversary', env: 'midnight', bg: ['#f9f7fd', '#f9f7fd'], stage: ['#ffffff', '#ece5f9'], accent: '#5f43a8', wrap: 'vase',   paper: '#d8d0f0', lp: 'night',  font: 'script',  color: '#b388eb', starter: 'Another year, and I would choose you all over again.' },
  sorry:      { n: 'I’m sorry', env: 'classic',   bg: ['#f6f9fd', '#f6f9fd'], stage: ['#ffffff', '#e3edf8'], accent: '#3f6fae', wrap: 'paper',  paper: '#b7d4f0', lp: 'plain',  font: 'hand',    color: '#ffffff', starter: 'I’m sorry. You matter more to me than being right. Can we talk?' },
  spring:     { n: 'Spring', env: 'vintage',      bg: ['#f7fbf5', '#f7fbf5'], stage: ['#ffffff', '#e8f3e4'], accent: '#3d7d48', wrap: 'basket', paper: '#e9c9a4', lp: 'floral', font: 'hand',    color: '#f48fb1', starter: 'Just a little spring for your day, because you make everything bloom.' },
  holiday:    { n: 'Holiday', env: 'kraft',     bg: ['#f7faf7', '#f7faf7'], stage: ['#ffffff', '#f6e6e6'], accent: '#a82339', wrap: 'paper',  paper: '#cfe8d5', lp: 'kraft',  font: 'type',    color: '#c62a47', starter: 'Wishing you warmth and joy this season. You are my favorite part of it.' },
};

/* ---------- colour helper ---------- */
function shade(hex, p) {
  const n = parseInt(hex.slice(1), 16);
  const f = c => Math.round(p < 0 ? c * (1 + p) : c + (255 - c) * p);
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join('');
}
const ring = (n, cx, cy, d, rx, ry, fill, stroke) => Array.from({ length: n }, (_, i) =>
  `<ellipse cx="${cx}" cy="${cy - d}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width=".8" transform="rotate(${i * 360 / n} ${cx} ${cy})"/>`).join('');

/* ---------- flower heads (100x100) ---------- */
const FLOWERS = {
  rose: { name: 'Rose', meaning: 'Love and passion', svg: c => `<circle cx="50" cy="50" r="40" fill="${shade(c,-.25)}"/>` +
      ring(6, 50, 50, 20, 17, 20, c, shade(c,-.3)) + ring(5, 50, 50, 10, 11, 13, shade(c,.1), shade(c,-.3)) +
      `<circle cx="50" cy="50" r="9" fill="${shade(c,-.2)}"/><path d="M42 50a8 8 0 0 1 16 0M45 52a5 5 0 0 1 10 0" fill="none" stroke="${shade(c,-.45)}" stroke-width="1.5"/>` },
  tulip: { name: 'Tulip', meaning: 'Perfect love', svg: c => `<path d="M22 30 Q20 78 50 88 Q80 78 78 30 L64 50 L50 22 L36 50Z" fill="${c}" stroke="${shade(c,-.3)}" stroke-width="1.2"/>` +
      `<path d="M36 50 Q30 80 50 88 Q42 66 50 22Z" fill="${shade(c,.15)}"/><path d="M64 50 Q70 80 50 88 Q58 66 50 22Z" fill="${shade(c,-.12)}"/>` },
  daisy: { name: 'Daisy', meaning: 'Loyal love and innocence', svg: c => ring(14, 50, 50, 31, 6, 17, c, shade(c,-.25)) + `<circle cx="50" cy="50" r="12" fill="#ffc83d" stroke="#d9971c" stroke-width="1.2"/>` },
  sunflower: { name: 'Sunflower', meaning: 'Adoration and happiness', svg: c => ring(18, 50, 50, 34, 6, 15, c, shade(c,-.3)) + ring(18, 50, 50, 30, 5.5, 13, shade(c,.12), shade(c,-.3)) +
      `<circle cx="50" cy="50" r="17" fill="#5b3a1e"/><circle cx="50" cy="50" r="11" fill="#7a4e26"/>` + [[44,46],[56,46],[50,54],[44,56],[56,56],[50,45]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.4" fill="#3a2410"/>`).join('') },
  lily: { name: 'Lily', meaning: 'Devotion and pure heart', svg: c => `<g>${Array.from({length:6},(_,i)=>`<path d="M50 50 Q36 28 50 6 Q64 28 50 50Z" fill="${i%2?c:shade(c,.15)}" stroke="${shade(c,-.3)}" stroke-width=".8" transform="rotate(${i*60} 50 50)"/>`).join('')}</g>` +
      Array.from({length:6},(_,i)=>`<line x1="50" y1="50" x2="50" y2="30" stroke="#a3452f" stroke-width="1.2" transform="rotate(${i*60+30} 50 50)"/><circle cx="50" cy="29" r="2" fill="#d9741f" transform="rotate(${i*60+30} 50 50)"/>`).join('') },
  peony: { name: 'Peony', meaning: 'Romance and good fortune', svg: c => ring(9, 50, 50, 26, 15, 17, shade(c,-.1), shade(c,-.35)) + ring(8, 50, 50, 17, 13, 14, c, shade(c,-.3)) + ring(6, 50, 50, 9, 10, 11, shade(c,.18), shade(c,-.3)) + `<circle cx="50" cy="50" r="5" fill="${shade(c,-.3)}"/>` },
  cherry: { name: 'Blossom', meaning: 'New beginnings and fleeting beauty', svg: c => Array.from({length:5},(_,i)=>`<path d="M50 50 C28 34 34 8 46 10 L50 17 L54 10 C66 8 72 34 50 50Z" fill="${c}" stroke="${shade(c,-.25)}" stroke-width=".8" transform="rotate(${i*72} 50 50)"/>`).join('') +
      `<circle cx="50" cy="50" r="6" fill="${shade(c,-.3)}"/>` + Array.from({length:7},(_,i)=>`<circle cx="50" cy="41" r="1.5" fill="#ffd54f" transform="rotate(${i*51} 50 50)"/>`).join('') },
  poppy: { name: 'Poppy', meaning: 'Dreams and remembrance', svg: c => ring(4, 50, 50, 24, 25, 24, c, shade(c,-.3)) + ring(4, 50, 50, 18, 16, 16, shade(c,.12), 'none').replace(/rotate\((\d+)/g, (m, a) => 'rotate(' + (+a + 45)) +
      `<circle cx="50" cy="50" r="9" fill="#2b2230"/>` + Array.from({length:12},(_,i)=>`<circle cx="50" cy="38" r="1.3" fill="#fff" transform="rotate(${i*30} 50 50)"/>`).join('') },
  lavender: { name: 'Lavender', meaning: 'Devotion and calm', svg: c => Array.from({length:8},(_,i)=>`<ellipse cx="${i%2?44:56}" cy="${14+i*10}" rx="7" ry="5.5" fill="${i%3?c:shade(c,.2)}" stroke="${shade(c,-.3)}" stroke-width=".7" transform="rotate(${i%2?-25:25} ${i%2?44:56} ${14+i*10})"/>`).join('') + `<ellipse cx="50" cy="8" rx="5" ry="6" fill="${c}"/>` },
};
const flowerInner = (t, c, p, id) => FLOWERS[t].svg(c) + (p ?
  `<clipPath id="${id}"><circle cx="50" cy="50" r="17"/></clipPath><circle cx="50" cy="50" r="19.5" fill="#fff"/><image href="${p}" x="31" y="31" width="38" height="38" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>` : '');
const flowerSVG = (t, c, p, id = 'x') => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${flowerInner(t, c, p, id)}</svg>`;

/* ---------- state ---------- */
const blank = () => ({ fl: [], wrap: 'paper', paper: PAPERS[0], theme: 'classic', lp: 'cream', font: 'classic', to: '', from: '', letter: '', photos: [], caps: [], date: '', reply: false, env: { s: 'classic', c: '', st: false }, style: 'color', layout: 'polaroid', slow: true, seal: { t: 'none', m: '', c: SEAL_COLORS[0] } });
let S = blank();
let newColor = COLORS[0], selected = -1, previewing = false, replyFor = '';
const VW = 400, VH = 520;

function sanitize(d) {
  d = d && typeof d === 'object' ? d : {};
  const col = (c, def) => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c) ? c : def;
  const img = p => typeof p === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p) && p.length < 600000 ? p : null;
  const num = (n, a, b, def) => Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : def;
  const str = (s, n) => typeof s === 'string' ? s.slice(0, n) : '';
  const o = blank();
  o.wrap = WRAPS.some(w => w[0] === d.wrap) ? d.wrap : 'paper'; o.paper = col(d.paper, PAPERS[0]);
  o.theme = THEMES[d.theme] ? d.theme : 'classic';
  o.lp = LPS.some(x => x[0] === d.lp) ? d.lp : 'cream'; o.font = FONTS.some(x => x[0] === d.font) ? d.font : 'classic';
  o.to = str(d.to, 40); o.from = str(d.from, 40); o.letter = str(d.letter, 1200);
  o.style = d.style === 'pressed' ? 'pressed' : 'color'; o.layout = d.layout === 'strip' ? 'strip' : 'polaroid'; o.slow = d.slow !== false;
  const sl = d.seal && typeof d.seal === 'object' ? d.seal : {};
  o.seal = { t: ['wax', 'heart', 'stamp'].includes(sl.t) ? sl.t : 'none', m: str(sl.m, 2).replace(/[<>&"']/g, ''), c: col(sl.c, SEAL_COLORS[0]) };
  const ev = d.env && typeof d.env === 'object' ? d.env : {};
  o.env = { s: ENVS[ev.s] ? ev.s : 'classic', c: typeof ev.c === 'string' && /^#[0-9a-f]{6}$/i.test(ev.c) ? ev.c : '', st: !!ev.st };
  o.date = typeof d.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d.date) ? d.date : ''; o.reply = !!d.reply;
  (Array.isArray(d.photos) ? d.photos : []).slice(0, MAX_PHOTOS).forEach((p, i) => { if (img(p)) { o.photos.push(p); o.caps.push(str(Array.isArray(d.caps) ? d.caps[i] : '', 40)); } });
  (Array.isArray(d.fl) ? d.fl : []).slice(0, MAX_FLOWERS).forEach(f => {
    if (f && Object.prototype.hasOwnProperty.call(FLOWERS, f.t))
      o.fl.push({ t: f.t, c: col(f.c, COLORS[0]), x: num(f.x, .03, .97, .5), y: num(f.y, .03, .8, .3), s: num(f.s, .08, .45, .22), n: str(f.n, 80), p: img(f.p) });
  });
  return o;
}

/* ---------- themes ---------- */
function paintTheme(key) {
  const t = THEMES[key] || THEMES.classic, r = document.documentElement.style;
  r.setProperty('--bg1', t.bg[0]); r.setProperty('--bg2', t.bg[1]);
  r.setProperty('--stage1', t.stage[0]); r.setProperty('--stage2', t.stage[1]); r.setProperty('--rose', t.accent);
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t.bg[1];
}
function applyTheme(key) {
  const t = THEMES[key]; S.theme = key;
  Object.assign(S, { wrap: t.wrap, paper: t.paper, lp: t.lp, font: t.font }); newColor = t.color;
  S.env = { s: t.env, c: '', st: ENVS[t.env].stamp }; if (key === 'valentine' && S.seal.t === 'none') S.seal = { t: 'heart', m: S.seal.m, c: '#b3263e' };
  if (!S.letter.trim() && t.starter) S.letter = t.starter;
  paintTheme(key); syncUI(); save();
}

/* ---------- stage rendering ---------- */
const glass = () => S.wrap === 'vase' || S.wrap === 'jar';
const leafY = () => glass() ? 396 : 410, baseY = () => glass() ? 478 : 410;
function leaves() {
  const g = '#4f9a5a', g2 = '#3b7d47';
  const leaf = (r, f) => `<path d="M0 0 Q18 -22 0 -60 Q-18 -22 0 0Z" fill="${f}" transform="translate(200 ${leafY()}) rotate(${r})"/>`;
  return leaf(-58, g) + leaf(58, g) + leaf(-30, g2) + leaf(30, g2) + leaf(-85, g2) + leaf(85, g);
}
const stemPath = f => { const x = f.x * VW, y = f.y * VH, by = baseY();
  return `<path d="M${x} ${y} Q${(x + 200) / 2 + (x - 200) * .1} ${(y + by) / 2 + 30} 200 ${by}" stroke="${S.style === 'pressed' ? '#5d7a4e' : '#3f8a4c'}" stroke-width="${S.style === 'pressed' ? 2 : 3.5}" fill="none" stroke-linecap="round"/>`; };
const stemsInner = () => leaves() + S.fl.map(stemPath).join('');
function wrapInner() {
  const p = S.paper, d = shade(p, -.2), dd = shade(p, -.4), l = shade(p, .25);
  if (S.wrap === 'vase') return `<path d="M152 392 H248 Q258 392 258 404 Q300 440 288 492 Q284 520 252 520 H148 Q116 520 112 492 Q100 440 142 404 Q142 392 152 392Z" fill="${p}" fill-opacity=".4" stroke="${dd}" stroke-width="2"/>` +
    `<path d="M128 452 Q200 440 272 452 Q282 480 276 500 Q272 518 250 518 H150 Q128 518 124 500 Q118 480 128 452Z" fill="${shade(p,.35)}" fill-opacity=".6"/>` +
    `<path d="M138 430 Q122 470 128 500" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>`;
  if (S.wrap === 'jar') return `<path d="M132 398 H268 Q290 410 290 440 V496 Q290 520 266 520 H134 Q110 520 110 496 V440 Q110 410 132 398Z" fill="${p}" fill-opacity=".45" stroke="${dd}" stroke-width="2"/>` +
    `<rect x="126" y="388" width="148" height="16" rx="4" fill="#b9b9c4" stroke="#8d8d9b"/><rect x="150" y="440" width="100" height="46" rx="6" fill="#fffdf6" stroke="${dd}"/>` +
    `<path d="M172 463 H228" stroke="${dd}" stroke-width="2"/><path d="M122 430 Q116 470 122 500" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>`;
  if (S.wrap === 'basket') { let w = '';
    for (let i = 0; i < 8; i++) { const y = 410 + i * 14, k = (y - 392) * .172; w += `<path d="M${90 + k} ${y} H${310 - k}" stroke="${dd}" stroke-width="2"/>`; }
    for (let x = 130; x <= 270; x += 20) w += `<path d="M${x} 400 L${200 + (x - 200) * .9} 520" stroke="${d}" stroke-width="3" opacity=".6"/>`;
    return `<path d="M90 392 H310 L288 520 H112Z" fill="${p}" stroke="${dd}" stroke-width="2"/>${w}<rect x="84" y="384" width="232" height="16" rx="8" fill="${shade(p, -.12)}" stroke="${dd}" stroke-width="1.5"/>`; }
  return `<path d="M60 360 Q200 395 340 360 L226 520 L174 520Z" fill="${p}" stroke="${d}" stroke-width="1.5"/>` +
    `<path d="M60 360 Q200 395 340 360 L300 395 Q200 420 100 395Z" fill="${l}" opacity=".7"/><path d="M200 395 L226 520 L174 520Z" fill="${d}" opacity=".35"/>` +
    `<g transform="translate(200 410)"><path d="M0 0 L-38 -18 Q-46 0 -38 18Z" fill="#e8506a"/><path d="M0 0 L38 -18 Q46 0 38 18Z" fill="#e8506a"/><circle r="8" fill="#c62a47"/><path d="M-4 6 L-18 40 L-8 34 L-2 44Z M4 6 L18 40 L8 34 L2 44Z" fill="#e8506a"/></g>`;
}
function renderStage(el, interactive, pre) {
  el.classList.toggle('pressed', S.style === 'pressed');
  el.innerHTML = `<svg class="stems" viewBox="0 0 ${VW} ${VH}">${stemsInner()}</svg>` +
    S.fl.map((f, i) => `<div class="fl${interactive && i === selected ? ' sel' : ''}" data-i="${i}" style="left:${f.x * 100}%;top:${f.y * 100}%;width:${f.s * 100}%;aspect-ratio:1;z-index:${i}">${flowerSVG(f.t, f.c, f.p, pre + i)}</div>`).join('') +
    `<svg class="wrap" viewBox="0 0 ${VW} ${VH}">${wrapInner()}</svg>`;
  if (interactive) attachDrag(el);
}
function attachDrag(el) {
  el.querySelectorAll('.fl').forEach(n => n.addEventListener('pointerdown', e => {
    e.preventDefault();
    const i = +n.dataset.i; selected = i; updateTools();
    el.querySelectorAll('.fl').forEach(m => m.classList.toggle('sel', m === n));
    n.setPointerCapture(e.pointerId);
    const move = ev => {
      const r = el.getBoundingClientRect(), f = S.fl[i];
      f.x = Math.min(.95, Math.max(.05, (ev.clientX - r.left) / r.width));
      f.y = Math.min(.74, Math.max(.05, (ev.clientY - r.top) / r.height));
      n.style.left = f.x * 100 + '%'; n.style.top = f.y * 100 + '%';
      el.querySelector('svg.stems').innerHTML = stemsInner();
    };
    const up = () => { n.removeEventListener('pointermove', move); n.removeEventListener('pointerup', up); n.removeEventListener('pointercancel', up); save(); };
    n.addEventListener('pointermove', move); n.addEventListener('pointerup', up); n.addEventListener('pointercancel', up);
  }));
}
const stage = $('#stage');
const draw = () => renderStage(stage, true, 'b');

/* ---------- builder UI ---------- */
function swatches(box, list, cur, onPick) {
  box.innerHTML = list.map(c => `<button class="sw${c === cur ? ' on' : ''}" style="background:${c}" data-c="${c}" aria-label="color ${c}"></button>`).join('');
  box.onclick = e => { const c = e.target.dataset.c; if (c) onPick(c); };
}
function chips(box, items, cur, onPick, extra) {
  box.innerHTML = items.map(([k, label]) => `<button class="chip${extra ? ' ' + extra(k) : ''}${k === cur ? ' on' : ''}" data-k="${k}">${label}</button>`).join('');
  box.onclick = e => { const b = e.target.closest('[data-k]'); if (b) onPick(b.dataset.k); };
}
function updateTools() {
  const f = S.fl[selected], t = $('#sel-tools'); t.hidden = !f; document.body.classList.toggle('has-tools', !!f);
  if (!f) return;
  swatches($('#sel-colors'), COLORS, f.c, c => { f.c = c; draw(); updateTools(); save(); });
  $('#fl-note').value = f.n || ''; $('#fl-meaning').textContent = FLOWERS[f.t].name + ' — ' + FLOWERS[f.t].meaning;
  $('#nophoto').hidden = !f.p;
}
function addFlower(t, c = newColor, pos) {
  if (S.fl.length >= MAX_FLOWERS) return alert('That is a full bouquet! Remove one to add another.');
  const a = (Math.random() - .5) * 1.5, r = .1 + Math.random() * .22;
  S.fl.push({ t, c, x: pos ? pos[0] : .5 + Math.sin(a) * r * 1.5, y: pos ? pos[1] : .36 - Math.cos(a) * r * .6 + Math.random() * .12, s: t === 'lavender' ? .17 : .22, n: '', p: null });
  selected = S.fl.length - 1; draw(); updateTools(); save();
}
$('#palette').innerHTML = Object.entries(FLOWERS).map(([k, v]) => `<button data-t="${k}" title="${v.name}: ${v.meaning}">${flowerSVG(k, COLORS[0])}${v.name}</button>`).join('');
$('#palette').onclick = e => { const b = e.target.closest('button'); if (b) addFlower(b.dataset.t); };
function refreshPalette() { document.querySelectorAll('#palette button').forEach(b => b.querySelector('svg').outerHTML = flowerSVG(b.dataset.t, newColor)); }
$('#sel-tools').onclick = e => {
  const a = e.target.dataset.act, f = S.fl[selected]; if (!a || !f) return;
  if (a === 'bigger') f.s = Math.min(.45, f.s + .03);
  if (a === 'smaller') f.s = Math.max(.1, f.s - .03);
  if (a === 'front') { S.fl.push(S.fl.splice(selected, 1)[0]); selected = S.fl.length - 1; }
  if (a === 'del') { S.fl.splice(selected, 1); selected = -1; }
  if (a === 'nophoto') f.p = null;
  draw(); updateTools(); save();
};
$('#fl-note').oninput = e => { const f = S.fl[selected]; if (f) { f.n = e.target.value; save(); } };
$('#fl-photo').onchange = async e => {
  const f = S.fl[selected], file = e.target.files[0]; e.target.value = '';
  if (!f || !file) return;
  if (!f.p && S.fl.filter(x => x.p).length >= MAX_FLOWER_PHOTOS) return alert('Up to ' + MAX_FLOWER_PHOTOS + ' photo flowers, to keep the link short.');
  try { f.p = await resize(file, 160, .65); draw(); updateTools(); save(); } catch { alert('Could not read that image.'); }
};
stage.addEventListener('pointerdown', e => { if (!e.target.closest('.fl') && selected >= 0) { selected = -1; draw(); updateTools(); } });
document.addEventListener('keydown', e => {
  if (selected < 0 || $('#builder').hidden || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const f = S.fl[selected], k = e.key, st = .015;
  if (k === 'Delete' || k === 'Backspace') { S.fl.splice(selected, 1); selected = -1; }
  else if (k.startsWith('Arrow')) { e.preventDefault(); f.x = Math.min(.95, Math.max(.05, f.x + (k === 'ArrowRight' ? st : k === 'ArrowLeft' ? -st : 0))); f.y = Math.min(.74, Math.max(.05, f.y + (k === 'ArrowDown' ? st : k === 'ArrowUp' ? -st : 0))); }
  else return;
  draw(); updateTools(); save();
});
$('#random').onclick = () => {
  S.fl = []; const types = Object.keys(FLOWERS).filter(t => t !== 'lavender'), main = COLORS[Math.random() * COLORS.length | 0];
  for (let i = 0; i < 9; i++) { const a = -1 + i * .25; addFlower(types[Math.random() * types.length | 0], Math.random() < .6 ? main : COLORS[Math.random() * COLORS.length | 0],
    [.5 + Math.sin(a) * (.18 + Math.random() * .12), .34 - Math.cos(a) * .12 + Math.random() * .12 + (i % 2) * .08]); }
  addFlower('lavender', '#b388eb', [.3, .3]); addFlower('lavender', '#b388eb', [.7, .3]); selected = -1; draw(); updateTools();
};
$('#clear').onclick = () => { S.fl = []; selected = -1; draw(); updateTools(); save(); };
['to', 'from', 'letter'].forEach(k => $('#' + k).addEventListener('input', e => { S[k] = e.target.value; save(); }));
$('#date').onchange = e => { S.date = e.target.value; save(); };
$('#env-reset').onclick = () => { S.env.c = ''; syncUI(); save(); };
$('#env-stamp').onchange = e => { S.env.st = e.target.checked; syncUI(); save(); };
$('#slow').onchange = e => { S.slow = e.target.checked; save(); };
$('#seal-m').oninput = e => { S.seal.m = e.target.value.replace(/[<>&"']/g, '').slice(0, 2); save(); };
$('#reply').onchange = e => { S.reply = e.target.checked; save(); };

function syncUI() {
  $('#to').value = S.to; $('#from').value = S.from; $('#letter').value = S.letter; $('#date').value = S.date; $('#reply').checked = S.reply;
  $('#date').min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  swatches($('#new-colors'), COLORS, newColor, c => { newColor = c; syncUI(); refreshPalette(); });
  swatches($('#papers'), PAPERS, S.paper, c => { S.paper = c; syncUI(); save(); });
  chips($('#themes'), Object.entries(THEMES).map(([k, t]) => [k, t.n]), S.theme, applyTheme);
  chips($('#wraps'), WRAPS, S.wrap, k => { S.wrap = k; syncUI(); save(); });
  chips($('#lps'), LPS, S.lp, k => { S.lp = k; syncUI(); save(); }, k => 'lpc paper-sw lp-' + k);
  chips($('#fonts'), FONTS, S.font, k => { S.font = k; syncUI(); save(); }, k => 'f-' + k);
  chips($('#styles'), STYLES, S.style, k => { S.style = k; syncUI(); save(); });
  chips($('#layouts'), LAYOUTS, S.layout, k => { S.layout = k; syncUI(); save(); });
  chips($('#seals'), SEALS, S.seal.t, k => { S.seal.t = k; syncUI(); save(); });
  swatches($('#seal-colors'), SEAL_COLORS, S.seal.c, c => { S.seal.c = c; syncUI(); save(); });
  chips($('#envs'), Object.entries(ENVS).map(([k, e]) => [k, e.n]), S.env.s, k => {
    S.env = { s: k, c: S.env.c, st: ENVS[k].stamp };
    if (k === 'love' && S.seal.t === 'none') S.seal = { t: 'heart', m: S.seal.m, c: '#b3263e' };
    syncUI(); save(); });
  swatches($('#env-colors'), ENV_COLORS, S.env.c, c => { S.env.c = c; syncUI(); save(); });
  $('#env-reset').hidden = !S.env.c; $('#env-stamp').checked = S.env.st; $('#env-prev').innerHTML = envSVG('p');
  $('#seal-m').value = S.seal.m; $('#slow').checked = S.slow;
  $('#letter').className = `paper lp-${S.lp} f-${S.font}`;
  refreshPalette(); drawPhotos(); draw(); updateTools();
}

/* ---------- photos ---------- */
function resize(file, max = 360, q = .55) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const s = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * s)); c.height = Math.max(1, Math.round(img.height * s)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', q)); };
    img.onerror = rej; img.src = url;
  });
}
$('#photo-in').onchange = async e => {
  for (const f of e.target.files) { if (S.photos.length >= MAX_PHOTOS) break; try { S.photos.push(await resize(f)); S.caps.push(''); } catch {} }
  e.target.value = ''; drawPhotos(); save();
};
function drawPhotos() { $('#photo-list').innerHTML = S.photos.map((p, i) => `<div><img src="${p}" alt="Photo ${i + 1}"><b data-i="${i}" role="button" aria-label="Remove photo">×</b><input data-c="${i}" maxlength="40" placeholder="Caption" value="${esc(S.caps[i] || '')}"></div>`).join(''); }
$('#photo-list').onclick = e => { if (e.target.dataset.i) { const i = +e.target.dataset.i; S.photos.splice(i, 1); S.caps.splice(i, 1); drawPhotos(); save(); } };
$('#photo-list').oninput = e => { if (e.target.dataset.c !== undefined) { S.caps[+e.target.dataset.c] = e.target.value; save(); } };

/* ---------- draft ---------- */
function save() { try { localStorage.setItem('bouquet-draft', JSON.stringify(S)); } catch {} }
function load() { try { const d = JSON.parse(localStorage.getItem('bouquet-draft')); if (d) S = sanitize(d); } catch {} }

/* ---------- encode / encrypt ---------- */
const toB64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const fromB64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const pipe = async (data, Stream) => new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new Stream('deflate-raw'))).arrayBuffer());
async function deriveKey(pw, salt) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
async function makeCode(state, pw) {
  const raw = await pipe(JSON.stringify(state), CompressionStream);
  if (!pw) return 'g=' + toB64(raw);
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await deriveKey(pw, salt), raw));
  const out = new Uint8Array(28 + ct.length); out.set(salt); out.set(iv, 16); out.set(ct, 28);
  return 'e=' + toB64(out);
}
async function readCode(kind, code, pw) {
  let raw = fromB64(code);
  if (kind === 'e') { const key = await deriveKey(pw, raw.slice(0, 16)); raw = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(16, 28) }, key, raw.slice(28))); }
  return sanitize(JSON.parse(new TextDecoder().decode(await pipe(raw, DecompressionStream))));
}

/* ---------- share + QR ---------- */
$('#share').onclick = async () => {
  if (!S.fl.length) return alert('Add at least one flower first.');
  const pw = $('#pw').value;
  if (pw && !(window.crypto && crypto.subtle)) return alert('Passwords need a secure (https) page. Open this site over https, or remove the password.');
  $('#share').disabled = true;
  try {
    const url = location.href.split('#')[0] + '#' + await makeCode(S, pw);
    $('#share-out').hidden = false; $('#share-url').value = url;
    const kb = Math.max(1, Math.round(url.length / 1024));
    $('#share-info').textContent = kb + ' KB' + (pw ? ' · password protected' : '') + (kb > 60 ? ' · long link: if an app cuts it off, use fewer photos' : '');
    $('#native-share').hidden = !navigator.share;
    drawQR(url);
  } catch (e) { alert('Could not create the link: ' + e.message); }
  $('#share').disabled = false;
};
function paintQR(c, url) {
  const q = qrcode(0, 'L'); q.addData(url); q.make();
  const n = q.getModuleCount(), cell = 6, m = 4, ctx = c.getContext('2d');
  c.width = c.height = (n + m * 2) * cell; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.fillStyle = '#1f1f1f';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) ctx.fillRect((k + m) * cell, (r + m) * cell, cell, cell);
}
function qrDataURL(url) {
  if (!url || url.length > 2900 || typeof qrcode === 'undefined') return '';
  try { const c = document.createElement('canvas'); paintQR(c, url); return c.toDataURL('image/png'); } catch { return ''; }
}
function drawQR(url) {
  const box = $('#qr-box'), note = $('#qr-note');
  box.hidden = true; note.hidden = true;
  if (url.length > 2900) { note.hidden = false; note.textContent = 'This link is too long for a QR code. Remove photos (or photo flowers) to get a QR code.'; return; }
  try { paintQR($('#qr'), url); box.hidden = false; } catch { note.hidden = false; note.textContent = 'Could not make a QR code for this link.'; }
}
$('#qr-dl').onclick = () => $('#qr').toBlob(b => download(b, 'bouquet-qr.png'));
$('#copy').onclick = async () => { const i = $('#share-url'); i.select(); try { await navigator.clipboard.writeText(i.value); } catch { document.execCommand('copy'); } $('#copy').textContent = 'Copied '; setTimeout(() => $('#copy').textContent = 'Copy link', 1500); };
$('#native-share').onclick = () => navigator.share({ title: 'A bouquet for you', url: $('#share-url').value }).catch(() => {});
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }

/* ---------- seal ---------- */
function sealSVG(seal, id) {
  const c = seal.c, m = esc((seal.m || '').toUpperCase()), fs = m.length > 1 ? 30 : 38;
  const txt = col => `<text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-style="italic" font-size="${fs}" fill="${col}">${m}</text>`;
  if (seal.t === 'wax') return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 5C66 3 81 11 89 25C98 41 97 62 87 76C77 91 59 98 42 94C25 90 10 79 6 61C2 43 10 25 24 14C32 8 41 6 50 5Z" fill="${c}"/><circle cx="50" cy="50" r="33" fill="none" stroke="${shade(c, .35)}" stroke-width="1.5" opacity=".7"/>${txt(shade(c, .7))}</svg>`;
  if (seal.t === 'heart') return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${HEART}" fill="${c}"/><path d="${HEART}" transform="translate(11 11) scale(.78)" fill="none" stroke="${shade(c, .35)}" stroke-width="1.6" opacity=".7"/>${txt(shade(c, .7))}</svg>`;
  let holes = ''; for (let k = 0; k < 8; k++) { const v = 9 + k * 11.7; holes += `<circle cx="${v}" cy="4" r="3.3"/><circle cx="${v}" cy="96" r="3.3"/><circle cx="4" cy="${v}" r="3.3"/><circle cx="96" cy="${v}" r="3.3"/>`; }
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><mask id="sm${id}"><rect width="100" height="100" fill="#fff"/><g fill="#000">${holes}</g></mask><rect x="3" y="3" width="94" height="94" fill="${c}" mask="url(#sm${id})"/><rect x="15" y="15" width="70" height="70" fill="none" stroke="#fff" stroke-width="1.3" opacity=".85"/>${txt('#fff')}</svg>`;
}
const lum = hex => { const n = parseInt(hex.slice(1), 16); return (n >> 16) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11; };
function envSVG(id) {
  const p = ENVS[S.env.s], custom = !!S.env.c, paper = S.env.c || p.paper, dark = lum(paper) < 110;
  const flap = custom ? shade(paper, dark ? .12 : -.07) : p.flap, ink = custom ? (dark ? '#f2dfa5' : '#4a2b36') : p.ink, acc = custom ? ink : p.acc;
  const ln = dark ? shade(paper, .3) : shade(paper, -.16), lin = p.lining, base = shade(flap, dark ? .1 : .4);
  const pat = { plain: '', hearts: `<rect width="22" height="22" fill="${base}"/><path d="${HEART}" transform="translate(3 3) scale(.11)" fill="${acc}" opacity=".4"/><path d="${HEART}" transform="translate(14 14) scale(.11)" fill="${acc}" opacity=".4"/>`,
    stripes: `<rect width="48" height="30" fill="#fff"/><rect x="6" width="12" height="30" fill="#c62a47" transform="skewX(0)"/><rect x="30" width="12" height="30" fill="#2a4a8a"/>`,
    dots: `<rect width="22" height="22" fill="${base}"/><circle cx="4" cy="5" r="1.3" fill="#f2dfa5"/><circle cx="15" cy="14" r="1" fill="#f2dfa5"/>`,
    lines: `<rect width="20" height="8" fill="${base}"/><path d="M0 .5H20" stroke="${shade(flap, -.18)}" stroke-width="1"/>` }[lin];
  const size = lin === 'stripes' ? 'width="48" height="30" patternTransform="rotate(45)"' : lin === 'lines' ? 'width="20" height="8"' : 'width="22" height="22"';
  const fill = lin === 'plain' ? base : `url(#ep${id})`;
  const poly = '0.5,0.5 339.5,0.5 170,128';
  const air = lin === 'stripes' ? `<rect x="5" y="5" width="330" height="220" fill="none" stroke="#c62a47" stroke-width="3" stroke-dasharray="14 14"/><rect x="5" y="5" width="330" height="220" fill="none" stroke="#2a4a8a" stroke-width="3" stroke-dasharray="14 14" stroke-dashoffset="14"/>` : '';
  const name = S.to ? `<text x="170" y="204" text-anchor="middle" font-family="'Dancing Script','Segoe Script','Snell Roundhand','Brush Script MT',cursive" font-size="26" fill="${ink}">For ${esc(S.to)}</text>` : '';
  let holes = ''; for (let k = 0; k < 6; k++) { const v = 4 + k * 8.4; holes += `<circle cx="${v}" cy="0" r="2"/><circle cx="${v}" cy="46" r="2"/><circle cx="0" cy="${v}" r="2"/><circle cx="38" cy="${v}" r="2"/>`; }
  const stamp = S.env.st ? `<g transform="translate(288 164) rotate(4 19 23)"><mask id="es${id}"><rect width="38" height="46" fill="#fff"/><g fill="#000">${holes}</g></mask><rect x=".5" y=".5" width="37" height="45" fill="#fffdf6" mask="url(#es${id})"/><path d="${HEART}" transform="translate(6 8) scale(.26)" fill="${p.acc === '#3a3a3a' ? '#c62a47' : p.acc}"/></g>` : '';
  const seal = S.seal.t === 'none' ? `<circle cx="170" cy="124" r="7" fill="${acc}"/>` : `<g class="env-seal-g"><svg x="142" y="96" width="56" height="56" viewBox="0 0 100 100" overflow="visible">${sealSVG(S.seal, 'e' + id).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>`;
  const flapG = cls => `<g class="${cls}"><polygon points="${poly}" fill="${cls === 'env-flap-in' ? fill : flap}" stroke="${ln}"/></g>`;
  return `<svg class="env-svg" viewBox="0 0 340 230" aria-hidden="true"><defs>${pat ? `<pattern id="ep${id}" ${size} patternUnits="userSpaceOnUse">${pat}</pattern>` : ''}</defs>` +
    flapG('env-flap-in') + `<g class="env-letter"><rect x="22" y="14" width="296" height="190" fill="#fffdf6" stroke="#e8d9c4"/>${[44, 70, 96, 122].map(y => `<path d="M42 ${y}H298" stroke="#e8d9c4"/>`).join('')}</g>` +
    `<rect x=".5" y=".5" width="339" height="229" fill="${paper}" stroke="${ln}"/>${air}<path d="M.5 229.5L170 118L339.5 229.5" fill="none" stroke="${ln}"/>${name}${stamp}` +
    `<g class="env-flap-top"><polygon points="${poly}" fill="${flap}" stroke="${ln}"/></g><g class="env-seal">${seal}</g></svg>`;
}

/* ---------- full bouquet picture (image export + print) ---------- */
const PRESS = '0.61 0.27 0.07 0 0  0.12 0.80 0.06 0 0  0.10 0.19 0.44 0 0  0 0 0 0.92 0';
function bouquetSVG(W, H, pre) {
  const th = THEMES[S.theme], pr = S.style === 'pressed';
  const heads = S.fl.map((f, i) => { const sz = f.s * VW;
    return `<svg x="${f.x * VW - sz / 2}" y="${f.y * VH - sz / 2}" width="${sz}" height="${sz}" viewBox="0 0 100 100">${flowerInner(f.t, f.c, f.p, pre + i)}</svg>`; }).join('');
  const cap = S.to ? `<text x="200" y="34" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="20" fill="#4a2b36">For ${esc(S.to)}${S.from ? ', from ' + esc(S.from) : ''}</text>` : '';
  const art = stemsInner() + heads + wrapInner();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${VW} ${VH}"><defs><linearGradient id="bg${pre}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${th.stage[0]}"/><stop offset="1" stop-color="${th.stage[1]}"/></linearGradient>` +
    `<filter id="press${pre}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${PRESS}"/></filter></defs>` +
    `<rect width="${VW}" height="${VH}" fill="${pr ? '#f3ebd9' : `url(#bg${pre})`}"/>${cap}` + (pr ? `<g filter="url(#press${pre})">${art}</g>` : art) + `</svg>`;
}
async function saveImage() {
  if (!S.fl.length) return alert('Add at least one flower first.');
  const W = 1200, H = 1560, img = new Image();
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(bouquetSVG(W, H, 'e')); });
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(img, 0, 0, W, H);
  c.toBlob(b => download(b, 'my-bouquet.png'), 'image/png');
}
$('#save-img').onclick = () => saveImage().catch(() => alert('Could not save the image.'));
$('#gift-img').onclick = () => saveImage().catch(() => alert('Could not save the image.'));

/* ---------- photos markup, shared by gift view and print ---------- */
const figs = () => S.photos.map((p, i) => `<figure><img src="${p}" alt="Photo ${i + 1}"><figcaption>${esc(S.caps[i] || '')}</figcaption></figure>`).join('');
const photoClass = () => S.layout === 'strip' ? 'strip' : 'polaroids';
const inBuilder = () => !$('#builder').hidden;

/* ---------- print ---------- */
async function printCard() {
  if (!S.fl.length) return alert('Add at least one flower first.');
  let url = '';
  try {
    if (previewing || inBuilder()) url = location.href.split('#')[0] + '#' + await makeCode(S, $('#pw').value);
    else if (!window.__GIFT__) url = location.href;
  } catch {}
  const qr = qrDataURL(url), root = $('#print-root');
  root.innerHTML = `<section class="pp"><div class="pp-art">${bouquetSVG(600, 780, 'p')}</div></section>` +
    `<section class="pp pp-back"><article class="letter paper lp-${S.lp} f-${S.font}">${S.to ? `<h3>Dear ${esc(S.to)},</h3>` : ''}<p>${esc(S.letter)}</p>${S.from ? `<p class="sig">— ${esc(S.from)}</p>` : ''}${S.seal.t !== 'none' ? `<div class="g-seal">${sealSVG(S.seal, 'print')}</div>` : ''}</article>` +
    (S.photos.length ? `<div class="${photoClass()}">${figs()}</div>` : '') +
    (qr ? `<div class="pp-qr"><img src="${qr}" alt="QR code"><span>Scan to open this gift online</span></div>` : '') + `</section>`;
  setTimeout(() => window.print(), 150);
}
window.addEventListener('afterprint', () => { $('#print-root').innerHTML = ''; });
$('#print-b').onclick = () => printCard();
$('#print-g').onclick = () => printCard();

/* ---------- offline copy ---------- */
let currentCode = window.__GIFT__ || '';
async function saveOffline() {
  if (!S.fl.length) return alert('Add at least one flower first.');
  let code;
  try { code = (!inBuilder() && !previewing && currentCode) ? currentCode : '#' + await makeCode(S, $('#pw').value); }
  catch { return alert('Could not prepare the copy.'); }
  try {
    const base = location.href.split('#')[0].replace(/[^/]*$/, ''), get = async f => { const r = await fetch(base + f); if (!r.ok) throw 0; return r.text(); };
    const [html, css, js] = await Promise.all([get('index.html'), get('style.css'), get('app.js')]);
    const out = html.replace('<link rel="stylesheet" href="style.css">', () => '<style>' + css + '</style>')
      .replace(/<script src="qrcode.js"><\/script>\s*/, () => '')
      .replace('<script src="app.js"></script>', () => '<script>window.__GIFT__=' + JSON.stringify(code) + ';\n' + js.replace(/<\/script/gi, '<\\/script') + '</script>');
    const name = (S.to || 'gift').replace(/[^\w-]+/g, '-').toLowerCase();
    download(new Blob([out], { type: 'text/html' }), 'bouquet-for-' + name + '.html');
  } catch { alert('An offline copy can be saved when the site is opened from the web (https), not from a local file.'); }
}
$('#offline-b').onclick = () => saveOffline();
$('#offline-g').onclick = () => saveOffline();

/* ---------- read aloud ---------- */
const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
function stopSpeech() { if (canSpeak) speechSynthesis.cancel(); $('#read').textContent = 'Read aloud'; }
$('#read').onclick = () => {
  if (speechSynthesis.speaking || speechSynthesis.pending) return stopSpeech();
  const text = [S.to ? 'Dear ' + S.to + '.' : '', S.letter, S.from ? 'From ' + S.from + '.' : ''].join(' ');
  const parts = text.match(/[^.!?\n]+[.!?]*/g) || [text]; $('#read').textContent = 'Stop';
  parts.forEach((p, i) => { if (!p.trim()) return; const u = new SpeechSynthesisUtterance(p.trim()); u.rate = .92; u.lang = navigator.language || 'en';
    if (i === parts.length - 1) u.onend = u.onerror = () => { $('#read').textContent = 'Read aloud'; }; speechSynthesis.speak(u); });
};

/* ---------- gift view ---------- */
let timer = 0;
const dueMs = () => S.date ? new Date(S.date + 'T00:00:00').getTime() : 0;
const fmtDate = () => new Date(S.date + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
function show(id) { if (canSpeak) speechSynthesis.cancel(); ['landing', 'builder', 'unlock', 'gift'].forEach(x => $('#' + x).hidden = x !== id); window.scrollTo(0, 0); }
function showGift(preview) {
  previewing = preview; clearInterval(timer); show('gift'); paintTheme(S.theme);
  $('#reveal').hidden = true; $('#env-wrap').hidden = false; $('#env-to').textContent = S.to || 'you';
  $('#back').hidden = !preview; $('#back-env').hidden = !preview; $('#mine-btn').hidden = preview; $('#reply-btn').hidden = preview || !S.reply;
  const env = $('#envelope'); env.classList.remove('opening', 'locked'); $('#env-art').innerHTML = envSVG('g');
  const tick = () => {
    const left = dueMs() - Date.now();
    if (!preview && left > 0) {
      const d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24, m = Math.floor(left / 6e4) % 60, s = Math.floor(left / 1e3) % 60;
      env.classList.add('locked'); $('#env-sub').textContent = `Opens ${fmtDate()} · ${d}d ${h}h ${m}m ${s}s`; env.onclick = () => { env.classList.remove('shake'); void env.offsetWidth; env.classList.add('shake'); };
    } else { env.classList.remove('locked'); $('#env-sub').textContent = 'tap to open'; env.onclick = openEnvelope; if (left <= 0) clearInterval(timer); }
  };
  tick(); if (!preview && dueMs() > Date.now()) timer = setInterval(tick, 1000);
  env.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); env.onclick(); } };
}
function openEnvelope() {
  const env = $('#envelope'); if (env.classList.contains('opening')) return;
  env.classList.add('opening');
  setTimeout(openGift, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1500);
}
function words(el, text, slow, t) {
  el.textContent = '';
  if (!slow) { el.textContent = text; return t; }
  const toks = text.split(/(\s+)/).filter(Boolean), n = toks.filter(x => !/^\s+$/.test(x)).length, step = Math.min(.11, 7 / Math.max(n, 1));
  toks.forEach(tok => { if (/^\s+$/.test(tok)) el.appendChild(document.createTextNode(tok)); else { const w = document.createElement('span'); w.className = 'w'; w.style.setProperty('--d', t.toFixed(2) + 's'); w.textContent = tok; el.appendChild(w); t += step; } });
  return t;
}
function openGift() {
  stopSpeech(); $('#env-wrap').hidden = true; $('#reveal').hidden = false;
  const slow = S.slow, rv = $('#reveal'); rv.classList.remove('slow'); void rv.offsetWidth;
  renderStage($('#gift-stage'), false, 'g'); $('#bubble').hidden = true;
  let t = .3; const later = (el, gap = 0) => { el.classList.add('after'); el.style.setProperty('--d', t.toFixed(2) + 's'); t += gap; };
  if (slow) { $('#gift-stage').querySelectorAll('.fl').forEach((n, i) => n.style.setProperty('--d', (t + i * .28).toFixed(2) + 's')); t += S.fl.length * .28 + .6; }
  const card = $('#letter-card'); card.className = `letter paper lp-${S.lp} f-${S.font}`; card.hidden = !S.letter && !S.to;
  $('#g-to').textContent = S.to ? 'Dear ' + S.to + ',' : ''; if (slow) later($('#g-to'), .5);
  t = words($('#g-text'), S.letter, slow, t);
  $('#g-from').textContent = S.from ? '— ' + S.from : ''; if (slow) { t += .2; later($('#g-from'), .5); }
  const gs = $('#g-seal'); gs.innerHTML = S.seal.t !== 'none' ? sealSVG(S.seal, 'gift') : ''; if (slow && gs.innerHTML) later(gs, .5);
  const ph = $('#g-photos'); ph.className = photoClass(); ph.innerHTML = figs(); if (slow && S.photos.length) later(ph, .8);
  const types = [...new Set(S.fl.map(f => f.t))], notes = S.fl.filter(f => f.n), mn = $('#g-meanings');
  mn.innerHTML = (types.length ? '<h4>What the flowers say</h4>' + types.map(k => { const f = S.fl.find(x => x.t === k);
      return `<div class="m">${flowerSVG(k, f.c, null)}<span><b>${FLOWERS[k].name}</b> — ${FLOWERS[k].meaning}</span></div>`; }).join('') : '') +
    notes.map(f => `<div class="m">${flowerSVG(f.t, f.c, null)}<i>“${esc(f.n)}”</i></div>`).join('');
  if (slow) later(mn);
  $('#read').hidden = !canSpeak || !S.letter;
  $('#print-g').hidden = !previewing && dueMs() > Date.now();
  rv.classList.toggle('slow', slow);
  window.scrollTo(0, 0);
}
$('#replay').onclick = openGift;
$('#gift-stage').addEventListener('pointerdown', e => {
  const n = e.target.closest('.fl'), b = $('#bubble'); if (!n) { b.hidden = true; return; }
  const f = S.fl[+n.dataset.i], sr = $('#gift-stage').getBoundingClientRect(), pr = $('#reveal').getBoundingClientRect(), r = n.getBoundingClientRect();
  b.innerHTML = `<b>${FLOWERS[f.t].name}</b>: ${FLOWERS[f.t].meaning}` + (f.n ? `<br><i>“${esc(f.n)}”</i>` : '');
  b.hidden = false;
  const half = 120; b.style.left = Math.min(pr.width - half, Math.max(half, r.left + r.width / 2 - pr.left)) + 'px'; b.style.top = Math.max(40, r.top - pr.top) + 'px';
});
$('#preview').onclick = () => { if (!S.fl.length) return alert('Add at least one flower first.'); showGift(true); };
$('#back').onclick = $('#back-env').onclick = () => { clearInterval(timer); show('builder'); syncUI(); };
$('#mine-btn').onclick = () => { clearInterval(timer); history.replaceState(null, '', location.pathname + location.search); S = blank(); load(); paintTheme(S.theme); replyFor = ''; $('#reply-banner').hidden = true; show('builder'); syncUI(); };
$('#reply-btn').onclick = () => {
  const o = S, n = blank(); Object.assign(n, { theme: o.theme, wrap: o.wrap, paper: o.paper, lp: o.lp, font: o.font, to: o.from, from: o.to });
  history.replaceState(null, '', location.pathname + location.search); S = n; selected = -1; clearInterval(timer);
  replyFor = o.from || 'them'; $('#reply-banner').hidden = false; $('#reply-banner').textContent = `Making a reply bouquet for ${replyFor}. When you’re done, tap “Create share link” and send it back.`;
  show('builder'); paintTheme(S.theme); syncUI(); save();
};

/* ---------- password unlock ---------- */
function askPassword(kind, code) {
  show('unlock'); $('#unlock-pw').focus();
  $('#unlock-form').onsubmit = async e => {
    e.preventDefault(); const err = $('#unlock-err'); err.textContent = '';
    if (!(window.crypto && crypto.subtle)) { err.textContent = 'This needs a secure (https) page to unlock.'; return; }
    try { S = await readCode(kind, code, $('#unlock-pw').value); $('#unlock-pw').value = ''; showGift(false); }
    catch { err.textContent = 'That password didn’t work. Try again.'; }
  };
}

/* ---------- birth month flowers + flower of the day ---------- */
function initExtras() {
  const opts = '<option value="">Birth month</option>' + MONTHS.map((m, i) => `<option value="${i}">${m}</option>`).join('');
  $('#bm-you').innerHTML = opts.replace('Birth month', 'Your birth month'); $('#bm-them').innerHTML = opts.replace('Birth month', 'Their birth month');
  $('#bm-add').onclick = () => {
    [[$('#bm-you').value, .38], [$('#bm-them').value, .62]].forEach(([m, x]) => {
      if (m === '' || S.fl.length >= MAX_FLOWERS) return; const [name, mean, t, c] = BIRTH[+m];
      S.fl.push({ t, c, x, y: .3, s: .26, n: `${MONTHS[+m]}: ${name}, ${mean}`.slice(0, 80), p: null });
    });
    selected = -1; draw(); updateTools(); save();
  };
  const d = new Date(), k = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(), types = Object.keys(FLOWERS);
  const t = types[k % types.length], c = COLORS.filter(x => x !== '#ffffff')[(k * 5) % 7];
  $('#day-svg').innerHTML = flowerSVG(t, c); $('#day-name').textContent = FLOWERS[t].name; $('#day-meaning').textContent = FLOWERS[t].meaning;
  $('#day-add').onclick = () => addFlower(t, c);
}

/* ---------- init ---------- */
(async function init() {
  const m = (window.__GIFT__ || location.hash).match(/^#?([ge])=([\w-]+)$/);
  if (m) currentCode = '#' + m[1] + '=' + m[2];
  if (m) {
    try {
      if (m[1] === 'e') return askPassword('e', m[2]);
      S = await readCode('g', m[2]); return showGift(false);
    } catch { alert('Sorry, this gift link looks broken.'); history.replaceState(null, '', location.pathname + location.search); S = blank(); currentCode = ''; }
  }
  initExtras(); load(); paintTheme(S.theme); syncUI();
  hero(); $('#enter-note').textContent = S.fl.length ? 'Your draft is saved on this device.' : '';
  $('#enter').onclick = () => { show('builder'); window.scrollTo(0, 0); };
  show('landing'); $('#enter').focus({ preventScroll: true });
})();

function hero() {
  const heads = [['tulip', '#e8506a', 95, 70, 78], ['rose', '#f48fb1', 150, 48, 92], ['daisy', '#ffffff', 205, 78, 78], ['peony', '#ffd54f', 122, 104, 64], ['cherry', '#b388eb', 180, 108, 62]];
  const stems = heads.map(([, , x, y]) => `<path d="M${x} ${y + 30} Q${(x + 150) / 2} 215 150 262" stroke="#6b8a5a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join('');
  const fl = heads.map(([t, c, x, y, s], i) => `<svg class="hf" style="--i:${i}" x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" viewBox="0 0 100 100">${FLOWERS[t].svg(c)}</svg>`).join('');
  $('#hero').innerHTML = `<svg viewBox="0 0 300 300"><g>${stems}</g>${fl}<path d="M92 218 Q150 236 208 218 L168 300 L132 300Z" fill="#f7c6d0" stroke="#d9a4b0" stroke-width="1.2"/></svg>`;
}

// tapping anywhere in the settings panel (except the flower palette) puts the flower toolbar away
$('.panel').addEventListener('click', e => { if (selected >= 0 && !e.target.closest('#palette')) { selected = -1; draw(); updateTools(); } });
