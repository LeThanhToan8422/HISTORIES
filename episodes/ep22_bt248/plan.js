// Scene plan: BÀ TRIỆU 248. Beat ids in params are ABSOLUTE; S() converts them to segment-relative indices.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '22', epLabel: 'TRẬN 22', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'batrieu', label: 'BÀ TRIỆU', col: '#f2c14e' }, R: { cast: 'lucdan', label: 'LỤC DẬN', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '248', kicker: 'QUẬN CỬU CHÂN', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 2, text: 'TRIỆU ẨU', size: 50, max: 20 }, { at: 2, dl: 1.8, text: 'NGƯỜI ĐỜI SAU GỌI: BÀ TRIỆU', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'bt_field', { ph: [{ at: 3, v: 0, to: 1 }], labels: [{ at: 3, text: 'TƯƠNG TRUYỀN · RA TRẬN TRÊN LƯNG VOI', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'KHỞI NGHĨA', big: 'BÀ TRIỆU', bigSize: 108, stakes: false, year: '248', sub: 'QUẬN CỬU CHÂN', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'GIAO CHÂU', size: 50, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'THUỘC NHÀ ĐÔNG NGÔ', size: 40, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 6, text: 'TRIỆU QUỐC ĐẠT', size: 50, max: 20 }, { at: 6, dl: 1.8, text: 'ANH TRAI CỦA BÀ', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'bt_field', { ph: [{ at: 7, v: 0.3, to: 1 }], labels: [{ at: 7, text: 'BÀ KÉO QUÂN NỔI DẬY', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 8, text: 'BÀ TRIỆU', size: 50, max: 20 }, { at: 8, dl: 1.8, text: 'ĐỨNG ĐẦU NGHĨA QUÂN', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'LỤC DẬN', size: 50, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'THỨ SỬ GIAO CHÂU', size: 40, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'VỪA ĐÁNH VỪA DÙNG TIỀN', size: 50, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'CHIÊU DỤ THỦ LĨNH', size: 40, max: 26, fill: R_ }] }, { mood: 'scheme' }),
  S(11, 11, 'bt_field', { ph: [{ at: 11, v: 1.2, to: 2.8 }], labels: [{ at: 11, text: 'GIAO TRANH SUỐT NHIỀU THÁNG', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(12, 12, 'bt_field', { ph: [{ at: 12, v: 2.6, to: 3.6 }], labels: [{ at: 12, text: 'BÀ TRIỆU CƯỠI VOI XÔNG TRẬN', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'NHIỀU THỦ LĨNH', size: 50, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'BỊ MUA CHUỘC · RA HÀNG', size: 40, max: 26, fill: R_ }] }, { mood: 'lose' }),
  S(14, 14, 'bt_field', { ph: [{ at: 14, v: 3.6, to: 5 }], labels: [{ at: 14, text: 'NGHĨA QUÂN YẾU THẾ DẦN', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'lose' }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'KHỞI NGHĨA THẤT BẠI', size: 50, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'THEO SỬ SÁCH: BÀ TỰ VẪN', size: 40, max: 26, fill: R_ }] }, { mood: 'lose' }),
  S(16, 16, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 16, text: 'NGƯỜI PHỤ NỮ CƯỠI VOI', size: 50, max: 20 }, { at: 16, dl: 1.8, text: 'TRUYỀN LẠI QUA NHIỀU ĐỜI', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'endcard2', { l1: 'BÀ TRIỆU 248', l2: 'NGỌN LỬA TỪ CỬU CHÂN' }, { mood: 'lose', hosts: false }),
];
