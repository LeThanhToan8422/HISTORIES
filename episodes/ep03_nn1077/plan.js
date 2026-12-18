// Scene plan ep03_nn1077 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '03', epLabel: 'TRẬN 03 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'lythuongkiet', label: 'LÝ THƯỜNG KIỆT', col: '#f2c14e' }, R: { cast: 'quachquy', label: 'QUÁCH QUỲ · NHÀ TỐNG', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1075', kicker: 'CUỐI NĂM', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'NHÀ TỐNG ĐÓNG THUYỀN', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'LUYỆN THỦY QUÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'hero', { cast: 'lythuongkiet', expr: 'determined', pose: 'hips', name: 'LÝ THƯỜNG KIỆT', nameAt: 3, sub: 'THÁI ÚY NHÀ LÝ · KHÔNG NGỒI CHỜ' }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'NHƯ NGUYỆT', bigSize: 116, stakes: false, year: '1077', sub: 'PHẦN 1 · ĐÁNH TRƯỚC', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'events', { items: [{ at: 5, year: '1072', text: 'LÝ NHÂN TÔNG LÊN NGÔI KHI CÒN NHỎ', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 6, text: 'LÝ THƯỜNG KIỆT', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'PHÒ TÁ VIỆC NƯỚC VIỆC BINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 7, text: 'VÙNG NÚI BIÊN GIỚI', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'TÙ TRƯỞNG THEO LÝ · THEO TỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'BIÊN GIỚI', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'ĐẦY TRANH CHẤP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'VƯƠNG AN THẠCH', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'CẢI CÁCH · MẠNH TAY PHƯƠNG NAM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'QUẾ CHÂU · QUẢNG TÂY', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'HUẤN LUYỆN THỦY CHIẾN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 11, text: 'CHUẨN BỊ ĐÁNH', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'VÀO THĂNG LONG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 12, text: 'TIÊN PHÁT CHẾ NHÂN', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'RA TAY TRƯỚC CHẶN THẾ GIẶC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'events', { items: [{ at: 13, year: 'CUỐI THÁNG 10.1075', text: 'HAI ĐẠO QUÂN TIẾN VÀO ĐẤT TỐNG', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 14, text: 'TÔNG ĐẢN', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'QUÂN BỘ TỪ BIÊN GIỚI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 15, text: 'LÝ THƯỜNG KIỆT', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'QUÂN THỦY ĐI ĐƯỜNG BIỂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'events', { items: [{ at: 16, year: 'CUỐI 1075', text: 'QUÂN TA HẠ CHÂU KHÂM', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(17, 17, 'events', { items: [{ at: 17, year: 'ĐẦU 1076', text: 'QUÂN TA HẠ CHÂU LIÊM', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 18, text: 'HỘI QUÂN VÂY', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'UNG CHÂU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 19, text: 'ẢI CÔN LÔN', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'VIỆN BINH TRƯƠNG THỦ TIẾT BỊ ĐÁNH TAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 20, text: 'UNG CHÂU CỐ THỦ', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'HƠN BỐN MƯƠI NGÀY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'events', { items: [{ at: 21, year: 'ĐẦU THÁNG 3.1076', text: 'THÀNH BỊ HẠ · TÔ GIÁM TỰ THIÊU', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'NHIỀU MẤT MÁT', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'CẢ VỚI DÂN THƯỜNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 23, text: 'PHÁ KHO TÀNG', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'CHỦ ĐỘNG RÚT VỀ NƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'KẾ HOẠCH TỐNG ĐẢO LỘN', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'NHƯNG KHÔNG BỎ Ý ĐỊNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'hero', { cast: 'quachquy', expr: 'determined', pose: 'hips', name: 'QUÁCH QUỲ', nameAt: 25, sub: 'CHIÊU THẢO SỨ · PHÓ TƯỚNG TRIỆU TIẾT' }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'CHÍN TƯỚNG', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'HÀNG CHỤC VẠN DÂN PHU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 27, text: 'KHÔNG ĐỐI ĐẦU', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'Ở BIÊN GIỚI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'nnline', { ph: [{ at: 28, v: 0, to: 0.2 }], labels: [{ at: 28, text: 'CHẶN GIẶC · CAO BẰNG · BẮC KẠN · LẠNG SƠN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 29, text: 'ĐÁNH QUẤY RỐI', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'TIÊU HAO QUÂN TỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'nnline', { ph: [{ at: 30, v: 0, to: 0.4 }], labels: [{ at: 30, text: 'LUI VỀ NAM SÔNG CẦU · CỬA NGÕ THĂNG LONG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'nnline', { ph: [{ at: 31, v: 0, to: 0.8 }], labels: [{ at: 31, text: 'DỰNG PHÒNG TUYẾN CHẶN ĐƯỜNG VỀ KINH THÀNH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 32, text: 'PHẦN SAU', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'TRẬN SÔNG NHƯ NGUYỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'endcard2', { l1: 'NHƯ NGUYỆT 1077', l2: 'PHẦN 1 · ĐÁNH TRƯỚC' }, { mood: 'lose', hosts: false }),
];
