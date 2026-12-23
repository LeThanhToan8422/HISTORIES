// Nhân vật chibi kiểu "tô cel + bóng + viền sáng" cho loạt nhân vật (học phong cách VIDEOS_2D_3D). SVG, viewBox 0 0 600 900.
// chibi2(def, st) -> chuỗi SVG (<g>) ; st = { t, expr, pose, talk (0..1), facing, rim (màu viền sáng), uid }
const INK = '#170F0F';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
function hex(c) { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16)); }
export function shade(c, a) { const r = hex(c).map(v => Math.round(clamp(a < 0 ? v * (1 + a) : v + (255 - v) * a, 0, 255))); return '#' + r.map(v => v.toString(16).padStart(2, '0')).join(''); }

// ---------------- định nghĩa nhân vật ----------------
export const CH2 = {
  lycongan_tre: { skin: '#f0c49a', hat: 'khandong', hatCol: '#1d1a1a', band: '#6a4a2a', outfit: { type: 'tunic', coat: '#b89a68', accent: '#6a4a2a' }, brow: '#1d1a1a', iris: '#4a2c1a', body: 1.0, belly: 0, shoe: '#5a4028' },
  lycongan: { skin: '#f0c49a', hat: 'mien', hatCol: '#d8a82a', outfit: { type: 'imperial', coat: '#b3281f', accent: '#f2c14e' }, brow: '#1d1a1a', iris: '#4a2c1a', stache: '#1d1a1a', goatee: '#1d1a1a', body: 1.04, belly: 6, shoe: '#2a1a14' },
  vanhanh: { skin: '#e6bb8c', hat: 'bald', outfit: { type: 'monk', coat: '#c07a24', accent: '#e8b04a' }, brow: '#f1f1f1', browLong: true, iris: '#3a2a1a', beard: '#f4f4f4', body: 0.98, belly: 4, shoe: '#6a4a24' },
  lelongdinh: { skin: '#e9cf9a', hat: 'mien', hatCol: '#8a7430', outfit: { type: 'imperial', coat: '#5a2a5a', accent: '#b89a3a' }, brow: '#1a1612', iris: '#3a2a1a', stache: '#1a1612', bags: true, body: 1.22, belly: 22, shoe: '#201020', puffy: true },
  daocammoc: { skin: '#e8bb8e', hat: 'canhchuon', hatCol: '#1c1c28', outfit: { type: 'official', coat: '#2c5a6a', accent: '#d8b45e' }, brow: '#cfcfcf', iris: '#3a2a1a', beard: '#cfcfcf', stache: '#cfcfcf', body: 1.0, belly: 6, shoe: '#1a2230' },
  lehoan: { skin: '#dfae80', hat: 'helm', hatCol: '#8a6a24', outfit: { type: 'armor', coat: '#3f5a2e', accent: '#e8c25a' }, brow: '#2a2220', iris: '#3a2a1a', stache: '#2a2220', body: 1.12, belly: 2, shoe: '#2a2a1a' },
  lyphatma: { skin: '#f2c9a0', hat: 'mien', hatCol: '#d8a82a', outfit: { type: 'imperial', coat: '#7a2f8a', accent: '#f2c14e' }, brow: '#1d1a1a', iris: '#4a2c1a', body: 0.98, belly: 0, shoe: '#2a1a30' },
  lycongan_vo: { skin: '#f0c49a', hat: 'helm', hatCol: '#6a6e7a', outfit: { type: 'armor', coat: '#2f4468', accent: '#e0b84a' }, brow: '#1d1a1a', iris: '#4a2c1a', stache: '#1d1a1a', body: 1.1, belly: 2, shoe: '#1a2030' },
  quan3: { hw: 0.92, hh: 1.07, skin: '#f0c49a', hat: 'canhchuon', hatCol: '#26202c', outfit: { type: 'official', coat: '#7a3a5a', accent: '#d8b45e' }, brow: '#2a2220', iris: '#3a2a1a', body: 0.9, belly: 0, shoe: '#2a2030' },
  quan4: { hw: 1.1, hh: 0.95, skin: '#e0ad7e', hat: 'canhchuon', hatCol: '#2c2418', outfit: { type: 'official', coat: '#b08a2a', accent: '#6a2a22' }, brow: '#caa24a', iris: '#3a2a1a', beard: '#caa24a', stache: '#caa24a', body: 1.14, belly: 20, shoe: '#2a2418' },
  linh2: { hw: 1.03, hh: 0.98, skin: '#e2b184', hat: 'helm', hatCol: '#8a7a4a', outfit: { type: 'armor', coat: '#a0522a', accent: '#e0c060' }, brow: '#3a2a20', iris: '#3a2a1a', body: 0.98, belly: 0, shoe: '#3a2a18' },
  linh3: { hw: 1.08, hh: 0.97, skin: '#caa078', hat: 'helm', hatCol: '#5a5a66', outfit: { type: 'armor', coat: '#5a2a2a', accent: '#b0905a' }, brow: '#1d1a1a', iris: '#3a2a1a', beard: '#2a2220', stache: '#2a2220', body: 1.16, belly: 10, shoe: '#221a14' },
  dan3: { hw: 0.95, hh: 1.02, skin: '#d9a77a', hat: 'khandong', hatCol: '#6a6a5a', band: '#caa24a', outfit: { type: 'tunic', coat: '#8a7a4a', accent: '#5a4a2a' }, brow: '#e8e8e8', iris: '#3a2a1a', beard: '#e8e8e8', stache: '#e8e8e8', body: 0.9, belly: 2, shoe: '#4a3a24' },
  dan4: { hw: 0.94, hh: 1.04, skin: '#f2c9a0', hat: 'bun', hatCol: '#1a1412', band: '#7ab08a', outfit: { type: 'tunic', coat: '#3a7a6a', accent: '#e0c070' }, brow: '#1d1a1a', iris: '#4a2c1a', body: 0.88, belly: 0, shoe: '#4a3a2a' },
  lykhanhvan: { skin: '#d6a672', hat: 'bald', outfit: { type: 'monk', coat: '#7a5a34', accent: '#b08a40' }, brow: '#d8d8d8', iris: '#3a2a1a', stache: '#d8d8d8', body: 1.12, belly: 16, shoe: '#4a3a24' },
  mepham: { skin: '#f4cfa6', hat: 'bun', hatCol: '#1a1412', band: '#c9a050', outfit: { type: 'tunic', coat: '#8a4a5a', accent: '#d8b070' }, brow: '#1d1a1a', iris: '#4a2c1a', body: 0.92, belly: 0, shoe: '#4a3a2a' },
  quan1: { skin: '#e8bb8e', hat: 'canhchuon', hatCol: '#1c1c28', outfit: { type: 'official', coat: '#6a3a2a', accent: '#d8b45e' }, brow: '#2a2220', iris: '#3a2a1a', beard: '#2a2220', body: 1.02, belly: 8, shoe: '#1a1a22' },
  quan2: { skin: '#e2b184', hat: 'canhchuon', hatCol: '#1c1c28', outfit: { type: 'official', coat: '#2c4a3a', accent: '#d8b45e' }, brow: '#9a9a9a', iris: '#3a2a1a', stache: '#9a9a9a', body: 0.96, belly: 2, shoe: '#1a2222' },
  linh: { skin: '#d9a273', hat: 'helm', hatCol: '#6a6e7a', outfit: { type: 'armor', coat: '#7a3a2a', accent: '#c9a24a' }, brow: '#1d1a1a', iris: '#3a2a1a', stache: '#1d1a1a', body: 1.08, belly: 2, shoe: '#2a2018' },
  dan1: { skin: '#dcaa7c', hat: 'khandong', hatCol: '#4a3a2a', band: '#8a6a3a', outfit: { type: 'tunic', coat: '#7a6a4a', accent: '#5a4a2a' }, brow: '#1d1a1a', iris: '#3a2a1a', body: 1.0, belly: 4, shoe: '#4a3a24' },
  dan2: { skin: '#e8bb8e', hat: 'khandong', hatCol: '#2a3a4a', band: '#6a7a8a', outfit: { type: 'tunic', coat: '#4a6a7a', accent: '#2a3a4a' }, brow: '#1d1a1a', iris: '#3a2a1a', stache: '#1d1a1a', body: 0.94, belly: 0, shoe: '#3a2a20' },
  lephunghieu: { skin: '#d9a273', hat: 'helm', hatCol: '#6a6e7a', outfit: { type: 'armor', coat: '#2f4468', accent: '#c9a24a' }, brow: '#1d1a1a', iris: '#3a2a1a', stache: '#1d1a1a', beard: '#1d1a1a', body: 1.18, belly: 4, shoe: '#1a2030' },
};

