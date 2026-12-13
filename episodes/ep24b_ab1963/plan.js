// Scene plan ep24_ab1963 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '24', epLabel: 'TRẬN 24 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'qgpnambo', label: 'QUÂN GIẢI PHÓNG', col: '#f2c14e' }, R: { cast: 'covanmy', label: 'CỐ VẤN MỸ', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1961–1963', kicker: 'CHIẾN TRANH ĐẶC BIỆT', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'CHIẾN LƯỢC CỦA MỸ', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'Ở MIỀN NAM VIỆT NAM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN', big: 'ẤP BẮC', bigSize: 120, stakes: false, year: '1963', sub: 'PHẦN 1 · TRƯỚC NGÀY NỔ SÚNG', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'events', { items: [{ at: 4, year: '15.2.1961', text: 'THÀNH LẬP QUÂN GIẢI PHÓNG MIỀN NAM', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'MỸ CHUYỂN CHIẾN LƯỢC', size: 48, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'CHIẾN TRANH ĐẶC BIỆT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'STALEY–TAYLOR', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'BÌNH ĐỊNH TRONG 18 THÁNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'events', { items: [{ at: 7, year: 'CUỐI 1961', text: 'TƯỚNG TAYLOR SANG KHẢO SÁT', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(8, 8, 'ab_field', { ph: [{ at: 8, v: 1, to: 2.3 }], labels: [{ at: 8, text: 'THÁNG 12/1961 · TRỰC THĂNG MỸ ĐẾN VIỆT NAM', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '2.1962', text: 'MỸ LẬP MACV · TƯỚNG HARKINS', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(10, 10, 'triple', { rows: [{ at: 10, a: { icon: 'target', text: 'TRỰC THĂNG VẬN' }, b: { icon: 'target', text: 'THIẾT XA VẬN' } }] }, { mood: 'scheme' }),
  S(11, 11, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'ẤP CHIẾN LƯỢC', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'TÁCH DÂN KHỎI QUÂN GIẢI PHÓNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'TÀI LIỆU NGOẠI GIAO', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: '2 THÁNG 1 NĂM 1963', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'ab_field', { ph: [{ at: 13, v: 1, to: 2.3 }], labels: [{ at: 13, text: 'CÀN ĐIỂN HÌNH: KHÔNG KÍCH · TRỰC THĂNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'DIỆM MUỐN THẮNG', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'MÀ KHÔNG TỔN THẤT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'hero', { cast: 'covanmy', expr: 'determined', pose: 'hips', name: 'JOHN PAUL VANN', nameAt: 15, sub: 'TRUNG TÁ · CỐ VẤN SƯ ĐOÀN 7' }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'ĐẾN VIỆT NAM', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'THÁNG 3/1962 · CỰU BINH TRIỀU TIÊN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'CHỈ LÀ CỐ VẤN', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'KHÔNG CÓ QUYỀN RA LỆNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'VANN NGHI NGỜ', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'HUỲNH VĂN CAO · QUÂN ĐOÀN 4', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'hero', { cast: 'qgpnambo', expr: 'determined', pose: 'hips', name: 'QUÂN GIẢI PHÓNG', nameAt: 19, sub: 'KHU 8' }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 20, text: 'CHỦ TRƯƠNG', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'ĐỨNG LẠI ĐÁNH CÀN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'triple', { rows: [{ at: 21, a: { icon: 'flag', text: 'CHỦ LỰC · ĐỊA PHƯƠNG' }, b: { icon: 'flag', text: 'DÂN QUÂN DU KÍCH' } }] }, { mood: 'scheme' }),
  S(22, 22, 'triple', { rows: [{ at: 22, a: { icon: 'flag', text: 'TIỂU ĐOÀN 261' }, b: { icon: 'flag', text: 'TIỂU ĐOÀN 514' } }] }, { mood: 'scheme' }),
  S(23, 23, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 23, text: 'CỐI 60 LY', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'MỘT TRUNG ĐỘI ĐỊA PHƯƠNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'ab_field', { ph: [{ at: 24, v: 0, to: 1 }], labels: [{ at: 24, text: 'CÔNG SỰ DỌC HÀNG CÂY VÀ BỜ KÊNH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'ab_field', { ph: [{ at: 25, v: 2.3, to: 3.2 }], labels: [{ at: 25, text: 'SẴN SÀNG BẮN MÁY BAY · ĐÁNH XE BỌC THÉP', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'TIN TÌNH BÁO', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'ĐƠN VỊ Ở TÂN THỚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'ƯỚC TÍNH: 1 ĐẠI ĐỘI', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'THỰC TẾ ĐÔNG HƠN NHIỀU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'PHÍA MỸ', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'KẾ HOẠCH TIẾN CÔNG NHIỀU MŨI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'triple', { rows: [{ at: 29, a: { icon: 'flag', text: 'BẢO AN · PHÍA NAM' }, b: { icon: 'target', text: 'TRỰC THĂNG · PHÍA BẮC' } }] }, { mood: 'scheme' }),
  S(30, 30, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'ĐẠI TÁ BÙI ĐÌNH ĐẠM', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'TƯ LỆNH SƯ ĐOÀN 7 CHẤP THUẬN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 31, text: 'VANN XIN', size: 48, max: 20, fill: R_ }, { at: 31, dl: 1.8, text: '30 TRỰC THĂNG H-21', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'SƯ ĐOÀN CHỈ CÓ', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: '10 CHIẾC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'ab_field', { ph: [{ at: 33, v: 1, to: 2 }], labels: [{ at: 33, text: 'KẾ HOẠCH TRÊN GIẤY · ĐỒNG LÚA CHỜ SẴN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'MỘT CHIẾN TRƯỜNG', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'CHƯA AI HIỂU HẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'endcard2', { l1: 'ẤP BẮC 1963', l2: 'TRƯỚC NGÀY NỔ SÚNG' }, { mood: 'lose', hosts: false }),
];
