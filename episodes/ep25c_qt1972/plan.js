// Scene plan ep25_qt1972 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '25', epLabel: 'TRẬN 25 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'bodoiqt', label: 'BỘ ĐỘI THÀNH CỔ', col: '#f2c14e' }, R: { cast: 'tqlcsg', label: 'THỦY QUÂN LỤC CHIẾN', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1972', kicker: '28 THÁNG 6', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'qt_citadel', { ph: [{ at: 2, v: 0, to: 0.8 }], labels: [{ at: 2, text: 'ĐÀ TIẾN CỦA TA DỪNG Ở MỸ CHÁNH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'SÀI GÒN QUYẾT LẤY LẠI', size: 48, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'TỈNH ĐÃ MẤT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 4, text: 'HƠN HAI THÁNG', size: 48, max: 20, fill: R_ }, { at: 4, dl: 1.8, text: 'MỚI ĐÁNH VÀO THÀNH CỔ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'LAM SƠN 72', bigSize: 104, stakes: false, year: '1972', sub: 'PHẦN 2 · PHẢN CÔNG LAM SƠN 72', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: 'GIỮA THÁNG 6.1972', text: 'THIỆU QUYẾT ĐỊNH TÁI CHIẾM QUẢNG TRỊ', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'MẬT DANH', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'LAM SƠN 72', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'NGÔ QUANG TRƯỞNG', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'TƯ LỆNH QUÂN ĐOÀN 1', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'SƯ ĐOÀN DÙ · TQLC', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'LỰC LƯỢNG TỔNG TRỪ BỊ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'MỸ YỂM TRỢ', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'KỂ CẢ B-52', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'events', { items: [{ at: 11, year: '27.6.1972', text: 'MỸ DÀN CẢNH ĐỔ BỘ GIẢ GẦN CỬA VIỆT', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'Ý ÔNG TRƯỞNG', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'VÒNG QUA THỊ XÃ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'ÔNG THIỆU RA LỆNH', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'CHIẾM THỊ XÃ TRƯỚC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'events', { items: [{ at: 14, year: '7.7.1972', text: 'SƯ ĐOÀN DÙ TỚI NGOẠI Ô THỊ XÃ', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'THỊ XÃ QUẢNG TRỊ', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'BIỂU TƯỢNG PHẢI CHIẾM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'events', { items: [{ at: 16, year: '11.7.1972', text: 'TQLC ĐỔ XUỐNG ĐÔNG BẮC THỊ XÃ', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'MỤC TIÊU', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'CẮT ĐƯỜNG 560 TIẾP TẾ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'qt_citadel', { ph: [{ at: 18, v: 0.8, to: 1.6 }], labels: [{ at: 18, text: 'BA TRỰC THĂNG BỊ BẮN RƠI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(19, 19, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'SAU VÀI NGÀY', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'ĐƯỜNG 560 BỊ CHẶN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 20, text: 'PHÍA TA', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'VẪN GIỮ LIÊN LẠC ĐƯỜNG SÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 21, text: 'MỤC TIÊU CUỐI', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'TÒA THÀNH BÊN SÔNG THẠCH HÃN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: '1809', text: 'GIA LONG DỜI THÀNH VỀ THẠCH HÃN', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(23, 23, 'events', { items: [{ at: 23, year: '1837', text: 'MINH MẠNG XÂY LẠI BẰNG GẠCH', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(24, 24, 'qt_citadel', { ph: [{ at: 24, v: 0, to: 0.5 }], labels: [{ at: 24, text: 'HÌNH VUÔNG · BỐN CỔNG · HÀO NƯỚC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'qt_citadel', { ph: [{ at: 25, v: 1, to: 2 }], labels: [{ at: 25, text: 'SƯ ĐOÀN DÙ BỊ CHẶN Ở NGOẠI Ô', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(26, 26, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 26, text: 'TIẾP TẾ CỦA TA', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'CHUYỂN QUA SÔNG THẠCH HÃN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'events', { items: [{ at: 27, year: '15.7.1972', text: 'CẤM KHÔNG KÍCH TRONG THỊ XÃ', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'Ý ÔNG THIỆU', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'TỰ CHIẾM LẠI THỊ XÃ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'LỆNH CẤM', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'LÀM TIẾN CÔNG CHẬM LẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'events', { items: [{ at: 30, year: '27.7.1972', text: 'TQLC THAY SƯ ĐOÀN DÙ', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(31, 31, 'qt_citadel', { ph: [{ at: 31, v: 2, to: 3 }], labels: [{ at: 31, text: 'GIAO TRANH TỪNG NHÀ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(32, 32, 'events', { items: [{ at: 32, year: '3.8.1972', text: 'ĐỢT TIẾN CÔNG SA LẦY · BÃI LỆNH CẤM', icon: 'hourglass', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 33, text: 'PHẦN LỚN THỊ XÃ', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'VẪN TRONG TAY TA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'events', { items: [{ at: 34, year: '8.9.1972', text: 'BIỆT ĐỘNG QUÂN THAY LỮ ĐOÀN TQLC', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(35, 35, 'events', { items: [{ at: 35, year: '9.9.1972', text: 'HẠM ĐỘI 7 DÀN CẢNH ĐỔ BỘ GIẢ', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(36, 36, 'qt_citadel', { ph: [{ at: 36, v: 3, to: 4 }], labels: [{ at: 36, text: 'TQLC TẤN CÔNG CUỐI CÙNG VÀO THÀNH CỔ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(37, 37, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 37, text: 'PHẦN SAU', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'THÀNH CỔ NHÌN TỪ BÊN TRONG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'endcard2', { l1: 'THÀNH CỔ QUẢNG TRỊ', l2: 'THÁNG 6 ĐẾN THÁNG 9 NĂM 1972' }, { mood: 'lose', hosts: false }),
];
