// Scene plan ep18_bg1950 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '18', epLabel: 'TRẬN 18 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1950', kicker: 'THU ĐÔNG', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'bg_road', { ph: [{ at: 2, v: 0, to: 1 }], labels: [{ at: 2, text: 'ĐƯỜNG SỐ 4 · BIÊN GIỚI PHÍA BẮC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'bg_road', { ph: [{ at: 3, v: 1, to: 2.4 }], labels: [{ at: 3, text: 'CHUỖI ĐỒN BỐT CỦA PHÁP', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 4, text: 'ĐÁNH VỠ', size: 48, max: 20 }, { at: 4, dl: 1.8, text: 'ĐƯỜNG SỐ 4', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'BIÊN GIỚI', bigSize: 116, stakes: false, year: '1950', sub: 'PHẦN 1 · QUYẾT ĐỊNH MỞ ĐƯỜNG', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'bg_road', { ph: [{ at: 6, v: 0, to: 1 }], labels: [{ at: 6, text: 'ĐƯỜNG SỐ 4 · LẠNG SƠN → CAO BẰNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'bg_road', { ph: [{ at: 7, v: 0.5, to: 1.4 }], labels: [{ at: 7, text: 'RỪNG RẬM · NÚI ĐÁ VÔI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'bg_road', { ph: [{ at: 8, v: 1, to: 2.4 }], labels: [{ at: 8, text: 'ĐỒN BỐT DỌC ĐƯỜNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'bg_road', { ph: [{ at: 9, v: 2, to: 3 }], labels: [{ at: 9, text: 'CÔ LẬP CĂN CỨ VIỆT BẮC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'events', { items: [{ at: 10, year: 'HÈ 1949', text: 'TƯỚNG REVERS SANG ĐÔNG DƯƠNG', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'BÁO CÁO REVERS', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'ĐỒN BỐT RẢI RÁC, DỄ BỊ ĐÁNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'events', { items: [{ at: 12, year: '8.1949', text: 'BÁO CÁO BỊ ĐÀI VIỆT MINH ĐỌC LÊN', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(13, 13, 'events', { items: [{ at: 13, year: '1.10.1949', text: 'CỘNG HÒA NHÂN DÂN TRUNG HOA RA ĐỜI', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 14, text: 'ĐẦU NĂM 1950', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'TQ · LIÊN XÔ CÔNG NHẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 15, text: 'MỞ ĐƯỜNG BIÊN GIỚI', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'CƠ HỘI NHẬN VIỆN TRỢ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'PHÁP TÌM CÁCH', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'KHÓA CHẶT BIÊN GIỚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'bg_hill', { ph: [{ at: 17, v: 0.4, to: 2 }], labels: [{ at: 17, text: 'CUỐI THÁNG 5/1950 · ĐÁNH ĐÔNG KHÊ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'bg_hill', { ph: [{ at: 18, v: 2, to: 3 }], labels: [{ at: 18, text: 'PHÁP NHẢY DÙ PHẢN KÍCH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 19, text: 'LỜI BÁO TRƯỚC', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'CHO TRẬN ĐÁNH LỚN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'events', { items: [{ at: 20, year: 'THÁNG 6', text: 'THƯỜNG VỤ QUYẾT ĐỊNH MỞ CHIẾN DỊCH', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 21, text: 'MỤC TIÊU', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'KHAI THÔNG BIÊN GIỚI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 22, text: 'THÁNG 7', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'CHỌN HƯỚNG ĐÔNG BẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 23, text: 'MẬT DANH', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'LÊ HỒNG PHONG 2', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '25.7', text: 'LẬP BỘ CHỈ HUY CHIẾN DỊCH', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(25, 25, 'hero', { cast: 'vonguyengiap', expr: 'determined', pose: 'hips', name: 'VÕ NGUYÊN GIÁP', nameAt: 25, sub: 'CHỈ HUY KIÊM CHÍNH ỦY' }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 26, text: 'HỒ CHÍ MINH', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'RA MẶT TRẬN CHỈ ĐẠO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'bg_road', { ph: [{ at: 27, v: 0, to: 1 }], labels: [{ at: 27, text: 'KẾ HOẠCH BAN ĐẦU · ĐÁNH CAO BẰNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'events', { items: [{ at: 28, year: 'ĐẦU THÁNG 8', text: 'TRINH SÁT KHU VỰC CAO BẰNG', icon: 'map', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 29, text: 'ĐỔI HƯỚNG', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'SANG ĐÔNG KHÊ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 30, text: 'HỒ CHÍ MINH', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'ĐỒNG Ý ĐỀ NGHỊ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'bg_road', { ph: [{ at: 31, v: 2.4, to: 2.5 }], labels: [{ at: 31, text: 'ĐÔNG KHÊ GIỮA CAO BẰNG · THẤT KHÊ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 32, text: 'ĐÁNH ĐƯỢC ĐÔNG KHÊ', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'LÀ CHIA CẮT HAI NƠI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'triple', { rows: [{ at: 33, a: { icon: 'target', text: 'ĐÁNH ĐIỂM' }, b: { icon: 'sword', text: 'DIỆT VIỆN' } }] }, { mood: 'scheme' }),
  S(34, 34, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 34, text: 'ĐÁNH MỘT CỨ ĐIỂM', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'RỒI DIỆT QUÂN ĐẾN CỨU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'bg_road', { ph: [{ at: 35, v: 2.4, to: 4 }], labels: [{ at: 35, text: 'ĐÔNG KHÊ → THẤT KHÊ → CAO BẰNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'events', { items: [{ at: 36, year: 'GIỮA THÁNG 9', text: 'HOÀN TẤT CHUẨN BỊ', icon: 'hourglass', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(37, 37, 'bg_hill', { ph: [{ at: 37, v: 0, to: 1 }], labels: [{ at: 37, text: 'ĐÔNG KHÊ · LÔ CỐT · LÍNH LÊ DƯƠNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(38, 38, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 38, text: 'LIỆU QUÂN TA', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'PHÁ ĐƯỢC NÓ?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'endcard2', { l1: 'ĐÔNG KHÊ', l2: 'PHẦN SAU · TRẬN MỞ MÀN' }, { mood: 'lose', hosts: false }),
];
