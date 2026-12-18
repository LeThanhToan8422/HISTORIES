// Scene plan ep12_rgxm1785 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '12', epLabel: 'TRẬN 12 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'nguyenhue', label: 'NGUYỄN HUỆ · TÂY SƠN', col: '#f2c14e' }, R: { cast: 'chieutang', label: 'CHIÊU TĂNG · QUÂN XIÊM', col: '#e59a8a' } },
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
const POINTS = { QN: { x: 800, y: 280, t: 'QUY NHƠN' }, XM: { x: 110, y: 430, t: 'XIÊM' }, GD: { x: 420, y: 930, t: 'GIA ĐỊNH' }, TT: { x: 330, y: 780, t: 'TRÀ TÂN' }, MT: { x: 560, y: 850, t: 'MỸ THO' }, RG: { x: 720, y: 720, t: 'RẠCH GẦM – XOÀI MÚT' } };
const CAM = { z: [1.04, 1.12], shake: 4, pulse: { every: 0.4, amp: 0.035, from: 0 } };

export const PLAN = [
  S(1, 1, 'date', { date: '1785', kicker: 'PHẦN TRƯỚC · BẪY ĐÃ GIĂNG', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'warmap', { points: POINTS, pins: [{ at: 2, id: 'TT', col: H.red, pulse: true, label: 'TRÀ TÂN', size: 32 }, { at: 2, id: 'MT', col: H.gold, label: 'MỸ THO', size: 32 }], routes: [{ at: 2, a: 'TT', b: 'MT', col: H.red, bend: 0.25, w: 14, dur: 2.2, label: 'CHIÊU TĂNG', lx: 60, ly: -30 }], labels: [{ at: 2, text: 'GIỮA THÁNG 1.1785 · THUYỀN XIÊM RỜI TRÀ TÂN', y: 92, size: 34, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'HỌ NGHĨ', size: 48, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'ĐỐI THỦ YẾU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'RẠCH GẦM', bigSize: 108, stakes: false, year: '1785', sub: 'PHẦN 3 · ĐOÀN THUYỀN BỊ CHIA CẮT', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'hero', { cast: 'chieutang', expr: 'determined', pose: 'hips', name: 'CHIÊU TĂNG · CHIÊU SƯƠNG', nameAt: 5, sub: 'ĐEM TOÀN BỘ THỦY BINH' }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'QUÂN NGUYỄN ÁNH', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'LÊ VĂN QUÂN ĐI TRƯỚC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'NGUYỄN ÁNH', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'ĐI SAU CÙNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'rgxm_river', { ph: [{ at: 8, v: 0, to: 1.7 }], labels: [{ at: 8, text: 'ĐOÀN THUYỀN XIÊM LỌT VÀO KHÚC SÔNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'rgxm_river', { ph: [{ at: 9, v: 1.7, to: 2.6 }], labels: [{ at: 9, text: 'THỦY BINH TÂY SƠN CHẶN CẢ ĐẦU LẪN ĐUÔI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(10, 10, 'rgxm_river', { ph: [{ at: 10, v: 2.6, to: 3.4 }], labels: [{ at: 10, text: 'PHÁO HAI BỜ · CÙ LAO BẮN DỒN VÀO GIỮA', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(11, 11, 'rgxm_river', { ph: [{ at: 11, v: 3.4, to: 3.8 }], labels: [{ at: 11, text: 'ĐÁNH TẠT SƯỜN · THỦY BINH MỸ THO ỨNG CỨU', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(12, 12, 'rgxm_river', { ph: [{ at: 12, v: 3.8, to: 4.6 }], labels: [{ at: 12, text: 'ĐỘI HÌNH RỐI LOẠN · BỊ CHIA THÀNH MẢNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'rgxm_river', { ph: [{ at: 13, v: 4.6, to: 5.2 }], labels: [{ at: 13, text: 'AI BƠI VÀO BỜ BỊ ĐÓN BẮT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 14, text: 'TRẬN ĐÁNH', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'CHỈ TRONG MỘT NGÀY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'rgxm_river', { ph: [{ at: 15, v: 5.0, to: 5.4 }], labels: [{ at: 15, text: 'GẦN NHƯ TOÀN BỘ CHIẾN THUYỀN XIÊM BỊ PHÁ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(16, 16, 'events', { items: [{ at: 16, year: '19–20.1.1785', text: 'CÁC NGUỒN LỆCH NGÀY · LỆCH QUÂN SỐ', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(17, 17, 'warmap', { points: POINTS, pins: [{ at: 17, id: 'RG', col: H.red, label: 'RẠCH GẦM – XOÀI MÚT', size: 32 }, { at: 17, id: 'XM', col: H.red, label: 'XIÊM', size: 32 }], routes: [{ at: 17, a: 'RG', b: 'XM', col: H.red, bend: 0.25, w: 14, dur: 2.2, label: 'CHIÊU TĂNG · CHIÊU SƯƠNG', lx: 40, ly: -40 }], labels: [{ at: 17, text: 'TÀN QUÂN QUA CHÂN LẠP VỀ XIÊM', y: 92, size: 34, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'events', { items: [{ at: 18, year: 'THÁNG 3.1785', text: 'TÀN QUÂN VỀ TỚI VỌNG CÁC', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '4.2.1785', text: 'VUA XIÊM NHẬN TIN BẠI TRẬN', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'QUÂN NGUYỄN', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'TAN VỠ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'NGUYỄN ÁNH', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'CHẠY RA TRẤN GIANG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'TRÚ TRÊN CÁC ĐẢO', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'RỒI SANG XIÊM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'events', { items: [{ at: 23, year: 'ĐẾN 1787', text: 'NGUYỄN ÁNH LƯU VONG Ở XIÊM', icon: 'hourglass', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(24, 24, 'rgxm_victory', { labels: [{ at: 24, text: 'CUỘC CAN THIỆP CỦA XIÊM BỊ CHẶN ĐỨNG', y: 880, size: 36, max: 30, fill: G_ }] }, { mood: 'lose' }),
  S(25, 25, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 25, text: 'TÂY SƠN', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'GIỮ VỮNG PHÍA NAM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'triple', { rows: [{ at: 26, a: { icon: 'target', text: 'CHỌN ĐỊA HÌNH · NGHI BINH' }, b: { icon: 'map', text: 'NHỬ ĐỊCH RA XA CĂN CỨ' } }] }, { mood: 'scheme' }),
  S(27, 27, 'triple', { rows: [{ at: 27, a: { icon: 'sword', text: 'PHỐI HỢP PHÁO · THỦY · BỘ' }, b: { icon: 'dagger', text: 'CHIA CẮT ĐỊCH THÀNH MẢNH' } }] }, { mood: 'scheme' }),
  S(28, 28, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'NGUYỄN ÁNH', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'KHÔNG BỎ CUỘC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'events', { items: [{ at: 29, year: '1788', text: 'NGUYỄN ÁNH CHIẾM LẠI GIA ĐỊNH', icon: 'crown', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(30, 30, 'hero', { cast: 'nguyenhue', expr: 'determined', pose: 'hips', name: 'NGUYỄN HUỆ', nameAt: 30, sub: 'TÊN TUỔI VANG KHẮP CẢ NƯỚC' }, { mood: 'plot' }),
  S(31, 31, 'events', { items: [{ at: 31, year: '1789', text: 'ĐỐNG ĐA · ĐẠI PHÁ QUÂN THANH', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 32, text: 'KHU DI TÍCH RẠCH GẦM', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'BÊN DÒNG SÔNG TIỀN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'endcard2', { l1: 'RẠCH GẦM 1785', l2: 'TRẬN MAI PHỤC TRÊN SÔNG TIỀN' }, { mood: 'lose', hosts: false }),
];
