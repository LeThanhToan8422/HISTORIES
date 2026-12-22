// Scene plan ep05_cdht1285 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '05', epLabel: 'TRẬN 05 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'quangkhai', label: 'TRẦN QUANG KHẢI · NHÀ TRẦN', col: '#f2c14e' }, R: { cast: 'toado', label: 'TOA ĐÔ · QUÂN NGUYÊN', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1285', kicker: 'PHẦN TRƯỚC · THÁNG 2', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'THĂNG LONG THẤT THỦ', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'VUA TRẦN VẪN THOÁT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'CHƯƠNG DƯƠNG', bigSize: 104, stakes: false, year: '1285', sub: 'PHẦN 2 · NHỮNG THÁNG KHÓ KHĂN', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 4, text: 'GIẶC TỪ PHÍA BẮC', size: 48, max: 20, fill: R_ }, { at: 4, dl: 1.8, text: 'VÀ TỪ PHÍA NAM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'riverbattle', { ph: [{ at: 5, v: 0, to: 0.8 }], labels: [{ at: 5, text: 'QUÂN TRẦN RÚT XUÔI SÔNG HỒNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'events', { items: [{ at: 6, year: 'CUỐI 2.1285', text: 'TRẦN BÌNH TRỌNG CHẶN HẬU · ĐÀ MẠC', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'QUÂN ÍT HƠN NHIỀU', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'ÔNG BỊ BẮT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 8, text: 'THEO TOÀN THƯ', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'NHẤT QUYẾT KHÔNG HÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 9, text: 'THÀ LÀM MA NƯỚC NAM', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'HƠN LÀM VƯƠNG ĐẤT BẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'BỊ GIẾT', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'CUỐI THÁNG 2 · ĐẦU THÁNG 3', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 11, text: 'CHẶN HẬU TRỌN VẸN', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'VUA TÔI RÚT AN TOÀN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'events', { items: [{ at: 12, year: 'ĐẦU THÁNG 3', text: 'TOA ĐÔ ĐÁNH RA TỪ CHIÊM THÀNH', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(13, 13, 'hero', { cast: 'toado', expr: 'determined', pose: 'hips', name: 'TOA ĐÔ', nameAt: 13, sub: 'ĐẠO QUÂN PHÍA NAM · BỐ CHÍNH · NGHỆ AN' }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'TƯỚNG TRẦN Ở PHÍA NAM', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'PHẢI LUI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'events', { items: [{ at: 15, year: '15.3', text: 'TRẦN ÍCH TẮC RA HÀNG QUÂN NGUYÊN', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'MỘT NGƯỜI HOÀNG TỘC', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'QUAY LƯNG TRIỀU ĐÌNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'TRẦN NHẬT DUẬT', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'RÚT TỪ SÔNG CHẢY VỀ BẠCH HẠC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'LÒNG NGƯỜI', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'DỄ DAO ĐỘNG NHẤT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 19, text: 'THEO SỬ CŨ', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'VUA HỎI: ĐÁNH HAY HÀNG?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'hero', { cast: 'hungdao', expr: 'determined', pose: 'hips', name: 'HƯNG ĐẠO VƯƠNG', nameAt: 20, sub: 'XIN CHÉM ĐẦU THẦN TRƯỚC RỒI HÀNG' }, { mood: 'plot' }),
  S(21, 21, 'events', { items: [{ at: 21, year: 'ĐẦU THÁNG 4', text: 'ĐƯA VUA VỀ THANH HÓA', icon: 'ship', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(22, 22, 'riverbattle', { ph: [{ at: 22, v: 0, to: 1 }], labels: [{ at: 22, text: 'QUÂN NGUYÊN TRUY ĐUỔI KHÔNG THẤY VUA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 23, text: 'THUYỀN GIẢ', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'ĐÁNH LẠC HƯỚNG TRUY BINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: 'GIỮA THÁNG 4', text: 'Ô MÃ NHI XUỐNG THIÊN TRƯỜNG · TOA ĐÔ LẠI VÀO THANH HÓA', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 25, text: 'CẢ HAI', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'KHÔNG BẮT ĐƯỢC VUA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'CÀNG ĐI SÂU', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'CÀNG XA HẬU PHƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'QUÂN NGUYÊN BỊ', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'CĂNG RA TRÊN ĐỊA BÀN RỘNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'triple', { rows: [{ at: 28, a: { icon: 'cross', text: 'THIẾU LƯƠNG THỰC' }, b: { icon: 'cross', text: 'THIẾU KHÍ GIỚI' } }] }, { mood: 'scheme' }),
  S(29, 29, 'triple', { rows: [{ at: 29, a: { icon: 'wave', text: 'KHÍ HẬU NÓNG ẨM' }, b: { icon: 'hourglass', text: 'QUÂN BẮC MỎI MỆT' } }] }, { mood: 'scheme' }),
  S(30, 30, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'THOÁT HOAN GỌI', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'TOA ĐÔ · Ô MÃ NHI VỀ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'hero', { cast: 'quangkhai', expr: 'determined', pose: 'hips', name: 'TRẦN QUANG KHẢI', nameAt: 31, sub: 'BÁO TIN VỀ TRIỀU ĐÌNH' }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 32, text: 'ĐÂY LÀ CƠ HỘI', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'CỦA QUÂN TRẦN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 33, text: 'CHẶN ĐẠO QUÂN NAM', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'KHÔNG CHO HỢP QUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 34, text: 'TRẦN NHẬT DUẬT', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'CÙNG NGUYỄN KHOÁI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'endcard2', { l1: 'CHƯƠNG DƯƠNG 1285', l2: 'PHẦN 2 · NHỮNG THÁNG KHÓ KHĂN' }, { mood: 'lose', hosts: false }),
];
