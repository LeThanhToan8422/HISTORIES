// Scene plan ep01_bd1288 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '01', epLabel: 'TRẬN 01 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'hungdao', label: 'TRẦN HƯNG ĐẠO', col: '#f2c14e' }, R: { cast: 'omanhi', label: 'Ô MÃ NHI · NGUYÊN MÔNG', col: '#8fb0e0' } },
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
  S(1, 1, 'date', { date: '1288', kicker: 'PHẦN TRƯỚC · SAU BẠCH ĐẰNG', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'march', { ph: [{ at: 2, v: 2, to: 3 }], labels: [{ at: 2, text: 'QUÂN BỘ THOÁT HOAN · ĐƯỜNG LẠNG SƠN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 3, text: 'CHIẾN THẮNG ẤY', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'ĐỂ LẠI ĐIỀU GÌ?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'BẠCH ĐẰNG', bigSize: 110, stakes: false, year: '1288', sub: 'PHẦN 3 · SAU KHI NƯỚC RÚT', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'march', { ph: [{ at: 5, v: 3, to: 4 }], labels: [{ at: 5, text: 'ẢI NỘI BÀNG · QUÂN TRẦN PHỤC KÍCH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 6, text: 'QUÂN BỘ THIỆT HẠI NẶNG', size: 48, max: 20, fill: R_ }, { at: 6, dl: 1.8, text: 'A BÁT XÍCH TRÚNG TÊN ĐỘC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(7, 7, 'events', { items: [{ at: 7, year: '19.4.1288', text: 'THOÁT HOAN VỀ ĐẾN TƯ MINH', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'ĐẠO QUÂN TAN RÃ', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'CHỈ CÒN TÀN QUÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'THEO NGUYÊN SỬ', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'DỊCH BỆNH HOÀNH HÀNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 10, text: 'TIN DỮ', size: 48, max: 20, fill: R_ }, { at: 10, dl: 1.8, text: 'VỀ TRIỀU NGUYÊN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'crown', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'HỐT TẤT LIỆT', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'GIẬN DỮ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'events', { items: [{ at: 12, year: 'DƯƠNG CHÂU', text: 'THOÁT HOAN BỊ ĐÀY', icon: 'dagger', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(13, 13, 'date', { date: '1289', kicker: 'TRAO TRẢ TÙ BINH', fleet: 'none' }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 14, text: 'ĐẠI VIỆT TRẢ', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'MỘT SỐ TÙ BINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'HỐT TẤT LIỆT', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'ĐÒI LẠI Ô MÃ NHI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 16, text: 'TOÀN THƯ', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'TRIỀU TRẦN ĐƯA VỀ NƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'naval', { ph: [{ at: 17, v: 1, to: 2 }], labels: [{ at: 17, text: 'CHIẾC THUYỀN CHỞ Ô MÃ NHI BỊ ĐÁNH CHÌM', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(18, 18, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'TOÀN THƯ: KẾ CỦA', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'TRẦN HƯNG ĐẠO', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'SỬ LIỆU KHÔNG', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'HOÀN TOÀN THỐNG NHẤT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 20, text: 'NÊN TA NÓI', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'THẬN TRỌNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'Ô MÃ NHI', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'KHÔNG BAO GIỜ TRỞ VỀ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'target', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'HỐT TẤT LIỆT', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'VẪN MUỐN KHUẤT PHỤC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'events', { items: [{ at: 23, year: '1292', text: 'SỨ ĐOÀN TRƯƠNG LẬP ĐẠO ĐẾN ĐẠI VIỆT', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(24, 24, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 24, text: 'NHÂN TÔNG', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'KHÔNG SANG TRUNG QUỐC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 25, text: 'GỬI TƯỢNG VÀNG', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'KÈM LỜI TẠ LỖI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'CHIẾN DỊCH THỨ TƯ', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'BÀN KẾ VỚI TRẦN ÍCH TẮC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'events', { items: [{ at: 27, year: '1294', text: 'HỐT TẤT LIỆT QUA ĐỜI', icon: 'hourglass', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 28, text: 'THIẾT MỘC NHĨ', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'CHẤM DỨT CHIẾN TRANH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 29, text: 'QUAN HỆ', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'TRIỀU CỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 30, text: 'CÁCH HAI BÊN CHỌN', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'ĐỂ GIỮ HÒA BÌNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'victory', { ph: [{ at: 31, v: 0, to: 1 }], labels: [{ at: 31, text: 'BẠCH ĐẰNG 1288 · TIÊU BIỂU', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'invasions', { ph: [{ at: 32, v: 0, to: 1 }], labels: [{ at: 32, text: 'BA LẦN KHÁNG CHIẾN CHỐNG NGUYÊN MÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 33, text: 'THƠ VIẾT VỀ', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'DÒNG SÔNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 34, text: 'TRẦN MINH TÔNG · PHẠM SƯ MẠNH', size: 48, max: 20 }, { at: 34, dl: 1.8, text: 'NGUYỄN TRÃI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(35, 35, 'stakes', { ph: [{ at: 35, v: 0, to: 1 }], labels: [{ at: 35, text: 'BÃI CỌC Ở CỬA SÔNG · KHẢO CỔ', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 36, text: 'BÃI CỌC CHÍNH', size: 48, max: 20 }, { at: 36, dl: 1.8, text: 'VẪN ĐƯỢC NGHIÊN CỨU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'events', { items: [{ at: 37, year: '1300', text: 'TRẦN HƯNG ĐẠO MẤT', icon: 'hourglass', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 38, text: 'HỎA TÁNG · CHÔN KÍN', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'VƯỜN AN LẠC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'hero', { cast: 'hungdao', expr: 'determined', pose: 'hips', name: 'ĐỨC THÁNH TRẦN', nameAt: 39, sub: 'NGƯỜI VIỆT TÔN THỜ' }, { mood: 'plot' }),
  S(40, 40, 'endcard2', { l1: 'BẠCH ĐẰNG 1288', l2: 'MỘT DÒNG SÔNG · MỘT CÁI TÊN' }, { mood: 'lose', hosts: false }),
];
