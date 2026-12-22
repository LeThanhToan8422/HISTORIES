// Scene plan ep12_rgxm1785 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '12', epLabel: 'TRẬN 12 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'nguyenhue', label: 'NGUYỄN HUỆ · TÂY SƠN', col: '#f2c14e' }, R: { cast: 'chieutang', label: 'CHIÊU TĂNG · QUÂN XIÊM', col: '#e59a8a' } },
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
const POINTS = { QN: { x: 800, y: 280, t: 'QUY NHƠN' }, XM: { x: 110, y: 430, t: 'XIÊM' }, GD: { x: 420, y: 930, t: 'GIA ĐỊNH' }, TT: { x: 330, y: 780, t: 'TRÀ TÂN' }, MT: { x: 560, y: 850, t: 'MỸ THO' }, RG: { x: 720, y: 720, t: 'RẠCH GẦM – XOÀI MÚT' } };
const CAM = { z: [1.04, 1.12], shake: 4, pulse: { every: 0.4, amp: 0.035, from: 0 } };

export const PLAN = [
  S(1, 1, 'date', { date: '1785', kicker: 'PHẦN TRƯỚC · NHẬP NAM', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'warmap', { points: POINTS, pins: [{ at: 2, id: 'QN', col: H.gold, label: 'QUY NHƠN', size: 32 }, { at: 2, id: 'MT', col: H.gold, pulse: true, label: 'MỸ THO', size: 32 }], routes: [{ at: 2, a: 'QN', b: 'MT', col: H.gold, bend: 0.25, w: 14, dur: 2.2, label: 'NGUYỄN HUỆ', lx: 60, ly: 0 }], labels: [{ at: 2, text: 'ĐẦU THÁNG 1.1785 · NGUYỄN HUỆ VÀO GIA ĐỊNH', y: 92, size: 34, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'warmap', { points: POINTS, pins: [{ at: 3, id: 'MT', col: H.gold, pulse: true, label: 'MỸ THO', size: 32 }, { at: 3, id: 'TT', col: H.red, label: 'TRÀ TÂN', size: 32 }], labels: [{ at: 3, text: 'SỞ CHỈ HUY MỸ THO · GẦN TRÀ TÂN', y: 92, size: 34, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'RẠCH GẦM', bigSize: 108, stakes: false, year: '1785', sub: 'PHẦN 2 · CÁI BẪY TRÊN SÔNG TIỀN', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'hero', { cast: 'nguyenhue', expr: 'determined', pose: 'hips', name: 'NGUYỄN HUỆ', nameAt: 5, sub: 'KHÔNG VỘI ĐÁNH LỚN' }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: 'THEO CON NƯỚC', text: 'THỦY BINH KHIÊU CHIẾN RỒI RÚT', icon: 'wave', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 7, text: 'TẬP KÍCH NHỎ', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'DÒ SỨC ĐỊCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'ĐỊCH TIN', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'TÂY SƠN YẾU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'triple', { rows: [{ at: 9, a: { icon: 'scroll', text: 'SỨ GIẢ MANG VÀNG BẠC' }, b: { icon: 'target', text: 'XIN HÒA VỚI CHIÊU TĂNG' } }] }, { mood: 'scheme' }),
  S(10, 10, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'CHIÊU TĂNG', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'CÀNG CHỦ QUAN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'NGUYỄN ÁNH', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'NGHI NGỜ NGƯỜI XIÊM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'triple', { rows: [{ at: 12, a: { icon: 'cross', text: 'XIÊM · NGUYỄN ÁNH' }, b: { icon: 'cross', text: 'XIÊM · DÂN CHÚNG' } }] }, { mood: 'scheme' }),
  S(13, 13, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 13, text: 'KHÔNG ĐÁNH', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'THẲNG VÀO TRÀ TÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'warmap', { points: POINTS, pins: [{ at: 14, id: 'TT', col: H.red, pulse: true, label: 'TRÀ TÂN', size: 32 }], labels: [{ at: 14, text: 'TRÀ TÂN · CÙ LAO SÔNG RẠCH CHẰNG CHỊT', y: 92, size: 34, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'BỊ GIAM CHÂN', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'QUÂN TRỊNH ĐÁNH QUY NHƠN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 16, text: 'NHỬ ĐỊCH RA XA', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'ĐÁNH NƠI CÓ LỢI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'warmap', { points: POINTS, pins: [{ at: 17, id: 'RG', col: H.gold, pulse: true, label: 'RẠCH GẦM – XOÀI MÚT', size: 32 }], zoom: { at: 17, to: 'RG', k: 1.6 }, labels: [{ at: 17, text: 'KHÚC SÔNG TIỀN · RẠCH GẦM – XOÀI MÚT', y: 92, size: 34, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'events', { items: [{ at: 18, year: '7 KM', text: 'ĐOẠN SÔNG DÀI · RỘNG HƠN 1 KM', icon: 'map', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(19, 19, 'rgxm_river', { empty: true, tags: true, ph: [{ at: 19, v: 0 }], labels: [{ at: 19, text: 'BỜ SÔNG RỪNG BẦN · CỎ LÁC ĐỂ GIẤU QUÂN', y: 92, size: 32, max: 32, fill: G_ }] }, { mood: 'scheme' }),
  S(20, 20, 'rgxm_river', { empty: true, tags: true, ph: [{ at: 20, v: 1.9 }], labels: [{ at: 20, text: 'CÙ LAO THỚI SƠN · ĐẶT PHÁO BẮN VÀO SƯỜN ĐỊCH', y: 92, size: 32, max: 32, fill: G_ }] }, { mood: 'scheme' }),
  S(21, 21, 'rgxm_river', { empty: true, tags: true, ph: [{ at: 21, v: 0 }], labels: [{ at: 21, text: 'HAI ĐỘI THỦY BINH ẨN TRONG HAI CỬA RẠCH', y: 92, size: 32, max: 32, fill: G_ }] }, { mood: 'scheme' }),
  S(22, 22, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 22, text: 'CHẶN ĐẦU', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'KHÓA ĐUÔI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'rgxm_river', { empty: true, tags: true, ph: [{ at: 23, v: 1.9 }], labels: [{ at: 23, text: 'PHÁO BINH · BỘ BINH NẤP HAI BỜ VÀ CÙ LAO', y: 92, size: 32, max: 32, fill: G_ }] }, { mood: 'scheme' }),
  S(24, 24, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 24, text: 'THUYỀN GIẤU TRONG NHÁNH SÔNG', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'ĐÁNH TẠT SƯỜN · CẮT ĐỘI HÌNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 25, text: 'THỦY BINH Ở MỸ THO', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'NGHI BINH · CHỜ ỨNG CỨU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'triple', { rows: [{ at: 26, a: { icon: 'flag', text: 'BỘ BINH · TƯỢNG BINH' }, b: { icon: 'ship', text: 'KỴ BINH · THỦY BINH' } }] }, { mood: 'scheme' }),
  S(27, 27, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 27, text: 'KẾ ĐIỆU HỔ LY SƠN', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'NHỬ HỔ RỜI NÚI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'hero', { cast: 'chieutang', expr: 'determined', pose: 'hips', name: 'CHIÊU TĂNG', nameAt: 28, sub: 'TIN TÂY SƠN KHÔNG DÁM ĐÁNH' }, { mood: 'plot' }),
  S(29, 29, 'warmap', { points: POINTS, pins: [{ at: 29, id: 'TT', col: H.red, label: 'TRÀ TÂN', size: 32 }, { at: 29, id: 'MT', col: H.gold, label: 'MỸ THO', size: 32 }], routes: [{ at: 29, a: 'TT', b: 'MT', col: H.red, bend: 0.25, w: 14, dur: 2.2, label: 'CHIÊU TĂNG', lx: 60, ly: -30 }], labels: [{ at: 29, text: 'ĐỊNH ĐÁNH ÚP · TIẾN THẲNG TỚI SỞ CHỈ HUY', y: 92, size: 34, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'NGUYỄN ÁNH', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'DÈ CHỪNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'MẠC TỬ SINH', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'CHUẨN BỊ THUYỀN Ở LONG HỒ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'rgxm_river', { ph: [{ at: 32, v: 0, to: 0.2 }], labels: [{ at: 32, text: 'HAI BÊN ĐÃ SẴN SÀNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 33, text: 'CHỜ ĐOÀN THUYỀN', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'RỜI TRÀ TÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'endcard2', { l1: 'RẠCH GẦM 1785', l2: 'PHẦN 2 · CÁI BẪY TRÊN SÔNG TIỀN' }, { mood: 'lose', hosts: false }),
];
