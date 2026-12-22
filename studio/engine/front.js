// "Tiền tuyến": lớp chiến trường phía dưới màn hình (thay hai người dẫn đứng yên).
// Hai đạo quân dàn trận, tiến lại gần theo nhịp kịch bản (mood), giáp lá cà, tên bay, bụi, tia lửa, cờ, khói.
// Mọi thứ là SVG thuần, không trạng thái: drawFront(t, st) chỉ phụ thuộc thời gian t và st = {I, push, u, lt}.
import { H, flag, rnd, flame, smoke } from './war.js';
import { clamp, lerp, eio } from './lib.js';

const ink = '#101010';
// bảng phe: thân áo, viền, kiểu mũ, màu mũ, chữ cờ
export const PAL = {
  viet: { body: '#c8312b', trim: '#f2c14e', helm: 'round', hc: '#f2c14e', flagCol: '#c8312b', flagText: '' },
  mongol: { body: '#2f4f8f', trim: '#e8e1cf', helm: 'cone', hc: '#2f4f8f', flagCol: '#2f4f8f', flagText: '元' },
  han: { body: '#2f6b4f', trim: '#d8b45e', helm: 'plume', hc: '#a9b4c0', flagCol: '#2f6b4f', flagText: '漢' },
  tong: { body: '#c9951d', trim: '#f6efe0', helm: 'plume', hc: '#7d8794', flagCol: '#b8860b', flagText: '宋' },
  minh: { body: '#3c3f4a', trim: '#d8b45e', helm: 'plume', hc: '#222a36', flagCol: '#3c3f4a', flagText: '明' },
  thanh: { body: '#2d6a6a', trim: '#e0c36a', helm: 'cone', hc: '#2d6a6a', flagCol: '#d9a621', flagText: '清' },
  ngo: { body: '#6a3f8f', trim: '#d8b45e', helm: 'plume', hc: '#7d8794', flagCol: '#6a3f8f', flagText: '吳' },
  luong: { body: '#2d6a6a', trim: '#d8b45e', helm: 'plume', hc: '#7d8794', flagCol: '#2d6a6a', flagText: '梁' },
  xiem: { body: '#6a3f8a', trim: '#e0c36a', helm: 'cone', hc: '#e0c36a', flagCol: '#6a3f8a', flagText: '' },
  phap: { body: '#2b4a8f', trim: '#f1ecdf', helm: 'kepi', hc: '#2b4a8f', flagCol: '#2b4a8f', flagText: '' },
  my: { body: '#a7824a', trim: '#e8dcc0', helm: 'steel', hc: '#6b7480', flagCol: '#2b4a8f', flagText: '' },
  bodoi: { body: '#4d6b2f', trim: '#f2c14e', helm: 'pith', hc: '#4d6b2f', flagCol: '#c8312b', flagText: '★' },
};
// số tập -> phe địch (tập 1–16 là các trận cổ trung đại, 14–15 cận đại)
export const ENEMY_BY_NUM = { 1: 'mongol', 2: 'han', 3: 'tong', 4: 'minh', 5: 'mongol', 6: 'han', 7: 'tong', 8: 'tong', 9: 'mongol', 10: 'minh', 11: 'minh', 12: 'xiem', 13: 'thanh', 14: 'phap', 15: 'phap', 16: 'mongol', 17: 'phap', 18: 'phap', 19: 'my', 20: 'my', 21: 'phap', 22: 'ngo', 23: 'luong', 24: 'my', 25: 'my' };
export const ALLY_BY_NUM = { 14: 'viet', 15: 'bodoi', 17: 'viet', 18: 'bodoi', 19: 'bodoi', 20: 'bodoi', 21: 'bodoi', 24: 'bodoi', 25: 'bodoi' };

function helm(kind, c, trim) {
  if (kind === 'cone') return `<path d="M-15 -64 L0 -96 L15 -64Z" fill="${c}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-18 -63 H18" stroke="${trim}" stroke-width="7" stroke-linecap="round"/>`;
  if (kind === 'plume') return `<path d="M-15 -62 Q0 -86 15 -62Z" fill="${c}" stroke="${ink}" stroke-width="3.5"/><path d="M0 -84 v-14" stroke="${H.red}" stroke-width="6" stroke-linecap="round"/>`;
  if (kind === 'kepi') return `<path d="M-14 -64 H14 V-80 H-14Z" fill="${c}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-14 -64 H20" stroke="${trim}" stroke-width="5" stroke-linecap="round"/>`;
  if (kind === 'steel') return `<path d="M-16 -60 Q0 -90 16 -60Z" fill="${c}" stroke="${ink}" stroke-width="3.5"/>`;
  if (kind === 'pith') return `<path d="M-16 -62 Q0 -88 16 -62Z" fill="${c}" stroke="${ink}" stroke-width="3.5"/><path d="M0 -76 l3 6 l-6 0Z" fill="${H.gold}"/>`;
  return `<path d="M-15 -62 Q0 -86 15 -62Z" fill="${c}" stroke="${ink}" stroke-width="3.5"/><path d="M0 -84 v-12" stroke="${H.red}" stroke-width="5" stroke-linecap="round"/>`;
}

