// Scene plan ep14_cg1873 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '14', epLabel: 'TRẬN 14 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'hoangtavien', label: 'HOÀNG TÁ VIÊM', col: '#f2c14e' }, R: { cast: 'garnier', label: 'FRANCIS GARNIER · PHÁP', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1873', kicker: 'PHẦN TRƯỚC · 20 THÁNG 11', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'ĐỒNG BẰNG SÔNG HỒNG', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'CHƯA NẰM TRONG TAY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'CẦU GIẤY', bigSize: 116, stakes: false, year: '1873', sub: 'PHẦN 2 · ĐỒNG BẰNG THẤT THỦ', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'dagger', glow: H.red, edge: H.red, lines: [{ at: 4, text: 'GIAO CHO SĨ QUAN TRẺ', size: 48, max: 20, fill: R_ }, { at: 4, dl: 1.8, text: 'PHÁO THUYỀN · LÍNH ÍT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'events', { items: [{ at: 5, year: '24.11', text: 'HƯNG YÊN NỘP THÀNH', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '26.11', text: 'THÀNH PHỦ LÝ BỊ CHIẾM', icon: 'flag', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(7, 7, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'PHÁP LEO TƯỜNG', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'QUÂN GIỮ THÀNH BỎ CHẠY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'ĐẦU THÁNG 12', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'TIẾN ĐẾN HẢI DƯƠNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'events', { items: [{ at: 9, year: '4.12', text: 'HẢI DƯƠNG THẤT THỦ BUỔI SÁNG', icon: 'target', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(10, 10, 'events', { items: [{ at: 10, year: '5.12', text: 'NINH BÌNH THẤT THỦ', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(11, 11, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'THƯ CỦA GIÁO SĨ', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'VỀ NAM ĐỊNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'GÁC KẾ HOẠCH SƠN TÂY', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'XUỐNG NAM ĐỊNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'events', { items: [{ at: 13, year: '10.12', text: 'PHÁO THUYỀN BẮN THÀNH NAM ĐỊNH', icon: 'drum', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(14, 14, 'events', { items: [{ at: 14, year: '11.12', text: 'NAM ĐỊNH THẤT THỦ', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(15, 15, 'triple', { rows: [{ at: 15, a: { icon: 'hourglass', text: 'KHOẢNG BA TUẦN' }, b: { icon: 'flag', text: 'NHIỀU THÀNH THẤT THỦ' } }] }, { mood: 'scheme' }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'QUÂN ÍT · DÀN MỎNG', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'VỊ TRÍ MONG MANH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 17, text: 'TRIỀU ĐÌNH HUẾ', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'TÌM NGƯỜI CHỐNG GIỮ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'hero', { cast: 'hoangtavien', expr: 'determined', pose: 'hips', name: 'HOÀNG TÁ VIÊM', nameAt: 18, sub: 'TIẾT CHẾ QUÂN VỤ BẮC KỲ · HOÀNG KẾ VIÊM' }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 19, text: 'QUÊ QUẢNG BÌNH', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'CON RỂ VUA MINH MẠNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'events', { items: [{ at: 20, year: '1870', text: 'CHỈ HUY QUÂN VÙNG BIÊN GIỚI PHÍA BẮC', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 21, text: 'THU PHỤC', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'LƯU VĨNH PHÚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 22, text: 'LƯU VĨNH PHÚC', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'NGƯỜI HOA · SINH 1837', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 23, text: 'TỪNG THEO TÀN QUÂN', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'THÁI BÌNH THIÊN QUỐC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'events', { items: [{ at: 24, year: '1865', text: 'SANG ĐẠI NAM · KHOẢNG 200 NGƯỜI', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 25, text: 'DƯỚI LÁ CỜ ĐEN', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'QUÂN CỜ ĐEN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 26, text: 'TRIỀU NGUYỄN DÙNG', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'ĐÁNH QUÂN CỜ VÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 27, text: 'SƠN TÂY · LÀO CAI', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'KIỂM SOÁT SÔNG HỒNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'SỬ GIA VIỆT NAM', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'PHÊ PHÁN CƯỚP BÓC DÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 29, text: 'TRƯỚC QUÂN PHÁP', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'CÓ CHUNG MỤC TIÊU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'SÀI GÒN · DUPRÉ', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'LO NGẠI THIẾU TIẾP VIỆN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'events', { items: [{ at: 31, year: '19.12', text: 'SỨ THẦN HUẾ ĐẾN HÀ NỘI', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'GARNIER HỦY ĐÁNH', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'SƠN TÂY · HƯU CHIẾN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'cg_wall', { ph: [{ at: 33, v: 1.7, to: 3.0 }], labels: [{ at: 33, text: 'QUÂN TA VÀ CỜ ĐEN TIẾN GẦN HÀ NỘI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(34, 34, 'endcard2', { l1: 'CẦU GIẤY 1873', l2: 'PHẦN 2 · ĐỒNG BẰNG THẤT THỦ' }, { mood: 'lose', hosts: false }),
];
