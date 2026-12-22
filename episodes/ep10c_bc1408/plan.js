// Scene plan ep10_bc1408 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '10', epLabel: 'TRẬN 10 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'giandinh', label: 'GIẢN ĐỊNH ĐẾ · HẬU TRẦN', col: '#f2c14e' }, R: { cast: 'mocthanh', label: 'MỘC THẠNH · QUÂN MINH', col: '#9fd4b8' } },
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
  S(1, 1, 'date', { date: '1409', kicker: 'PHẦN TRƯỚC · SAU BÔ CÔ', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'VUA MUỐN ĐÁNH NGAY', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'TƯỚNG MUỐN DIỆT TÀN QUÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'MỘT MỆNH LỆNH KHÁC', size: 48, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'CỦA NGƯỜI ĐÁNH TRỐNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'titlecard', { kicker: 'SAU', big: 'BÔ CÔ', bigSize: 130, stakes: false, year: '1409', sub: 'PHẦN 3 · SAU CHIẾN THẮNG', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'events', { items: [{ at: 5, year: 'THÁNG 2 · 1409', text: 'QUÂN GIẢN ĐỊNH ĐẾ ĐÓNG Ở HOÀNG GIANG', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'NGUYỄN QUỸ', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'NGUYỄN MỘNG TRANG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'TÂU: HAI TƯỚNG', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'NẮM QUYỀN QUÁ LỚN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'SAU BẤT ĐỒNG Ở BÔ CÔ', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'VUA ĐÃ SẴN NGHI KỴ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'hero', { cast: 'giandinh', expr: 'determined', pose: 'hips', name: 'GIẢN ĐỊNH ĐẾ', nameAt: 9, sub: 'NGHE LỜI GIÈM PHA' }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'ĐẶNG TẤT', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'BỊ BÓP CỔ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'NGUYỄN CẢNH CHÂN', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'CHẠY LÊN BỜ · BỊ GIẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 12, text: 'SỬ GIA VẪN BÀN', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'NGUYÊN NHÂN THẬT SỰ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 13, text: 'ĐẶNG DUNG · NGUYỄN CẢNH DỊ', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'BẤT BÌNH · BỎ VUA ĐI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 14, text: 'ĐƯA QUÂN', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'VỀ NGHỆ AN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'events', { items: [{ at: 15, year: '17.3 ÂM · 20.4.1409', text: 'LẬP TRẦN QUÝ KHOÁNG TẠI CHI LA · HÀ TĨNH', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 16, text: 'NIÊN HIỆU TRÙNG QUANG', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'TRÙNG QUANG ĐẾ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 17, text: 'NGUYỄN SÚY', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'BẮT GIẢN ĐỊNH ĐẾ Ở NGỰ THIÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 18, text: 'TÔN LÀM', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'THÁI THƯỢNG HOÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'MẤT HAI', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'TƯỚNG GIỎI NHẤT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'NHÀ MINH', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'KHÔNG BỎ LỠ CƠ HỘI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'hero', { cast: 'mocthanh', expr: 'determined', pose: 'hips', name: 'MỘC THẠNH · TRƯƠNG PHỤ', nameAt: 21, sub: 'NHÀ MINH PHẢN CÔNG' }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: '1409', text: 'MINH THỰC LỤC · BẮT SỐNG GIẢN ĐỊNH ĐẾ', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'GIẢI SANG TRUNG QUỐC', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'RỒI BỊ GIẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 24, text: 'TRÙNG QUANG ĐẾ', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'TIẾP TỤC CUỘC CHIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 25, text: 'ĐẶNG DUNG · NGUYỄN CẢNH DỊ', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'VẪN KHÁNG MINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'events', { items: [{ at: 26, year: '1413', text: 'ĐẶNG DUNG · NGUYỄN CẢNH DỊ BỊ BẮT', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'NGUYỄN CẢNH DỊ', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'MẮNG THẲNG TRƯƠNG PHỤ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'events', { items: [{ at: 28, year: '1414', text: 'TRÙNG QUANG ĐẾ BỊ BẮT', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'TRÊN ĐƯỜNG GIẢI ĐI', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'NHẢY XUỐNG BIỂN TỰ VẪN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'NHÀ HẬU TRẦN', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'CHẤM DỨT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 31, text: 'BÔ CÔ', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'SỨC MẠNH CỦA ĐỒNG LÒNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'CÁI GIÁ', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'CỦA NGHI KỴ · CHIA RẼ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'HƠN MỘT THÁNG', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'MẤT HAI TRỤ CỘT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'events', { items: [{ at: 34, year: '1428', text: 'LÊ THÁI TỔ TRUY TẶNG ĐẶNG TẤT 8 CHỮ VÀNG', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(35, 35, 'endcard2', { l1: 'BÔ CÔ 1408', l2: 'PHẦN 3 · SAU CHIẾN THẮNG' }, { mood: 'lose', hosts: false }),
];