// một chiến binh, chân tại (x,y). dir: +1 nhìn sang phải, -1 sang trái. swing 0..1 (vung vũ khí), stride (bước chân), fall 0..1 (ngã)
function trooper({ x, y, s = 1, pal, dir = 1, t = 0, seed = 0, swing = 0, stride = 0, fall = 0, weapon = 'spear', op = 1 }) {
  const ph = Math.sin(t * 9 + seed * 1.7) * stride;
  const bob = Math.abs(Math.sin(t * 9 + seed * 1.7)) * 4 * stride;
  const sp = weapon === 'spear'
    ? `<g transform="rotate(${-26 + swing * 62} 18 -34)"><path d="M18 8 L18 -118" stroke="${H.wood2}" stroke-width="5" stroke-linecap="round"/><path d="M18 -118 l-6 -2 l6 -22 l6 22Z" fill="${H.steel}" stroke="${ink}" stroke-width="2.5"/></g>`
    : `<g transform="rotate(${-36 + swing * 96} 14 -38)"><path d="M14 -38 L16 -100" stroke="${H.steel}" stroke-width="7" stroke-linecap="round"/><path d="M14 -38 L16 -100" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M8 -38 h14" stroke="${ink}" stroke-width="6" stroke-linecap="round"/></g>`;
  const shield = weapon === 'spear' ? `<ellipse cx="-20" cy="-32" rx="9" ry="16" fill="${pal.trim}" stroke="${ink}" stroke-width="3.5"/><circle cx="-20" cy="-32" r="3" fill="${pal.body}"/>` : '';
  const g = `<g transform="translate(0 ${-bob})"><path d="M-8 -22 L${-11 + ph * 7} 2 M8 -22 L${11 - ph * 7} 2" stroke="${ink}" stroke-width="6.5" stroke-linecap="round"/><path d="M-17 -22 Q-19 -54 0 -56 Q19 -54 17 -22Z" fill="${pal.body}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M-17 -30 H17" stroke="${pal.trim}" stroke-width="4" opacity=".8"/>${shield}${sp}<circle cx="0" cy="-63" r="14" fill="#fff" stroke="${ink}" stroke-width="4"/><circle cx="${4}" cy="-63" r="2" fill="${ink}"/>${helm(pal.helm, pal.hc, pal.trim)}</g>`;
  const fallT = fall > 0 ? `rotate(${dir * -fall * 84} 0 0) translate(0 ${fall * 6})` : '';
  return `<g transform="translate(${x} ${y}) scale(${dir * s} ${s})" opacity="${op * (1 - Math.max(0, fall - 0.7) * 2.5)}"><ellipse cx="0" cy="3" rx="22" ry="6" fill="#000" opacity=".35"/><g transform="${fallT}">${g}</g></g>`;
}

function spark(x, y, k, col = '#ffe9a8') {
  let s = '';
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283 + k * 2, r = 8 + k * 30; s += `<path d="M${x + Math.cos(a) * r * 0.4} ${y + Math.sin(a) * r * 0.4} L${x + Math.cos(a) * r} ${y + Math.sin(a) * r}" stroke="${col}" stroke-width="${4 - k * 3}" stroke-linecap="round" opacity="${1 - k}"/>`; }
  return s + `<circle cx="${x}" cy="${y}" r="${10 * (1 - k)}" fill="#fff" opacity="${(1 - k) * 0.9}"/>`;
}

