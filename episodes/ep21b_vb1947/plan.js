// Scene plan ep21_vb1947 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '21', epLabel: 'TRẬN 21 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1947', kicker: 'PHẦN TRƯỚC · 7 THÁNG 10', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 2, text: 'VÌ SAO TIẾN CÔNG LỚN', size: 48, max: 20 }, { at: 2, dl: 1.8, text: 'VẤP NGÃ SỚM?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'VIỆT BẮC', bigSize: 116, stakes: false, year: '1947', sub: 'PHẦN 2 · SÔNG LÔ', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'events', { items: [{ at: 4, year: '9.10', text: 'MÁY BAY PHÁP BỊ BẮN RƠI Ở CAO BẰNG', icon: 'target', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 5, text: 'TRÊN MÁY BAY', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'BẢN KẾ HOẠCH CỦA PHÁP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '13.10', text: 'BỘ TỔNG CHỈ HUY NHẬN ĐƯỢC KẾ HOẠCH', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 7, text: 'NẮM RÕ HƯỚNG ĐÁNH', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'CỦA QUÂN PHÁP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 8, text: 'ĐIỀU CHỈNH', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'PHƯƠNG ÁN TÁC CHIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 9, text: 'ĐẠI ĐỘI ĐỘC LẬP', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'VỀ ĐỊA PHƯƠNG · DU KÍCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 10, text: 'PHỤC KÍCH · TIÊU HAO', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'DIỆT TỪNG BỘ PHẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 11, text: 'CHIA LẠI LỰC LƯỢNG', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'THÀNH BA MẶT TRẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'vb_map', { ph: [{ at: 12, v: 4.2, to: 5.8 }], labels: [{ at: 12, text: 'MẶT TRẬN 1 · SÔNG LÔ · ĐƯỜNG SỐ 2', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'vb_map', { ph: [{ at: 13, v: 0.9, to: 2.3 }], labels: [{ at: 13, text: 'MẶT TRẬN 2 · BẮC KẠN · ĐƯỜNG SỐ 3', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'vb_map', { ph: [{ at: 14, v: 2.3, to: 4.2 }], labels: [{ at: 14, text: 'MẶT TRẬN 3 · CAO BẰNG · ĐƯỜNG SỐ 4', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'events', { items: [{ at: 15, year: 'GIỮA THÁNG 10', text: 'PHẢI PHÁ TAN CUỘC TIẾN CÔNG MÙA ĐÔNG', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 16, text: 'CHỈ THỊ THƯỜNG VỤ', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'TRUNG ƯƠNG ĐẢNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 17, text: 'GIAM CHÂN ĐỊCH', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'TRONG CĂN CỨ VỪA CHIẾM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 18, text: 'VƯỜN KHÔNG NHÀ TRỐNG', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 19, text: 'CHẶT GIAO THÔNG', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'VÀ LIÊN LẠC CỦA ĐỊCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 20, text: 'BẢO TOÀN CHỦ LỰC', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'ĐÁNH VÀO ĐIỂM YẾU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'events', { items: [{ at: 21, year: '21.10', text: 'TA TẤN CÔNG VỊ TRÍ PHÁP Ở CHỢ ĐỒN', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'ĐÒN ĐÁNH NGÀY MỘT NHIỀU', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'TRONG VÙNG PHÁP CHIẾM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'vb_map', { ph: [{ at: 23, v: 4.2, to: 5.8 }], labels: [{ at: 23, text: 'GỌNG KÌM ĐƯỜNG SÔNG · SÔNG LÔ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'PHÁP CHIẾM', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'TUYÊN QUANG · CHIÊM HÓA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'events', { items: [{ at: 25, year: '24.10', text: 'ĐOÀN TÀU PHÁP ĐẾN CHÍ ĐÁM · ĐOAN HÙNG', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(26, 26, 'vb_map', { ph: [{ at: 26, v: 4.8, to: 5.8 }], labels: [{ at: 26, text: 'PHÁO BINH SÁT BỜ SÔNG LÔ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'vb_map', { ph: [{ at: 27, v: 4.2, to: 5.8 }], labels: [{ at: 27, text: 'BẮN CHÌM 2 TÀU · 2 TÀU HƯ HẠI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(28, 28, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 28, text: 'SÔNG LÔ 24.10', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'PHÁ VỠ ÂM MƯU BAN ĐẦU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 29, text: 'VĂN CAO', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'TRƯỜNG CA SÔNG LÔ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'CÁC MŨI QUÂN PHÁP', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'KHÔNG GẶP NHAU ĐÚNG KẾ HOẠCH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'events', { items: [{ at: 31, year: '28.10', text: 'PHÁP RÚT KHỎI BẢN THI · YÊN THỊNH', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 32, text: 'BẢN KẾ HOẠCH · CHỈ THỊ', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'TRẬN ĐÁNH TRÊN ĐƯỜNG TIẾP TẾ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'NHƯNG PHÁP', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'CHƯA BỎ CUỘC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'vb_map', { ph: [{ at: 34, v: 2.3, to: 4.2 }], labels: [{ at: 34, text: 'PHẦN SAU · ĐƯỜNG SỐ 4 · BÔNG LAU', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'endcard2', { l1: 'VIỆT BẮC 1947', l2: 'PHẦN 2 · SÔNG LÔ' }, { mood: 'lose', hosts: false }),
];
