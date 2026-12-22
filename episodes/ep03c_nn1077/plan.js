// Scene plan ep03_nn1077 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '03', epLabel: 'TRẬN 03 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1077', kicker: 'PHẦN TRƯỚC · TỐNG KIỆT SỨC', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 2, text: 'LÝ THƯỜNG KIỆT', size: 48, max: 20 }, { at: 2, dl: 1.8, text: 'CHỜ ĐẾN LÚC ĐÚNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'nnline', { ph: [{ at: 3, v: 5.9, to: 6.0 }], labels: [{ at: 3, text: 'MỘT ĐÊM · TỪ NGÔI ĐỀN BỜ SÔNG · TƯƠNG TRUYỀN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'NHƯ NGUYỆT', bigSize: 116, stakes: false, year: '1077', sub: 'PHẦN 3 · ĐÊM THƠ', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 5, text: 'ĐỀN TRƯƠNG HỐNG', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'TRƯƠNG HÁT · BỜ NAM SÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'nnline', { ph: [{ at: 6, v: 6.0, to: 6.0 }], labels: [{ at: 6, text: 'NAM QUỐC SƠN HÀ NAM ĐẾ CƯ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'nnline', { ph: [{ at: 7, v: 6.0, to: 6.0 }], labels: [{ at: 7, text: 'TIỆT NHIÊN ĐỊNH PHẬN TẠI THIÊN THƯ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'nnline', { ph: [{ at: 8, v: 6.0, to: 6.0 }], labels: [{ at: 8, text: 'NHƯ HÀ NGHỊCH LỖ LAI XÂM PHẠM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'nnline', { ph: [{ at: 9, v: 6.0, to: 6.0 }], labels: [{ at: 9, text: 'NHỮ ĐẲNG HÀNH KHAN THỦ BẠI HƯ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 10, text: 'SÔNG NÚI NƯỚC NAM', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'VUA NAM Ở', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 11, text: 'ĐÃ ĐỊNH RÕ', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'TRONG SÁCH TRỜI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'SAO KẺ NGHỊCH', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'LẠI ĐẾN XÂM PHẠM?', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'RỒI CÁC NGƯƠI SẼ THẤY', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'CHUỐC LẤY THẤT BẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'events', { items: [{ at: 14, year: 'THẾ KỶ 15', text: 'TOÀN THƯ CHÉP LẠI BÀI THƠ', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 15, text: 'QUÂN TA PHẤN CHẤN', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'QUÂN TỐNG HOANG MANG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 16, text: 'SỬ CŨ KHÔNG GHI TÁC GIẢ', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'NHIỀU NGƯỜI CHO LÀ LÝ THƯỜNG KIỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'hero', { cast: 'lythuongkiet', expr: 'determined', pose: 'hips', name: 'LÝ THƯỜNG KIỆT', nameAt: 17, sub: 'SAU NHIỀU TUẦN GIẰNG CO · CHUYỂN SANG TẤN CÔNG' }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 18, text: 'CHIA QUÂN', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'LÀM HAI CÁNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'nnline', { ph: [{ at: 19, v: 6.0, to: 6.8 }], labels: [{ at: 19, text: 'CÁNH THỦY · ĐÁNH DOANH QUÁCH QUỲ · NGHI BINH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'nnline', { ph: [{ at: 20, v: 6.8, to: 7.4 }], labels: [{ at: 20, text: 'CÁNH CHÍNH · VƯỢT SÔNG ĐÁNH DOANH TRIỆU TIẾT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(21, 21, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'CÁNH ĐÁNH QUÁCH QUỲ', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'BỊ ĐẨY LÙI · HAI TƯỚNG CHỈ HUY TỬ TRẬN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'nnline', { ph: [{ at: 22, v: 7.4, to: 8.0 }], labels: [{ at: 22, text: 'THEO SỬ VIỆT · DOANH TRIỆU TIẾT BỊ PHÁ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(23, 23, 'nnline', { ph: [{ at: 23, v: 8.0, to: 8.6 }], labels: [{ at: 23, text: 'QUÂN TỐNG THƯƠNG VONG LỚN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(24, 24, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 24, text: 'SỬ GIA ĐÁNH GIÁ', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'KHÔNG HOÀN TOÀN GIỐNG NHAU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'triple', { rows: [{ at: 25, a: { icon: 'flag', text: 'SỬ VIỆT · CHIẾN THẮNG' }, b: { icon: 'hourglass', text: 'NGUỒN ANH · CHƯA PHÂN THẮNG BẠI' } }] }, { mood: 'scheme' }),
  S(26, 26, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'QUÂN TỐNG KHÔNG CÒN', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'ĐỦ SỨC TIẾN LÊN THĂNG LONG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 27, text: 'LÝ THƯỜNG KIỆT', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'SAI SỨ XIN GIẢNG HÒA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 28, text: 'KHÔNG TRUY KÍCH ĐẾN CÙNG', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'TRÁNH CHIẾN KÉO DÀI SÁT KINH THÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'hero', { cast: 'quachquy', expr: 'determined', pose: 'hips', name: 'QUÁCH QUỲ', nameAt: 29, sub: 'CHẤP NHẬN · RÚT QUÂN NĂM 1077' }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'TỐNG CHIẾM GIỮ', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'NĂM CHÂU VÙNG BIÊN GIỚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 31, text: 'NHỮNG NĂM SAU', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'ĐÀM PHÁN · TRAO TRẢ ĐẤT ĐAI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'events', { items: [{ at: 32, year: '1084', text: 'HAI BÊN HỌP BÀN ĐỊNH LẠI BIÊN GIỚI', icon: 'map', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 33, text: 'CHẶN ĐỨNG', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'Ý ĐỒ XÂM LƯỢC CỦA TỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'triple', { rows: [{ at: 34, a: { icon: 'sword', text: 'ĐÁNH TRƯỚC · UNG CHÂU' }, b: { icon: 'wave', text: 'GIỮ VỮNG · NHƯ NGUYỆT' } }] }, { mood: 'scheme' }),
  S(35, 35, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 35, text: 'NAM QUỐC SƠN HÀ', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'THƯỜNG XEM LÀ TUYÊN NGÔN ĐỘC LẬP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'endcard2', { l1: 'NHƯ NGUYỆT 1077', l2: 'SÔNG NÚI NƯỚC NAM ĐƯỢC KHẲNG ĐỊNH' }, { mood: 'lose', hosts: false }),
];