// tên bay theo đường parabol từ phe này sang phe kia
function arrow(x0, x1, y0, ph) {
  const u = ph % 1, H0 = 190, x = lerp(x0, x1, u), y = y0 - Math.sin(u * Math.PI) * H0;
  const deg = Math.atan2(-Math.cos(u * Math.PI) * Math.PI * H0, x1 - x0) * 57.2958;
  return `<g transform="translate(${x} ${y}) rotate(${deg})"><path d="M-22 0 H22" stroke="${ink}" stroke-width="5" stroke-linecap="round"/><path d="M-22 0 H18" stroke="#e8dcc0" stroke-width="2.5"/><path d="M22 0 l-9 -6 v12Z" fill="${H.steel}" stroke="${ink}" stroke-width="1.5"/></g>`;
}

// st: { I: cường độ 0..1, push: -1..1 (điểm giáp mặt lệch về phe nào), u: tiến độ đoạn, lt: giờ trong đoạn, t }
export function drawFront(t, st, cfg) {
  const { I, push, kind } = st;
  const A = PAL[cfg.ally || 'viet'], E = PAL[cfg.enemy || 'mongol'];
  const GY = 1480;     // mép trên mặt đất
  let s = `<defs><linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a20"/><stop offset=".5" stop-color="#1a0f16"/><stop offset="1" stop-color="#0b070b"/></linearGradient>
  <radialGradient id="glowR" cx=".5" cy="1" r=".8"><stop offset="0" stop-color="#ff8a2b" stop-opacity="${0.15 + 0.45 * I}"/><stop offset="1" stop-color="#ff8a2b" stop-opacity="0"/></radialGradient></defs>`;
  // đường chân trời + núi xa + lửa đỏ rực phía chân trời khi giao tranh
  s += `<rect x="0" y="${GY - 120}" width="1080" height="540" fill="url(#glowR)"/>`;
  s += `<path d="M0 ${GY + 10} Q180 ${GY - 70} 360 ${GY - 6} T720 ${GY - 22} T1080 ${GY - 60} V1920 H0Z" fill="#241520" opacity=".9"/>`;
  s += `<path d="M0 ${GY + 60} Q300 ${GY + 10} 640 ${GY + 52} T1080 ${GY + 30} V1920 H0Z" fill="url(#gnd)"/>`;
  s += `<path d="M0 ${GY + 60} Q300 ${GY + 10} 640 ${GY + 52} T1080 ${GY + 30}" fill="none" stroke="${H.gold2}" stroke-width="3" opacity=".5"/>`;
  // đạo quân đông phía xa trên đường chân trời (bóng đen, cờ nhỏ)
  for (let side = 0; side < 2; side++) {
    let d = '';
    for (let i = 0; i < 26; i++) {
      const x = side === 0 ? 24 + i * 19 + I * 190 : 1056 - i * 19 - I * 190, y = GY + 16 + (i % 3) * 9 + Math.sin(t * 2 + i) * (I > 0.5 ? 2 : 0.6), h = 74 + (i % 4) * 11;
      d += `<path d="M${x} ${y} V${y - h}" stroke="#0e0810" stroke-width="3"/><circle cx="${x}" cy="${y - 28}" r="6.5" fill="#0e0810"/><path d="M${x - 8} ${y} Q${x} ${y - 30} ${x + 8} ${y}Z" fill="#0e0810"/>`;
      if (i % 5 === 2) d += `<path d="M${x} ${y - h} l${side ? -24 : 24} ${5 + Math.sin(t * 5 + i) * 3} l${side ? 24 : -24} 10Z" fill="${side ? E.flagCol : A.flagCol}" opacity=".9"/>`;
    }
    s += `<g opacity=".9">${d}</g>`;
  }
  // cờ lớn hai bên (phía sau)
  s += flag(26, GY - 70, t, { w: 170, h: 104, col: A.flagCol, text: A.flagText, pole: 330, ts: 52 });
  s += flag(880, GY - 70, t + 1.3, { w: 170, h: 104, col: E.flagCol, text: E.flagText, pole: 330, ts: 52 });
  // vị trí hai đạo quân
  const mid = 540 + push * 80;
  const gapHalf = lerp(175, 44, I);
  const fa = mid - gapHalf, fe = mid + gapHalf;      // hàng đầu mỗi phe
  const clash = clamp((I - 0.55) / 0.45);             // 0 = đứng/đi, 1 = đang đánh nhau
  const cols = 4, rows = 3, units = [];
  for (let side = 0; side < 2; side++) {
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      const id = side * 100 + c * 10 + r, dir = side === 0 ? 1 : -1;
      const front = side === 0 ? fa : fe;
      const row = r === 0 ? 1 : 0;                     // r=0 hàng trước (to hơn)
      const sc = [1.78, 1.5, 1.26][r], by = [1862, 1772, 1696][r] + (c % 2) * 12;
      let x = front - dir * (c * 66 + r * 26);
      const lunge = Math.sin(t * 6.5 + id * 1.37) * 16 * clash;
      x += dir * lunge * (c === 0 ? 1 : 0.4) * 1;
      let fall = 0, op = 1;
      // 'lose' (kẻ địch tan vỡ): phe địch ngã dần; push>0 và I cao
      const losing = side === 1 && kind === 'lose', crash = side === 1 && kind === 'crash';
      if (losing) fall = clamp((st.u * 1.6 - c * 0.18 - r * 0.1 + rnd(id, 3) * 0.2) * 1.2);
      if (crash && c > 1) fall = clamp((st.u * 1.1 - 0.35 - rnd(id, 5) * 0.2) * 1.0);
      const stride = clash > 0.2 ? 0.5 : (I > 0.3 ? 1 : 0.15) * (kind === 'plot' ? 0.3 : 1);
      const swing = clash > 0.2 ? (Math.sin(t * 6.5 + id * 1.37) + 1) / 2 * clash : 0.2 + 0.2 * Math.sin(t * 2 + id);
      units.push({ y: by, svg: trooper({ x, y: by, s: sc, pal: side === 0 ? A : E, dir, t, seed: id, swing, stride, fall, weapon: (c + r) % 3 === 0 ? 'sword' : 'spear', op }) });
    }
  }
  units.sort((a, b) => a.y - b.y); s += units.map(u => u.svg).join('');
  // tên bay (từ đạo quân phía sau) khi cường độ cao
  if (I > 0.35) {
    let ar = '';
    for (let i = 0; i < 7; i++) {
      const ph0 = t * 0.9 + i * 0.37, dirx = i % 2 ? 1 : -1, x0 = dirx > 0 ? 200 : 880, x1 = dirx > 0 ? 880 : 200;
      ar += arrow(x0, x1, 1700, ph0);
    }
    s += `<g opacity="${clamp((I - 0.35) / 0.3) * 0.85}">${ar}</g>`;
  }
  // tâm giao tranh: bụi + tia lửa + chớp
  if (clash > 0.05) {
    let fx = '';
    for (let i = 0; i < 5; i++) {
      const k = ((t * 2.2 + i * 0.37) % 1), x = mid + (rnd(i, Math.floor(t * 2.2 + i * 0.37)) - 0.5) * 220, y = 1700 + rnd(i + 9, Math.floor(t * 2.2 + i * 0.37)) * 170;
      fx += spark(x, y, k);
    }
    for (let i = 0; i < 6; i++) { const k = ((t * 0.6 + i / 6) % 1); fx += `<circle cx="${mid + (i - 2.5) * 70 + Math.sin(t * 2 + i) * 20}" cy="${1830 - k * 90}" r="${40 + k * 60}" fill="#6b5a4c" opacity="${0.34 * (1 - k) * clash}"/>`; }
    s += fx;
  }
  // khói/lửa phía sau khi cực điểm
  if (I > 0.7) { s += smoke(120, GY + 20, t, 4, 1.1) + smoke(960, GY + 20, t + 2, 4, 1.1); }
  return s;
}

