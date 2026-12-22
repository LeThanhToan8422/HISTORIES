// Scene plan ep02_bd938 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '02', epLabel: 'TRẬN 02 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '937', kicker: 'PHẦN TRƯỚC · KIỀU CÔNG TIỄN', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'warmap', { points: POINTS, pins: [{ at: 2, dl: 0.0, id: 'AC', col: H.gold, label: 'ÁI CHÂU' }, { at: 2, dl: 0.4, id: 'DL', col: H.red, label: 'ĐẠI LA' }], routes: [{ at: 2, dl: 0.6, a: 'AC', b: 'DL', col: H.gold, bend: 0.2, w: 14, dur: 2.2 }], labels: [{ at: 2, text: 'NGÔ QUYỀN TỪ ÁI CHÂU RA BẮC', y: 92, size: 38, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'BẠCH ĐẰNG', bigSize: 120, stakes: false, year: '938', sub: 'PHẦN 2 · BÃI CỌC NGẦM', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'warmap', { points: POINTS, pins: [{ at: 4, dl: 0.0, id: 'DL', col: H.red, label: 'ĐẠI LA', pulse: true }], routes: [], zoom: { at: 4, to: 'DL', k: 1.7 }, labels: [{ at: 4, text: 'ĐẠI LA · THỦ PHỦ TĨNH HẢI QUÂN', y: 92, size: 38, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(5, 5, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 5, text: 'KIỀU CÔNG TIỄN', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'BỊ ĐÁNH BẠI · BỊ GIẾT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '938', text: 'QUÂN NAM HÁN CHƯA VÀO ĐẾN ĐẤT TA', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'ĐẠO QUÂN KIA', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'KHÔNG QUAY VỀ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'NAM HÁN MẤT', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'GIAO CHÂU TỪ 931', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'hero', { cast: 'hoangthao', expr: 'determined', pose: 'hips', name: 'HOẰNG THÁO', nameAt: 9, sub: 'CON TRAI VUA NAM HÁN · CHỈ HUY THỦY QUÂN' }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'VUA NAM HÁN ĐEM QUÂN', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'ĐÓNG GẦN BIÊN GIỚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'CẬN THẦN CAN', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'ĐƯỜNG BIỂN HIỂM TRỞ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'NHÀ VUA', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'KHÔNG NGHE', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'TRÔNG CẬY', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'KẺ NỘI ỨNG Ở ĐẠI LA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 14, text: 'KẺ NỘI ỨNG', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'ĐÃ CHẾT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'hero', { cast: 'ngoquyen', expr: 'determined', pose: 'hips', name: 'NGÔ QUYỀN', nameAt: 15, sub: 'HOẰNG THÁO CÒN TRẺ DẠI · THEO TOÀN THƯ' }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 16, text: 'QUÂN ĐỊCH MỎI MỆT', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'KHÔNG CÒN NỘI ỨNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'armada', { fleet: 'han', labels: [{ at: 17, text: 'SỨC MẠNH CỦA ĐỊCH · THUYỀN CHIẾN', y: 920, size: 40, max: 28, fill: R_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 18, text: 'MUỐN THẮNG THUYỀN', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'PHẢI DÙNG DÒNG NƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'river', { fleet: 'han', ships: [], sky: 'dusk', lv: [{ at: 19, v: 1, to: 1 }], ph: [{ at: 19, v: 0, to: 0.6 }], labels: [{ at: 19, text: 'SÔNG BẠCH ĐẰNG · THỦY TRIỀU RẤT MẠNH', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'warmap', { points: POINTS, pins: [{ at: 20, dl: 0.0, id: 'NH', col: H.red, label: 'NAM HÁN' }, { at: 20, dl: 0.4, id: 'BD', col: H.red, label: 'BẠCH ĐẰNG', pulse: true }], routes: [{ at: 20, dl: 0.6, a: 'NH', b: 'BD', col: R_, bend: -0.25, w: 14, dur: 2.2 }], labels: [{ at: 20, text: 'CỬA SÔNG NẰM TRÊN ĐƯỜNG BIỂN TỪ QUẢNG ĐÔNG', y: 92, size: 38, max: 28, fill: R_ }] }, { mood: 'scheme' }),
  S(21, 21, 'stakes', { tipAt: 21, tipDl: 1.6, labels: [{ at: 21, text: 'CỌC LỚN NGẦM · VẠT NHỌN · BỊT SẮT', y: 92, size: 40, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(22, 22, 'river', { fleet: 'han', sky: 'dusk', lv: [{ at: 22, v: 1, to: 1 }], ph: [{ at: 22, v: 0.2, to: 1.2 }], labels: [{ at: 22, text: 'NƯỚC LÊN · THUYỀN GIẶC VÀO HÀNG CỌC', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'plot' }),
  S(23, 23, 'river', { fleet: 'han', ships: [1], sky: 'dusk', lv: [{ at: 23, v: 1, to: 0 }], ph: [{ at: 23, v: 2.8, to: 3.0 }], labels: [{ at: 23, text: 'NƯỚC RÚT · THUYỀN MẮC LẠI · DỄ CHẾ NGỰ', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 24, text: 'CÁC TƯỚNG', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'ĐỀU NGHE THEO KẾ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'stakes', { tipAt: 25, tipDl: 1.6, labels: [{ at: 25, text: 'QUÂN DÂN ĐỐN GỖ · VÓT NHỌN · ĐÓNG CỌC', y: 92, size: 40, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(26, 26, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 26, text: 'THUYỀN NHẸ', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'KHIÊU CHIẾN · NHỬ ĐỊCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'ambush', { stakesAt: 27, landAt: 27, landDl: 1.0, navyAt: 27, navyDl: 2.0, labels: [{ at: 27, text: 'THỦY BỘ MAI PHỤC · NHÁNH SÔNG · HAI BỜ', y: 92, size: 36, max: 30, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 28, text: 'VỊ TRÍ BÃI CỌC 938', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'CHƯA XÁC ĐỊNH ĐƯỢC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'date', { date: '938', kicker: 'CUỐI NĂM', fleet: 'none' }, { mood: 'plot' }),
  S(30, 30, 'events', { items: [{ at: 30, year: 'CÁC BỘ SỬ', text: 'THÁNG 9 · THÁNG 10 · THÁNG CHẠP', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 31, text: 'CHỈ CHẮC ĐƯỢC', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'CUỐI NĂM 938', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 32, text: 'SỐ QUÂN HAI BÊN', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'SÁCH GHI KHÔNG KHỚP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'river', { fleet: 'han', sky: 'dawn', lv: [{ at: 33, v: 1, to: 1 }], ph: [{ at: 33, v: 0, to: 1.0 }], labels: [{ at: 33, text: 'THUYỀN NAM HÁN VÀO CỬA SÔNG BẠCH ĐẰNG', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'river', { fleet: 'han', sky: 'dawn', lv: [{ at: 34, v: 1, to: 1 }], ph: [{ at: 34, v: 1.0, to: 1.4 }], labels: [{ at: 34, text: 'NƯỚC TRIỀU ĐANG LÊN', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'stakes', { tipAt: 35, tipDl: 1.6, labels: [{ at: 35, text: 'HÀNG CỌC NẰM SÂU · KHÔNG LỘ DẤU HIỆU', y: 92, size: 40, max: 28, fill: G_ }] }, { mood: 'scheme' }),
  S(36, 36, 'river', { fleet: 'han', sky: 'dawn', lv: [{ at: 36, v: 1, to: 1 }], ph: [{ at: 36, v: 1.4, to: 2.2 }], labels: [{ at: 36, text: 'THUYỀN NHẸ NGÔ QUYỀN RA KHIÊU CHIẾN', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'river', { fleet: 'han', sky: 'dawn', lv: [{ at: 37, v: 1, to: 1 }], ph: [{ at: 37, v: 2.2, to: 3.0 }], labels: [{ at: 37, text: 'ĐÚNG NƠI NGÔ QUYỀN ĐÃ CHỌN', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'doom' }),
  S(38, 38, 'endcard2', { l1: 'BẠCH ĐẰNG 938', l2: 'PHẦN 2 · BÃI CỌC NGẦM' }, { mood: 'lose', hosts: false }),
];
