// Scene plan ep03_nn1077 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '03', epLabel: 'TRẬN 03 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'lythuongkiet', label: 'LÝ THƯỜNG KIỆT', col: '#f2c14e' }, R: { cast: 'quachquy', label: 'QUÁCH QUỲ · NHÀ TỐNG', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1077', kicker: 'PHẦN TRƯỚC · ĐẦU NĂM', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'ĐẠI QUÂN TỐNG', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'ĐẾN BỜ BẮC SÔNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'nnline', { ph: [{ at: 3, v: 0, to: 0.2 }], labels: [{ at: 3, text: 'CHỈ CÒN MỘT CON SÔNG TRƯỚC THĂNG LONG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'NHƯ NGUYỆT', bigSize: 116, stakes: false, year: '1077', sub: 'PHẦN 2 · PHÒNG TUYẾN', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 5, text: 'SÔNG NHƯ NGUYỆT', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'MỘT ĐOẠN SÔNG CẦU · BẮC NINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'hero', { cast: 'lythuongkiet', expr: 'determined', pose: 'hips', name: 'LÝ THƯỜNG KIỆT', nameAt: 6, sub: 'BỜ NAM · DỰNG SẴN PHÒNG TUYẾN' }, { mood: 'plot' }),
  S(7, 7, 'nnline', { ph: [{ at: 7, v: 0, to: 0.5 }], labels: [{ at: 7, text: 'BỜ NAM · LŨY ĐẤT · CỌC TRE NHIỀU LỚP', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'nnline', { ph: [{ at: 8, v: 0.5, to: 1.0 }], labels: [{ at: 8, text: 'DƯỚI LÒNG SÔNG · CHÔNG GIẤU SẴN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 9, text: 'QUÂN CHỦ LỰC SAU LŨY', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'DÂN BINH QUẤY RỐI TIẾP TẾ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 10, text: 'LÝ KẾ NGUYÊN', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'CHẶN CỬA SÔNG BẠCH ĐẰNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'THỦY BINH TỐNG', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'KHÔNG THỂ HỖ TRỢ BỘ BINH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 12, text: 'THIẾU THỦY BINH', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'KHÓ VƯỢT SÔNG RỘNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'hero', { cast: 'quachquy', expr: 'determined', pose: 'hips', name: 'QUÁCH QUỲ · TRIỆU TIẾT', nameAt: 13, sub: 'HAI DOANH RIÊNG Ở BỜ BẮC' }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'CHỜ MÃI KHÔNG THẤY', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'THỦY BINH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'nnline', { ph: [{ at: 15, v: 1.0, to: 1.5 }], labels: [{ at: 15, text: 'MÁY BẮN ĐÁ XUA THUYỀN NHỎ CỦA TA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'nnline', { ph: [{ at: 16, v: 1.5, to: 2.0 }], labels: [{ at: 16, text: 'BẮC CẦU PHAO · MỘT TOÁN QUÂN SANG BỜ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'nnline', { ph: [{ at: 17, v: 2.0, to: 2.6 }], labels: [{ at: 17, text: 'TOÁN QUÂN KHÔNG PHÁ NỔI LŨY TRE', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'nnline', { ph: [{ at: 18, v: 2.6, to: 3.0 }], labels: [{ at: 18, text: 'PHẢN KÍCH · CẦU PHAO BỊ PHÁ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(19, 19, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'LẦN KHÁC', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'ĐÓNG BÈ LỚN CHỞ QUÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'nnline', { ph: [{ at: 20, v: 3.0, to: 3.7 }], labels: [{ at: 20, text: 'BÈ VẤP CHÔNG NGẦM · BỊ PHẢN CÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(21, 21, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'QUÁCH QUỲ', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'KHÔNG DÁM CHO VƯỢT SÔNG NỮA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'CHUYỂN SANG THẾ THỦ', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'BẮN ĐÁ SANG BỜ NAM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'nnline', { ph: [{ at: 23, v: 3.9, to: 4.7 }], labels: [{ at: 23, text: 'GIẰNG CO KÉO DÀI · THỜI GIAN NGHIÊNG VỀ TA', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 24, text: 'KHÍ HẬU NÓNG ẨM', size: 48, max: 20, fill: R_ }, { at: 24, dl: 1.8, text: 'QUÂN TỐNG CHƯA QUEN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'BỆNH TẬT LAN', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'TRONG DOANH TRẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'TIẾP TẾ DÀI · HIỂM', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'BỊ DÂN BINH QUẤY RỐI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'KHO LƯƠNG VÙNG BIÊN', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'ĐÃ BỊ PHÁ TỪ TRƯỚC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'KHÔNG MUỐN RÚT', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'VÌ SỢ MANG NHỤC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'events', { items: [{ at: 29, year: 'NGHIÊN CỨU', text: 'TỐNG MẤT HƠN MỘT NỬA QUÂN · MỘT NỬA VÌ BỆNH', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 30, text: 'PHÍA ĐẠI VIỆT', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'CŨNG KHÔNG DỄ DÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'nnline', { ph: [{ at: 31, v: 4.7, to: 5.9 }], labels: [{ at: 31, text: 'CHIẾN TRƯỜNG NGAY GẦN KINH THÀNH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 32, text: 'PHẢI CHỌN ĐÚNG LÚC', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'ĐỂ KẾT THÚC CUỘC CHIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 33, text: 'PHẦN SAU', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'ĐÊM THƠ · ĐÒN PHẢN CÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'endcard2', { l1: 'NHƯ NGUYỆT 1077', l2: 'PHẦN 2 · PHÒNG TUYẾN' }, { mood: 'lose', hosts: false }),
];
