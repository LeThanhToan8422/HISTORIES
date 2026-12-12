// Scene plan: DẠ TRẠCH. Beat ids in params are ABSOLUTE; S() converts them to segment-relative indices.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '23', epLabel: 'TRẬN 23', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(2, 2, 'dt_marsh', { ph: [{ at: 2, v: 0, to: 0.8 }], labels: [{ at: 2, text: 'BAN NGÀY · KHÔNG MỘT LÀN KHÓI', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'dt_marsh', { ph: [{ at: 3, v: 1.4, to: 3.2 }], labels: [{ at: 3, text: 'BAN ĐÊM · THUYỀN ĐỘC MỘC ĐÁNH ÚP', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(4, 4, 'titlecard', { kicker: 'CUỘC CHIẾN CỦA', big: 'TRIỆU QUANG PHỤC', bigSize: 80, stakes: false, year: 'VI', sub: 'CHỐNG QUÂN LƯƠNG', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 5, text: 'LÝ NAM ĐẾ', size: 50, max: 20 }, { at: 5, dl: 1.8, text: 'DỰNG NƯỚC VẠN XUÂN', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'TRẦN BÁ TIÊN', size: 50, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'TƯỚNG LƯƠNG TIẾN SÂU', size: 40, max: 26, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 7, text: 'LÝ NAM ĐẾ RÚT LUI', size: 50, max: 20 }, { at: 7, dl: 1.8, text: 'GIAO VIỆC QUÂN CHO TRIỆU QUANG PHỤC', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 8, text: 'LUI VÀO ĐẦM DẠ TRẠCH', size: 50, max: 20 }] }, { mood: 'scheme' }),
  S(9, 9, 'dt_marsh', { ph: [{ at: 9, v: 0, to: 0.8 }], labels: [{ at: 9, text: 'GIỮA ĐẦM CÓ NỀN ĐẤT CAO', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'scheme' }),
  S(10, 10, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 10, text: 'BÙN LẦY · LAU SẬY', size: 50, max: 20 }, { at: 10, dl: 1.8, text: 'CHỈ ĐI ĐƯỢC BẰNG THUYỀN ĐỘC MỘC', size: 40, max: 26, fill: G_ }] }, { mood: 'scheme' }),
  S(11, 11, 'dt_marsh', { ph: [{ at: 11, v: 0, to: 1.0 }], labels: [{ at: 11, text: 'BAN NGÀY · GIẤU KHÓI LỬA, XÓA DẤU NGƯỜI', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'dt_marsh', { ph: [{ at: 12, v: 1.4, to: 3.4 }], labels: [{ at: 12, text: 'BAN ĐÊM · CHÈO RA ĐÁNH DOANH TRẠI LƯƠNG', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'dt_marsh', { ph: [{ at: 13, v: 3.4, to: 5 }], labels: [{ at: 13, text: 'QUÂN LƯƠNG BỊ ĐÁNH LIÊN TỤC', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(14, 14, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 14, text: 'DẠ TRẠCH VƯƠNG', size: 50, max: 20 }, { at: 14, dl: 1.8, text: 'NGƯỜI DÂN GỌI ÔNG NHƯ VẬY', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'TRONG NƯỚC LƯƠNG CÓ LOẠN', size: 50, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'TRẦN BÁ TIÊN PHẢI RÚT QUÂN', size: 40, max: 26, fill: R_ }] }, { mood: 'lose' }),
  S(16, 16, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 16, text: 'TRIỆU VIỆT VƯƠNG', size: 50, max: 20 }, { at: 16, dl: 1.8, text: 'XƯNG VƯƠNG', size: 40, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'NĂM 571', size: 50, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'THUA LÝ PHẬT TỬ · QUA ĐỜI', size: 40, max: 26, fill: R_ }] }, { mood: 'lose' }),
  S(18, 18, 'endcard2', { l1: 'DẠ TRẠCH', l2: 'ĐẦM LẦY VÀ BÓNG ĐÊM' }, { mood: 'lose', hosts: false }),
];
