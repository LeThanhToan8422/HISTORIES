// Scene plan ep11_tdcd1426 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '11', epLabel: 'TRẬN 11 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'leloi', label: 'LÊ LỢI · LAM SƠN', col: '#f2c14e' }, R: { cast: 'vuongthong', label: 'VƯƠNG THÔNG · NHÀ MINH', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1426', kicker: 'PHẦN TRƯỚC · BẪY ĐÃ GIĂNG', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'events', { items: [{ at: 2, year: 'KHOẢNG 7.11.1426', text: 'TỐT ĐỘNG · CHÚC ĐỘNG', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 3, text: 'CÁI BẪY', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'SẮP KHÉP LẠI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'TỐT ĐỘNG', bigSize: 100, stakes: false, year: '1426', sub: 'PHẦN 3 · TIẾNG PHÁO PHẢN CHỦ', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'tdcd_field', { ph: [{ at: 5, v: 2.0, to: 2.9 }], labels: [{ at: 5, text: 'PHÁO NỔ · NGHĨA QUÂN BẮN CÙNG LÚC', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(6, 6, 'tdcd_field', { ph: [{ at: 6, v: 2.0, to: 3.0 }], labels: [{ at: 6, text: 'GIẶC TƯỞNG LÀ HIỆU LỆNH CỦA MÌNH · THÚC QUÂN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 7, text: 'PHỤC BINH', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'VẪN NẰM IM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'GIẶC TƯỞNG', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'KHÔNG CÓ AI CHỜ SẴN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'tdcd_field', { ph: [{ at: 9, v: 0.05, to: 1.0 }], labels: [{ at: 9, text: 'ĐI ĐƯỜNG TẮT · TIẾN SÂU VÀO ĐỒNG LẦY', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 10, text: 'MƯA LỚN', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'RUỘNG THÀNH BÙN DÀY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'tdcd_field', { ph: [{ at: 11, v: 1.0, to: 2.0 }], labels: [{ at: 11, text: 'NGỰA VÀ BỘ BINH SA LẦY', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 12, text: 'TỐT ĐỘNG · CHÚC ĐỘNG', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'TIÊN PHONG VÀ HẬU QUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'tdcd_field', { ph: [{ at: 13, v: 3.0, to: 3.9 }], labels: [{ at: 13, text: 'HAI Ổ PHỤC KÍCH CÙNG NỔI LÊN!', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(14, 14, 'tdcd_field', { ph: [{ at: 14, v: 3.4, to: 3.9 }], labels: [{ at: 14, text: 'ĐÁNH ĐẦU · CHẶN SAU · ĐÁNH SƯỜN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'tdcd_field', { ph: [{ at: 15, v: 3.9, to: 4.8 }], labels: [{ at: 15, text: 'ĐỘI HÌNH TÁCH MẢNH · VỠ SAU VÀI GIỜ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(16, 16, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'ĐẠO KỲ BINH', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'NGHE TIN CHỦ LỰC BỊ DIỆT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'tdcd_field', { ph: [{ at: 17, v: 4.8, to: 5.6 }], labels: [{ at: 17, text: 'HOẢNG LOẠN CHẠY VỀ ĐÔNG QUAN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'tdcd_field', { ph: [{ at: 18, v: 5.0, to: 6.2 }], labels: [{ at: 18, text: 'ĐÂM VÀO Ổ PHỤC KÍCH CHÚC ĐỘNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(19, 19, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'SÔNG NINH GIANG', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'NHIỀU NGƯỜI CHẾT ĐUỐI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'tdcd_field', { ph: [{ at: 20, v: 6.2, to: 7.0 }], labels: [{ at: 20, text: 'XÁC NGƯỜI NGHẼN CẢ KHÚC SÔNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'events', { items: [{ at: 21, year: 'TỬ TRẬN', text: 'THƯỢNG THƯ TRẦN HIỆP · LÝ LƯỢNG', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(22, 22, 'hero', { cast: 'vuongthong', expr: 'determined', pose: 'hips', name: 'VƯƠNG THÔNG', nameAt: 22, sub: 'BỊ THƯƠNG NẶNG · CHẠY VỀ ĐÔNG QUAN' }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'PHƯƠNG CHÍNH', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'CHẠY VỀ QUA BẾN CỔ SỞ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'triple', { rows: [{ at: 24, a: { icon: 'scroll', text: 'SỬ VIỆT · HƠN 5 VẠN BỊ GIẾT' }, b: { icon: 'scroll', text: 'HƠN 1 VẠN BỊ BẮT' } }] }, { mood: 'scheme' }),
  S(25, 25, 'triple', { rows: [{ at: 25, a: { icon: 'scroll', text: 'SỬ NHÀ MINH' }, b: { icon: 'cross', text: '2 ĐẾN 3 VẠN NGƯỜI CHẾT' } }] }, { mood: 'scheme' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 26, text: 'PHAN HUY LÊ', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'SỬ MINH · THANH LÀM NHẸ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 27, text: 'THU ĐƯỢC VÔ SỐ', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'NGỰA · KHÍ GIỚI · XE CỘ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'VƯƠNG THÔNG', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'CỐ THỦ TRONG ĐÔNG QUAN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'bronzedrum', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'PHÁ CHUÔNG QUY ĐIỀN', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'VẠC PHỔ MINH ĐÚC SÚNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 30, text: 'NGHĨA QUÂN', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'VÂY CHẶT ĐÔNG QUAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 31, text: 'DÂN CÁC NƠI', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'HƯỞNG ỨNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 32, text: 'BÌNH NGÔ ĐẠI CÁO', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'NGUYỄN TRÃI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'wave', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'NINH KIỀU', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'MÁU CHẢY THÀNH SÔNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'TỐT ĐỘNG', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'THÂY CHẤT ĐẦY NỘI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 35, text: 'TỐT ĐỘNG · CHÚC ĐỘNG', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'BẺ GÃY PHẢN CÔNG 1426', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'triple', { rows: [{ at: 36, a: { icon: 'target', text: '5–10 NGÀN QUÂN' }, b: { icon: 'cross', text: 'THẮNG QUÂN ĐÔNG HƠN NHIỀU' } }] }, { mood: 'scheme' }),
  S(37, 37, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 37, text: 'ĐOÁN TRƯỚC KẾ GIẶC', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'CHỌN ĐỒNG LẦY · DÙNG PHÁO HIỆU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 38, text: 'QUÂN MINH', size: 48, max: 20, fill: R_ }, { at: 38, dl: 1.8, text: 'MẤT THẾ CHỦ ĐỘNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(39, 39, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 39, text: 'VƯƠNG THÔNG', size: 48, max: 20 }, { at: 39, dl: 1.8, text: 'BỊ KHÓA TRONG ĐÔNG QUAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(40, 40, 'endcard2', { l1: 'TỐT ĐỘNG 1426', l2: 'BẺ GÃY PHẢN CÔNG QUÂN MINH' }, { mood: 'lose', hosts: false }),
];
