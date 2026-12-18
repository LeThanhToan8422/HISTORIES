// Scene plan ep15_dbp1954 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '15', epLabel: 'TRẬN 15 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'vonguyengiap', label: 'VÕ NGUYÊN GIÁP · VIỆT NAM', col: '#f2c14e' }, R: { cast: 'decastries', label: 'DE CASTRIES · PHÁP', col: '#9fb6e0' } },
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
  S(1, 1, 'date', { date: '1954', kicker: 'PHẦN TRƯỚC · 26 THÁNG 1', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 2, text: 'CHIỀU 26/1', size: 48, max: 20 }, { at: 2, dl: 1.8, text: 'LỆNH XUỐNG TRẬN ĐỊA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH', big: 'ĐIỆN BIÊN PHỦ', bigSize: 96, stakes: false, year: '1954', sub: 'PHẦN 2 · KÉO PHÁO', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 4, text: '17 GIỜ CHIỀU NAY', size: 48, max: 20 }, { at: 4, dl: 1.8, text: 'KÉO PHÁO RA KHU TẬP KẾT CŨ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'dbp_guns', { ph: [{ at: 5, v: 0, to: 1.2 }], labels: [{ at: 5, text: 'HÀNG CHỤC KHẨU PHÁO RÚT KHỎI TRẬN ĐỊA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'dbp_valley', { ph: [{ at: 6, v: 0.5, to: 1.6 }], labels: [{ at: 6, text: 'TRẬN ĐỊA CŨ · TRỐNG TRẢI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'dbp_guns', { ph: [{ at: 7, v: 3, to: 3.8 }], labels: [{ at: 7, text: 'ĐẶT LẠI TRÊN SƯỜN NÚI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 8, text: 'CÔNG SỰ LÒNG NÚI', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'CHỊU PHÁO 105 · 155 LY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'dbp_guns', { ph: [{ at: 9, v: 0, to: 2.6 }], labels: [{ at: 9, text: 'KÉO PHÁO BẰNG SỨC NGƯỜI VƯỢT NÚI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'dbp_guns', { ph: [{ at: 10, v: 1.2, to: 2.6 }], labels: [{ at: 10, text: 'NHIỀU NGÀY ĐÊM LIỀN · THEO HỒI KÝ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'events', { items: [{ at: 11, year: '7.2', text: 'HỘI NGHỊ CÁN BỘ · PHƯƠNG CHÂM MỚI', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(12, 12, 'events', { items: [{ at: 12, year: '20–22.2', text: 'HỌP 3 NGÀY GIẢI TỎA BĂN KHOĂN', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(13, 13, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 13, text: 'GẦN 50 NGÀY', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'CHUẨN BỊ THÊM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'events', { items: [{ at: 14, year: 'GIỮA THÁNG 3', text: 'CHUẨN BỊ HOÀN TẤT · KIỂM TRA KỸ', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(15, 15, 'date', { date: '1954', kicker: '13 THÁNG 3', fleet: 'none' }, { mood: 'plot' }),
  S(16, 16, 'dbp_valley', { ph: [{ at: 16, v: 2.5, to: 3.5 }], labels: [{ at: 16, text: '17H05 · PHÁO NỔ SÚNG · HIM LAM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(17, 17, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 17, text: 'SAU LOẠT PHÁO', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'BỘ BINH XUNG PHONG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'dbp_valley', { ph: [{ at: 18, v: 3.0, to: 3.6 }], labels: [{ at: 18, text: 'RẠNG SÁNG 14/3 · HIM LAM BỊ CHIẾM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(19, 19, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 19, text: 'PHÁO TA BẮN', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'VÀO SÂN BAY MƯỜNG THANH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'dbp_valley', { ph: [{ at: 20, v: 0.5, to: 1.6 }], labels: [{ at: 20, text: 'SÂN BAY KHÓ HẠ CÁNH · TIẾP TẾ BẰNG DÙ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'dbp_valley', { ph: [{ at: 21, v: 3.5, to: 4.1 }], labels: [{ at: 21, text: 'ĐÊM 14/3 · CỤM CỨ ĐIỂM ĐỘC LẬP', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(22, 22, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 22, text: 'SÁNG 15/3', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'ĐỘC LẬP KHÔNG GIỮ ĐƯỢC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'CHỈ HUY PHÁO BINH PHÁP', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'CHARLES PIROTH TỰ SÁT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '17.3', text: 'CỤM BẢN KÉO BỊ BỨC HÀNG', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 25, text: 'CỬA NGÕ PHÍA BẮC', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'BỊ PHÁ VỠ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 26, text: 'ĐỢT MỘT', size: 48, max: 20 }, { at: 26, dl: 1.8, text: '13/3 – 17/3', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'events', { items: [{ at: 27, year: '18.3', text: 'XÂY TRẬN ĐỊA · ĐÀO CHIẾN HÀO CHO ĐỢT HAI', icon: 'stake', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(28, 28, 'dbp_valley', { ph: [{ at: 28, v: 4.8, to: 5.9 }], labels: [{ at: 28, text: 'VÒNG VÂY SIẾT DẦN · HỒNG CÚM BỊ CÔ LẬP', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'events', { items: [{ at: 29, year: '30.3', text: 'ĐỢT TIẾN CÔNG THỨ HAI BẮT ĐẦU', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(30, 30, 'dbp_valley', { ph: [{ at: 30, v: 4.2, to: 4.8 }], labels: [{ at: 30, text: 'ĐÊM 30/3 · CÁC CỨ ĐIỂM PHÍA ĐÔNG · C1 · A1', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(31, 31, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'SÁNG 1/4', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'PHÁP PHẢN KÍCH A1 BẰNG TĂNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 32, text: 'BA ĐỢT XUNG PHONG', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'TRUNG ĐOÀN 102 ĐẨY LÙI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'ĐÊM 1/4', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'KHÔNG TÌM THẤY CỬA HẦM NGẦM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'endcard2', { l1: 'ĐIỆN BIÊN PHỦ 1954', l2: 'PHẦN 2 · KÉO PHÁO RA VÀO' }, { mood: 'lose', hosts: false }),
];
