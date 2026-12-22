// Scene plan ep21_vb1947 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '21', epLabel: 'TRẬN 21 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'dukich', label: 'DU KÍCH VIỆT BẮC', col: '#f2c14e' }, R: { cast: 'linhdu', label: 'LÍNH DÙ PHÁP', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1947', kicker: 'PHẦN TRƯỚC · SÔNG LÔ', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'vb_map', { ph: [{ at: 2, v: 4.2, to: 5.8 }], labels: [{ at: 2, text: 'SÔNG LÔ · ĐOÀN TÀU PHÁP BỊ CHẶN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'VIỆT BẮC', bigSize: 116, stakes: false, year: '1947', sub: 'PHẦN 3 · ĐƯỜNG SỐ 4', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 4, text: 'ĐÈO BÔNG LAU', size: 48, max: 20 }, { at: 4, dl: 1.8, text: 'TỈNH LẠNG SƠN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'events', { items: [{ at: 5, year: 'CUỐI THÁNG 10', text: 'TRUNG ĐOÀN 11 PHỤC KÍCH Ở BÔNG LAU', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(6, 6, 'vb_map', { ph: [{ at: 6, v: 2.3, to: 4.2 }], labels: [{ at: 6, text: 'ĐOÀN XE PHÁP · XE BỌC THÉP HỘ TỐNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'vb_map', { ph: [{ at: 7, v: 3.4, to: 4.2 }], labels: [{ at: 7, text: 'HÀNG CHỤC XE BỊ PHÁ HỦY', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(8, 8, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'HÀNG TRĂM LÍNH PHÁP', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'BỊ DIỆT HOẶC BỊ BẮT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 9, text: 'NGÀY GHI KHÁC NHAU', size: 48, max: 20 }, { at: 9, dl: 1.8, text: '29 HOẶC 30 THÁNG 10', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'TIẾP TẾ BỊ CẮT', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'VỊ TRÍ PHÍA TRƯỚC KHÓ TRỤ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'events', { items: [{ at: 11, year: '13.11', text: 'PHÁP RÚT KHỎI CHỢ ĐỒN', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'KẾ HOẠCH LÉA', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'THẤT BẠI SAU HƠN MỘT THÁNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'events', { items: [{ at: 13, year: 'TỪ ~20.11', text: 'BƯỚC HAI · CEINTURE', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(14, 14, 'vb_map', { ph: [{ at: 14, v: 0.9, to: 2.3 }], labels: [{ at: 14, text: 'TỨ GIÁC TUYÊN QUANG · VIỆT TRÌ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'PHÁ MỘT SỐ CƠ SỞ', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'TRONG ĐÓ CÓ ĐÀI PHÁT THANH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 16, text: 'KHÔNG BẮT ĐƯỢC', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'CƠ QUAN ĐẦU NÃO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'events', { items: [{ at: 17, year: 'THÁNG 11', text: 'PHÁP BÍ MẬT RÚT KHỎI TUYÊN QUANG', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 18, text: 'BỘ ĐỘI · DU KÍCH', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'ĐÁNH VÀO ĐƯỜNG TIẾP TẾ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '15.12', text: 'ĐÈO GIÀNG · ĐƯỜNG SỐ 3 · PHỤC KÍCH', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(20, 20, 'vb_map', { ph: [{ at: 20, v: 0.9, to: 2.3 }], labels: [{ at: 20, text: '17 XE PHÁP BỊ PHÁ HỦY', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(21, 21, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 21, text: 'KHOẢNG 60', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'LÍNH PHÁP BỊ DIỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: '19.12.1947', text: 'PHẦN LỚN QUÂN PHÁP RÚT KHỎI VIỆT BẮC', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 23, text: 'CUỘC TIẾN CÔNG', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'MÙA ĐÔNG CỦA PHÁP KẾT THÚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 24, text: 'THEO THỐNG KÊ CỦA TA', size: 48, max: 20 }, { at: 24, dl: 1.8, text: '6.000–7.200 ĐỊCH BỊ LOẠI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'triple', { rows: [{ at: 25, a: { icon: 'target', text: '18 MÁY BAY BỊ BẮN RƠI' }, b: { icon: 'cross', text: '255 XE BỊ PHÁ HỦY' } }] }, { mood: 'scheme' }),
  S(26, 26, 'triple', { rows: [{ at: 26, a: { icon: 'flag', text: '260 NGƯỜI HY SINH' }, b: { icon: 'cross', text: '168 NGƯỜI BỊ THƯƠNG' } }] }, { mood: 'scheme' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'SỐ LIỆU PHÍA PHÁP', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'THẤP HƠN NHIỀU · THẬN TRỌNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 28, text: 'KHÔNG DIỆT ĐƯỢC', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'LÃNH ĐẠO · CHỦ LỰC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'ĐÁNH NHANH THẮNG NHANH', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'PHÁ SẢN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 30, text: 'Ý NGHĨA CHIẾN LƯỢC', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'ĐẦU TIÊN CỦA QUÂN ĐỘI TA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 31, text: 'TẠP CHÍ QUỐC PHÒNG', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'TOÀN DÂN · 3 BÀI HỌC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 32, text: 'NẮM CHẮC TÌNH HÌNH', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'CHUẨN BỊ SÁT SAO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 33, text: 'CHUYỂN HÓA THẾ TRẬN', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'BẺ GÃY TỪNG GỌNG KÌM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 34, text: 'CÁCH ĐÁNH LINH HOẠT', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'ĐÁNH BẠI HÀNH QUÂN LỚN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'endcard2', { l1: 'VIỆT BẮC 1947', l2: 'PHẦN 3 · GIAI ĐOẠN MỚI' }, { mood: 'lose', hosts: false }),
];
