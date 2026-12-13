// Scene plan ep18_bg1950 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '18', epLabel: 'TRẬN 18 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1950', kicker: 'THÁNG 10', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'bg_road', { ph: [{ at: 2, v: 4, to: 5 }], labels: [{ at: 2, text: 'LE PAGE BỊ CHẶN · CHARTON XUỐNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'BIÊN GIỚI', bigSize: 116, stakes: false, year: '1950', sub: 'PHẦN 3 · CỐC XÁ', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'bg_road', { ph: [{ at: 4, v: 4.5, to: 5.4 }], labels: [{ at: 4, text: 'LE PAGE LUI VỀ CỐC XÁ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'bg_road', { ph: [{ at: 5, v: 4, to: 5 }], labels: [{ at: 5, text: 'CHỜ CHARTON TỪ CAO BẰNG XUỐNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'bg_road', { ph: [{ at: 6, v: 4, to: 5.2 }], labels: [{ at: 6, text: 'CHARTON LIÊN TỤC BỊ CHẶN ĐÁNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(7, 7, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'XE VÀ PHÁO NẶNG', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'ĐI RẤT CHẬM TRÊN ĐƯỜNG HẸP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'PHÁ BỎ XE VÀ PHÁO', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'ĐI QUA VÙNG NÚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '5-7.10', text: 'CHARTON ĐẾN VÙNG CỐC XÁ', icon: 'drum', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'BẮT LIÊN LẠC', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'VỚI LE PAGE', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 11, text: 'ĐẠI ĐOÀN 308', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'VÂY CỐC XÁ · ĐIỂM CAO 477', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'bg_road', { ph: [{ at: 12, v: 5.4, to: 6.2 }], labels: [{ at: 12, text: 'HAI ĐẠO QUÂN BỊ BAO VÂY', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'bg_road', { ph: [{ at: 13, v: 5.6, to: 6.6 }], labels: [{ at: 13, text: 'ĐẠO QUÂN LE PAGE BỊ XÓA SỔ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(14, 14, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'TIỂU ĐOÀN DÙ', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'MỞ ĐƯỜNG MÁU QUA HẺM CỐC XÁ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'events', { items: [{ at: 15, year: '7.10', text: 'CÒN KHOẢNG 130 TRONG 500 NGƯỜI', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(16, 16, 'events', { items: [{ at: 16, year: '8.10', text: 'CHARTON · LE PAGE THÀNH TÙ BINH', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'KHOẢNG 8.10 · QUÂN DÙ', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'THẢ XUỐNG THẤT KHÊ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'LỰC LƯỢNG NÀY CŨNG', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'BỊ TIÊU DIỆT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'bg_road', { ph: [{ at: 19, v: 6.2, to: 7 }], labels: [{ at: 19, text: 'PHÁP VỘI BỎ THẤT KHÊ · ~10.10', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'bg_road', { ph: [{ at: 20, v: 6.6, to: 7.2 }], labels: [{ at: 20, text: 'QUÂN TA TRUY KÍCH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(21, 21, 'bg_road', { ph: [{ at: 21, v: 7, to: 8.2 }], labels: [{ at: 21, text: 'PHÁP RÚT KHỎI LẠNG SƠN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'BỎ LẠI VŨ KHÍ', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'ĐỦ TRANG BỊ MỘT ĐẠI ĐOÀN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 23, text: 'HƠN 8.000 LÍNH PHÁP', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'BỊ LOẠI · SỐ LIỆU VIỆT NAM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 24, text: 'HƠN 3.000 TẤN', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'VŨ KHÍ · PHƯƠNG TIỆN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 25, text: '35 VẠN DÂN', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'ĐƯỢC GIẢI PHÓNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'HÀ NỘI', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'NGƯỜI PHÁP LO NGẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'PARIS CỬ TƯỚNG JUIN', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'SANG XEM XÉT TÌNH HÌNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'TƯỚNG CARPENTIER', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'MẤT CHỨC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'events', { items: [{ at: 29, year: 'CUỐI 1950', text: 'DE LATTRE SANG THAY · CHẤN CHỈNH QUÂN ĐỘI', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(30, 30, 'hero', { cast: 'vonguyengiap', expr: 'determined', pose: 'hips', name: 'VÕ NGUYÊN GIÁP', nameAt: 30, sub: 'CHIẾN DỊCH LÀ BƯỚC NGOẶT' }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 31, text: 'THEO SỬ LIỆU VIỆT NAM', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'QUY MÔ LỚN ĐẦU TIÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 32, text: 'BIÊN GIỚI KHAI THÔNG', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'NỐI VIỆT BẮC VỚI NƯỚC BẠN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 33, text: 'QUYỀN CHỦ ĐỘNG', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'CHIẾN LƯỢC Ở BẮC BỘ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'PHÁP CHUYỂN SANG', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'PHÒNG NGỰ BỊ ĐỘNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'bg_road', { ph: [{ at: 35, v: 7.4, to: 8.2 }], labels: [{ at: 35, text: 'ĐƯỜNG SỐ 4 ĐÃ ĐỔI CHỦ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'events', { items: [{ at: 36, year: '1954', text: 'ĐIỆN BIÊN PHỦ', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(37, 37, 'endcard2', { l1: 'BIÊN GIỚI 1950', l2: 'BƯỚC NGOẶT KHÁNG CHIẾN' }, { mood: 'lose', hosts: false }),
];
