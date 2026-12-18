// Scene plan ep06_hbt40 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '06', epLabel: 'TRẬN 06 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '42', kicker: 'PHẦN TRƯỚC · CẤM KHÊ', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'NĂM 43', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'HỒI KẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'HAI BÀ TRƯNG', big: 'SÔNG HÁT', bigSize: 110, stakes: false, year: '43', sub: 'PHẦN 3 · NGỌN LỬA ĐẦU TIÊN', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'events', { items: [{ at: 4, year: 'THÁNG GIÊNG 43', text: 'SỬ HÁN: MÃ VIỆN CHÉM TRƯNG TRẮC · TRƯNG NHỊ', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(5, 5, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'ĐẦU HAI BÀ', size: 48, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'GỬI VỀ LẠC DƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 6, text: 'NAM MAN TRUYỆN: THÁNG 4', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'HIỆN ĐẠI: KHOẢNG THÁNG 4 · 5', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 7, text: 'SỬ VIỆT', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'KỂ KHÁC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'warmap', { points: POINTS, pins: [{ at: 8, id: 'CK', col: R_, pulse: true, label: 'CẤM KHÊ', size: 34 }], routes: [], labels: [{ at: 8, text: 'CẤM KHÊ · NGHĨA QUÂN THẤT BẠI', y: 940, size: 34, max: 36, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'hbt_hat', { ph: [{ at: 9, v: 0, to: 1 }], labels: [{ at: 9, text: 'TƯƠNG TRUYỀN · GIEO MÌNH XUỐNG SÔNG HÁT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'bronzedrum', glow: H.gold, lines: [{ at: 10, text: 'HÁT MÔN', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'NƠI NHÂN DÂN LẬP ĐỀN THỜ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 11, text: 'ĐÂY LÀ TRUYỀN THUYẾT', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'SỬ HÁN CHÉP KHÁC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'hbt_hat', { ph: [{ at: 12, v: 0, to: 1 }], labels: [{ at: 12, text: 'KHÔNG CHỊU KHUẤT PHỤC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 13, text: 'CUỘC KHỞI NGHĨA', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'CHƯA TẮT HẲN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'warmap', { points: POINTS, pins: [{ at: 14, id: 'CC', col: G_, pulse: true, label: 'CỬU CHÂN', size: 34 }], routes: [], labels: [{ at: 14, text: 'CỬU CHÂN · TƯỚNG ĐÔ DƯƠNG CHỐNG CỰ', y: 940, size: 34, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(15, 15, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'THEO SỬ HÁN', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'MÃ VIỆN ĐÁNH ĐÔ DƯƠNG · BUỘC HÀNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'events', { items: [{ at: 16, year: '43 – 44', text: 'TRUY ĐÁNH TÀN QUÂN · VÔ CÔNG ĐẾN CƯ PHONG', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'HƠN 5.000 NGƯỜI', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'BỊ GIẾT HOẶC BỊ BẮT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'HƠN 300 THỦ LĨNH', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'BỊ ĐÀY SANG LINH LĂNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'march', { side: 'h', flagText: '漢', labels: [{ at: 19, text: 'NHÀ HÁN DỰNG LẠI ÁCH ĐÔ HỘ', y: 92, size: 36, max: 30, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'hero', { cast: 'maviem', expr: 'determined', pose: 'hips', name: 'MÃ VIỆN', nameAt: 20, sub: 'KHÔNG CHỈ ĐÁNH TRẬN' }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'CHIA HUYỆN TÂY VU', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'PHONG KHÊ · VỌNG HẢI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'CÁC LẠC TƯỚNG', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'MẤT HẲN QUYỀN LỰC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'QUAN HÁN CAI TRỊ', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'XUỐNG TẬN CẤP HUYỆN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'LUẬT VIỆT TRÁI LUẬT HÁN', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'HƠN 10 ĐIỀU · HẬU HÁN THƯ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'LÀM RÕ PHÉP CŨ', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'ĐỂ RÀNG BUỘC DÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'bronzedrum', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'TRỐNG ĐỒNG LẠC VIỆT', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'ĐÚC MẪU NGỰA DÂNG VUA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'NGỌN LỬA TẠM', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'BỊ DẬP TẮT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'events', { items: [{ at: 28, year: '40 – 43', text: 'KHOẢNG BA NĂM NGƯỜI VIỆT TỰ LÀM CHỦ', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(29, 29, 'hbt_rally', { ph: [{ at: 29, v: 0, to: 1 }], labels: [{ at: 29, text: 'NGƯỜI VIỆT TỰ LÀM CHỦ QUÊ HƯƠNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 30, text: 'KHỞI NGHĨA LỚN ĐẦU TIÊN', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'CHỐNG ÁCH ĐÔ HỘ PHƯƠNG BẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 31, text: 'KHỞI NGHĨA LỚN ĐẦU TIÊN', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'DO PHỤ NỮ LÃNH ĐẠO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'events', { items: [{ at: 32, year: '248', text: 'BÀ TRIỆU DỰNG CỜ NỔI DẬY', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(33, 33, 'events', { items: [{ at: 33, year: '938', text: 'CHIẾN THẮNG BẠCH ĐẰNG', icon: 'ship', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'bronzedrum', glow: H.gold, lines: [{ at: 34, text: 'ĐỀN THỜ HAI BÀ', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'HÁT MÔN · MÊ LINH · ĐỒNG NHÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'endcard2', { l1: 'HAI BÀ TRƯNG · 40 – 43', l2: 'KHÁT VỌNG ĐỘC LẬP ĐẦU TIÊN' }, { mood: 'lose', hosts: false }),
];
