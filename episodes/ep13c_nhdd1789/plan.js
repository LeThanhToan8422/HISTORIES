// Scene plan ep13_nhdd1789 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '13', epLabel: 'TRẬN 13 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'quangtrung', label: 'QUANG TRUNG · QUÂN TÂY SƠN', col: '#f2c14e' }, R: { cast: 'tonsinghi', label: 'TÔN SĨ NGHỊ · QUÂN THANH', col: '#e59a8a' } },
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
const POINTS = { LS: { x: 640, y: 70, t: 'LẠNG SƠN' }, TL: { x: 400, y: 330, t: 'THĂNG LONG' }, NH: { x: 470, y: 450, t: 'NGỌC HỒI' }, HH: { x: 250, y: 520, t: 'HÀ HỒI' }, TD: { x: 300, y: 700, t: 'TAM ĐIỆP' }, PX: { x: 560, y: 860, t: 'PHÚ XUÂN' } };
const CAM = { z: [1.04, 1.12], shake: 4, pulse: { every: 0.4, amp: 0.035, from: 0 } };

export const PLAN = [
  S(1, 1, 'date', { date: '1789', kicker: 'PHẦN TRƯỚC · NGỌC HỒI', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'events', { items: [{ at: 2, year: '30.1.1789', text: 'MỒNG 5 TẾT KỶ DẬU', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'NGỌC HỒI', bigSize: 120, stakes: false, year: '1789', sub: 'PHẦN 3 · THĂNG LONG VÀ HỆ QUẢ', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'nhdd_flee', { labels: [{ at: 4, text: 'ĐẠI NAM LIỆT TRUYỆN · TÔN SĨ NGHỊ CƯỠI NGỰA CHẠY BẮC', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash' }),
  S(5, 5, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'SÔNG HỒNG', size: 48, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'MỘT CHIẾC CẦU PHAO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 6, text: 'SỬ VIỆT CHÉP', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'QUÂN CHEN NHAU · CẦU ĐỔ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'SỬ THANH CHÉP', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'TÔN SĨ NGHỊ CHO CẮT CẦU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'NHIỀU NGƯỜI', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'CHẾT ĐUỐI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 9, text: 'MỘT SỐ TÀI LIỆU GHI', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'HƠN 1 VẠN · KHÔNG THỐNG NHẤT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'BỎ LẠI ẤN TÍN', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'THEO NHIỀU NGUỒN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'nhdd_flee', { labels: [{ at: 11, text: 'LÊ CHIÊU THỐNG CHẠY THEO QUÂN THANH SANG TRUNG QUỐC', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash' }),
  S(12, 12, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'HẬU LÊ', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'TỪ ĐÂY CHẤM DỨT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'warmap', { points: POINTS, pins: [{ at: 13, id: 'TL', col: R_, label: 'THĂNG LONG', size: 34 }, { at: 13, id: 'LS', col: R_, pulse: true, label: 'LẠNG SƠN', size: 34 }], routes: [{ at: 13, a: 'TL', b: 'LS', col: R_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 13, text: 'ĐẠO VÂN NAM · Ô ĐẠI KINH · RÚT VỀ KHÔNG ĐÁNH', y: 940, size: 32, max: 36, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'nhdd_city', { labels: [{ at: 14, text: 'MỒNG 5 · QUANG TRUNG TIẾN VÀO THĂNG LONG', y: 92, size: 34, max: 34, fill: G_ }] }, { mood: 'lose' }),
  S(15, 15, 'nhdd_march', { labels: [{ at: 15, text: 'VOI CHIẾN · QUÂN TÂY SƠN QUA CÁC ĐỒN VỪA PHÁ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot', cam: { z: [1.02, 1.1] } }),
  S(16, 16, 'warmap', { points: POINTS, pins: [{ at: 16, id: 'TL', col: G_, label: 'THĂNG LONG', size: 34 }, { at: 16, id: 'LS', col: R_, pulse: true, label: 'LẠNG SƠN', size: 34 }], routes: [{ at: 16, a: 'TL', b: 'LS', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 16, text: 'ĐUỔI THEO QUÂN THANH · HY VỌNG BẮT TÔN SĨ NGHỊ', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(17, 17, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 17, text: 'THEO SỬ CŨ', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'KHOAN HỒNG VỚI HÀNG BINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 18, text: 'NHIỀU NGƯỜI', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'RA HÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'events', { items: [{ at: 19, year: 'MỒNG 7 TẾT', text: 'ĂN TẾT Ở THĂNG LONG · ĐÚNG LỜI HẸN', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(20, 20, 'events', { items: [{ at: 20, year: '25.1 – 30.1', text: 'CHIẾN DỊCH CHỈ KHOẢNG 5 NGÀY', icon: 'hourglass', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 21, text: 'QUÂN THANH', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'THIỆT HẠI BAO NHIÊU?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: 'SỬ NHÀ THANH', text: 'GẦN 12.000 XÉT TUẤT · 186 SĨ QUAN', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 23, text: 'NHIỀU SỬ GIA', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'SỐ THẬT CÒN LỚN HƠN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: 'NGUỒN PHƯƠNG TÂY', text: 'ƯỚC 2–5 VẠN QUÂN THANH CHẾT', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(25, 25, 'events', { items: [{ at: 25, year: 'PHÍA TÂY SƠN', text: 'GIÁO SĨ ƯỚC KHOẢNG 8.000 NGƯỜI', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 26, text: 'CÁC CON SỐ', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'CHỈ LÀ ƯỚC ĐOÁN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'nhdd_flee', { labels: [{ at: 27, text: 'ĐẠO QUÂN THANH BỊ ĐÁNH TAN TRONG VÀI NGÀY', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash' }),
  S(28, 28, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'PHÚC KHANG AN', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'THAY TÔN SĨ NGHỊ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 29, text: 'NGÔ THÌ NHẬM', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'SOẠN THƯ GỬI NHÀ THANH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 30, text: 'NĂM 1789', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'AN NAM QUỐC VƯƠNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'events', { items: [{ at: 31, year: '1790', text: 'VUA CÀN LONG MỪNG THỌ 80 TUỔI', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 32, text: 'SANG BẮC KINH', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'THEO SỬ VIỆT · NGƯỜI THAY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'events', { items: [{ at: 33, year: '1792', text: 'QUANG TRUNG QUA ĐỜI Ở PHÚ XUÂN', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(34, 34, 'nhdd_city', { labels: [{ at: 34, text: 'CHẤM DỨT CUỘC XÂM LƯỢC CỦA NHÀ THANH', y: 92, size: 34, max: 34, fill: G_ }] }, { mood: 'lose' }),
  S(35, 35, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 35, text: 'LÝ DO CHÍNH', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'SỬ GIA THƯỜNG NÊU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'triple', { rows: [{ at: 36, a: { icon: 'target', text: 'BẤT NGỜ · THẦN TỐC' }, b: { icon: 'flag', text: 'TẬP TRUNG · LÒNG DÂN' } }] }, { mood: 'scheme' }),
  S(37, 37, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 37, text: 'MỒNG 5 TẾT', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'HỘI GÒ ĐỐNG ĐA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'endcard2', { l1: 'NGỌC HỒI – ĐỐNG ĐA', l2: '1789 · ĐẠI PHÁ QUÂN THANH' }, { mood: 'lose', hosts: false }),
];
