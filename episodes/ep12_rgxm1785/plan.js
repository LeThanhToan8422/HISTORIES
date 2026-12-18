// Scene plan ep12_rgxm1785 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '12', epLabel: 'TRẬN 12 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'nguyenhue', label: 'NGUYỄN HUỆ · TÂY SƠN', col: '#f2c14e' }, R: { cast: 'chieutang', label: 'CHIÊU TĂNG · QUÂN XIÊM', col: '#e59a8a' } },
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
const POINTS = { QN: { x: 800, y: 280, t: 'QUY NHƠN' }, XM: { x: 110, y: 430, t: 'XIÊM' }, GD: { x: 420, y: 930, t: 'GIA ĐỊNH' }, TT: { x: 330, y: 780, t: 'TRÀ TÂN' }, MT: { x: 560, y: 850, t: 'MỸ THO' }, RG: { x: 720, y: 720, t: 'RẠCH GẦM – XOÀI MÚT' } };
const CAM = { z: [1.04, 1.12], shake: 4, pulse: { every: 0.4, amp: 0.035, from: 0 } };

export const PLAN = [
  S(1, 1, 'date', { date: '1784', kicker: 'CUỐI NĂM', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'rgxm_river', { ph: [{ at: 2, v: 0, to: 1.7 }], labels: [{ at: 2, text: 'THUYỀN CHIẾN XIÊM TIẾN TRÊN SÔNG TIỀN', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'warmap', { points: POINTS, pins: [{ at: 3, id: 'MT', col: H.gold, pulse: true, label: 'MỸ THO', size: 32 }, { at: 3, id: 'TT', col: H.red, label: 'TRÀ TÂN', size: 32 }], labels: [{ at: 3, text: 'HÀNG TRĂM CHIẾN THUYỀN TIẾN SÁT MỸ THO', y: 92, size: 34, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(4, 4, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 4, text: 'TÂY SƠN BỊ DỒN', size: 48, max: 20, fill: R_ }, { at: 4, dl: 1.8, text: 'VÀO THẾ RẤT KHÓ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(5, 5, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'RẠCH GẦM', bigSize: 108, stakes: false, year: '1785', sub: 'PHẦN 1 · XIÊM TRÀN VÀO NAM BỘ', subAt: 5, ships: false }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '1771', text: 'BA ANH EM TÂY SƠN KHỞI NGHĨA', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: '1777', text: 'DIỆT CHÍNH QUYỀN CHÚA NGUYỄN', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 8, text: 'NGUYỄN ÁNH', size: 48, max: 20, fill: R_ }, { at: 8, dl: 1.8, text: 'MƯỜI LĂM TUỔI · TRỐN THOÁT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(9, 9, 'warmap', { points: POINTS, pins: [{ at: 9, id: 'GD', col: H.gold, pulse: true, label: 'GIA ĐỊNH', size: 32 }], labels: [{ at: 9, text: 'NGUYỄN ÁNH NHIỀU LẦN CHIẾM LẠI GIA ĐỊNH', y: 92, size: 34, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'events', { items: [{ at: 10, year: 'ĐẦU 1783', text: 'NGUYỄN HUỆ · NGUYỄN LỮ VÀO NAM', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(11, 11, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 11, text: 'NGUYỄN ÁNH ĐẠI BẠI', size: 48, max: 20, fill: R_ }, { at: 11, dl: 1.8, text: 'CHẠY RA ĐẢO NGOÀI KHƠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(12, 12, 'warmap', { points: POINTS, pins: [{ at: 12, id: 'XM', col: H.red, label: 'XIÊM', size: 32 }], routes: [{ at: 12, a: 'GD', b: 'XM', col: H.red, bend: 0.25, w: 14, dur: 2.2, label: 'CHÂU VĂN TIẾP', lx: 200, ly: -30 }], labels: [{ at: 12, text: 'CHÂU VĂN TIẾP SANG XIÊM CẦU VIỆN', y: 92, size: 34, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'VUA XIÊM NHẬN LỜI', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'THAM VỌNG Ở GIA ĐỊNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'events', { items: [{ at: 14, year: 'ĐẦU 1784', text: 'NGUYỄN ÁNH ĐẾN VỌNG CÁC', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(15, 15, 'events', { items: [{ at: 15, year: '25.7.1784', text: 'HẠM ĐỘI XIÊM XUẤT PHÁT TỪ VỌNG CÁC', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(16, 16, 'hero', { cast: 'chieutang', expr: 'determined', pose: 'hips', name: 'CHIÊU TĂNG · CHIÊU SƯƠNG', nameAt: 16, sub: 'TƯỚNG XIÊM ĐEM QUÂN VÀO NAM' }, { mood: 'plot' }),
  S(17, 17, 'warmap', { points: POINTS, pins: [{ at: 17, id: 'GD', col: H.gold, label: 'GIA ĐỊNH', size: 32 }], routes: [{ at: 17, a: 'XM', b: 'GD', col: H.red, bend: 0.25, w: 14, dur: 2.2, label: 'XIÊM', lx: 200, ly: -30 }], labels: [{ at: 17, text: 'RẠCH GIÁ · TRÀ ÔN · SA ĐÉC BỊ CHIẾM', y: 92, size: 34, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'banner', { icon: 'ship', glow: H.gold, lines: [{ at: 18, text: 'TRƯƠNG VĂN ĐA', size: 48, max: 20 }, { at: 18, dl: 1.8, text: 'XUỐNG LONG HỒ CHẶN ĐƯỜNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '30.11.1784', text: 'SÔNG MÂN THÍT · TÂY SƠN ĐÁNH HẠM ĐỘI XIÊM', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'CHÂU VĂN TIẾP', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'TỬ TRẬN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'THẾ TRẬN CHUNG', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'VẪN KHÔNG ĐỔI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'LÊ VĂN QUÂN THAY TIẾP', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'ĐÁNH LŨY BA LAI · TRÀ TÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'warmap', { points: POINTS, pins: [{ at: 23, id: 'TT', col: H.red, pulse: true, label: 'TRÀ TÂN', size: 32 }, { at: 23, id: 'MT', col: H.gold, label: 'MỸ THO', size: 32 }], labels: [{ at: 23, text: 'TRÀ TÂN · CĂN CỨ LỚN GẦN MỸ THO', y: 92, size: 34, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'rgxm_river', { ph: [{ at: 24, v: 0, to: 0.9 }], labels: [{ at: 24, text: 'CUỐI 1784 · MỸ THO CÒN · VÙNG TÂY ĐÃ MẤT', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'QUÂN XIÊM CƯỚP BÓC', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'GIẾT HẠI DÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 26, text: 'DÂN OÁN GIẬN', size: 48, max: 20, fill: R_ }, { at: 26, dl: 1.8, text: 'XIÊM · NGUYỄN MÂU THUẪN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'THEO SỬ TRIỀU NGUYỄN', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'ÁNH TỪNG TÍNH RÚT QUÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'events', { items: [{ at: 28, year: 'CUỐI 1784', text: 'BÁ ĐA LỘC ĐƯA HOÀNG TỬ CẢNH SANG PHÁP', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(29, 29, 'warmap', { points: POINTS, pins: [{ at: 29, id: 'QN', col: H.gold, label: 'QUY NHƠN', size: 32 }, { at: 29, id: 'GD', col: H.gold, label: 'GIA ĐỊNH', size: 32 }], routes: [{ at: 29, a: 'GD', b: 'QN', col: H.gold, bend: 0.25, w: 14, dur: 2.2, label: 'BÁO TIN', lx: 60, ly: 0 }], labels: [{ at: 29, text: 'TRƯƠNG VĂN ĐA SAI NGƯỜI VỀ QUY NHƠN BÁO TIN', y: 92, size: 34, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'hero', { cast: 'nguyenhue', expr: 'determined', pose: 'hips', name: 'NGUYỄN HUỆ', nameAt: 30, sub: 'ĐƯỢC NGUYỄN NHẠC GIAO PHẢN CÔNG' }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 31, text: 'KHÔNG THỂ Ở LẠI', size: 48, max: 20 }, { at: 31, dl: 1.8, text: 'PHƯƠNG NAM LÂU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'QUÂN TRỊNH Ở PHÍA BẮC', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'ĐE DỌA QUY NHƠN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 33, text: 'CẦN MỘT TRẬN', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'QUYẾT ĐỊNH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'endcard2', { l1: 'RẠCH GẦM 1785', l2: 'PHẦN 1 · XIÊM TRÀN VÀO NAM BỘ' }, { mood: 'lose', hosts: false }),
];
