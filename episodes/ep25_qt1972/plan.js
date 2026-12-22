// Scene plan ep25_qt1972 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '25', epLabel: 'TRẬN 25 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'bodoiqt', label: 'BỘ ĐỘI THÀNH CỔ', col: '#f2c14e' }, R: { cast: 'tqlcsg', label: 'THỦY QUÂN LỤC CHIẾN', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1972', kicker: '28 THÁNG 6 – 16 THÁNG 9', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'Ở PHẦN TRƯỚC', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'TQLC ĐÃ TỚI CHÂN THÀNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 3, text: 'PHẦN NÀY', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'NHÌN TỪ BÊN TRONG THÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'THÀNH CỔ', bigSize: 104, stakes: false, year: '1972', sub: 'PHẦN 3 · 81 NGÀY ĐÊM', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 5, text: 'PHÍA TA', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'NHIỀU ĐƠN VỊ CHỦ LỰC GIỮ THÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 6, text: 'TRUNG ĐOÀN 48', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'SƯ ĐOÀN 320B', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'qt_citadel', { ph: [{ at: 7, v: 1, to: 2.4 }], labels: [{ at: 7, text: 'BOM VÀ PHÁO DỘI NGÀY ĐÊM', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(8, 8, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'THEO SỐ LIỆU VIỆT NAM', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'HƠN 300 NGHÌN TẤN BOM ĐẠN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'SỨC CÔNG PHÁ', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'TƯƠNG ĐƯƠNG 7 BOM NGUYÊN TỬ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'qt_citadel', { ph: [{ at: 10, v: 2.4, to: 3.4 }], labels: [{ at: 10, text: 'THÀNH CỔ BỊ SAN PHẲNG · BỘ ĐỘI BÁM TRỤ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(11, 11, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 11, text: 'CÁC CHỐT GIỮ THÀNH', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'LONG QUANG · TRÍ BƯU · CẦU GA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'CÓ NGÀY ĐÁNH LUI', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'TỚI 5 ĐỢT TIẾN CÔNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 13, text: 'MUỐN GIỮ THÀNH', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'PHẢI CÓ NGƯỜI THAY LIÊN TỤC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 14, text: 'MỖI NGÀY', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'MỘT ĐẠI ĐỘI VƯỢT THẠCH HÃN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'ĐẠI ĐỘI VÀO THÀNH', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'HÔM SAU CHỈ CÒN VÀI NGƯỜI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'CUỐI THÁNG 7 · BÃO LŨ', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'LÀM NGẬP · SẬP NHIỀU HẦM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'qt_citadel', { ph: [{ at: 17, v: 2.4, to: 3.4 }], labels: [{ at: 17, text: 'SÔNG THẠCH HÃN · TUYẾN LỬA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(18, 18, 'events', { items: [{ at: 18, year: 'ĐẦU THÁNG 9', text: 'TQLC TIẾN VÀO THÀNH CỔ', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '10 RẠNG 11.9', text: 'TQLC CHIẾM CHÂN TƯỜNG THÀNH', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(20, 20, 'events', { items: [{ at: 20, year: '15.9.1972', text: 'LỮ ĐOÀN 258 · 147 TỔNG CÔNG KÍCH', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(21, 21, 'events', { items: [{ at: 21, year: 'TỐI 15.9', text: 'QUYẾT ĐỊNH RÚT SANG BỜ BẮC', icon: 'hourglass', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 22, text: 'QUÂN SỐ CÒN RẤT ÍT', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'BỔ SUNG CHƯA THỂ SANG SÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'qt_citadel', { ph: [{ at: 23, v: 4, to: 5 }], labels: [{ at: 23, text: '16/9 · CỜ SÀI GÒN LÊN CỔNG TÂY', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'PHÍA TA', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'KHÔNG GIỮ ĐƯỢC THÀNH CỔ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'events', { items: [{ at: 25, year: '20.9.1972', text: 'THIỆU THĂM SƯ ĐOÀN TQLC', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 26, text: 'MỘT SỐ BÁO MỸ', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'CHIẾN THẮNG TRẢ GIÁ ĐẮT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 27, text: 'NHÌN TỪ VIỆT NAM', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'GÓP PHẦN CHO ĐÀM PHÁN PARIS', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'events', { items: [{ at: 28, year: '27.1.1973', text: 'HIỆP ĐỊNH PARIS ĐƯỢC KÝ', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 29, text: 'SÔNG THẠCH HÃN', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'RANH GIỚI THỰC TẾ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'qt_citadel', { ph: [{ at: 30, v: 4, to: 5 }], labels: [{ at: 30, text: 'SAU CHIẾN TRANH · CÒN TƯỜNG VÀ CỔNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 31, text: 'NGHĨA TRANG', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'KHÔNG NẤM MỘ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 32, text: 'TỪ NĂM 1976', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'LÊ BÁ DƯƠNG THẢ HOA TRÊN SÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'events', { items: [{ at: 33, year: '19.3.1975', text: 'QUẢNG TRỊ GIẢI PHÓNG HOÀN TOÀN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 34, text: 'HẢI LĂNG', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'HUYỆN CUỐI CÙNG GIẢI PHÓNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'events', { items: [{ at: 35, year: 'TỪ THẬP NIÊN 1990', text: 'TRÙNG TU THÀNH CỔ TỪNG BƯỚC', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(36, 36, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 36, text: 'TỪ NĂM 2013', size: 48, max: 20 }, { at: 36, dl: 1.8, text: 'DI TÍCH QUỐC GIA ĐẶC BIỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'endcard2', { l1: 'THÀNH CỔ QUẢNG TRỊ', l2: '81 NGÀY ĐÊM NĂM 1972' }, { mood: 'lose', hosts: false }),
];
