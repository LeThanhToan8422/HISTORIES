// Scene plan ep08_uc1075 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '08', epLabel: 'TRẬN 08 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'lythuongkiet', label: 'LÝ THƯỜNG KIỆT', col: '#f2c14e' }, R: { cast: 'togiam', label: 'TÔ GIÁM · NHÀ TỐNG', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1075', kicker: 'PHẦN TRƯỚC · ĐÁNH TRƯỚC', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'events', { items: [{ at: 2, year: 'CUỐI 1075', text: 'KẾ HOẠCH BẮT ĐẦU CHẠY', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'UNG CHÂU', bigSize: 112, stakes: false, year: '1075', sub: 'PHẦN 2 · VƯỢT BIÊN GIỚI', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'uc_siege', { ph: [{ at: 4, v: 0, to: 0.9 }], labels: [{ at: 4, text: 'TRẠI CỔ VẠN · CỬA NGÕ UNG CHÂU', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'events', { items: [{ at: 5, year: 'SAU ĐÓ', text: 'TRẠI VĨNH BÌNH · THÁI BÌNH · HOÀNH SƠN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'drum', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'MỖI TRẠI BỊ ĐÁNH', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'LÀ MỘT HỒI BÁO ĐỘNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'QUÂN TỐNG PHẢI', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'ĐIỀU BINH XUỐNG TRẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 8, text: 'ĐÚNG ĐIỀU', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'LÝ THƯỜNG KIỆT MUỐN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 9, text: 'TÔNG ĐẢN GÂY SỨC ÉP', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'GIỮ CHÂN GIẶC Ở XA BIỂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'uc_coast', { ph: [{ at: 10, v: 0, to: 1.4 }], labels: [{ at: 10, text: 'ĐẠO CHÍNH XUẤT PHÁT TỪ VĨNH AN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 11, text: 'ĐẠO QUÂN ĐI BIỂN', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'CÓ CẢ VOI CHIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'uc_coast', { ph: [{ at: 12, v: 1.4, to: 2.0 }], labels: [{ at: 12, text: 'MỤC TIÊU ĐẦU TIÊN · CHÂU KHÂM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'HƯỚNG BIỂN', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'NHÀ TỐNG BỎ NGỎ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'uc_coast', { ph: [{ at: 14, v: 2.2, to: 2.9 }], labels: [{ at: 14, text: 'CUỐI 12.1075 · KHÂM THẤT THỦ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(15, 15, 'events', { items: [{ at: 15, year: '2.1.1076', text: 'LIÊM CHÂU CŨNG THẤT THỦ', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 16, text: 'HAI CHÂU VEN BIỂN', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'ĐƯỜNG BIỂN NỐI ĐẠI VIỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'NHÀ TỐNG MẤT BÀN ĐẠP', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'XUỐNG NAM BẰNG BIỂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 18, text: 'SỐ CHẾT · SỐ TÙ BINH', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'CÁC NGUỒN LỆCH NHAU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 19, text: 'DÂN TỐNG ĐÓN QUÂN', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'THEO MỘT SỐ SỬ LIỆU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 20, text: 'LỜI TUYÊN CÁO', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'NHẮM TRIỀU ĐÌNH, KHÔNG DÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 21, text: 'CHI TIẾT TỪ VĂN BIA', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'CẦN ĐỌC THẬN TRỌNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: 'GIỮA 1.1076', text: 'HAI ĐẠO GẶP NHAU TRƯỚC UNG CHÂU', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(23, 23, 'uc_siege', { ph: [{ at: 23, v: 0, to: 0.9 }], labels: [{ at: 23, text: 'HAI CÁNH QUÂN KHÉP LẠI · VÂY THÀNH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'UNG CHÂU', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'KHO LƯƠNG · BINH KHÍ TỐNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'hero', { cast: 'togiam', expr: 'determined', pose: 'hips', name: 'TÔ GIÁM', nameAt: 25, sub: 'KHOẢNG 2.800 QUÂN TRONG THÀNH' }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'PHÁT LƯƠNG THƯỞNG', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'QUYẾT GIỮ THÀNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'TRƯƠNG THỦ TIẾT', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'ĐEM VIỆN BINH TỚI CỨU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 28, text: 'VÂY THÀNH', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'DIỆT VIỆN BINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 29, text: 'ẢI CÔN LÔN', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'QUÂN ĐẠI VIỆT ĐÓN ĐÁNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 30, text: 'VIỆN BINH TAN VỠ', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'TRƯƠNG THỦ TIẾT BỊ CHÉM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'uc_siege', { ph: [{ at: 31, v: 0, to: 0.9 }], labels: [{ at: 31, text: 'UNG CHÂU BỊ CÔ LẬP', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'CÒN TÔ GIÁM', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'THÌ SAO?', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'endcard2', { l1: 'UNG CHÂU 1075', l2: 'PHẦN 2 · CHÂN THÀNH' }, { mood: 'lose', hosts: false }),
];
