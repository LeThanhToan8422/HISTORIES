// Scene plan ep24_ab1963 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '24', epLabel: 'TRẬN 24 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'qgpnambo', label: 'QUÂN GIẢI PHÓNG', col: '#f2c14e' }, R: { cast: 'covanmy', label: 'CỐ VẤN MỸ', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1963', kicker: 'SAU TRẬN ẤP BẮC', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'MỘT TRẬN ĐÁNH', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'HAI CÁCH KỂ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'ab_field', { ph: [{ at: 3, v: 4.2, to: 5 }], labels: [{ at: 3, text: 'SAU TIẾNG SÚNG · ẤP BẮC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN', big: 'ẤP BẮC', bigSize: 120, stakes: false, year: '1963', sub: 'PHẦN 3 · MỘT TRẬN, HAI CÁCH KỂ', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 5, text: 'BÁO CHÍ · CỐ VẤN MỸ', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'PHONG TRÀO LAN RA MIỀN NAM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'SÁNG HÔM SAU', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'PHÓNG VIÊN MỸ ĐẾN ẤP BẮC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'NEIL SHEEHAN', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'HÃNG UPI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'ab_field', { ph: [{ at: 8, v: 3, to: 4 }], labels: [{ at: 8, text: 'TRỰC THĂNG HƯ HỎNG · LÊN BÁO CHÍ THẾ GIỚI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(9, 9, 'hero', { cast: 'covanmy', expr: 'determined', pose: 'hips', name: 'JOHN PAUL VANN', nameAt: 9, sub: 'CỐ VẤN MỸ · CHỈ TRÍCH QUÂN SÀI GÒN' }, { mood: 'plot' }),
  S(10, 10, 'triple', { rows: [{ at: 10, a: { icon: 'scroll', text: 'SHEEHAN · UPI' }, b: { icon: 'scroll', text: 'HALBERSTAM · NY TIMES' } }] }, { mood: 'scheme' }),
  S(11, 11, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'KHOẢNG CÁCH', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'BÁO CÁO CHÍNH THỨC · THỰC TẾ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'HÌNH ẢNH LẠC QUAN', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'BỊ LÀM LUNG LAY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'TƯỚNG HARKINS', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'MACV · ĐÂY LÀ THÀNH CÔNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'LÝ DO', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'QUÂN SÀI GÒN CHIẾM LẠI KHU ẤP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'VANN', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'ĐÂY LÀ THẤT BẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'VANN BỰC BỘI', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'QUÂN GIẢI PHÓNG ĐÃ RÚT ĐƯỢC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'MARK MOYAR', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'VANN KỂ LẠI MỘT CHIỀU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'CHE ĐI SAI SÓT', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'CỦA CHÍNH PHÍA MỸ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 19, text: 'GIỚI SỬ HỌC', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'VẪN TRANH LUẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 20, text: 'SỐ LIỆU', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'QUÂN · THƯƠNG VONG CHÊNH LỆCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 21, text: 'CHƯA THỂ', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'KẾT LUẬN CHẮC CHẮN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: '3.1963', text: 'VANN KẾT THÚC NHIỆM KỲ', icon: 'hourglass', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'MÙA HÈ 1963', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'VANN RỜI QUÂN NGŨ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'THÁNG 3/1965', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'TRỞ LẠI VIỆT NAM · DÂN SỰ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'events', { items: [{ at: 25, year: '9.6.1972', text: 'VANN CHẾT TRONG VỤ RƠI TRỰC THĂNG', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'NĂM 1988', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'A BRIGHT SHINING LIE', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 27, text: 'GIẢI PULITZER', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'NĂM 1989', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'ẤP BẮC', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'MỘT CHƯƠNG QUAN TRỌNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 29, text: 'SỬ LIỆU VIỆT NAM', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'NHẤN MẠNH MỘT ĐIỀU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 30, text: 'QUY MÔ TƯƠNG ĐỐI LỚN', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'SO VỚI CÁC TRẬN TRƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 31, text: 'TRỤ LẠI THẮNG', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'Ở ĐỒNG BẰNG SÔNG NƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 32, text: 'THEO SỬ LIỆU VN', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'ĐỐI THỦ ĐÔNG HƠN NHIỀU LẦN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'triple', { rows: [{ at: 33, a: { icon: 'target', text: 'TRỰC THĂNG VẬN' }, b: { icon: 'target', text: 'THIẾT XA VẬN' } }] }, { mood: 'scheme' }),
  S(34, 34, 'ab_field', { ph: [{ at: 34, v: 4.2, to: 5 }], labels: [{ at: 34, text: 'TINH THẦN · UY TÍN QUÂN GIẢI PHÓNG TĂNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 35, text: 'THI ĐUA ẤP BẮC', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'GIẾT GIẶC LẬP CÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 36, text: 'ĐÁNH MÁY BAY LÊN THẲNG', size: 48, max: 20 }, { at: 36, dl: 1.8, text: 'VÀ XE M113', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 37, text: 'TIỂU ĐOÀN ẤP BẮC', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'ĐƠN VỊ MỸ THO · SỬ LIỆU VN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 38, text: 'CHÍNH QUYỀN SÀI GÒN', size: 48, max: 20, fill: R_ }, { at: 38, dl: 1.8, text: 'BỊ SỨC ÉP LỚN HƠN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(39, 39, 'events', { items: [{ at: 39, year: '11.1963', text: 'DIỆM BỊ LẬT ĐỔ', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(40, 40, 'events', { items: [{ at: 40, year: '8.3.1965', text: 'LÍNH THỦY ĐÁNH BỘ MỸ Ở ĐÀ NẴNG', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(41, 41, 'endcard2', { l1: 'ẤP BẮC 1963', l2: 'MỘT TRẬN ĐÁNH, HAI CÁCH KỂ' }, { mood: 'lose', hosts: false }),
];
