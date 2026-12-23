// Scene plan fig01b_lcu (loạt nhân vật). Beat ids absolute; S() converts to segment-relative. SINH TỪ gen_plan.py
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '01', epLabel: 'NHÂN VẬT 01 · PHẦN 2', series: 'NHỮNG CON NGƯỜI LÀM NÊN LỊCH SỬ VIỆT NAM', theme: 'history', full: true, accent: '#c8312b',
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

export const PLAN = [
  S(1, 1, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "idle", "at": 1}], "ph": [{"at": 1, "v": 2}], "over": {"year": "1010", "text": "THUẬN THIÊN NGUYÊN NIÊN", "at": 1}}, { mood: 'serious' }),
  S(2, 2, 'fgs2', {"bg": "hoalu", "chars": [{"cast": "lycongan", "expr": "worried", "pose": "idle", "at": 2}], "ph": [{"at": 2, "v": 0}], "over": {"l1": "RỜI BỎ HOA LƯ", "l2": null, "at": 2}}, { mood: 'serious' }),
  S(3, 3, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "point", "at": 3}], "ph": [{"at": 3, "v": 2}], "over": {"title": "CHIẾU DỜI ĐÔ", "quote": ["THIÊN ĐÔ CHIẾU", "KHOẢNG HAI TRĂM CHỮ"], "at": 3}}, { mood: 'serious' }),
  S(4, 4, 'fgs2', {"bg": "hoalu", "chars": [], "ph": [{"at": 4, "v": 0}], "over": {"l1": "HOA LƯ", "l2": "KINH ĐÔ NHÀ ĐINH", "at": 4}}, { mood: 'serious' }),
  S(5, 5, 'fgs2', {"bg": "hoalu", "chars": [{"cast": "lehoan", "expr": "proud", "pose": "idle", "at": 5}], "ph": [{"at": 5, "v": 0}], "over": {"l1": "NHÀ TIỀN LÊ", "l2": "CŨNG ĐÓNG ĐÔ Ở HOA LƯ", "at": 5}}, { mood: 'serious' }),
  S(6, 6, 'fgs2', {"bg": "hoalu", "chars": [], "ph": [{"at": 6, "v": 0}], "over": {"l1": "NÚI ĐÁ HIỂM TRỞ", "l2": "DỄ PHÒNG THỦ", "at": 6}}, { mood: 'serious' }),
  S(7, 7, 'fgs2', {"bg": "hoalu", "chars": [{"cast": "lycongan", "expr": "worried", "pose": "idle", "at": 7}], "ph": [{"at": 7, "v": 0}], "over": {"l1": "ĐẤT CHẬT HẸP", "l2": "KHÓ MỞ RA KINH THÀNH LỚN", "red": true, "at": 7}}, { mood: 'worried' }),
  S(8, 8, 'fgs2', {"bg": "daila", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "point", "at": 8}], "ph": [{"at": 8, "v": 0}], "over": {"l1": "ĐỒNG BẰNG", "l2": "BÊN DÒNG SÔNG HỒNG", "at": 8}}, { mood: 'serious' }),
  S(9, 9, 'fgs2', {"bg": "daila", "chars": [], "ph": [{"at": 9, "v": 0}], "over": {"l1": "THÀNH ĐẠI LA", "l2": null, "at": 9}}, { mood: 'serious' }),
  S(10, 10, 'fgs2', {"bg": "daila", "chars": [], "ph": [{"at": 10, "v": 0}], "over": {"year": "866", "text": "CAO BIỀN ĐẮP RỘNG THÀNH ĐẠI LA", "at": 10}}, { mood: 'serious' }),
  S(11, 11, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "idle", "at": 11}], "ph": [{"at": 11, "v": 2}], "over": {"l1": "ĐẠI VIỆT SỬ KÝ TOÀN THƯ", "l2": "CHÉP LẠI TỜ CHIẾU", "s1": 44, "at": 11}}, { mood: 'serious' }),
  S(12, 12, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "point", "at": 12}], "ph": [{"at": 12, "v": 2}], "over": {"l1": "MỞ ĐẦU CHIẾU", "l2": "NHẮC CHUYỆN XƯA", "at": 12}}, { mood: 'serious' }),
  S(13, 13, 'fgs2', {"bg": "plain", "chars": [{"cast": "lycongan", "expr": "neutral", "pose": "think", "at": 13}], "over": {"l1": "NHÀ THƯƠNG · NHÀ CHU", "l2": "TỪNG DỜI ĐÔ", "at": 13}}, { mood: 'serious' }),
  S(14, 14, 'fgs2', {"bg": "plain", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "hips", "at": 14}], "over": {"l1": "MƯU NGHIỆP LỚN", "l2": "CHO ĐỜI SAU LÂU DÀI", "at": 14}}, { mood: 'serious' }),
  S(15, 15, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "sad", "pose": "idle", "at": 15}], "ph": [{"at": 15, "v": 2}], "over": {"l1": "RỒI ÔNG NÓI ĐẾN", "l2": "HIỆN TẠI", "at": 15}}, { mood: 'serious' }),
  S(16, 16, 'fgs2', {"bg": "hoalu", "chars": [{"cast": "lycongan", "expr": "sad", "pose": "slump", "at": 16}], "ph": [{"at": 16, "v": 0}], "over": {"l1": "VẬN NƯỚC NGẮN", "l2": "DÂN CHÚNG HAO TỔN", "red": true, "at": 16}}, { mood: 'worried' }),
  S(17, 17, 'fgs2', {"bg": "daila", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "idle", "at": 17}], "ph": [{"at": 17, "v": 0}], "over": {"l1": "ĐẠI LA", "l2": "KINH ĐÔ CŨ CỦA CAO VƯƠNG", "at": 17}}, { mood: 'serious' }),
  S(18, 18, 'fgs2', {"bg": "daila", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "point", "at": 18}], "ph": [{"at": 18, "v": 0}], "over": {"title": "THẾ ĐẤT ĐẠI LA", "quote": ["Ở GIỮA TRỜI ĐẤT", "RỒNG CUỘN HỔ NGỒI"], "at": 18}}, { mood: 'serious' }),
  S(19, 19, 'fgs2', {"bg": "daila", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "idle", "at": 19}], "ph": [{"at": 19, "v": 0}], "over": {"l1": "ĐẤT RỘNG BẰNG PHẲNG", "l2": "CÓ NÚI CÓ SÔNG", "at": 19}}, { mood: 'serious' }),
  S(20, 20, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "neutral", "pose": "crossed", "at": 20}], "ph": [{"at": 20, "v": 2}], "over": {"l1": "CUỐI CHIẾU", "l2": "NHÀ VUA KHÔNG RA LỆNH", "at": 20}}, { mood: 'serious' }),
  S(21, 21, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "point", "at": 21}, {"cast": "daocammoc", "expr": "neutral", "pose": "idle", "at": 21}], "ph": [{"at": 21, "v": 2}], "over": {"title": "CÂU HỎI CUỐI CHIẾU", "quote": ["CÁC KHANH", "NGHĨ THẾ NÀO?"], "at": 21}}, { mood: 'serious' }),
  S(22, 22, 'fgs2', {"bg": "fleet", "chars": [{"cast": "lycongan", "expr": "neutral", "pose": "idle", "at": 22}], "ph": [{"at": 22, "v": 0}], "over": {"year": "1010", "text": "THÁNG 7 ÂM LỊCH · RỜI HOA LƯ", "at": 22}, "small": true}, { mood: 'serious' }),
  S(23, 23, 'fgs2', {"bg": "fleet", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "idle", "at": 23}], "ph": [{"at": 23, "v": 0, "to": 1.0}], "over": {"l1": "ĐOÀN THUYỀN NGỰ", "l2": "ĐI THEO ĐƯỜNG SÔNG", "at": 23}, "small": true}, { mood: 'serious' }),
  S(24, 24, 'fgs2', {"bg": "fleet", "chars": [{"cast": "lycongan", "expr": "shock", "pose": "idle", "at": 24}], "ph": [{"at": 24, "v": 1.2, "to": 2.6}], "over": {"l1": "SỬ CHÉP", "l2": "RỒNG VÀNG HIỆN LÊN Ở THUYỀN NGỰ", "at": 24}, "small": true}, { mood: 'serious' }),
  S(25, 25, 'fgs2', {"bg": "fleet", "chars": [{"cast": "lycongan", "expr": "smug", "pose": "idle", "at": 25}], "ph": [{"at": 25, "v": 2.8}], "over": {"l1": "TƯƠNG TRUYỀN", "l2": "ĐIỀM LÀNH, KHÔNG THỂ KIỂM CHỨNG", "at": 25}, "small": true}, { mood: 'serious' }),
  S(26, 26, 'fgs2', {"bg": "fleet", "chars": [{"cast": "lycongan", "expr": "proud", "pose": "hips", "at": 26}], "ph": [{"at": 26, "v": 2.8}], "over": {"year": "THĂNG LONG", "text": "NGHĨA LÀ RỒNG BAY LÊN", "ysize": 96, "at": 26}, "small": true}, { mood: 'serious' }),
  S(27, 27, 'fgs2', {"bg": "city", "chars": [], "ph": [{"at": 27, "v": 4}], "over": {"l1": "THĂNG LONG", "l2": "TÊN KINH ĐÔ SUỐT NHIỀU THẾ KỶ", "at": 27}}, { mood: 'serious' }),
  S(28, 28, 'fgs2', {"bg": "city", "chars": [], "ph": [{"at": 28, "v": 4}], "over": {"l1": "THĂNG LONG · HÀ NỘI", "l2": "MỘT CÁI TÊN ĐẦY TỰ HÀO", "at": 28}}, { mood: 'serious' }),
  S(29, 29, 'fgs2', {"bg": "city", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "idle", "at": 29}], "ph": [{"at": 29, "v": 0, "to": 2}], "over": {"l1": "XÂY CUNG ĐIỆN", "l2": "THU 1010 – ĐẦU 1011", "at": 29}}, { mood: 'serious' }),
  S(30, 30, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "idle", "at": 30}], "ph": [{"at": 30, "v": 0}], "over": {"l1": "CHÂU CỔ PHÁP", "l2": "THÀNH PHỦ THIÊN ĐỨC", "at": 30}}, { mood: 'serious' }),
  S(31, 31, 'fgs2', {"bg": "temple", "chars": [{"cast": "vanhanh", "expr": "happy", "pose": "idle", "at": 31}], "ph": [{"at": 31, "v": 0}], "over": {"l1": "NHIỀU NGÔI CHÙA", "l2": "ĐƯỢC DỰNG Ở PHỦ THIÊN ĐỨC", "at": 31}}, { mood: 'serious' }),
  S(32, 32, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "idle", "at": 32}, {"cast": "daocammoc", "expr": "neutral", "pose": "idle", "at": 32}], "ph": [{"at": 32, "v": 2}], "over": {"l1": "CHIA LẠI ĐẤT NƯỚC", "l2": "THÀNH CÁC LỘ, CÁC PHỦ", "at": 32}}, { mood: 'serious' }),
  S(33, 33, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "neutral", "pose": "idle", "at": 33}], "ph": [{"at": 33, "v": 2}], "over": {"year": "ĐẠI CỒ VIỆT", "text": "QUỐC HIỆU NĂM 1010", "ysize": 96, "at": 33}}, { mood: 'serious' }),
  S(34, 34, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "neutral", "pose": "think", "at": 34}], "ph": [{"at": 34, "v": 2}], "over": {"l1": "TÊN ĐẠI VIỆT", "l2": "CHỈ XUẤT HIỆN VỀ SAU", "at": 34}}, { mood: 'serious' }),
  S(35, 35, 'fgs2', {"bg": "city", "chars": [], "ph": [{"at": 35, "v": 2, "to": 4}], "over": {"l1": "KINH THÀNH MỚI", "l2": "BÊN SÔNG HỒNG", "at": 35}}, { mood: 'serious' }),
  S(36, 36, 'fgs2', {"bg": "city", "chars": [{"cast": "lycongan", "expr": "proud", "pose": "hips", "at": 36}], "ph": [{"at": 36, "v": 4}]}, { mood: 'serious' }),
  S(37, 37, 'fgs2', {"bg": "city", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "hips", "at": 37}], "ph": [{"at": 37, "v": 4}], "over": {"l1": "QUYẾT ĐỊNH TÁO BẠO", "l2": "PHẢI CHỨNG MINH LÀ ĐÚNG", "at": 37}}, { mood: 'serious' }),
  S(38, 38, 'fgs2', {"bg": "city", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "idle", "at": 38}], "ph": [{"at": 38, "v": 4}], "over": {"l1": "PHẦN SAU", "l2": "LÝ CÔNG UẨN TRỊ VÌ RA SAO", "at": 38}}, { mood: 'happy' }),
];
