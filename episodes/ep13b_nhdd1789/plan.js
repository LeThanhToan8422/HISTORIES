// Scene plan ep13_nhdd1789 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '13', epLabel: 'TRẬN 13 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1789', kicker: 'PHẦN TRƯỚC · TAM ĐIỆP', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'events', { items: [{ at: 2, year: '25.1.1789', text: 'ĐÊM GIAO THỪA TẾT KỶ DẬU', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'QUÂN THANH', size: 48, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'ĐANG ĂN TẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'NGỌC HỒI', bigSize: 120, stakes: false, year: '1789', sub: 'PHẦN 2 · ĐÊM GIAO THỪA ĐẾN MỒNG 5', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'nhdd_march', { labels: [{ at: 5, text: 'ĐÊM GIAO THỪA · RỜI TAM ĐIỆP · RA BẮC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot', cam: { z: [1.02, 1.1] } }),
  S(6, 6, 'events', { items: [{ at: 6, year: 'GIAO THỪA', text: 'HẠ ĐỒN GIÁN KHẨU · QUÂN LÊ', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: 'MỒNG 1–2 TẾT', text: 'QUÉT TIỀN ĐỒN NGUYỆT QUYẾT · NHẬT TẢO', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'QUÂN THANH', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'CHƯA HAY BIẾT GÌ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'nhdd_march', { labels: [{ at: 9, text: 'NHIỀU TƯỚNG THANH CÒN YẾN TIỆC (SỬ CŨ)', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'plot', cam: { z: [1.02, 1.1] } }),
  S(10, 10, 'date', { date: '28.1.1789', kicker: 'ĐÊM MỒNG 3 TẾT', fleet: 'none' }, { mood: 'plot' }),
  S(11, 11, 'nhdd_fort', { mode: 'hahoi', ph: [{ at: 11, v: 0, to: 1.7 }], labels: [{ at: 11, text: 'VÂY CHẶT ĐỒN HÀ HỒI · HÔ GỌI RA HÀNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'scheme', cam: { z: [1.02, 1.1] } }),
  S(12, 12, 'nhdd_fort', { mode: 'hahoi', ph: [{ at: 12, v: 1.7, to: 3.4 }], labels: [{ at: 12, text: 'ĐẦU HÀNG GẦN NHƯ KHÔNG ĐÁNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'scheme', cam: { z: [1.02, 1.1] } }),
  S(13, 13, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 13, text: 'THU NHIỀU KHÍ GIỚI', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'VÀ LƯƠNG THỰC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'events', { items: [{ at: 14, year: 'SÁNG MỒNG 4', text: 'TÔN SĨ NGHỊ NGHE TIN HÀ HỒI THẤT THỦ', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(15, 15, 'warmap', { points: POINTS, pins: [{ at: 15, id: 'TL', col: R_, pulse: true, label: 'THĂNG LONG', size: 34 }, { at: 15, id: 'NH', col: R_, label: 'NGỌC HỒI', size: 34 }], routes: [{ at: 15, a: 'TL', b: 'NH', col: R_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 15, text: 'QUÂN THANH RA TIẾP VIỆN NGỌC HỒI', y: 940, size: 32, max: 36, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'warmap', { points: POINTS, pins: [{ at: 16, id: 'TD', col: G_, label: 'TAM ĐIỆP', size: 34 }, { at: 16, id: 'NH', col: G_, pulse: true, label: 'NGỌC HỒI', size: 34 }], routes: [{ at: 16, a: 'TD', b: 'NH', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 16, text: 'QUÂN CHỦ LỰC QUANG TRUNG ĐẾN SÁT NGỌC HỒI', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(17, 17, 'warmap', { points: POINTS, pins: [{ at: 17, id: 'NH', col: G_, label: 'NGỌC HỒI', size: 34 }, { at: 17, id: 'HH', col: G_, pulse: true, label: 'HÀ HỒI', size: 34 }], routes: [{ at: 17, a: 'HH', b: 'NH', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 17, text: 'ĐẠO ĐÔ ĐỐC BẢO · ĐẠI ÁNG · TÂY NAM NGỌC HỒI', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(18, 18, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'NGỌC HỒI', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'ĐỒN KIÊN CỐ NHẤT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'nhdd_fort', { mode: 'ngochoi', ph: [{ at: 19, v: 0, to: 1.9 }], labels: [{ at: 19, text: 'HÀO SÂU · CHÔNG TRE · HỐ BẪY · MÌN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'scheme', cam: { z: [1.02, 1.1] } }),
  S(20, 20, 'events', { items: [{ at: 20, year: 'ĐÊM MỒNG 4', text: 'ĐÔ ĐỐC LONG ĐÁNH KHƯƠNG THƯỢNG · ĐỐNG ĐA', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(21, 21, 'nhdd_march', { labels: [{ at: 21, text: 'VOI CHIẾN KÉO ĐẠI BÁC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot', cam: { z: [1.02, 1.1] } }),
  S(22, 22, 'nhdd_fort', { mode: 'ngochoi', mound: true, ph: [{ at: 22, v: 1.8, to: 4.8 }], labels: [{ at: 22, text: 'QUÂN THANH BỊ ĐÁNH BẤT NGỜ · TAN VỠ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(23, 23, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'SẦM NGHI ĐỐNG', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'CHẾT TẠI KHƯƠNG THƯỢNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 24, text: 'SỬ CHÉP TỰ VẪN', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'NGUỒN KHÁC CHÉP TỬ TRẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'nhdd_fort', { mode: 'ngochoi', mound: true, ph: [{ at: 25, v: 3.4, to: 4.8 }], labels: [{ at: 25, text: 'TƯƠNG TRUYỀN · NHỮNG GÒ LỚN · GÒ ĐỐNG ĐA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'scheme', cam: { z: [1.02, 1.1] } }),
  S(26, 26, 'date', { date: '30.1.1789', kicker: 'RẠNG SÁNG MỒNG 5 TẾT', fleet: 'none' }, { mood: 'plot' }),
  S(27, 27, 'nhdd_fort', { mode: 'ngochoi', ph: [{ at: 27, v: 0, to: 1.2 }], labels: [{ at: 27, text: 'QUÂN THANH BẮN DỮ DỘI TỪ TRONG ĐỒN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'scheme', cam: { z: [1.02, 1.1] } }),
  S(28, 28, 'nhdd_fort', { mode: 'ngochoi', ph: [{ at: 28, v: 0.5, to: 1.9 }], labels: [{ at: 28, text: 'MỘC VÁN · RƠM ƯỚT CHE ĐẠN (SỬ CŨ)', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'scheme', cam: { z: [1.02, 1.1] } }),
  S(29, 29, 'nhdd_fort', { mode: 'ngochoi', ph: [{ at: 29, v: 1.9, to: 2.7 }], labels: [{ at: 29, text: 'VOI CHIẾN XÔNG LÊN PHÍA TRƯỚC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(30, 30, 'nhdd_fort', { mode: 'ngochoi', ph: [{ at: 30, v: 2.0, to: 2.7 }], labels: [{ at: 30, text: 'NGỰA QUÂN THANH SỢ HÃI · QUAY ĐẦU LÙI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(31, 31, 'hero', { cast: 'quangtrung', expr: 'determined', pose: 'hips', name: 'QUANG TRUNG', nameAt: 31, sub: 'CƯỠI VOI · ĐÍCH THÂN ĐỐC CHIẾN' }, { mood: 'plot' }),
  S(32, 32, 'nhdd_fort', { mode: 'ngochoi', ph: [{ at: 32, v: 2.7, to: 3.4 }], labels: [{ at: 32, text: 'GIÁP LÁ CÀ · TRÀN VÀO CHÂN LŨY', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(33, 33, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'QUÂN THANH CHẠY', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'GIẪM PHẢI MÌN CỦA MÌNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'BA TƯỚNG THANH BỊ GIẾT', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'THEO ĐẠI NAM LIỆT TRUYỆN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'nhdd_fort', { mode: 'ngochoi', ph: [{ at: 35, v: 2.7, to: 4.8 }], labels: [{ at: 35, text: 'ĐỒN NGỌC HỒI BỊ PHÁ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(36, 36, 'nhdd_fort', { mode: 'ngochoi', mound: true, ph: [{ at: 36, v: 1.8, to: 4.8 }], labels: [{ at: 36, text: 'CÁC ĐỒN KHÁC LẦN LƯỢT VỠ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(37, 37, 'warmap', { points: POINTS, pins: [{ at: 37, id: 'NH', col: R_, label: 'NGỌC HỒI', size: 34 }, { at: 37, id: 'TL', col: R_, pulse: true, label: 'THĂNG LONG', size: 34 }], routes: [{ at: 37, a: 'NH', b: 'TL', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 37, text: 'VĂN ĐIỂN · YÊN QUYẾT THẤT THỦ', y: 940, size: 32, max: 36, fill: R_ }] }, { mood: 'doom' }),
  S(38, 38, 'warmap', { points: POINTS, pins: [{ at: 38, id: 'HH', col: G_, pulse: true, label: 'HÀ HỒI', size: 34 }, { at: 38, id: 'TL', col: R_, label: 'THĂNG LONG', size: 34 }], routes: [{ at: 38, a: 'HH', b: 'TL', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 38, text: 'ĐẦM MỰC · QUỲNH ĐÔ · ĐÔ ĐỐC BẢO MAI PHỤC', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(39, 39, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 39, text: 'VOI CHIẾN', size: 48, max: 20 }, { at: 39, dl: 1.8, text: 'GIẪM NÁT QUÂN BỎ CHẠY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(40, 40, 'warmap', { points: POINTS, pins: [{ at: 40, id: 'TL', col: R_, pulse: true, label: 'THĂNG LONG', size: 34 }, { at: 40, id: 'NH', col: G_, label: 'NGỌC HỒI', size: 34 }], routes: [{ at: 40, a: 'NH', b: 'TL', col: G_, bend: 0.2, w: 14, dur: 1.8 }], labels: [{ at: 40, text: 'ĐẠO ĐÔ ĐỐC LONG · TỚI SÁT BẢN DOANH TÔN SĨ NGHỊ', y: 940, size: 32, max: 36, fill: G_ }] }, { mood: 'scheme' }),
  S(41, 41, 'endcard2', { l1: 'NGỌC HỒI – ĐỐNG ĐA', l2: 'PHẦN 2 · ĐÊM GIAO THỪA ĐẾN MỒNG 5' }, { mood: 'lose', hosts: false }),
];
