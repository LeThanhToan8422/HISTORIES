// Scene plan ep09_dbd1258 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '09', epLabel: 'TRẬN 09 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1258', kicker: 'ĐÊM 28 RẠNG 29 THÁNG 1', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'dbd_camp', { ph: [{ at: 2, v: 0.7, to: 1.5 }], labels: [{ at: 2, text: 'THUYỀN TRẦN NGƯỢC SÔNG HỒNG LẶNG LẼ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 3, text: 'PHÍA TRƯỚC', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'BẾN ĐÔNG BỘ ĐẦU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'dbd_camp', { ph: [{ at: 4, v: 0, to: 0.7 }], labels: [{ at: 4, text: 'QUÂN GIẶC THIẾU ĂN · MỆT MỎI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'titlecard', { kicker: 'ĐÔNG BỘ ĐẦU', big: '1258', bigSize: 100, stakes: false, year: '29/1', sub: 'PHẦN 3 · ĐÊM PHẢN CÔNG', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 6, text: 'HỌ KHÔNG BIẾT', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'ĐÒN ĐÁNH ĐANG ĐẾN GẦN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'PHẦN TRƯỚC', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'GIẶC VÀO KINH THÀNH BỎ NGỎ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'hero', { cast: 'ngotluong', expr: 'determined', pose: 'hips', name: 'NGỘT LƯƠNG HỢP THAI', nameAt: 8, sub: 'KHÔNG ĐÓNG TRONG THÀNH' }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'ĐƯA QUÂN RA', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'BẾN ĐÔNG BỘ ĐẦU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 10, text: 'BẾN THỦY QUÂN', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'CỦA NHÀ TRẦN · SÁT KINH THÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'dbd_camp', { ph: [{ at: 11, v: 0, to: 0.7 }], labels: [{ at: 11, text: 'LỀU DA · BA TUYẾN CANH GÁC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'TOÁN KỴ BINH NHỎ', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'LÙNG SỤC · CƯỚP LƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 13, text: 'CỔ SỞ · THEO HÀ VĂN TẤN', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'DÂN ĐÁNH TAN TOÁN CƯỚP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 14, text: 'QUÂN TRẦN VÂY CHẶT', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'THĂNG LONG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 15, text: 'THỜI CƠ', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'PHẢN CÔNG ĐÃ ĐẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'hero', { cast: 'trantaiong', expr: 'determined', pose: 'hips', name: 'TRẦN THÁI TÔNG', nameAt: 16, sub: 'CÙNG THÁI TỬ HOẢNG · THEO SỬ VIỆT' }, { mood: 'plot' }),
  S(17, 17, 'events', { items: [{ at: 17, year: '28 RẠNG 29.1', text: '24 THÁNG CHẠP NĂM ĐINH TỴ', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(18, 18, 'dbd_camp', { ph: [{ at: 18, v: 0.7, to: 1.9 }], labels: [{ at: 18, text: 'TIỀN QUÂN ÁP SÁT · GIẶC KHÔNG HAY BIẾT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'dbd_camp', { ph: [{ at: 19, v: 1.9, to: 3.2 }], labels: [{ at: 19, text: 'TẬP KÍCH THẲNG VÀO DOANH TRẠI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(20, 20, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'GIẶC HỖN LOẠN', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'KHÔNG KỊP MẶC GIÁP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'ĐẾN SÁNG', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'THIỆT HẠI NẶNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'dbd_camp', { ph: [{ at: 22, v: 3.4, to: 5.0 }], labels: [{ at: 22, text: 'MỞ ĐƯỜNG MÁU · RÚT VỀ BẠCH HẠC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'events', { items: [{ at: 23, year: 'SÁNG 29.1', text: 'VUA CÙNG TƯỚNG SĨ TIẾN VÀO KINH THÀNH', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 24, text: 'THĂNG LONG', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'ĐƯỢC LẤY LẠI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 25, text: 'GIẶC CHIẾM THÀNH', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'KHOẢNG 9 NGÀY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'TRÊN ĐƯỜNG RÚT', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'GIẶC KHÔNG ĐƯỢC YÊN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 27, text: 'BẠCH HẠC · SƠN VI', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'PHÙNG LỘC HỘ ĐÁNH CHẶN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 28, text: 'QUY HÓA', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'HÀ BỔNG CÙNG DÂN PHỤC KÍCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 29, text: 'SỬ VIỆT', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'CHIẾN THẮNG LẦN THỨ NHẤT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 30, text: 'NGHIÊN CỨU HIỆN ĐẠI', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'CÓ CÁCH NHÌN KHÁC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'THEO NGUYÊN SỬ', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'RÚT ĐỂ ĐÁNH TỐNG Ở QUẢNG TÂY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'HỌ KHÔNG NHẮC', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'TRẬN ĐÔNG BỘ ĐẦU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 33, text: 'ĐIỀU CHẮC CHẮN', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'GIẶC RỜI THĂNG LONG · TRẦN CÒN ĐẤT NƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 34, text: 'NHÀ TRẦN SAI SỨ', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'QUAN HỆ TRIỀU CỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 35, text: 'TRONG NĂM 1258', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'THÁI TỬ HOẢNG NỐI NGÔI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 36, text: 'LUI ĐỂ GIỮ SỨC', size: 48, max: 20 }, { at: 36, dl: 1.8, text: 'ĐÁNH KHI GIẶC ĐÃ MỎI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'events', { items: [{ at: 37, year: '1285 · 1288', text: 'NGUYÊN MÔNG TRỞ LẠI · NHÀ TRẦN DÙNG ĐÚNG CÁCH ẤY', icon: 'ship', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(38, 38, 'endcard2', { l1: 'ĐÔNG BỘ ĐẦU 1258', l2: 'THEO SỬ VIỆT · LUI GIỮ SỨC · ĐÁNH GIÀNH LẠI KINH THÀNH' }, { mood: 'lose', hosts: false }),
];
