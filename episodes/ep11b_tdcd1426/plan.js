// Scene plan ep11_tdcd1426 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '11', epLabel: 'TRẬN 11 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1426', kicker: 'PHẦN TRƯỚC · ĐẦU THÁNG 11', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'hero', { cast: 'vuongthong', expr: 'determined', pose: 'hips', name: 'VƯƠNG THÔNG', nameAt: 2, sub: 'ĐÃ VÀO ĐÔNG QUAN · CÓ QUÂN MỚI' }, { mood: 'plot' }),
  S(3, 3, 'tdcd_field', { ph: [{ at: 3, v: 0, to: 1.0 }], labels: [{ at: 3, text: 'TƯỚNG MINH RA KHỎI THÀNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'TỐT ĐỘNG', bigSize: 100, stakes: false, year: '1426', sub: 'PHẦN 2 · TỪ CỔ SỞ ĐẾN CAO BỘ', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 5, text: 'VƯƠNG THÔNG · CỔ SỞ', size: 48, max: 20, fill: R_ }, { at: 5, dl: 1.8, text: 'CẦU PHAO SÔNG ĐÁY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'PHƯƠNG CHÍNH', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'CẦU SA ĐÔI · SÔNG NHUỆ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'MÃ KỲ · SƠN THỌ', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'CẦU THANH OAI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 8, text: 'LÝ TRIỆN', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'KHÔNG ĐỂ GIẶC YÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'tdcd_field', { ph: [{ at: 9, v: 0, to: 1.0 }], labels: [{ at: 9, text: 'PHỤC BINH ĐỒNG CỔ LÃM · GIẢ THUA NHỬ ĐỊCH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'tdcd_field', { ph: [{ at: 10, v: 1.0, to: 2.0 }], labels: [{ at: 10, text: 'ĐUỔI ĐẾN CẦU TAM LA · RUỘNG BÙN LẦY', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'tdcd_field', { ph: [{ at: 11, v: 3.0, to: 3.9 }], labels: [{ at: 11, text: 'PHỤC BINH ĐỔ RA ĐÁNH!', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(12, 12, 'events', { items: [{ at: 12, year: 'THEO SỬ CŨ', text: 'HƠN 1000 BỊ CHÉM · HƠN 500 BỊ BẮT', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(13, 13, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'PHƯƠNG CHÍNH', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'RÚT VỀ ĐÔNG QUAN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'events', { items: [{ at: 14, year: 'HÔM SAU', text: 'TẤN CÔNG CÁC TRẠI NGOÀI CỔ SỞ', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'QUÂN MINH', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'ĐÃ CHUẨN BỊ SẴN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'stake', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'KHIÊN TRE GÀI CHÔNG', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'GIẢ VỨT KHIÊN BỎ CHẠY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'stake', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'VOI CHIẾN GIẪM CHÔNG', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'HOẢNG LOẠN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'NGHĨA QUÂN', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'THẤT LỢI · TẠM LUI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 19, text: 'ĐỖ BÍ', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'KHÓ CHẶN ĐƯỢC ĐỊCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 20, text: 'LUI VỀ CAO BỘ', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'CẦU CỨU ĐINH LỄ · NGUYỄN XÍ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 21, text: 'ĐINH LỄ · NGUYỄN XÍ', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'TRƯƠNG CHIẾN · THANH ĐÀM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'events', { items: [{ at: 22, year: 'ĐÊM ĐÓ', text: 'HƠN 3000 QUÂN · 2 VOI TỚI CAO BỘ', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 23, text: 'BẮT ĐƯỢC', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'GIÁN ĐIỆP CỦA MINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 24, text: 'BIẾT RÕ', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'KẾ HOẠCH VƯƠNG THÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'ĐẠO CHỦ LỰC', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'VƯỢT SÔNG ĐÁY · NINH KIỀU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'ĐẠO KỴ BINH · PHÁO', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'VÒNG QUA TỐT ĐỘNG · YÊN DUYỆT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'drum', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'HẸN NGHE TIẾNG PHÁO', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'CÙNG KHÉP LẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 28, text: 'TA GIĂNG BẪY', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'Ở HAI NƠI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'tdcd_field', { ph: [{ at: 29, v: 1.0, to: 2.0 }], labels: [{ at: 29, text: 'TỐT ĐỘNG · ĐỒNG TRŨNG BÙN CÓI · MỘT ĐƯỜNG NHỎ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 30, text: 'NGỰA KHÓ CHẠY', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'QUÂN ĐÔNG BỊ KÉO DÀI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'tdcd_field', { ph: [{ at: 31, v: 0, to: 1.0 }], labels: [{ at: 31, text: 'GÒ ĐỐNG · CÓI RẬM · CHỖ ẨN NẤP', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'tdcd_field', { ph: [{ at: 32, v: 5.0, to: 6.0 }], labels: [{ at: 32, text: 'CHÚC ĐỘNG · CHÂN NÚI CHÚC SƠN · CÁCH 6 KM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 33, text: 'CHẶN ĐƯỜNG LUI', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'ĐÁNH VÀO SAU LƯNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 34, text: 'QUÂN CHIA NHÓM NHỎ', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'NẤP HAI BÊN ĐƯỜNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'tdcd_field', { ph: [{ at: 35, v: 2.0, to: 2.9 }], labels: [{ at: 35, text: 'PHẦN SAU · TIẾNG PHÁO SẼ VANG LÊN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'endcard2', { l1: 'TỐT ĐỘNG 1426', l2: 'PHẦN 2 · CỔ SỞ ĐẾN CAO BỘ' }, { mood: 'lose', hosts: false }),
];
