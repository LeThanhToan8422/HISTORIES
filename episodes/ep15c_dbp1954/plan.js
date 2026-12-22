// Scene plan ep15_dbp1954 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '15', epLabel: 'TRẬN 15 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'vonguyengiap', label: 'VÕ NGUYÊN GIÁP · VIỆT NAM', col: '#f2c14e' }, R: { cast: 'decastries', label: 'DE CASTRIES · PHÁP', col: '#9fb6e0' } },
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
  S(1, 1, 'date', { date: '1954', kicker: 'PHẦN TRƯỚC · 30 THÁNG 3', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'dbp_valley', { ph: [{ at: 2, v: 4.2, to: 4.8 }], labels: [{ at: 2, text: 'ĐỒI A1 · CHIA ĐÔI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 3, text: 'PHÍA ĐÔNG', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'THUỘC VỀ TA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 4, text: 'LÀM SAO PHÁ', size: 48, max: 20 }, { at: 4, dl: 1.8, text: 'THẾ GIẰNG CO ẤY?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'titlecard', { kicker: 'TRẬN ĐÁNH', big: 'ĐIỆN BIÊN PHỦ', bigSize: 96, stakes: false, year: '1954', sub: 'PHẦN 3 · GIẰNG CO', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'dbp_valley', { ph: [{ at: 6, v: 4.2, to: 4.8 }], labels: [{ at: 6, text: 'ĐỒI C1 · PHẢN KÍCH 3 NGÀY LIỀN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(7, 7, 'events', { items: [{ at: 7, year: '11.4', text: 'TRÊN ĐỈNH ĐỒI KHÔNG CÒN CÔNG SỰ NGUYÊN VẸN', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 8, text: 'TRUNG ĐOÀN 98 GIỮ ĐỒI', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'ĐẠI ĐỘI 811 VÀO THAY', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 9, text: 'C1 BỊ CHIA ĐÔI', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'MỖI BÊN MỘT NỬA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'dbp_valley', { ph: [{ at: 10, v: 4.2, to: 4.8 }], labels: [{ at: 10, text: 'LỰU ĐẠN · SÚNG MÁY · SÚNG PHUN LỬA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(11, 11, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 11, text: 'ĐẠI ĐỘI 811', size: 48, max: 20 }, { at: 11, dl: 1.8, text: 'GIỮ C1 20 NGÀY ĐÊM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'ĐỒI A1', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'GIẰNG CO NHIỀU TUẦN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'dbp_valley', { ph: [{ at: 13, v: 4.8, to: 5.9 }], labels: [{ at: 13, text: 'TỪ ĐẦU THÁNG 4 · ĐÀO HÀO TIẾN SÁT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 14, text: 'VÂY LẤN', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'PHỔ BIẾN TOÀN MẶT TRẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'dbp_valley', { ph: [{ at: 15, v: 4.8, to: 5.9 }], labels: [{ at: 15, text: 'CHIẾN HÀO NỐI CÁC ĐỒI · SÁT HÀNG RÀO', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'dbp_valley', { ph: [{ at: 16, v: 0.5, to: 1.6 }], labels: [{ at: 16, text: 'CUỐI THÁNG 4 · SÂN BAY TRONG TẦM KIỂM SOÁT', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'THẢ DÙ TIẾP TẾ', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'KHÓ RƠI ĐÚNG CHỖ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'QUÂN PHÁP BỊ THU HẸP', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'TRONG VÙNG NHỎ DẦN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '20.4', text: 'BẮT ĐẦU ĐÀO ĐƯỜNG HẦM DƯỚI ĐỒI A1', icon: 'dagger', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 20, text: 'ĐƯỜNG HẦM HẸP', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'MỘT NGƯỜI BÒ QUA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'events', { items: [{ at: 21, year: '5.5', text: 'ĐƯỜNG HẦM XONG SAU 15 NGÀY ĐÊM', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 22, text: 'GẦN 1 TẤN THUỐC NỔ', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'DƯỚI LÔ CỐT PHÁP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'events', { items: [{ at: 23, year: '1.5', text: 'ĐỢT TIẾN CÔNG THỨ BA BẮT ĐẦU', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '1–2.5', text: 'TA CHIẾM C1 VÀ CÁC CỨ ĐIỂM QUANH ĐỒI', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(25, 25, 'dbp_valley', { ph: [{ at: 25, v: 4.2, to: 4.8 }], labels: [{ at: 25, text: '6/5 · 20H · PHÁO BẮN DỒN DẬP PHÍA ĐÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(26, 26, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 26, text: 'LẦN ĐẦU TIÊN', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'HỎA TIỄN NHIỀU NÒNG NỔ SÚNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'dbp_valley', { ph: [{ at: 27, v: 4.2, to: 4.8 }], labels: [{ at: 27, text: '20H30 · THUỐC NỔ DƯỚI A1 NỔ TUNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(28, 28, 'banner', { icon: 'drum', glow: H.gold, lines: [{ at: 28, text: 'TÍN HIỆU', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'TỔNG CÔNG KÍCH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'events', { items: [{ at: 29, year: '7.5', text: 'ĐỒI A1 HOÀN TOÀN THUỘC VỀ TA', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(30, 30, 'dbp_valley', { ph: [{ at: 30, v: 4.2, to: 4.8 }], labels: [{ at: 30, text: 'SÁNG 7/5 · CÁC ĐỒI PHÍA ĐÔNG THẤT THỦ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(31, 31, 'dbp_valley', { ph: [{ at: 31, v: 5.0, to: 6.0 }], labels: [{ at: 31, text: 'CHIỀU 7/5 · TIẾN VÀO TRUNG TÂM TỪ 3 HƯỚNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(32, 32, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 32, text: 'DE CASTRIES', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'CÙNG BỘ THAM MƯU RA HÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 33, text: 'ĐÊM 7/5', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'HỒNG CÚM ĐẦU HÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'dbp_end', { ph: [{ at: 34, v: 0, to: 1 }], labels: [{ at: 34, text: 'THẮNG LỢI SAU 56 NGÀY ĐÊM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'events', { items: [{ at: 35, year: '8.5', text: 'HỘI NGHỊ GIƠ-NE-VƠ BÀN VỀ ĐÔNG DƯƠNG', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(36, 36, 'events', { items: [{ at: 36, year: 'THÁNG 7.1954', text: 'KÝ HIỆP ĐỊNH · TẠM CHIA Ở VĨ TUYẾN 17', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(37, 37, 'events', { items: [{ at: 37, year: '1954', text: 'TRẬN ĐÁNH QUYẾT ĐỊNH CUỘC KHÁNG CHIẾN CHỐNG PHÁP', icon: 'target', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 38, text: 'MỘT QUYẾT ĐỊNH KHÓ', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'BIẾT DỪNG LẠI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'endcard2', { l1: 'ĐIỆN BIÊN PHỦ 1954', l2: 'CHẮC THẮNG MỚI ĐÁNH' }, { mood: 'lose', hosts: false }),
];
