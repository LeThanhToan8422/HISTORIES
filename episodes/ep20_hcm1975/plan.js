// Scene plan ep20_hcm1975 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '20', epLabel: 'TRẬN 20 · PHẦN 1', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'xetangbd', label: 'BỘ ĐỘI XE TĂNG', col: '#f2c14e' }, R: { cast: 'quansaigon', label: 'QUÂN SÀI GÒN', col: '#8fb0e8' } },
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
  S(1, 1, 'date', { date: '1974', kicker: 'NĂM 1974', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'hcm_map', { ph: [{ at: 2, v: 0, to: 1 }], labels: [{ at: 2, text: 'KẾ HOẠCH 2 NĂM · 1975 VÀ 1976', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'hcm_map', { ph: [{ at: 3, v: 1, to: 2 }], labels: [{ at: 3, text: 'THỜI CUỘC CHUYỂN NHANH HƠN DỰ TÍNH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'CHIẾN DỊCH', big: 'HỒ CHÍ MINH', bigSize: 100, stakes: false, year: '1975', sub: 'PHẦN 1 · ĐƯỜNG ĐẾN SÀI GÒN', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'hcm_map', { ph: [{ at: 5, v: 3.4, to: 4.2 }], labels: [{ at: 5, text: 'MỤC TIÊU CUỐI CÙNG: SÀI GÒN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 6, text: 'PHẦN 1', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'CON ĐƯỜNG ĐẾN SÀI GÒN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'events', { items: [{ at: 7, year: '30.9–8.10.1974', text: 'BỘ CHÍNH TRỊ HỌP · KẾ HOẠCH 2 NĂM', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(8, 8, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 8, text: 'NĂM 1975 · BƯỚC MỘT', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'TIẾN CÔNG LỚN, RỘNG KHẮP', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 9, text: 'NĂM 1976 · BƯỚC HAI', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'TỔNG CÔNG KÍCH, TỔNG KHỞI NGHĨA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 10, text: 'THỜI CƠ ĐẾN SỚM', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'GIẢI PHÓNG NGAY NĂM 1975', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'events', { items: [{ at: 11, year: '6.1.1975', text: 'TỈNH PHƯỚC LONG ĐƯỢC GIẢI PHÓNG', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 12, text: 'TỈNH ĐẦU TIÊN Ở MIỀN NAM', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'ĐƯỢC GIẢI PHÓNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 13, text: 'PHƯỚC LONG', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'PHÉP THỬ CHO NHỮNG ĐÒN LỚN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'events', { items: [{ at: 14, year: '10.3', text: 'BỘ ĐỘI TA TIẾN CÔNG BUÔN MA THUỘT', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 15, text: 'SAU HƠN 30 GIỜ', size: 48, max: 20 }, { at: 15, dl: 1.8, text: 'THỊ XÃ BỊ CHIẾM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(16, 16, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 16, text: 'HỆ THỐNG PHÒNG THỦ', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'TÂY NGUYÊN RUNG CHUYỂN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 17, text: 'QUÂN SÀI GÒN', size: 48, max: 20, fill: R_ }, { at: 17, dl: 1.8, text: 'BẮT ĐẦU RÚT LUI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(18, 18, 'events', { items: [{ at: 18, year: '26.3', text: 'BỘ ĐỘI TA VÀO HUẾ QUA CỬA NGỌ MÔN', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '29.3', text: 'TOÀN BỘ CĂN CỨ ĐÀ NẴNG VỀ TAY TA', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'TUYẾN PHÒNG THỦ PHÍA BẮC', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'KHÔNG CÒN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'hcm_map', { ph: [{ at: 21, v: 0, to: 1 }], labels: [{ at: 21, text: 'CON ĐƯỜNG VỀ SÀI GÒN MỞ RA', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 22, text: 'CÁC BỨC ĐIỆN', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'NHẤN MẠNH MỘT ĐIỀU: THỜI GIAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'events', { items: [{ at: 23, year: '1.4', text: 'TỐT HƠN CẢ LÀ BẮT ĐẦU VÀ KẾT THÚC TRONG THÁNG 4', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 24, text: 'KẾ HOẠCH 2 NĂM', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'RÚT LẠI CÒN VÀI TUẦN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'events', { items: [{ at: 25, year: '7.4', text: 'THẦN TỐC, THẦN TỐC HƠN NỮA · TÁO BẠO HƠN NỮA', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(26, 26, 'events', { items: [{ at: 26, year: 'ĐẦU THÁNG 4', text: 'LẬP BỘ CHỈ HUY CHIẾN DỊCH', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(27, 27, 'triple', { rows: [{ at: 27, a: { icon: 'flag', text: 'TƯ LỆNH: VĂN TIẾN DŨNG' }, b: { icon: 'flag', text: 'CHÍNH ỦY: PHẠM HÙNG' } }] }, { mood: 'scheme' }),
  S(28, 28, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 28, text: '9 THÁNG 4', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'THẦN TỐC · TÁO BẠO · BẤT NGỜ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'events', { items: [{ at: 29, year: '9.4', text: 'XUÂN LỘC · CỬA NGÕ PHÍA ĐÔNG SÀI GÒN', icon: 'drum', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(30, 30, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'GIỮ XUÂN LỘC ĐẾN 21 THÁNG 4', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'RỒI BỎ THỊ XÃ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'events', { items: [{ at: 31, year: '21.4', text: 'TỔNG THỐNG THIỆU TỪ CHỨC', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(32, 32, 'events', { items: [{ at: 32, year: '14.4', text: 'ĐẶT TÊN: CHIẾN DỊCH HỒ CHÍ MINH', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(33, 33, 'hcm_map', { ph: [{ at: 33, v: 1, to: 3.2 }], labels: [{ at: 33, text: 'NĂM CÁNH QUÂN TIẾN VỀ SÀI GÒN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'triple', { rows: [{ at: 34, a: { icon: 'flag', text: 'QUÂN ĐOÀN 1 · 2 · 3 · 4' }, b: { icon: 'flag', text: 'ĐOÀN 232' } }] }, { mood: 'scheme' }),
  S(35, 35, 'events', { items: [{ at: 35, year: '24.4', text: 'CÁC ĐƠN VỊ VÀO VỊ TRÍ TẬP KẾT', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(36, 36, 'endcard2', { l1: 'HỒ CHÍ MINH 1975', l2: 'PHẦN 1 · CÒN PHẦN 2' }, { mood: 'lose', hosts: false }),
];
