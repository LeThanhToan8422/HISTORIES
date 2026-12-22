// Scene plan ep16_vd1288 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '16', epLabel: 'TRẬN 16 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b', three: true,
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
  S(1, 1, 'date', { date: '1287', kicker: 'PHẦN TRƯỚC · CUỐI NĂM', fleet: 'none' }, { mood: 'plot' }),
  D3(2, 2, [5, 9], [-12, 9, 26], [12, 4, -12], [-4, 10, 20], [18, 5, -14], { labels: [{ at: 2, text: 'VÂN ĐỒN · DO KHÁNH DƯ TRẤN GIỮ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'hero', { cast: 'khanhdu', expr: 'determined', pose: 'hips', name: 'TRẦN KHÁNH DƯ', nameAt: 3, sub: 'LIỆU CHẶN NỔI GIẶC?' }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'VÂN ĐỒN', bigSize: 130, stakes: false, year: '1288', sub: 'PHẦN 2 · LỜI XIN HOÃN', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'KHÁNH DƯ ĐÁNH GIẶC', size: 48, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'BỊ THUA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'events', { items: [{ at: 6, year: 'VẠN NINH', text: 'THỦY QUÂN NGUYÊN ÁP SÁT · NAY LÀ MÓNG CÁI', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(7, 7, 'hero', { cast: 'omanhi', expr: 'determined', pose: 'hips', name: 'Ô MÃ NHI', nameAt: 7, sub: 'THỦY QUÂN NGUYÊN · CÙNG PHÀN TIẾP' }, { mood: 'plot' }),
  D3(8, 8, [5, 9.5], [-2, 9, 22], [24, 4, -6], [4, 10, 26], [28, 4, 0], { shake: 0.2, labels: [{ at: 8, text: 'GIAO CHIẾN Ở VÂN ĐỒN · KHÔNG GIỮ NỔI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'grim' }),
  S(9, 9, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'Ô MÃ NHI CHO RẰNG', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'THỦY QUÂN TRẦN ĐÃ YẾU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'KHÔNG DỪNG LẠI', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'ĐỂ TRUY QUÉT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'events', { items: [{ at: 11, year: 'VẠN KIẾP', text: 'ĐI THẲNG THEO CỬA SÔNG BẠCH ĐẰNG', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(12, 12, 'events', { items: [{ at: 12, year: 'ĐẦU 1.1288', text: 'THOÁT HOAN LẬP CĂN CỨ Ở VẠN KIẾP', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'KẾ HOẠCH CỦA NGUYÊN', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'THỦY QUÂN BẢO VỆ THUYỀN LƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'Ô MÃ NHI BỎ MẶC', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'ĐOÀN THUYỀN LƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  D3(15, 15, [0, 5], [38, 16, 58], [80, 3, 0], [50, 13, 48], [64, 4, 0], { labels: [{ at: 15, text: 'ĐƯỜNG BIỂN PHÍA SAU TRỐNG TRẢI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'THƯỢNG HOÀNG THÁNH TÔNG', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'NỔI GIẬN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'events', { items: [{ at: 17, year: 'LỆNH TRIỆU', text: 'TRUNG SỨ ĐẾN VÂN ĐỒN · TRỊ TỘI', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'QUÂN PHÁP RẤT NGHIÊM', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'KỂ CẢ NGƯỜI TRONG HOÀNG TỘC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'triple', { rows: [{ at: 19, a: { icon: 'cross', text: 'TỪNG BỊ ĐÁNH 100 ROI' }, b: { icon: 'dagger', text: 'BỊ TƯỚC BINH QUYỀN' } }] }, { mood: 'scheme' }),
  S(20, 20, 'hero', { cast: 'khanhdu', expr: 'determined', pose: 'hips', name: 'TRẦN KHÁNH DƯ', nameAt: 20, sub: 'BIẾT MÌNH CÓ THỂ BỊ XỬ NẶNG' }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 21, text: 'THEO QUÂN LUẬT', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'XIN CHỊU TỘI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 22, text: 'XIN HOÃN VÀI BA NGÀY', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'LẬP CÔNG CHUỘC TỘI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 23, text: 'VIÊN TRUNG SỨ', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'ĐỒNG Ý', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: 'VÀI BA NGÀY', text: 'TOÀN BỘ THỜI GIAN ÔNG CÓ', icon: 'hourglass', col: R_, max: 24 }] }, { mood: 'doom' }),
  D3(25, 25, [6, 10], [-10, 9, 24], [14, 4, -10], [-2, 8, 18], [16, 5, -14], { labels: [{ at: 25, text: 'KHÁNH DƯ NHÌN RA ĐIỀU BỊ BỎ SÓT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'scheme' }),
  S(26, 26, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 26, text: 'ĐẠI QUÂN ĐI TRƯỚC', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'LƯƠNG ẮT ĐI SAU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  D3(27, 27, [2, 7], [50, 12, 44], [86, 4, 0], [40, 11, 40], [76, 4, 0], { labels: [{ at: 27, text: 'THUYỀN LƯƠNG NẶNG · CHẬM · KHÔNG HỘ TỐNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 28, text: 'MỤC TIÊU QUYẾT ĐỊNH', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'NGUỒN LƯƠNG CỦA QUÂN NGUYÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  D3(29, 29, [5, 9], [-10, 9, 24], [14, 4, -10], [-2, 8, 18], [16, 5, -14], { labels: [{ at: 29, text: 'GOM BINH THUYỀN CÒN SÓT SAU TRẬN THUA', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'scheme' }),
  D3(30, 30, [6, 10], [-12, 9, 26], [12, 4, -12], [-4, 10, 20], [18, 5, -14], { labels: [{ at: 30, text: 'BỐ TRÍ QUÂN · DỌC TUYẾN TỚI CỬA LỤC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'scheme' }),
  D3(31, 31, [7, 10], [-14, 9, 4], [6, 5, -26], [-8, 8, -2], [6, 5, -26], { labels: [{ at: 31, text: 'QUẦN ĐẢO ĐÁ VÔI · NHIỀU LUỒNG LẠCH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'scheme' }),
  S(32, 32, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 32, text: 'MỘT TRẬN THUA · MỘT LỜI XIN HOÃN', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'MỘT CANH BẠC CUỐI CÙNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  D3(33, 33, [1, 6], [38, 16, 58], [80, 3, 0], [50, 13, 48], [64, 4, 0], { labels: [{ at: 33, text: 'THUYỀN LƯƠNG ĐI TRÊN BIỂN MÙA ĐÔNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  D3(34, 34, [5, 9], [50, 12, 44], [86, 4, 0], [40, 11, 40], [76, 4, 0], { labels: [{ at: 34, text: 'KHÔNG BIẾT BẪY ĐÃ GIĂNG SẴN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 35, text: 'NGÀY GIỜ TRẬN ĐÁNH', size: 48, max: 20, fill: R_ }, { at: 35, dl: 1.8, text: 'CÁC NGUỒN CHÉP KHÁC NHAU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(36, 36, 'triple', { rows: [{ at: 36, a: { icon: 'scroll', text: 'CUỐI 12.1287' }, b: { icon: 'scroll', text: 'ĐẦU 1288' } }] }, { mood: 'scheme' }),
  D3(37, 37, [9, 13], [8, 13, 44], [40, 3, 0], [6, 12, 40], [32, 3, 0], { labels: [{ at: 37, text: 'THUYỀN LƯƠNG VÀO VÙNG ĐẢO VÂN ĐỒN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'doom' }),
  D3(38, 38, [12, 16], [-2, 9, 22], [24, 4, -6], [4, 10, 26], [28, 4, 0], { shake: 0.25, labels: [{ at: 38, text: 'QUÂN TA LAO RA TỪ GIỮA CÁC ĐẢO', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash' }),
  S(39, 39, 'endcard2', { l1: 'VÂN ĐỒN 1288', l2: 'PHẦN 2 · LỜI XIN HOÃN' }, { mood: 'lose', hosts: false }),
];