// ---------------- biểu cảm ----------------
// brow: [góc trong (âm = trong hạ → giận), nâng], open: độ mở mắt, mouth: kiểu miệng, blush, sweat
const EXPR = {
  neutral: { ba: 0, bh: 0, open: 1, mouth: 'flat' },
  happy: { ba: -4, bh: -6, open: 0.12, mouth: 'smile', blush: 1 },
  proud: { ba: -6, bh: -4, open: 0.55, mouth: 'smile', blush: 0.4 },
  sad: { ba: 22, bh: 6, open: 0.85, mouth: 'frown' },
  shock: { ba: 8, bh: 22, open: 1.3, mouth: 'o', small: true },
  worried: { ba: 20, bh: 8, open: 1, mouth: 'wave', sweat: 1 },
  determined: { ba: -20, bh: -2, open: 0.9, mouth: 'flat' },
  smug: { ba: -12, bh: 0, open: 0.55, mouth: 'smirk' },
  tired: { ba: 10, bh: 4, open: 0.45, mouth: 'flat', bagsX: 1 },
  angry: { ba: -26, bh: -4, open: 0.9, mouth: 'frown' },
  awe: { ba: -6, bh: 22, open: 1.25, mouth: 'smile', blush: 0.6 },
  serene: { ba: -4, bh: -2, open: 0.1, mouth: 'tiny', blush: 0.5 },
  fear: { ba: 24, bh: 14, open: 0.95, mouth: 'wave', sweat: 1 },
  stern: { ba: -12, bh: 0, open: 0.7, mouth: 'frown2' },
};
// ---------------- tư thế: [khuỷu, bàn tay] từng bên (L = bên trái màn hình) ----------------
const POSES = {
  idle: { L: [[170, 625], [158, 715]], R: [[430, 625], [442, 715]] },
  hips: { L: [[138, 585], [205, 665]], R: [[462, 585], [395, 665]] },
  point: { L: [[170, 625], [158, 715]], R: [[500, 520], [585, 440]], pointR: true },
  cheer: { L: [[150, 440], [118, 330]], R: [[450, 440], [482, 330]] },
  crossed: { L: [[165, 610], [345, 575]], R: [[435, 610], [255, 585]] },
  think: { L: [[170, 625], [158, 715]], R: [[470, 570], [372, 470]] },
  slump: { L: [[190, 630], [186, 735]], R: [[410, 630], [414, 735]] },
  shock: { L: [[122, 520], [118, 410]], R: [[478, 520], [482, 410]] },
  hands: { L: [[190, 640], [268, 628]], R: [[410, 640], [332, 628]] },
  carry: { L: [[150, 640], [238, 668]], R: [[450, 640], [362, 668]] },
  spear: { L: [[170, 625], [158, 715]], R: [[470, 600], [462, 545]] },
  teach: { L: [[170, 625], [158, 715]], R: [[480, 560], [545, 520]] },
  offer: { L: [[160, 600], [240, 600]], R: [[440, 600], [360, 600]] },
  sit: { L: [[190, 640], [230, 690]], R: [[410, 640], [370, 690]] },
  vai: { L: [[200, 610], [288, 560]], R: [[400, 610], [312, 560]] },
  tau: { L: [[190, 640], [276, 600]], R: [[410, 640], [324, 600]], hold: 'hot' },
  give: { L: [[170, 625], [158, 715]], R: [[490, 610], [560, 610]] },
  fist: { L: [[170, 625], [158, 715]], R: [[480, 520], [500, 440]] },
  behind: { L: [[130, 650], [190, 740]], R: [[470, 650], [410, 740]] },
  raise: { L: [[170, 625], [158, 715]], R: [[470, 470], [500, 360]] },
};

