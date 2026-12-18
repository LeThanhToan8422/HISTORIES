// Scene plan ep07_lh981 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '07', epLabel: 'TRẬN 07 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'lehoan', label: 'LÊ HOÀN · ĐẠI CỒ VIỆT', col: '#f2c14e' }, R: { cast: 'haunhanbao', label: 'HẦU NHÂN BẢO · QUÂN TỐNG', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '979', kicker: 'CUỐI NĂM', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'NƯỚC MẤT CẢ VUA', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'LẪN CON TRƯỞNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'NHÀ TỐNG', size: 48, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'SẴN SÀNG VƯỢT BIÊN GIỚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 4, text: 'TIN NƯỚC RỐI LOẠN', size: 48, max: 20, fill: R_ }, { at: 4, dl: 1.8, text: 'SẼ TỰ ĐỔ?', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'LÊ HOÀN', bigSize: 120, stakes: false, year: '981', sub: 'PHẦN 1 · NGÔI VUA GIỮA BÃO', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '968', text: 'ĐINH BỘ LĨNH DẸP 12 SỨ QUÂN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: 'ĐẠI CỒ VIỆT', text: 'KINH ĐÔ HOA LƯ', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 8, text: 'PHƯƠNG BẮC PHONG TƯỚC', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'CHO CHA CON NHÀ ĐINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'NỀN THỐNG NHẤT', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'CÒN RẤT MỚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'events', { items: [{ at: 10, year: 'CUỐI 979', text: 'ĐINH TIÊN HOÀNG · ĐINH LIỄN BỊ ÁM SÁT', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'ĐINH TOÀN', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'NỐI NGÔI CÒN NHỎ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'hero', { cast: 'lehoan', expr: 'determined', pose: 'hips', name: 'LÊ HOÀN', nameAt: 12, sub: 'THẬP ĐẠO TƯỚNG QUÂN · NHIẾP CHÍNH' }, { mood: 'plot' }),
  S(13, 13, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'TRIỀU ĐÌNH BẤT ỔN', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'NHIỀU NƠI CHỐNG ĐỐI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'TIN VỀ NHÀ TỐNG', size: 48, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'QUAN TỐNG TÂU', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'ĐẠI CỒ VIỆT RỐI REN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'TỐNG THÁI TÔNG', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'THẤY LÀ DỊP TỐT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'CỚ XUẤT QUÂN', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'LÊ HOÀN CHUYÊN QUYỀN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'hero', { cast: 'haunhanbao', expr: 'determined', pose: 'hips', name: 'HẦU NHÂN BẢO', nameAt: 18, sub: 'CHỈ HUY CUỘC TIẾN QUÂN · 980' }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'CÙNG ĐI', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'TÔN TOÀN HƯNG · LƯU TRỪNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'HẠ CHIẾU', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'CHINH PHẠT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'THƯ NGẠO MẠN', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'KẺ CƯỠNG LẠI SẼ BỊ TRỊ TỘI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'triple', { rows: [{ at: 22, a: { icon: 'ship', text: 'ĐẠO THỦY' }, b: { icon: 'sword', text: 'ĐẠO BỘ' } }] }, { mood: 'scheme' }),
  S(23, 23, 'lh_river', { ph: [{ at: 23, v: 0.3, to: 1.2 }], labels: [{ at: 23, text: 'NHIỀU HƯỚNG · LẠNG SƠN → BẠCH ĐẰNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'KHOẢNG 3 ĐẾN 4 VẠN', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'ƯỚC TÍNH CỦA NGHIÊN CỨU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 25, text: 'HOA LƯ', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'BÀN VIỆC CHỐNG GIẶC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 26, text: 'PHẠM CỰ LẠNG', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'CÙNG CÁC TƯỚNG TÔN NGƯỜI CẦM QUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'hero', { cast: 'lehoan', expr: 'determined', pose: 'hips', name: 'LÊ HOÀN', nameAt: 27, sub: 'ÁO LONG CỔN · THEO SỬ CŨ' }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 28, text: 'THÁI HẬU DƯƠNG VÂN NGA', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'TRAO NGÔI CHO LÊ HOÀN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'events', { items: [{ at: 29, year: '980', text: 'LÊ HOÀN LÊN NGÔI · THIÊN PHÚC', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 30, text: 'VỀ SAU SỬ GỌI', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'LÊ ĐẠI HÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 31, text: 'TỪ TƯỚNG NHIẾP CHÍNH', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'THÀNH VUA · TỔNG CHỈ HUY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 32, text: 'ĐÍCH THÂN', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'CẦM QUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 33, text: 'DỰNG THÀNH BÌNH LỖ', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'TRẬN ĐỊA QUAN TRỌNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'lh_river', { ph: [{ at: 34, v: 0.3, to: 1.2 }], labels: [{ at: 34, text: 'CẮM CỌC SÔNG BẠCH ĐẰNG · NHƯ 938', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 35, text: 'CHẶN ĐẠO THỦY', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'CẦM CHÂN ĐẠO BỘ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 36, text: 'PHÍA BẮC', size: 48, max: 20, fill: R_ }, { at: 36, dl: 1.8, text: 'QUÂN TỐNG SẴN SÀNG TIẾN XUỐNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(37, 37, 'endcard2', { l1: 'LÊ HOÀN 981', l2: 'PHẦN 1 · NGÔI VUA GIỮA BÃO' }, { mood: 'lose', hosts: false }),
];
