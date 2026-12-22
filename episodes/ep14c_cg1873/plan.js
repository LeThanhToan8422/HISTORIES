// Scene plan ep14_cg1873 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '14', epLabel: 'TRẬN 14 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'hoangtavien', label: 'HOÀNG TÁ VIÊM', col: '#f2c14e' }, R: { cast: 'garnier', label: 'FRANCIS GARNIER · PHÁP', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1873', kicker: 'PHẦN TRƯỚC · HƯU CHIẾN', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'events', { items: [{ at: 2, year: '21.12.1873', text: 'GIAO TRANH NỔ RA', icon: 'drum', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'CẦU GIẤY', bigSize: 116, stakes: false, year: '1873', sub: 'PHẦN 3 · Ổ PHỤC KÍCH', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'cg_wall', { ph: [{ at: 4, v: 1.7, to: 3.0 }], labels: [{ at: 4, text: 'QUÂN CỜ ĐEN ÁP SÁT TỪ PHÍA TÂY NAM', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'cg_wall', { ph: [{ at: 5, v: 3.0, to: 4.3 }], labels: [{ at: 5, text: 'PHÁO PHÁP BẮN · CỜ ĐEN LÙI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(6, 6, 'cg_wall', { ph: [{ at: 6, v: 3.6, to: 4.3 }], labels: [{ at: 6, text: 'QUÂN CỜ ĐEN CHẬM RÃI RÚT LUI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'hero', { cast: 'garnier', expr: 'determined', pose: 'hips', name: 'FRANCIS GARNIER', nameAt: 7, sub: 'CHO RẰNG THỜI CƠ ĐÃ ĐẾN' }, { mood: 'plot' }),
  S(8, 8, 'cg_field', { ph: [{ at: 8, v: 0, to: 1.1 }], labels: [{ at: 8, text: 'GARNIER ĐUỔI THEO · LÀNG THỦ LỆ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'PHÁO LÚN XUỐNG', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'RUỘNG LÚA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'cg_field', { ph: [{ at: 10, v: 0.6, to: 1.1 }], labels: [{ at: 10, text: 'BỎ PHÁO LẠI · TIẾN BẰNG CHÂN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'XUNG PHONG', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'LÊN GÒ ĐẤT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'cg_field', { ph: [{ at: 12, v: 1.2, to: 2.0 }], labels: [{ at: 12, text: 'Ổ PHỤC KÍCH · LOẠT ĐẠN SAU GÒ ĐẤT', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'cg_field', { ph: [{ at: 13, v: 2.2, to: 3.2 }], labels: [{ at: 13, text: 'GARNIER NGÃ XUỐNG · BỊ GIẾT', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(14, 14, 'cg_field', { ph: [{ at: 14, v: 3.2, to: 4.1 }], labels: [{ at: 14, text: 'BALNY D\'AVRICOURT ĐI VÒNG SANG TÂY', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'cg_field', { ph: [{ at: 15, v: 4.1, to: 4.7 }], labels: [{ at: 15, text: 'ĐÊ GẦN ĐỀN VOI PHỤC · BALNY TỬ TRẬN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(16, 16, 'triple', { rows: [{ at: 16, a: { icon: 'crown', text: 'HOÀNG TÁ VIÊM' }, b: { icon: 'flag', text: 'LƯU VĨNH PHÚC' } }] }, { mood: 'scheme' }),
  S(17, 17, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'TIN GARNIER CHẾT', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'CHẤN ĐỘNG NƯỚC PHÁP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'QUÂN PHÁP Ở HÀ NỘI', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'MẤT NGƯỜI CHỈ HUY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'QUÂN PHÁP', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'KHÔNG TIẾN CÔNG NỮA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 20, text: 'ĐÔ ĐỐC DUPRÉ', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'CỬ PHILASTRE RA BẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'events', { items: [{ at: 21, year: '24.12', text: 'PHILASTRE ĐẾN HẢI PHÒNG', icon: 'ship', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 22, text: 'PHILASTRE', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'CHỦ TRƯƠNG RÚT QUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 23, text: 'CUỐI THÁNG 12', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'LỆNH TRAO TRẢ CÁC THÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '5.1.1874', text: 'THỎA THUẬN SƠ BỘ', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(25, 25, 'events', { items: [{ at: 25, year: '6.2.1874', text: 'THỎA HIỆP TRẢ THÀNH HÀ NỘI', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(26, 26, 'events', { items: [{ at: 26, year: '15.3.1874', text: 'HÒA ƯỚC GIÁP TUẤT · 22 ĐIỀU', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 27, text: 'PHÍA VIỆT NAM', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'LÊ TUẤN · NGUYỄN VĂN TƯỜNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'PHÍA PHÁP', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'PHILASTRE ĐÀM PHÁN · DUPRÉ KÝ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 29, text: 'PHÁP TRẢ LẠI', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'HÀ NỘI VÀ CÁC TỈNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'NAM KỲ THUỘC PHÁP', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'MỞ SÔNG HỒNG BUÔN BÁN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'CẢNG MỞ BUÔN BÁN', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'HÀ NỘI · HẢI PHÒNG · QUY NHƠN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 32, text: 'ĐIỀU 2', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'VIỆT NAM ĐỘC LẬP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'ĐIỀU 3', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'NGOẠI GIAO THEO PHÁP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'PHÁP GIỮ LẠI', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'CỚ CAN THIỆP VỀ SAU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 35, text: 'THẾ CỜ LÂU DÀI', size: 48, max: 20, fill: R_ }, { at: 35, dl: 1.8, text: 'CHƯA ĐỔI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(36, 36, 'events', { items: [{ at: 36, year: '1882', text: 'PHÁP LẠI ĐƯA QUÂN RA BẮC KỲ', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(37, 37, 'events', { items: [{ at: 37, year: '19.5.1883', text: 'RIVIÈRE TỬ TRẬN · CẦU GIẤY', icon: 'cross', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(38, 38, 'endcard2', { l1: 'CẦU GIẤY 1873', l2: 'PHẦN 3 · BUỘC PHÁP RỜI HÀ NỘI' }, { mood: 'lose', hosts: false }),
];
