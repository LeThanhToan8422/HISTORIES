// Scene plan ep20_hcm1975 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '20', epLabel: 'TRẬN 20 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1975', kicker: 'SÁNG 30 THÁNG 4', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'hcm_map', { ph: [{ at: 2, v: 2.5, to: 3.4 }], labels: [{ at: 2, text: 'CÁC CÁNH QUÂN TIẾN VÀO TRUNG TÂM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'HỒ CHÍ MINH', bigSize: 100, stakes: false, year: '1975', sub: 'PHẦN 3 · NGÀY 30 THÁNG 4', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'hcm_gate', { ph: [{ at: 4, v: 0, to: 2.2 }], labels: [{ at: 4, text: 'XE TĂNG VỀ PHÍA DINH ĐỘC LẬP', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(5, 5, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 5, text: 'PHẦN 3', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'PHẦN CUỐI CỦA CHIẾN DỊCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'SƠ TÁN CỦA MỸ', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'BẰNG TRỰC THĂNG VẪN TIẾP DIỄN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'RẠNG SÁNG 30/4', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'ĐẠI SỨ MỸ RỜI SÀI GÒN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'TỔNG THỐNG DƯƠNG VĂN MINH', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'NHẬM CHỨC MỚI HAI NGÀY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'hcm_map', { ph: [{ at: 9, v: 3, to: 3.6 }], labels: [{ at: 9, text: 'MỸ KẾT THÚC SƠ TÁN · SÁNG 30/4', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'hcm_map', { ph: [{ at: 10, v: 3, to: 3.6 }], labels: [{ at: 10, text: '30/4 · PHÁO BẮN TÂN SƠN NHẤT · BỘ TỔNG THAM MƯU', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(11, 11, 'events', { items: [{ at: 11, year: '~10H30', text: 'BIỆT KHU THỦ ĐÔ BỊ CHIẾM', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(12, 12, 'hcm_gate', { ph: [{ at: 12, v: 0, to: 2.2 }], labels: [{ at: 12, text: 'LỮ ĐOÀN 203 · TIẾN ĐẾN DINH ĐỘC LẬP', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'triple', { rows: [{ at: 13, a: { icon: 'target', text: 'XE TĂNG 843' }, b: { icon: 'target', text: 'XE TĂNG 390' } }] }, { mood: 'scheme' }),
  S(14, 14, 'hcm_gate', { ph: [{ at: 14, v: 1.4, to: 2.2 }], labels: [{ at: 14, text: 'XE 390 HÚC ĐỔ CỔNG CHÍNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(15, 15, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 15, text: 'GIỜ CHÍNH XÁC', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'GHI LẠI KHÁC NHAU TÙY TÀI LIỆU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'hcm_gate', { ph: [{ at: 16, v: 2.4, to: 4.2 }], labels: [{ at: 16, text: '~11H30 · CỜ LÊN NÓC DINH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 17, text: 'NGƯỜI CẮM CỜ', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'BÙI QUANG THẬN · KẾT LUẬN CHÍNH THỨC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'TỔNG THỐNG DƯƠNG VĂN MINH', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'CÙNG NỘI CÁC Ở TẦNG HAI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 19, text: 'PHẠM XUÂN THỆ', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'TRUNG ĐOÀN 66 · BẮT GIỮ NỘI CÁC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 20, text: 'BÙI VĂN TÙNG', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'SOẠN VÀ ĐỌC TUYÊN BỐ TIẾP NHẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'ÔNG MINH', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: '"CHỜ ĐỂ BÀN GIAO CHÍNH QUYỀN"', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 22, text: 'PHÍA TA ĐÁP', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'KHÔNG CÓ GÌ ĐỂ BÀN GIAO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'DƯƠNG VĂN MINH', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'TUYÊN BỐ ĐẦU HÀNG VÔ ĐIỀU KIỆN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 24, text: 'TUYÊN BỐ PHÁT TRÊN ĐÀI', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'PHÁT THANH SÀI GÒN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'hcm_map', { ph: [{ at: 25, v: 3.4, to: 4.2 }], labels: [{ at: 25, text: 'CHIẾN TRANH 20 NĂM KẾT THÚC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 26, text: 'CHIẾN DỊCH', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'KHÔNG DỪNG Ở SÀI GÒN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'events', { items: [{ at: 27, year: '1.5', text: 'THỊ XÃ CÀ MAU ĐƯỢC GIẢI PHÓNG', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(28, 28, 'hcm_map', { ph: [{ at: 28, v: 3.4, to: 4.2 }], labels: [{ at: 28, text: 'TOÀN BỘ ĐẤT LIỀN MIỀN NAM GIẢI PHÓNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 29, text: 'NĂM 1976', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'THỐNG NHẤT VỀ MẶT NHÀ NƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 30, text: 'KẾ HOẠCH 2 NĂM', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'CỦA BỘ CHÍNH TRỊ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 31, text: 'BUÔN MA THUỘT → SÀI GÒN', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'CHƯA ĐẦY 2 THÁNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'events', { items: [{ at: 32, year: '1.4', text: 'BẮT ĐẦU VÀ KẾT THÚC TRONG THÁNG 4', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(33, 33, 'events', { items: [{ at: 33, year: '26–30.4', text: 'CHIẾN DỊCH KÉO DÀI 5 NGÀY', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 34, text: 'XE TĂNG 843 · 390', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'ĐƯỢC CÔNG NHẬN BẢO VẬT QUỐC GIA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'endcard2', { l1: 'HỒ CHÍ MINH 1975', l2: 'PHẦN 3 · NGÀY 30 THÁNG 4' }, { mood: 'lose', hosts: false }),
];
