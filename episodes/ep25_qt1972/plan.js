// Scene plan: THÀNH CỔ QUẢNG TRỊ 1972. Beat ids in params are ABSOLUTE; S() converts them to segment-relative indices.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '25', epLabel: 'TRẬN 25', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1972', kicker: '28/6 – 16/9', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'qt_citadel', { ph: [{ at: 2, v: 1.0, to: 3.0 }], labels: [{ at: 2, text: '81 NGÀY ĐÊM · THÀNH CỔ CHÌM TRONG BOM ĐẠN', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'doom', cam: CAM }),
  S(3, 3, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 3, text: 'SÔNG THẠCH HÃN', size: 50, max: 20 }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN', big: 'THÀNH CỔ', bigSize: 100, stakes: false, year: '1972', sub: 'QUẢNG TRỊ', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 5, text: 'XUÂN HÈ 1972', size: 50, max: 20 }, { at: 5, dl: 1.8, text: 'CHIẾN DỊCH LỚN Ở TRỊ THIÊN', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 6, text: 'MỖI BÊN GIỮ', size: 50, max: 20 }, { at: 6, dl: 1.8, text: 'MỘT NỬA TỈNH QUẢNG TRỊ', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 7, text: '28 THÁNG 6', size: 50, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'QUÂN SÀI GÒN PHẢN CÔNG', size: 40, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'THỦY QUÂN LỤC CHIẾN', size: 50, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'KHÔNG QUÂN · HẢI QUÂN MỸ YỂM TRỢ', size: 40, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'CẢ MÁY BAY B-52', size: 50, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 10, text: 'BỘ ĐỘI CHỦ LỰC', size: 50, max: 20 }, { at: 10, dl: 1.8, text: 'BÁM GIỮ THÀNH CỔ', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'qt_citadel', { ph: [{ at: 11, v: 1.0, to: 2.4 }], labels: [{ at: 11, text: 'BOM VÀ PHÁO DỘI NGÀY ĐÊM', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(12, 12, 'qt_citadel', { ph: [{ at: 12, v: 2.4, to: 3.4 }], labels: [{ at: 12, text: 'SÔNG THẠCH HÃN · TUYẾN LỬA', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'qt_citadel', { ph: [{ at: 13, v: 3.4, to: 3.9 }], labels: [{ at: 13, text: 'BỘ ĐỘI BÁM TRỤ GIỮA MƯA BOM BÃO ĐẠN', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(14, 14, 'qt_citadel', { ph: [{ at: 14, v: 4.0, to: 5.0 }], labels: [{ at: 14, text: '16 THÁNG 9 · QUÂN SÀI GÒN TÁI CHIẾM', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'lose' }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: '81 NGÀY ĐÊM', size: 50, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'CÁI GIÁ RẤT NẶNG NỀ', size: 40, max: 26, fill: R_ }] }, { mood: 'lose' }),
  S(16, 16, 'endcard2', { l1: 'THÀNH CỔ QUẢNG TRỊ', l2: '81 NGÀY ĐÊM NĂM 1972' }, { mood: 'lose', hosts: false }),
];
