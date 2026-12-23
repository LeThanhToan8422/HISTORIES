// Phong cách "tranh vẽ nhiều lớp" cho loạt nhân vật: nền 1080x1920 (lớp xa nhòe, trung cảnh, mặt đất, tiền cảnh mờ, ánh sáng ấm/lạnh, bloom, grain) + nhân vật chibi to.
import { C, T, P, R, clamp, lerp, eio, eob } from './lib.js';
import { chibi2, CH2, shade } from '../characters/chibi2.js';
import { H } from './war.js';

const ink = H.ink;
const pop = (s, d = 0.45) => (s < 0 ? 0 : eob(s / d));
const TX = (x, y, s, o = {}) => T(x, y, s, { stroke: ink, sw: 12, ...o });
function keyed(c, keys, dflt = 0) {
  if (!keys || !keys.length) return dflt;
  let i = -1; for (let k = 0; k < keys.length; k++) if (c.lt >= c.st(keys[k].at)) i = k;
  if (i < 0) return keys[0].v;
  const k = keys[i], nx = keys[i + 1], t0 = c.st(k.at), t1 = nx ? c.st(nx.at) : c.d;
  const to = k.to ?? (nx ? nx.v : k.v);
  return lerp(k.v, to, eio(clamp((c.lt - t0) / Math.max(0.05, k.dur ?? (t1 - t0)))));
}
let UID = 0;
const gr = (id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
const rgd = (id, stops, cx = .5, cy = .5, r = .5) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
const blur = (id, sd) => `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;
const glow = (x, y, r, col, op, id) => `<defs>${rgd(id, [[0, col, op], [1, col, 0]])}</defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`;
const mist = (y, h, col, op, id) => `<defs>${gr(id, [[0, col, 0], [0.5, col, op], [1, col, 0]])}</defs><rect y="${y}" width="1080" height="${h}" fill="url(#${id})"/>`;
function rays(x, y, n, op, t, col = '#fff2c0', len = 2400) {
  let s = ''; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + t * 0.03, w = 0.035 + 0.02 * ((i * 7) % 3) / 3; s += `<path d="M${x} ${y} L${x + Math.cos(a - w) * len} ${y + Math.sin(a - w) * len} L${x + Math.cos(a + w) * len} ${y + Math.sin(a + w) * len}Z" fill="${col}" opacity="${op}"/>`; } return s;
}
function bokeh(t, n, col, y0, y1, seed = 1) {
  let s = ''; for (let i = 0; i < n; i++) { const x = (i * 211 + seed * 97) % 1080, y = y0 + ((i * 137 + seed * 53) % (y1 - y0)), r = 14 + (i * 29 % 40), a = 0.08 + 0.1 * ((i * 17) % 5) / 5 * (0.7 + 0.3 * Math.sin(t * 0.8 + i)); s += `<circle cx="${x}" cy="${y + Math.sin(t * 0.3 + i) * 10}" r="${r}" fill="${col}" opacity="${a}"/>`; } return s;
}
function dust(t, n, col = '#fff1c0') {
  let s = ''; for (let i = 0; i < n; i++) { const x = (i * 173 + t * (6 + i % 5)) % 1080, y = 1900 - ((i * 241 + t * (14 + (i % 4) * 6)) % 1900); s += `<circle cx="${x}" cy="${y}" r="${1.5 + (i % 3)}" fill="${col}" opacity="${0.25 + 0.4 * ((i % 4) / 4)}"/>`; } return s;
}
function tileRoof(x, y, w, h, base, rows = 7, tilt = 0) { // mái ngói cong: hình thang cong + hàng ngói
  const x0 = x - w / 2, x1 = x + w / 2, ov = w * 0.1;
  let s = `<path d="M${x0 - ov} ${y} Q${x0 + w * 0.12} ${y - h * 0.18} ${x - w * 0.3} ${y - h * 0.62} L${x - w * 0.1} ${y - h} L${x + w * 0.1} ${y - h} L${x + w * 0.3} ${y - h * 0.62} Q${x1 - w * 0.12} ${y - h * 0.18} ${x1 + ov} ${y} Q${x} ${y + h * 0.14} ${x0 - ov} ${y}Z" fill="${base}" stroke="#2a1214" stroke-width="5" stroke-linejoin="round"/>`;
  for (let i = 1; i < rows; i++) { const k = i / rows, yy = y - h * k, ww = w * (1 - 0.6 * k) * 0.5 + ov * (1 - k); s += `<path d="M${x - ww} ${yy + h * 0.02} Q${x} ${yy + h * 0.1} ${x + ww} ${yy + h * 0.02}" fill="none" stroke="${shade(base, -0.4)}" stroke-width="3" opacity=".65"/>`; }
  for (let i = -7; i <= 7; i++) s += `<path d="M${x + i * w * 0.062} ${y + h * 0.02} L${x + i * w * 0.018} ${y - h * 0.97}" stroke="${shade(base, 0.18)}" stroke-width="2.4" opacity=".28"/>`;
  s += `<path d="M${x0 - ov} ${y} Q${x} ${y + h * 0.14} ${x1 + ov} ${y}" fill="none" stroke="#f2c14e" stroke-width="5" opacity=".8"/>`;
  return s;
}
function pagoda(x, y, s, tiers, wall, roof, lit) {
  let o = `<g transform="translate(${x} ${y}) scale(${s})">`, cy = 0, w = 340;
  for (let i = 0; i < tiers; i++) {
    o += `<rect x="${-w / 2 + 26}" y="${cy - 120}" width="${w - 52}" height="120" fill="${wall}" stroke="#2a1214" stroke-width="5"/>`;
    for (const px of [-1, 1]) o += `<rect x="${px * (w / 2 - 46) - 9}" y="${cy - 120}" width="18" height="120" fill="#8a2a22" stroke="#2a1214" stroke-width="3"/>`;
    o += `<rect x="-34" y="${cy - 92}" width="68" height="${i ? 56 : 92}" rx="${i ? 10 : 34}" fill="#2a1710" stroke="#2a1214" stroke-width="4"/>`;
    if (lit) o += `<rect x="-26" y="${cy - 86}" width="52" height="${i ? 44 : 80}" rx="${i ? 8 : 26}" fill="#ffcf7a" opacity="${0.7 * lit}"/>`;
    o += tileRoof(0, cy - 112, w, 96, roof, 6); cy -= 128; w *= 0.74;
  }
  return o + `<path d="M0 ${cy - 90} V${cy - 140}" stroke="#2a1214" stroke-width="6"/><circle cy="${cy - 146}" r="10" fill="#f2c14e" stroke="#2a1214" stroke-width="3"/></g>`;
}
const karst = (x, y, w, h, col, hi) => `<path d="M${x - w / 2} ${y} Q${x - w * 0.47} ${y - h * 0.55} ${x - w * 0.2} ${y - h * 0.9} Q${x - w * 0.02} ${y - h * 1.04} ${x + w * 0.18} ${y - h * 0.9} Q${x + w * 0.46} ${y - h * 0.52} ${x + w / 2} ${y}Z" fill="${col}"/><path d="M${x - w * 0.1} ${y - h * 0.94} Q${x + w * 0.34} ${y - h * 0.5} ${x + w * 0.4} ${y - 6} L${x + w / 2} ${y} Q${x + w * 0.46} ${y - h * 0.52} ${x + w * 0.18} ${y - h * 0.9}Z" fill="${hi}" opacity=".35"/>`;
function tree(x, y, sc, leaf, trunk, t) {
  let s = `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-24 0 Q-30 -180 -14 -330 L16 -330 Q34 -180 26 0Z" fill="${trunk}" stroke="#1a0f0c" stroke-width="5"/>`;
  for (const [dx, dy, r] of [[0, -400, 150], [-110, -330, 105], [115, -340, 112], [-50, -480, 96], [60, -470, 90]]) s += `<circle cx="${dx + Math.sin(t * 0.6 + dx) * 3}" cy="${dy}" r="${r}" fill="${leaf}" stroke="#102a14" stroke-width="5"/><circle cx="${dx - r * 0.3}" cy="${dy - r * 0.3}" r="${r * 0.45}" fill="${shade(leaf, 0.25)}" opacity=".5"/>`;
  return s + '</g>';
}
function bamboo(x, y, sc, t, col) {
  let s = `<g transform="translate(${x} ${y}) scale(${sc})">`;
  for (let i = 0; i < 4; i++) { const bx = (i - 1.5) * 22, h = 520 + (i % 2) * 120, sw = Math.sin(t * 0.8 + i) * 6; s += `<path d="M${bx} 0 Q${bx + sw} ${-h / 2} ${bx + sw * 2} ${-h}" stroke="#1a2a14" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M${bx} 0 Q${bx + sw} ${-h / 2} ${bx + sw * 2} ${-h}" stroke="${col}" stroke-width="13" fill="none" stroke-linecap="round"/>`; for (let k = 1; k < 7; k++) s += `<circle cx="${bx + sw * 2 * (k / 7) * (k / 7)}" cy="${-h * k / 7}" r="9" fill="${shade(col, -0.3)}"/>`; for (let k = 0; k < 5; k++) s += `<path d="M${bx + sw * 2} ${-h + k * 36} q${40 + k * 6} ${-20} ${70 + k * 5} ${10}" stroke="${shade(col, 0.1)}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/>`; }
  return s + '</g>';
}
const lantern = (x, y, sc, t, op = 1) => `<g transform="translate(${x} ${y}) scale(${sc})" opacity="${op}"><path d="M0 -90 V-50" stroke="#2a1214" stroke-width="5"/><ellipse cy="0" rx="44" ry="56" fill="#d8361f" stroke="#2a1214" stroke-width="5"/><ellipse cy="0" rx="44" ry="56" fill="#ffb060" opacity="${0.3 + 0.1 * Math.sin(t * 3 + x)}"/><path d="M-20 -50 Q-30 0 -20 50 M0 -56 V56 M20 -50 Q30 0 20 50" stroke="#8a1f16" stroke-width="3" fill="none"/><rect x="-18" y="-60" width="36" height="12" rx="3" fill="#f2c14e" stroke="#2a1214" stroke-width="3"/><rect x="-18" y="50" width="36" height="12" rx="3" fill="#f2c14e" stroke="#2a1214" stroke-width="3"/><path d="M0 62 V110 M-8 62 V96 M8 62 V96" stroke="#f2c14e" stroke-width="3"/></g>${glow(x, y, 120 * sc, '#ffb050', 0.35 * op, 'lg' + (UID++))}`;

