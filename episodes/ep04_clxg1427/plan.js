// Scene plan ep04_clxg1427 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '04', epLabel: 'TRẬN 04 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'leloi', label: 'LÊ LỢI · LAM SƠN', col: '#f2c14e' }, R: { cast: 'lieuthang', label: 'LIỄU THĂNG · NHÀ MINH', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1427', kicker: 'MÙA THU · HAI ĐẠO VIỆN BINH', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'valley', { ph: [{ at: 2, v: 0.2, to: 1.0 }], labels: [{ at: 2, text: 'VIỆN BINH MINH KÉO VÀO NƯỚC TA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 3, text: 'KHÔNG ĐÁNH THÀNH', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'MÀ DIỆT GỌN VIỆN BINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'CHI LĂNG', bigSize: 116, stakes: false, year: '1427', sub: 'PHẦN 1 · XƯƠNG GIANG', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 5, text: 'PHẦN 1', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'NHỮNG THÁNG CHUẨN BỊ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '1418', text: 'LÊ LỢI DỰNG CỜ KHỞI NGHĨA LAM SƠN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: 'CUỐI 1426', text: 'THẮNG LỚN TỐT ĐỘNG · CHÚC ĐỘNG', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'stake', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'VƯƠNG THÔNG BỊ VÂY', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'THÀNH ĐÔNG QUAN · HÀ NỘI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 9, text: 'NHIỀU TƯỚNG MUỐN', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'ĐÁNH THÀNH NGAY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'hero', { cast: 'leloi', expr: 'determined', pose: 'hips', name: 'LÊ LỢI', nameAt: 10, sub: 'BÌNH ĐỊNH VƯƠNG · ĐÁNH THÀNH LÀ HẠ SÁCH' }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 11, text: 'VÂY THÀNH · CHỜ VIỆN BINH', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'TIÊU DIỆT Ở NGOÀI THÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'TRIỀU MINH', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'SAI HAI ĐẠO CỨU VIỆN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'hero', { cast: 'lieuthang', expr: 'determined', pose: 'hips', name: 'LIỄU THĂNG', nameAt: 13, sub: 'ĐẠO QUẢNG TÂY · ẢI PHA LŨY' }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'MỘC THẠNH', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'VÂN NAM · LÊ HOA · TUYÊN QUANG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 15, text: 'TOÀN THƯ', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'HAI ĐẠO KHOẢNG 15 VẠN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'triple', { rows: [{ at: 16, a: { icon: 'target', text: 'LÊ LỢI · NGUYỄN TRÃI' }, b: { icon: 'cross', text: 'KHÔNG ĐÁNH CẢ HAI MẶT' } }] }, { mood: 'scheme' }),
  S(17, 17, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 17, text: 'DỒN SỨC ĐÁNH', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'ĐẠO LIỄU THĂNG TRƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 18, text: 'LIỄU THĂNG BẠI', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'MỘC THẠNH KHÓ TIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 19, text: 'LÊ HOA', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'LỰC LƯỢNG NHỎ CẦM CHÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'valley', { ph: [{ at: 20, v: 0.2, to: 1.0 }], labels: [{ at: 20, text: 'ẢI CHI LĂNG · LẠNG SƠN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'valley', { ph: [{ at: 21, v: 0.0, to: 0.6 }], labels: [{ at: 21, text: 'THUNG LŨNG HẸP · ĐẦM LẦY', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 22, text: 'LÊ SÁT · LƯU NHÂN CHÚ', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'ĐINH LIỆT · 1 VẠN QUÂN · 5 VOI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 23, text: 'XƯƠNG GIANG', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'ĐÃ NẰM TRONG TAY NGHĨA QUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 24, text: 'TRẦN LỰU', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'GIỮ ẢI PHA LŨY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 25, text: 'VỪA ĐÁNH', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'VỪA LÙI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'valley', { ph: [{ at: 26, v: 0.5, to: 1.9 }], labels: [{ at: 26, text: 'PHA LŨY · ẢI LƯU · CHI LĂNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'valley', { ph: [{ at: 27, v: 1.0, to: 2.0 }], labels: [{ at: 27, text: 'QUÂN TA LÙI · MINH CÀNG TIN THẮNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 28, text: 'THƯ KHUYÊN LUI QUÂN', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'THEO SỬ CŨ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'LIỄU THĂNG', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'KHÔNG NGHE', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'events', { items: [{ at: 30, year: '18.9 ÂM LỊCH · ≈ 8.10', text: 'LIỄU THĂNG VƯỢT BIÊN VÀO PHA LŨY', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(31, 31, 'endcard2', { l1: 'CHI LĂNG 1427', l2: 'PHẦN 2 · MÃ YÊN' }, { mood: 'lose', hosts: false }),
];
