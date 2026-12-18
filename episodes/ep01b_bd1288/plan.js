// Scene plan ep01_bd1288 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '01', epLabel: 'TRẬN 01 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'river', { lv: [{ at: 1, v: 1, to: 1 }], ph: [{ at: 1, v: 0, to: 0.5 }], labels: [{ at: 1, text: 'PHẦN TRƯỚC · CỌC ĐÃ CẮM, QUÂN ĐÃ CHỜ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(2, 2, 'date', { date: '9.4.1288', kicker: 'MỒNG 8 THÁNG 3 ÂM LỊCH', fleet: 'none' }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'BẠCH ĐẰNG', bigSize: 110, stakes: false, year: '1288', sub: 'PHẦN 2 · MỘT NGÀY NƯỚC TRIỀU', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'river', { lv: [{ at: 4, v: 1, to: 1 }], ph: [{ at: 4, v: 0.15, to: 2.4 }], labels: [{ at: 4, text: 'Ô MÃ NHI · PHÀN TIẾP', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'ĐƯỜNG BIỂN', size: 48, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'BỊ PHONG TỎA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'events', { items: [{ at: 6, year: 'NGUYÊN SỬ', text: 'ĐANG ĐƯA QUÂN THỦY TRỞ VỀ · BỊ CHẶN ĐÁNH', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'KHÔNG ĐỀ PHÒNG', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'MỘT CÁI BẪY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'river', { lv: [{ at: 8, v: 1, to: 1 }], ph: [{ at: 8, v: 1.0, to: 2.0 }], labels: [{ at: 8, text: 'VÀO SÔNG KHI NƯỚC LỚN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'stakes', { ph: [{ at: 9, v: 0, to: 1 }], labels: [{ at: 9, text: 'CỌC CHÌM DƯỚI MẶT NƯỚC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'river', { lv: [{ at: 10, v: 1, to: 1 }], ph: [{ at: 10, v: 1.4, to: 2.2 }], labels: [{ at: 10, text: 'THUYỀN TRẦN RA GIAO CHIẾN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'river', { lv: [{ at: 11, v: 1, to: 1 }], ph: [{ at: 11, v: 2.2, to: 3.0 }], labels: [{ at: 11, text: 'GIẢ THUA · LUI SÂU VÀO SÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'Ô MÃ NHI TRÚNG KẾ', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'KHÍCH TƯỚNG (TOÀN THƯ)', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'river', { lv: [{ at: 13, v: 1, to: 1 }], ph: [{ at: 13, v: 2.4, to: 3.0 }], labels: [{ at: 13, text: 'NGUYỄN KHOÁI · QUÂN THÁNH DỰC KHIÊU CHIẾN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'river', { lv: [{ at: 14, v: 1, to: 1 }], ph: [{ at: 14, v: 2.8, to: 3.4 }], labels: [{ at: 14, text: 'THUYỀN NGUYÊN ĐI SÂU VÀO TRẬN ĐỊA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 15, text: 'THỦY TRIỀU', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'ĐỔI CHIỀU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'river', { lv: [{ at: 16, v: 1, to: 0.55 }], ph: [{ at: 16, v: 3.0, to: 3.4 }], labels: [{ at: 16, text: 'NƯỚC SÔNG RÚT DẦN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'river', { lv: [{ at: 17, v: 0.55, to: 0.12 }], ph: [{ at: 17, v: 3.4, to: 4.2 }], labels: [{ at: 17, text: 'NGỌN CỌC NHÔ LÊN DƯỚI THUYỀN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'river', { lv: [{ at: 18, v: 0.12, to: 0 }], ph: [{ at: 18, v: 4.2, to: 5.0 }], labels: [{ at: 18, text: 'THUYỀN NGUYÊN MẮC Ở KHÚC SÔNG CÓ CỌC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'ĐỘI HÌNH', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'TAN LOẠN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'river', { lv: [{ at: 20, v: 0, to: 0 }], ph: [{ at: 20, v: 5.0, to: 5.8 }], labels: [{ at: 20, text: 'QUÂN TRẦN QUAY LẠI ĐÁNH THẲNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(21, 21, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 21, text: 'THUYỀN NHỎ · NHẸ', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'XOAY TRỞ GIỮA CỌC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'ambush', { ph: [{ at: 22, v: 1, to: 2 }], labels: [{ at: 22, text: 'THỦY QUÂN KÉO RA TỪ NHIỀU NHÁNH SÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'river', { lv: [{ at: 23, v: 0, to: 0 }], ph: [{ at: 23, v: 6.6, to: 7.6 }], labels: [{ at: 23, text: 'THUYỀN HAI VUA ĐÁNH TỪ PHÍA SAU', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(24, 24, 'river', { lv: [{ at: 24, v: 0, to: 0 }], ph: [{ at: 24, v: 7.6, to: 8.4 }], labels: [{ at: 24, text: 'THUYỀN NGUYÊN BỐC CHÁY', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(25, 25, 'river', { lv: [{ at: 25, v: 0, to: 0 }], ph: [{ at: 25, v: 8.4, to: 9.4 }], labels: [{ at: 25, text: 'LỬA LAN TRÊN MẶT SÔNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(26, 26, 'ambush', { ph: [{ at: 26, v: 0, to: 1 }], labels: [{ at: 26, text: 'BỎ THUYỀN LÊN BỜ ĐỂ THOÁT THÂN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'ambush', { ph: [{ at: 27, v: 1, to: 2 }], labels: [{ at: 27, text: 'QUÂN TRẦN MAI PHỤC SẴN TRÊN BỜ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'CÁI BẪY KHÔNG CHỈ', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'Ở DƯỚI NƯỚC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'events', { items: [{ at: 29, year: 'GIỜ MÃO → GIỜ DẬU', text: 'PHÀN TIẾP CHIẾN ĐẤU (NGUYÊN SỬ)', icon: 'hourglass', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 30, text: 'TỪ SÁNG SỚM', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'ĐẾN CHIỀU TỐI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'river', { lv: [{ at: 31, v: 0, to: 0 }], ph: [{ at: 31, v: 9.0, to: 10 }], labels: [{ at: 31, text: 'THUYỀN PHÀN TIẾP MẮC CẠN KHI NƯỚC RÚT', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'PHÀN TIẾP', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'BỊ THƯƠNG · BỊ BẮT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'river', { lv: [{ at: 33, v: 0, to: 0 }], ph: [{ at: 33, v: 9.4, to: 10 }], labels: [{ at: 33, text: 'Ô MÃ NHI BỊ BẮT SỐNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(34, 34, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 34, text: 'Ô MÃ NHI', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'DẪN ĐẾN THƯỢNG HOÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 35, text: 'THOÁT HOAN', size: 48, max: 20, fill: R_ }, { at: 35, dl: 1.8, text: 'KHÔNG KỊP CỨU VIỆN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(36, 36, 'river', { lv: [{ at: 36, v: 0, to: 0 }], ph: [{ at: 36, v: 10, to: 10 }], labels: [{ at: 36, text: 'THỦY QUÂN NGUYÊN BỊ ĐÁNH TAN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'victory', { ph: [{ at: 37, v: 0, to: 1 }], labels: [{ at: 37, text: 'HƠN 400 CHIẾN THUYỀN BỊ BẮT (SỬ CŨ)', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 38, text: 'SỐ QUÂN CHẾT · BỊ BẮT', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'MỖI NGUỒN MỘT KHÁC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 39, text: 'CHỈ NÓI CHẮC', size: 48, max: 20 }, { at: 39, dl: 1.8, text: 'MỘT ĐIỀU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(40, 40, 'river', { lv: [{ at: 40, v: 0, to: 0 }], ph: [{ at: 40, v: 10, to: 10 }], labels: [{ at: 40, text: 'THỦY QUÂN NGUYÊN BỊ TIÊU DIỆT TRÊN SÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(41, 41, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 41, text: 'MỘT TRONG NHỮNG TRẬN', size: 48, max: 20 }, { at: 41, dl: 1.8, text: 'THỦY CHIẾN LỚN NHẤT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(42, 42, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 42, text: 'CHƯA PHẢI', size: 48, max: 20, fill: R_ }, { at: 42, dl: 1.8, text: 'HỒI KẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(43, 43, 'march', { ph: [{ at: 43, v: 2, to: 3 }], labels: [{ at: 43, text: 'QUÂN BỘ THOÁT HOAN · VỀ BIÊN GIỚI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(44, 44, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 44, text: 'Ô MÃ NHI · PHÀN TIẾP', size: 48, max: 20, fill: R_ }, { at: 44, dl: 1.8, text: 'ĐANG BỊ GIAM GIỮ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(45, 45, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 45, text: 'SỐ PHẬN', size: 48, max: 20, fill: R_ }, { at: 45, dl: 1.8, text: 'CỦA HỌ RA SAO?', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(46, 46, 'endcard2', { l1: 'BẠCH ĐẰNG 1288', l2: 'PHẦN 2 · MỘT NGÀY NƯỚC TRIỀU' }, { mood: 'lose', hosts: false }),
];
