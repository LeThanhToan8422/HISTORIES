// Scene plan ep22_bt248 (extended). Beat ids absolute; S() converts to segment-relative.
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
  S(2, 2, 'hero', { cast: 'batrieu', expr: 'determined', pose: 'hips', name: 'TRIỆU ẨU', nameAt: 2, sub: 'BÀ TRIỆU · QUẬN CỬU CHÂN' }, { mood: 'plot' }),
  S(3, 3, 'bt_field', { ph: [{ at: 3, v: 0, to: 1 }], labels: [{ at: 3, text: 'SỬ SÁCH · NGƯỜI PHỤ NỮ CƯỠI VOI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 4, text: 'NGỌN LỬA ẤY', size: 48, max: 20 }, { at: 4, dl: 1.8, text: 'KHÔNG BÙNG LÊN TỪ KHOẢNG TRỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'titlecard', { kicker: 'KHỞI NGHĨA', big: 'BÀ TRIỆU', bigSize: 108, stakes: false, year: '248', sub: 'LÙI LẠI HƠN HAI MƯƠI NĂM', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 6, text: 'GIAO CHÂU', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'NẰM TRONG TAY SĨ NHIẾP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: '226', text: 'SĨ NHIẾP QUA ĐỜI', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'ĐÔNG NGÔ CHIA GIAO CHÂU', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'LẤY HỢP PHỐ LÀM RANH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 9, text: 'SĨ HUY', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'TỰ NẮM QUYỀN THÁI THÚ GIAO CHỈ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'LỮ ĐẠI', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'ĐEM QUÂN VÀO GIAO CHỈ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'SĨ HUY MỞ THÀNH ĐẦU HÀNG', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'LỮ ĐẠI VẪN CHÉM ÔNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 12, text: 'NGÔ SĨ LIÊN CHÊ', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'GIẾT NGƯỜI ĐÃ HÀNG LÀ BẤT NGHĨA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'bt_field', { ph: [{ at: 13, v: 0.3, to: 1.4 }], labels: [{ at: 13, text: 'LỮ ĐẠI TIẾN VÀO CỬU CHÂN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'bt_field', { ph: [{ at: 14, v: 1.2, to: 2.8 }], labels: [{ at: 14, text: 'TOÀN THƯ · GIẾT VÀ BẮT HÀNG VẠN NGƯỜI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(15, 15, 'events', { items: [{ at: 15, year: '227', text: 'ĐÔNG NGÔ CAI QUẢN TRỰC TIẾP', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(16, 16, 'events', { items: [{ at: 16, year: '231', text: 'LỮ ĐẠI ĐƯỢC TRIỆU VỀ', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'HƠN HAI MƯƠI NĂM SAU', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'THÀNH TRÌ CỬU CHÂN BỊ ĐÁNH PHÁ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'events', { items: [{ at: 18, year: '248', text: 'KHỞI NGHĨA CỬU CHÂN', icon: 'sword', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 19, text: 'SỬ TRUNG QUỐC', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'CHỈ GHI CHUNG: CÓ NGƯỜI NỔI DẬY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 20, text: 'TÊN BÀ', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'CHỦ YẾU GHI TRONG SỬ VIỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'hero', { cast: 'batrieu', expr: 'determined', pose: 'hips', name: 'TRIỆU ẨU', nameAt: 21, sub: 'NGƯỜI QUẬN CỬU CHÂN' }, { mood: 'plot' }),
  S(22, 22, 'bt_field', { ph: [{ at: 22, v: 0, to: 1 }], labels: [{ at: 22, text: 'BÀ TẬP HỢP NGHĨA QUÂN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'bt_field', { ph: [{ at: 23, v: 0.5, to: 1.3 }], labels: [{ at: 23, text: 'TOÀN THƯ · TRIỆU ẨU THƯỜNG CƯỠI VOI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'hero', { cast: 'lucdan', expr: 'determined', pose: 'hips', name: 'LỤC DẬN', nameAt: 24, sub: 'THỨ SỬ GIAO CHÂU · HIỆU ÚY' }, { mood: 'plot' }),
  S(25, 25, 'bt_field', { ph: [{ at: 25, v: 1.2, to: 2.4 }], labels: [{ at: 25, text: 'HAI BÊN GIAO TRANH NHIỀU THÁNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'LỤC DẬN', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'VỪA ĐÁNH VỪA CHIÊU DỤ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'ÂN TÍN · TIỀN CỦA', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'LẤY LÒNG CÁC THỦ LĨNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 28, text: 'TOÀN THƯ', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'HƠN BA VẠN HỘ RA HÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 29, text: 'TAM QUỐC CHÍ', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'HƠN TRĂM THỦ LĨNH · 50.000 HỘ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 30, text: 'HAI SÁCH LỆCH SỐ', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'CHỈ HIỂU LÀ LÀN SÓNG LỚN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'bt_field', { ph: [{ at: 31, v: 3.4, to: 4.6 }], labels: [{ at: 31, text: 'NGHĨA QUÂN SUY YẾU DẦN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'CƯƠNG MỤC', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'TRIỆU ẨU BỊ LỤC DẬN ĐÁNH DẸP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'bt_field', { ph: [{ at: 33, v: 2.6, to: 4.6 }], labels: [{ at: 33, text: 'KHỞI NGHĨA THẤT BẠI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(34, 34, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'TƯƠNG TRUYỀN', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'BÀ TỰ VẪN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 35, text: 'GIAO CHÂU', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'VẪN CHƯA YÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'events', { items: [{ at: 36, year: '263', text: 'ĐẶNG TUÂN ĐƯA 30 CÔNG VỀ KIẾN NGHIỆP', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(37, 37, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 37, text: 'DÂN OÁN GIẬN', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'NỔI DẬY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 38, text: 'MÙA HÈ · LÃ HƯNG', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'GIẾT TÔN TƯ · ĐẶNG TUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'events', { items: [{ at: 39, year: '280', text: 'NHÀ TẤN DIỆT ĐÔNG NGÔ', icon: 'crown', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(40, 40, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 40, text: 'NÚI TÙNG · HẬU LỘC', size: 48, max: 20 }, { at: 40, dl: 1.8, text: 'MỘ BÀ THEO DÂN GIAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(41, 41, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 41, text: 'ĐỀN THỜ BÀ', size: 48, max: 20 }, { at: 41, dl: 1.8, text: 'DI TÍCH QUỐC GIA ĐẶC BIỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(42, 42, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 42, text: 'LỄ HỘI ĐỀN BÀ TRIỆU', size: 48, max: 20 }, { at: 42, dl: 1.8, text: 'DI SẢN VĂN HÓA QUỐC GIA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(43, 43, 'bt_field', { ph: [{ at: 43, v: 0, to: 1 }], labels: [{ at: 43, text: 'NGƯỜI PHỤ NỮ CƯỠI VOI RA TRẬN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(44, 44, 'endcard2', { l1: 'BÀ TRIỆU 248', l2: 'NGỌN LỬA BÙNG LÊN TỪ CỬU CHÂN' }, { mood: 'lose', hosts: false }),
];
