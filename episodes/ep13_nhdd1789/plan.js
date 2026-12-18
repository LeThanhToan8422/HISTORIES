// Scene plan ep13_nhdd1789 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '13', epLabel: 'TRẬN 13 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'warmap', { points: POINTS, pins: [{ at: 1, id: 'TL', col: R_, pulse: true, label: 'THĂNG LONG', size: 34 }, { at: 1, id: 'LS', col: R_, label: 'LẠNG SƠN', size: 34 }], routes: [{ at: 1, a: 'LS', b: 'TL', col: R_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 1, text: 'CUỐI 1788 · QUÂN THANH VÀO THĂNG LONG', y: 940, size: 32, max: 36, fill: R_ }] }, { mood: 'doom' }),
  S(2, 2, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'QUÂN THANH TIN', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'MỌI VIỆC ĐÃ XONG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'LÊ CHIÊU THỐNG', size: 48, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'ĐƯỢC ĐƯA TRỞ LẠI NGÔI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'warmap', { points: POINTS, pins: [{ at: 4, id: 'PX', col: G_, pulse: true, label: 'PHÚ XUÂN', size: 34 }], routes: [], labels: [{ at: 4, text: 'NHƯNG Ở PHƯƠNG NAM · NGUYỄN HUỆ ĐÃ NHẬN TIN', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(5, 5, 'nhdd_march', { labels: [{ at: 5, text: 'XƯNG HOÀNG ĐẾ · DẪN QUÂN RA BẮC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot', cam: { z: [1.02, 1.1] } }),
  S(6, 6, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'NGỌC HỒI', bigSize: 120, stakes: false, year: '1789', sub: 'PHẦN 1 · QUÂN THANH TRÀN XUỐNG', subAt: 6, ships: false }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: '1786', text: 'NGUYỄN HUỆ RA BẮC HÀ · ĐÁNH CHÚA TRỊNH', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '1787', text: 'LÊ CHIÊU THỐNG NỐI NGÔI · RỒI BỎ CHẠY', icon: 'crown', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '1788', text: 'NGUYỄN HUỆ RA BẮC LẦN HAI', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(10, 10, 'warmap', { points: POINTS, pins: [{ at: 10, id: 'TL', col: G_, pulse: true, label: 'THĂNG LONG', size: 34 }, { at: 10, id: 'PX', col: G_, label: 'PHÚ XUÂN', size: 34 }], routes: [{ at: 10, a: 'TL', b: 'PX', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 10, text: 'GIAO NGÔ VĂN SỞ GIỮ THĂNG LONG · VỀ PHÚ XUÂN', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(11, 11, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'LÊ CHIÊU THỐNG', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'KHÔNG CHỊU BÓ TAY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'warmap', { points: POINTS, pins: [{ at: 12, id: 'LS', col: R_, pulse: true, label: 'LẠNG SƠN', size: 34 }], routes: [], labels: [{ at: 12, text: 'LONG CHÂU · QUẢNG TÂY · XIN NHÀ THANH GIÚP', y: 940, size: 32, max: 36, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'VUA CÀN LONG NHẬN LỜI', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'KHÔI PHỤC NHÀ LÊ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'hero', { cast: 'tonsinghi', expr: 'determined', pose: 'hips', name: 'TÔN SĨ NGHỊ', nameAt: 14, sub: 'TỔNG ĐỐC LƯỠNG QUẢNG · ĐEM QUÂN SANG' }, { mood: 'plot' }),
  S(15, 15, 'events', { items: [{ at: 15, year: 'CUỐI 10 ÂM LỊCH', text: 'QUÂN THANH CHIA ĐƯỜNG TIẾN VÀO', icon: 'sword', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(16, 16, 'warmap', { points: POINTS, pins: [{ at: 16, id: 'LS', col: R_, label: 'LẠNG SƠN', size: 34 }, { at: 16, id: 'TL', col: R_, pulse: true, label: 'THĂNG LONG', size: 34 }], routes: [{ at: 16, a: 'LS', b: 'TL', col: R_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 16, text: 'MŨI CHÍNH · TÔN SĨ NGHỊ · NAM QUAN · LẠNG SƠN', y: 940, size: 32, max: 36, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 17, text: 'NGÔ THÌ NHẬM', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'KHUYÊN LUI BINH · GIỮ SỨC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'warmap', { points: POINTS, pins: [{ at: 18, id: 'TD', col: G_, pulse: true, label: 'TAM ĐIỆP', size: 34 }, { at: 18, id: 'TL', col: R_, label: 'THĂNG LONG', size: 34 }], routes: [{ at: 18, a: 'TL', b: 'TD', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 18, text: 'LUI VỀ TAM ĐIỆP · NINH BÌNH · THANH HÓA', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(19, 19, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'QUÂN THANH VÀO KINH THÀNH', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'GẦN NHƯ KHÔNG BỊ CẢN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'LỄ ĐƯA LÊ CHIÊU THỐNG', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'TRỞ LẠI NGÔI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'warmap', { points: POINTS, pins: [{ at: 21, id: 'HH', col: R_, label: 'HÀ HỒI', size: 34 }, { at: 21, id: 'NH', col: R_, label: 'NGỌC HỒI', size: 34 }, { at: 21, id: 'TL', col: R_, pulse: true, label: 'THĂNG LONG', size: 34 }], routes: [], labels: [{ at: 21, text: 'ĐỒN HÀ HỒI · NGỌC HỒI · KHƯƠNG THƯỢNG', y: 940, size: 32, max: 36, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'ĐỊNH ĂN TẾT XONG', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'RỒI TIẾN VÀO NAM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'events', { items: [{ at: 23, year: '24.11 ÂM LỊCH', text: 'TIN DỮ ĐẾN PHÚ XUÂN', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(24, 24, 'hero', { cast: 'quangtrung', expr: 'determined', pose: 'hips', name: 'QUANG TRUNG', nameAt: 24, sub: 'NGUYỄN HUỆ LÊN NGÔI · 22.12.1788' }, { mood: 'plot' }),
  S(25, 25, 'warmap', { points: POINTS, pins: [{ at: 25, id: 'PX', col: G_, label: 'PHÚ XUÂN', size: 34 }, { at: 25, id: 'TD', col: G_, pulse: true, label: 'TAM ĐIỆP', size: 34 }], routes: [{ at: 25, a: 'PX', b: 'TD', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 25, text: 'QUANG TRUNG DẪN QUÂN RA BẮC', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(26, 26, 'events', { items: [{ at: 26, year: 'NGHỆ AN', text: 'TUYỂN QUÂN · HỎI Ý NGUYỄN THIẾP', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(27, 27, 'nhdd_march', { labels: [{ at: 27, text: 'QUÂN LỚN DẦN · KHOẢNG 10 VẠN (SỬ CŨ)', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot', cam: { z: [1.02, 1.1] } }),
  S(28, 28, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 28, text: 'THANH HÓA · THỌ HẠC', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'LỄ THỆ SƯ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'THƯ GIẢ VỜ XIN HÒA', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'TÔN SĨ NGHỊ CHỦ QUAN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'date', { date: '15.1.1789', kicker: '20 THÁNG CHẠP', fleet: 'none' }, { mood: 'plot' }),
  S(31, 31, 'warmap', { points: POINTS, pins: [{ at: 31, id: 'TD', col: G_, pulse: true, label: 'TAM ĐIỆP', size: 34 }], routes: [], labels: [{ at: 31, text: 'TAM ĐIỆP · HỘI QUÂN VỚI NGÔ VĂN SỞ', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(32, 32, 'triple', { rows: [{ at: 32, a: { icon: 'flag', text: 'CHIA QUÂN' }, b: { icon: 'target', text: 'THÀNH 5 ĐẠO' } }] }, { mood: 'scheme' }),
  S(33, 33, 'warmap', { points: POINTS, pins: [{ at: 33, id: 'TD', col: G_, label: 'TAM ĐIỆP', size: 34 }, { at: 33, id: 'NH', col: G_, label: 'NGỌC HỒI', size: 34 }, { at: 33, id: 'TL', col: R_, pulse: true, label: 'THĂNG LONG', size: 34 }], routes: [{ at: 33, a: 'TD', b: 'NH', col: G_, bend: 0.2, w: 14, dur: 1.8 }, { at: 33, a: 'NH', b: 'TL', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 33, text: 'ĐẠO CHỦ LỰC · ĐÁNH PHÍA NAM THĂNG LONG', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(34, 34, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 34, text: 'HAI ĐẠO THỦY', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'RA HẢI DƯƠNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'nhdd_march', { labels: [{ at: 35, text: 'KỴ BINH · VOI CHIẾN · ĐÔ ĐỐC LONG VÀ BẢO', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot', cam: { z: [1.02, 1.1] } }),
  S(36, 36, 'events', { items: [{ at: 36, year: 'MỒNG 6 THÁNG GIÊNG', text: 'QUÂN THANH ĐỊNH TIẾN VÀO NAM', icon: 'hourglass', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(37, 37, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 37, text: 'QUANG TRUNG', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'RA TAY TRƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 38, text: 'ĂN TẾT SỚM', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'HẸN MỒNG 7 Ở THĂNG LONG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'endcard2', { l1: 'NGỌC HỒI – ĐỐNG ĐA', l2: 'PHẦN 1 · QUÂN THANH TRÀN XUỐNG' }, { mood: 'lose', hosts: false }),
];
