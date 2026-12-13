// Scene plan ep24_ab1963 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '24', epLabel: 'TRẬN 24 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '2.1.1963', kicker: 'ẤP BẮC · ĐỊNH TƯỜNG', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'KẾ HOẠCH BẮT ĐẦU', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'CHỈ CÓ 10 TRỰC THĂNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN', big: 'ẤP BẮC', bigSize: 120, stakes: false, year: '1963', sub: 'PHẦN 2 · MỘT NGÀY TRÊN CÁNH ĐỒNG', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'ab_field', { ph: [{ at: 4, v: 0, to: 1 }], labels: [{ at: 4, text: 'TRƯỚC BÌNH MINH · NGHE TIẾNG XE, TÀU', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'ab_field', { ph: [{ at: 5, v: 0, to: 1 }], labels: [{ at: 5, text: 'VÀO CÔNG SỰ DỌC BỜ RUỘNG, HÀNG CÂY', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '7:30', text: 'BẢO AN TỪ PHÍA NAM CHẠM ĐẦU ẤP', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'ĐẠI ĐỘI TRƯỞNG', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'BỊ BẮN CHẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'SƯƠNG MÙ', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'ĐỔ QUÂN PHÍA BẮC CHẬM ĐẾN 9:30', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'ab_field', { ph: [{ at: 9, v: 1, to: 2 }], labels: [{ at: 9, text: 'XÓM TÂN THỚI · BỘ BINH BỊ CHẶN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'hero', { cast: 'covanmy', expr: 'determined', pose: 'hips', name: 'JOHN PAUL VANN', nameAt: 10, sub: 'THEO DÕI BẰNG MÁY BAY L-19' }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 11, text: 'GIỮ IM LẶNG', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'GIỮ BÍ MẬT TRẬN ĐỊA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'events', { items: [{ at: 12, year: '10:20', text: 'TRỰC THĂNG CHUYẾN THỨ TƯ HẠ CÁNH', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'XUỐNG GẦN HƠN', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'SO VỚI KẾ HOẠCH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'ab_field', { ph: [{ at: 14, v: 2.3, to: 3.2 }], labels: [{ at: 14, text: 'SÚNG MÁY NỔ TỪ CÔNG SỰ · 4 CHIẾC TRÚNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'MỘT CHIẾC XUỐNG CỨU', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'TỔ LÁI CŨNG BỊ BẮN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'TRỰC THĂNG VŨ TRANG', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'KHÔNG DẬP ĐƯỢC HỎA LỰC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'ab_field', { ph: [{ at: 17, v: 3, to: 4 }], labels: [{ at: 17, text: 'KHOẢNG 5 TRỰC THĂNG BỊ BẮN RƠI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(18, 18, 'banner', { icon: 'drum', glow: H.red, edge: H.red, lines: [{ at: 18, text: '13 XE M113', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'DỪNG Ở CON KÊNH CUỐI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'ĐẠI ÚY BÁ', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'NGẠI ĐƯA XE NẶNG VƯỢT KÊNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'VANN DỌA', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'MỚI CHỊU TIẾN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'events', { items: [{ at: 21, year: '13:30', text: 'XE M113 LĂN VÀO ĐỒNG LÚA', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(22, 22, 'ab_field', { ph: [{ at: 22, v: 1, to: 2.3 }], labels: [{ at: 22, text: 'XẠ THỦ HỞ NỬA NGƯỜI TRÊN NÓC XE', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'ĐẠI ÚY BÁ BỊ HẤT NGẤT', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'BỘ BINH KHÔNG XUỐNG XE', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'hero', { cast: 'qgpnambo', expr: 'determined', pose: 'hips', name: 'QUÂN GIẢI PHÓNG', nameAt: 24, sub: 'KHÔNG CÓ VŨ KHÍ CHỐNG TĂNG' }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 25, text: 'XE BỌC THÉP', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'ĐỢT XUNG KÍCH BỊ CHẶN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'VANN ĐỀ NGHỊ', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'THẢ DÙ XUỐNG PHÍA ĐÔNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'QUYẾT ĐỊNH', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'THẢ DÙ Ở PHÍA TÂY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'events', { items: [{ at: 28, year: 'CUỐI CHIỀU', text: 'TIỂU ĐOÀN DÙ SỐ 8 NHẢY XUỐNG', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(29, 29, 'ab_field', { ph: [{ at: 29, v: 3, to: 4 }], labels: [{ at: 29, text: 'LÍNH DÙ RƠI NGAY TRƯỚC TRẬN ĐỊA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(30, 30, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'GIAO TRANH RỜI RẠC', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'ĐẾN KHI TRỜI TỐI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'ab_field', { ph: [{ at: 31, v: 4.2, to: 5 }], labels: [{ at: 31, text: 'TRỜI TỐI · QUÂN SÀI GÒN RÚT RA ĐÓNG CHỐT', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'events', { items: [{ at: 32, year: '22:00', text: 'QUÂN GIẢI PHÓNG RÚT VỀ ĐỒNG THÁP MƯỜI', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(33, 33, 'events', { items: [{ at: 33, year: '7:00 · 3.1', text: 'VỀ ĐẾN NƠI AN TOÀN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(34, 34, 'ab_field', { ph: [{ at: 34, v: 4.2, to: 5 }], labels: [{ at: 34, text: 'SÁNG 3/1 · ẤP ĐÃ TRỐNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 35, text: 'PHÍA MỸ', size: 48, max: 20, fill: R_ }, { at: 35, dl: 1.8, text: '3 CHẾT · 8 BỊ THƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(36, 36, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 36, text: 'QUÂN SÀI GÒN', size: 48, max: 20, fill: R_ }, { at: 36, dl: 1.8, text: 'HƠN 60 CHẾT · 100+ THƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(37, 37, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 37, text: 'QUÂN GIẢI PHÓNG', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'THƯỜNG NÊU: 18 CHẾT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'endcard2', { l1: 'ẤP BẮC 1963', l2: 'MỘT NGÀY TRÊN CÁNH ĐỒNG' }, { mood: 'lose', hosts: false }),
];
