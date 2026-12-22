// Scene plan ep09_dbd1258 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '09', epLabel: 'TRẬN 09 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'trantaiong', label: 'TRẦN THÁI TÔNG · NHÀ TRẦN', col: '#f2c14e' }, R: { cast: 'ngotluong', label: 'NGỘT LƯƠNG HỢP THAI · MÔNG CỔ', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1258', kicker: '17 THÁNG 1', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'dbd_camp', { ph: [{ at: 2, v: 0, to: 0.7 }], labels: [{ at: 2, text: 'BÊN SÔNG CÀ LỒ · VUA TRẦN ĐÍCH THÂN CẦM QUÂN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 3, text: 'TRẬN ĐÁNH LỚN', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'ĐẦU TIÊN CỦA CUỘC CHIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 4, text: 'KẾT CỤC', size: 48, max: 20, fill: R_ }, { at: 4, dl: 1.8, text: 'KHÔNG PHẢI CHIẾN THẮNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'titlecard', { kicker: 'BÌNH LỆ NGUYÊN', big: '1258', bigSize: 100, stakes: false, year: '17/1', sub: 'PHẦN 2 · KINH THÀNH BỎ NGỎ', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 6, text: 'VÌ SAO VUA TRẦN', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'VẪN QUYẾT ĐỊNH LUI?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 7, text: 'PHẦN TRƯỚC', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'SỨ GIẢ BỊ GIAM · GIẶC VƯỢT BIÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'events', { items: [{ at: 8, year: 'ĐẦU THÁNG 1/1258', text: 'TUYẾN PHÒNG NGỰ Ở BÌNH LỆ NGUYÊN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(9, 9, 'triple', { rows: [{ at: 9, a: { icon: 'sword', text: 'BỘ BINH · KỴ BINH' }, b: { icon: 'ship', text: 'TƯỢNG BINH · CHIẾN THUYỀN' } }] }, { mood: 'scheme' }),
  S(10, 10, 'hero', { cast: 'trantaiong', expr: 'determined', pose: 'hips', name: 'TRẦN THÁI TÔNG', nameAt: 10, sub: 'TRỰC TIẾP CHỈ HUY' }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 11, text: 'TƯỚNG LÊ TẦN', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'LÀM TIÊN PHONG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'events', { items: [{ at: 12, year: '17.1.1258', text: 'QUÂN MÔNG CỔ ĐẾN BÌNH LỆ NGUYÊN', icon: 'drum', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'GIẶC CHIA BA ĐỘI', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'ĐỂ VƯỢT SÔNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'dbd_camp', { ph: [{ at: 14, v: 0.7, to: 1.9 }], labels: [{ at: 14, text: 'ĐỘI TIÊN PHONG VỪA TỚI BỜ ĐÃ BỊ ĐÁNH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'ĐẤT BẰNG PHẲNG', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'THUẬN LỢI CHO KỴ BINH GIẶC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'THEO SỬ VIỆT', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'QUÂN TRẦN DẦN MẤT TRẬN ĐỊA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'NGHIÊN CỨU HIỆN ĐẠI', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'A TRUẬT BẮN TÊN VÀO CHÂN VOI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'dbd_camp', { ph: [{ at: 18, v: 2.2, to: 3.4 }], labels: [{ at: 18, text: 'VOI HOẢNG SỢ · GIẪM LÊN QUÂN MÌNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'HÀNG NGŨ', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'QUÂN TRẦN RỐI LOẠN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 20, text: 'LÊ TẦN KHUYÊN VUA RÚT', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'BẢO TOÀN LỰC LƯỢNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 21, text: 'VUA XUỐNG THUYỀN', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'THEO SÔNG CÀ LỒ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'THEO NGUYÊN SỬ', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'TRIỆT TRIỆT ĐÔ BỊ QUỞ TRÁCH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'events', { items: [{ at: 23, year: '18.1.1258', text: 'QUÂN TRẦN LUI ĐẾN PHÙ LỖ', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 24, text: 'THEO SỬ VIỆT', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'PHÁ CẦU · GIỮ BỜ PHẢI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'NGHIÊN CỨU PHƯƠNG TÂY', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'PHÙ LỖ CŨNG THẤT BẠI NẶNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'DÙ THẾ NÀO', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'ĐƯỜNG TỚI THĂNG LONG ĐÃ MỞ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 27, text: 'TRIỀU ĐÌNH', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'RỜI KINH ĐÔ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 28, text: 'THEO SỬ VIỆT', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'VỀ BÃI THIÊN MẠC · HƯNG YÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'NGHIÊN CỨU PHƯƠNG TÂY', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'LÁNH RA ĐẢO NGOÀI KHƠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 30, text: 'THỦ ĐỘ · THEO SỬ CŨ', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'ĐẦU THẦN CHƯA RƠI XUỐNG ĐẤT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'dbd_city', { ph: [{ at: 31, v: 0, to: 0.7 }], labels: [{ at: 31, text: 'ÍT NGÀY SAU · GIẶC VÀO THĂNG LONG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'dbd_city', { ph: [{ at: 32, v: 0.7, to: 1.9 }], labels: [{ at: 32, text: 'KINH THÀNH VẮNG NGƯỜI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'DÂN ĐÃ SƠ TÁN', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'LƯƠNG THỰC KHÔNG CÒN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'dbd_city', { ph: [{ at: 34, v: 2.2, to: 2.7 }], labels: [{ at: 34, text: 'TRONG NGỤC · TÌM THẤY SỨ GIẢ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 35, text: 'TRÓI BẰNG DÂY TRE', size: 48, max: 20, fill: R_ }, { at: 35, dl: 1.8, text: 'SIẾT SÂU VÀO DA THỊT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(36, 36, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 36, text: 'CỞI TRÓI', size: 48, max: 20, fill: R_ }, { at: 36, dl: 1.8, text: 'MỘT NGƯỜI ĐÃ CHẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(37, 37, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 37, text: 'GIẶC CƯỚP PHÁ', size: 48, max: 20, fill: R_ }, { at: 37, dl: 1.8, text: 'KINH THÀNH TRẢ THÙ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(38, 38, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 38, text: 'CHIẾM THÀNH', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'KHÔNG CÓ NGHĨA LÀ THẮNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 39, text: 'GẦN MỘT THÁNG HÀNH QUÂN', size: 48, max: 20, fill: R_ }, { at: 39, dl: 1.8, text: 'THIẾU LƯƠNG · ỐM ĐAU · KIỆT SỨC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(40, 40, 'endcard2', { l1: 'KHÁNG CHIẾN LẦN 1 · 1258', l2: 'PHẦN 2 · KINH THÀNH BỎ NGỎ' }, { mood: 'lose', hosts: false }),
];
