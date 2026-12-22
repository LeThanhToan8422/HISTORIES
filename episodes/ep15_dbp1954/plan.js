// Scene plan ep15_dbp1954 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '15', epLabel: 'TRẬN 15 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'vonguyengiap', label: 'VÕ NGUYÊN GIÁP · VIỆT NAM', col: '#f2c14e' }, R: { cast: 'decastries', label: 'DE CASTRIES · PHÁP', col: '#9fb6e0' } },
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
  S(1, 1, 'date', { date: '1953', kicker: '20 THÁNG 11', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'dbp_valley', { ph: [{ at: 2, v: 0, to: 1.0 }], labels: [{ at: 2, text: 'DÙ PHÁP ĐỔ XUỐNG MƯỜNG THANH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH', big: 'ĐIỆN BIÊN PHỦ', bigSize: 96, stakes: false, year: '1953–1954', sub: 'PHẦN 1 · CHIẾC BẪY', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'hero', { cast: 'vonguyengiap', expr: 'determined', pose: 'hips', name: 'VÕ NGUYÊN GIÁP', nameAt: 4, sub: 'ĐẠI TƯỚNG · CHỈ HUY CHIẾN DỊCH' }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 5, text: 'VÌ SAO PHÁP CHỌN', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'MỘT LÒNG CHẢO?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 6, text: 'QUYẾT ĐỊNH KHÓ NHẤT', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'TRONG ĐỜI CẦM QUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'dbp_valley', { ph: [{ at: 7, v: 0, to: 0.6 }], labels: [{ at: 7, text: 'ĐIỆN BIÊN PHỦ · PHẦN 1', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '5.1953', text: 'NAVARRE CHỈ HUY QUÂN PHÁP Ở ĐÔNG DƯƠNG', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(9, 9, 'triple', { rows: [{ at: 9, a: { icon: 'target', text: 'GIỮ THƯỢNG LÀO' }, b: { icon: 'sword', text: 'KÉO CHỦ LỰC VÀO TRẬN LỚN' } }] }, { mood: 'scheme' }),
  S(10, 10, 'dbp_valley', { ph: [{ at: 10, v: 0.5, to: 1.6 }], labels: [{ at: 10, text: 'NÚI BAO QUANH · CÓ SÂN BAY', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'dbp_valley', { ph: [{ at: 11, v: 0, to: 1.2 }], labels: [{ at: 11, text: 'NHIỀU TIỂU ĐOÀN DÙ XUỐNG LÒNG CHẢO', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'events', { items: [{ at: 12, year: 'THÁNG 12', text: 'PHÁP LẬP TẬP ĐOÀN CỨ ĐIỂM', icon: 'stake', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(13, 13, 'hero', { cast: 'decastries', expr: 'determined', pose: 'hips', name: 'CHRISTIAN DE CASTRIES', nameAt: 13, sub: 'CHỈ HUY TẬP ĐOÀN CỨ ĐIỂM' }, { mood: 'plot' }),
  S(14, 14, 'events', { items: [{ at: 14, year: 'ĐẦU 12.1953', text: 'GIÁP QUYẾT ĐỊNH: TRẬN ĐÁNH QUYẾT ĐỊNH', icon: 'target', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(15, 15, 'events', { items: [{ at: 15, year: '5.12', text: 'CHỈ HUY PHÍA TRƯỚC Ở TUẦN GIÁO', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 16, text: 'PHẢI ĐƯA PHÁO', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'VÀ LỰC LƯỢNG TỚI NƠI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 17, text: 'TUẦN GIÁO – ĐIỆN BIÊN', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'GẦN 100 KM · ĐƯỜNG NGỰA ĐI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 18, text: 'MỞ ĐƯỜNG CƠ GIỚI', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'HÀNG CHỤC CÂY CẦU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 19, text: 'THANH HÓA · PHÚ THỌ', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'LÊN TÂY BẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 20, text: 'HƠN 3 TRIỆU', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'NGÀY CÔNG DÂN CÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'dbp_guns', { ph: [{ at: 21, v: 0, to: 1.2 }], labels: [{ at: 21, text: 'XE ĐẠP THỒ · BÈ MẢNG · NGỰA THỒ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: '14.1.1954', text: 'PHỔ BIẾN KẾ HOẠCH TÁC CHIẾN', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'ĐÁNH NHANH', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'GIẢI QUYẾT NHANH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'events', { items: [{ at: 24, year: 'CUỐI THÁNG 1', text: 'GIỜ NỔ SÚNG ĐÃ ĐỊNH', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(25, 25, 'dbp_valley', { ph: [{ at: 25, v: 0.5, to: 1.6 }], labels: [{ at: 25, text: 'TẬP ĐOÀN CỨ ĐIỂM VỮNG HƠN NHIỀU', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'triple', { rows: [{ at: 26, a: { icon: 'cross', text: 'PHÁO VÀO CHẬM' }, b: { icon: 'hourglass', text: 'HƠN 3 LẦN DỰ KIẾN' } }] }, { mood: 'scheme' }),
  S(27, 27, 'dbp_guns', { ph: [{ at: 27, v: 0, to: 1.2 }], labels: [{ at: 27, text: 'TRẬN ĐỊA TRỐNG TRẢI · BỊ NHÌN XUỐNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 28, text: 'DÁM CHẮC THẮNG', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'TRĂM PHẦN TRĂM?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 29, text: 'NẾU KHÔNG', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'PHẢI CHỌN KẾ HOẠCH KHÁC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'date', { date: '1954', kicker: '26 THÁNG 1', fleet: 'none' }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 31, text: 'ĐẢNG ỦY MẶT TRẬN', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'ĐỒNG Ý', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 32, text: 'ĐÁNH CHẮC', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'TIẾN CHẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 33, text: 'QUYẾT ĐỊNH KHÓ KHĂN', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'NHẤT TRONG ĐỜI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'endcard2', { l1: 'ĐIỆN BIÊN PHỦ 1954', l2: 'PHẦN 1 · CHIẾC BẪY' }, { mood: 'lose', hosts: false }),
];
