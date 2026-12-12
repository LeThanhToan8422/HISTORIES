// Scene plan: VIỆT BẮC 1947. Beat ids in params are ABSOLUTE; S() converts them to segment-relative indices.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '21', epLabel: 'TRẬN 21', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'dukich', label: 'DU KÍCH VIỆT BẮC', col: '#f2c14e' }, R: { cast: 'linhdu', label: 'LÍNH DÙ PHÁP', col: '#8fb0e8' } },
};
import { H } from '/studio/engine/war.js';

const relKey = k => k === 'at' || /At$/.test(k);
function rel(o, from) {
  if (Array.isArray(o)) return o.map(x => rel(x, from));
  if (o && typeof o === 'object') { const r = {}; for (const k in o) r[k] = (relKey(k) && typeof o[k] === 'number') ? o[k] - from : rel(o[k], from); return r; }
  return o;
}
const S = (from, to, scene, params = {}, o = {}) => ({ from, to, scene, params: rel(params, from), ...o });
const G_ = H.gold, R_ = '#ff8f86';
const CAM = { z: [1.04, 1.12], shake: 4, pulse: { every: 0.4, amp: 0.035, from: 0 } };

export const PLAN = [
  // ===== PHẦN 1 · Mở đầu =====
  S(1, 1, 'date', { date: '1947', kicker: '7 THÁNG 10', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'vb_drop', { ph: [{ at: 2, v: 0, to: 2.2 }], labels: [{ at: 2, text: 'TRÊN BẦU TRỜI BẮC KẠN', y: 92, size: 42, max: 28, fill: G_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'NHẮM VÀO ĐẦU NÃO', size: 50, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'CỦA KHÁNG CHIẾN', size: 44, max: 22 }] }, { mood: 'doom' }),
  S(4, 4, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 4, text: 'CHIẾN DỊCH LÉA', size: 56, max: 18 }, { at: 4, dl: 1.8, text: 'THẤT BẠI MỤC TIÊU CHÍNH', size: 40, max: 26, fill: R_ }] }, { mood: 'plot' }),
  S(5, 5, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'VIỆT BẮC', bigSize: 116, stakes: false, year: '1947', sub: 'THU ĐÔNG 1947', subAt: 5, ships: false }, { mood: 'plot' }),

  // ===== PHẦN 2 · Bối cảnh =====
  S(6, 6, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 6, text: 'TỪ CUỐI NĂM 1946', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'TOÀN QUỐC KHÁNG CHIẾN', size: 42, max: 24, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'vb_map', { ph: [{ at: 7, v: 0, to: 0.9 }], labels: [{ at: 7, text: 'CĂN CỨ VIỆT BẮC · NÚI RỪNG PHÍA BẮC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'TƯỚNG PHÁP VALLUY', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'LÊN KẾ HOẠCH TIẾN CÔNG', size: 40, max: 26 }] }, { mood: 'doom' }),

  // ===== PHẦN 3 · Kế hoạch =====
  S(9, 9, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'GỌNG KÌM BA MŨI', size: 58, max: 18, fill: R_ }] }, { mood: 'scheme' }),
  S(10, 10, 'vb_map', { ph: [{ at: 10, v: 0.9, to: 2.3 }], labels: [{ at: 10, text: 'MŨI 1 · NHẢY DÙ XUỐNG BẮC KẠN', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'scheme' }),
  S(11, 11, 'vb_map', { ph: [{ at: 11, v: 2.3, to: 4.2 }], labels: [{ at: 11, text: 'MŨI 2 · ĐƯỜNG SỐ 4 → CAO BẰNG → ĐƯỜNG SỐ 3', y: 92, size: 30, max: 40, fill: G_ }] }, { mood: 'scheme' }),
  S(12, 12, 'vb_map', { ph: [{ at: 12, v: 4.2, to: 5.8 }], labels: [{ at: 12, text: 'MŨI 3 · ĐƯỜNG SÔNG NGƯỢC DÒNG', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'scheme' }),
  S(13, 13, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 13, text: 'VÕ NGUYÊN GIÁP', size: 54, max: 18 }, { at: 13, dl: 1.8, text: 'CHỈ HUY CHIẾN DỊCH', size: 42, max: 24, fill: G_ }] }, { mood: 'plot' }),

  // ===== PHẦN 4 · Diễn biến =====
  S(14, 14, 'vb_drop', { ph: [{ at: 14, v: 0.6, to: 2.6 }], labels: [{ at: 14, text: '7 THÁNG 10 · LÍNH DÙ ĐỔ XUỐNG BẮC KẠN', y: 92, size: 34, max: 34, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 15, text: 'KHÔNG BẮT ĐƯỢC', size: 50, max: 20 }, { at: 15, dl: 1.8, text: 'CƠ QUAN ĐẦU NÃO CỦA TA', size: 40, max: 26, fill: G_ }] }, { mood: 'lose' }),
  S(16, 16, 'vb_map', { ph: [{ at: 16, v: 5.8, to: 6.9 }], labels: [{ at: 16, text: 'CÁC MŨI TIẾN CÔNG BỊ ĐÁNH TRẢ', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: CAM }),

  // ===== PHẦN 5 · Kết quả và dấu ấn =====
  S(17, 17, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 17, text: 'CHIẾM MỘT SỐ VÙNG', size: 46, max: 22 }, { at: 17, dl: 1.8, text: 'KHÔNG DIỆT ĐƯỢC LÃNH ĐẠO · CHỦ LỰC', size: 30, max: 40, fill: G_ }] }, { mood: 'lose' }),
  S(18, 18, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'CHIẾN DỊCH LÉA', size: 54, max: 18 }, { at: 18, dl: 1.8, text: 'THẤT BẠI CHIẾN LƯỢC', size: 44, max: 22, fill: R_ }] }, { mood: 'lose' }),
  S(19, 19, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 19, text: 'KHÁNG CHIẾN TIẾP TỤC', size: 50, max: 20, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'endcard2', { l1: 'VIỆT BẮC 1947', l2: 'MŨI NHẢY DÙ KHÔNG THÀNH' }, { mood: 'lose', hosts: false }),
];
