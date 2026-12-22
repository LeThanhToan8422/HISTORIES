// Scene plan ep19_hn1972 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '19', epLabel: 'TRẬN 19 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'tenlua', label: 'BỘ ĐỘI TÊN LỬA SA-2', col: '#f2c14e' }, R: { cast: 'phicongb52', label: 'PHI CÔNG B-52 · MỸ', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1972', kicker: 'TỐI 18 THÁNG 12', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'hn_sky', { ph: [{ at: 2, v: 0.8, to: 1.8 }], labels: [{ at: 2, text: 'B-52 VÀO BẦU TRỜI THỦ ĐÔ', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'hn_sky', { ph: [{ at: 3, v: 4.8, to: 5.6 }], labels: [{ at: 3, text: 'BÁO NHÂN DÂN · "ĐIỆN BIÊN PHỦ TRÊN KHÔNG"', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'HÀ NỘI', bigSize: 130, stakes: false, year: '1972', sub: 'PHẦN 1 · B-52 ĐẾN THỦ ĐÔ', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 5, text: 'VÌ SAO CÓ B-52?', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'BÀN ĐÀM PHÁN Ở PARIS', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '8.10', text: 'VIỆT NAM ĐƯA RA DỰ THẢO HIỆP ĐỊNH', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'triple', { rows: [{ at: 7, a: { icon: 'scroll', text: 'MỸ RÚT QUÂN' }, b: { icon: 'flag', text: 'TRAO TRẢ TÙ BINH' } }] }, { mood: 'scheme' }),
  S(8, 8, 'events', { items: [{ at: 8, year: 'THÁNG 10', text: 'KISSINGER · LÊ ĐỨC THỌ THỐNG NHẤT VĂN BẢN', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '26.10', text: 'KISSINGER: HÒA BÌNH TRONG TẦM TAY', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'ÔNG NGUYỄN VĂN THIỆU', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'KHÔNG ĐƯỢC HỎI Ý KIẾN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'ĐÒI SỬA ĐIỀU KHOẢN', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'HÀ NỘI RÚT BỚT NHƯỢNG BỘ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'events', { items: [{ at: 12, year: '13.12', text: 'ĐÀM PHÁN Ở PARIS ĐỔ VỠ', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(13, 13, 'events', { items: [{ at: 13, year: '14.12', text: 'NIXON ĐƯA RA TỐI HẬU THƯ', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'DỘI BOM TẬP TRUNG', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'HÀ NỘI · HẢI PHÒNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 15, text: 'LINEBACKER II', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'TÊN CHIẾN DỊCH CỦA MỸ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'B-52 NÉM BOM BAN ĐÊM', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'XUYÊN QUA MÙA GIÓ MÙA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'QUY MÔ RẤT LỚN', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'HÀ NỘI · HẢI PHÒNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'PHÍA MỸ', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'B-52 · KHÔNG QUÂN CHIẾN LƯỢC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'ANDERSEN · GUAM', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'U-TAPAO · THÁI LAN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 20, text: 'PHÍA TA', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'TÊN LỬA PHÒNG KHÔNG SA-2', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 21, text: 'CẢ HÀ NỘI', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'LÀ MỘT MẶT TRẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'hn_sky', { ph: [{ at: 22, v: 0.8, to: 1.8 }], labels: [{ at: 22, text: 'CHIỀU 18/12 · HƠN 100 B-52 CẤT CÁNH', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'hn_sky', { ph: [{ at: 23, v: 1.5, to: 4 }], labels: [{ at: 23, text: 'SA-2 VÚT LÊN ĐÓN B-52', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(24, 24, 'triple', { rows: [{ at: 24, a: { icon: 'target', text: 'MỸ MẤT 3 B-52' }, b: { icon: 'target', text: 'VIỆT NAM GHI 4' } }] }, { mood: 'scheme' }),
  S(25, 25, 'events', { items: [{ at: 25, year: '22.12', text: 'BỆNH VIỆN BẠCH MAI BỊ BOM TRÚNG', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'HÀNG CHỤC', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'THẦY THUỐC · Y TÁ · NHÂN VIÊN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 27, text: 'ĐÊM GIÁNG SINH', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'MỸ NGỪNG NÉM BOM ~36 GIỜ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'hn_sky', { ph: [{ at: 28, v: 0, to: 0.8 }], labels: [{ at: 28, text: 'GIÁNG SINH · KHÔNG CÓ BÁO ĐỘNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 29, text: 'YÊN TĨNH', size: 48, max: 20, fill: R_ }, { at: 29, dl: 1.8, text: 'TRƯỚC CƠN BÃO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(30, 30, 'hn_sky', { ph: [{ at: 30, v: 3.8, to: 4.8 }], labels: [{ at: 30, text: 'CÁC ĐỢT BOM LẠI TIẾP TỤC', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'events', { items: [{ at: 31, year: '26.12', text: 'BOM RƠI XUỐNG PHỐ KHÂM THIÊN', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 32, text: '287 NGƯỜI THIỆT MẠNG', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: '290 NGƯỜI BỊ THƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 33, text: 'PHẦN LỚN LÀ', size: 48, max: 20, fill: R_ }, { at: 33, dl: 1.8, text: 'PHỤ NỮ · NGƯỜI GIÀ · TRẺ EM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(34, 34, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'ĐỢT ĐÁNH PHÁ LỚN NHẤT', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'CỦA B-52 TRONG CHIẾN DỊCH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 35, text: 'SỐ NHÀ 47 KHÂM THIÊN', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'TƯỢNG ĐÀI NGƯỜI MẸ BẾ CON', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'hn_sky', { ph: [{ at: 36, v: 3, to: 4 }], labels: [{ at: 36, text: 'PHẦN SAU · ĐÊM 27 VÀ 28 THÁNG 12', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(37, 37, 'endcard2', { l1: 'HÀ NỘI 1972 · PHẦN 1', l2: 'B-52 ĐẾN THỦ ĐÔ' }, { mood: 'lose', hosts: false }),
];
