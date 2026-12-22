// Scene plan ep20_hcm1975 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '20', epLabel: 'TRẬN 20 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'xetangbd', label: 'BỘ ĐỘI XE TĂNG', col: '#f2c14e' }, R: { cast: 'quansaigon', label: 'QUÂN SÀI GÒN', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1975', kicker: '26–29 THÁNG 4', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'hcm_map', { ph: [{ at: 2, v: 0, to: 1 }], labels: [{ at: 2, text: 'SÀI GÒN · CÁC TUYẾN VÒNG NGOÀI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'HỒ CHÍ MINH', bigSize: 100, stakes: false, year: '1975', sub: 'PHẦN 2 · VÒNG VÂY SIẾT CHẶT', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'hcm_map', { ph: [{ at: 4, v: 1, to: 3.2 }], labels: [{ at: 4, text: '4 NGÀY · PHÁ TUYẾN VÒNG NGOÀI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 5, text: 'NĂM MỤC TIÊU THEN CHỐT', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'TRONG NỘI ĐÔ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'triple', { rows: [{ at: 6, a: { icon: 'flag', text: 'BỘ TỔNG THAM MƯU · DINH ĐỘC LẬP' }, b: { icon: 'flag', text: 'BIỆT KHU THỦ ĐÔ · TỔNG NHA CẢNH SÁT · TÂN SƠN NHẤT' } }] }, { mood: 'scheme' }),
  S(7, 7, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 7, text: 'TRƯỚC HẾT', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'PHÁ CÁC TUYẾN BẢO VỆ PHÍA NGOÀI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '17H · 26.4', text: 'PHÁO BINH BẮN CẤP TẬP PHÍA ĐÔNG', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(9, 9, 'hcm_map', { ph: [{ at: 9, v: 2, to: 3 }], labels: [{ at: 9, text: 'TRẢNG BOM · LONG THÀNH · BIÊN HÒA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(10, 10, 'triple', { rows: [{ at: 10, a: { icon: 'flag', text: 'QUÂN ĐOÀN 2' }, b: { icon: 'flag', text: 'QUÂN ĐOÀN 4' } }] }, { mood: 'scheme' }),
  S(11, 11, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'QUÂN ĐOÀN 1 · PHÍA BẮC', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'ĐẾN CHẬM MỘT NGÀY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'events', { items: [{ at: 12, year: '27.4', text: 'QUÂN ĐOÀN 4 CHIẾM CHI KHU TRẢNG BOM', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(13, 13, 'events', { items: [{ at: 13, year: '28.4', text: 'LONG THÀNH · NHƠN TRẠCH TRONG TAY TA', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(14, 14, 'hcm_map', { ph: [{ at: 14, v: 2.5, to: 3.2 }], labels: [{ at: 14, text: 'TUYẾN ĐÔNG NAM BỊ PHÁ VỠ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'hcm_map', { ph: [{ at: 15, v: 2.5, to: 3.2 }], labels: [{ at: 15, text: 'CẮT ĐƯỜNG SỐ 4 · NỐI SÀI GÒN VỚI MIỀN TÂY', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 16, text: 'SÂN BAY BIÊN HÒA', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'BỊ PHÁO BINH LÀM TÊ LIỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'BỘ TƯ LỆNH QUÂN ĐOÀN 3', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'RÚT VỀ GÒ VẤP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'hcm_map', { ph: [{ at: 18, v: 3, to: 3.6 }], labels: [{ at: 18, text: 'SÀI GÒN BỊ BAO VÂY TỪ NHIỀU PHÍA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '28.4', text: 'CHIẾN DỊCH BƯỚC SANG ĐỢT TỔNG CÔNG KÍCH THỨ HAI', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(20, 20, 'events', { items: [{ at: 20, year: '28.4', text: 'DƯƠNG VĂN MINH NHẬN CHỨC TỔNG THỐNG', icon: 'crown', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'drum', glow: H.red, edge: H.red, lines: [{ at: 21, text: '28/4', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'ÔNG MINH SẴN SÀNG THƯƠNG LƯỢNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 22, text: 'PHÍA TA', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'KHÔNG ĐÁP ỨNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'events', { items: [{ at: 23, year: 'SÁNG 29.4', text: 'BỘ CHÍNH TRỊ: TIẾP TỤC TIẾN CÔNG THEO KẾ HOẠCH', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '5H30 · 29.4', text: 'SƯ ĐOÀN 320 ĐÁNH ĐỒNG DÙ · CỦ CHI', icon: 'target', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 25, text: 'ĐẾN 11 GIỜ', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'CĂN CỨ BỊ CHIẾM HOÀN TOÀN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'hcm_map', { ph: [{ at: 26, v: 3, to: 3.6 }], labels: [{ at: 26, text: 'CỬA TÂY BẮC SÀI GÒN ĐÃ MỞ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(27, 27, 'events', { items: [{ at: 27, year: '17H · 29.4', text: 'TRẢNG BÀNG VỀ TAY TA', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(28, 28, 'events', { items: [{ at: 28, year: '29.4', text: 'MỸ BẮT ĐẦU SƠ TÁN BẰNG TRỰC THĂNG', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'TRỰC THĂNG CHỞ NGƯỜI', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'RỜI SÀI GÒN ĐẾN RẠNG SÁNG 30/4', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'KHÔNG HƯỚNG NÀO', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'CŨNG THUẬN LỢI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'events', { items: [{ at: 31, year: 'HỐ NAI', text: 'QUÂN ĐOÀN 4 GẶP SỨC KHÁNG CỰ MẠNH', icon: 'drum', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(32, 32, 'triple', { rows: [{ at: 32, a: { icon: 'target', text: 'SƯ ĐOÀN 341 · NGÃ BA HỐ NAI' }, b: { icon: 'cross', text: 'HÀO SÂU · XE TĂNG ĐI VÒNG' } }] }, { mood: 'scheme' }),
  S(33, 33, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'TỐI 29 THÁNG 4', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'CHƯA VƯỢT QUA BIÊN HÒA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'hcm_map', { ph: [{ at: 34, v: 3.4, to: 4 }], labels: [{ at: 34, text: 'CUỐI 29/4 · VÒNG VÂY ĐÃ KHÉP LẠI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'hcm_gate', { ph: [{ at: 35, v: 0, to: 2 }], labels: [{ at: 35, text: 'QUÂN ĐOÀN 2 NHẮM VÀO DINH ĐỘC LẬP', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'endcard2', { l1: 'HỒ CHÍ MINH 1975', l2: 'PHẦN 2 · VÒNG VÂY 26–29 THÁNG 4' }, { mood: 'lose', hosts: false }),
];
