// Scene plan ep06_hbt40 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '06', epLabel: 'TRẬN 06 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'trungtrac', label: 'TRƯNG TRẮC · HAI BÀ TRƯNG', col: '#f2c14e' }, R: { cast: 'maviem', label: 'MÃ VIỆN · NHÀ HÁN', col: '#e59a8a' } },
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
const POINTS = { ML: { x: 420, y: 400, t: 'MÊ LINH' }, LB: { x: 660, y: 470, t: 'LÃNG BẠC' }, CK: { x: 250, y: 500, t: 'CẤM KHÊ' }, CC: { x: 300, y: 800, t: 'CỬU CHÂN' }, HAN: { x: 700, y: 70, t: 'NHÀ HÁN' }, N: { x: 330, y: 60, t: 'PHƯƠNG BẮC' } };
const CAM = { z: [1.04, 1.12], shake: 4, pulse: { every: 0.4, amp: 0.035, from: 0 } };

export const PLAN = [
  S(1, 1, 'date', { date: '40', kicker: 'MÙA XUÂN', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'hero', { cast: 'trungtrac', expr: 'determined', pose: 'hips', name: 'TRƯNG TRẮC', nameAt: 2, sub: 'DỰNG CỜ KHỞI NGHĨA' }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 3, text: 'TRƯNG NHỊ', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'EM GÁI CỦA TRƯNG TRẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'hbt_rally', { ph: [{ at: 4, v: 0, to: 1 }], labels: [{ at: 4, text: 'THÁI THÚ NHÀ HÁN PHẢI BỎ CHẠY', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 5, text: 'VÌ SAO HAI NGƯỜI PHỤ NỮ', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'LÀM NÊN CHUYỆN LỚN?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'titlecard', { kicker: 'KHỞI NGHĨA', big: 'HAI BÀ TRƯNG', bigSize: 96, stakes: false, year: '40 – 43', sub: 'PHẦN 1 · NGỌN LỬA MÊ LINH', subAt: 6, ships: false }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: '111 TCN', text: 'NHÀ TÂY HÁN DIỆT NAM VIỆT · LẬP GIAO CHỈ', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'TÍCH QUANG · NHÂM DIÊN', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'THÁI THÚ GIAO CHỈ · CỬU CHÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'LỄ NGHĨA · PHONG TỤC HÁN', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'HÔN NHÂN · ĂN MẶC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'NGUY CƠ MẤT', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'CÁCH SỐNG RIÊNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'THÁI THÚ TÔ ĐỊNH', size: 48, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'THAM LAM · TÀN BẠO', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'THEO SỬ CŨ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'THUẾ KHÓA · PHU DỊCH', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'NGÀY CÀNG NẶNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'march', { side: 'h', flagText: '漢', labels: [{ at: 14, text: 'DÙNG LUẬT HÁN TRÓI BUỘC NGƯỜI VIỆT', y: 92, size: 36, max: 30, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'warmap', { points: POINTS, pins: [{ at: 15, id: 'ML', col: G_, pulse: true, label: 'MÊ LINH', size: 34 }], routes: [], labels: [{ at: 15, text: 'MÊ LINH · GIA ĐÌNH LẠC TƯỚNG', y: 940, size: 34, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(16, 16, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 16, text: 'THI SÁCH', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'LẠC TƯỚNG VÙNG CHU DIÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'NHIỀU SỬ SÁCH CHÉP', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'TÔ ĐỊNH GIẾT THI SÁCH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 18, text: 'NGUỒN KHÁC KỂ KHÁC', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'AI CŨNG NHẮC: ÁCH CAI TRỊ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'hbt_rally', { ph: [{ at: 19, v: 0, to: 1 }], labels: [{ at: 19, text: 'TƯƠNG TRUYỀN · LỄ THỀ Ở HÁT MÔN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'events', { items: [{ at: 20, year: 'THÁNG 2 · 40', text: 'TRƯNG TRẮC NỔI DẬY · CHIẾM THÀNH ẤP', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(21, 21, 'hbt_rally', { ph: [{ at: 21, v: 0, to: 1 }], labels: [{ at: 21, text: 'CÁC THỦ LĨNH HƯỞNG ỨNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'warmap', { points: POINTS, pins: [{ at: 22, id: 'ML', col: G_, pulse: true, label: 'MÊ LINH', size: 34 }, { at: 22, id: 'CC', col: G_, label: 'CỬU CHÂN', size: 34 }], routes: [{ at: 22, a: 'ML', b: 'CC', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 22, text: 'LAN SANG CỬU CHÂN · NHẬT NAM · HỢP PHỐ', y: 940, size: 34, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(23, 23, 'hbt_rally', { fleeAt: 23, labels: [{ at: 23, text: 'TÔ ĐỊNH BỎ CHẠY VỀ NAM HẢI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 24, text: '65 THÀNH', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'THEO CÁC BỘ SỬ XƯA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 25, text: 'CON SỐ CÒN', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'TRANH CÃI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 26, text: 'NGÔ THÌ SĨ', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'ĐẾM LẠI CHỈ ĐƯỢC 56 THÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'warmap', { points: POINTS, pins: [{ at: 27, id: 'ML', col: G_, pulse: true, label: 'MÊ LINH', size: 34 }, { at: 27, id: 'CC', col: G_, label: 'CỬU CHÂN', size: 34 }], routes: [], labels: [{ at: 27, text: 'MỘT CUỘC NỔI DẬY RẤT RỘNG', y: 940, size: 34, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(28, 28, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 28, text: 'TƯƠNG TRUYỀN', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'NHIỀU NỮ TƯỚNG CÙNG CẦM QUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'hero', { cast: 'trungtrac', expr: 'determined', pose: 'hips', name: 'TRƯNG VƯƠNG', nameAt: 29, sub: 'ĐƯỢC TÔN LÀM VUA' }, { mood: 'plot' }),
  S(30, 30, 'warmap', { points: POINTS, pins: [{ at: 30, id: 'ML', col: G_, pulse: true, label: 'MÊ LINH', size: 34 }], routes: [], labels: [{ at: 30, text: 'TRƯNG VƯƠNG ĐÓNG ĐÔ Ở MÊ LINH', y: 940, size: 34, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(31, 31, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 31, text: 'GHI CHÉP CÒN RẤT ÍT', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'VỀ CÁCH BÀ CAI QUẢN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 32, text: 'SAU HƠN 150 NĂM', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'NGƯỜI VIỆT TỰ ĐỨNG ĐẦU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'VUA HÁN QUANG VŨ', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'KHÔNG CHỊU MẤT GIAO CHỈ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'hero', { cast: 'maviem', expr: 'determined', pose: 'hips', name: 'MÃ VIỆN', nameAt: 34, sub: 'LÃO TƯỚNG NHÀ HÁN' }, { mood: 'plot' }),
  S(35, 35, 'endcard2', { l1: 'HAI BÀ TRƯNG · PHẦN 1', l2: 'NGỌN LỬA MÊ LINH' }, { mood: 'lose', hosts: false }),
];