// ====================== nền ======================
const SKY = {
  temple: ['#3a2b66', '#b4507a', '#ffb066'], hall: ['#2a0e14', '#4a1a1c', '#6a2420'], hoalu: ['#7fb0d8', '#f4c89a', '#ffe9b8'],
  daila: ['#4a5aa8', '#f08a6a', '#ffd89a'], fleet: ['#2a2260', '#c85a6a', '#ffb070'], city: ['#5a78c0', '#f0a07a', '#ffe2a8'], plain: ['#2a2060', '#c4586a', '#ffb070'],
};
export const RIM = { temple: '#ffb070', hall: '#ffcf8a', hoalu: '#fff0c8', daila: '#ffd8a0', fleet: '#ffc078', city: '#fff0c0', plain: '#ffc090' };

function bgTemple(c, f, t) {
  const night = clamp(f - 1.5), flash = f > 0.9 && f < 1.5 ? Math.max(0, 1 - (f - 0.9) * 3) : 0, burnt = f >= 1.1, id = 'tp';
  const top = night > 0.3 ? '#0a0e2a' : SKY.temple[0], mid = night > 0.3 ? '#1c2a58' : SKY.temple[1], bot = night > 0.3 ? '#3a4a80' : SKY.temple[2];
  let s = `<defs>${gr(id + 's', [[0, top], [0.55, mid], [1, bot]])}${blur(id + 'b1', 9)}${blur(id + 'b2', 5)}${blur(id + 'b3', 16)}</defs><rect width="1080" height="1920" fill="url(#${id}s)"/>`;
  if (night > 0.3) for (let i = 0; i < 70; i++) s += `<circle cx="${(i * 197) % 1080}" cy="${(i * 83) % 900}" r="${1 + (i % 3) * 0.8}" fill="#fff" opacity="${0.35 + 0.5 * Math.abs(Math.sin(t * 1.3 + i))}"/>`;
  s += glow(740, 620, 420, night > 0.3 ? '#cfe0ff' : '#ffd08a', night > 0.3 ? 0.4 : 0.7, id + 'g') + `<circle cx="740" cy="620" r="${night > 0.3 ? 78 : 96}" fill="${night > 0.3 ? '#f3efd6' : '#ffe2a8'}" opacity=".95"/>`;
  s += `<g filter="url(#${id}b1)" opacity=".9"><path d="M0 1010 Q150 880 330 960 Q520 820 720 940 Q900 860 1080 950 V1300 H0Z" fill="${night > 0.3 ? '#1a2248' : '#6a3a6a'}"/></g><g filter="url(#${id}b2)"><path d="M0 1080 Q200 980 420 1060 Q640 960 860 1050 Q1000 1000 1080 1040 V1300 H0Z" fill="${night > 0.3 ? '#121a38' : '#4a2a50'}"/></g>`;
  s += mist(980, 200, night > 0.3 ? '#8aa0d0' : '#ffd0b0', 0.35, id + 'm');
  s += pagoda(560, 1260, 1.18, 3, '#c0603e', '#6a2a30', night > 0.3 ? 1 : 0.35);
  // ground: sân gạch + bậc
  s += `<defs>${gr(id + 'g2', [[0, night > 0.3 ? '#2a3a2a' : '#5a6a38'], [1, night > 0.3 ? '#0e1a10' : '#2a3a1e']])}</defs><path d="M0 1240 Q540 1200 1080 1240 V1920 H0Z" fill="url(#${id}g2)"/>`;
  s += `<path d="M360 1920 L470 1250 L650 1250 L790 1920Z" fill="${night > 0.3 ? '#4a5470' : '#c8a878'}" stroke="#2a1214" stroke-width="4" opacity=".9"/>`;
  for (let r = 0; r < 9; r++) { const y = 1270 + r * r * 8 + r * 22, k = (y - 1250) / 670, xl = lerp(470, 360, k), xr = lerp(650, 790, k); s += `<path d="M${xl} ${y} L${xr} ${y}" stroke="rgba(60,40,30,.35)" stroke-width="${2 + k * 3}"/>`; for (let q = 1; q < 4; q++) s += `<path d="M${lerp(xl, xr, q / 4)} ${y} L${lerp(xl, xr, q / 4) + (q - 2) * 14 * k} ${y + 30 + k * 40}" stroke="rgba(60,40,30,.28)" stroke-width="${2 + k * 2}"/>`; }
  // cây gạo
  const lx = 150;
  s += `<path d="M${lx - 26} 1300 Q${lx - 40} 1000 ${lx - 10} 780 L${lx + 24} 780 Q${lx + 50} 1000 ${lx + 30} 1300Z" fill="${burnt ? '#241812' : '#6a4a38'}" stroke="#1a0f0c" stroke-width="5"/>`;
  for (const [dx, dy, r] of [[0, -40, 160], [-120, 50, 112], [120, 40, 118], [-30, -160, 100], [70, -150, 96]]) s += `<circle cx="${lx + dx}" cy="${760 + dy}" r="${r}" fill="${burnt ? '#2a2c26' : (night > 0.3 ? '#1e4a2a' : '#3a7a34')}" stroke="#102a14" stroke-width="5"/>`;
  if (!burnt) for (let i = 0; i < 22; i++) s += `<circle cx="${lx - 130 + (i * 47) % 270}" cy="${640 + (i * 61) % 240}" r="11" fill="#e0402a" stroke="#6a1a12" stroke-width="3"/>`; else s += `<g transform="translate(${lx} 700)">${[0, 1, 2].map(i => `<path d="M${-30 + i * 30} 30 Q${-40 + i * 30} ${-30 - i * 10} ${-20 + i * 30} ${-70} Q${-5 + i * 30} ${-20} ${-10 + i * 30} 30Z" fill="${['#ffcf3a', '#ff8a2a', '#e03a1a'][i]}" opacity=".9"/>`).join('')}</g>`;
  s += bamboo(960, 1300, 0.9, t, '#5a8a3a') + bamboo(1040, 1320, 0.7, t, '#4a7a34');
  if (flash) s += `<path d="M360 -10 L300 330 L350 330 L240 760 L300 760 L190 900" fill="none" stroke="#fffbd0" stroke-width="18" stroke-linejoin="round" opacity="${flash}"/><rect width="1080" height="1920" fill="#fffbd0" opacity="${flash * 0.4}"/>`;
  if (night > 0.3) s += Array.from({ length: 16 }, (_, i) => `<circle cx="${(i * 151 + t * 14) % 1080}" cy="${1150 + (i * 89) % 600 + Math.sin(t + i) * 12}" r="4" fill="#d8ff7a" opacity="${0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))}"/>`).join('');
  s += rays(740, 620, 14, night > 0.3 ? 0.03 : 0.06, t, night > 0.3 ? '#cfe0ff' : '#ffe2a8');
  return s + dust(t, 22);
}

