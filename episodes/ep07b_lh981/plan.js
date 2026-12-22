// Scene plan ep07_lh981 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '07', epLabel: 'TRẬN 07 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'lehoan', label: 'LÊ HOÀN · ĐẠI CỒ VIỆT', col: '#f2c14e' }, R: { cast: 'haunhanbao', label: 'HẦU NHÂN BẢO · QUÂN TỐNG', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '981', kicker: 'PHẦN TRƯỚC · ĐẦU NĂM', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'HAI BÊN', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'BẮT ĐẦU GIÁP MẶT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'LÊ HOÀN', bigSize: 120, stakes: false, year: '981', sub: 'PHẦN 2 · HAI ĐẠO LẠC NHAU', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'events', { items: [{ at: 4, year: 'THÁNG 1', text: 'QUÂN TỐNG VÀO CỬA BẠCH ĐẰNG', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(5, 5, 'lh_river', { ph: [{ at: 5, v: 0.3, to: 1.2 }], labels: [{ at: 5, text: 'QUÂN TA RA CHẶN ĐÁNH TRÊN SÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(6, 6, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 6, text: 'CÁC SÁCH CHÉP', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'KẾT QUẢ KHÔNG GIỐNG NHAU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'SỬ TỐNG', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'GHI THU 200 CHIẾN THUYỀN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 8, text: 'TRẬN NÀY', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'CHƯA QUYẾT ĐỊNH CUỘC CHIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 9, text: 'LÊ HOÀN KHÔNG', size: 48, max: 20 }, { at: 9, dl: 1.8, text: 'DỐC HẾT QUÂN ĂN THUA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(10, 10, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 10, text: 'LUI QUÂN · GIỮ LỰC LƯỢNG', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'TÌM CÁCH ĐÁNH KHÁC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'triple', { rows: [{ at: 11, a: { icon: 'sword', text: 'QUÂN TỐNG ĐÔNG' }, b: { icon: 'cross', text: 'BỊ CHIA NHIỀU ĐẠO' } }] }, { mood: 'scheme' }),
  S(12, 12, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 12, text: 'HẦU NHÂN BẢO · TỔNG CHỈ HUY', size: 48, max: 20, fill: R_ }, { at: 12, dl: 1.8, text: 'TÔN TOÀN HƯNG · PHÓ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(13, 13, 'banner', { icon: 'sword', glow: H.red, edge: H.red, lines: [{ at: 13, text: 'ĐẠO BỘ TÔN TOÀN HƯNG', size: 48, max: 20, fill: R_ }, { at: 13, dl: 1.8, text: 'BỊ CHẶN TRÊN ĐƯỜNG TIẾN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'THEO SỬ CŨ', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'KHÔNG LIÊN LẠC ĐƯỢC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'banner', { icon: 'ship', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'THỦY QUÂN BẠCH ĐẰNG', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'KHÔNG PHỐI HỢP ĐƯỢC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'HAI ĐẠO TỐNG', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'BỊ TÁCH NHAU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'lh_valley', { ph: [{ at: 17, v: 0.2, to: 3.3 }], labels: [{ at: 17, text: 'QUẤY RỐI · CHẶN ĐƯỜNG · CẦM CHÂN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(18, 18, 'events', { items: [{ at: 18, year: 'THÁNG 2 → THÁNG 4', text: 'HƠN HAI THÁNG GIẰNG CO', icon: 'hourglass', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(19, 19, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 19, text: 'ĐƯỜNG TIẾN CỦA TỪNG ĐẠO', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'CHƯA THỐNG NHẤT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'lh_valley', { ph: [{ at: 20, v: 0.2, to: 3.3 }], labels: [{ at: 20, text: 'SỬ CŨ · LẠNG SƠN → VÙNG CHI LĂNG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 21, text: 'NGHIÊN CỨU MỚI', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'ĐƯỜNG VEN BIỂN QUẢNG NINH', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'lh_river', { ph: [{ at: 22, v: 2.7, to: 4.6 }], labels: [{ at: 22, text: 'SÔNG NGÒI CHẰNG CHỊT · QUÂN TA THUỘC TỪNG BẾN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 23, text: 'ĐẠO BỘ TÔN TOÀN HƯNG', size: 48, max: 20, fill: R_ }, { at: 23, dl: 1.8, text: 'BỊ QUÂN TA CHẶN ĐÁNH TRÊN ĐƯỜNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(24, 24, 'events', { items: [{ at: 24, year: 'TÂY KẾT', text: 'TRẦN KHÂM TỘ · BÊN SÔNG HỒNG · KHOÁI CHÂU', icon: 'ship', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(25, 25, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'ĐI CÀNG SÂU', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'CÀNG XA CÁC ĐẠO KIA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 26, text: 'CÁC ĐẠO TỐNG TẢN RA', size: 48, max: 20 }, { at: 26, dl: 1.8, text: 'KHÓ CHI VIỆN CHO NHAU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 27, text: 'THỜI CƠ', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'CHO LÊ HOÀN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 28, text: 'KHÔNG ĐUỔI', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'THEO TỪNG ĐẠO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 29, text: 'CHỜ DỊP ĐÁNH', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'VÀO CHỖ YẾU NHẤT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 30, text: 'PHẠM CỰ LẠNG', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'ĐẠI TƯỚNG GIÚP VUA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'lh_river', { ph: [{ at: 31, v: 2.7, to: 4.6 }], labels: [{ at: 31, text: 'QUÂN TA QUEN ĐẤT · QUEN SÔNG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 32, text: 'QUÂN TỐNG', size: 48, max: 20, fill: R_ }, { at: 32, dl: 1.8, text: 'GIỮA ĐẤT LẠ · CÁC ĐẠO XA NHAU', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(33, 33, 'events', { items: [{ at: 33, year: 'CUỐI THÁNG 4', text: 'CUỘC CHIẾN BƯỚC VÀO NHỮNG NGÀY CUỐI', icon: 'hourglass', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(34, 34, 'endcard2', { l1: 'LÊ HOÀN 981', l2: 'PHẦN 2 · HAI ĐẠO LẠC NHAU' }, { mood: 'lose', hosts: false }),
];
