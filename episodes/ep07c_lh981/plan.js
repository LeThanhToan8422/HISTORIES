// Scene plan ep07_lh981 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '07', epLabel: 'TRẬN 07 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '981', kicker: 'PHẦN TRƯỚC · CUỐI THÁNG 4', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'events', { items: [{ at: 2, year: 'CUỐI THÁNG 4', text: 'LÊ HOÀN RA TAY', icon: 'sword', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'LÊ HOÀN', bigSize: 120, stakes: false, year: '981', sub: 'PHẦN 3 · ĐẠI PHÁ', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 4, text: 'CUỘC GIẰNG CO', size: 48, max: 20 }, { at: 4, dl: 1.8, text: 'HƠN HAI THÁNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(5, 5, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 5, text: 'KẾ TRÁ HÀNG', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'DỤ HẦU NHÂN BẢO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'lh_valley', { ph: [{ at: 6, v: 0.2, to: 3.3 }], labels: [{ at: 6, text: 'TIẾN VÀO TRẬN ĐỊA ĐÃ CHUẨN BỊ SẴN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(7, 7, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 7, text: 'HẦU NHÂN BẢO', size: 48, max: 20, fill: R_ }, { at: 7, dl: 1.8, text: 'BỊ GIẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(8, 8, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 8, text: 'NƠI NGÃ XUỐNG', size: 48, max: 20 }, { at: 8, dl: 1.8, text: 'CÁC SÁCH CHÉP KHÁC NHAU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'events', { items: [{ at: 9, year: 'TOÀN THƯ', text: 'SÔNG CHI LĂNG', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(10, 10, 'events', { items: [{ at: 10, year: 'VIỆT SỬ LƯỢC', text: 'THÀNH BÌNH LỖ', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(11, 11, 'events', { items: [{ at: 11, year: 'NGHIÊN CỨU MỚI', text: 'SÔNG BẠCH ĐẰNG', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(12, 12, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 12, text: 'CÁC SÁCH ĐỀU CHÉP', size: 48, max: 20 }, { at: 12, dl: 1.8, text: 'CHẾT VÌ KẾ DỤ CỦA LÊ HOÀN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(13, 13, 'events', { items: [{ at: 13, year: '28.4.981', text: 'NGÀY QUYẾT CHIẾN THEO NGHIÊN CỨU', icon: 'scroll', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(14, 14, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 14, text: 'MẤT CHỦ TƯỚNG', size: 48, max: 20, fill: R_ }, { at: 14, dl: 1.8, text: 'QUÂN TỐNG MẤT CHỖ DỰA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(15, 15, 'lh_river', { ph: [{ at: 15, v: 2.7, to: 4.6 }], labels: [{ at: 15, text: 'LƯU TRỪNG THÁO CHẠY RA BIỂN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(16, 16, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 16, text: 'TÔN TOÀN HƯNG', size: 48, max: 20, fill: R_ }, { at: 16, dl: 1.8, text: 'CŨNG BỎ CHẠY', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(17, 17, 'events', { items: [{ at: 17, year: 'TÂY KẾT', text: 'ĐẠO TRẦN KHÂM TỘ VỘI RÚT LUI', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(18, 18, 'lh_valley', { ph: [{ at: 18, v: 3.3, to: 5.6 }], labels: [{ at: 18, text: 'QUÂN TA ĐUỔI THEO · ĐÁNH TAN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(19, 19, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 19, text: 'QUÁ NỬA', size: 48, max: 20, fill: R_ }, { at: 19, dl: 1.8, text: 'SỐ QUÂN ĐẠO NÀY BỊ DIỆT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(20, 20, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 20, text: 'QUÁCH QUÂN BIỆN', size: 48, max: 20 }, { at: 20, dl: 1.8, text: 'TRIỆU PHỤNG HUÂN BỊ BẮT SỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(21, 21, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 21, text: 'ĐƯA VỀ', size: 48, max: 20 }, { at: 21, dl: 1.8, text: 'HOA LƯ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(22, 22, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 22, text: 'NƠI BẮT QUÁCH QUÂN BIỆN', size: 48, max: 20 }, { at: 22, dl: 1.8, text: 'SÁCH GHI KHÁC NHAU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(23, 23, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 23, text: 'THƯƠNG VONG TOÀN CUỘC', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'SỬ LIỆU KHÔNG NÊU CHÍNH XÁC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'lh_victory', { ph: [{ at: 24, v: 0, to: 1 }], labels: [{ at: 24, text: 'TỐNG THẤT BẠI HOÀN TOÀN', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 25, text: 'TRONG NƯỚC TỐNG', size: 48, max: 20, fill: R_ }, { at: 25, dl: 1.8, text: 'CÁC TƯỚNG PHẢI TRẢ GIÁ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(26, 26, 'events', { items: [{ at: 26, year: 'UNG CHÂU', text: 'LƯU TRỪNG · GIẢ THỰC BỊ XỬ TỘI', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(27, 27, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 27, text: 'TÔN TOÀN HƯNG', size: 48, max: 20, fill: R_ }, { at: 27, dl: 1.8, text: 'BỊ GIAM RỒI XỬ TỘI CHẾT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(28, 28, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'TRẦN KHÂM TỘ', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'BỊ KHIỂN TRÁCH · GIÁNG CHỨC', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 29, text: 'LÊ HOÀN', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'XỬ LÝ KHÉO LÉO', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 30, text: 'GIỮ HAI TƯỚNG TỐNG', size: 48, max: 20 }, { at: 30, dl: 1.8, text: 'NHIỀU NĂM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(31, 31, 'events', { items: [{ at: 31, year: '986', text: 'TRẢ QUÁCH QUÂN BIỆN · TRIỆU PHỤNG HUÂN', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 32, text: 'TỐNG THÁI TÔNG', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'CÔNG NHẬN LÊ HOÀN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 33, text: 'HAI NƯỚC GIAO HẢO', size: 48, max: 20 }, { at: 33, dl: 1.8, text: 'THEO LỆ TRIỀU CỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'events', { items: [{ at: 34, year: '990', text: 'SỨ TỐNG SANG GIA PHONG', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(35, 35, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 35, text: 'LÊ HOÀN TIẾP SỨ SƠ SÀI', size: 48, max: 20 }, { at: 35, dl: 1.8, text: 'KHÔNG HÀNH LỄ NHẬN CHẾ THƯ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(36, 36, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 36, text: 'THƯ TỪ GIAO NHẬN', size: 48, max: 20 }, { at: 36, dl: 1.8, text: 'TẠI BIÊN GIỚI', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(37, 37, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 37, text: 'GIỮ VỮNG', size: 48, max: 20 }, { at: 37, dl: 1.8, text: 'NỀN ĐỘC LẬP NHÀ ĐINH DỰNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(38, 38, 'banner', { icon: 'crown', glow: H.gold, lines: [{ at: 38, text: 'NƯỚC NHỎ · ĐANG RỐI REN', size: 48, max: 20 }, { at: 38, dl: 1.8, text: 'VẪN ĐỨNG VỮNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(39, 39, 'lh_river', { ph: [{ at: 39, v: 0.3, to: 1.2 }], labels: [{ at: 39, text: 'SÔNG NGÒI · CỌC · CHIA CẮT ĐỊCH', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(40, 40, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 40, text: 'THẾ TỰ CHỦ', size: 48, max: 20 }, { at: 40, dl: 1.8, text: 'VỚI NHÀ TỐNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(41, 41, 'triple', { rows: [{ at: 41, a: { icon: 'ship', text: '938 NGÔ QUYỀN' }, b: { icon: 'flag', text: '981 LÊ HOÀN' } }] }, { mood: 'scheme' }),
  S(42, 42, 'endcard2', { l1: 'LÊ HOÀN 981', l2: 'ĐẠI PHÁ QUÂN TỐNG' }, { mood: 'lose', hosts: false }),
];