// lớp hiệu ứng điện ảnh phủ toàn khung: viền tối, tàn lửa bay, chớp sáng khi vào đoạn cao trào
export function drawFx(t, st, sg, lt) {
  const { I, kind } = st;
  let s = `<defs><radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient></defs>`;
  for (let i = 0; i < 30; i++) {
    const sp = 40 + (i % 6) * 16, k = ((rnd(i, 1) * 2000 + t * sp) % 2100) / 2100;
    const x = (rnd(i, 2) * 1080 + Math.sin(t * 0.8 + i) * 36 + k * 120) % 1080, y = 1980 - k * 2100, r = 1.8 + rnd(i, 3) * 3.2;
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 3 ? '#ffae4d' : '#ffe08a'}" opacity="${(0.18 + 0.5 * I) * (1 - k * 0.6)}"/>`;
  }
  s += `<rect width="1080" height="1920" fill="url(#vg)"/>`;
  if ((kind === 'crash' || kind === 'lose') && lt < 0.18) s += `<rect width="1080" height="1920" fill="#fff0c8" opacity="${0.32 * (1 - lt / 0.18)}"/>`;
  if (I > 0.85) s += `<rect width="1080" height="1920" fill="#c8312b" opacity="${0.05 + 0.04 * Math.sin(t * 9)}"/>`;
  return s;
}
