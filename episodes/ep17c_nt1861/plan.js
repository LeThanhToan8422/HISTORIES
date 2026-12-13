// Scene plan ep17_nt1861 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '17', epLabel: 'TRẬN 17 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'nt_river', { ph: [{ at: 1, v: 0, to: 0.4 }], labels: [{ at: 1, text: 'HÒN CHÔNG · SAU HÀ TIÊN THẤT THỦ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(2, 2, 'date', { date: '1868', kicker: 'MÙA HÈ', fleet: 'none' }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'ĐỒN KIÊN GIANG', size: 48, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'RẠCH GIÁ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'RẠCH GIÁ', bigSize: 116, stakes: false, year: '1868', sub: 'ĐỒN KIÊN GIANG', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 5, text: 'TÀ NIÊN', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'CÁCH RẠCH GIÁ KHOẢNG 10 KM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 6, text: 'LÀNG DỆT CHIẾU', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'TÀ NIÊN · RẠCH GIÁ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 7, text: 'THEO TÀI LIỆU LƯU TRỮ', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'CHO NGƯỜI VÀO NẮM TÌNH HÌNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '16.6.1868', text: 'ĐÊM ĐỘT KÍCH · MEN BỜ BIỂN', icon: 'wave', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(9, 9, 'nt_river', { ph: [{ at: 9, v: 0, to: 1.2 }], labels: [{ at: 9, text: 'ĐỔ BỘ GẦN RẠCH LĂNG ÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 10, text: 'GẦN SÁNG', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'TIẾN VÀO ĐỒN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'nt_river', { ph: [{ at: 11, v: 1.2, to: 2.6 }], labels: [{ at: 11, text: 'TRÈO TƯỜNG · PHÁ CỔNG ĐỒN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(12, 12, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'CHỈ HUY ĐỒN', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'VÀ CHỦ TỈNH BỊ GIẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'triple', { rows: [{ at: 13, a: { icon: 'cross', text: '5 SĨ QUAN · 67 LÍNH' }, b: { icon: 'scroll', text: 'THEO TÀI LIỆU ĐỊA PHƯƠNG' } }] }, { mood: 'scheme' }),
  S(14, 14, 'triple', { rows: [{ at: 14, a: { icon: 'sword', text: 'HƠN 100 KHẨU SÚNG' }, b: { icon: 'target', text: 'CÙNG MỘT KHO ĐẠN' } }] }, { mood: 'scheme' }),
  S(15, 15, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'TÁC GIẢ PHÁP', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'GỌI LÀ SỰ KIỆN BI THẢM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'events', { items: [{ at: 16, year: '18.6.1868', text: 'TIN TỚI BỘ CHỈ HUY MỸ THO', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'QUÂN CỨU VIỆN', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'TỪ VĨNH LONG · ANSART', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'TRẦN BÁ LỘC', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'QUAN VIỆT PHỤC VỤ PHÁP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '21.6.1868', text: 'PHÁP CHIẾM LẠI ĐỒN', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 20, text: 'RÚT VỀ HÒN CHÔNG', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'RỒI RA ĐẢO PHÚ QUỐC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 21, text: 'CHIẾN KHU CỬA CẠN', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'ĐẢO PHÚ QUỐC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: '9.1868', text: 'PHÁP RA ĐẢO TRUY BẮT', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'HUỲNH CÔNG TẤN', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'TỪNG THEO TRƯƠNG ĐỊNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'NGHĨA QUÂN BỊ VÂY', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'THIẾU LƯƠNG THỰC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'events', { items: [{ at: 25, year: '19.9.1868', text: 'RƠI VÀO TAY PHÁP', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 26, text: 'SỬ LIỆU KỂ KHÁC NHAU', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'VỀ CHUYỆN NÀY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 27, text: 'CÓ NGUỒN NÓI', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'RA HÀNG ĐỂ CỨU NGHĨA QUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'CÓ NGUỒN NÓI', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'PHÁP BẮT MẸ ĐỂ ÉP ÔNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'KHÁM LỚN SÀI GÒN', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'BỊ GIAM VÀ HỎI CUNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'events', { items: [{ at: 30, year: '27.10.1868', text: 'HÀNH QUYẾT Ở CHỢ RẠCH GIÁ', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'KHI ẤY', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'KHOẢNG BA MƯƠI TUỔI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 32, text: 'TƯƠNG TRUYỀN', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'TRẢI CHIẾU HOA CHỮ THỌ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 33, text: 'ĐỀN THỜ', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'NHÂN DÂN RẠCH GIÁ LẬP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 34, text: 'MẤY NĂM SAU', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'VIỆN CƠ MẬT TÂU TÌM HIỂU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'events', { items: [{ at: 35, year: '26-28.8 ÂM LỊCH', text: 'LỄ HỘI TƯỞNG NHỚ ÔNG', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(36, 36, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 36, text: 'DI SẢN VĂN HÓA', size: 48, max: 20 }, { at: 36, dl: 1.8, text: 'PHI VẬT THỂ QUỐC GIA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 37, text: 'TƯƠNG TRUYỀN', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'ÔNG NÓI: NHỔ HẾT CỎ NƯỚC NAM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 38, text: 'MỘT NGƯỜI DÂN CHÀI', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'MỘT CON TÀU · MỘT ĐỒN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 39, text: 'HƠN 100 NĂM SAU', size: 48, max: 20 }, { at: 39, dl: 1.8, text: 'TÊN ÔNG VẪN ĐƯỢC NHẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(40, 40, 'endcard2', { l1: 'RẠCH GIÁ 1868', l2: 'NGÀY CUỐI NGUYỄN TRUNG TRỰC' }, { mood: 'lose', hosts: false }),
];
