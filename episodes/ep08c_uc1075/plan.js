// Scene plan ep08_uc1075 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '08', epLabel: 'TRẬN 08 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'lythuongkiet', label: 'LÝ THƯỜNG KIỆT', col: '#f2c14e' }, R: { cast: 'togiam', label: 'TÔ GIÁM · NHÀ TỐNG', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1076', kicker: 'PHẦN TRƯỚC · CÔN LÔN', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'CHỈ CÒN TÒA THÀNH', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'VÀ NGƯỜI GIỮ NÓ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'UNG CHÂU', bigSize: 112, stakes: false, year: '1076', sub: 'PHẦN 3 · THÀNH VỠ', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'hero', { cast: 'togiam', expr: 'determined', pose: 'hips', name: 'TÔ GIÁM', nameAt: 4, sub: 'HẾT ĐƯỜNG CHỜ CỨU' }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'KHÔNG CÒN VIỆN BINH', size: 48, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'VẪN QUYẾT GIỮ THÀNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'uc_siege', { ph: [{ at: 6, v: 1.2, to: 2.0 }], labels: [{ at: 6, text: 'QUÂN TỐNG DÙNG LỬA CHẶN LEO THÀNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(7, 7, 'uc_siege', { ph: [{ at: 7, v: 0.9, to: 1.4 }], labels: [{ at: 7, text: 'NGÀY QUA NGÀY · THÀNH VẪN ĐỨNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 8, text: 'CƯƠNG MỤC', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'TÔNG ĐẢN VÂY HƠN 40 NGÀY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '42 NGÀY', text: 'VÂY HÃM UNG CHÂU', icon: 'hourglass', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'QUÂN XA NHÀ', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'CÀNG LÂU CÀNG BẤT LỢI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 11, text: 'CẦN CÁCH KHÁC', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'LÊN MẶT THÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 12, text: 'KẾ THỔ CÔNG', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(13, 13, 'uc_siege', { ph: [{ at: 13, v: 2.0, to: 3.1 }], labels: [{ at: 13, text: 'XÚC ĐẤT ĐỔ VÀO HÀNG LOẠT BAO', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'uc_siege', { ph: [{ at: 14, v: 2.5, to: 3.1 }], labels: [{ at: 14, text: 'CHỒNG THÀNH DỐC SÁT CHÂN TƯỜNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 15, text: 'AI NGHĨ RA KẾ NÀY?', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'CÁC TÀI LIỆU GHI KHÁC NHAU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'uc_siege', { ph: [{ at: 16, v: 3.1, to: 4.0 }], labels: [{ at: 16, text: 'DỐC ĐẤT CHẠM ĐẦU TƯỜNG · TRÀN LÊN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(17, 17, 'events', { items: [{ at: 17, year: '1.3.1076', text: 'UNG CHÂU THẤT THỦ SAU 42 NGÀY', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'TÔ GIÁM TỰ THIÊU', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'THEO CƯƠNG MỤC · 36 NGƯỜI NHÀ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'KHÔNG CHỊU HÀNG', size: 48, max: 20, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'SỐ NGƯỜI CHẾT', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'CÁC NGUỒN GHI KHÁC NHAU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'triple', { rows: [{ at: 21, a: { icon: 'cross', text: 'HƠN 50.000' }, b: { icon: 'cross', text: 'HƠN 100.000' } }] }, { mood: 'scheme' }),
  S(22, 22, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'CHỈ NÓI CHUNG', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'MẤT MÁT RẤT NẶNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 23, text: 'PHÁ THÀNH LŨY', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'KHO TÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 24, text: 'LẤP SÔNG BẰNG ĐÁ', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'CHẶN ĐƯỜNG VIỆN BINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 25, text: 'QUYẾT ĐỊNH', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'RÚT VỀ NƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 26, text: 'QUÂN ĐÃ MỆT', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'QUÂN TỐNG TỪ BẮC XUỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 27, text: 'PHÁ CĂN CỨ', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'KHÔNG CHIẾM ĐẤT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'uc_coast', { ph: [{ at: 28, v: 2.2, to: 2.9 }], labels: [{ at: 28, text: 'KHÂM · LIÊM · UNG · CĂN CỨ BỊ PHÁ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 29, text: 'ĐÁNH ĐÚNG LÚC', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'TỐNG CHƯA CHUẨN BỊ XONG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 30, text: 'LÒNG DÂN · LINH HOẠT', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'NHỬ Ở BIÊN · ĐÁNH Ở BIỂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 31, text: 'HOÀNG XUÂN HÃN', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'TRÁNH THẤT BẠI LỚN HƠN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 32, text: 'VẪN CÒN TRANH LUẬN', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'PHÒNG THỦ HAY TIẾN CÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'TỐNG CHƯA BỎ', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'Ý ĐỊNH BÁO THÙ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'events', { items: [{ at: 34, year: '1077', text: 'QUÁCH QUỲ BỊ CHẶN Ở NHƯ NGUYỆT', icon: 'sword', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(35, 35, 'events', { items: [{ at: 35, year: '1084', text: 'LÊ VĂN THỊNH · PHÂN ĐỊNH BIÊN GIỚI', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(36, 36, 'endcard2', { l1: 'UNG CHÂU 1075', l2: 'ĐÁNH TRƯỚC ĐỂ CHẶN GIẶC' }, { mood: 'lose', hosts: false }),
];
