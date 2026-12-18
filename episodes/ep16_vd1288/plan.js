// Scene plan ep16_vd1288 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '16', epLabel: 'TRẬN 16 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b', three: true,
  hosts: { L: { cast: 'khanhdu', label: 'TRẦN KHÁNH DƯ · ĐẠI VIỆT', col: '#f2c14e' }, R: { cast: 'vanho', label: 'TRƯƠNG VĂN HỔ · NGUYÊN MÔNG', col: '#e59a8a' } },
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
// cảnh 3D: s = [giờ câu chuyện bắt đầu, kết thúc]; cam = vị trí/hướng nhìn camera đầu và cuối đoạn
const D3 = (from, to, s, p0, l0, p1, l1, extra = {}, o = {}) => S(from, to, 'three', { s, cam: { p0, l0, p1, l1 }, ...extra }, o);
const CAM = { z: [1.04, 1.12], shake: 4, pulse: { every: 0.4, amp: 0.035, from: 0 } };

export const PLAN = [
  S(1, 1, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 1, text: 'TỪNG BỊ ĐÁNH 100 ROI', size: 48, max: 20, fill: R_ }, { at: 1, dl: 1.8, text: 'SỐNG BẰNG NGHỀ THAN CỦI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(2, 2, 'date', { date: '1287', kicker: 'CUỐI NĂM', fleet: 'none' }, { mood: 'plot' }),
  D3(3, 3, [0, 5], [38, 16, 58], [80, 3, 0], [50, 13, 48], [64, 4, 0], { labels: [{ at: 3, text: 'THỦY QUÂN NGUYÊN KÉO TỚI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  D3(4, 4, [2, 7], [50, 12, 44], [86, 4, 0], [40, 11, 40], [76, 4, 0], { labels: [{ at: 4, text: 'ĐOÀN THUYỀN CHỞ ĐẦY LƯƠNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 5, text: 'GIỮ ĐƯỢC CỬA BIỂN', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'NẮM ĐƯỢC LƯƠNG CỦA GIẶC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'VÂN ĐỒN', bigSize: 130, stakes: false, year: '1288', sub: 'PHẦN 1 · NGƯỜI GIỮ CỬA BIỂN', subAt: 6, ships: false }, { mood: 'plot' }),
  D3(7, 7, [5, 9.5], [-12, 9, 26], [12, 4, -12], [-4, 10, 20], [18, 5, -14], { labels: [{ at: 7, text: 'VỊNH BÁI TỬ LONG · QUẢNG NINH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '1149', text: 'THUYỀN BUÔN XIN Ở LẠI BUÔN BÁN', icon: 'ship', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '1149', text: 'LÝ ANH TÔNG LẬP TRANG VÂN ĐỒN', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  D3(10, 10, [6, 10], [-10, 9, 24], [14, 4, -10], [-2, 8, 18], [16, 5, -14], { labels: [{ at: 10, text: 'THƯƠNG CẢNG · BẾN THUYỀN TRÊN CÁC ĐẢO', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  D3(11, 11, [7, 10], [-14, 9, 4], [6, 5, -26], [-8, 8, -2], [6, 5, -26], { labels: [{ at: 11, text: 'CỬA NGÕ ĐÔNG BẮC CỦA ĐẠI VIỆT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'scheme' }),
  S(12, 12, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 12, text: 'NHÀ TRẦN GIAO', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'THÂN VƯƠNG TRẤN GIỮ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'hero', { cast: 'khanhdu', expr: 'determined', pose: 'hips', name: 'TRẦN KHÁNH DƯ', nameAt: 13, sub: 'QUÊ CHÍ LINH · CON NUÔI THÁNH TÔNG' }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'QUAN HỆ BẤT CHÍNH VỚI', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'CÔNG CHÚA THIÊN THỤY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'triple', { rows: [{ at: 15, a: { icon: 'cross', text: 'BỊ ĐÁNH 100 ROI' }, b: { icon: 'map', text: 'VỀ CHÍ LINH · NGHỀ THAN CỦI' } }] }, { mood: 'scheme' }),
  S(16, 16, 'events', { items: [{ at: 16, year: '1282', text: 'VUA GỌI VỀ BÌNH THAN BÀN VIỆC CHỐNG GIẶC', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(17, 17, 'triple', { rows: [{ at: 17, a: { icon: 'scroll', text: 'ĐƯỢC DÙNG LẠI' }, b: { icon: 'target', text: 'TRẤN GIỮ VÂN ĐỒN' } }] }, { mood: 'scheme' }),
  S(18, 18, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 18, text: 'GIỎI BUÔN BÁN', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'BỊ CHÊ THAM LỢI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '1285', text: 'NGUYÊN MÔNG THẤT BẠI · CHUẨN BỊ LẦN BA', icon: 'sword', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(20, 20, 'triple', { rows: [{ at: 20, a: { icon: 'flag', text: 'THOÁT HOAN · ĐƯỜNG BỘ' }, b: { icon: 'ship', text: 'Ô MÃ NHI · ĐƯỜNG BIỂN' } }] }, { mood: 'scheme' }),
  S(21, 21, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'NUÔI ĐẠO QUÂN XA NHÀ', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'LÀ BÀI TOÁN KHÓ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'MỘT PHẦN LƯƠNG', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'ĐI ĐƯỜNG BIỂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'hero', { cast: 'vanho', expr: 'determined', pose: 'hips', name: 'TRƯƠNG VĂN HỔ', nameAt: 23, sub: 'CHỈ HUY ĐOÀN THUYỀN LƯƠNG' }, { mood: 'plot' }),
  S(24, 24, 'triple', { rows: [{ at: 24, a: { icon: 'ship', text: 'PHÍ CỦNG THÌN' }, b: { icon: 'ship', text: 'TỪ KHÁNH · ĐI SAU TIẾP VẬN' } }] }, { mood: 'scheme' }),
  D3(25, 25, [2, 7], [50, 12, 44], [86, 4, 0], [40, 11, 40], [76, 4, 0], { labels: [{ at: 25, text: '17 VẠN THẠCH LƯƠNG · THEO SỬ CŨ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'SỐ THUYỀN · SỐ LƯƠNG', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'CÁC SÁCH CHÉP KHÁC NHAU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'events', { items: [{ at: 27, year: 'CUỐI 1287', text: 'Ô MÃ NHI RỜI KHÂM CHÂU · TÁCH KHỎI ĐOÀN LƯƠNG', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  D3(28, 28, [5, 9], [-14, 9, 4], [6, 5, -26], [-8, 8, -2], [6, 5, -26], { labels: [{ at: 28, text: 'CUỐI ĐƯỜNG BIỂN · VÙNG ĐẢO VÂN ĐỒN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'scheme' }),
  S(29, 29, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'Ô MÃ NHI ĐẾN TRƯỚC', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'THUYỀN LƯƠNG CHƯA TỚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'endcard2', { l1: 'VÂN ĐỒN 1288', l2: 'PHẦN 1 · NGƯỜI GIỮ CỬA BIỂN' }, { mood: 'lose', hosts: false }),
];
