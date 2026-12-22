// Scene plan ep17_nt1861 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '17', epLabel: 'TRẬN 17 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'nguyentrungtruc', label: 'NGUYỄN TRUNG TRỰC', col: '#f2c14e' }, R: { cast: 'thuythuphap', label: 'THỦY THỦ TÀU HY VỌNG · PHÁP', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1861', kicker: '10 THÁNG 12', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'nt_river', { ph: [{ at: 2, v: 0, to: 0.2 }], labels: [{ at: 2, text: 'CỬA SÔNG NHẬT TẢO · VÀM CỎ ĐÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'nt_river', { ph: [{ at: 3, v: 0.2, to: 0.4 }], labels: [{ at: 3, text: 'TÀU HY VỌNG · L\'ESPÉRANCE', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'nt_river', { ph: [{ at: 4, v: 4.6, to: 5.6 }], labels: [{ at: 4, text: 'TRONG NGÀY · BIỂN LỬA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(5, 5, 'hero', { cast: 'nguyentrungtruc', expr: 'determined', pose: 'hips', name: 'NGUYỄN TRUNG TRỰC', nameAt: 5, sub: 'THỦ LĨNH NGHĨA QUÂN' }, { mood: 'plot' }),
  S(6, 6, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'NHẬT TẢO', bigSize: 116, stakes: false, year: '1861', sub: 'ĐỐT TÀU HY VỌNG', subAt: 6, ships: false }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: '2.1859', text: 'PHÁP CHIẾM THÀNH GIA ĐỊNH', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(8, 8, 'events', { items: [{ at: 8, year: '25.2.1861', text: 'ĐẠI ĐỒN CHÍ HÒA THẤT THỦ', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '4.1861', text: 'MỸ THO RƠI VÀO TAY PHÁP', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'NAM KỲ', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'LẦN LƯỢT BỊ PHÁP KIỂM SOÁT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 11, text: 'KHÔNG AI CHỊU KHUẤT PHỤC', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'wave', glow: H.gold, lines: [{ at: 12, text: 'VÙNG SÔNG NƯỚC', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'NHIỀU TOÁN NGHĨA BINH VẪN CHỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 13, text: 'TRƯƠNG ĐỊNH', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'THỦ LĨNH NGHĨA BINH GÒ CÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 14, text: 'LUI VỀ GÒ CÔNG', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'SAU KHI CHÍ HÒA THẤT THỦ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 15, text: 'NĂM 1861', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'KHOẢNG 6000 NGHĨA QUÂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 16, text: 'TRIỀU ĐÌNH HUẾ', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'PHONG CHỨC QUAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'events', { items: [{ at: 17, year: '22.6.1861', text: 'NGHĨA QUÂN ĐÁNH ĐỒN GÒ CÔNG · KHÔNG THÀNH', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 18, text: 'KHÔNG CHỊU BUÔNG CỜ', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(19, 19, 'hero', { cast: 'nguyentrungtruc', expr: 'determined', pose: 'hips', name: 'NGUYỄN TRUNG TRỰC', nameAt: 19, sub: 'NGƯỜI TRẺ DƯỚI CỜ TRƯƠNG ĐỊNH' }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 20, text: 'SINH NĂM 1838', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'GIA ĐÌNH LÀM NGHỀ CHÀI LƯỚI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 21, text: 'TỔ TIÊN GỐC BÌNH ĐỊNH', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'LỚN LÊN Ở TÂN AN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 22, text: 'NGUYỄN VĂN LỊCH', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'QUẢN LỊCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 23, text: 'THAM GIA NGHĨA BINH', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'DƯỚI QUYỀN TRƯƠNG ĐỊNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'nt_river', { ph: [{ at: 24, v: 0.2, to: 0.4 }], labels: [{ at: 24, text: 'TÀU HY VỌNG · CHẠY HƠI NƯỚC · CÓ PHÁO', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'CHỐT GIỮ', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'CỬA SÔNG NHẬT TẢO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'triple', { rows: [{ at: 26, a: { icon: 'sword', text: 'GƯƠM · GIÁO · ĐUỐC' }, b: { icon: 'cross', text: 'TÀU CÓ PHÁO' } }] }, { mood: 'scheme' }),
  S(27, 27, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 27, text: 'CẦN MỘT CÁCH ĐÁNH', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'THẬT BẤT NGỜ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 28, text: 'ĐÁNH TỪ BÊN TRONG', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(29, 29, 'triple', { rows: [{ at: 29, a: { icon: 'sword', text: 'MỘT NHÓM NGHĨA QUÂN' }, b: { icon: 'flag', text: 'GƯƠM · GIÁO · ĐUỐC' } }] }, { mood: 'scheme' }),
  S(30, 30, 'triple', { rows: [{ at: 30, a: { icon: 'scroll', text: 'CẢI TRANG DÂN THƯỜNG' }, b: { icon: 'flag', text: 'ÁP SÁT TÀU GIẶC' } }] }, { mood: 'scheme' }),
  S(31, 31, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 31, text: 'SỐ CÒN LẠI', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'MAI PHỤC TRÊN BỜ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'nt_river', { ph: [{ at: 32, v: 0, to: 1.2 }], labels: [{ at: 32, text: '10 THÁNG 12 · THUYỀN ÁP SÁT · NHẢY LÊN TÀU', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(33, 33, 'nt_river', { ph: [{ at: 33, v: 1.2, to: 2.6 }], labels: [{ at: 33, text: 'GIÁP CHIẾN TRÊN BOONG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(34, 34, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 34, text: 'PARFAIT', size: 48, max: 20, fill: R_ }, { at: 34, dl: 1.8, text: 'CHỈ HUY TÀU KHÔNG CÓ MẶT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(35, 35, 'nt_river', { ph: [{ at: 35, v: 2.6, to: 3.4 }], labels: [{ at: 35, text: 'CHÂM LỬA', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(36, 36, 'nt_river', { ph: [{ at: 36, v: 3.4, to: 4.6 }], labels: [{ at: 36, text: 'TÀU HY VỌNG BỐC CHÁY · CHÌM', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(37, 37, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 37, text: 'PHẦN LỚN THỦY THỦ', size: 48, max: 20, fill: R_ }, { at: 37, dl: 1.8, text: 'BỊ TIÊU DIỆT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(38, 38, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 38, text: 'PARFAIT TRẢ ĐŨA', size: 48, max: 20, fill: R_ }, { at: 38, dl: 1.8, text: 'ĐỐT NHÀ DÂN LÀNG NHẬT TẢO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(39, 39, 'nt_river', { ph: [{ at: 39, v: 4.6, to: 5.6 }], labels: [{ at: 39, text: 'CHIẾN CÔNG VANG DỘI KHẮP NAM KỲ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(40, 40, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 40, text: 'PHÁP VẪN Ở NAM KỲ', size: 48, max: 20, fill: R_ }, { at: 40, dl: 1.8, text: 'CHƯA RỜI ĐI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(41, 41, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 41, text: 'PHẦN SAU', size: 48, max: 20 }, { at: 41, dl: 1.8, text: 'HÒA ƯỚC 1862 · TRƯƠNG ĐỊNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(42, 42, 'endcard2', { l1: 'NHẬT TẢO · PHẦN 1', l2: 'NGỌN LỬA TRÊN SÔNG VÀM CỎ' }, { mood: 'lose', hosts: false }),
];
