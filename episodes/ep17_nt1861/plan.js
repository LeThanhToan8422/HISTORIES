// Scene plan: NHẬT TẢO 1861. Beat ids in params are ABSOLUTE; S() converts them to segment-relative indices.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '17', epLabel: 'TRẬN 17', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'nguyentrungtruc', label: 'NGUYỄN TRUNG TRỰC', col: '#f2c14e' }, R: { cast: 'thuythuphap', label: 'THỦY THỦ TÀU HY VỌNG · PHÁP', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1861', kicker: '10 THÁNG 12', fleet: 'none' }, { mood: 'plot' }),
  S(2, 3, 'nt_river', { ph: [{ at: 2, v: 0, to: 0.2 }, { at: 3, v: 0.2, to: 0.4 }], labels: [{ at: 2, text: 'SÔNG NHẬT TẢO · VÙNG VÀM CỎ · NAM KỲ', y: 92, size: 36, max: 32, fill: G_ }, { at: 3, text: 'CHẲNG AI NGHĨ NÓ SẮP CHÁY', y: 92, size: 42, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'hero', { cast: 'nguyentrungtruc', expr: 'determined', pose: 'hips', name: 'NGUYỄN TRUNG TRỰC', nameAt: 4, sub: 'THỦ LĨNH NGHĨA QUÂN · XUẤT THÂN DÂN CHÀI' }, { mood: 'plot' }),
  S(5, 5, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'NHẬT TẢO', bigSize: 116, stakes: false, year: '1861', sub: 'ĐỐT TÀU HY VỌNG', subAt: 5, ships: false }, { mood: 'plot' }),

  // ===== PHẦN 2 · Bối cảnh =====
  S(6, 6, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'THÁNG 2 · 1859', size: 52, max: 18 }, { at: 6, dl: 1.8, text: 'PHÁP CHIẾM THÀNH GIA ĐỊNH', size: 40, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'THÁNG 2 · 1861', size: 52, max: 18 }, { at: 7, dl: 1.8, text: 'ĐẠI ĐỒN CHÍ HÒA THẤT THỦ', size: 40, max: 26, fill: R_ }] }, { mood: 'lose' }),
  S(8, 8, 'nt_river', { ph: [{ at: 8, v: 0, to: 0.3 }], labels: [{ at: 8, text: 'TÀU CHIẾN PHÁP KIỂM SOÁT SÔNG RẠCH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 9, text: 'NGHĨA QUÂN NAM KỲ', size: 52, max: 18 }, { at: 9, dl: 1.8, text: 'VẪN NỔI LÊN ĐÁNH GIẶC', size: 42, max: 24, fill: G_ }] }, { mood: 'plot' }),

  // ===== PHẦN 3 · Kế hoạch =====
  S(10, 10, 'nt_river', { ph: [{ at: 10, v: 0.2, to: 0.5 }], labels: [{ at: 10, text: 'TÀU HY VỌNG · L\'ESPÉRANCE · VÀM NHẬT TẢO', y: 92, size: 34, max: 34, fill: G_ }] }, { mood: 'scheme' }),
  S(11, 11, 'triple', { rows: [{ at: 11, a: { icon: 'sword', text: 'TÀU CÓ SÚNG, CÓ LÍNH' }, b: { icon: 'cross', text: 'ĐÁNH XA KHÓ THẮNG' } }] }, { mood: 'scheme' }),
  S(12, 12, 'triple', { rows: [{ at: 12, a: { icon: 'scroll', text: 'CẢI TRANG' }, b: { icon: 'flag', text: 'ÁP SÁT · BẤT NGỜ XÔNG LÊN' } }] }, { mood: 'scheme' }),
  S(13, 13, 'banner', { icon: 'dagger', glow: H.fire, edge: H.fire, lines: [{ at: 13, text: 'LỬA SẼ KẾT THÚC TRẬN NÀY', size: 46, max: 22, fill: G_ }] }, { mood: 'scheme' }),

  // ===== PHẦN 4 · Diễn biến =====
  S(14, 14, 'nt_river', { ph: [{ at: 14, v: 0, to: 1.2 }], labels: [{ at: 14, text: '10 THÁNG 12 · THUYỀN NGHĨA QUÂN ÁP SÁT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash' }),
  S(15, 15, 'nt_river', { ph: [{ at: 15, v: 1.2, to: 1.9 }], labels: [{ at: 15, text: 'NGHĨA QUÂN NHẢY LÊN TÀU', y: 92, size: 42, max: 28, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(16, 16, 'nt_river', { ph: [{ at: 16, v: 1.9, to: 2.6 }], labels: [{ at: 16, text: 'GIÁP LÁ CÀ TRÊN BOONG', y: 92, size: 42, max: 28, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(17, 17, 'nt_river', { ph: [{ at: 17, v: 2.6, to: 3.4 }], labels: [{ at: 17, text: 'HẠ THỦY THỦ · CHÂM LỬA', y: 92, size: 42, max: 28, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(18, 19, 'nt_river', { ph: [{ at: 18, v: 3.4, to: 4.6 }, { at: 19, v: 4.6, to: 5.6 }], labels: [{ at: 18, text: 'TÀU BỐC CHÁY GIỮA DÒNG SÔNG', y: 92, size: 40, max: 28, fill: R_ }, { at: 19, text: 'CHỈ MỘT SỐ ÍT NGƯỜI SỐNG SÓT', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'lose', cam: CAM }),

  // ===== PHẦN 5 · Kết quả và dấu ấn =====
  S(20, 21, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 20, text: 'TIN LAN KHẮP NAM KỲ', size: 52, max: 18 }, { at: 21, text: 'TRIỀU ĐÌNH GHI NHẬN CHIẾN CÔNG', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: '1862', text: 'HÒA ƯỚC · NHƯỢNG BA TỈNH MIỀN ĐÔNG', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'lose' }),
  S(23, 23, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 23, text: 'NGUYỄN TRUNG TRỰC', size: 50, max: 18 }, { at: 23, dl: 1.6, text: 'VẪN TIẾP TỤC KHÁNG CHIẾN', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '1868', text: 'BỊ BẮT · XỬ TỬ Ở RẠCH GIÁ', icon: 'cross', col: R_, max: 24 }] }, { mood: 'lose' }),
  S(25, 25, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 25, text: 'TƯƠNG TRUYỀN, ÔNG NÓI:', size: 40, max: 24 }, { at: 25, dl: 1.8, text: '"BAO GIỜ TÂY NHỔ HẾT CỎ NƯỚC NAM…"', size: 34, max: 30, fill: G_ }] }, { mood: 'lose' }),
  S(26, 26, 'endcard2', { l1: 'NHẬT TẢO 1861', l2: 'NGỌN LỬA TRÊN SÔNG' }, { mood: 'lose', hosts: false }),
];
