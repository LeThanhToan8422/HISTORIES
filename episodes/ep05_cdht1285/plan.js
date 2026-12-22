// Scene plan ep05_cdht1285 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '05', epLabel: 'TRẬN 05 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'quangkhai', label: 'TRẦN QUANG KHẢI · NHÀ TRẦN', col: '#f2c14e' }, R: { cast: 'toado', label: 'TOA ĐÔ · QUÂN NGUYÊN', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1285', kicker: 'THÁNG 2', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'riverbattle', { ph: [{ at: 2, v: 0, to: 0.8 }], labels: [{ at: 2, text: 'THĂNG LONG · KINH THÀNH BỎ TRỐNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 3, text: 'ĐỐI THỦ', size: 48, max: 20, fill: R_ }, { at: 3, dl: 1.8, text: 'CHƯA BỊ BẮT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'CHƯƠNG DƯƠNG', bigSize: 104, stakes: false, year: '1285', sub: 'PHẦN 1 · THĂNG LONG BỎ NGỎ', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 5, text: 'VUA TÔI NHÀ TRẦN', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'ĐI ĐÂU?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'MỘT YÊU SÁCH', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'TƯỞNG NHƯ RẤT NHỎ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'events', { items: [{ at: 7, year: 'THẬP NIÊN 1280', text: 'NHÀ NGUYÊN MUỐN ĐÁNH CHIÊM THÀNH', icon: 'map', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '1282', text: 'CHIÊM THÀNH GIỮ SỨ GIẢ NGUYÊN', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'ĐÒI MƯỢN ĐƯỜNG', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'VÀ CẤP LƯƠNG THỰC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 10, text: 'NHÀ TRẦN', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'TỪ CHỐI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'MƯỢN ĐƯỜNG', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'CHỈ LÀ CÁI CỚ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'events', { items: [{ at: 12, year: '1284', text: 'TRẦN NHÂN TÔNG RA LỆNH KHÁNG CHIẾN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(13, 13, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'THOÁT HOAN', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'TRẤN NAM VƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'A LÝ HẢI NHA', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'LÀM PHÓ TƯỚNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'hero', { cast: 'toado', expr: 'determined', pose: 'hips', name: 'TOA ĐÔ', nameAt: 15, sub: 'ĐÁNH VÒNG TỪ CHIÊM THÀNH · QUÂN NGUYÊN' }, { mood: 'plot' }),
  S(16, 16, 'events', { items: [{ at: 16, year: 'NĂM GIÁP THÂN', text: 'THƯỢNG HOÀNG MỜI BÔ LÃO VỀ ĐIỆN DIÊN HỒNG', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 17, text: 'CÁC BÔ LÃO', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'ĐỀU ĐÁP: ĐÁNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'hero', { cast: 'hungdao', expr: 'determined', pose: 'hips', name: 'HƯNG ĐẠO VƯƠNG', nameAt: 18, sub: 'TRẦN QUỐC TUẤN · QUỐC CÔNG TIẾT CHẾ' }, { mood: 'plot' }),
  S(19, 19, 'hero', { cast: 'quangkhai', expr: 'determined', pose: 'hips', name: 'TRẦN QUANG KHẢI', nameAt: 19, sub: 'THƯỢNG TƯỚNG THÁI SƯ' }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 20, text: 'SÁT THÁT', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'GIẾT GIẶC THÁT ĐÁT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'events', { items: [{ at: 21, year: 'CUỐI 1.1285', text: 'THOÁT HOAN VƯỢT BIÊN GIỚI · LẠNG SƠN', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'QUÂN NGUYÊN', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'CHIA NHIỀU ĐẠO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'triple', { rows: [{ at: 23, a: { icon: 'sword', text: 'SÁU MŨI TẤN CÔNG' }, b: { icon: 'target', text: 'NỘI BÀNG' } }] }, { mood: 'scheme' }),
  S(24, 24, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'ĐẠO VÂN NAM', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'THEO SÔNG CHẢY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'events', { items: [{ at: 25, year: 'ĐẦU THÁNG 2', text: 'QUÂN TRẦN THẤT BẠI · KHẢ LY · NỘI BÀNG', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 26, text: 'TRẦN QUỐC TUẤN', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'RÚT VỀ VẠN KIẾP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'riverbattle', { ph: [{ at: 27, v: 0, to: 0.8 }], labels: [{ at: 27, text: 'Ô MÃ NHI ĐÁNH VÀO VẠN KIẾP', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(28, 28, 'riverbattle', { ph: [{ at: 28, v: 2.2, to: 3 }], labels: [{ at: 28, text: 'THỦY CHIẾN LỚN TRÊN SÔNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(29, 29, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'QUÂN TRẦN LUI', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'VỀ SÔNG HỒNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'QUÂN NGUYÊN QUA ĐUỐNG', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'TIẾN SÁT KINH THÀNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'SỨ GIẢ XIN HÒA', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: 'BỊ BÁC BỎ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 32, text: 'QUÂN TRẦN RÚT', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'XUÔI THEO DÒNG SÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'riverbattle', { ph: [{ at: 33, v: 0.2, to: 0.9 }], labels: [{ at: 33, text: 'THĂNG LONG BỎ TRỐNG · GIẶC VÀO THÀNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'CHIẾM ĐƯỢC KINH ĐÔ', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'CHƯA BẮT ĐƯỢC TRIỀU ĐÌNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'endcard2', { l1: 'CHƯƠNG DƯƠNG 1285', l2: 'PHẦN 1 · THĂNG LONG BỎ NGỎ' }, { mood: 'lose', hosts: false }),
];