function bgHall(c, f, t) {
  const id = 'hl'; let s = `<defs>${gr(id + 'w', [[0, '#2a0c12'], [0.6, '#52181a'], [1, '#6a2822']])}${gr(id + 'p', [[0, '#5a1812'], [0.35, '#c03a2a'], [0.7, '#8a2218'], [1, '#4a120e']], 0, 0, 1, 0)}${gr(id + 'f', [[0, '#5a3a24'], [1, '#2a180e']])}${blur(id + 'b', 7)}</defs>`;
  s += `<rect width="1080" height="1920" fill="url(#${id}w)"/>`;
  // hoa văn lưới vàng trên tường
  s += `<g opacity=".32">`; for (let i = 0; i < 14; i++) for (let j = 0; j < 9; j++) { const x = 40 + i * 80, y = 230 + j * 80; s += `<path d="M${x} ${y} l40 0 l0 40 l-40 0Z M${x + 8} ${y + 8} l24 0 l0 24 l-24 0Z" fill="none" stroke="#e8b04a" stroke-width="2.5"/>`; } s += '</g>';
  // cửa sổ sáng + tia nắng
  s += `<g filter="url(#${id}b)"><path d="M120 300 L120 760 Q120 820 180 820 L260 820 Q320 820 320 760 L320 300Z" fill="#ffcf7a" opacity=".8"/><path d="M760 300 L760 760 Q760 820 820 820 L900 820 Q960 820 960 760 L960 300Z" fill="#ffcf7a" opacity=".8"/></g>`;
  s += `<path d="M120 320 L-200 1500 L420 1500 L320 320Z M760 320 L640 1500 L1280 1500 L960 320Z" fill="#ffd89a" opacity="${0.07 + 0.02 * Math.sin(t)}"/>`;
  // ngai + bệ + bình phong rồng
  s += `<ellipse cx="540" cy="740" rx="380" ry="360" fill="#ffd07a" opacity=".14"/><rect x="330" y="560" width="420" height="320" rx="20" fill="#7a1c18" stroke="#2a1214" stroke-width="6"/><path d="M340 570 H740 M340 640 H740" stroke="#f2c14e" stroke-width="5" opacity=".8"/>`;
  s += `<g transform="translate(540 720)"><path d="M-100 130 V-60 Q-100 -150 0 -150 Q100 -150 100 -60 V130Z" fill="#e8b04a" stroke="#2a1214" stroke-width="6"/><path d="M-76 130 V-50 Q-76 -122 0 -122 Q76 -122 76 -50 V130Z" fill="#9a1f18" stroke="#2a1214" stroke-width="4"/><path d="M-30 20 Q-10 -50 22 -30 Q50 -10 26 20 Q6 44 -12 14 M22 -44 Q50 -60 52 -34" fill="none" stroke="#f2c14e" stroke-width="7" stroke-linecap="round"/></g>`;
  // cột
  for (const x of [70, 250, 830, 1010]) { const w = x < 540 ? 78 : 78; s += `<rect x="${x - w / 2}" y="0" width="${w}" height="1330" fill="url(#${id}p)" stroke="#2a1214" stroke-width="6"/><rect x="${x - w / 2 - 8}" y="1260" width="${w + 16}" height="80" rx="8" fill="#e0a83a" stroke="#2a1214" stroke-width="5"/><rect x="${x - w / 2}" y="140" width="${w}" height="26" fill="#e0a83a" opacity=".85"/><rect x="${x - w / 2}" y="520" width="${w}" height="16" fill="#e0a83a" opacity=".7"/>`; }
  // sàn gỗ phối cảnh
  s += `<path d="M0 1330 H1080 V1920 H0Z" fill="url(#${id}f)"/>`;
  for (let i = 0; i < 10; i++) { const y = 1330 + i * i * 6 + i * 16; s += `<path d="M0 ${y} H1080" stroke="rgba(0,0,0,.35)" stroke-width="${2 + i * 0.6}"/>`; }
  for (let i = -8; i <= 8; i++) s += `<path d="M${540 + i * 38} 1330 L${540 + i * 150} 1920" stroke="rgba(0,0,0,.22)" stroke-width="3"/>`;
  s += `<path d="M420 1330 L660 1330 L860 1920 L220 1920Z" fill="#8a1c18" opacity=".55"/><path d="M420 1330 L660 1330 L860 1920 L220 1920Z" fill="none" stroke="#f2c14e" stroke-width="5" opacity=".6"/>`;
  if (f >= 2) for (let i = 0; i < 8; i++) { const l = i < 4, x = l ? 140 + i * 90 : 940 - (i - 4) * 90, y = 1520 + (i % 2) * 26; s += `<g transform="translate(${x} ${y}) scale(${l ? 1.2 : -1.2} 1.2)" opacity=".92"><path d="M-30 0 Q-30 -86 0 -92 Q30 -86 30 0Z" fill="#14080c"/><circle cy="-112" r="24" fill="#14080c"/><path d="M-36 -128 H36 V-116 H-36Z" fill="#14080c"/></g>`; }
  s += lantern(200, 90, 0.9, t) + lantern(880, 90, 0.9, t + 1) + lantern(540, 60, 0.7, t + 2, 0.9);
  // khói hương
  for (let i = 0; i < 3; i++) { let d = `M${470 + i * 70} 900`; for (let k = 1; k <= 10; k++) d += ` L${470 + i * 70 + Math.sin(t * 1.4 + k * 0.7 + i) * 18 * k * 0.4} ${900 - k * 58}`; s += `<path d="${d}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".12"/>`; }
  return s + bokeh(t, 14, '#ffd08a', 200, 1200, 3) + dust(t, 26, '#ffdc9a');
}

