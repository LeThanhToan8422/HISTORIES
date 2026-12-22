// Scene plan ep25_qt1972 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '25', epLabel: 'TRẬN 25 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1972', kicker: '30 THÁNG 3', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'qt_citadel', { ph: [{ at: 2, v: 0, to: 0.8 }], labels: [{ at: 2, text: 'QUẢNG TRỊ · CHỈ HƠN MỘT THÁNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'QUẢNG TRỊ', bigSize: 104, stakes: false, year: '1972', sub: 'PHẦN 1 · MÙA XUÂN TIẾN CÔNG', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'events', { items: [{ at: 4, year: '20.7.1954', text: 'HIỆP ĐỊNH GENÈVE', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 5, text: 'QUẢNG TRỊ', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'SÁT GIỚI TUYẾN · SÔNG BẾN HẢI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 6, text: 'TỪ NĂM 1971', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'TIẾN CÔNG CHIẾN LƯỢC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 7, text: 'HƯỚNG CHÍNH BAN ĐẦU', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'ĐÔNG NAM BỘ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'events', { items: [{ at: 8, year: 'THÁNG 3.1972', text: 'HƯỚNG CHÍNH CHUYỂN RA TRỊ THIÊN', icon: 'map', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 9, text: 'TRỊ THIÊN', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'SÁT HẬU PHƯƠNG MIỀN BẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 10, text: 'LÊ TRỌNG TẤN · TƯ LỆNH', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'LÊ QUANG ĐẠO · CHÍNH ỦY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'SÀI GÒN', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'KHÔNG ĐOÁN RA HƯỚNG CHÍNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'SƯ ĐOÀN 3', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'ĐANG LUÂN PHIÊN ĐÓNG QUÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'events', { items: [{ at: 13, year: '30.3.1972', text: 'PHÁO BINH MỞ MÀN CHIẾN DỊCH', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(14, 14, 'events', { items: [{ at: 14, year: '2.4.1972', text: 'CĂN CỨ CARROLL BỊ BAO VÂY', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'TRUNG ĐOÀN 56 ĐẦU HÀNG', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'TRUNG TÁ PHẠM VĂN ĐÍNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'MẤT CARROLL', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'PHÒNG TUYẾN PHÍA TÂY VỠ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'CĂN CỨ MAI LỘC', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'CŨNG MẤT NGAY SAU ĐÓ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'events', { items: [{ at: 18, year: 'ĐẦU THÁNG 4', text: 'GIO LINH · CAM LỘ ĐƯỢC GIẢI PHÓNG', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'MỸ YỂM TRỢ', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'KỂ CẢ B-52', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 20, text: 'ĐỒNG THỜI', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'TÂY NGUYÊN · ĐÔNG NAM BỘ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'qt_citadel', { ph: [{ at: 21, v: 0.4, to: 1.2 }], labels: [{ at: 21, text: 'SỨC NẶNG DỒN VỀ QUẢNG TRỊ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'events', { items: [{ at: 22, year: '28.4.1972', text: 'LÀM CHỦ HOÀN TOÀN KHU VỰC ĐÔNG HÀ', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 23, text: 'TIẾN VỀ ÁI TỬ', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'CỬA NGÕ THỊ XÃ QUẢNG TRỊ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '1.5.1972', text: 'RÚT KHỎI THỊ XÃ QUẢNG TRỊ', icon: 'hourglass', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'QUÂN SÀI GÒN LÙI', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'VỀ TUYẾN SÔNG MỸ CHÁNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'qt_citadel', { ph: [{ at: 26, v: 0, to: 0.8 }], labels: [{ at: 26, text: 'THÀNH CỔ VỀ TAY GIẢI PHÓNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'events', { items: [{ at: 27, year: 'ĐẦU THÁNG 5', text: 'GIẢI PHÓNG TỈNH · TRỪ HẢI LĂNG', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 28, text: 'NGUỒN VIỆT NAM GHI', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'NGÀY 1 HOẶC 2 THÁNG 5', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 29, text: 'TỈNH ĐẦU TIÊN', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'ĐƯỢC GIẢI PHÓNG GẦN TRỌN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'SÀI GÒN', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'THAY CHỈ HUY QUÂN ĐOÀN 1', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'NGÔ QUANG TRƯỞNG', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'LÊN THAY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'SƯ ĐOÀN DÙ · TQLC', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'LẬP TUYẾN PHÒNG THỦ MỚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 33, text: 'CUỐI THÁNG 6', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'TUYẾN MỸ CHÁNH CHẶN ĐÀ TIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 34, text: 'PHÍA TA', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'GIỮ VÙNG ĐÃ GIẢI PHÓNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'qt_citadel', { ph: [{ at: 35, v: 1, to: 2.4 }], labels: [{ at: 35, text: 'PHẦN SAU · PHẢN CÔNG LAM SƠN 72', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(36, 36, 'endcard2', { l1: 'QUẢNG TRỊ 1972', l2: 'MÙA XUÂN ĐỔI CHỦ GẦN CẢ MỘT TỈNH' }, { mood: 'lose', hosts: false }),
];
