// Scene plan ep06_hbt40 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '06', epLabel: 'TRẬN 06 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '40', kicker: 'PHẦN TRƯỚC · MÊ LINH', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'NHÀ HÁN KHÔNG CHỊU', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'BỎ GIAO CHỈ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'hero', { cast: 'maviem', expr: 'determined', pose: 'hips', name: 'MÃ VIỆN', nameAt: 3, sub: 'TƯỚNG TỪNG TRẢI TRẬN MẠC' }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'HAI BÀ TRƯNG', big: 'LÃNG BẠC', bigSize: 110, stakes: false, year: '42', sub: 'PHẦN 2 · PHỤC BA TƯỚNG QUÂN XUỐNG NAM', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'MÃ VIỆN', size: 48, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'TỪNG CHINH CHIẾN Ở TÂY BẮC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'LƯU LONG PHÓ TƯỚNG', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'ĐOÀN CHÍ · THUYỀN LẦU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'VIỄN CHINH ĐƯỜNG DÀI', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'TỪ BẮC XUỐNG GIAO CHỈ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 8, text: 'QUÂN SỐ', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'CÁC SÁCH CHÉP KHÁC NHAU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'HẬU HÁN THƯ', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: '~2 VẠN QUÂN · 2.000+ THUYỀN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 10, text: 'HỌC GIẢ HIỆN ĐẠI', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'QUÂN CHÍNH QUY ~1 VẠN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'march', { side: 'h', flagText: '漢', labels: [{ at: 11, text: 'MỘT ĐẠO QUÂN LỚN, QUEN ĐÁNH TRẬN', y: 92, size: 36, max: 30, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'ĐƯỜNG ĐI', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'KHÔNG DỄ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'march', { side: 'h', flagText: '漢', labels: [{ at: 13, text: 'VƯỢT RỪNG NÚI XUỐNG PHÍA NAM', y: 92, size: 36, max: 30, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'ĐOÀN CHÍ BỆNH CHẾT', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'TẠI HỢP PHỐ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'MÃ VIỆN NẮM QUÂN', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'CỦA ĐOÀN CHÍ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'warmap', { points: POINTS, pins: [{ at: 16, id: 'N', col: R_, label: 'PHƯƠNG BẮC', size: 34 }, { at: 16, id: 'ML', col: G_, pulse: true, label: 'MÊ LINH', size: 34 }], routes: [{ at: 16, a: 'N', b: 'ML', col: R_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 16, text: 'MEN THEO BỜ BIỂN · ĐẼO ĐƯỜNG QUA NÚI', y: 940, size: 34, max: 36, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'TIẾN SÂU', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'VÀO ĐẤT GIAO CHỈ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'events', { items: [{ at: 18, year: '42', text: 'HAI BÊN GIÁP MẶT Ở LÃNG BẠC', icon: 'sword', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(19, 19, 'hbt_clash', { ph: [{ at: 19, v: 0, to: 1.3 }], labels: [{ at: 19, text: 'QUÂN HÁN TIẾN ĐẾN LÃNG BẠC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'hbt_clash', { ph: [{ at: 20, v: 1.3, to: 3.5 }], labels: [{ at: 20, text: 'CHÉM HÀNG NGHÌN · HÀNG HƠN 1 VẠN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(21, 21, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 21, text: 'TRẬN ĐÁNH', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'CÒN RẤT ÍT CHI TIẾT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 22, text: 'KHÔNG BIẾT', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'HAI BÊN DÀN TRẬN RA SAO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 23, text: 'MÃ VIỆN NHỚ LẠI', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'NƯỚC LỤT · SƯƠNG MÙ · KHÍ ĐỘC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 24, text: 'VỊ TRÍ LÃNG BẠC', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'CÒN BÀN CÃI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 25, text: 'TOÀN THƯ', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'CHO LÀ HỒ TÂY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 26, text: 'NHIỀU NHÀ NGHIÊN CỨU', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'ĐOÁN: TIÊN DU · BẮC NINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'hbt_clash', { ph: [{ at: 27, v: 0.9, to: 1.5 }], labels: [{ at: 27, text: 'QUÂN HÁN CHIẾM THẾ CAO', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'hbt_clash', { ph: [{ at: 28, v: 2.2, to: 3.5 }], labels: [{ at: 28, text: 'NGHĨA QUÂN THẤT THẾ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'NHIỀU THỦ LĨNH', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'TAN RÃ · RA HÀNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 30, text: 'SỬ GIA CỔ: VÌ LÀ PHỤ NỮ', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'NÊN NHIỀU NGƯỜI KHÔNG PHỤC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 31, text: 'HỌC GIẢ NGÀY NAY', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'NGHI NGỜ CÁCH GIẢI THÍCH NÀY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 32, text: 'LÀM CHỦ NÔNG THÔN', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'KHÔNG CHIẾM ĐƯỢC THÀNH LỚN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'hero', { cast: 'trungtrac', expr: 'determined', pose: 'hips', name: 'TRƯNG TRẮC · TRƯNG NHỊ', nameAt: 33, sub: 'KHÔNG ĐẦU HÀNG' }, { mood: 'plot' }),
  S(34, 34, 'warmap', { points: POINTS, pins: [{ at: 34, id: 'LB', col: R_, label: 'LÃNG BẠC', size: 34 }, { at: 34, id: 'CK', col: G_, pulse: true, label: 'CẤM KHÊ', size: 34 }], routes: [{ at: 34, a: 'LB', b: 'CK', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 34, text: 'LUI VỀ CẤM KHÊ · CÒN GHI KIM KHÊ', y: 940, size: 34, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(35, 35, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 35, text: 'CẤM KHÊ', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'VỊ TRÍ CÒN TRANH CÃI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 36, text: 'BA VÌ · THẠCH THẤT', size: 48, max: 20 }, { at: 36, dl: 1.8, text: 'THEO MỘT SỐ NGHIÊN CỨU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'warmap', { points: POINTS, pins: [{ at: 37, id: 'CK', col: G_, label: 'CẤM KHÊ', size: 34 }], routes: [{ at: 37, a: 'LB', b: 'CK', col: R_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 37, text: 'MÃ VIỆN ĐUỔI THEO', y: 940, size: 34, max: 36, fill: R_ }] }, { mood: 'doom' }),
  S(38, 38, 'hbt_clash', { ph: [{ at: 38, v: 1.0, to: 3.5 }], labels: [{ at: 38, text: 'QUÂN HÁN ĐÁNH BẠI QUÂN TRƯNG NHIỀU LẦN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(39, 39, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 39, text: 'NGHĨA QUÂN', size: 48, max: 20, fill: R_ }, { at: 39, dl: 1.8, text: 'NGÀY CÀNG CÔ LẬP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(40, 40, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 40, text: 'LỰC LƯỢNG ÍT DẦN', size: 48, max: 20, fill: R_ }, { at: 40, dl: 1.8, text: 'QUÂN HÁN BÁM SÁT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(41, 41, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 41, text: 'THẾ TRẬN XOAY', size: 48, max: 20, fill: R_ }, { at: 41, dl: 1.8, text: 'VỀ PHÍA NHÀ HÁN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(42, 42, 'endcard2', { l1: 'HAI BÀ TRƯNG · PHẦN 2', l2: 'LÃNG BẠC · CẤM KHÊ' }, { mood: 'lose', hosts: false }),
];
