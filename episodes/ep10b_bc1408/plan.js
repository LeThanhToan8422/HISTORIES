// Scene plan ep10_bc1408 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '10', epLabel: 'TRẬN 10 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'giandinh', label: 'GIẢN ĐỊNH ĐẾ · HẬU TRẦN', col: '#f2c14e' }, R: { cast: 'mocthanh', label: 'MỘC THẠNH · QUÂN MINH', col: '#9fd4b8' } },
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
  S(1, 1, 'date', { date: '1408', kicker: 'PHẦN TRƯỚC · NGỌN CỜ HẬU TRẦN', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'events', { items: [{ at: 2, year: 'CUỐI THÁNG 12 · 1408', text: 'HẬU TRẦN KÉO QUÂN RA BẮC', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 3, text: 'MỘT BẾN SÔNG', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'Ở NAM ĐỊNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 4, text: 'QUÂN HẬU TRẦN', size: 48, max: 20 }, { at: 4, dl: 1.8, text: 'ĐANG LÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'ĐẠI QUÂN MINH', size: 48, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'VỪA SANG CỨU VIỆN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'titlecard', { kicker: 'TRẬN', big: 'BÔ CÔ', bigSize: 140, stakes: false, year: '1408', sub: 'PHẦN 2 · TRẬN ĐÁNH TRÊN SÔNG', subAt: 6, ships: false }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: 'THÁNG 12 · 1408', text: 'ĐẶNG TẤT TIẾN QUÂN RA BẮC', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 8, text: 'THANH HÓA · TRƯỜNG YÊN', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'UY HIẾP ĐÔNG QUAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'KHÔNG CÒN LÀ', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'TÀN QUÂN Ở XA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'TIẾN SÁT', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'TRUNG TÂM CAI TRỊ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'LỮ NGHỊ', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'VỘI LO ĐỐI PHÓ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'hero', { cast: 'mocthanh', expr: 'determined', pose: 'hips', name: 'MỘC THẠNH', nameAt: 12, sub: 'VUA MINH ĐIỀU SANG TIẾP VIỆN' }, { mood: 'plot' }),
  S(13, 13, 'events', { items: [{ at: 13, year: '18.12.1408', text: 'MINH THỰC LỤC · MỘC THẠNH ĐEM QUÂN SANG GIAO CHỈ', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'LƯU TUẤN', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'QUAN BỘ BINH · CỐ VẤN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'MỘC THẠNH HỢP LỮ NGHỊ', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'TIẾN ĐẾN BẾN BÔ CÔ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'triple', { rows: [{ at: 16, a: { icon: 'ship', text: 'THỦY QUÂN' }, b: { icon: 'sword', text: 'BỘ QUÂN' } }] }, { mood: 'scheme' }),
  S(17, 17, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 17, text: 'QUÂN SỐ', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'MỖI SỬ CHÉP MỘT KHÁC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'TOÀN THƯ · 10 VẠN', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'CƯƠNG MỤC · 4 VẠN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'hero', { cast: 'giandinh', expr: 'determined', pose: 'hips', name: 'GIẢN ĐỊNH ĐẾ', nameAt: 19, sub: 'KHÔNG NÉ TRÁNH' }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 20, text: 'ĐÓN ĐÁNH NGAY', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'TẠI BẾN BÔ CÔ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'bc_river', { ph: [{ at: 21, v: 0, to: 0.6 }], labels: [{ at: 21, text: 'THEO SỬ CŨ · ĐÓNG CỌC · ĐẮP LŨY HAI BỜ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'bc_river', { ph: [{ at: 22, v: 0.4, to: 1.4 }], labels: [{ at: 22, text: 'MỘC THẠNH CHIA QUÂN CHỐNG HAI CÁNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'events', { items: [{ at: 23, year: '30.12.1408', text: 'TRẬN ĐÁNH BẮT ĐẦU', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(24, 24, 'bc_river', { ph: [{ at: 24, v: 0.4, to: 1.4 }], labels: [{ at: 24, text: 'GIẢN ĐỊNH ĐẾ ĐÍCH THÂN THÚC TRỐNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(25, 25, 'bc_river', { ph: [{ at: 25, v: 1.4, to: 2.6 }], labels: [{ at: 25, text: 'ĐẶNG TẤT CHỈ HUY QUÂN XÔNG LÊN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(26, 26, 'bc_river', { ph: [{ at: 26, v: 2.6, to: 3.4 }], labels: [{ at: 26, text: 'GIAO CHIẾN NHIỀU GIỜ · TRÊN SÔNG VÀ HAI BỜ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(27, 27, 'bc_river', { ph: [{ at: 27, v: 3.4, to: 4.2 }], labels: [{ at: 27, text: 'THẾ TRẬN QUÂN MINH VỠ RA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(28, 28, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'LỮ NGHỊ CHẾT GIỮA TRẬN', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'SỬ MINH CŨNG GHI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'LƯU TUẤN BỊ VÂY', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'VÀ MẤT MẠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 30, text: 'SỬ VIỆT · BỊ CHÉM', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'SỬ TRUNG QUỐC · TỰ VẪN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'LƯU DỤC', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'CŨNG CHẾT TRONG TRẬN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'bc_river', { ph: [{ at: 32, v: 4.2, to: 5.4 }], labels: [{ at: 32, text: 'MỘC THẠNH THUA CHẠY · VÀO THÀNH CỔ LỘNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(33, 33, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 33, text: 'TOÀN THƯ · 10 VẠN QUÂN MINH CHẾT', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'NHIỀU NGƯỜI CHO LÀ PHÓNG ĐẠI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 34, text: 'BÔ CÔ', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'THẮNG LỢI LỚN NHẤT HẬU TRẦN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 35, text: 'VIỆN BINH ĐÔNG QUAN', size: 48, max: 20, fill: R_ }, { at: 35, dl: 1.8, text: 'ĐÓN MỘC THẠNH VỀ THÀNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(36, 36, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 36, text: 'VUA MUỐN', size: 48, max: 20 }, { at: 36, dl: 1.8, text: 'ĐÁNH THẲNG ĐÔNG QUAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 37, text: 'ĐẶNG TẤT MUỐN', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'DIỆT TÀN QUÂN · VÂY CÁC THÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 38, text: 'VUA TÔI CHƯA QUYẾT', size: 48, max: 20, fill: R_ }, { at: 38, dl: 1.8, text: 'QUÂN MINH KỊP TIẾP ỨNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(39, 39, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 39, text: 'BẤT ĐỒNG ẤY', size: 48, max: 20, fill: R_ }, { at: 39, dl: 1.8, text: 'ĐỂ LẠI MỘT VẾT NỨT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(40, 40, 'endcard2', { l1: 'BÔ CÔ 1408', l2: 'PHẦN 2 · TRẬN ĐÁNH TRÊN SÔNG' }, { mood: 'lose', hosts: false }),
];