function bgHoalu(c, f, t) {
  const id = 'ho'; let s = `<defs>${gr(id + 's', [[0, SKY.hoalu[0]], [0.5, SKY.hoalu[1]], [1, SKY.hoalu[2]]])}${blur(id + 'b1', 14)}${blur(id + 'b2', 8)}${blur(id + 'b3', 3)}</defs><rect width="1080" height="1920" fill="url(#${id}s)"/>`;
  s += glow(300, 760, 520, '#fff2c8', 0.8, id + 'g') + `<circle cx="300" cy="760" r="90" fill="#fffbe6"/>`;
  s += `<g filter="url(#${id}b1)" opacity=".85">` + [[80, 1080, 320, 520], [380, 1080, 380, 600], [740, 1080, 360, 560], [1040, 1080, 360, 640]].map(([x, y, w, h]) => karst(x, y, w, h, '#9ab0c0', '#ffe8c0')).join('') + '</g>';
  s += mist(900, 260, '#fff1d8', 0.55, id + 'm1');
  s += `<g filter="url(#${id}b2)">` + [[-20, 1200, 380, 700], [330, 1200, 300, 520], [640, 1200, 420, 760], [1010, 1200, 360, 620]].map(([x, y, w, h]) => karst(x, y, w, h, '#587a6a', '#d8e8b8')).join('') + '</g>';
  s += mist(1050, 240, '#e8f0d0', 0.5, id + 'm2');
  s += `<g filter="url(#${id}b3)">` + [[130, 1330, 260, 400], [940, 1330, 280, 460]].map(([x, y, w, h]) => karst(x, y, w, h, '#3e5e48', '#c0d890')).join('') + '</g>';
  // thành nhỏ
  s += `<g transform="translate(540 1350)"><rect x="-150" y="-60" width="300" height="76" fill="#b8553a" stroke="#2a1214" stroke-width="5"/><path d="M-30 16 V-40 Q0 -64 30 -40 V16Z" fill="#2a1710"/>${tileRoof(0, -60, 340, 110, '#7a2a30', 6)}</g>`;
  // ruộng nước phản chiếu
  s += `<defs>${gr(id + 'w', [[0, '#e8c898'], [0.5, '#8aa070'], [1, '#2e4a2a']])}</defs><path d="M0 1380 H1080 V1920 H0Z" fill="url(#${id}w)"/>`;
  for (let i = 0; i < 8; i++) s += `<path d="M0 ${1430 + i * i * 6 + i * 30} Q540 ${1410 + i * i * 6 + i * 30 + Math.sin(t + i) * 4} 1080 ${1430 + i * i * 6 + i * 30}" stroke="rgba(255,240,200,.3)" stroke-width="${2 + i}" fill="none"/>`;
  s += bamboo(80, 1500, 1.0, t, '#4a7a34') + bamboo(1010, 1520, 0.9, t, '#3e6a2e');
  return s + rays(300, 760, 12, 0.06, t) + dust(t, 22);
}

