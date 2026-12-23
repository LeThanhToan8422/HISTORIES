// Scene plan fig01_lcu (loạt nhân vật). Beat ids absolute; S() converts to segment-relative. SINH TỪ gen_plan.py
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '01', epLabel: 'NHÂN VẬT 01 · PHẦN 1', series: 'NHỮNG CON NGƯỜI LÀM NÊN LỊCH SỬ VIỆT NAM', theme: 'history', full: true, accent: '#c8312b',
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
  S(1, 1, 'fgs2', {"bg": "hall", "chars": [], "ph": [{"at": 1, "v": 0}], "over": {"year": "1009", "text": "ĐẠI CỒ VIỆT · NGÔI VUA ĐỔI CHỦ", "at": 1}}, { mood: 'serious' }),
  S(2, 2, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan_tre", "expr": "neutral", "pose": "idle", "at": 2}], "ph": [{"at": 2, "v": 0}], "over": {"l1": "KHÔNG SINH RA", "l2": "TRONG CUNG ĐIỆN", "at": 2}}, { mood: 'serious' }),
  S(3, 3, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan_tre", "expr": "sad", "pose": "idle", "at": 3}], "ph": [{"at": 3, "v": 0}], "over": {"l1": "LỚN LÊN BÊN MÁI CHÙA", "l2": "SỬ CŨ KHÔNG RÕ CHA LÀ AI", "at": 3}}, { mood: 'serious' }),
  S(4, 4, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "hips", "at": 4}], "ph": [{"at": 4, "v": 2}], "over": {"l1": "LÝ CÔNG UẨN", "l2": "NGƯỜI MỞ RA NHÀ LÝ", "at": 4}}, { mood: 'serious' }),
  S(5, 5, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan_tre", "expr": "neutral", "pose": "idle", "at": 5}], "ph": [{"at": 5, "v": 0}], "over": {"year": "974", "text": "SINH Ở CỔ PHÁP · BẮC NINH", "at": 5}}, { mood: 'serious' }),
  S(6, 6, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan_tre", "expr": "sad", "pose": "idle", "at": 6}], "ph": [{"at": 6, "v": 0}], "over": {"l1": "MẸ HỌ PHẠM", "l2": "CHA KHÔNG RÕ", "at": 6}}, { mood: 'serious' }),
  S(7, 7, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan_tre", "expr": "happy", "pose": "idle", "at": 7}], "ph": [{"at": 7, "v": 0}], "over": {"l1": "SƯ LÝ KHÁNH VĂN", "l2": "NHẬN NUÔI Ở CHÙA CỔ PHÁP", "at": 7}}, { mood: 'serious' }),
  S(8, 8, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan_tre", "expr": "neutral", "pose": "idle", "at": 8}, {"cast": "vanhanh", "expr": "happy", "pose": "idle", "at": 8}], "ph": [{"at": 8, "v": 0}], "over": {"l1": "THIỀN SƯ VẠN HẠNH", "l2": "NGƯỜI THẦY CỦA ÔNG", "at": 8}}, { mood: 'serious' }),
  S(9, 9, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan_tre", "expr": "shock", "pose": "idle", "at": 9}, {"cast": "vanhanh", "expr": "happy", "pose": "point", "at": 9}], "ph": [{"at": 9, "v": 0}], "over": {"l1": "TƯƠNG TRUYỀN", "l2": "VẠN HẠNH KHEN: KHÔNG PHẢI NGƯỜI THƯỜNG", "at": 9}}, { mood: 'serious' }),
  S(10, 10, 'fgs2', {"bg": "temple", "chars": [{"cast": "vanhanh", "expr": "determined", "pose": "idle", "at": 10}], "ph": [{"at": 10, "v": 0}], "over": {"l1": "VẠN HẠNH", "l2": "SẼ ĐI CÙNG ÔNG RẤT LÂU", "at": 10}}, { mood: 'serious' }),
  S(11, 11, 'fgs2', {"bg": "hall", "chars": [{"cast": "lehoan", "expr": "proud", "pose": "hips", "at": 11}], "ph": [{"at": 11, "v": 2}], "over": {"year": "981", "text": "LÊ HOÀN ĐẠI PHÁ QUÂN TỐNG", "at": 11}}, { mood: 'serious' }),
  S(12, 12, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan_tre", "expr": "determined", "pose": "hips", "at": 12}], "ph": [{"at": 12, "v": 2}], "over": {"l1": "QUAN VÕ NHÀ TIỀN LÊ", "l2": null, "at": 12}}, { mood: 'serious' }),
  S(13, 13, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan_tre", "expr": "proud", "pose": "hips", "at": 13}], "ph": [{"at": 13, "v": 2}], "over": {"l1": "ĐIỆN TIỀN CHỈ HUY SỨ", "l2": "CHỨC CAO TRONG QUÂN ĐỘI", "at": 13}}, { mood: 'serious' }),
  S(14, 15, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan_tre", "expr": "determined", "pose": "idle", "at": 14}], "ph": [{"at": 14, "v": 2}], "over": {"l1": "QUÂN CẤM VỆ", "l2": "CANH GIỮ NHÀ VUA TRONG CUNG", "at": 14}}, { mood: 'serious' }),
  S(16, 16, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan_tre", "expr": "worried", "pose": "idle", "at": 16}], "ph": [{"at": 16, "v": 0}], "over": {"l1": "TRIỀU ĐÌNH KHÔNG YÊN", "l2": null, "red": true, "at": 16}}, { mood: 'worried' }),
  S(17, 17, 'fgs2', {"bg": "hall", "chars": [{"cast": "lehoan", "expr": "sad", "pose": "slump", "at": 17}], "ph": [{"at": 17, "v": 0}], "over": {"year": "1005", "text": "LÊ HOÀN QUA ĐỜI · CÁC CON TRANH NGÔI", "red": true, "at": 17}}, { mood: 'worried' }),
  S(18, 18, 'fgs2', {"bg": "hall", "chars": [{"cast": "lelongdinh", "expr": "smug", "pose": "crossed", "at": 18}], "ph": [{"at": 18, "v": 0}], "over": {"l1": "LÊ LONG ĐĨNH", "l2": "GIẾT ANH LÊN NGÔI", "red": true, "at": 18}}, { mood: 'worried' }),
  S(19, 19, 'fgs2', {"bg": "hall", "chars": [{"cast": "lelongdinh", "expr": "smug", "pose": "hips", "at": 19}], "ph": [{"at": 19, "v": 0}], "over": {"l1": "SỬ CŨ CHÉP", "l2": "TÀN BẠO · HAM CHƠI BỜI", "red": true, "at": 19}}, { mood: 'worried' }),
  S(20, 20, 'fgs2', {"bg": "hall", "chars": [{"cast": "lelongdinh", "expr": "tired", "pose": "slump", "at": 20}], "ph": [{"at": 20, "v": 0}], "over": {"l1": "NGỌA TRIỀU", "l2": "NẰM MÀ THIẾT TRIỀU", "red": true, "at": 20}}, { mood: 'worried' }),
  S(21, 21, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan_tre", "expr": "worried", "pose": "idle", "at": 21}], "ph": [{"at": 21, "v": 2}], "over": {"l1": "LÒNG NGƯỜI CHỜ", "l2": "MỘT NGƯỜI KHÁC", "at": 21}}, { mood: 'serious' }),
  S(22, 22, 'fgs2', {"bg": "temple", "chars": [{"cast": "vanhanh", "expr": "determined", "pose": "idle", "at": 22}], "ph": [{"at": 22, "v": 0, "to": 0.6}], "over": {"l1": "LỜI SẤM", "l2": "LAN TRONG DÂN GIAN", "at": 22}}, { mood: 'serious' }),
  S(23, 23, 'fgs2', {"bg": "temple", "chars": [{"cast": "vanhanh", "expr": "shock", "pose": "idle", "at": 23}], "ph": [{"at": 23, "v": 0.7, "to": 1.6}], "over": {"l1": "TƯƠNG TRUYỀN", "l2": "SÉT ĐÁNH CÂY GẠO Ở CỔ PHÁP", "at": 23}}, { mood: 'serious' }),
  S(24, 24, 'fgs2', {"bg": "temple", "chars": [{"cast": "vanhanh", "expr": "smug", "pose": "idle", "at": 24}], "ph": [{"at": 24, "v": 2}], "over": {"l1": "CHỈ LÀ TRUYỀN THUYẾT", "l2": "CÓ SỬ GIA NGỜ LỜI SẤM DO NGƯỜI BÀY RA", "at": 24}}, { mood: 'serious' }),
  S(25, 26, 'fgs2', {"bg": "hall", "chars": [{"cast": "lelongdinh", "expr": "sad", "pose": "slump", "at": 25}], "ph": [{"at": 25, "v": 0}], "over": {"year": "1009", "text": "LÊ LONG ĐĨNH QUA ĐỜI · THÁNG 10 ÂM LỊCH", "red": true, "at": 25}}, { mood: 'worried' }),
  S(27, 27, 'fgs2', {"bg": "hall", "chars": [{"cast": "daocammoc", "expr": "determined", "pose": "point", "at": 27}, {"cast": "lycongan_tre", "expr": "neutral", "pose": "idle", "at": 27}], "ph": [{"at": 27, "v": 2}], "over": {"l1": "ĐÀO CAM MỘC", "l2": "CÙNG CÁC QUAN BÀN TÔN VUA", "at": 27}}, { mood: 'serious' }),
  S(28, 28, 'fgs2', {"bg": "temple", "chars": [{"cast": "vanhanh", "expr": "happy", "pose": "idle", "at": 28}], "ph": [{"at": 28, "v": 0}], "over": {"l1": "SƯ VẠN HẠNH", "l2": "CŨNG ỦNG HỘ", "at": 28}}, { mood: 'serious' }),
  S(29, 29, 'fgs2', {"bg": "hall", "chars": [{"cast": "daocammoc", "expr": "happy", "pose": "idle", "at": 29}, {"cast": "lycongan_tre", "expr": "happy", "pose": "idle", "at": 29}], "ph": [{"at": 29, "v": 2}], "over": {"l1": "KHÔNG GIAO TRANH", "l2": "CHUYỂN GIAO ÊM THẤM", "at": 29}}, { mood: 'serious' }),
  S(30, 30, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "cheer", "at": 30}], "ph": [{"at": 30, "v": 2}], "over": {"year": "1009", "text": "LÝ CÔNG UẨN LÊN NGÔI · MỞ NHÀ LÝ", "at": 30}}, { mood: 'serious' }),
  S(31, 31, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "proud", "pose": "hips", "at": 31}], "ph": [{"at": 31, "v": 2}], "over": {"year": "1010", "text": "NIÊN HIỆU THUẬN THIÊN", "at": 31}}, { mood: 'serious' }),
  S(32, 32, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "proud", "pose": "hips", "at": 32}], "ph": [{"at": 32, "v": 2}], "over": {"l1": "CẬU BÉ CHÙA CỔ PHÁP", "l2": "TRỞ THÀNH VUA", "at": 32}}, { mood: 'serious' }),
  S(33, 33, 'fgs2', {"bg": "hoalu", "chars": [{"cast": "lycongan", "expr": "worried", "pose": "idle", "at": 33}], "ph": [{"at": 33, "v": 0}], "over": {"l1": "HOA LƯ", "l2": "GIỮA NHỮNG DÃY NÚI ĐÁ VÂY QUANH", "at": 33}}, { mood: 'serious' }),
  S(34, 34, 'fgs2', {"bg": "daila", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "point", "at": 34}], "ph": [{"at": 34, "v": 0}], "over": {"l1": "MỘT NƠI RỘNG RÃI HƠN", "l2": null, "at": 34}}, { mood: 'serious' }),
  S(35, 35, 'fgs2', {"bg": "city", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "idle", "at": 35}], "ph": [{"at": 35, "v": 4}], "over": {"title": "PHẦN SAU", "quote": ["MỘT TỜ CHIẾU", "DỜI ĐÔ"], "at": 35}}, { mood: 'happy' }),
];
