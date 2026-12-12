// Scene plan: CHIẾN DỊCH HỒ CHÍ MINH 1975. Beat ids in params are ABSOLUTE; S() converts them to segment-relative indices.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '20', epLabel: 'TRẬN 20', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'xetangbd', label: 'BỘ ĐỘI XE TĂNG', col: '#f2c14e' }, R: { cast: 'quansaigon', label: 'QUÂN SÀI GÒN', col: '#8fb0e8' } },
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
const CAM = { z: [1.04, 1.12], shake: 5, pulse: { every: 0.4, amp: 0.035, from: 0 } };

export const PLAN = [
  // ===== PHẦN 1 · Mở đầu =====
  S(1, 1, 'date', { date: '1975', kicker: 'TRƯA 30 THÁNG 4', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'hcm_gate', { ph: [{ at: 2, v: 0.2, to: 2.2 }], labels: [{ at: 2, text: 'XE TĂNG HÚC ĐỔ CỔNG DINH ĐỘC LẬP', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(3, 3, 'hcm_gate', { ph: [{ at: 3, v: 2.4, to: 4.2 }], labels: [{ at: 3, text: 'CỜ GIẢI PHÓNG LÊN NÓC DINH', y: 92, size: 40, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'HỒ CHÍ MINH', bigSize: 100, stakes: false, year: '1975', sub: 'SÀI GÒN · 26 – 30 THÁNG 4', subAt: 4, ships: false }, { mood: 'plot' }),

  // ===== PHẦN 2 · Bối cảnh =====
  S(5, 5, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 5, text: 'ĐẦU NĂM 1975', size: 50, max: 18 }, { at: 5, dl: 1.8, text: 'TIẾN CÔNG CHIẾN LƯỢC TRÊN TOÀN MIỀN NAM', size: 32, max: 36, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '10.3', text: 'BUÔN MA THUỘT · CHIẾN DỊCH TÂY NGUYÊN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: 'CUỐI 3', text: 'HUẾ · ĐÀ NẴNG ĐƯỢC GIẢI PHÓNG', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '14.4', text: 'ĐẶT TÊN: CHIẾN DỊCH HỒ CHÍ MINH', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'scheme' }),

  // ===== PHẦN 3 · Kế hoạch =====
  S(9, 9, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 9, text: 'VĂN TIẾN DŨNG', size: 54, max: 18 }, { at: 9, dl: 1.8, text: 'ĐẠI TƯỚNG · CHỈ HUY CHIẾN DỊCH', size: 36, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(10, 10, 'hcm_map', { ph: [{ at: 10, v: 0, to: 1.0 }], labels: [{ at: 10, text: 'MỤC TIÊU: SÀI GÒN', y: 92, size: 44, max: 26, fill: G_ }] }, { mood: 'scheme' }),
  S(11, 11, 'hcm_map', { ph: [{ at: 11, v: 1.0, to: 3.2 }], labels: [{ at: 11, text: 'NĂM CÁNH QUÂN · NHIỀU HƯỚNG', y: 92, size: 42, max: 28, fill: G_ }] }, { mood: 'scheme' }),

  // ===== PHẦN 4 · Diễn biến =====
  S(12, 12, 'banner', { icon: 'drum', glow: H.red, edge: H.red, lines: [{ at: 12, text: '26 THÁNG 4', size: 64, max: 14 }, { at: 12, dl: 1.6, text: 'MỞ MÀN CHIẾN DỊCH', size: 42, max: 24, fill: R_ }] }, { mood: 'crash' }),
  S(13, 13, 'hcm_map', { ph: [{ at: 13, v: 2.0, to: 3.0 }], labels: [{ at: 13, text: 'ĐÁNH CÁC CỨ ĐIỂM VÒNG NGOÀI', y: 92, size: 40, max: 28, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(14, 14, 'hcm_map', { ph: [{ at: 14, v: 3.0, to: 3.6 }], labels: [{ at: 14, text: 'THỌC SÂU VÀO NỘI ĐÔ', y: 92, size: 42, max: 26, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(15, 15, 'hcm_gate', { ph: [{ at: 15, v: 0, to: 2.6 }], labels: [{ at: 15, text: 'LỮ ĐOÀN 203 · QUÂN ĐOÀN 2 · DINH ĐỘC LẬP', y: 92, size: 32, max: 36, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(16, 16, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 16, text: 'TỔNG THỐNG DƯƠNG VĂN MINH', size: 38, max: 26 }, { at: 16, dl: 1.8, text: 'TUYÊN BỐ ĐẦU HÀNG', size: 46, max: 22, fill: G_ }] }, { mood: 'lose' }),

  // ===== PHẦN 5 · Kết quả và dấu ấn =====
  S(17, 17, 'hcm_map', { ph: [{ at: 17, v: 3.4, to: 4.2 }], labels: [{ at: 17, text: 'SÀI GÒN ĐƯỢC GIẢI PHÓNG', y: 92, size: 42, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 18, text: 'CUỘC CHIẾN KÉO DÀI NHIỀU NĂM', size: 38, max: 26 }, { at: 18, dl: 1.8, text: 'ĐI ĐẾN HỒI KẾT', size: 48, max: 20, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'endcard2', { l1: 'HỒ CHÍ MINH 1975', l2: 'NĂM CÁNH QUÂN · MỘT MỤC TIÊU' }, { mood: 'plot', hosts: false }),
];