let gid = 0;
export function chibi2(def, st = {}) {
  const t = st.t || 0, uid = 'c' + (st.uid ?? gid++) + '_' + Math.floor((t * 1000) % 7);
  const E = EXPR[st.expr] || EXPR.neutral, P = POSES[st.pose] || POSES.idle;
  const sk = def.skin, W = def.body || 1, bel = def.belly || 0, face = st.facing || 0; // -1..1 quay đầu
  const bob = Math.sin(t * 2.2) * 4, sway = Math.sin(t * 1.3) * 3;
  const blink = (t % 3.4) > 3.28 ? 0.08 : 1, op = clamp(E.open * blink + (E.open < 0.2 ? 0 : 0), 0.04, 1.4);
  const talk = clamp(st.talk || 0), rim = st.rim || '#ffd9a0';
  const cx = 300 + face * 22, cy = 300 + bob * 0.6, rx = 188 * (def.puffy ? 1.08 : 1) * (def.hw || 1), ry = 170 * (def.hh || 1);
  const g = (id, stops, x1 = 0, y1 = 0, x2 = 1, y2 = 1) => `<linearGradient id="${uid}${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg = (id, stops) => `<radialGradient id="${uid}${id}" cx=".38" cy=".32" r=".85">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  let defs = rg('hd', [[0, shade(sk, 0.22)], [0.55, sk], [1, shade(sk, -0.22)]]) + g('co', [[0, shade(def.outfit.coat, 0.2)], [0.5, def.outfit.coat], [1, shade(def.outfit.coat, -0.32)]], 0, 0, 1, 0.4) + g('ac', [[0, shade(def.outfit.accent, 0.3)], [1, shade(def.outfit.accent, -0.2)]]) + g('ht', [[0, shade(def.hatCol || '#444', 0.3)], [0.5, def.hatCol || '#444'], [1, shade(def.hatCol || '#444', -0.35)]]);
  defs += `<filter id="${uid}rim" x="-10%" y="-10%" width="120%" height="120%"><feOffset in="SourceAlpha" dx="${-9 * (st.rimDir || 1)}" dy="0" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation="1.6" result="eb"/><feFlood flood-color="${rim}" flood-opacity=".7" result="fc"/><feComposite in="fc" in2="eb" operator="in" result="rimc"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="rimc"/></feMerge></filter>`;
  const ol = (w = 8) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  let s = '';
  // bóng đất
  s += `<ellipse cx="300" cy="868" rx="${170 * W}" ry="26" fill="rgba(0,0,0,.38)"/>`;
  // chân + giày
  const lower = st.lower || 0, bowA = st.bow || 0, ws = st.walk || 0;
  if (lower > 0) { const mc = shade(def.outfit.coat, -0.12); s += `<path d="M${300 - 200 * W} 842 Q${300 - 190 * W} 770 300 ${790 - lower * 0.2} Q${300 + 190 * W} 770 ${300 + 200 * W} 842 Q300 880 ${300 - 200 * W} 842Z" fill="${mc}" ${ol(7)}/><path d="M${300 - 120 * W} 830 Q300 800 ${300 + 120 * W} 830" fill="none" stroke="${shade(def.outfit.coat, -0.4)}" stroke-width="5" opacity=".5"/>`; if (st.lower >= 90) for (const sx of [-1, 1]) s += `<ellipse cx="${300 + sx * 150 * W}" cy="850" rx="46" ry="20" fill="${shade(def.shoe, 0.08)}" ${ol(6)}/>`; }
  else for (const sx of [236, 364]) { const lf = ws ? Math.max(0, Math.sin(t * 7 + (sx < 300 ? 0 : Math.PI))) * 26 : 0, fw = ws ? Math.cos(t * 7 + (sx < 300 ? 0 : Math.PI)) * 14 : 0; s += `<g transform="translate(${fw} ${-lf})">${`<path d="M${sx - 30} 770 L${sx - 28} 835 Q${sx - 30} 860 ${sx - 46} 862 Q${sx - 8} 880 ${sx + 36} 862 Q${sx + 30} 850 ${sx + 28} 835 L${sx + 30} 770Z" fill="${shade(def.shoe, 0.08)}" ${ol(7)}/>`}</g>`; }
  s += `<g transform="translate(0 ${lower + bowA * 1.7 + (ws ? Math.abs(Math.sin(t * 7)) * -8 : 0)}) translate(300 790) rotate(${bowA * 0.22}) scale(1 ${1 - bowA * 0.0075}) translate(-300 -790)">`;
  // thân áo
  const sw = 200 * W + bel, hem = 258 * W + bel * 1.3;
  const torso = `M${300 - sw / 2 + 4} 468 Q${300 - sw / 2 - 14} 560 ${300 - hem / 2 - 6} 640 Q${300 - hem / 2 - 12} 720 ${300 - hem / 2 - 18} 790 Q300 812 ${300 + hem / 2 + 18} 790 Q${300 + hem / 2 + 12} 720 ${300 + hem / 2 + 6} 640 Q${300 + sw / 2 + 14} 560 ${300 + sw / 2 - 4} 468 Q300 430 ${300 - sw / 2 + 4} 468Z`;
  s += `<g transform="translate(${sway} ${bob * 0.5})"><path d="${torso}" fill="url(#${uid}co)" ${ol(8)}/>`;
  const o = def.outfit, T = o.type, ac = `url(#${uid}ac)`;
  // nếp vải + bóng dưới cằm
  s += `<path d="M${300 - hem / 2} 760 Q${300 - hem / 2 + 20} 640 ${300 - 40} 520 M${300 + 20} 540 Q${300 + 40} 650 ${300 + hem / 2 - 8} 770" fill="none" stroke="${shade(o.coat, -0.35)}" stroke-width="5" opacity=".45" stroke-linecap="round"/>`;
  if (T === 'imperial') {
    s += `<path d="M${300 - 70} 462 L300 560 L${300 + 70} 462 L${300 + 52} 456 L300 524 L${300 - 52} 456Z" fill="${ac}" ${ol(5)}/>`;
    s += `<rect x="${300 - hem / 2 + 4}" y="722" width="${hem - 8}" height="30" fill="${ac}" ${ol(6)} opacity=".95"/>`;
    s += `<g transform="translate(300 618)"><circle r="54" fill="${ac}" ${ol(6)}/><circle r="40" fill="${shade(o.coat, -0.1)}" stroke="${shade(o.accent, -0.3)}" stroke-width="3"/><path d="M-26 8 Q-18 -30 6 -18 Q26 -8 10 10 Q-4 22 -14 4 M10 -16 Q28 -28 30 -10" fill="none" stroke="${o.accent}" stroke-width="6" stroke-linecap="round"/><circle cx="20" cy="-16" r="5" fill="${o.accent}"/></g>`;
    s += `<rect x="${300 - sw / 2 + 6}" y="662" width="${sw - 12}" height="30" rx="8" fill="${shade(o.accent, -0.15)}" ${ol(6)}/><rect x="270" y="655" width="60" height="44" rx="10" fill="${ac}" ${ol(6)}/><circle cx="300" cy="677" r="10" fill="${o.coat}" stroke="${INK}" stroke-width="3"/>`;
  } else if (T === 'monk') {
    s += `<path d="M${300 - sw / 2 + 6} 470 L${300 + sw / 2 - 30} 800 L${300 + sw / 2 + 30} 780 L${300 + 20} 470Z" fill="${shade(o.accent, 0)}" ${ol(6)} opacity=".96"/>`;
    for (let i = 0; i < 14; i++) { const a = i / 13 * Math.PI, bx = 300 + Math.cos(a) * 78, by = 470 + Math.sin(a) * 130 + 16; s += `<circle cx="${bx}" cy="${by}" r="12" fill="#6a3a22" stroke="${INK}" stroke-width="3"/><circle cx="${bx - 3}" cy="${by - 4}" r="3" fill="#c98a5a"/>`; }
  } else if (T === 'official') {
    s += `<path d="M${300 - 56} 458 L300 540 L${300 + 56} 458 L${300 + 42} 452 L300 508 L${300 - 42} 452Z" fill="#f2efe6" ${ol(5)}/>`;
    s += `<rect x="${300 - 66}" y="560" width="132" height="116" rx="8" fill="${shade(o.accent, 0)}" ${ol(6)}/><path d="M${300 - 40} 600 Q300 566 ${300 + 40} 600 Q300 650 ${300 - 40} 600Z" fill="${shade(o.coat, 0)}" stroke="${INK}" stroke-width="4"/>`;
    s += `<rect x="${300 - sw / 2 + 6}" y="690" width="${sw - 12}" height="26" rx="8" fill="${shade(o.accent, -0.2)}" ${ol(6)}/>`;
  } else if (T === 'armor') {
    for (const sx of [-1, 1]) s += `<ellipse cx="${300 + sx * (sw / 2 + 10)}" cy="490" rx="58" ry="40" fill="${ac}" ${ol(6)}/>`;
    s += `<path d="M${300 - sw / 2 + 14} 480 Q300 520 ${300 + sw / 2 - 14} 480 L${300 + sw / 2 - 30} 690 Q300 710 ${300 - sw / 2 + 30} 690Z" fill="${shade(o.coat, 0.06)}" ${ol(6)}/>`;
    for (let i = 0; i < 4; i++) s += `<path d="M${300 - sw / 2 + 26} ${540 + i * 36} Q300 ${560 + i * 36} ${300 + sw / 2 - 26} ${540 + i * 36}" fill="none" stroke="${shade(o.coat, -0.4)}" stroke-width="4" opacity=".7"/>`;
    s += `<circle cx="300" cy="560" r="28" fill="${ac}" ${ol(5)}/><rect x="${300 - sw / 2 + 6}" y="700" width="${sw - 12}" height="30" rx="8" fill="${shade(o.accent, -0.2)}" ${ol(6)}/>`;
  } else { // tunic
    s += `<path d="M${300 - 56} 458 L300 540 L${300 + 56} 458" fill="none" stroke="${shade(o.coat, -0.45)}" stroke-width="10" stroke-linecap="round"/><path d="M${300 - 56} 458 L300 540 L${300 + 56} 458" fill="none" stroke="${shade(o.coat, 0.25)}" stroke-width="4"/>`;
    s += `<rect x="${300 - sw / 2 + 4}" y="676" width="${sw - 8}" height="32" rx="8" fill="${o.accent}" ${ol(6)}/><path d="M290 708 L270 780 M310 708 L330 780" stroke="${o.accent}" stroke-width="10" ${'stroke-linecap="round"'}/>`;
  }
  // đổ bóng của đầu lên ngực
  s += `<ellipse cx="300" cy="500" rx="${150 * W}" ry="40" fill="rgba(0,0,0,.28)"/>`;
  s += '</g>';
  // tay
  const arm = (side) => {
    const [el, ha] = P[side], sx = side === 'L' ? 300 - sw / 2 + 8 : 300 + sw / 2 - 8, sy = 500;
    const wob = Math.sin(t * 2 + (side === 'L' ? 0 : 1.6)) * 3;
    const d = `M${sx} ${sy} Q${el[0]} ${el[1] + wob} ${ha[0]} ${ha[1] + wob}`;
    let a = `<path d="${d}" fill="none" stroke="${INK}" stroke-width="58" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${o.coat}" stroke-width="46" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${shade(o.coat, 0.25)}" stroke-width="10" stroke-linecap="round" transform="translate(-8 -4)" opacity=".6"/>`;
    const hx = ha[0], hy = ha[1] + wob;
    a += `<circle cx="${hx}" cy="${hy}" r="30" fill="${sk}" ${ol(7)}/><ellipse cx="${hx + (side === 'L' ? 20 : -20)}" cy="${hy - 8}" rx="12" ry="18" fill="${sk}" stroke="${INK}" stroke-width="6" transform="rotate(${side === 'L' ? 30 : -30} ${hx} ${hy})"/><circle cx="${hx - 7}" cy="${hy - 8}" r="7" fill="rgba(255,255,255,.35)"/><path d="M${hx - 12} ${hy + 6} q2 12 -1 22 M${hx} ${hy + 8} q3 12 0 24 M${hx + 12} ${hy + 6} q2 12 -1 20" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`;
    if (P.pointR && side === 'R') a += `<path d="M${hx + 16} ${hy - 10} L${hx + 70} ${hy - 36}" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${hx + 16} ${hy - 10} L${hx + 70} ${hy - 36}" stroke="${sk}" stroke-width="12" stroke-linecap="round"/>`;
    return a;
  };
  s += arm('L') + arm('R');
  // đầu
  const hy0 = cy;
  s += `<g transform="translate(${sway * 0.5} ${bob}) rotate(${(st.tilt || 0) + Math.sin(t * 0.9) * 0.8} 300 560) translate(300 482) scale(1.2) translate(-300 -482)">`;
  s += `<ellipse cx="${cx - rx + 8}" cy="${hy0 + 8}" rx="28" ry="38" fill="${shade(sk, -0.05)}" ${ol(7)}/><ellipse cx="${cx + rx - 8}" cy="${hy0 + 8}" rx="28" ry="38" fill="${shade(sk, -0.12)}" ${ol(7)}/>`;
  // hào quang tóc sau (mũ canh chuồn/miện vẽ sau)
  s += `<ellipse cx="${cx + 5}" cy="${hy0 + 7}" rx="${rx}" ry="${ry}" fill="${INK}"/>`; // viền dày dưới-phải
  s += `<ellipse cx="${cx}" cy="${hy0}" rx="${rx}" ry="${ry}" fill="url(#${uid}hd)" ${ol(8)}/>`;
  s += `<ellipse cx="${cx - 60}" cy="${hy0 - 90}" rx="62" ry="32" fill="rgba(255,255,255,.28)" transform="rotate(-24 ${cx - 60} ${hy0 - 90})"/>`;
  // mũ / tóc
  s += hatSVG(def, uid, cx, hy0, rx, ry, ol);
  // mặt
  const ey = hy0 + 8, ex = 66 - face * 4, mood = E;
  const eye = (side) => {
    const x = cx + side * ex + face * 10, rr = def.puffy ? 0.95 : 1;
    if (op < 0.2) return `<path d="M${x - 36} ${ey + 4} Q${x} ${ey - 40} ${x + 36} ${ey + 4}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
    const h = 40 * Math.min(op, 1.25), pr = E.small ? 7 : 12;
    let e = `<ellipse cx="${x}" cy="${ey}" rx="37" ry="${h}" fill="#fff" ${ol(5)}/>`;
    e += `<clipPath id="${uid}e${side > 0 ? 'r' : 'l'}"><ellipse cx="${x}" cy="${ey}" rx="37" ry="${h}"/></clipPath><g clip-path="url(#${uid}e${side > 0 ? 'r' : 'l'})"><circle cx="${x + face * 9 + Math.sin(t * 0.7) * 2}" cy="${ey + 3}" r="${E.small ? 15 : 25}" fill="${def.iris}"/><circle cx="${x + face * 9 + Math.sin(t * 0.7) * 2}" cy="${ey + 3}" r="${pr}" fill="#0c0808"/><circle cx="${x + face * 9 - 9}" cy="${ey - 9}" r="8" fill="#fff"/><circle cx="${x + face * 9 + 9}" cy="${ey + 11}" r="4" fill="#fff"/><path d="M${x - 40} ${ey - h * 0.2} Q${x} ${ey - h * 1.6} ${x + 40} ${ey - h * 0.2} L${x + 40} ${ey - h * 2} L${x - 40} ${ey - h * 2}Z" fill="rgba(0,0,0,.14)"/></g>`;
    e += `<path d="M${x - 40} ${ey - h * 0.35} Q${x} ${ey - h * 1.25} ${x + 40} ${ey - h * 0.35}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
    if (def.bags || E.bagsX) e += `<path d="M${x - 30} ${ey + h + 8} Q${x} ${ey + h + 22} ${x + 30} ${ey + h + 8}" fill="none" stroke="${shade(sk, -0.35)}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
    return e;
  };
  s += eye(-1) + eye(1);
  // lông mày
  const brow = (side) => {
    const x = cx + side * ex + face * 10, y = ey - 62 - E.bh, a = E.ba;
    const xi = x - side * 34, xo = x + side * 38, yi = y - a * 1.05, yo = y + a * 0.55;
    const w = def.browLong ? 15 : 18, lg = def.browLong ? 30 : 0, yo2 = yo + (def.browLong ? 24 : 0);
    const d = `M${xi} ${yi} Q${x} ${Math.min(yi, yo) - 14} ${xo + side * lg} ${yo2}`;
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 7}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${def.brow}" stroke-width="${w}" stroke-linecap="round"/>`;
  };
  s += brow(-1) + brow(1);
  // mũi + má
  s += `<path d="M${cx - 6 + face * 12} ${hy0 + 52} Q${cx - 16 + face * 12} ${hy0 + 78} ${cx + 6 + face * 12} ${hy0 + 80}" fill="none" stroke="${shade(sk, -0.45)}" stroke-width="6" stroke-linecap="round"/>`;
  if (E.blush) for (const sd of [-1, 1]) s += `<ellipse cx="${cx + sd * 118 + face * 10}" cy="${hy0 + 70}" rx="34" ry="20" fill="#f06a5a" opacity="${0.4 * E.blush}"/>`;
  if (def.stache) { s += `<path d="M${cx - 76 + face * 12} ${hy0 + 100} Q${cx - 38} ${hy0 + 74} ${cx + face * 12} ${hy0 + 94} Q${cx + 38} ${hy0 + 74} ${cx + 76 + face * 12} ${hy0 + 100} Q${cx + 40} ${hy0 + 112} ${cx + face * 12} ${hy0 + 100} Q${cx - 40} ${hy0 + 112} ${cx - 76 + face * 12} ${hy0 + 100}Z" fill="${def.stache}" ${ol(5)}/>`; }
    if (def.beard) s += `<path d="M${cx - 110} ${hy0 + 70} Q${cx - 120} ${hy0 + 210} ${cx} ${hy0 + 250} Q${cx + 120} ${hy0 + 210} ${cx + 110} ${hy0 + 70} Q${cx + 80} ${hy0 + 150} ${cx} ${hy0 + 150} Q${cx - 80} ${hy0 + 150} ${cx - 110} ${hy0 + 70}Z" fill="${def.beard}" ${ol(6)} opacity=".97"/>`;
  // miệng
  const mx = cx + face * 12, my = hy0 + 124, open = talk * 38;
  let m = '';
  const mc = '#5a1e18';
  if (open > 6) m = `<ellipse cx="${mx}" cy="${my + open * 0.25}" rx="${30 + open * 0.2}" ry="${6 + open * 0.55}" fill="${mc}" ${ol(5)}/><ellipse cx="${mx}" cy="${my + open * 0.5}" rx="16" ry="${Math.max(3, open * 0.2)}" fill="#d85a5a"/>`;
  else if (E.mouth === 'smile') m = `<path d="M${mx - 52} ${my - 8} Q${mx} ${my + 54} ${mx + 52} ${my - 8} Q${mx} ${my + 6} ${mx - 52} ${my - 8}Z" fill="${mc}" ${ol(6)}/><path d="M${mx - 28} ${my + 18} Q${mx} ${my + 36} ${mx + 28} ${my + 18}" fill="#d85a5a"/>`;
  else if (E.mouth === 'frown') m = `<path d="M${mx - 38} ${my + 16} Q${mx} ${my - 14} ${mx + 38} ${my + 16}" fill="none" ${ol(8)}/>`;
  else if (E.mouth === 'tiny') m = `<path d="M${mx - 24} ${my + 2} Q${mx} ${my + 18} ${mx + 24} ${my + 2}" fill="none" ${ol(7)}/>`;
  else if (E.mouth === 'frown2') m = `<path d="M${mx - 30} ${my + 10} L${mx + 30} ${my + 10}" fill="none" ${ol(9)}/>`;
  else if (E.mouth === 'o') m = `<ellipse cx="${mx}" cy="${my + 12}" rx="22" ry="30" fill="${mc}" ${ol(6)}/>`;
  else if (E.mouth === 'wave') m = `<path d="M${mx - 40} ${my + 8} Q${mx - 20} ${my - 8} ${mx} ${my + 8} T${mx + 40} ${my + 8}" fill="none" ${ol(8)}/>`;
  else if (E.mouth === 'smirk') m = `<path d="M${mx - 40} ${my + 6} Q${mx} ${my + 14} ${mx + 44} ${my - 12}" fill="none" ${ol(8)}/>`;
  else m = `<path d="M${mx - 34} ${my + 4} Q${mx} ${my + 16} ${mx + 34} ${my + 4}" fill="none" ${ol(8)}/>`;
  s += m;
  if (def.goatee) s += `<path d="M${mx - 26} ${my + 40} Q${mx} ${my + 78} ${mx + 26} ${my + 40} Q${mx} ${my + 52} ${mx - 26} ${my + 40}Z" fill="${def.goatee}" ${ol(4)}/>`;
  if (E.sweat) s += `<path d="M${cx + 150} ${hy0 - 70} q-16 30 0 46 q16 -16 0 -46Z" fill="#9ad8ff" ${ol(4)}/>`;
  s += '</g>';
  s += (st.hold ? st.hold : '') + '</g>';
  return `<g filter="url(#${uid}rim)"><defs>${defs}</defs>${s}</g>`;
}

