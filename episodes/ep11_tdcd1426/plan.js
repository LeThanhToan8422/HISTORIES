// Scene plan ep11_tdcd1426 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '11', epLabel: 'TRẬN 11 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'leloi', label: 'LÊ LỢI · LAM SƠN', col: '#f2c14e' }, R: { cast: 'vuongthong', label: 'VƯƠNG THÔNG · NHÀ MINH', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1426', kicker: 'ĐẦU THÁNG 11', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'hero', { cast: 'vuongthong', expr: 'determined', pose: 'hips', name: 'VƯƠNG THÔNG', nameAt: 2, sub: 'TỔNG BINH NHÀ MINH · ĐÔNG QUAN' }, { mood: 'plot' }),
  S(3, 3, 'tdcd_field', { ph: [{ at: 3, v: 0, to: 1.0 }], labels: [{ at: 3, text: 'NGHĨA QUÂN ĐÃ TIẾN RA BẮC · CHỜ SẴN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'TỐT ĐỘNG', bigSize: 100, stakes: false, year: '1426', sub: 'PHẦN 1 · TỪ NGHỆ AN RA BẮC', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 5, text: 'PHẦN 1', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'TỪ NGHỆ AN RA ĐÔNG QUAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '1418', text: 'LÊ LỢI DỰNG CỜ KHỞI NGHĨA LAM SƠN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: 'CUỐI 1424', text: 'THEO KẾ NGUYỄN CHÍCH · VÀO NGHỆ AN', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 8, text: 'KHẢ LƯU · BỒ ẢI', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'TRẦN TRÍ RÚT VỀ NGHỆ AN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 9, text: 'TỪ ĐẦU 1425', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'VÂY THÀNH NGHỆ AN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'events', { items: [{ at: 10, year: 'GIỮA 1425', text: 'LÀM CHỦ THANH HÓA · DIỄN CHÂU', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(11, 11, 'events', { items: [{ at: 11, year: '8.1425', text: 'TIẾN VÀO TÂN BÌNH · THUẬN HÓA', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 12, text: 'ĐẦU 1426', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'CẢ MIỀN NAM TRONG TAY TA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'events', { items: [{ at: 13, year: '1426', text: 'MINH SAI VƯƠNG THÔNG · MÃ ANH SANG', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 14, text: 'LÊ LỢI NHẬN RA', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'CÁC THÀNH PHÍA BẮC YẾU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 15, text: 'QUÂN LAM SƠN', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'CHIA BA ĐẠO TIẾN RA BẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 16, text: 'ĐẠO 1 · TÂY ĐÔNG QUAN', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'CHẶN VIỆN BINH VÂN NAM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 17, text: 'ĐẠO 2 · LƯU NHÂN CHÚ', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'CHẶN VIỆN BINH QUẢNG TÂY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 18, text: 'ĐẠO 3 · ĐINH LỄ', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'NGUYỄN XÍ · THANH ĐÀM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'events', { items: [{ at: 19, year: 'MÙA THU 1426', text: 'NINH KIỀU · CHÉM HƠN 2000 QUÂN MINH', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(20, 20, 'events', { items: [{ at: 20, year: 'CUỐI THÁNG 10', text: 'ĐÁNH TAN VIỆN BINH VÂN NAM', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(21, 21, 'events', { items: [{ at: 21, year: 'CUỐI 10.1426', text: 'VƯƠNG THÔNG VÀO ĐÔNG QUAN', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(22, 22, 'triple', { rows: [{ at: 22, a: { icon: 'scroll', text: 'SỬ MINH · KHOẢNG 5 VẠN' }, b: { icon: 'scroll', text: 'SỬ VIỆT · TRÊN 10 VẠN' } }] }, { mood: 'scheme' }),
  S(23, 23, 'tdcd_field', { ph: [{ at: 23, v: 0, to: 0.3 }], labels: [{ at: 23, text: 'VƯƠNG THÔNG KHÔNG MUỐN NGỒI YÊN TRONG THÀNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'tdcd_field', { ph: [{ at: 24, v: 0, to: 0.7 }], labels: [{ at: 24, text: 'VƯƠNG THÔNG TỰ TIN BẮT GỌN NGHĨA QUÂN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'tdcd_field', { ph: [{ at: 25, v: 0.5, to: 1.0 }], labels: [{ at: 25, text: 'ĐÁNH TAN QUANH ĐÔNG QUAN · TIẾN VÀO CAO BỘ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'hero', { cast: 'leloi', expr: 'determined', pose: 'hips', name: 'LÊ LỢI', nameAt: 26, sub: 'BÌNH ĐỊNH VƯƠNG · ĐOÁN TRƯỚC NGUY CƠ' }, { mood: 'plot' }),
  S(27, 27, 'tdcd_field', { ph: [{ at: 27, v: 0, to: 0.9 }], labels: [{ at: 27, text: 'PHẦN SAU · MINH CHIA BA ĐẠO RA THÀNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'endcard2', { l1: 'TỐT ĐỘNG 1426', l2: 'PHẦN 1 · TỪ NGHỆ AN RA BẮC' }, { mood: 'lose', hosts: false }),
];
