// Scene plan ep09_dbd1258 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '09', epLabel: 'TRẬN 09 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1257', kicker: 'MÙA THU', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'dbd_city', { ph: [{ at: 2, v: 2.2, to: 2.7 }], labels: [{ at: 2, text: 'NGỤC THĂNG LONG · SỨ GIẢ MÔNG CỔ BỊ GIAM', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'ĐÒI NHÀ TRẦN', size: 48, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'CHO MƯỢN ĐƯỜNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 4, text: 'NHÀ TRẦN TỪ CHỐI', size: 48, max: 20, fill: R_ }, { at: 4, dl: 1.8, text: 'KHỞI ĐẦU MỘT CUỘC CHIẾN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'titlecard', { kicker: 'KHÁNG CHIẾN CHỐNG MÔNG CỔ', big: 'LẦN THỨ NHẤT', bigSize: 90, stakes: false, year: '1258', sub: 'PHẦN 1 · LỜI ĐÒI MƯỢN ĐƯỜNG', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 6, text: 'VÌ SAO MỘT LỜI ĐÒI', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'KÉO THEO CẢ ĐẠO QUÂN?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'ĐẾ QUỐC MÔNG CỔ', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'TỪ THẢO NGUYÊN RA CHÂU Á', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '1253', text: 'QUÂN MÔNG CỔ CHIẾM VƯƠNG QUỐC ĐẠI LÝ · VÂN NAM', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(9, 9, 'hero', { cast: 'ngotluong', expr: 'determined', pose: 'hips', name: 'NGỘT LƯƠNG HỢP THAI', nameAt: 9, sub: 'CON TRAI TỐC BẤT ĐÀI · CÙNG HỐT TẤT LIỆT' }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'NHỮNG NĂM 1250', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'QUYẾT ĐÁNH NƯỚC TỐNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'TỪ VÂN NAM', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'MŨI KIẾM ĐÂM VÀO SƯỜN TỐNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'ĐƯỜNG XUỐNG NAM TRUNG HOA', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'ĐI QUA ĐẤT ĐẠI VIỆT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 13, text: 'ĐẠI VIỆT · NHÀ TRẦN', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'LẬP NGÔI HƠN 30 NĂM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'hero', { cast: 'trantaiong', expr: 'determined', pose: 'hips', name: 'TRẦN THÁI TÔNG', nameAt: 14, sub: 'VUA NHÀ TRẦN · MÙA THU 1257' }, { mood: 'plot' }),
  S(15, 15, 'events', { items: [{ at: 15, year: 'MÙA THU 1257', text: 'NGỘT LƯƠNG HỢP THAI CỬ SỨ SANG THĂNG LONG', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'THEO SỬ VIỆT', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'MƯỢN ĐƯỜNG ĐÁNH ỨNG · QUẾ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 17, text: 'THEO NGHIÊN CỨU MỚI', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'BA THƯ · BA ĐOÀN SỨ BỊ GIAM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 18, text: 'VUA TRẦN KHÔNG CHO', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'QUÂN NGOẠI BANG ĐI QUA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'dbd_city', { ph: [{ at: 19, v: 2.2, to: 2.7 }], labels: [{ at: 19, text: 'GIAM SỨ GIẢ · KHÔNG CHO VỀ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 20, text: 'NHÀ TRẦN', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'CHUẨN BỊ TƯỢNG BINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'events', { items: [{ at: 21, year: 'THÁNG 12/1257', text: 'QUÂN MÔNG CỔ TẬP TRUNG SÁT BIÊN GIỚI', icon: 'drum', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(22, 22, 'triple', { rows: [{ at: 22, a: { icon: 'sword', text: 'KỴ BINH MÔNG CỔ' }, b: { icon: 'sword', text: 'KỴ BINH LÔ LÔ · VÂN NAM' } }] }, { mood: 'scheme' }),
  S(23, 23, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'SỬ VIỆT: KHOẢNG 3 VẠN', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'QUÂN SỐ CÒN TRANH LUẬN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 24, text: 'NGHIÊN CỨU HIỆN ĐẠI', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'ÍT HƠN NHIỀU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'VƯỢT BIÊN GIỚI', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'HAI ĐƯỜNG DỌC SÔNG THAO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'hero', { cast: 'ngotluong', expr: 'determined', pose: 'hips', name: 'TRIỆT TRIỆT ĐÔ', nameAt: 26, sub: 'THEO SỬ VIỆT · ĐỘI TIÊN PHONG' }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'A TRUẬT · CON NGỘT LƯƠNG', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'TIẾP ỨNG · DÒ XÉT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 28, text: 'PHÍA NHÀ TRẦN', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'KHÔNG ĐÓN ĐÁNH QUYẾT LIỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 29, text: 'ĐỂ GIẶC ĐI SÂU', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'ĐÁNH TIÊU HAO DỌC ĐƯỜNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'dbd_city', { ph: [{ at: 30, v: 0, to: 0.7 }], labels: [{ at: 30, text: 'SƠ TÁN DÂN · KHÔNG ĐỂ LỌT LƯƠNG THỰC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 31, text: 'VƯỜN KHÔNG', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'NHÀ TRỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 32, text: 'CHẶN GIẶC MỘT TRẬN', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'ĐỂ BIẾT SỨC GIẶC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'events', { items: [{ at: 33, year: 'BÌNH LỆ NGUYÊN', text: 'BÊN SÔNG CÀ LỒ · VĨNH PHÚC NGÀY NAY', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(34, 34, 'endcard2', { l1: 'KHÁNG CHIẾN LẦN 1 · 1258', l2: 'PHẦN 1 · LỜI ĐÒI MƯỢN ĐƯỜNG' }, { mood: 'lose', hosts: false }),
];
