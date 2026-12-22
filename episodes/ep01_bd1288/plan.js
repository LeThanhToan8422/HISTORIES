// Scene plan ep01_bd1288 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '01', epLabel: 'TRẬN 01 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'hungdao', label: 'TRẦN HƯNG ĐẠO', col: '#f2c14e' }, R: { cast: 'omanhi', label: 'Ô MÃ NHI · NGUYÊN MÔNG', col: '#8fb0e0' } },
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
  S(1, 1, 'date', { date: '1288', kicker: 'ĐẦU NĂM', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'march', { ph: [{ at: 2, v: 0, to: 1 }], labels: [{ at: 2, text: 'THĂNG LONG · KINH THÀNH BỎ TRỐNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 3, text: 'TRẦN HƯNG ĐẠO', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'QUỐC CÔNG TIẾT CHẾ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'river', { lv: [{ at: 4, v: 1, to: 1 }], ph: [{ at: 4, v: 0, to: 1 }], labels: [{ at: 4, text: 'ĐANG CHỜ Ở MỘT CON SÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'BẠCH ĐẰNG', bigSize: 110, stakes: false, year: '1288', sub: 'PHẦN 1 · CÁI BẪY TRÊN SÔNG', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'LẦN THỨ BA', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'NHÀ NGUYÊN XÂM LƯỢC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'march', { ph: [{ at: 7, v: 1, to: 2 }], labels: [{ at: 7, text: 'THĂNG LONG BỊ CHIẾM · QUÂN TRẦN CÒN NGUYÊN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'village', { ph: [{ at: 8, v: 0, to: 1 }], labels: [{ at: 8, text: 'VƯỜN KHÔNG NHÀ TRỐNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'village', { ph: [{ at: 9, v: 1, to: 2 }], labels: [{ at: 9, text: 'QUÂN NGUYÊN THIẾU NGƯỜI · THIẾU LƯƠNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'hero', { cast: 'hungdao', expr: 'determined', pose: 'hips', name: 'TRẦN HƯNG ĐẠO', nameAt: 10, sub: 'QUỐC CÔNG TIẾT CHẾ · 1285 ĐÃ THẮNG' }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 11, text: 'ĐẠO QUÂN XA NHÀ', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'CẦN NHẤT LƯƠNG THỰC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 12, text: 'CẮT NGUỒN TIẾP TẾ', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'ĐẠO QUÂN PHẢI RÚT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'date', { date: '1288', kicker: 'CÙNG THỜI GIAN', fleet: 'none' }, { mood: 'plot' }),
  S(14, 14, 'naval', { ph: [{ at: 14, v: 0, to: 1 }], labels: [{ at: 14, text: 'ĐOÀN THUYỀN LƯƠNG · TRƯƠNG VĂN HỔ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'naval', { ph: [{ at: 15, v: 1, to: 2 }], labels: [{ at: 15, text: 'VÂN ĐỒN · TRẦN KHÁNH DƯ ĐÁNH TAN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(16, 16, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'CHỜ LƯƠNG', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'LƯƠNG KHÔNG ĐẾN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'events', { items: [{ at: 17, year: 'THOÁT HOAN', text: 'LUI VỀ VẠN KIẾP · TÍNH CHUYỆN RÚT QUÂN', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'QUÂN NGUYÊN RÚT', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'THEO HAI ĐƯỜNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'march', { ph: [{ at: 19, v: 2, to: 3 }], labels: [{ at: 19, text: 'BỘ BINH · ĐƯỜNG BỘ VỀ LẠNG SƠN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'river', { lv: [{ at: 20, v: 1, to: 1 }], ph: [{ at: 20, v: 0, to: 1.2 }], labels: [{ at: 20, text: 'THỦY QUÂN Ô MÃ NHI · ĐƯỜNG SÔNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 21, text: 'ĐƯỜNG SÔNG', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'THÌ SAO?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'triple', { rows: [{ at: 22, a: { icon: 'wave', text: 'SÔNG BẠCH ĐẰNG' }, b: { icon: 'map', text: 'QUẢNG NINH · HẢI PHÒNG' } }] }, { mood: 'scheme' }),
  S(23, 23, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 23, text: 'TỪ CỬA SÔNG', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'VÀO NỘI ĐỊA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'ĐƯỜNG BIỂN', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'BỊ PHONG TỎA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'river', { lv: [{ at: 25, v: 1, to: 1 }], ph: [{ at: 25, v: 0.5, to: 1.8 }], labels: [{ at: 25, text: 'Ô MÃ NHI CHỌN ĐƯỜNG SÔNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'date', { date: '938', kicker: 'NGÔ QUYỀN · NAM HÁN', fleet: 'none' }, { mood: 'plot' }),
  S(27, 27, 'stakes', { ph: [{ at: 27, v: 0, to: 1 }], labels: [{ at: 27, text: 'CỌC GỖ DƯỚI LÒNG SÔNG · NƯỚC TRIỀU', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'events', { items: [{ at: 28, year: '1288', text: 'HƯNG ĐẠO DÙNG LẠI KẾ CŨ', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(29, 29, 'stakes', { ph: [{ at: 29, v: 0, to: 1 }], labels: [{ at: 29, text: 'GỖ LIM · VÓT NHỌN ĐẦU', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'stakes', { ph: [{ at: 30, v: 1, to: 2 }], labels: [{ at: 30, text: 'ĐẦU BỊT SẮT (THEO TÀI LIỆU)', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 31, text: 'CỌC CHỈ LÀ', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'MỘT NỬA CÁI BẪY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 32, text: 'NỬA CÒN LẠI', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'LÀ CON NGƯỜI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'ambush', { ph: [{ at: 33, v: 0, to: 1 }], labels: [{ at: 33, text: 'BA CÁNH QUÂN NHÀ TRẦN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'ambush', { ph: [{ at: 34, v: 0, to: 1 }], labels: [{ at: 34, text: 'CÁNH 1 · HƯNG ĐẠO · DỒN VÀO BÃI CỌC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'ambush', { ph: [{ at: 35, v: 1, to: 2 }], labels: [{ at: 35, text: 'CÁNH 2 · NGUYỄN KHOÁI · NHỬ ĐỊCH · CHẶN LUI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'ambush', { ph: [{ at: 36, v: 1, to: 2 }], labels: [{ at: 36, text: 'CÁNH 3 · HAI VUA · ĐÁNH PHÍA SAU', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'ambush', { ph: [{ at: 37, v: 2, to: 3 }], labels: [{ at: 37, text: 'BỘ BINH MAI PHỤC HAI BỜ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 38, text: 'BỎ THUYỀN LÊN BỜ', size: 48, max: 20, fill: R_ }, { at: 38, dl: 1.8, text: 'GẶP PHỤC KÍCH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(39, 39, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 39, text: 'TẤT CẢ ĐỀU CHỜ', size: 48, max: 20 }, { at: 39, dl: 1.8, text: 'MỘT THỨ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(40, 40, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 40, text: 'NƯỚC TRIỀU', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(41, 41, 'river', { lv: [{ at: 41, v: 0.3, to: 1 }], ph: [{ at: 41, v: 2, to: 2.8 }], labels: [{ at: 41, text: 'NƯỚC LỚN · BÃI CỌC CHÌM DƯỚI MẶT SÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(42, 42, 'river', { lv: [{ at: 42, v: 1, to: 0 }], ph: [{ at: 42, v: 2.8, to: 4.2 }], labels: [{ at: 42, text: 'NƯỚC RÚT · CỌC NHÔ LÊN · THUYỀN MẮC KẸT', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(43, 43, 'endcard2', { l1: 'BẠCH ĐẰNG 1288', l2: 'PHẦN 1 · CÁI BẪY TRÊN SÔNG' }, { mood: 'lose', hosts: false }),
];