function bgDaila(c, f, t) {
  const id = 'dl'; let s = `<defs>${gr(id + 's', [[0, SKY.daila[0]], [0.5, SKY.daila[1]], [1, SKY.daila[2]]])}${blur(id + 'b1', 8)}${blur(id + 'b2', 4)}</defs><rect width="1080" height="1920" fill="url(#${id}s)"/>`;
  s += glow(540, 830, 560, '#ffe2a0', 0.85, id + 'g') + `<circle cx="540" cy="830" r="120" fill="#fff1c0"/>`;
  s += `<g filter="url(#${id}b1)" opacity=".8"><path d="M0 1100 Q200 1040 420 1090 Q700 1030 1080 1090 V1300 H0Z" fill="#8a6a90"/></g>`;
  s += mist(1020, 220, '#ffe0b8', 0.5, id + 'm');
  // tường thành gạch + cổng
  s += `<g filter="url(#${id}b2)"><rect x="60" y="1090" width="960" height="140" fill="#b88a6a" stroke="#3a2418" stroke-width="5"/>` + Array.from({ length: 5 }, (_, r) => Array.from({ length: 20 }, (_, q) => `<rect x="${60 + q * 48 + (r % 2) * 24}" y="${1096 + r * 26}" width="46" height="24" fill="${['#c0946c', '#a87c5a', '#b88a64'][(q + r) % 3]}" opacity=".55"/>`).join('')).join('') + Array.from({ length: 19 }, (_, i) => `<rect x="${64 + i * 50}" y="1062" width="32" height="30" fill="#b88a6a" stroke="#3a2418" stroke-width="4"/>`).join('') + '</g>';
  s += `<g transform="translate(540 1230)"><rect x="-160" y="-170" width="320" height="170" fill="#a8483a" stroke="#2a1214" stroke-width="6"/><path d="M-50 0 V-100 Q0 -150 50 -100 V0Z" fill="#2a1710" stroke="#2a1214" stroke-width="5"/>${tileRoof(0, -170, 380, 130, '#7a2a30', 6)}</g>`;
  for (const x of [180, 900]) s += `<g transform="translate(${x} 1090)"><path d="M0 0 V-170" stroke="#2a1214" stroke-width="6"/><path d="M0 -168 q50 -14 90 10 q-40 30 -90 14Z" fill="#c8312b" stroke="#2a1214" stroke-width="4" transform="skewY(${Math.sin(t * 2 + x) * 4})"/></g>`;
  // sông + phản chiếu + thuyền nhỏ
  s += `<defs>${gr(id + 'r', [[0, '#e8b88a'], [0.4, '#6a8aa8'], [1, '#2a4a68']])}</defs><path d="M-40 1330 Q300 1290 540 1340 T1120 1320 V1560 Q820 1590 540 1550 T-40 1580Z" fill="url(#${id}r)" stroke="#2a3a4a" stroke-width="4"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${40 + i * 120} ${1380 + (i % 3) * 36} q40 -10 80 0" stroke="rgba(255,240,210,${0.25 + (i % 3) * 0.1})" stroke-width="4" fill="none"/>`;
  s += `<path d="M380 1370 q60 20 120 0 l-14 26 h-92Z" fill="#6a4a30" stroke="#2a1214" stroke-width="4"/><path d="M440 1370 V1318" stroke="#2a1214" stroke-width="3"/><path d="M440 1320 l34 30 h-34Z" fill="#e8d8b0" stroke="#2a1214" stroke-width="3"/>`;
  s += `<defs>${gr(id + 'g2', [[0, '#7a9a4a'], [1, '#2e4a22']])}</defs><path d="M0 1560 Q540 1520 1080 1560 V1920 H0Z" fill="url(#${id}g2)"/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M${(i * 97) % 1080} ${1580 + (i * 41) % 300} q6 -50 -4 -90 M${(i * 97) % 1080 + 14} ${1580 + (i * 41) % 300} q10 -40 4 -70" stroke="#c8d878" stroke-width="5" fill="none" opacity=".55"/>`;
  s += tree(110, 1640, 0.9, '#3e8a3a', '#5a3a28', t);
  return s + rays(540, 830, 16, 0.07, t) + bokeh(t, 10, '#fff0c0', 300, 1000, 5) + dust(t, 22);
}

