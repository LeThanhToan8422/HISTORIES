// Scene plan ep14_cg1873 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '14', epLabel: 'TRẬN 14 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'hoangtavien', label: 'HOÀNG TÁ VIÊM', col: '#f2c14e' }, R: { cast: 'garnier', label: 'FRANCIS GARNIER · PHÁP', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1873', kicker: '20 THÁNG 11', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'cg_wall', { ph: [{ at: 2, v: 0, to: 0.3 }], labels: [{ at: 2, text: 'THÀNH HÀ NỘI · RẠNG SÁNG 20.11.1873', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'hero', { cast: 'garnier', expr: 'determined', pose: 'hips', name: 'FRANCIS GARNIER', nameAt: 3, sub: 'SĨ QUAN HẢI QUÂN PHÁP' }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'CẦU GIẤY', bigSize: 116, stakes: false, year: '1873', sub: 'PHẦN 1 · GARNIER RA BẮC', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 5, text: 'TỪ NAM KỲ', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'LÊN BẮC KỲ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '1859', text: 'PHÁP ĐẶT CHÂN ĐẾN NAM KỲ', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(7, 7, 'events', { items: [{ at: 7, year: '1862', text: 'NHƯỢNG BA TỈNH MIỀN ĐÔNG NAM KỲ', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '1867', text: 'PHÁP CHIẾM BA TỈNH MIỀN TÂY', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'PHÁP NHÌN', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'LÊN PHÍA BẮC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'ĐƯỜNG BUÔN BÁN', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'QUA SÔNG HỒNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'events', { items: [{ at: 11, year: '1866 - 1868', text: 'GARNIER THÁM HIỂM SÔNG MÊ CÔNG', icon: 'map', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(12, 12, 'events', { items: [{ at: 12, year: '1872–73', text: 'JEAN DUPUIS NGƯỢC SÔNG HỒNG', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'DUPUIS XUNG ĐỘT', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'VỚI CHÍNH QUYỀN HÀ NỘI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 14, text: 'TRIỀU ĐÌNH HUẾ', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'YÊU CẦU ĐƯA DUPUIS ĐI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'ĐÔ ĐỐC DUPRÉ', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'CỬ GARNIER RA BẮC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'KHOẢNG 200 QUÂN', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'CÙNG VÀI KHẨU PHÁO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'events', { items: [{ at: 17, year: '5.11.1873', text: 'GARNIER ĐẾN HÀ NỘI', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 18, text: 'NGUYỄN TRI PHƯƠNG', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'DANH TƯỚNG TRẤN THỦ HÀ NỘI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 19, text: 'KHÔNG RA TIẾP', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'GARNIER', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'GARNIER CHO RẰNG', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'ĐỐI XỬ BẤT CÔNG VỚI DUPUIS', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'ĐỨNG VỀ PHÍA DUPUIS', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'TUYÊN BỐ MỞ SÔNG HỒNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'events', { items: [{ at: 22, year: '12.11', text: 'HAI PHÁO THUYỀN PHÁP ĐẾN HÀ NỘI', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'QUYẾT ĐỊNH', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'DÙNG VŨ LỰC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '20.11', text: 'RẠNG SÁNG · TẤN CÔNG THÀNH HÀ NỘI', icon: 'drum', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'MŨI QUÂN NHỎ', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'ĐÁNH CỬA TÂY NAM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'cg_wall', { ph: [{ at: 26, v: 3.0, to: 4.3 }], labels: [{ at: 26, text: 'GARNIER · CỬA ĐÔNG NAM · PHÁO PHÁ TƯỜNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(27, 27, 'triple', { rows: [{ at: 27, a: { icon: 'ship', text: 'PHÁO THUYỀN TRÊN SÔNG' }, b: { icon: 'target', text: 'BẮN CỬA BẮC · CỬA TÂY' } }] }, { mood: 'scheme' }),
  S(28, 28, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 28, text: 'QUÂN GIỮ THÀNH', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'RÚT QUA CỬA BẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'cg_wall', { ph: [{ at: 29, v: 0.3, to: 1.6 }], labels: [{ at: 29, text: 'TRƯỚC 7 GIỜ SÁNG · CỜ PHÁP LÊN CỘT CỜ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'NGUYỄN TRI PHƯƠNG', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'BỊ THƯƠNG NẶNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'CỐ LÊN NGỰA', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'NHƯNG BỊ BẮT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'NGUYỄN LÂM', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'TỬ TRẬN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'cg_wall', { ph: [{ at: 33, v: 1.0, to: 1.6 }], labels: [{ at: 33, text: 'HÀ NỘI THẤT THỦ TRONG MỘT BUỔI SÁNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(34, 34, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'GARNIER NẮM HÀ NỘI', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'LỰC LƯỢNG RẤT NHỎ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 35, text: 'TRIỀU ĐÌNH HUẾ', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'TÌM CÁCH ỨNG PHÓ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'endcard2', { l1: 'CẦU GIẤY 1873', l2: 'PHẦN 1 · GARNIER RA BẮC' }, { mood: 'lose', hosts: false }),
];
