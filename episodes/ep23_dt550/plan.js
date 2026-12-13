// Scene plan ep23_dt550 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '23', epLabel: 'TRẬN 23 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'trieuquangphuc', label: 'TRIỆU QUANG PHỤC', col: '#f2c14e' }, R: { cast: 'tranbatien', label: 'TRẦN BÁ TIÊN', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: 'THẾ KỶ VI', kicker: 'ĐẦM DẠ TRẠCH', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'dt_marsh', { ph: [{ at: 2, v: 0, to: 0.8 }], labels: [{ at: 2, text: 'BAN NGÀY · KHÔNG MỘT LÀN KHÓI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'dt_marsh', { ph: [{ at: 3, v: 1.4, to: 3.2 }], labels: [{ at: 3, text: 'BAN ĐÊM · THUYỀN ĐỘC MỘC ĐÁNH ÚP', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(4, 4, 'titlecard', { kicker: 'CUỘC CHIẾN CỦA', big: 'TRIỆU QUANG PHỤC', bigSize: 80, stakes: false, year: 'VI', sub: 'PHẦN 1 · CHỐNG QUÂN LƯƠNG', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 5, text: 'VÌ SAO PHẢI TRỐN VÀO ĐẦM?', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'BẮT ĐẦU TỪ MỘT VỊ VUA VỪA DỰNG NƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 6, text: 'NHỮNG NĂM 540 · LÝ BÍ NỔI DẬY', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'ĐUỔI THỨ SỬ TIÊU TƯ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 7, text: 'TRƯỚC ĐÓ', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'TỪNG LÀM QUAN CHO NHÀ LƯƠNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 8, text: 'TRIỆU TÚC · NGƯỜI CHU DIÊN', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'CÙNG CON LÀ TRIỆU QUANG PHỤC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '544', text: 'XƯNG ĐẾ · NIÊN HIỆU THIÊN ĐỨC', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 10, text: 'TÊN NƯỚC', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'VẠN XUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 11, text: 'LÝ NAM ĐẾ', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'SỬ GỌI ÔNG NHƯ VẬY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'NHÀ LƯƠNG', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'KHÔNG CHỊU BỎ QUA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'events', { items: [{ at: 13, year: '545', text: 'QUÂN LƯƠNG KÉO SANG · DƯƠNG PHIÊU CHỈ HUY', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'TRẦN BÁ TIÊN', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'TƯ MÃ · ĐI TIÊN PHONG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'CHU DIÊN', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'LÝ NAM ĐẾ ĐEM 3 VẠN QUÂN · THẤT BẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'CỬA SÔNG TÔ LỊCH', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'QUÂN ÔNG LẠI THUA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 17, text: 'LUI VỀ GIỮ', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'THÀNH GIA NINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'events', { items: [{ at: 18, year: '1.546', text: 'TRẦN BÁ TIÊN HẠ THÀNH GIA NINH', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'CHẠY VÀO VÙNG NGƯỜI LẠO', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'Ở TÂN XƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'events', { items: [{ at: 20, year: 'THÁNG 8', text: 'HAI VẠN QUÂN ĐÓNG Ở HỒ ĐIỂN TRIỆT', icon: 'ship', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 21, text: 'THUYỀN ĐẬU NHIỀU TRÊN MẶT HỒ', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'QUÂN LƯƠNG KHÔNG DÁM VÀO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'ĐÊM ĐÓ · NƯỚC DÂNG 7 THƯỚC', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'ĐỔ VÀO HỒ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'TRẦN BÁ TIÊN', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'TIẾN QUÂN THEO DÒNG NƯỚC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'QUÂN VẠN XUÂN', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'KHÔNG KỊP PHÒNG BỊ · TAN VỠ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 25, text: 'LÝ NAM ĐẾ', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'LUI VÀO ĐỘNG KHUẤT LÃO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'hero', { cast: 'trieuquangphuc', expr: 'determined', pose: 'hips', name: 'TRIỆU QUANG PHỤC', nameAt: 26, sub: 'ĐƯỢC GIAO VIỆC GIỮ NƯỚC' }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 27, text: 'THUỘC ĐƯỜNG ĐI LỐI LẠI', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'Ở CHÍNH QUÊ MÌNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'dt_marsh', { ph: [{ at: 28, v: 0, to: 0.8 }], labels: [{ at: 28, text: 'HƠN 2 VẠN NGƯỜI LUI VÀO ĐẦM DẠ TRẠCH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 29, text: 'THEO TOÀN THƯ', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'ĐẦM RỘNG MÊNH MÔNG · KHÔNG AI BIẾT CHU VI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'dt_marsh', { ph: [{ at: 30, v: 0, to: 0.8 }], labels: [{ at: 30, text: 'GIỮA ĐẦM CÓ NỀN ĐẤT CAO', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 31, text: 'BÙN LẦY · LAU SẬY', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'CHỈ ĐI ĐƯỢC BẰNG THUYỀN ĐỘC MỘC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'QUÂN LƯƠNG', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'KHÔNG CÓ ĐƯỜNG VÀO ĐẦM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'dt_marsh', { ph: [{ at: 33, v: 0, to: 1 }], labels: [{ at: 33, text: 'BAN NGÀY · KHÔNG KHÓI LỬA, KHÔNG DẤU NGƯỜI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'dt_marsh', { ph: [{ at: 34, v: 1.4, to: 3.4 }], labels: [{ at: 34, text: 'BAN ĐÊM · CHÈO RA ĐÁNH DOANH TRẠI LƯƠNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(35, 35, 'dt_marsh', { ph: [{ at: 35, v: 3.4, to: 5 }], labels: [{ at: 35, text: 'QUÂN LƯƠNG BỊ ĐÁNH LIÊN TỤC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(36, 36, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 36, text: 'CHUẨN BỊ LƯƠNG THỰC', size: 48, max: 20 }, { at: 36, dl: 1.8, text: 'CẦM CỰ LÂU DÀI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 37, text: 'TRẦN BÁ TIÊN ĐÁNH NHIỀU LẦN', size: 48, max: 20, fill: R_ }, { at: 37, dl: 1.8, text: 'KHÔNG CHIẾM ĐƯỢC ĐẦM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(38, 38, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 38, text: 'TÍNH VÂY LÂU NGÀY', size: 48, max: 20, fill: R_ }, { at: 38, dl: 1.8, text: 'CHỜ QUÂN TRONG ĐẦM HẾT LƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(39, 39, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 39, text: 'DẠ TRẠCH VƯƠNG', size: 48, max: 20 }, { at: 39, dl: 1.8, text: 'NGƯỜI DÂN GỌI ÔNG NHƯ VẬY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(40, 40, 'events', { items: [{ at: 40, year: '548', text: 'LÝ NAM ĐẾ QUA ĐỜI TRONG ĐỘNG · VÌ BỆNH', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(41, 41, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 41, text: 'TRIỆU VIỆT VƯƠNG', size: 48, max: 20 }, { at: 41, dl: 1.8, text: 'THEO TOÀN THƯ · XƯNG VƯƠNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(42, 42, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 42, text: 'ĐẦM LẦY · THUYỀN ĐỘC MỘC', size: 48, max: 20 }, { at: 42, dl: 1.8, text: 'VÀ BÓNG ĐÊM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(43, 43, 'endcard2', { l1: 'DẠ TRẠCH · PHẦN 1', l2: 'ĐẦM LẦY VÀ BÓNG ĐÊM' }, { mood: 'lose', hosts: false }),
];