function bgFleet(c, f, t) {
  const id = 'fl'; let s = `<defs>${gr(id + 's', [[0, SKY.fleet[0]], [0.5, SKY.fleet[1]], [1, SKY.fleet[2]]])}${blur(id + 'b1', 8)}${blur(id + 'b2', 3)}</defs><rect width="1080" height="1920" fill="url(#${id}s)"/>`;
  s += glow(540, 1000, 520, '#ffd090', 0.9, id + 'g') + `<circle cx="540" cy="1000" r="110" fill="#ffe8b0"/>`;
  s += `<g filter="url(#${id}b1)"><path d="M0 1120 Q240 1040 520 1100 Q820 1030 1080 1100 V1300 H0Z" fill="#6a3a5a"/></g>` + mist(1060, 200, '#ffd0b0', 0.4, id + 'm');
  if (f >= 0.8) { const k = clamp((f - 0.8) / 0.8); s += `<g opacity="${k}" filter="url(#${id}b2)"><g transform="translate(830 1260)"><rect x="-170" y="-110" width="340" height="120" fill="#a8483a" stroke="#2a1214" stroke-width="5"/>${tileRoof(0, -110, 380, 120, '#6a2a30', 6)}<path d="M-30 10 V-70 Q0 -100 30 -70 V10Z" fill="#2a1710"/></g></g>`; }
  s += `<defs>${gr(id + 'w', [[0, '#e0a070'], [0.25, '#4a5a88'], [1, '#141c3a']])}</defs><rect y="1250" width="1080" height="670" fill="url(#${id}w)"/>`;
  s += `<path d="M380 1250 L700 1250 L860 1920 L220 1920Z" fill="#ffd9a0" opacity=".14"/>`;
  for (let i = 0; i < 16; i++) { const y = 1280 + i * i * 2.4 + i * 14; s += `<path d="M0 ${y} Q270 ${y - 10 - Math.sin(t * 1.4 + i) * 6} 540 ${y} T1080 ${y}" stroke="rgba(255,230,190,${0.16 + i * 0.012})" stroke-width="${1.5 + i * 0.3}" fill="none"/>`; }
  // thuyền rồng ngự
  const mv = eio(clamp(f / 1.6)), bx = lerp(-300, 360, mv), by = 1380 + Math.sin(t * 1.5) * 6;
  s += `<g transform="translate(${bx} ${by})"><ellipse cx="170" cy="150" rx="240" ry="20" fill="rgba(0,0,0,.35)"/><path d="M-30 20 Q60 120 200 126 Q360 120 420 6 L384 -6 Q300 70 200 70 Q100 70 10 -4Z" fill="#7a3a22" stroke="#2a1214" stroke-width="6" stroke-linejoin="round"/><path d="M-30 20 Q-70 -20 -36 -56 Q-12 -20 10 -4Z" fill="#c8312b" stroke="#2a1214" stroke-width="5"/><path d="M60 -6 V-140 M300 -6 V-140" stroke="#2a1214" stroke-width="7"/><path d="M40 -140 Q180 -190 320 -140 L300 -90 Q180 -130 60 -90Z" fill="#c8312b" stroke="#2a1214" stroke-width="5"/><path d="M60 -122 Q180 -160 300 -122" stroke="#f2c14e" stroke-width="5" fill="none"/><rect x="90" y="-100" width="180" height="96" fill="#e8c27a" stroke="#2a1214" stroke-width="5" opacity=".95"/><circle cx="180" cy="-50" r="26" fill="#ffcf7a" opacity=".6"/></g>`;
  s += lantern(bx + 70, by - 60, 0.4, t) + lantern(bx + 290, by - 60, 0.4, t + 1);
  // rồng vàng
  if (f >= 1.8) { const k = clamp((f - 1.8) / 1.2), x = 700, y = 1420; s += glow(x, 1000, 460 * k, '#ffe08a', 0.55, id + 'dg'); const pts = []; for (let i = 0; i < 28; i++) { const u = i / 27; pts.push([x + Math.sin(u * 7 + t * 2.2) * 90 * (0.3 + u), y - u * 900 * k]); } let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) d += ` L${pts[i][0]} ${pts[i][1]}`; const h = pts[pts.length - 1]; s += `<g opacity="${clamp(k * 1.6)}"><path d="${d}" stroke="#2a1214" stroke-width="96" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#f2c14e" stroke-width="78" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#ffeeb0" stroke-width="18" fill="none" stroke-linecap="round" transform="translate(-16 0)" opacity=".7"/>` + pts.filter((_, i) => i % 3 === 1 && i > 3).map(p => `<path d="M${p[0] - 22} ${p[1]} l22 -36 l22 36" fill="#c8312b" stroke="#2a1214" stroke-width="4" stroke-linejoin="round"/>`).join('') + `<g transform="translate(${h[0]} ${h[1] - 26})"><path d="M-70 10 Q-86 -52 0 -70 Q84 -54 78 10 Q70 60 0 66 Q-60 60 -70 10Z" fill="#f2c14e" stroke="#2a1214" stroke-width="7" stroke-linejoin="round"/><path d="M-40 -60 Q-72 -118 -104 -128 Q-66 -100 -22 -66Z M28 -64 Q64 -118 100 -122 Q70 -92 40 -58Z" fill="#c8312b" stroke="#2a1214" stroke-width="6" stroke-linejoin="round"/><circle cx="-26" cy="-8" r="13" fill="#fff" stroke="#2a1214" stroke-width="5"/><circle cx="-22" cy="-8" r="6" fill="#2a1214"/><circle cx="34" cy="-8" r="13" fill="#fff" stroke="#2a1214" stroke-width="5"/><circle cx="38" cy="-8" r="6" fill="#2a1214"/><path d="M-46 34 Q0 58 52 34" fill="none" stroke="#2a1214" stroke-width="6" stroke-linecap="round"/><path d="M-52 40 Q-100 60 -86 104 M52 40 Q96 62 84 106" fill="none" stroke="#ffeeb0" stroke-width="7" stroke-linecap="round"/></g></g>`; }
  return s + rays(540, 1000, 14, 0.06, t) + bokeh(t, 10, '#ffd8a0', 200, 1300, 7) + dust(t, 18);
}

