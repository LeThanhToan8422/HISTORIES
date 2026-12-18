// Scene plan ep02_bd938 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '02', epLabel: 'TRẬN 02 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '938', kicker: 'PHẦN TRƯỚC · NƯỚC TRIỀU ĐANG LÊN', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'BẠCH ĐẰNG', bigSize: 120, stakes: false, year: '938', sub: 'PHẦN 3 · NƯỚC RÚT', subAt: 2, ships: false }, { mood: 'plot' }),
  S(3, 3, 'river', { fleet: 'han', sky: 'dawn', lv: [{ at: 3, v: 1, to: 1 }], ph: [{ at: 3, v: 1.0, to: 2.3 }], labels: [{ at: 3, text: 'QUÂN TA GIẢ CÁCH THUA · QUAY THUYỀN RÚT LUI', y: 92, size: 38, max: 30, fill: G_ }] }, { mood: 'plot', cam: {'z': [1, 1.06]} }),
  S(4, 4, 'river', { fleet: 'han', sky: 'dawn', lv: [{ at: 4, v: 1, to: 1 }], ph: [{ at: 4, v: 2.3, to: 3.0 }], labels: [{ at: 4, text: 'HOẰNG THÁO THÚC THUYỀN ĐUỔI THEO', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'plot' }),
  S(5, 5, 'river', { fleet: 'han', sky: 'dawn', lv: [{ at: 5, v: 1, to: 0.7 }], ph: [{ at: 5, v: 3.0, to: 3.4 }], labels: [{ at: 5, text: 'THUYỀN NAM HÁN VƯỢT QUA BÃI CỌC NGẦM', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'doom' }),
  S(6, 8, 'river', { fleet: 'han', sky: 'dawn', lv: [{ at: 6, v: 0.7, to: 0.4 }, { at: 7, v: 0.4, to: 0.15 }, { at: 8, v: 0.15, to: 0 }], ph: [{ at: 6, v: 3.0, to: 3.4 }, { at: 7, v: 3.4, to: 4.4 }, { at: 8, v: 4.4, to: 5.2 }], labels: [{ at: 6, text: 'THỦY TRIỀU RÚT · MỰC NƯỚC HẠ XUỐNG', y: 92, size: 38, max: 30, fill: R_ }, { at: 7, text: 'CỌC NHỌN BỊT SẮT CHẶN CHIẾN THUYỀN', y: 92, size: 38, max: 30, fill: R_ }, { at: 8, text: 'THUYỀN LỚN MẮC CẠN · RỐI LOẠN', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: {'z': [1.04, 1.1], 'shake': 2} }),
  S(9, 13, 'river', { fleet: 'han', sky: 'dawn', lv: [{ at: 9, v: 0, to: 0 }, { at: 10, v: 0, to: 0 }, { at: 11, v: 0, to: 0 }, { at: 12, v: 0, to: 0 }, { at: 13, v: 0, to: 0 }], ph: [{ at: 9, v: 5.2, to: 6.2 }, { at: 10, v: 6.2, to: 7.2 }, { at: 11, v: 7.2, to: 8.6 }, { at: 12, v: 8.6, to: 9.6 }, { at: 13, v: 9.6, to: 10.4 }], labels: [{ at: 9, text: 'QUÂN TA XUẤT HIỆN TỪ NHIỀU PHÍA', y: 92, size: 38, max: 30, fill: G_ }, { at: 10, text: 'THUYỀN CHIẾN ÁP SÁT · HAI BỜ ĐÁNH XUỐNG', y: 92, size: 38, max: 30, fill: G_ }, { at: 11, text: 'THUYỀN GIẶC BỊ ĐÂM THỦNG · NHIỀU CHIẾC CHÌM', y: 92, size: 38, max: 30, fill: R_ }, { at: 12, text: 'THEO SỬ · QUÁ NỬA QUÂN NAM HÁN THIỆT MẠNG', y: 92, size: 38, max: 30, fill: R_ }, { at: 13, text: 'HOẰNG THÁO BỊ GIẾT TẠI TRẬN', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: {'z': [1.06, 1.2], 'shake': 6, 'pulse': {'every': 0.38, 'amp': 0.045, 'from': 0}} }),
  S(14, 14, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 14, text: 'SỐ THIỆT HẠI CỤ THỂ', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'SỬ CŨ KHÔNG GHI RÕ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'warmap', { points: POINTS, pins: [{ at: 15, dl: 0.0, id: 'NH', col: H.red, label: 'NAM HÁN' }, { at: 15, dl: 0.4, id: 'BD', col: H.red, label: 'BẠCH ĐẰNG' }], routes: [], labels: [{ at: 15, text: 'VUA NAM HÁN · ĐÓNG QUÂN GẦN BIÊN GIỚI', y: 92, size: 38, max: 28, fill: R_ }] }, { mood: 'scheme' }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'KHÔNG KỊP', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'TIẾP VIỆN CHO CON', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'THU NHẶT TÀN QUÂN', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'RÚT VỀ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'events', { items: [{ at: 18, year: '938', text: 'NAM HÁN BỎ CUỘC TIẾN CÔNG GIAO CHÂU', icon: 'cross', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'CUỘC XÂM LƯỢC', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'THẤT BẠI HOÀN TOÀN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 20, text: 'SỬ CŨ KHEN', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'MƯU GIỎI MÀ ĐÁNH CŨNG GIỎI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'hero', { cast: 'ngoquyen', expr: 'determined', pose: 'hips', name: 'NGÔ QUYỀN', nameAt: 21, sub: 'CUỘC CHIẾN NGOÀI SÔNG ĐÃ KẾT THÚC' }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 22, text: 'DỰNG NHÀ NƯỚC MỚI', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'MỚI VỪA BẮT ĐẦU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 25, 'coloa', { year: '939', sub: 'NGÔ QUYỀN XƯNG VƯƠNG · ĐÓNG ĐÔ CỔ LOA', subAt: 23, labels: [{ at: 23, text: 'MÙA XUÂN 939 · XƯNG VƯƠNG', y: 92, size: 44, max: 26, fill: G_ }, { at: 24, text: 'LẬP HOÀNG HẬU · ĐẶT TRĂM QUAN', y: 92, size: 44, max: 26, fill: G_ }, { at: 25, text: 'ĐÓNG ĐÔ Ở CỔ LOA', y: 92, size: 44, max: 26, fill: G_ }] }, { mood: 'lose' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 26, text: 'CHỨC TIẾT ĐỘ SỨ', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'KHÔNG CÒN ĐƯỢC DÙNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'events', { items: [{ at: 27, year: 'NHÀ NGÔ', text: 'TÊN NHÀ NƯỚC MỚI THEO SỬ', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(28, 28, 'events', { items: [{ at: 28, year: '939 - 944', text: 'NGÔ QUYỀN TRỊ VÌ', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(29, 29, 'events', { items: [{ at: 29, year: '944', text: 'NGÔ QUYỀN MẤT · 18 THÁNG GIÊNG', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'PHÒ TÁ CON TRƯỞNG', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'NGÔ XƯƠNG NGẬP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'DƯƠNG TAM KHA', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'CƯỚP NGÔI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'events', { items: [{ at: 32, year: '950', text: 'NGÔ XƯƠNG VĂN LẬT ĐỔ DƯƠNG TAM KHA', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(33, 33, 'events', { items: [{ at: 33, year: '965', text: 'NGÔ XƯƠNG VĂN MẤT · MƯỜI HAI SỨ QUÂN', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(34, 34, 'events', { items: [{ at: 34, year: '968', text: 'ĐINH BỘ LĨNH DẸP LOẠN · LẬP NHÀ ĐINH', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 35, text: 'BƯỚC NGOẶT', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'CHẤM DỨT BẮC THUỘC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'triple', { rows: [{ at: 36, a: { icon: 'flag', text: 'HỌ KHÚC · DƯƠNG ĐÌNH NGHỆ' }, b: { icon: 'sword', text: 'NGÔ QUYỀN' } }] }, { mood: 'scheme' }),
  S(37, 37, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 37, text: 'HƠN 30 NĂM', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'NỖ LỰC TỰ CHỦ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'events', { items: [{ at: 38, year: '1288', text: 'TRẦN HƯNG ĐẠO DÙNG LẠI KẾ BÃI CỌC', icon: 'ship', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(39, 39, 'endcard2', { l1: 'BẠCH ĐẰNG 938', l2: 'MỞ RA KỶ NGUYÊN TỰ CHỦ' }, { mood: 'lose', hosts: false }),
];
