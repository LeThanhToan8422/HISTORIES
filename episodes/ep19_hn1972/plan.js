// Scene plan: HÀ NỘI 1972. Beat ids in params are ABSOLUTE; S() converts them to segment-relative indices.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '19', epLabel: 'TRẬN 19', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'tenlua', label: 'BỘ ĐỘI TÊN LỬA SA-2', col: '#f2c14e' }, R: { cast: 'phicongb52', label: 'PHI CÔNG B-52 · MỸ', col: '#8fb0e8' } },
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
const CAM = { z: [1.04, 1.12], shake: 5, pulse: { every: 0.4, amp: 0.035, from: 0 } };

export const PLAN = [
  // ===== PHẦN 1 · Mở đầu =====
  S(1, 1, 'date', { date: '1972', kicker: 'TỐI 18 THÁNG 12', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'hn_sky', { ph: [{ at: 2, v: 0, to: 0.8 }], labels: [{ at: 2, text: 'MÀN ĐÊM BUÔNG XUỐNG HÀ NỘI', y: 92, size: 40, max: 28, fill: G_ }] }, { mood: 'doom' }),
  S(3, 3, 'hn_sky', { ph: [{ at: 3, v: 0.8, to: 1.8 }], labels: [{ at: 3, text: 'MÁY BAY NÉM BOM B-52', y: 92, size: 42, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 4, text: 'HÀ NỘI · HẢI PHÒNG', size: 50, max: 20, fill: R_ }, { at: 4, dl: 1.8, text: 'VÀ NHIỀU NƠI Ở MIỀN BẮC', size: 36, max: 28 }] }, { mood: 'doom' }),
  S(5, 5, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'HÀ NỘI', bigSize: 130, stakes: false, year: '1972', sub: '12 NGÀY ĐÊM CUỐI NĂM 1972', subAt: 5, ships: false }, { mood: 'plot' }),

  // ===== PHẦN 2 · Bối cảnh =====
  S(6, 6, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 6, text: 'CUỐI NĂM 1972', size: 50, max: 18 }, { at: 6, dl: 1.8, text: 'ĐÀM PHÁN PARIS', size: 44, max: 22, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'triple', { rows: [{ at: 7, a: { icon: 'scroll', text: 'HAI BÊN BẤT ĐỒNG' }, b: { icon: 'hourglass', text: 'CHƯA THỂ KẾT THÚC' } }] }, { mood: 'lose' }),
  S(8, 8, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'MỸ DÙNG KHÔNG QUÂN', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'ĐỂ GÂY SỨC ÉP', size: 40, max: 24 }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'LINEBACKER II', size: 62, max: 16, fill: R_ }] }, { mood: 'doom' }),

  // ===== PHẦN 3 · Kế hoạch =====
  S(10, 10, 'hn_sky', { ph: [{ at: 10, v: 0.2, to: 1.2 }], labels: [{ at: 10, text: 'ĐÁNH VÀO CÁC THÀNH PHỐ LỚN', y: 92, size: 40, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'triple', { rows: [{ at: 11, a: { icon: 'target', text: 'TÊN LỬA SA-2' }, b: { icon: 'drum', text: 'PHÁO CAO XẠ · TIÊM KÍCH' } }] }, { mood: 'scheme' }),
  S(12, 12, 'hn_sky', { ph: [{ at: 12, v: 1.4, to: 1.9 }], labels: [{ at: 12, text: 'CHỌN ĐÚNG THỜI CƠ KHAI HỎA', y: 92, size: 40, max: 28, fill: G_ }] }, { mood: 'scheme' }),

  // ===== PHẦN 4 · Diễn biến =====
  S(13, 13, 'hn_sky', { ph: [{ at: 13, v: 0, to: 1.5 }], labels: [{ at: 13, text: 'ĐÊM 18 THÁNG 12 · B-52 VÀO HÀ NỘI', y: 92, size: 38, max: 30, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(14, 14, 'hn_sky', { ph: [{ at: 14, v: 1.5, to: 4.0 }], labels: [{ at: 14, text: 'SA-2 VÚT LÊN · B-52 TRÚNG ĐẠN', y: 92, size: 40, max: 28, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(15, 15, 'hn_sky', { ph: [{ at: 15, v: 3.8, to: 4.8 }], labels: [{ at: 15, text: 'NHỮNG NGÀY SAU · TIẾP TỤC NÉM BOM', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash' }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'KHÂM THIÊN · BẠCH MAI', size: 50, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'BỊ BOM TÀN PHÁ', size: 42, max: 22 }] }, { mood: 'lose' }),
  S(17, 17, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 17, text: '12 NGÀY ĐÊM', size: 66, max: 14 }, { at: 17, dl: 1.6, text: 'KHÔNG KÍCH LIÊN TỤC', size: 40, max: 24, fill: G_ }] }, { mood: 'lose' }),

  // ===== PHẦN 5 · Kết quả và dấu ấn =====
  S(18, 18, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 18, text: 'CUỐI THÁNG 12', size: 50, max: 18 }, { at: 18, dl: 1.8, text: 'MỸ NGỪNG NÉM BOM MIỀN BẮC', size: 38, max: 26, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '1973', text: 'HIỆP ĐỊNH PARIS ĐƯỢC KÝ', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(20, 20, 'hn_sky', { ph: [{ at: 20, v: 5.5, to: 7.0 }], labels: [{ at: 20, text: '"ĐIỆN BIÊN PHỦ TRÊN KHÔNG" · CÁCH GỌI CỦA VIỆT NAM', y: 92, size: 30, max: 40, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'endcard2', { l1: 'HÀ NỘI 1972', l2: '12 NGÀY ĐÊM TRÊN BẦU TRỜI THỦ ĐÔ' }, { mood: 'plot', hosts: false }),
];