function bgCity(c, f, t) {
  const id = 'ct', B = 1350; let s = `<defs>${gr(id + 's', [[0, SKY.city[0]], [0.5, SKY.city[1]], [1, SKY.city[2]]])}${blur(id + 'b1', 8)}${blur(id + 'b2', 3)}</defs><rect width="1080" height="1920" fill="url(#${id}s)"/>`;
  s += glow(540, 760, 560, '#fff0c0', 0.85, id + 'g') + `<circle cx="540" cy="760" r="120" fill="#fff6d8"/>`;
  s += `<g filter="url(#${id}b1)" opacity=".75"><path d="M0 1120 Q240 1020 520 1100 Q820 1020 1080 1100 V1400 H0Z" fill="#7a8ab0"/></g>` + mist(1040, 220, '#fff0d0', 0.5, id + 'm');
  const sc = k => clamp(f - k);
  s += `<g filter="url(#${id}b2)">`;
  if (sc(0) > 0) s += `<g opacity="${clamp(sc(0))}"><rect x="30" y="${B - 120}" width="1020" height="140" fill="#b89070" stroke="#3a2418" stroke-width="5"/>` + Array.from({ length: 5 }, (_, r) => Array.from({ length: 22 }, (_, q) => `<rect x="${30 + q * 48 + (r % 2) * 24}" y="${B - 112 + r * 26}" width="46" height="24" fill="${['#c8a07c', '#a8845e', '#b89268'][(q + r) % 3]}" opacity=".55"/>`).join('')).join('') + Array.from({ length: 20 }, (_, i) => `<rect x="${34 + i * 52}" y="${B - 150}" width="34" height="32" fill="#b89070" stroke="#3a2418" stroke-width="4"/>`).join('') + '</g>';
  if (sc(1) > 0) { const k = clamp(sc(1)); s += `<g opacity="${k}" transform="translate(0 ${(1 - k) * 60})"><g transform="translate(540 ${B - 100})"><rect x="-210" y="-190" width="420" height="190" fill="#c05a3a" stroke="#2a1214" stroke-width="6"/>${[-150, -50, 50, 150].map(x => `<rect x="${x - 10}" y="-190" width="20" height="190" fill="#8a2a22" stroke="#2a1214" stroke-width="3"/>`).join('')}${tileRoof(0, -190, 500, 150, '#d8a82a', 7)}<g transform="translate(0 -190)">${tileRoof(0, -130, 320, 130, '#e0b83a', 6)}</g><path d="M-44 0 V-110 Q0 -150 44 -110 V0Z" fill="#2a1710" stroke="#2a1214" stroke-width="5"/><path d="M-30 -20 V-100 Q0 -130 30 -100 V-20Z" fill="#ffcf7a" opacity=".55"/></g></g>`; }
  if (sc(2) > 0) { const k = clamp(sc(2)); s += `<g opacity="${k}">${pagoda(170, B - 100, 0.74, 3, '#c9a060', '#7a2a30', 0.4)}${pagoda(910, B - 100, 0.66, 4, '#c9a060', '#7a2a30', 0.4)}</g>`; }
  s += '</g>';
  if (sc(3) > 0) { const k = clamp(sc(3)); s += `<g opacity="${k}">` + [[110, B - 100, '#c8312b'], [970, B - 100, '#c8312b'], [540, B - 540, '#f2c14e']].map(([x, y, col], i) => `<g transform="translate(${x} ${y})"><path d="M0 0 V-260" stroke="#2a1214" stroke-width="7"/><path d="M0 -258 q70 -22 120 10 q-50 40 -120 18Z" fill="${col}" stroke="#2a1214" stroke-width="5" transform="skewY(${Math.sin(t * 2.1 + i) * 5})"/></g>`).join('') + '</g>'; }
  s += `<defs>${gr(id + 'g2', [[0, '#7a9a4a'], [0.3, '#4a7a3a'], [1, '#22381a']])}</defs><path d="M0 ${B + 30} Q540 ${B - 10} 1080 ${B + 30} V1920 H0Z" fill="url(#${id}g2)"/><path d="M300 1920 L470 ${B + 30} L610 ${B + 30} L800 1920Z" fill="#d8b88a" stroke="#3a2418" stroke-width="4" opacity=".9"/>`;
  if (sc(3) > 0) s += Array.from({ length: 10 }, (_, i) => `<g transform="translate(${70 + i * 105} ${B + 120 + (i % 3) * 30})"><path d="M-20 0 Q-20 -50 0 -56 Q20 -50 20 0Z" fill="${['#4a3a2a', '#8a5a3a', '#5a4a3a', '#a8403a'][i % 4]}" stroke="#1a0f0c" stroke-width="3"/><circle cy="-70" r="16" fill="#e0b080" stroke="#1a0f0c" stroke-width="3"/></g>`).join('');
  return s + rays(540, 760, 16, 0.08, t) + bokeh(t, 10, '#fff0c0', 200, 1000, 9) + dust(t, 24);
}
function bgPlain(c, f, t) {
  const id = 'pl'; let s = `<defs>${gr(id + 's', [[0, SKY.plain[0]], [0.55, SKY.plain[1]], [1, SKY.plain[2]]])}${blur(id + 'b', 10)}</defs><rect width="1080" height="1920" fill="url(#${id}s)"/>`;
  s += glow(540, 820, 560, '#ffd890', 0.8, id + 'g') + `<circle cx="540" cy="820" r="130" fill="#ffe8b8" opacity=".9"/>`;
  s += `<g filter="url(#${id}b)"><path d="M0 1200 Q220 1100 460 1180 Q760 1070 1080 1170 V1500 H0Z" fill="#5a3a6a"/><path d="M0 1320 Q300 1230 600 1300 Q860 1240 1080 1290 V1600 H0Z" fill="#3a2a50"/></g>` + mist(1180, 260, '#ffc8a0', 0.4, id + 'm');
  s += `<defs>${gr(id + 'g2', [[0, '#3a4a2a'], [1, '#141e12']])}</defs><path d="M0 1420 Q540 1380 1080 1420 V1920 H0Z" fill="url(#${id}g2)"/>`;
  return s + rays(540, 820, 14, 0.07, t) + bokeh(t, 12, '#ffd8a0', 200, 1200, 11) + dust(t, 20);
}
const BGS = { temple: bgTemple, hall: bgHall, hoalu: bgHoalu, daila: bgDaila, fleet: bgFleet, city: bgCity, plain: bgPlain };

