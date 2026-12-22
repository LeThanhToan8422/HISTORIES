// Scene plan ep08_uc1075 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '08', epLabel: 'TRẬN 08 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1075', kicker: 'MÙA THU', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'KHÔNG CHỜ GIẶC ĐẾN', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'TIẾN SANG ĐẤT TỐNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'hero', { cast: 'lythuongkiet', expr: 'determined', pose: 'hips', name: 'LÝ THƯỜNG KIỆT', nameAt: 3, sub: 'THÁI ÚY NHÀ LÝ · NGƯỜI CẦM QUÂN' }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'UNG CHÂU', bigSize: 112, stakes: false, year: '1075', sub: 'PHẦN 1 · ĐÁNH TRƯỚC', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'events', { items: [{ at: 5, year: '1072', text: 'LÝ NHÂN TÔNG LÊN NGÔI KHI CÒN NHỎ', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 6, text: 'Ỷ LAN NHIẾP CHÍNH', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'LÝ THƯỜNG KIỆT PHÒ TÁ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'TỐNG BỊ LIÊU · TÂY HẠ', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'ÉP · MẤT ĐẤT · NỘP CỐNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'CẢI CÁCH VƯƠNG AN THẠCH', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'NHÌM XUỐNG PHƯƠNG NAM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'VƯƠNG AN THẠCH CHO RẰNG', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'ĐẠI VIỆT ĐANG YẾU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'CHUẨN BỊ Ở QUẢNG TÂY', size: 48, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'THẨM KHỞI · LƯU DI', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'PHỤ TRÁCH QUẾ CHÂU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'LUYỆN QUÂN · ĐÓNG THUYỀN', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'HUẤN LUYỆN THỦY CHIẾN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'HẠN CHẾ BUÔN BÁN', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'VỚI ĐẠI VIỆT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'uc_siege', { ph: [{ at: 14, v: 0, to: 0.9 }], labels: [{ at: 14, text: 'UNG CHÂU · KHO LƯƠNG · BINH KHÍ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'hero', { cast: 'togiam', expr: 'determined', pose: 'hips', name: 'TÔ GIÁM', nameAt: 15, sub: 'TRI CHÂU UNG CHÂU · NHÀ TỐNG' }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'KHOẢNG 10 VẠN QUÂN', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'DỒN VỀ UNG · KHÂM · LIÊM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 17, text: 'PHẦN LỚN LÀ TÂN BINH', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'QUÂN THIỆN CHIẾN CHƯA XUỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 18, text: 'NHÀ LÝ SỚM BIẾT', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'RÕ ÂM MƯU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 19, text: 'HAI LỰA CHỌN', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 20, text: 'MỘT LÀ CHỜ GIẶC VÀO', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 21, text: 'HAI LÀ RA TAY TRƯỚC', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'TRÊN ĐẤT CỦA GIẶC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 22, text: 'NGỒI YÊN ĐỢI GIẶC', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'KHÔNG BẰNG ĐÁNH TRƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 23, text: 'TIÊN PHÁT CHẾ NHÂN', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 24, text: 'TRIỀU ĐÌNH', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'ĐỒNG Ý', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 25, text: 'ĐÁNH KHI TỐNG', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'CHƯA KỊP TẬP HỢP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 26, text: 'CHIA QUÂN', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'LÀM HAI ĐẠO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 27, text: 'ĐẠO BỘ BINH BIÊN GIỚI', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'CÁC THỦ LĨNH CHÂU ĐỘNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 28, text: 'TÔNG ĐẢN', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'TÙ TRƯỞNG NGƯỜI NÙNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 29, text: 'ĐÁNH TRẠI BIÊN GIỚI', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'KÉO QUÂN TỐNG VỀ TÂY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'uc_coast', { ph: [{ at: 30, v: 0, to: 1.4 }], labels: [{ at: 30, text: 'ĐẠO CHÍNH · ĐI BIỂN TỪ VĨNH AN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 31, text: 'CÁC CHÂU VEN BIỂN', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'TRỞ NÊN TRỐNG TRẢI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 32, text: 'PHẠT TỐNG LỘ BỐ VĂN', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 33, text: 'NHẮM TRIỀU ĐÌNH TỐNG', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'KHÔNG NHẮM VÀO DÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'endcard2', { l1: 'UNG CHÂU 1075', l2: 'PHẦN 1 · ĐÁNH TRƯỚC' }, { mood: 'lose', hosts: false }),
];
