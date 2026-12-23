// Cảnh "minh họa kể chuyện" cho loạt nhân vật: nhân vật nhỏ-vừa, nhiều người, hành động đúng lời dẫn, KHÔNG nhép miệng.
// p = { bg, ph, cam:{z:[a,b], fx:[a,b], fy:[a,b]}, actors:[{cast,x,y,h,flip,expr,pose,lower,bow,walk,mv:[x0,x1],look,hold,rot,at,enter}], props:[{k,x,y,s,at,flip}], fg, chip:{year,text,red} }
import { C, T, P, clamp, lerp, eio, eob } from './lib.js';
import { chibi2, CH2, shade } from '../characters/chibi2.js';
import { H } from './war.js';
import { BGS, RIM, keyed, TX, pop, gr, rgd, bamboo } from './fig2.js';

const INK = '#170F0F', ink = H.ink;
const ol = (w = 6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;


const POSE_HOLD = { tau: 'hot' };
const LIGHT = { temple: 740, hall: 540, hoalu: 300, daila: 540, fleet: 540, city: 540, plain: 540 };
const TINT = { temple: [1.0, 0.9, 0.95], hall: [1.06, 0.9, 0.82], hoalu: [1.02, 1.0, 0.92], daila: [1.04, 0.94, 0.88], fleet: [1.0, 0.92, 0.9], city: [1.03, 0.98, 0.9], plain: [1.0, 0.92, 0.92] };
// chất liệu mặt đất: cỏ, hoa, vệt nắng loang (tránh lối đi ở giữa chùa)
function groundTex(kind, t) {
  if (kind === 'hall') {
    let h = '';
    for (let i = -9; i < 9; i++) { const x0 = 540 + i * 38, x1 = 540 + i * 150, x2 = 540 + (i + 1) * 38, x3 = 540 + (i + 1) * 150; h += `<path d="M${x0} 1330 L${x2} 1330 L${x3} 1920 L${x1} 1920Z" fill="${i % 2 ? 'rgba(255,190,120,.07)' : 'rgba(0,0,0,.12)'}"/>`; }
    for (let r = 0; r < 14; r++) { const y = 1335 + r * r * 2.9 + r * 10, k = (y - 1330) / 590; h += `<path d="M0 ${y} H1080" stroke="rgba(255,210,150,${0.05 + k * 0.06})" stroke-width="${1 + k * 2}"/>`; }
    // thảm thêu: hàng hoa văn vàng theo phối cảnh + viền
    for (let r = 0; r < 9; r++) { const y = 1350 + r * r * 6.4 + r * 18, k = (y - 1330) / 590, cx = 540, hw = lerp(120, 320, k), sz = 8 + k * 22; for (const m of [-0.55, 0, 0.55]) h += `<path d="M${cx + m * hw} ${y - sz} l${sz} ${sz} l${-sz} ${sz} l${-sz} ${-sz}Z" fill="none" stroke="#e8b04a" stroke-width="${1.5 + k * 3}" opacity=".6"/><circle cx="${cx + m * hw}" cy="${y}" r="${sz * 0.25}" fill="#e8b04a" opacity=".55"/>`; }
    for (const [a, b] of [[0, 31], [109, 211], [289, 791], [869, 971], [1049, 1080]]) { h += `<rect x="${a}" y="1110" width="${b - a}" height="222" fill="#3a1410" opacity=".9"/><rect x="${a}" y="1110" width="${b - a}" height="10" fill="#e8b04a" opacity=".8"/>`; for (let x = a + 8; x + 46 < b; x += 62) h += `<rect x="${x}" y="1140" width="46" height="170" rx="6" fill="#4e1c14" stroke="#e8b04a" stroke-width="2.5" opacity=".9"/><path d="M${x + 23} 1175 l12 24 l-12 24 l-12 -24Z" fill="none" stroke="#e8b04a" stroke-width="2.5" opacity=".7"/>`; }
    for (const x of [70, 250, 830, 1010]) h += `<ellipse cx="${x}" cy="1345" rx="70" ry="16" fill="rgba(255,200,140,.18)"/>`;
    return h;
  }
  if (kind !== 'temple' && kind !== 'plain') return '';
  let o = '';
  const path = y => { const k = clamp((y - 1250) / 670); return [lerp(470, 360, k) - 14, lerp(650, 790, k) + 14]; };
  for (let i = 0; i < 520; i++) {
    const y = 1262 + ((i * 97) % 650), x = (i * 211 + (i * i) % 53) % 1080, [xl, xr] = path(y); if (kind === 'temple' && x > xl && x < xr) continue;
    const k = (y - 1250) / 670, h = 10 + k * 34, sw = Math.sin(t * 1.2 + i) * 3 * (0.4 + k), col = ['#9bc15a', '#6f9a3e', '#4d7a2c', '#b5d46a'][i % 4];
    o += `<path d="M${x} ${y} q${sw} ${-h * 0.5} ${sw * 2 + (i % 3 - 1) * 4} ${-h} M${x + 5} ${y} q${sw} ${-h * 0.4} ${sw * 1.6} ${-h * 0.8}" stroke="${col}" stroke-width="${2 + k * 2.4}" fill="none" stroke-linecap="round" opacity=".5"/>`;
  }
  for (let i = 0; i < 26; i++) { const y = 1290 + ((i * 131) % 600), x = (i * 389) % 1080, [xl, xr] = path(y); if (kind === 'temple' && x > xl && x < xr) continue; o += `<circle cx="${x}" cy="${y}" r="${3 + (y - 1250) / 170}" fill="${['#ffe9a0', '#fff', '#f6a8c0'][i % 3]}" stroke="#2a3a1a" stroke-width="1.5" opacity=".9"/>`; }
  for (let i = 0; i < 6; i++) o += `<ellipse cx="${120 + i * 190 + Math.sin(t * 0.4 + i) * 10}" cy="${1360 + (i % 3) * 190}" rx="${140 + (i % 2) * 40}" ry="34" fill="#0c1a08" opacity=".22"/>`;
  return o;
}
// tiền cảnh mờ làm khung (vẽ trên người, dưới hậu kỳ)
function fgLayer(kind, t) {
  const sw = Math.sin(t * 0.8) * 6;
  const leaf = (x, y, r, a, col) => `<path d="M${x} ${y} q${r * 0.5} ${-r * 0.35} ${r} 0 q${-r * 0.5} ${r * 0.35} ${-r} 0Z" fill="${col}" transform="rotate(${a} ${x} ${y})"/>`;
  if (kind === 'temple' || kind === 'plain') {
    let o = `<g filter="url(#stfb)" opacity=".95">`;
    for (let i = 0; i < 16; i++) o += leaf(-30 + (i % 8) * 36, -10 + Math.floor(i / 8) * 70 + (i * 13) % 30, 150 + (i % 4) * 30, 35 + i * 9 + sw, i % 3 ? '#1c3a14' : '#33601f');
    for (let i = 0; i < 14; i++) o += leaf(1110 - (i % 7) * 40, 20 + Math.floor(i / 7) * 80 + (i * 17) % 30, 150 + (i % 3) * 36, 145 - i * 8 - sw, i % 3 ? '#1c3a14' : '#3c6a24');
    o += bamboo(-10, 2100, 2.1, t, '#142a0e') + bamboo(1090, 2130, 1.9, t, '#142a0e');
    for (let i = 0; i < 9; i++) o += `<path d="M${i * 140 - 30} 1990 q${20 + Math.sin(t + i) * 8} -170 60 -${250 + (i % 3) * 50} q34 140 76 250Z" fill="${i % 2 ? '#122a0c' : '#244a18'}"/>`;
    return o + '</g>';
  }
  if (kind === 'hall') {
    const fold = (x, dir) => `<path d="M${x} -20 H${x + dir * 220} Q${x + dir * 140} 320 ${x + dir * 170} 760 Q${x + dir * 90} 980 ${x} 1040Z" fill="#4a0e14"/><path d="M${x + dir * 40} 0 Q${x + dir * 20} 500 ${x + dir * 50} 1000 M${x + dir * 110} 0 Q${x + dir * 90} 450 ${x + dir * 120} 900" stroke="#7a1a22" stroke-width="12" fill="none" opacity=".7"/>`;
    return `<g filter="url(#stfb)" opacity=".95">${fold(-30, 1)}${fold(1110, -1)}<path d="M0 -10 H1080" stroke="#e8b04a" stroke-width="26" opacity=".7"/><g transform="translate(200 -10)"><path d="M0 0 V190" stroke="#2a1214" stroke-width="9"/><ellipse cy="270" rx="92" ry="112" fill="#e0452a"/><ellipse cy="270" rx="60" ry="84" fill="#ffb060" opacity=".6"/></g><g transform="translate(880 -10)"><path d="M0 0 V150" stroke="#2a1214" stroke-width="9"/><ellipse cy="230" rx="84" ry="104" fill="#e0452a"/></g></g>`;
  }
  return '';
}
// ---- vật cầm trên tay (toạ độ nhân vật 600x900) ----
const HOLD = {
  baby: `<g transform="translate(300 652)"><ellipse rx="96" ry="58" fill="#f1e6cf" ${ol(7)}/><path d="M-60 -10 Q-10 20 70 -20 M-70 20 Q0 48 80 12" fill="none" stroke="#c9b894" stroke-width="5" stroke-linecap="round"/><circle cx="-52" cy="-30" r="40" fill="#f6d0a8" ${ol(7)}/><path d="M-70 -34 q10 8 20 0 M-52 -34 q10 8 20 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><ellipse cx="-40" cy="-16" rx="9" ry="6" fill="#e9806a" opacity=".6"/><path d="M-80 -52 Q-52 -78 -22 -52" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>`,
  spear: `<g><path d="M462 -60 V790" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M462 -60 V790" stroke="#8a5a30" stroke-width="10" stroke-linecap="round"/><path d="M462 -150 L482 -60 L442 -60Z" fill="#dfe6ee" ${ol(5)}/><path d="M462 -58 q30 20 14 60 q-6 -28 -14 -34 q-18 20 -12 40 q-20 -40 12 -66Z" fill="#c8312b" ${ol(4)}/><circle cx="462" cy="545" r="27" fill="#d9a273" ${ol(7)}/></g>`,
  hot: `<g><rect x="280" y="470" width="40" height="190" rx="6" fill="#e9dcc0" ${ol(6)}/><rect x="286" y="478" width="28" height="174" fill="#d4c39a" opacity=".7"/></g>`,
  banner: `<g><path d="M470 -120 V780" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M470 -120 V780" stroke="#8a5a30" stroke-width="9" stroke-linecap="round"/><path d="M470 -112 H700 L660 -20 L700 70 H470Z" fill="#c8312b" ${ol(6)}/><circle cx="470" cy="545" r="27" fill="#d9a273" ${ol(7)}/></g>`,
  scroll: `<g transform="translate(300 600) rotate(-8)"><rect x="-90" y="-26" width="180" height="52" rx="8" fill="#f1e2bc" ${ol(6)}/><rect x="-100" y="-34" width="18" height="68" rx="9" fill="#8a5a30" ${ol(5)}/><rect x="82" y="-34" width="18" height="68" rx="9" fill="#8a5a30" ${ol(5)}/><path d="M-60 -8 H60 M-60 8 H40" stroke="#6a4a2a" stroke-width="4" opacity=".6"/></g>`,
};

// ---- đạo cụ cảnh (toạ độ thế giới; x,y = chân/giữa đáy) ----
const PROP = {
  mat: (s) => `<ellipse rx="${260 * s}" ry="${44 * s}" fill="#c9a86a" ${ol(5)}/><ellipse rx="${220 * s}" ry="${30 * s}" fill="none" stroke="#9a7a42" stroke-width="3"/>`,
  desk: (s, t) => `<g transform="scale(${s})"><ellipse cy="10" rx="250" ry="28" fill="rgba(0,0,0,.3)"/><path d="M-190 -20 V-90 M190 -20 V-90" stroke="${INK}" stroke-width="30"/><path d="M-190 -20 V-90 M190 -20 V-90" stroke="#6a3a22" stroke-width="18"/><path d="M-230 -96 H230 L214 -128 H-214Z" fill="#8a5a30" ${ol(6)}/><rect x="-230" y="-100" width="460" height="22" rx="6" fill="#6a4020" ${ol(6)}/><g transform="translate(0 -140)"><rect x="-110" y="-12" width="220" height="38" rx="8" fill="#f1e2bc" ${ol(5)}/><rect x="-122" y="-18" width="16" height="50" rx="8" fill="#8a5a30" ${ol(4)}/><rect x="106" y="-18" width="16" height="50" rx="8" fill="#8a5a30" ${ol(4)}/><path d="M-80 0 H80 M-80 12 H40" stroke="#6a4a2a" stroke-width="3.5" opacity=".6"/></g></g>`,
  couch: (s) => `<g transform="scale(${s})"><ellipse cy="14" rx="330" ry="34" fill="rgba(0,0,0,.35)"/><rect x="-310" y="-110" width="620" height="110" rx="20" fill="#5a1a22" ${ol(7)}/><rect x="-310" y="-60" width="620" height="34" fill="#e8b04a" ${ol(5)}/><path d="M-310 -110 Q-310 -170 -250 -170 H-120 V-110Z" fill="#7a2a30" ${ol(7)}/><rect x="-330" y="-30" width="30" height="40" fill="#8a5a30" ${ol(5)}/><rect x="300" y="-30" width="30" height="40" fill="#8a5a30" ${ol(5)}/></g>`,
  table: (s) => `<g transform="scale(${s})"><ellipse cy="12" rx="260" ry="26" fill="rgba(0,0,0,.3)"/><rect x="-230" y="-170" width="460" height="38" rx="8" fill="#7a2a22" ${ol(6)}/><path d="M-200 -132 V0 M200 -132 V0" stroke="${INK}" stroke-width="26"/><path d="M-200 -132 V0 M200 -132 V0" stroke="#5a1a16" stroke-width="14"/></g>`,
  bowl: (s) => `<g transform="scale(${s})"><ellipse cy="4" rx="40" ry="10" fill="rgba(0,0,0,.3)"/><path d="M-34 -30 Q0 20 34 -30Z" fill="#e8d8b0" ${ol(4)}/></g>`,
  tablet: (s) => `<g transform="scale(${s})"><ellipse cy="8" rx="70" ry="12" fill="rgba(0,0,0,.3)"/><rect x="-44" y="-150" width="88" height="150" rx="10" fill="#6a1a18" ${ol(6)}/><rect x="-34" y="-136" width="68" height="110" rx="6" fill="#e8b04a" opacity=".85"/><path d="M-60 0 H60" stroke="${INK}" stroke-width="12"/></g>`,
  quilt: (s) => `<g transform="scale(${s})"><path d="M-170 -70 Q-120 -110 0 -100 Q120 -96 170 -64 L170 30 Q0 54 -170 30Z" fill="#6a2a5a" ${ol(7)}/><path d="M-170 -6 Q0 22 170 -6" fill="none" stroke="#e8b04a" stroke-width="12"/><path d="M-120 -80 Q-60 -60 -20 -90 M20 -92 Q70 -60 130 -80" fill="none" stroke="#a85a8a" stroke-width="6" opacity=".7"/></g>`,
  pillow: (s) => `<g transform="scale(${s})"><ellipse rx="90" ry="34" fill="#f1e6cf" ${ol(6)}/><path d="M-60 -4 H60" stroke="#c9b894" stroke-width="5"/></g>`,
};

export function story(c, p) {
  const t = c.t, u = clamp(c.lt / Math.max(0.1, c.d)), kind = p.bg || 'plain', f = keyed(c, p.ph, kind === 'city' ? 4 : 0);
  const cam = p.cam || {}, z = lerp((cam.z || [1.04, 1.14])[0], (cam.z || [1.04, 1.14])[1], eio(u));
  const fxr = cam.fx || [540, 540], fyr = cam.fy || [1000, 1000];
  let fx = lerp(fxr[0], fxr[1], eio(u)), fy = lerp(fyr[0], fyr[1], eio(u));
  fx = clamp(fx, 540 / z, 1080 - 540 / z); fy = clamp(fy, 960 / z, 1920 - 960 / z);
  const TT = TINT[kind] || [1, 1, 1], LX = LIGHT[kind] ?? 540;
  let s = `<defs><clipPath id="stc"><rect width="1080" height="1920"/></clipPath><filter id="stn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 0"/></filter><filter id="sttint" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${TT[0]} 0 0 0 0  0 ${TT[1]} 0 0 0  0 0 ${TT[2]} 0 0  0 0 0 1 0"/></filter><radialGradient id="stsh"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><filter id="stfb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter></defs>`;
  s += `<g clip-path="url(#stc)"><g transform="translate(540 960) scale(${z}) translate(${-fx} ${-fy})">`;
  s += (BGS[kind] || BGS.plain)(c, f, t) + groundTex(kind, t);
  // ---- gom vật + người, sắp theo độ sâu (y) ----
  const items = [], rim = RIM[kind] || '#ffd9a0';
  (p.props || []).forEach(o => {
    const a = o.at == null ? 1 : c.at(o.at); if (a < 0) return; const k = clamp(pop(a, 0.5));
    items.push({ y: o.z ?? o.y, svg: `<g opacity="${k}" transform="translate(${o.x} ${o.y}) scale(${o.flip ? -1 : 1} 1)">${PROP[o.k](o.s || 1, t)}</g>` });
  });
  (p.actors || []).forEach((o, i) => {
    const a = o.at == null ? 1 : c.at(o.at); if (a < 0) return; const k = clamp(pop(a, 0.6));
    const h = o.h || 600, w = h * 600 / 990, mv = o.mv ? lerp(o.mv[0], o.mv[1], eio(u)) : o.x;
    const moving = o.mv && u > 0.02 && u < 0.98, flip = o.flip ? -1 : 1;
    const ent = o.enter === 'l' ? -140 : o.enter === 'r' ? 140 : 0, ex = ent * (1 - k), ey = o.enter === 'u' ? -120 * (1 - k) : (1 - k) * 40;
    const rot = o.rot || 0;
    const sd = mv < LX ? 1 : -1, tilt = o.tilt ?? ((i % 2 ? 1 : -1) * 2.5 + (o.look || 0) * 4), lean = o.lean ?? ((i % 2 ? 1 : -1) * 1.2);
    const body = chibi2(CH2[o.cast], { t: t + i * 0.9, expr: o.expr || 'neutral', pose: o.pose || 'idle', facing: o.look ?? 0, rim, rimDir: sd * flip, tilt, walk: moving ? 1 : 0, lower: o.lower || 0, bow: (o.bow || 0) * (o.bowAt == null ? 1 : eio(clamp(c.at(o.bowAt) / 0.8))), hold: o.hold ? HOLD[o.hold] : (POSE_HOLD[o.pose] ? HOLD[POSE_HOLD[o.pose]] : ''), uid: 's' + i });
    const shw = w * 0.5;
    if (!rot) items.push({ y: (o.z ?? o.y) - 0.5, svg: `<ellipse cx="${mv + ex - sd * w * 0.1}" cy="${o.y + 8}" rx="${shw}" ry="${shw * 0.17}" fill="url(#stsh)" opacity="${k}"/>` });
    items.push({ y: o.z ?? o.y, svg: `<g opacity="${k}" filter="url(#sttint)" transform="translate(${mv + ex} ${o.y + ey}) rotate(${rot || lean}) scale(${flip} 1)"><svg x="${-w / 2}" y="${-h * 0.98}" width="${w}" height="${h}" viewBox="0 -90 600 990" style="overflow:visible">${body}</svg></g>` });
  });
  items.sort((a, b) => a.y - b.y); s += items.map(i => i.svg).join('');
  s += `</g>`;
  if (p.fg !== false) s += `<g transform="translate(540 960) scale(${z * 1.16}) translate(${-fx} ${-fy})">${fgLayer(kind, t)}</g>`;
  // ---- hậu kỳ ----
  s += `<defs>${gr('stb', [[0, '#000', 0], [1, '#000', 0.6]])}${rgd('stv', [[0.5, '#000', 0], [1, '#000', 0.5]], 0.5, 0.5, 0.78)}${rgd('stw', [[0, '#ffcf8a', 0.2], [1, '#ffcf8a', 0]], 0.5, 0.36, 0.7)}</defs><rect width="1080" height="1920" fill="url(#stw)" style="mix-blend-mode:screen"/><rect width="1080" height="1920" fill="url(#stv)"/><rect y="1400" width="1080" height="520" fill="url(#stb)"/><rect width="1080" height="1920" filter="url(#stn)" opacity=".16" style="mix-blend-mode:overlay"/></g>`;
  // ---- nhãn nhỏ góc trên ----
  const ch = p.chip;
  if (ch) {
    const a = c.at(ch.at ?? 0);
    if (a >= 0) {
      const k = clamp(pop(a, 0.5)), red = !!ch.red, edge = red ? '#e0564a' : '#e8b04a', fill = red ? '#ff9a90' : '#ffd36a';
      const wd = Math.max(300, (ch.text || '').length * 19 + 80), has = !!ch.year, hh = has && ch.text ? 150 : has ? 96 : 76;
      s += `<g opacity="${k}" transform="translate(${(1 - k) * -40} 0)"><rect x="48" y="200" width="${wd + (has ? (ch.year.length * 34) : 0)}" height="${hh}" rx="22" fill="rgba(16,8,14,.74)" stroke="${edge}" stroke-width="4"/>` +
        (has ? TX(80, 270, ch.year, { size: 62, fill, sw: 12, anchor: 'start' }) : '') + (ch.text ? TX(80, has ? 322 : 252, ch.text, { size: 30, fill: C.ivory, sw: 8, anchor: 'start', weight: 700 }) : '') + '</g>';
    }
  }
  return `<!--UI-->${''}<!--/UI-->` + s;
}
