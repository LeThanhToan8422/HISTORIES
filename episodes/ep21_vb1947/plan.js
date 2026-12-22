// Scene plan ep21_vb1947 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '21', epLabel: 'TRẬN 21 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'dukich', label: 'DU KÍCH VIỆT BẮC', col: '#f2c14e' }, R: { cast: 'linhdu', label: 'LÍNH DÙ PHÁP', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1947', kicker: '7 THÁNG 10', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'vb_drop', { ph: [{ at: 2, v: 0, to: 2.2 }], labels: [{ at: 2, text: 'TRÊN BẦU TRỜI BẮC KẠN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'NHẮM VÀO ĐẦU NÃO', size: 48, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'CỦA KHÁNG CHIẾN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 4, text: 'CHIẾN DỊCH LÉA', size: 48, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'ĐÁNH NHANH · THẮNG NHANH', size: 48, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'VIỆT BẮC', bigSize: 116, stakes: false, year: '1947', sub: 'PHẦN 1 · GỌNG KÌM', subAt: 6, ships: false }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 7, text: 'VÌ SAO PHÁP TIN', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'MÌNH SẼ THẮNG?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'events', { items: [{ at: 8, year: 'CUỐI 1946', text: 'TOÀN QUỐC KHÁNG CHIẾN BÙNG NỔ', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(9, 9, 'vb_map', { ph: [{ at: 9, v: 0, to: 0.9 }], labels: [{ at: 9, text: 'CĂN CỨ VIỆT BẮC · NÚI RỪNG PHÍA BẮC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 10, text: 'NGUYỄN LƯƠNG BẰNG', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'TÌM ĐỊA ĐIỂM CHO CƠ QUAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'vb_map', { ph: [{ at: 11, v: 0, to: 0.9 }], labels: [{ at: 11, text: 'AN TOÀN KHU · ĐỊNH HÓA · ĐẠI TỪ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'CÒN PHÍA PHÁP', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'THÌ SAO?', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'events', { items: [{ at: 13, year: 'ĐẦU 1947', text: 'GIẢI PHÁP CHÍNH TRỊ CỦA PHÁP BẾ TẮC', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'CHUYỂN SANG', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'GIẢI PHÁP QUÂN SỰ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'VALLUY GIAO SALAN', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'SOẠN KẾ HOẠCH VIỆT BẮC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'DIỆT · BẮT', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'CƠ QUAN ĐẦU NÃO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'TÌM DIỆT', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'BỘ ĐỘI CHỦ LỰC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'vb_map', { ph: [{ at: 18, v: 0, to: 0.9 }], labels: [{ at: 18, text: 'PHÁ TAN CĂN CỨ ĐỊA VIỆT BẮC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'ĐÁNH NHANH', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'THẮNG NHANH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'vb_drop', { ph: [{ at: 20, v: 0, to: 2.2 }], labels: [{ at: 20, text: 'PHÁP ĐƯỢC TĂNG VIỆN Ở MIỀN BẮC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'PHÁP HUY ĐỘNG', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'HƠN 10.000 QUÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'BƯỚC MỘT', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'MẬT DANH LÉA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'vb_map', { ph: [{ at: 23, v: 0.9, to: 2.3 }], labels: [{ at: 23, text: 'TAM GIÁC BẮC KẠN · CHỢ ĐỒN · CHỢ MỚI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'HAI GỌNG KÌM', size: 48, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'vb_map', { ph: [{ at: 25, v: 0.9, to: 2.3 }], labels: [{ at: 25, text: 'MŨI 1 · DÙ XUỐNG BẮC KẠN · CHỢ ĐỒN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'vb_map', { ph: [{ at: 26, v: 2.3, to: 4.2 }], labels: [{ at: 26, text: 'MŨI 2 · ĐƯỜNG SỐ 4 · LẠNG SƠN → CAO BẰNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'GỌNG KÌM THỨ HAI', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'ĐI BẰNG ĐƯỜNG SÔNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'vb_map', { ph: [{ at: 28, v: 4.2, to: 5.8 }], labels: [{ at: 28, text: 'MŨI 3 · SÔNG LÔ · SÔNG GÂM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'HAI GỌNG KÌM KHÉP LẠI', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'TRÊN ĐẤT ĐẦU NÃO CỦA TA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 30, text: 'VÕ NGUYÊN GIÁP', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'CHỈ HUY CHIẾN DỊCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 31, text: 'TA NHẬN ĐỊNH', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'PHÁP ĐÁNH THU ĐÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'events', { items: [{ at: 32, year: 'CUỐI 9.1947', text: 'HỘI NGHỊ QUÂN SỰ TOÀN QUỐC', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 33, text: '7 TRUNG ĐOÀN BỘ BINH', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'CÙNG DU KÍCH ĐỊA PHƯƠNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'HƯỚNG TIẾN CÔNG CỦA PHÁP', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'CHƯA XÁC ĐỊNH RÕ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'vb_drop', { ph: [{ at: 35, v: 0.6, to: 2.6 }], labels: [{ at: 35, text: '7 THÁNG 10 · LÍNH DÙ ĐỔ XUỐNG BẮC KẠN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(36, 36, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 36, text: 'MUỐN BẮT GỌN', size: 48, max: 20, fill: R_ }, { at: 36, dl: 1.8, text: 'CƠ QUAN ĐẦU NÃO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(37, 37, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 37, text: 'ĐẦU NÃO CỦA TA', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'KHÔNG NẰM TRONG TAY HỌ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 38, text: 'THEO ĐÁNH GIÁ CỦA TA', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'CHƯA ĐOÁN ĐÚNG HƯỚNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 39, text: 'TA BỊ BẤT NGỜ', size: 48, max: 20, fill: R_ }, { at: 39, dl: 1.8, text: 'TRONG THỜI GIAN ĐẦU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(40, 40, 'vb_map', { ph: [{ at: 40, v: 2.3, to: 4.2 }], labels: [{ at: 40, text: 'BỘ BINH · ĐƯỜNG SÔNG VẪN TIẾN TỚI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(41, 41, 'endcard2', { l1: 'VIỆT BẮC 1947', l2: 'PHẦN 1 · MŨI NHẢY DÙ' }, { mood: 'lose', hosts: false }),
];
