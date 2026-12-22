// Scene plan ep18_bg1950 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '18', epLabel: 'TRẬN 18 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'bodoibg', label: 'BỘ ĐỘI VIỆT NAM', col: '#f2c14e' }, R: { cast: 'charton', label: 'CHARTON · ĐẠO QUÂN PHÁP', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1950', kicker: 'THÁNG 9', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'bg_hill', { ph: [{ at: 2, v: 0, to: 1 }], labels: [{ at: 2, text: 'ĐÔNG KHÊ · TRẬN MỞ MÀN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'bg_road', { ph: [{ at: 3, v: 2.4, to: 2.5 }], labels: [{ at: 3, text: 'ĐƯỜNG SỐ 4 SẼ BỊ CẮT LÀM ĐÔI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 4, text: 'GIỜ NỔ SÚNG', size: 48, max: 20 }, { at: 4, dl: 1.8, text: 'ĐÃ ĐẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'BIÊN GIỚI', bigSize: 116, stakes: false, year: '1950', sub: 'PHẦN 2 · ĐÔNG KHÊ', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'ĐỒN ĐÔNG KHÊ', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: '2 ĐẠI ĐỘI · KHOẢNG 300 LÍNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'bg_hill', { ph: [{ at: 7, v: 0, to: 1 }], labels: [{ at: 7, text: 'CỨ ĐIỂM TRÊN ĐỒI · NÚI ĐÁ VÔI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'bg_hill', { ph: [{ at: 8, v: 0.4, to: 1.2 }], labels: [{ at: 8, text: '16.9 · 5 GIỜ SÁNG · NỔ SÚNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(9, 9, 'triple', { rows: [{ at: 9, a: { icon: 'flag', text: 'TRUNG ĐOÀN 174' }, b: { icon: 'flag', text: 'TRUNG ĐOÀN 209' } }] }, { mood: 'scheme' }),
  S(10, 10, 'bg_hill', { ph: [{ at: 10, v: 1.2, to: 2.4 }], labels: [{ at: 10, text: 'PHÁO · BỘ BINH XUNG PHONG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(11, 11, 'bg_hill', { ph: [{ at: 11, v: 2.4, to: 3.1 }], labels: [{ at: 11, text: 'KHÔNG QUÂN KHÔNG CỨU NỔI ĐỒN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(12, 12, 'bg_hill', { ph: [{ at: 12, v: 3.1, to: 4 }], labels: [{ at: 12, text: '18.9 · ĐÔNG KHÊ THẤT THỦ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'CHỈ SỐ ÍT LÍNH', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'THOÁT VÀO RỪNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'bg_road', { ph: [{ at: 14, v: 2.5, to: 3.9 }], labels: [{ at: 14, text: 'ĐƯỜNG SỐ 4 BỊ CẮT LÀM ĐÔI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(15, 15, 'bg_road', { ph: [{ at: 15, v: 2.4, to: 3 }], labels: [{ at: 15, text: 'ĐÔNG KHÊ MẤT · ĐỨT LIÊN LẠC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'triple', { rows: [{ at: 16, a: { icon: 'map', text: 'CAO BẰNG · PHÍA BẮC' }, b: { icon: 'map', text: 'THẤT KHÊ · PHÍA NAM' } }] }, { mood: 'scheme' }),
  S(17, 17, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'CAO BẰNG', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'KHÔNG CÒN ĐƯỜNG LUI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'GIỮ CAO BẰNG', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'CHỈ CÒN LÀ CANH BẠC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'bg_road', { ph: [{ at: 19, v: 3.4, to: 4 }], labels: [{ at: 19, text: 'PHÁP QUYẾT ĐỊNH RÚT KHỎI CAO BẰNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'HÀNH QUÂN KÉP', size: 48, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'triple', { rows: [{ at: 21, a: { icon: 'target', text: 'TỪ CAO BẰNG XUỐNG' }, b: { icon: 'target', text: 'TỪ THẤT KHÊ LÊN' } }] }, { mood: 'scheme' }),
  S(22, 22, 'bg_road', { ph: [{ at: 22, v: 4, to: 5 }], labels: [{ at: 22, text: 'HẸN GẶP NHAU Ở ĐÔNG KHÊ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'ĐIỂM HẸN', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'LÀ NƠI VỪA THẤT THỦ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'hero', { cast: 'charton', expr: 'determined', pose: 'hips', name: 'CHARTON', nameAt: 24, sub: 'ĐẠO QUÂN CAO BẰNG' }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'LỆNH PHÁ BỎ', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'PHÁO VÀ XE NẶNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'VẪN MANG THEO', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'XE PHÁO TRÊN ĐƯỜNG HẸP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'KHOẢNG 500 DÂN', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'ĐI CÙNG ĐOÀN QUÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'bg_road', { ph: [{ at: 28, v: 4, to: 5.2 }], labels: [{ at: 28, text: 'ĐOÀN QUÂN NẶNG NỀ · ĐI RẤT CHẬM', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'THÁI NGUYÊN', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'HÀNH QUÂN ĐÁNH LẠC HƯỚNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'CHE VIỆC RÚT', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'KHỎI CAO BẰNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'KÉO SỰ CHÚ Ý', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'RA XA ĐƯỜNG SỐ 4', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'LE PAGE', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'ĐẠO QUÂN TỪ THẤT KHÊ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'bg_road', { ph: [{ at: 33, v: 4, to: 5 }], labels: [{ at: 33, text: 'ĐÊM 30.9 · LE PAGE RỜI THẤT KHÊ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'bg_road', { ph: [{ at: 34, v: 4.8, to: 5.6 }], labels: [{ at: 34, text: 'ĐỊNH CHIẾM LẠI ĐÔNG KHÊ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 35, text: 'VIỆC ẤY KHÔNG THÀNH', size: 48, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(36, 36, 'bg_road', { ph: [{ at: 36, v: 5.4, to: 6 }], labels: [{ at: 36, text: 'NGÀY 2 THÁNG 10 · GIAO CHIẾN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(37, 37, 'bg_road', { ph: [{ at: 37, v: 5.6, to: 6.6 }], labels: [{ at: 37, text: 'LE PAGE BỊ CHẶN LẠI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(38, 38, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 38, text: 'HỘI QUÂN', size: 48, max: 20, fill: R_ }, { at: 38, dl: 1.8, text: 'VỠ NGAY BƯỚC ĐẦU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(39, 39, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 39, text: 'ĐƯỜNG SỐ 4', size: 48, max: 20, fill: R_ }, { at: 39, dl: 1.8, text: 'TỪ MẠCH SỐNG THÀNH CÁI BẪY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(40, 40, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 40, text: 'HAI ĐẠO QUÂN', size: 48, max: 20, fill: R_ }, { at: 40, dl: 1.8, text: 'MỘT BỊ CHẶN · MỘT NẶNG NỀ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(41, 41, 'endcard2', { l1: 'PHẦN SAU', l2: 'CỐC XÁ · HAI ĐẠO QUÂN GẶP NHAU' }, { mood: 'lose', hosts: false }),
];
