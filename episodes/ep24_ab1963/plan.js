// Scene plan: ẤP BẮC 1963. Beat ids in params are ABSOLUTE; S() converts them to segment-relative indices.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '24', epLabel: 'TRẬN 24', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1963', kicker: '2 THÁNG 1 · ĐỊNH TƯỜNG', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'XE BỌC THÉP · TRỰC THĂNG', size: 50, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'DO MỸ TRANG BỊ', size: 40, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'ab_field', { ph: [{ at: 3, v: 0, to: 1.0 }], labels: [{ at: 3, text: 'QUÂN GIẢI PHÓNG CHỜ SẴN TRONG HÀNG CÂY', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN', big: 'ẤP BẮC', bigSize: 120, stakes: false, year: '1963', sub: 'ĐỊNH TƯỜNG', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'SƯ ĐOÀN 7', size: 50, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'ĐẠI TÁ BÙI ĐÌNH ĐẠM', size: 40, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'CỐ VẤN MỸ', size: 50, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'JOHN PAUL VANN', size: 40, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'ab_field', { ph: [{ at: 7, v: 0, to: 1.0 }], labels: [{ at: 7, text: 'HÀNH QUÂN VÀO ẤP BẮC · CHÂU THÀNH', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'scheme' }),
  S(8, 8, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'M113 · H-21', size: 50, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'CỦA QUÂN SÀI GÒN', size: 40, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 9, text: 'QUÂN GIẢI PHÓNG', size: 50, max: 20 }, { at: 9, dl: 1.8, text: 'LỰC LƯỢNG ÍT HƠN NHIỀU', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 10, text: 'TIỂU ĐOÀN 261 · 514', size: 50, max: 20 }, { at: 10, dl: 1.8, text: 'CÁC ĐẠI ĐỘI THAM CHIẾN', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'ab_field', { ph: [{ at: 11, v: 1.0, to: 2.3 }], labels: [{ at: 11, text: 'TRỰC THĂNG ĐỔ QUÂN XUỐNG ĐỒNG', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash' }),
  S(12, 12, 'ab_field', { ph: [{ at: 12, v: 2.3, to: 3.2 }], labels: [{ at: 12, text: 'NỔ SÚNG TỪ HÀNG CÂY', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'ab_field', { ph: [{ at: 13, v: 3.0, to: 4.0 }], labels: [{ at: 13, text: 'KHOẢNG 5 TRỰC THĂNG BỊ HẠ', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(14, 14, 'ab_field', { ph: [{ at: 14, v: 4.0, to: 5.0 }], labels: [{ at: 14, text: 'XE BỌC THÉP KHỰNG GIỮA ĐỒNG LÚA', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 15, text: 'QUÂN GIẢI PHÓNG', size: 50, max: 20 }, { at: 15, dl: 1.8, text: 'GIÀNH THẮNG LỢI', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 16, text: 'CHIẾN THẮNG LỚN ĐẦU TIÊN', size: 50, max: 20 }, { at: 16, dl: 1.8, text: 'TRƯỚC THIẾT GIÁP · TRỰC THĂNG', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'endcard2', { l1: 'ẤP BẮC 1963', l2: 'TRẬN ĐÁNH TRÊN CÁNH ĐỒNG' }, { mood: 'lose', hosts: false }),
];
