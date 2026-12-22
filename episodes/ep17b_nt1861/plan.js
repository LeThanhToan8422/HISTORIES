// Scene plan ep17_nt1861 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '17', epLabel: 'TRẬN 17 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'nguyentrungtruc', label: 'NGUYỄN TRUNG TRỰC', col: '#f2c14e' }, R: { cast: 'thuythuphap', label: 'THỦY THỦ TÀU HY VỌNG · PHÁP', col: '#8fb0e8' } },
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
  S(1, 1, 'nt_river', { ph: [{ at: 1, v: 4.6, to: 5.6 }], labels: [{ at: 1, text: 'NGỌN LỬA NHẬT TẢO · SÔNG VÀM CỎ ĐÔNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(2, 2, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'PHÁP VẪN Ở NAM KỲ', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'CỤC DIỆN CHƯA ĐỔI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'date', { date: '1862', kicker: '5 THÁNG 6', fleet: 'none' }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'NHẬT TẢO', bigSize: 116, stakes: false, year: '1862', sub: 'PHẦN 2 · SAU NGỌN LỬA', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'events', { items: [{ at: 5, year: '5.6.1862', text: 'HÒA ƯỚC NHÂM TUẤT · SÀI GÒN', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 6, text: 'PHAN THANH GIẢN', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'THAY MẶT VUA TỰ ĐỨC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'triple', { rows: [{ at: 7, a: { icon: 'map', text: 'BIÊN HÒA · GIA ĐỊNH' }, b: { icon: 'cross', text: 'ĐỊNH TƯỜNG · CÔN LÔN' } }] }, { mood: 'scheme' }),
  S(8, 8, 'triple', { rows: [{ at: 8, a: { icon: 'ship', text: 'ĐÀ NẴNG · QUẢNG YÊN' }, b: { icon: 'ship', text: 'BA LẠT · MỞ CỬA BUÔN BÁN' } }] }, { mood: 'scheme' }),
  S(9, 9, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'SÔNG MÊ KÔNG', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'NGƯỜI PHÁP ĐƯỢC ĐI LẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'ĐẠO CÔNG GIÁO', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'ĐƯỢC TỰ DO TRUYỀN BÁ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'LỆNH TRIỀU ĐÌNH', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'NGHĨA QUÂN PHẢI GIẢI TÁN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'ĐIỀU ĐI NƠI KHÁC', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'TRƯƠNG ĐỊNH KHÔNG ĐI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'TRÁI LỆNH', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'BỊ CÁCH CHỨC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 14, text: 'DANH HIỆU BÌNH TÂY', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'Ở LẠI GÒ CÔNG KHÁNG CHIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'events', { items: [{ at: 15, year: '12.1862', text: 'NỔI DẬY KHẮP BA TỈNH MIỀN ĐÔNG', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'NHỮNG NĂM SAU', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'PHÁP TẤN CÔNG CĂN CỨ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'events', { items: [{ at: 17, year: '19.8.1864', text: 'ĐÊM BỊ PHẢN BỘI · BỊ ĐÁNH ÚP', icon: 'dagger', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'HUỲNH CÔNG TẤN', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'DẪN PHÁP ĐÁNH ÚP DOANH TRẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'BỊ THƯƠNG NẶNG', size: 48, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'PHẦN LỚN NGUỒN KỂ', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'TỰ VẪN ĐỂ KHÔNG BỊ BẮT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'KHI ẤY', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'MỚI HƠN BỐN MƯƠI TUỔI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 22, text: 'NGUYỄN ĐÌNH CHIỂU', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'LÀM THƠ ĐIẾU ÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 23, text: 'TUY TRÁI LỆNH VUA', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'KHÔNG PHẢI KẺ BẤT TRUNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 24, text: 'KHÁNG CHIẾN', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'CHƯA CHẤM DỨT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'hero', { cast: 'nguyentrungtruc', expr: 'determined', pose: 'hips', name: 'NGUYỄN TRUNG TRỰC', nameAt: 25, sub: 'VỀ MIỀN TÂY' }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'NĂM 1867', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'PHÁP TIẾN SANG MIỀN TÂY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'events', { items: [{ at: 27, year: '6.1867', text: 'PHÁP CHIẾM VĨNH LONG', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'PHAN THANH GIẢN', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'KHUYÊN BUÔNG SÚNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'events', { items: [{ at: 29, year: '8.1867', text: 'PHAN THANH GIẢN QUA ĐỜI', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'SÁU TỈNH NAM KỲ', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'NẰM DƯỚI QUYỀN PHÁP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 31, text: 'THÀNH THỦ ÚY HÀ TIÊN', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'GIAO CHO NGUYỄN TRUNG TRỰC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'HÀ TIÊN THẤT THỦ', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'TRƯỚC KHI ÔNG ĐẾN NƠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 33, text: 'HÒN CHÔNG', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'VÙNG VEN BIỂN PHÍA TÂY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'nt_river', { ph: [{ at: 34, v: 0, to: 0.4 }], labels: [{ at: 34, text: 'TÀ NIÊN · DÂN LÀNG CHE CHỞ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 35, text: 'NGHĨA QUÂN VẪN CÒN', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'DÙ MẤT NHIỀU ĐẤT ĐAI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'nt_river', { ph: [{ at: 36, v: 3.4, to: 4.2 }], labels: [{ at: 36, text: 'NGỌN LỬA NHẬT TẢO CHƯA TẮT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'triple', { rows: [{ at: 37, a: { icon: 'flag', text: 'TRƯƠNG ĐỊNH · GÒ CÔNG' }, b: { icon: 'flag', text: 'TRỰC · MIỀN TÂY' } }] }, { mood: 'scheme' }),
  S(38, 38, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 38, text: 'PHẦN SAU', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'ĐỒN KIÊN GIANG · RẠCH GIÁ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'endcard2', { l1: 'NHẬT TẢO · PHẦN 2', l2: 'NHỮNG NGƯỜI GIỮ LỬA' }, { mood: 'lose', hosts: false }),
];
