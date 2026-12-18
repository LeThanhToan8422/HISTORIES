// Scene plan ep10_bc1408 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '10', epLabel: 'TRẬN 10 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'giandinh', label: 'GIẢN ĐỊNH ĐẾ · HẬU TRẦN', col: '#f2c14e' }, R: { cast: 'mocthanh', label: 'MỘC THẠNH · QUÂN MINH', col: '#9fd4b8' } },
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
  S(1, 1, 'date', { date: '1407', kicker: 'CUỐI NĂM · QUÂN MINH CHIẾM ĐẤT', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'NHÀ HỒ SỤP ĐỔ', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'MINH CHIẾM KHẮP NƯỚC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'hero', { cast: 'giandinh', expr: 'determined', pose: 'hips', name: 'GIẢN ĐỊNH ĐẾ', nameAt: 3, sub: 'TRẦN NGỖI · VUA HẬU TRẦN' }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 4, text: 'NGỌN CỜ DỰNG LÊN', size: 48, max: 20 }, { at: 4, dl: 1.8, text: 'Ở NINH BÌNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 5, text: 'VÌ SAO NGỌN CỜ', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'VẪN CHÁY TIẾP?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'BÔ CÔ', bigSize: 130, stakes: false, year: '1408', sub: 'PHẦN 1 · NGỌN CỜ HẬU TRẦN', subAt: 6, ships: false }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: '1406', text: 'NHÀ MINH SANG ĐÁNH ĐẠI NGU', icon: 'sword', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'TRƯƠNG PHỤ', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'MỘC THẠNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '1407', text: 'CUỘC CHIẾN NGÃ NGŨ', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'HỒ QUÝ LY · HỒ HÁN THƯƠNG', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'BỊ BẮT Ở HÀ TĨNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'HAI CHA CON', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'BỊ GIẢI SANG TRUNG QUỐC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'NHÀ MINH', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'KHÔNG DỪNG LẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'events', { items: [{ at: 13, year: '1407', text: 'ĐẶT GIAO CHỈ · ĐỔI THĂNG LONG THÀNH ĐÔNG QUAN', icon: 'map', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'LỮ NGHỊ · HOÀNG PHÚC', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'CAI QUẢN VÙNG ĐẤT MỚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'LÙNG BẮT', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'CON CHÁU HỌ TRẦN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'MỘC THẠNH', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'PHONG KIỀM QUỐC CÔNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'bc_river', { ph: [{ at: 17, v: 0, to: 0.5 }], labels: [{ at: 17, text: 'MÔ ĐỘ · TRƯỜNG YÊN · NINH BÌNH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'hero', { cast: 'giandinh', expr: 'determined', pose: 'hips', name: 'TRẦN NGỖI', nameAt: 18, sub: 'CON VUA TRẦN NGHỆ TÔNG' }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 19, text: 'TRẦN TRIỆU CƠ', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'GOM QUÂN CHỐNG MINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'events', { items: [{ at: 20, year: 'MỒNG 2 THÁNG 10 ÂM', text: '1407 · TRẦN NGỖI LÊN NGÔI · GIẢN ĐỊNH ĐẾ', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 21, text: 'NIÊN HIỆU HƯNG KHÁNH', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'NHÀ HẬU TRẦN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'TRƯƠNG PHỤ ĐÁNH TỚI', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'QUÂN HẬU TRẦN TAN VỠ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'GIẢN ĐỊNH ĐẾ', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'RÚT VÀO NGHỆ AN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 24, text: 'NGƯỜI SẴN SÀNG', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'GIƯƠNG CỜ LẦN NỮA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 25, text: 'ĐẶNG TẤT', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'NGƯỜI XỨ NGHỆ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 26, text: 'THÁI HỌC SINH THỜI TRẦN', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'QUAN Ở HÓA CHÂU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 27, text: 'ĐẠI TRI CHÂU', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'HÓA CHÂU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 28, text: 'GIẾT QUAN MINH', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'ĐEM QUÂN RA THEO VUA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 29, text: 'ĐẶNG TẤT', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'PHONG QUỐC CÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 30, text: 'NGUYỄN CẢNH CHÂN', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'THÁI HỌC SINH 1384 · MƯU LƯỢC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 31, text: 'ĐỒNG TRI', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'KHU MẬT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 32, text: 'MỖI NGƯỜI', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'MỘT VIỆC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 33, text: 'ĐẶNG TẤT', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'CẦM QUÂN NƠI TRẬN MẠC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 34, text: 'NGUYỄN CẢNH CHÂN', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'BÀY MƯU TÍNH KẾ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 35, text: 'HAI TƯỚNG GIỎI', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'QUÂN HẬU TRẦN MẠNH DẦN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'events', { items: [{ at: 36, year: 'GIỮA 1408', text: 'LÀM CHỦ NGHỆ AN · THUẬN HÓA', icon: 'map', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(37, 37, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 37, text: 'NGỌN CỜ VỮNG CHÂN', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'Ở PHƯƠNG NAM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 38, text: 'TÍNH CHUYỆN', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'TIẾN RA BẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 39, text: 'MỤC TIÊU', size: 48, max: 20, fill: R_ }, { at: 39, dl: 1.8, text: 'THÀNH ĐÔNG QUAN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(40, 40, 'endcard2', { l1: 'BÔ CÔ 1408', l2: 'PHẦN 1 · NGỌN CỜ HẬU TRẦN' }, { mood: 'lose', hosts: false }),
];
