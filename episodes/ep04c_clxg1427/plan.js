// Scene plan ep04_clxg1427 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '04', epLabel: 'TRẬN 04 · PHẦN 3', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
  hosts: { L: { cast: 'leloi', label: 'LÊ LỢI · LAM SƠN', col: '#f2c14e' }, R: { cast: 'lieuthang', label: 'LIỄU THĂNG · NHÀ MINH', col: '#e59a8a' } },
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
  S(1, 1, 'date', { date: '1427', kicker: 'PHẦN TRƯỚC · TÀN QUÂN VỀ XƯƠNG GIANG', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'banner', { icon: 'map', glow: H.red, edge: H.red, lines: [{ at: 2, text: 'CHỖ DỰA CUỐI CÙNG', size: 48, max: 20, fill: R_ }, { at: 2, dl: 1.8, text: 'CỦA QUÂN MINH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(3, 3, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 3, text: 'THÀNH ẤY', size: 48, max: 20 }, { at: 3, dl: 1.8, text: 'ĐÃ KHÔNG CÒN LÀ CỦA HỌ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(4, 4, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'XƯƠNG GIANG', bigSize: 96, stakes: false, year: '1427', sub: 'PHẦN 3 · KẾT CỤC', subAt: 4, ships: false }, { mood: 'plot' }),
  S(5, 5, 'valley', { ph: [{ at: 5, v: 3.3, to: 4.2 }], labels: [{ at: 5, text: 'THÔI TỤ · HOÀNG PHÚC ĐẾN XƯƠNG GIANG', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'doom' }),
  S(6, 6, 'banner', { icon: 'stake', glow: H.gold, lines: [{ at: 6, text: 'ĐÔNG QUAN BỊ VÂY CHẶT', size: 48, max: 20 }, { at: 6, dl: 1.8, text: 'KHÔNG THỂ RA CỨU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 7, text: 'CHẶN CÁC ẢI PHÍA SAU', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'CẮT LƯƠNG · CẮT ĐƯỜNG RÚT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'valley', { ph: [{ at: 8, v: 3.3, to: 4.2 }], labels: [{ at: 8, text: 'VÂY BỐN MẶT · SIẾT VÒNG VÂY', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'GIẢ VỜ XIN HÒA', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'MONG CHẠY THOÁT', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 10, text: 'LÊ LỢI', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'KHÔNG CHẤP NHẬN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'events', { items: [{ at: 11, year: '15.10 ÂM LỊCH · 3.11', text: 'NGHĨA QUÂN TỔNG TIẾN CÔNG', icon: 'drum', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(12, 12, 'valley', { ph: [{ at: 12, v: 4.2, to: 5.0 }], labels: [{ at: 12, text: 'QUÂN MINH TAN VỠ · XƯƠNG GIANG', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'banner', { icon: 'cross', glow: H.gold, lines: [{ at: 13, text: 'HƠN 5 VẠN BỊ GIẾT', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'HÀNG VẠN BỊ BẮT · THEO SỬ CŨ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 14, text: 'THÔI TỤ LÊ GỐI DÂNG TỜ TẠ TỘI', size: 48, max: 20 }, { at: 14, dl: 1.8, text: 'HOÀNG PHÚC TRÓI TAY XIN HÀNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 15, text: 'MỘC THẠNH', size: 48, max: 20, fill: R_ }, { at: 15, dl: 1.8, text: 'CHỜ XEM THẮNG HAY THUA', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(16, 16, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 16, text: 'LÊ LỢI ĐOÁN TRƯỚC', size: 48, max: 20 }, { at: 16, dl: 1.8, text: 'CỨ MAI PHỤC · CHƯA GIAO CHIẾN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(17, 17, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 17, text: 'TÙ BINH · ẤN TÍN', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'SẮC THƯ CỦA LIỄU THĂNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 18, text: 'MỘC THẠNH KINH HOÀNG', size: 48, max: 20, fill: R_ }, { at: 18, dl: 1.8, text: 'RA LỆNH RÚT QUÂN', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(19, 19, 'banner', { icon: 'dagger', glow: H.gold, lines: [{ at: 19, text: 'PHẠM VĂN XẢO · TRỊNH KHẢ', size: 48, max: 20 }, { at: 19, dl: 1.8, text: 'TRUY KÍCH · LÃNH CÂU · ĐAN XÁ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(20, 20, 'banner', { icon: 'flag', glow: H.red, edge: H.red, lines: [{ at: 20, text: 'MỘT NGƯỜI MỘT NGỰA', size: 48, max: 20, fill: R_ }, { at: 20, dl: 1.8, text: 'CHẠY VỀ VÂN NAM', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(21, 21, 'banner', { icon: 'stake', glow: H.red, edge: H.red, lines: [{ at: 21, text: 'VƯƠNG THÔNG', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'KHÔNG CÒN HY VỌNG', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'banner', { icon: 'hourglass', glow: H.red, edge: H.red, lines: [{ at: 22, text: 'KHÔNG THỂ THẮNG', size: 48, max: 20, fill: R_ }, { at: 22, dl: 1.8, text: 'KHÔNG THỂ GIỮ THÀNH', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(23, 23, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 23, text: 'THƯ XIN CẦU HÒA', size: 48, max: 20 }, { at: 23, dl: 1.8, text: 'XIN MỞ ĐƯỜNG VỀ NƯỚC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 24, text: 'LÊ LỢI ĐỒNG Ý', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'THEO SỬ CŨ · TRÁNH ĐỔ MÁU', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 25, text: 'HOÀNG PHÚC', size: 48, max: 20 }, { at: 25, dl: 1.8, text: 'ĐƯỢC ĐƯA ĐẾN ĐÔNG QUAN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(26, 26, 'date', { date: '10.12.1427', kicker: 'HỘI THỀ ĐÔNG QUAN', fleet: 'none' }, { mood: 'plot' }),
  S(27, 27, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 27, text: 'QUÂN MINH RÚT KHỎI THÀNH TRÌ', size: 48, max: 20 }, { at: 27, dl: 1.8, text: 'TRỞ VỀ PHƯƠNG BẮC', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'scroll', glow: H.red, edge: H.red, lines: [{ at: 28, text: 'VƯƠNG THÔNG RÚT QUÂN', size: 48, max: 20, fill: R_ }, { at: 28, dl: 1.8, text: 'CHƯA ĐƯỢC TRIỀU MINH CHO PHÉP', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(29, 29, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 29, text: 'BÌNH NGÔ ĐẠI CÁO', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'NGUYỄN TRÃI TỔNG KẾT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 30, text: 'ĐÁNH MỘT TRẬN · SẠCH KHÔNG KÌNH NGẠC', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(31, 31, 'banner', { icon: 'sword', glow: H.gold, lines: [{ at: 31, text: 'ĐÁNH HAI TRẬN · TAN TÁC CHIM MUÔNG', size: 48, max: 20 }] }, { mood: 'plot' }),
  S(32, 32, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 32, text: 'CHƯA ĐẦY 1 THÁNG', size: 48, max: 20 }, { at: 32, dl: 1.8, text: 'VIỆN BINH GẦN NHƯ BỊ DIỆT', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(33, 33, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 33, text: 'CUỘC CHIẾN MƯỜI NĂM', size: 48, max: 20 }, { at: 33, dl: 1.8, text: '1418 · LAM SƠN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(34, 34, 'events', { items: [{ at: 34, year: '1428', text: 'LÊ LỢI LÊN NGÔI · LẬP NHÀ HẬU LÊ', icon: 'crown', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(35, 35, 'endcard2', { l1: 'CHI LĂNG · XƯƠNG GIANG 1427', l2: 'CHIẾN THẮNG QUYẾT ĐỊNH' }, { mood: 'lose', hosts: false }),
];