// ====================== cảnh ======================
// p.bg, p.ph, p.chars = [{cast, expr, pose, at, talk}], p.over = {l1,l2 | year,text | quote,title; red, at}, p.name
export function fgs2(c, p) {
  const t = c.t, u = clamp(c.lt / Math.max(0.1, c.d)), kind = p.bg || 'plain', f = keyed(c, p.ph, kind === 'city' ? 4 : 0);
  let s = `<defs><clipPath id="f2c"><rect width="1080" height="1920"/></clipPath><filter id="f2n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 0"/></filter></defs><g clip-path="url(#f2c)">`;
  const kb = 1 + 0.06 * u, drift = (p.drift ?? 1) * (u - 0.5) * 36;
  s += `<g transform="translate(540 960) scale(${kb}) translate(${-540 + drift} -960)">${(BGS[kind] || bgPlain)(c, f, t)}</g>`;
  // nhân vật (không Ken Burns để giữ độ nét)
  const ch = p.chars || [], n = ch.length, rim = RIM[kind] || '#ffd9a0';
  const TLc = (typeof window !== 'undefined' && window.TL && window.TL.chunks) || [];
  let speaking = false; for (const k of TLc) if (t >= k.s && t < k.e) speaking = true;
  ch.forEach((o, i) => {
    const a = c.at(o.at ?? 0); if (a < 0) return; const k = clamp(pop(a, 0.6));
    const w = o.w || (p.small ? 440 : (n > 1 ? 660 : 900)), h = w * 990 / 600;
    const x = o.x ?? (p.small ? 620 : n === 1 ? 540 - w / 2 : (i === 0 ? -80 : 1080 - w + 80)), top = o.top ?? (n > 1 ? 1920 - h + 40 : 1920 - h + 20);
    const talk = (o.talk ?? (i === 0)) && speaking ? 0.25 + 0.75 * Math.abs(Math.sin(t * 15 + i)) : 0;
    const fx = n === 1 ? 0 : (i === 0 ? 90 : -90) * (1 - k), face = o.facing ?? (n === 1 ? 0.12 : (i === 0 ? 0.5 : -0.5));
    s += `<g opacity="${k}" transform="translate(${fx} ${(1 - k) * 70})"><svg x="${x}" y="${top}" width="${w}" height="${h}" viewBox="0 -90 600 990" style="overflow:visible">${chibi2(CH2[o.cast], { t, expr: o.expr || 'neutral', pose: o.pose || 'idle', talk, facing: face, rim, uid: i })}</svg></g>`;
  });
  // hậu kỳ: bloom ấm + tối góc + grain + chuyển sắc đáy cho chữ
  s += `<defs>${gr('f2b', [[0, '#000', 0], [1, '#000', 0.72]])}${rgd('f2v', [[0.55, '#000', 0], [1, '#000', 0.5]], 0.5, 0.5, 0.75)}${rgd('f2w', [[0, '#ffcf8a', 0.22], [1, '#ffcf8a', 0]], 0.5, 0.36, 0.7)}</defs><rect width="1080" height="1920" fill="url(#f2w)" style="mix-blend-mode:screen"/><rect y="1300" width="1080" height="620" fill="url(#f2b)"/><rect width="1080" height="1920" fill="url(#f2v)"/><rect width="1080" height="1920" filter="url(#f2n)" opacity=".16" style="mix-blend-mode:overlay"/></g>`;
  // chữ phía trên
  const o = p.over;
  if (o) {
    const a = c.at(o.at ?? 0);
    if (a >= 0) {
      const k = clamp(pop(a, 0.5)), red = !!o.red, edge = red ? '#e0564a' : '#e8b04a', fill = red ? '#ff9a90' : '#ffd36a';
      const panel = (h) => `<rect x="60" y="226" width="960" height="${h}" rx="28" fill="rgba(16,8,14,.74)" stroke="${edge}" stroke-width="5"/><rect x="72" y="238" width="936" height="${h - 24}" rx="20" fill="none" stroke="${edge}" stroke-width="1.5" opacity=".5"/>`;
      if (o.quote) { const q = o.quote, hh = 120 + q.length * 90; s += `<g opacity="${k}" transform="translate(0 ${(1 - k) * -30})">${panel(hh)}${o.title ? TX(540, 284, o.title, { size: 28, fill: C.ivory, sw: 8, ls: 3 }) : ''}`; q.forEach((ln, i) => { const ka = clamp((a - 0.3 - i * 0.7) / 0.5); s += `<g opacity="${ka}">${TX(540, 372 + i * 90, ln, { size: o.size || 60, fill, sw: 12 })}</g>`; }); s += '</g>'; }
      else if (o.year) s += `<g opacity="${k}" transform="translate(0 ${(1 - k) * -30})">${panel(o.text ? 250 : 190)}${TX(540, 372, o.year, { size: o.ysize || 128, fill, sw: 18 })}${o.text ? P(540, 432, o.text, { size: o.size || 34, fill: C.ivory, stroke: ink, sw: 8, max: 38, lh: 1.1 }) : ''}</g>`;
      else s += `<g opacity="${k}" transform="translate(0 ${(1 - k) * -30})">${panel(o.l2 ? 212 : 150)}${TX(540, o.l2 ? 322 : 330, o.l1 || '', { size: o.s1 || 54, fill, sw: 12 })}${o.l2 ? P(540, 394, o.l2, { size: o.s2 || 36, fill: C.ivory, stroke: ink, sw: 8, max: 38, lh: 1.1 }) : ''}</g>`;
    }
  }
  return `<!--UI-->${''}<!--/UI-->` + s;
}

export { BGS, gr, rgd, blur, glow, mist, rays, bokeh, dust, tileRoof, pagoda, keyed, TX, pop, tree, bamboo, lantern, karst };
