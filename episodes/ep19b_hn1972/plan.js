// Scene plan ep19_hn1972 (extended). Beat ids absolute; S() converts to segment-relative.
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '19', epLabel: 'TRẬN 19 · PHẦN 2', series: 'CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM', theme: 'history', accent: '#c8312b',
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
  S(1, 1, 'date', { date: '1972', kicker: 'ĐÊM 27 – 30 THÁNG 12', fleet: 'none' }, { mood: 'plot' }),
  S(2, 2, 'hn_sky', { ph: [{ at: 2, v: 0, to: 0.8 }], labels: [{ at: 2, text: 'HÀ NỘI 1972 · PHẦN HAI', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(3, 3, 'titlecard', { kicker: 'TRẬN ĐÁNH LỊCH SỬ', big: 'HÀ NỘI', bigSize: 130, stakes: false, year: '1972', sub: 'PHẦN 2 · NHỮNG ĐÊM CUỐI · PARIS', subAt: 3, ships: false }, { mood: 'plot' }),
  S(4, 4, 'hn_sky', { ph: [{ at: 4, v: 3, to: 4 }], labels: [{ at: 4, text: 'B-52 RƠI HỒ HỮU TIỆP · 27/12', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'crash', cam: CAM }),
  S(5, 5, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 5, text: 'PHẦN XÁC MÁY BAY', size: 48, max: 20 }, { at: 5, dl: 1.8, text: 'VẪN CÒN TRONG LÒNG HỒ', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(6, 6, 'events', { items: [{ at: 6, year: '27.12', text: 'PHẠM TUÂN CẤT CÁNH TỪ YÊN BÁI', icon: 'target', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(7, 7, 'banner', { icon: 'target', glow: H.gold, lines: [{ at: 7, text: 'TRÁNH TỐP F-4 CỦA MỸ', size: 48, max: 20 }, { at: 7, dl: 1.8, text: 'ÁP SÁT · PHÓNG 2 TÊN LỬA', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(8, 8, 'hn_sky', { ph: [{ at: 8, v: 4.8, to: 5.6 }], labels: [{ at: 8, text: 'MiG-21 HẠ B-52 · THEO VIỆT NAM', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(9, 9, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 9, text: 'PHÍA MỸ', size: 48, max: 20, fill: R_ }, { at: 9, dl: 1.8, text: 'KHÔNG XÁC NHẬN MiG HẠ B-52', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(10, 10, 'banner', { icon: 'flag', glow: H.gold, lines: [{ at: 10, text: 'NĂM 1980', size: 48, max: 20 }, { at: 10, dl: 1.8, text: 'BAY VÀO VŨ TRỤ ĐẦU TIÊN', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(11, 11, 'events', { items: [{ at: 11, year: '28.12', text: 'VŨ XUÂN THIỀU XUẤT KÍCH TỪ CẨM THỦY', icon: 'target', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(12, 12, 'hn_sky', { ph: [{ at: 12, v: 3, to: 4 }], labels: [{ at: 12, text: 'ĐỘI HÌNH B-52 · MỘC CHÂU, SƠN LA', y: 92, size: 36, max: 32, fill: R_ }] }, { mood: 'crash', cam: CAM }),
  S(13, 13, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 13, text: 'ĐÊM 29 THÁNG 12', size: 48, max: 20 }, { at: 13, dl: 1.8, text: 'ĐÊM CUỐI CÙNG', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(14, 14, 'hn_sky', { ph: [{ at: 14, v: 5.5, to: 7 }], labels: [{ at: 14, text: '29/12 · BÁO NHÂN DÂN · "ĐIỆN BIÊN PHỦ TRÊN KHÔNG"', y: 92, size: 36, max: 32, fill: G_ }] }, { mood: 'plot' }),
  S(15, 15, 'events', { items: [{ at: 15, year: '30.12', text: 'NIXON LỆNH NGỪNG NÉM BOM', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(16, 16, 'triple', { rows: [{ at: 16, a: { icon: 'hourglass', text: 'MỸ: 11 NGÀY NÉM BOM' }, b: { icon: 'hourglass', text: 'VIỆT NAM: 12 NGÀY ĐÊM' } }] }, { mood: 'scheme' }),
  S(17, 17, 'banner', { icon: 'hourglass', glow: H.gold, lines: [{ at: 17, text: 'NGHỈ NGÀY GIÁNG SINH', size: 48, max: 20 }, { at: 17, dl: 1.8, text: 'CÙNG TÍNH TỪ TỐI 18/12', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(18, 18, 'events', { items: [{ at: 18, year: '15–16', text: 'B-52 BỊ MẤT · SỐ LIỆU CỦA MỸ', icon: 'cross', col: R_, max: 24 }] }, { mood: 'doom' }),
  S(19, 19, 'events', { items: [{ at: 19, year: '34', text: 'B-52 BỊ BẮN RƠI · SỐ LIỆU CỦA VIỆT NAM', icon: 'target', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(20, 20, 'triple', { rows: [{ at: 20, a: { icon: 'cross', text: 'HAI CON SỐ KHÁC NHAU' }, b: { icon: 'flag', text: 'TỔN THẤT RẤT NẶNG' } }] }, { mood: 'scheme' }),
  S(21, 21, 'banner', { icon: 'cross', glow: H.red, edge: H.red, lines: [{ at: 21, text: '43 THIỆT MẠNG · 49 BỊ BẮT', size: 48, max: 20, fill: R_ }, { at: 21, dl: 1.8, text: 'PHI CÔNG VÀ TỔ BAY · SỐ LIỆU MỸ', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(22, 22, 'triple', { rows: [{ at: 22, a: { icon: 'cross', text: '1.624 DÂN THƯỜNG CHẾT' }, b: { icon: 'cross', text: 'NGUỒN KHÁC: >2.300' } }] }, { mood: 'scheme' }),
  S(23, 23, 'events', { items: [{ at: 23, year: '8.1.1973', text: 'ĐÀM PHÁN NỐI LẠI Ở PARIS', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(24, 24, 'banner', { icon: 'scroll', glow: H.gold, lines: [{ at: 24, text: 'VĂN BẢN CUỐI CÙNG', size: 48, max: 20 }, { at: 24, dl: 1.8, text: 'GẦN GIỐNG DỰ THẢO THÁNG 10', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(25, 25, 'events', { items: [{ at: 25, year: '27.1.1973', text: 'HIỆP ĐỊNH PARIS ĐƯỢC KÝ', icon: 'scroll', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(26, 26, 'triple', { rows: [{ at: 26, a: { icon: 'flag', text: 'MỸ RÚT QUÂN TRONG 60 NGÀY' }, b: { icon: 'scroll', text: 'TRAO TRẢ TÙ BINH' } }] }, { mood: 'scheme' }),
  S(27, 27, 'events', { items: [{ at: 27, year: '29.3.1973', text: 'LÍNH MỸ CUỐI CÙNG RỜI VIỆT NAM', icon: 'flag', col: G_, max: 24 }] }, { mood: 'plot' }),
  S(28, 28, 'banner', { icon: 'map', glow: H.gold, lines: [{ at: 28, text: 'QUÂN MIỀN BẮC', size: 48, max: 20 }, { at: 28, dl: 1.8, text: 'VẪN Ở LẠI MIỀN NAM', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(29, 29, 'banner', { icon: 'brain', glow: H.gold, lines: [{ at: 29, text: 'SỬ GIA CÒN TRANH LUẬN', size: 48, max: 20 }, { at: 29, dl: 1.8, text: 'B-52 CÓ BUỘC HÀ NỘI QUAY LẠI?', size: 38, max: 28, fill: G_ }] }, { mood: 'plot' }),
  S(30, 30, 'banner', { icon: 'brain', glow: H.red, edge: H.red, lines: [{ at: 30, text: 'HÀ NỘI PHỦ NHẬN', size: 48, max: 20, fill: R_ }, { at: 30, dl: 1.8, text: 'BOM LÀ LÝ DO QUAY LẠI', size: 38, max: 28, fill: R_ }] }, { mood: 'doom' }),
  S(31, 31, 'triple', { rows: [{ at: 31, a: { icon: 'flag', text: 'HAI PHÍA ĐỀU' }, b: { icon: 'flag', text: 'TUYÊN BỐ THẮNG LỢI' } }] }, { mood: 'scheme' }),
  S(32, 32, 'endcard2', { l1: 'HÀ NỘI 1972 · PHẦN 2', l2: 'NHỮNG ĐÊM CUỐI VÀ HIỆP ĐỊNH PARIS' }, { mood: 'lose', hosts: false }),
];