function hatSVG(def, uid, cx, cy, rx, ry, ol) {
  const hc = `url(#${uid}ht)`, top = cy - ry;
  switch (def.hat) {
    case 'mien': {
      const a = def.hatCol;
      let h = `<path d="M${cx - 150} ${top + 70} Q${cx - 150} ${top - 10} ${cx - 120} ${top - 14} L${cx + 120} ${top - 14} Q${cx + 150} ${top - 10} ${cx + 150} ${top + 70} Q${cx} ${top + 46} ${cx - 150} ${top + 70}Z" fill="${hc}" ${ol(7)}/>`;
      h += `<path d="M${cx - 168} ${top - 24} L${cx + 168} ${top - 34} L${cx + 160} ${top - 4} L${cx - 160} ${top + 6}Z" fill="${shade(a, 0.12)}" ${ol(7)}/><path d="M${cx - 150} ${top - 18} L${cx + 150} ${top - 26}" stroke="rgba(255,255,255,.5)" stroke-width="5" stroke-linecap="round"/>`;
      h += `<path d="M${cx - 150} ${top + 54} Q${cx} ${top + 28} ${cx + 150} ${top + 54} L${cx + 146} ${top + 84} Q${cx} ${top + 56} ${cx - 146} ${top + 84}Z" fill="#c8312b" ${ol(6)}/><circle cx="${cx}" cy="${top + 48}" r="15" fill="#f2c14e" ${ol(5)}/><circle cx="${cx}" cy="${top + 48}" r="7" fill="#c8312b"/>`;
      for (const sx of [-1, 1]) for (let i = 0; i < 7; i++) h += `<circle cx="${cx + sx * 158}" cy="${top + 10 + i * 22}" r="${i % 2 ? 7 : 6}" fill="${i % 2 ? '#fff6dc' : '#f2c14e'}" stroke="${INK}" stroke-width="3"/>`;
      return h;
    }
    case 'bun': return hatSVG({ ...def, hat: 'khandong' }, uid, cx, cy, rx, ry, ol) + `<path d="M${cx - rx + 8} ${cy - 30} Q${cx - rx - 14} ${cy + 40} ${cx - rx + 22} ${cy + 90} Q${cx - rx + 40} ${cy + 20} ${cx - rx + 44} ${cy - 40}Z" fill="${def.hatCol}" ${ol(6)}/><path d="M${cx + rx - 8} ${cy - 30} Q${cx + rx + 14} ${cy + 40} ${cx + rx - 22} ${cy + 90} Q${cx + rx - 40} ${cy + 20} ${cx + rx - 44} ${cy - 40}Z" fill="${def.hatCol}" ${ol(6)}/>`;
    case 'khandong': return `<path d="M${cx - rx + 4} ${cy - 20} Q${cx - rx - 6} ${top - 20} ${cx} ${top - 22} Q${cx + rx + 6} ${top - 20} ${cx + rx - 4} ${cy - 20} Q${cx + 110} ${top + 40} ${cx} ${top + 36} Q${cx - 110} ${top + 40} ${cx - rx + 4} ${cy - 20}Z" fill="${hc}" ${ol(7)}/><circle cx="${cx}" cy="${top - 38}" r="34" fill="${hc}" ${ol(7)}/><path d="M${cx - rx + 2} ${top + 56} Q${cx} ${top + 24} ${cx + rx - 2} ${top + 56} L${cx + rx - 6} ${top + 86} Q${cx} ${top + 54} ${cx - rx + 6} ${top + 86}Z" fill="${def.band}" ${ol(6)}/>`;
    case 'canhchuon': return `<path d="M${cx - 20} ${top + 50} L${cx - 250} ${top + 40} Q${cx - 262} ${top + 54} ${cx - 250} ${top + 66} L${cx - 20} ${top + 76}Z M${cx + 20} ${top + 50} L${cx + 250} ${top + 40} Q${cx + 262} ${top + 54} ${cx + 250} ${top + 66} L${cx + 20} ${top + 76}Z" fill="${shade(def.hatCol, 0.1)}" ${ol(6)}/><path d="M${cx - 134} ${top + 80} Q${cx - 140} ${top - 34} ${cx} ${top - 40} Q${cx + 140} ${top - 34} ${cx + 134} ${top + 80} Q${cx} ${top + 52} ${cx - 134} ${top + 80}Z" fill="${hc}" ${ol(7)}/><rect x="${cx - 30}" y="${top - 6}" width="60" height="26" rx="6" fill="#d8b45e" ${ol(4)}/>`;
    case 'helm': return `<path d="M${cx - rx + 10} ${cy - 10} Q${cx - rx - 6} ${top - 24} ${cx} ${top - 30} Q${cx + rx + 6} ${top - 24} ${cx + rx - 10} ${cy - 10} L${cx + rx - 20} ${cy + 30} L${cx + rx - 60} ${top + 90} Q${cx} ${top + 60} ${cx - rx + 60} ${top + 90} L${cx - rx + 20} ${cy + 30}Z" fill="${hc}" ${ol(7)}/><path d="M${cx - 40} ${top - 26} Q${cx} ${top - 120} ${cx + 70} ${top - 90} Q${cx + 20} ${top - 70} ${cx + 30} ${top - 28}Z" fill="#c8312b" ${ol(6)}/><path d="M${cx - rx + 14} ${top + 80} Q${cx} ${top + 44} ${cx + rx - 14} ${top + 80} L${cx + rx - 18} ${top + 106} Q${cx} ${top + 70} ${cx - rx + 18} ${top + 106}Z" fill="${shade(def.hatCol, 0.2)}" ${ol(6)}/>`;
    default: return '';
  }
}
