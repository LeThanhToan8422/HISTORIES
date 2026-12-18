// Scene plan ep05_cdht1285 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '05', epLabel: 'TRẬN 05 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1285', kicker: 'PHẦN TRƯỚC · NHÀ TRẦN QUYẾT NGĂN', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 2, text: 'CUỘC PHẢN CÔNG', size: 48, max: 20 }, { at: 2, dl: 1.8, text: 'BẮT ĐẦU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'CHƯƠNG DƯƠNG', bigSize: 104, stakes: false, year: '1285', sub: 'PHẦN 3 · GIÀNH LẠI KINH THÀNH', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'riverbattle', { ph: [{ at: 4, v: 1, to: 2 }], labels: [{ at: 4, text: 'TỪ HÀM TỬ ĐẾN CHƯƠNG DƯƠNG · THẾ TRẬN ĐẢO', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'events', { items: [{ at: 5, year: 'GIỮA NĂM 1285', text: 'TRẦN NHẬT DUẬT ĐÓN ĐÁNH TOA ĐÔ · HÀM TỬ', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'SỬ SÁCH BẤT ĐỒNG', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'VỀ NGÀY CỦA TRẬN ĐÁNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'QUÂN NGUYÊN', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'MỎI SAU HÀNH QUÂN DÀI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 8, text: 'TÊN KÈM LỜI NHẮN', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'CHỈ ĐÁNH NGƯỜI MÔNG CỔ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'LÍNH HÁN DO DỰ', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'CÓ NGƯỜI ĐẦU HÀNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'riverbattle', { ph: [{ at: 10, v: 2.2, to: 3.6 }], labels: [{ at: 10, text: 'HÀM TỬ · QUÂN TRẦN THẮNG LỚN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(11, 11, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 11, text: 'NGUYỄN KHOÁI', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'CÙNG QUÂN THAM CHIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'riverbattle', { ph: [{ at: 12, v: 3.6, to: 5.4 }], labels: [{ at: 12, text: 'ĐẠO QUÂN TOA ĐÔ BỊ ĐÁNH BẠI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'events', { items: [{ at: 13, year: 'BẾN CHƯƠNG DƯƠNG', text: 'SÔNG HỒNG · PHÍA NAM THĂNG LONG', icon: 'target', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 14, text: 'TIỀN ĐỒN GIỮ', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'CỬA NGÕ KINH THÀNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'THEO MỘT SỐ TÀI LIỆU', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'HAI CĂN CỨ LIỀN NHAU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'MẤT CHƯƠNG DƯƠNG', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'THOÁT HOAN BỊ CÔ LẬP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'hero', { cast: 'quangkhai', expr: 'determined', pose: 'hips', name: 'TRẦN QUANG KHẢI', nameAt: 17, sub: 'CHỈ HUY QUÂN CHỦ LỰC · CÙNG TRẦN QUỐC TOẢN' }, { mood: 'plot' }),
  S(18, 18, 'riverbattle', { ph: [{ at: 18, v: 0.8, to: 2.2 }], labels: [{ at: 18, text: 'ĐÁNH BẤT NGỜ BẾN CHƯƠNG DƯƠNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(19, 19, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'QUÂN NGUYÊN MỎI MỆT', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'TOA ĐÔ THIẾU LƯƠNG TỪ LÂU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'riverbattle', { ph: [{ at: 20, v: 3.6, to: 5.4 }], labels: [{ at: 20, text: 'NHIỀU CHIẾN THUYỀN ĐỊCH TAN VỠ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(21, 21, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'QUÂN NGUYÊN', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'MẤT THẾ CHỦ ĐỘNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 22, text: 'QUÂN TRẦN', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'TIẾN VỀ THĂNG LONG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'QUÂN NGUYÊN BỎ THÀNH', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'SANG BỜ BẮC SÔNG HỒNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 24, text: 'GIÀNH LẠI KINH ĐÔ', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'SAU GẦN 4 THÁNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'events', { items: [{ at: 25, year: 'MÙA HÈ 1285', text: 'VUA VÀ TRIỀU ĐÌNH TRỞ VỀ', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 26, text: 'TƯƠNG TRUYỀN', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'TRẦN QUANG KHẢI LÀM THƠ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 27, text: 'CƯỚP GIÁO · BẮT QUÂN', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'CHƯƠNG DƯƠNG · HÀM TỬ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'events', { items: [{ at: 28, year: 'TÂY KẾT', text: 'TOA ĐÔ LUI VỀ THIÊN MẠC · TÂY KẾT', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(29, 29, 'riverbattle', { ph: [{ at: 29, v: 2.2, to: 3.6 }], labels: [{ at: 29, text: 'TÂY KẾT · ĐÁNH TAN QUÂN TOA ĐÔ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(30, 30, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'TOA ĐÔ BỊ GIẾT', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'Ô MÃ NHI THOÁT BẰNG THUYỀN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 31, text: 'SỬ CHÉP CHƯA NHẤT QUÁN', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'VỀ NƠI TOA ĐÔ TỬ TRẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'THOÁT HOAN RÚT', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'VỀ PHÍA BIÊN GIỚI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'TƯƠNG TRUYỀN', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'NẤP TRONG THÙNG ĐỒNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 34, text: 'QUÂN TRẦN TRUY ĐUỔI', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'ĐÁNH TAN CÁC ĐẠO RÚT CHẠY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 35, text: 'CUỘC XÂM LƯỢC LẦN HAI', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'CHƯA ĐẦY 6 THÁNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 36, text: 'VUA TÔI · TOÀN DÂN', size: 48, max: 20 }, { at: 36, dl: 1.8, text: 'CÙNG MỘT LÒNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'endcard2', { l1: 'CHƯƠNG DƯƠNG 1285', l2: 'PHẦN 3 · GIÀNH LẠI KINH THÀNH' }, { mood: 'lose', hosts: false }),
];
