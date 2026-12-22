// Scene plan ep02_bd938 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '02', epLabel: 'TRẬN 02 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'ngoquyen', label: 'NGÔ QUYỀN', col: '#f2c14e' }, R: { cast: 'hoangthao', label: 'HOẰNG THÁO · NAM HÁN', col: '#e59a8a' } },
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
const POINTS = { AC: { x: 190, y: 900, t: 'ÁI CHÂU' }, DL: { x: 300, y: 640, t: 'ĐẠI LA' }, NH: { x: 960, y: 110, t: 'NAM HÁN' }, BD: { x: 800, y: 420, t: 'BẠCH ĐẰNG' } };

export const PLAN = [
  S(1, 1, 'armada', { fleet: 'han', labels: [{ at: 1, text: 'CUỐI NĂM 938 · THỦY QUÂN NAM HÁN VƯỢT BIỂN', y: 920, size: 40, max: 28, fill: R_ }] }, { mood: 'plot' }),
  S(2, 2, 'stakes', { tipAt: 2, tipDl: 1.6, labels: [{ at: 2, text: 'DƯỚI MẶT NƯỚC · CỌC GỖ BỊT SẮT CHỜ SẴN', y: 92, size: 40, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'BẠCH ĐẰNG', bigSize: 120, stakes: false, year: '938', sub: 'PHẦN 1 · ĐI TÌM TỰ CHỦ', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 4, text: 'ĐẤT TĨNH HẢI QUÂN', size: 48, max: 20 }, { at: 4, dl: 1.8, text: 'ĐI TÌM QUYỀN TỰ CHỦ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'events', { items: [{ at: 5, year: 'HƠN 1.000 NĂM', text: 'ĐẤT GIAO CHÂU DƯỚI QUYỀN PHƯƠNG BẮC', icon: 'map', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '905', text: 'ĐỘC CÔ TỔN BỊ GIÁNG CHỨC · ĐẤT KHÔNG CÓ NGƯỜI ĐỨNG ĐẦU', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(7, 7, 'warmap', { points: POINTS, pins: [{ at: 7, dl: 0.0, id: 'DL', col: H.red, label: 'ĐẠI LA', pulse: true }], routes: [], zoom: { at: 7, to: 'DL', k: 1.7 }, labels: [{ at: 7, text: 'KHÚC THỪA DỤ CHIẾM ĐẠI LA', y: 92, size: 38, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '906', text: 'KHÚC THỪA DỤ LÀM TIẾT ĐỘ SỨ', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '907', text: 'KHÚC THỪA DỤ MẤT · KHÚC HẠO NỐI QUYỀN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 10, text: 'LỘ · PHỦ · CHÂU', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'GIÁP · XÃ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 11, text: 'BÌNH QUÂN THUẾ RUỘNG', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'THA BỎ LỰC DỊCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'events', { items: [{ at: 12, year: '917', text: 'KHÚC HẠO MẤT · KHÚC THỪA MỸ KẾ NGHIỆP', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(13, 13, 'warmap', { points: POINTS, pins: [{ at: 13, dl: 0.0, id: 'NH', col: H.red, label: 'NAM HÁN' }, { at: 13, dl: 0.4, id: 'DL', col: H.red, label: 'ĐẠI LA' }], routes: [{ at: 13, dl: 0.6, a: 'NH', b: 'DL', col: R_, bend: -0.25, w: 14, dur: 2.2 }], labels: [{ at: 13, text: 'NAM HÁN Ở QUẢNG CHÂU KHÔNG MUỐN BUÔNG ĐẤT', y: 92, size: 38, max: 28, fill: R_ }] }, { mood: 'scheme' }),
  S(14, 14, 'events', { items: [{ at: 14, year: '930', text: 'THEO SỬ TRUNG QUỐC · NAM HÁN BẮT KHÚC THỪA MỸ', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'NAM HÁN ĐẶT QUAN', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'LÝ TIẾN CAI TRỊ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'warmap', { points: POINTS, pins: [{ at: 16, dl: 0.0, id: 'AC', col: H.gold, label: 'ÁI CHÂU', pulse: true }], routes: [], zoom: { at: 16, to: 'AC', k: 1.7 }, labels: [{ at: 16, text: 'DƯƠNG ĐÌNH NGHỆ · ÁI CHÂU (THANH HÓA)', y: 92, size: 38, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(17, 17, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 17, text: '3.000 GIẢ TỬ', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'CON NUÔI · HÀO KIỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'warmap', { points: POINTS, pins: [{ at: 18, dl: 0.0, id: 'AC', col: H.gold, label: 'ÁI CHÂU' }, { at: 18, dl: 0.4, id: 'DL', col: H.red, label: 'ĐẠI LA' }], routes: [{ at: 18, dl: 0.6, a: 'AC', b: 'DL', col: H.gold, bend: 0.2, w: 14, dur: 2.2 }], labels: [{ at: 18, text: 'NĂM 931 · ĐEM QUÂN RA VÂY ĐẠI LA', y: 92, size: 38, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'LÝ TIẾN', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'BỎ CHẠY VỀ NƯỚC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'events', { items: [{ at: 20, year: '931', text: 'TRẦN BẢO SANG CỨU · THÀNH ĐÃ MẤT', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 21, text: 'TRẦN BẢO BỊ', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'ĐÁNH GIẾT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: '931 - 937', text: 'DƯƠNG ĐÌNH NGHỆ TỰ XƯNG TIẾT ĐỘ SỨ', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 23, text: 'SÁU NĂM', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'NAM HÁN CHƯA ĐÒI LẠI ĐƯỢC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: 'THÁNG 3 · 937', text: 'KIỀU CÔNG TIỄN GIẾT DƯƠNG ĐÌNH NGHỆ', icon: 'dagger', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(25, 25, 'hero', { cast: 'ngoquyen', expr: 'determined', pose: 'hips', name: 'NGÔ QUYỀN', nameAt: 25, sub: 'NHA TƯỚNG · CON RỂ DƯƠNG ĐÌNH NGHỆ' }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 26, text: 'NGƯỜI ĐƯỜNG LÂM', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'GIỮ ÁI CHÂU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'warmap', { points: POINTS, pins: [{ at: 27, dl: 0.0, id: 'AC', col: H.gold, label: 'ÁI CHÂU' }, { at: 27, dl: 0.4, id: 'DL', col: H.red, label: 'ĐẠI LA' }], routes: [{ at: 27, dl: 0.6, a: 'AC', b: 'DL', col: H.gold, bend: 0.2, w: 14, dur: 2.2 }], labels: [{ at: 27, text: 'CHIÊU MỘ QUÂN Ở ÁI CHÂU · CHUẨN BỊ RA BẮC', y: 92, size: 38, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(28, 28, 'events', { items: [{ at: 28, year: '937', text: 'KIỀU CÔNG TIỄN CẦU CỨU NAM HÁN', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'SỬ GIA VIỆT NAM LÊN ÁN', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'RƯỚC QUÂN NGOẠI BANG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'warmap', { points: POINTS, pins: [{ at: 30, dl: 0.0, id: 'NH', col: H.red, label: 'NAM HÁN' }, { at: 30, dl: 0.4, id: 'BD', col: H.red, label: 'BẠCH ĐẰNG', pulse: true }], routes: [{ at: 30, dl: 0.6, a: 'NH', b: 'BD', col: R_, bend: -0.25, w: 14, dur: 2.2 }], labels: [{ at: 30, text: 'PHẦN SAU · NAM HÁN TIẾN VỀ CỬA SÔNG BẠCH ĐẰNG', y: 92, size: 38, max: 28, fill: R_ }] }, { mood: 'scheme' }),
  S(31, 31, 'endcard2', { l1: 'BẠCH ĐẰNG 938', l2: 'PHẦN 1 · ĐI TÌM TỰ CHỦ' }, { mood: 'lose', hosts: false }),
];
