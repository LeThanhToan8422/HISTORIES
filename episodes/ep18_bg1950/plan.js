// Scene plan: BIÊN GIỚI 1950. Beat ids in params are ABSOLUTE; S() converts them to segment-relative indices.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '18', epLabel: 'TRẬN 18', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'bodoibg', label: 'BỘ ĐỘI VIỆT NAM', col: '#f2c14e' }, R: { cast: 'charton', label: 'CHARTON · ĐẠO QUÂN PHÁP', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1950', kicker: '16 THÁNG 9', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'bg_hill', { ph: [{ at: 2, v: 0, to: 1.0 }], labels: [{ at: 2, text: 'CỨ ĐIỂM ĐÔNG KHÊ · VÙNG NÚI BIÊN GIỚI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'bg_road', { ph: [{ at: 3, v: 0, to: 2.4 }], labels: [{ at: 3, text: 'CHUỖI ĐỒN DỌC ĐƯỜNG SỐ 4', y: 92, size: 42, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'bg_road', { ph: [{ at: 4, v: 2.4, to: 2.5 }], labels: [{ at: 4, text: 'CẢ TUYẾN ĐƯỜNG SẼ SỤP ĐỔ', y: 92, size: 42, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'BIÊN GIỚI', bigSize: 116, stakes: false, year: '1950', sub: 'THU ĐÔNG 1950 · ĐÔNG KHÊ', subAt: 5, ships: false }, { mood: 'plot' }),

  // ===== PHẦN 2 · Bối cảnh =====
  S(6, 6, 'bg_road', { ph: [{ at: 6, v: 0, to: 2.4 }], labels: [{ at: 6, text: 'CAO BẰNG · THẤT KHÊ · ĐÔNG KHÊ · LẠNG SƠN', y: 92, size: 34, max: 34, fill: G_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 7, text: 'ĐƯỜNG NỐI VIỆT BẮC', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'VỚI BIÊN GIỚI VIỆT TRUNG', size: 42, max: 24, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'VIỆT BẮC BỊ CÔ LẬP', size: 52, max: 18, fill: R_ }] }, { mood: 'lose' }),
  S(9, 9, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 9, text: 'PHÁ THẾ BAO VÂY', size: 54, max: 18 }, { at: 9, dl: 1.8, text: 'QUÂN ĐỘI NHÂN DÂN VIỆT NAM', size: 38, max: 26, fill: G_ }] }, { mood: 'plot' }),

  // ===== PHẦN 3 · Kế hoạch =====
  S(10, 10, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 10, text: 'VÕ NGUYÊN GIÁP · CHỈ HUY', size: 46, max: 22 }, { at: 10, dl: 2.0, text: 'HOÀNG VĂN THÁI · THAM MƯU TRƯỞNG', size: 34, max: 30, fill: G_ }] }, { mood: 'scheme' }),
  S(11, 11, 'bg_road', { ph: [{ at: 11, v: 2.4, to: 2.5 }], labels: [{ at: 11, text: 'MỤC TIÊU ĐẦU TIÊN: ĐÔNG KHÊ', y: 92, size: 40, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(12, 12, 'triple', { rows: [{ at: 12, a: { icon: 'flag', text: 'THẤT KHÊ · CAO BẰNG' }, b: { icon: 'target', text: 'QUẤY RỐI THẤT KHÊ – LẠNG SƠN' } }] }, { mood: 'scheme' }),
  S(13, 13, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 13, text: 'TRẬN ĐÔNG KHÊ', size: 50, max: 18 }, { at: 13, dl: 1.8, text: 'CẦN GIẢI QUYẾT THẬT NHANH', size: 40, max: 26, fill: G_ }] }, { mood: 'scheme' }),

  // ===== PHẦN 4 · Diễn biến =====
  S(14, 14, 'bg_hill', { ph: [{ at: 14, v: 0.4, to: 2.0 }], labels: [{ at: 14, text: '16 THÁNG 9 · NỔ SÚNG TIẾN CÔNG ĐÔNG KHÊ', y: 92, size: 34, max: 34, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(15, 15, 'bg_hill', { ph: [{ at: 15, v: 2.0, to: 4.0 }], labels: [{ at: 15, text: '54 GIỜ · 18 THÁNG 9 · ĐÔNG KHÊ THẤT THỦ', y: 92, size: 34, max: 34, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(16, 16, 'bg_road', { ph: [{ at: 16, v: 3.4, to: 4.0 }], labels: [{ at: 16, text: 'PHÁP RÚT KHỎI CAO BẰNG · ĐƯA QUÂN ỨNG CỨU', y: 92, size: 32, max: 36, fill: R_ }] }, { mood: 'lose' }),
  S(17, 17, 'bg_road', { ph: [{ at: 17, v: 4.0, to: 5.6 }], labels: [{ at: 17, text: 'HAI ĐẠO QUÂN HẸN GẶP Ở ĐÔNG KHÊ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash' }),
  S(18, 18, 'bg_road', { ph: [{ at: 18, v: 5.6, to: 6.6 }], labels: [{ at: 18, text: 'ĐẦU THÁNG 10 · BỊ CHẶN ĐÁNH · TAN RÃ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(19, 19, 'bg_road', { ph: [{ at: 19, v: 6.6, to: 8.2 }], labels: [{ at: 19, text: 'GIỮA THÁNG 10 · PHÁP BỎ LẠNG SƠN', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'lose' }),

  // ===== PHẦN 5 · Kết quả và dấu ấn =====
  S(20, 20, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 20, text: 'PHÁ THẾ BAO VÂY VIỆT BẮC', size: 44, max: 22 }, { at: 20, dl: 2.0, text: 'KHAI THÔNG BIÊN GIỚI VIỆT TRUNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 21, text: 'THẮNG LỢI CHIẾN LƯỢC', size: 52, max: 18 }] }, { mood: 'plot' }),
  S(22, 22, 'bg_road', { ph: [{ at: 22, v: 7.4, to: 8.2 }], labels: [{ at: 22, text: 'PHÁP MẤT CẢ TUYẾN ĐƯỜNG SỐ 4', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'lose' }),
  S(23, 23, 'endcard2', { l1: 'BIÊN GIỚI 1950', l2: 'THẾ TRẬN ĐẢO CHIỀU' }, { mood: 'lose', hosts: false }),
];
