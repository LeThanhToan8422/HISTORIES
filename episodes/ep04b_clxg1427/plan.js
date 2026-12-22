// Scene plan ep04_clxg1427 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '04', epLabel: 'TRẬN 04 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1427', kicker: 'PHẦN TRƯỚC · NHỬ ĐỊCH', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 2, text: 'CÁI BẪY KHÉP LẠI', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'CHI LĂNG', bigSize: 116, stakes: false, year: '1427', sub: 'PHẦN 2 · MÃ YÊN', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'valley', { ph: [{ at: 4, v: 0.2, to: 1.0 }], labels: [{ at: 4, text: 'QUÂN MINH ĐUỔI GẤP TỪ PHA LŨY', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'valley', { ph: [{ at: 5, v: 1.0, to: 1.9 }], labels: [{ at: 5, text: 'QUA ẢI LƯU · TIẾN VỀ CHI LĂNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'hero', { cast: 'lieuthang', expr: 'determined', pose: 'hips', name: 'LIỄU THĂNG', nameAt: 6, sub: 'ĐÍCH THÂN DẪN TIỀN QUÂN ~1 VẠN' }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'LÝ KHÁNH KHUYÊN', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'LÊ LỢI GIỎI MAI PHỤC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'LIỄU THĂNG', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'KHÔNG ĐỂ Ý CẢNH BÁO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'CHIẾN THẮNG DỄ DÀNG', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'KHIẾN HẮN CHỦ QUAN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'events', { items: [{ at: 10, year: '20.9 ÂM LỊCH · 10.10', text: 'TIỀN QUÂN VÀO ĐỒNG LẦY CHI LĂNG', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(11, 11, 'valley', { ph: [{ at: 11, v: 1.9, to: 2.4 }], labels: [{ at: 11, text: 'NGỰA SA BÙN · ĐỘI HÌNH RỐI LOẠN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'valley', { ph: [{ at: 12, v: 2.4, to: 3.3 }], labels: [{ at: 12, text: 'LÊ SÁT · LƯU NHÂN CHÚ ĐỔ XUỐNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'valley', { ph: [{ at: 13, v: 3.3, to: 4.2 }], labels: [{ at: 13, text: 'LIỄU THĂNG BỊ GIẾT · NÚI MÃ YÊN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(14, 14, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 14, text: 'SỬ CŨ CHÉP KHÁC', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'BỊ CHÉM · HAY BỊ ĐÂM BẰNG GIÁO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'valley', { ph: [{ at: 15, v: 4.2, to: 5.6 }], labels: [{ at: 15, text: 'TIỀN QUÂN BỊ TIÊU DIỆT GẦN HẾT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(16, 16, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 16, text: 'BÌNH NGÔ ĐẠI CÁO', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'NGUYỄN TRÃI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 17, text: 'NGÀY HAI MƯƠI · MÃ YÊN', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'LIỄU THĂNG CỤT ĐẦU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 18, text: 'NGÀY HAI MƯƠI · MÃ YÊN', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'LIỄU THĂNG CỤT ĐẦU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'LƯƠNG MINH LÊN THAY', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'CẦM ĐẦU SỐ QUÂN CÒN LẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'MẤT CHỈ HUY', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'MẤT CẢ TINH THẦN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 21, text: 'QUÂN TA TRUY ĐUỔI', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'KHÔNG CHO KỊP NGHỈ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'valley', { ph: [{ at: 22, v: 0.5, to: 1.9 }], labels: [{ at: 22, text: 'QUÂN TA BÁM ĐÁNH SƯỜN · ĐUÔI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'valley', { ph: [{ at: 23, v: 1.9, to: 2.4 }], labels: [{ at: 23, text: 'QUÂN MINH DỪNG NGHỈ Ở CẦN TRẠM', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '25.9 ÂM LỊCH · 15.10', text: 'CẦN TRẠM · 3 VẠN PHỤC BINH', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(25, 25, 'valley', { ph: [{ at: 25, v: 2.4, to: 3.3 }], labels: [{ at: 25, text: 'PHỤC BINH ĐÁNH ẬP RA · VÂY KÍN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(26, 26, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 26, text: 'LƯƠNG MINH', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'TỬ TRẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 27, text: 'NGÀY HĂM LĂM', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'BÁ TƯỚC LƯƠNG MINH BẠI TRẬN TỬ VONG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'THÔI TỤ', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'LÊN NẮM QUYỀN CHỈ HUY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'CHƯA BIẾT', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'XƯƠNG GIANG ĐÃ MẤT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'events', { items: [{ at: 30, year: '28.9 ÂM LỊCH · 18.10', text: 'BỊ CHẶN ĐÁNH Ở PHỐ CÁT', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(31, 31, 'valley', { ph: [{ at: 31, v: 2.4, to: 3.3 }], labels: [{ at: 31, text: 'LƯU NHÂN CHÚ ĐÁNH TAN · THEO TOÀN THƯ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'LÝ KHÁNH', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'THƯỢNG THƯ BINH BỘ TỰ VẪN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 33, text: 'NGÀY HĂM TÁM', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'THƯỢNG THƯ LÝ KHÁNH TỰ VẪN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'endcard2', { l1: 'CHI LĂNG 1427', l2: 'PHẦN 3 · XƯƠNG GIANG' }, { mood: 'lose', hosts: false }),
];
