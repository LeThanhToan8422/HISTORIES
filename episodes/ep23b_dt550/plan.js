// Scene plan ep23_dt550 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '23', epLabel: 'TRẬN 23 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'trieuquangphuc', label: 'TRIỆU QUANG PHỤC', col: '#f2c14e' }, R: { cast: 'tranbatien', label: 'TRẦN BÁ TIÊN', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: 'SAU DẠ TRẠCH', kicker: 'ĐẦM LẦY VÀ NGÔI VUA', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'dt_marsh', { ph: [{ at: 2, v: 0, to: 0.8 }], labels: [{ at: 2, text: 'DẠ TRẠCH · THẾ KỶ VI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 3, text: 'GIỮ ĐƯỢC ĐẦM', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'CHƯA GIỮ ĐƯỢC NƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'SAU CHIẾN THẮNG', big: 'TRIỆU QUANG PHỤC', bigSize: 80, stakes: false, year: 'VI', sub: 'PHẦN 2 · VẠN XUÂN CÒN LẠI', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'events', { items: [{ at: 5, year: '548', text: 'HẦU CẢNH NỔI LOẠN BÊN NƯỚC LƯƠNG', icon: 'drum', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'HẦU CẢNH', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'KÉO QUÂN ĐẾN KINH ĐÔ KIẾN KHANG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'events', { items: [{ at: 7, year: '549', text: 'CHIẾM ĐÀI THÀNH · LƯƠNG VŨ ĐẾ QUA ĐỜI', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 8, text: '550 · BÁ TIÊN BỊ GỌI VỀ', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'DƯƠNG SÀN Ở LẠI (THEO TOÀN THƯ)', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'dt_marsh', { ph: [{ at: 9, v: 1.4, to: 3.4 }], labels: [{ at: 9, text: 'TRIỆU QUANG PHỤC CHO QUÂN PHẢN CÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(10, 10, 'dt_marsh', { ph: [{ at: 10, v: 3.4, to: 5 }], labels: [{ at: 10, text: 'DƯƠNG SÀN THUA VÀ TỬ TRẬN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(11, 11, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'QUÂN LƯƠNG TAN VỠ', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'CHẠY VỀ PHÍA BẮC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'hero', { cast: 'trieuquangphuc', expr: 'determined', pose: 'hips', name: 'TRIỆU VIỆT VƯƠNG', nameAt: 12, sub: 'VÀO Ở THÀNH LONG BIÊN' }, { mood: 'plot' }),
  S(13, 13, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'TRẦN BÁ TIÊN', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'VỀ TRUNG HOA · GÓP CÔNG DẸP HẦU CẢNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'events', { items: [{ at: 14, year: '552', text: 'HẦU CẢNH BỊ GIẾT', icon: 'dagger', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 15, text: 'LÝ THIÊN BẢO', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'Ở VÙNG NGƯỜI DI LẠO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 16, text: 'ĐÀO LANG VƯƠNG', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'LẬP NƯỚC DÃ NĂNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'events', { items: [{ at: 17, year: '555', text: 'LÝ THIÊN BẢO MẤT · KHÔNG CÓ CON NỐI', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 18, text: 'LÝ PHẬT TỬ', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'TƯỚNG CÙNG HỌ · LÊN THAY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'LÝ PHẬT TỬ XUỐNG PHÍA ĐÔNG', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'ĐÁNH TRIỆU VIỆT VƯƠNG · HUYỆN THÁI BÌNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'NHIỀU TRẬN', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'KHÔNG BÊN NÀO THẮNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 21, text: 'GIẢNG HÒA', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'CHIA ĐỊA GIỚI Ở CHÂU QUÂN THẦN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 22, text: 'LÝ PHẬT TỬ', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'LUI VỀ THÀNH Ô DIÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 23, text: 'HAI NHÀ KẾT THÔNG GIA', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'CON TRAI PHẬT TỬ CẦU HÔN (TOÀN THƯ)', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '571', text: 'NĂM LÝ PHẬT TỬ BỘI ƯỚC', icon: 'dagger', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'LÝ PHẬT TỬ BỘI ƯỚC', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'CẤT QUÂN ĐÁNH ÚP (TOÀN THƯ)', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'dt_marsh', { ph: [{ at: 26, v: 3.4, to: 5 }], labels: [{ at: 26, text: 'CHẠY ĐẾN CỬA BIỂN ĐẠI NHA · NƯỚC CHẮN LỐI', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(27, 27, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'TOÀN THƯ CHÉP ÔNG THAN CÙNG ĐƯỜNG', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'RỒI GIEO MÌNH XUỐNG BIỂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'HỌ TRIỆU MẤT NƯỚC', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'TỪ ĐÓ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 29, text: 'LÝ PHẬT TỬ XƯNG NAM ĐẾ', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'Ô DIÊN · RỒI DỜI LÊN PHONG CHÂU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 30, text: 'ĐỜI SAU GỌI ÔNG', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'HẬU LÝ NAM ĐẾ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'events', { items: [{ at: 31, year: '589', text: 'NHÀ TÙY DIỆT NHÀ TRẦN · THỐNG NHẤT TRUNG HOA', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(32, 32, 'events', { items: [{ at: 32, year: '557', text: 'TRẦN BÁ TIÊN PHẾ VUA LƯƠNG · LẬP NHÀ TRẦN', icon: 'crown', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'NHÀ TRẦN CỦA TRẦN BÁ TIÊN', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'NGƯỜI TỪNG KHÔNG HẠ NỔI DẠ TRẠCH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 34, text: '571 ĐẾN 602', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'LÝ PHẬT TỬ CAI TRỊ 31 NĂM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'events', { items: [{ at: 35, year: '602', text: 'TÙY SAI LƯU PHƯƠNG ĐEM QUÂN SANG', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(36, 36, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 36, text: 'LÝ PHẬT TỬ', size: 48, max: 20, fill: R_ }, { at: 36, dl: 1.8, text: 'ĐẦU HÀNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(37, 37, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 37, text: 'NƯỚC VẠN XUÂN CHẤM DỨT', size: 48, max: 20, fill: R_ }, { at: 37, dl: 1.8, text: 'ĐẤT LẠI BỊ PHƯƠNG BẮC CAI TRỊ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(38, 38, 'dt_marsh', { ph: [{ at: 38, v: 0, to: 0.8 }], labels: [{ at: 38, text: 'DẠ TRẠCH THẮNG ĐƯỢC GIẶC NGOÀI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 39, text: 'VẠN XUÂN KHÔNG VƯỢT QUA', size: 48, max: 20, fill: R_ }, { at: 39, dl: 1.8, text: 'CUỘC TRANH GIÀNH BÊN TRONG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(40, 40, 'dt_marsh', { ph: [{ at: 40, v: 0, to: 1 }], labels: [{ at: 40, text: 'ĐẦM LẦY VÀ BÓNG ĐÊM GIỮ ĐẤT VÀI CHỤC NĂM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(41, 41, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 41, text: 'CÁI GIÁ CỦA NỘI CHIẾN', size: 48, max: 20, fill: R_ }, { at: 41, dl: 1.8, text: 'LÀ CẢ MỘT NƯỚC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(42, 42, 'endcard2', { l1: 'DẠ TRẠCH · PHẦN 2', l2: 'MỘT CHIẾN THẮNG KHÔNG CỨU CẢ NƯỚC' }, { mood: 'lose', hosts: false }),
];
