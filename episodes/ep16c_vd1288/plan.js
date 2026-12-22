// Scene plan ep16_vd1288 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '16', epLabel: 'TRẬN 16 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b', three: true,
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
  S(1, 1, 'date', { date: '1288', kicker: 'PHẦN TRƯỚC · XIN HOÃN VÀI BA NGÀY', fleet: 'none' }, { mood: 'plot' }),
  D3(2, 2, [12, 15], [8, 13, 44], [40, 3, 0], [6, 12, 40], [32, 3, 0], { labels: [{ at: 2, text: 'THUYỀN LƯƠNG LỌT VÀO VÒNG VÂY', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'VÂN ĐỒN', bigSize: 130, stakes: false, year: '1288', sub: 'PHẦN 3 · THUYỀN LƯƠNG TAN VỠ', subAt: 3, ships: false }, { mood: 'plot' }),
  D3(4, 4, [15, 19], [-2, 9, 22], [24, 4, -6], [4, 10, 26], [28, 4, 0], { shake: 0.25, labels: [{ at: 4, text: 'QUÂN TA XÔNG RA TỪ CÁC ĐẢO', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash' }),
  S(5, 5, 'events', { items: [{ at: 5, year: 'NGUYÊN SỬ', text: 'CHẠM TRÁN KHOẢNG 30 THUYỀN GIAO CHỈ', icon: 'ship', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'LÚC ĐẦU', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'THƯƠNG VONG NGANG NHAU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  D3(7, 7, [17, 21], [10, 11, 32], [32, 4, 0], [18, 12, 34], [30, 4, 0], { shake: 0.3, labels: [{ at: 7, text: 'KHÔNG CÓ HỘ TỐNG · NHANH CHÓNG TAN VỠ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash' }),
  D3(8, 8, [19, 24], [18, 12, 36], [34, 3, 0], [26, 13, 36], [38, 3, 0], { shake: 0.25, labels: [{ at: 8, text: 'ĐUỔI ĐÁNH HÀNG CHỤC KM · TỚI CỬA LỤC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash' }),
  S(9, 9, 'events', { items: [{ at: 9, year: 'LỤC THỦY DƯƠNG', text: 'THUYỀN TA ĐÔNG HƠN · THUYỀN LƯƠNG KHÔNG ĐI NỔI', icon: 'ship', col: G_, max: 24 }] }, { mood: 'plot' }),
  D3(10, 10, [22, 28], [30, 13, 38], [38, 1, 0], [34, 14, 38], [40, 1, 0], { labels: [{ at: 10, text: 'GẠO ĐỔ XUỐNG BIỂN · THUYỀN BỊ ĐÁNH ĐẮM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash' }),
  D3(11, 11, [26, 31], [30, 13, 38], [38, 1, 0], [34, 14, 38], [40, 1, 0], { labels: [{ at: 11, text: 'LƯƠNG THỰC · KHÍ GIỚI THU KHÔNG XIẾT KỂ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash' }),
  D3(12, 12, [28, 33], [30, 13, 38], [38, 1, 0], [34, 14, 38], [40, 1, 0], { labels: [{ at: 12, text: 'NHIỀU GIẶC BỊ BẮT · LƯƠNG ĐẠI QUÂN BỊ CẮT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'lose' }),
  D3(13, 13, [28, 35], [24, 12, 34], [18, 3, -6], [14, 14, 30], [8, 4, -12], { labels: [{ at: 13, text: 'TRƯƠNG VĂN HỔ BỎ CHẠY TRÊN MỘT THUYỀN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'lose' }),
  S(14, 14, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'NƠI ÔNG CHẠY TỚI', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'CÁC SÁCH CHÉP KHÁC NHAU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'triple', { rows: [{ at: 15, a: { icon: 'map', text: 'NGUYÊN SỬ · QUỲNH CHÂU' }, b: { icon: 'map', text: 'AN NAM CHÍ LƯỢC · KHÂM CHÂU' } }] }, { mood: 'scheme' }),
  S(16, 16, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'HAI ĐOÀN LƯƠNG ĐI SAU', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'CŨNG KHÔNG TỚI ĐẠI VIỆT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'events', { items: [{ at: 17, year: 'PHÍ CỦNG THÌN', text: 'GẶP GIÓ NGƯỢC · TRÔI TỚI QUỲNH CHÂU', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(18, 18, 'events', { items: [{ at: 18, year: 'TỪ KHÁNH', text: 'ĐI LẠC TỚI CHIÊM THÀNH · VỀ QUẢNG ĐÔNG', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'LƯƠNG DÀNH CHO QUÂN NGUYÊN', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'MẤT SẠCH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 20, text: 'QUY MÔ THIỆT HẠI', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'CÁC NGUỒN KHÔNG THỐNG NHẤT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 21, text: 'SỬ VIỆT LẪN SỬ NGUYÊN', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'ĐỀU NHẬN: ĐOÀN LƯƠNG TAN VỠ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'QUÂN NGUYÊN Ở THĂNG LONG', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'CHỜ LƯƠNG KHÔNG THẤY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'hero', { cast: 'omanhi', expr: 'determined', pose: 'hips', name: 'Ô MÃ NHI', nameAt: 23, sub: 'BỊ SAI QUAY RA TÌM THUYỀN LƯƠNG' }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'Ô MÃ NHI', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'KHÔNG TÌM THẤY GÌ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'THOÁT HOAN CHO TƯỚNG', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'THU THÓC GẠO CỦA DÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'LƯƠNG KIẾM ĐƯỢC', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'KHÔNG ĐỦ NUÔI ĐẠI QUÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 27, text: 'CƯƠNG MỤC', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'THIẾU LƯƠNG · MẤT Ý CHÍ ĐÁNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'events', { items: [{ at: 28, year: 'CUỐI 3.1288', text: 'CÁC TƯỚNG NGUYÊN BÀN NHAU RÚT QUÂN', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(29, 29, 'events', { items: [{ at: 29, year: '9.4.1288', text: 'THỦY QUÂN NGUYÊN BỊ ĐÁNH TAN Ở BẠCH ĐẰNG', icon: 'ship', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(30, 30, 'hero', { cast: 'khanhdu', expr: 'determined', pose: 'hips', name: 'TRẦN KHÁNH DƯ', nameAt: 30, sub: 'THEO TOÀN THƯ · ĐƯỢC THA TỘI' }, { mood: 'plot' }),
  S(31, 31, 'triple', { rows: [{ at: 31, a: { icon: 'cross', text: 'TỪNG BỊ ĐÁNH ROI' }, b: { icon: 'target', text: 'CHUỘC LỖI BẰNG MỘT TRẬN' } }] }, { mood: 'scheme' }),
  S(32, 32, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 32, text: 'LỜI TỰA CHO', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'VẠN KIẾP TÔNG BÍ TRUYỀN THƯ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 33, text: 'TOÀN THƯ', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'CHÉP LẠI LỜI TỰA ẤY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'events', { items: [{ at: 34, year: '1339', text: 'KHÁNH DƯ MẤT Ở TRẠI AN TRUNG', icon: 'hourglass', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 35, text: 'VÂN ĐỒN KHÔNG PHẢI', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'TRẬN CUỐI NĂM 1288', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  D3(36, 36, [30, 36], [30, 13, 38], [38, 1, 0], [34, 14, 38], [40, 1, 0], { labels: [{ at: 36, text: 'ĐẠO QUÂN LỚN BỊ ĐÁNH TRÊN ĐƯỜNG TIẾP TẾ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'lose' }),
  S(37, 37, 'endcard2', { l1: 'VÂN ĐỒN 1288', l2: 'CẮT ĐỨT BỮA ĂN CỦA GIẶC' }, { mood: 'lose', hosts: false }),
];
