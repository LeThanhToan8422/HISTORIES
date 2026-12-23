// Scene plan fig01c_lcu (loạt nhân vật). Beat ids absolute; S() converts to segment-relative. SINH TỪ gen_plan.py
export const BRAND = {
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '01', epLabel: 'NHÂN VẬT 01 · PHẦN 3', series: 'NHỮNG CON NGƯỜI LÀM NÊN LỊCH SỬ VIỆT NAM', theme: 'history', full: true, accent: '#c8312b',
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
  S(1, 1, 'fgs2', {"bg": "city", "chars": [{"cast": "lycongan", "expr": "proud", "pose": "hips", "at": 1}], "ph": [{"at": 1, "v": 4}], "over": {"l1": "THĂNG LONG", "l2": "ĐÃ DỰNG XONG", "at": 1}}, { mood: 'serious' }),
  S(2, 2, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "idle", "at": 2}], "ph": [{"at": 2, "v": 2}], "over": {"l1": "GIỮ YÊN ĐẤT NƯỚC", "l2": "ĐANG CÒN NON TRẺ", "at": 2}}, { mood: 'serious' }),
  S(3, 3, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "proud", "pose": "idle", "at": 3}], "ph": [{"at": 3, "v": 2}], "over": {"l1": "GẦN HAI MƯƠI NĂM TRỊ VÌ", "l2": null, "at": 3}}, { mood: 'serious' }),
  S(4, 4, 'fgs2', {"bg": "plain", "chars": [{"cast": "lycongan", "expr": "neutral", "pose": "think", "at": 4}], "over": {"l1": "PHƯƠNG BẮC", "l2": "QUAN HỆ VỚI NHÀ TỐNG", "at": 4}}, { mood: 'serious' }),
  S(5, 5, 'fgs2', {"bg": "plain", "chars": [{"cast": "lycongan", "expr": "neutral", "pose": "idle", "at": 5}], "over": {"year": "1010", "text": "TỐNG PHONG GIAO CHỈ QUẬN VƯƠNG", "at": 5}}, { mood: 'serious' }),
  S(6, 6, 'fgs2', {"bg": "plain", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "idle", "at": 6}], "over": {"l1": "HÒA HIẾU VỚI TỐNG", "l2": "ĐỂ ĐẤT NƯỚC YÊN ỔN", "at": 6}}, { mood: 'serious' }),
  S(7, 7, 'fgs2', {"bg": "plain", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "point", "at": 7}], "over": {"l1": "ĐÍCH THÂN ĐEM QUÂN", "l2": "DẸP LOẠN Ở NHIỀU NƠI", "at": 7}}, { mood: 'serious' }),
  S(8, 8, 'fgs2', {"bg": "plain", "chars": [{"cast": "lycongan", "expr": "determined", "pose": "hips", "at": 8}], "over": {"title": "DẸP LOẠN", "quote": ["1011 · ÁI CHÂU", "1012 · DIỄN CHÂU", "1013 · VỊ LONG"], "size": 50, "at": 8}}, { mood: 'serious' }),
  S(9, 9, 'fgs2', {"bg": "daila", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "idle", "at": 9}], "ph": [{"at": 9, "v": 0}], "over": {"l1": "ĐỜI SỐNG CỦA DÂN", "l2": "ĐƯỢC TRIỀU ĐÌNH QUAN TÂM", "at": 9}}, { mood: 'serious' }),
  S(10, 10, 'fgs2', {"bg": "daila", "chars": [], "ph": [{"at": 10, "v": 0}], "over": {"year": "1013", "text": "ĐỊNH LẠI CÁC LOẠI THUẾ", "at": 10}}, { mood: 'serious' }),
  S(11, 11, 'fgs2', {"bg": "daila", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "cheer", "at": 11}], "ph": [{"at": 11, "v": 0}], "over": {"l1": "MIỄN THUẾ RUỘNG", "l2": "TRONG MỘT SỐ NĂM", "at": 11}}, { mood: 'serious' }),
  S(12, 12, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "proud", "pose": "idle", "at": 12}], "ph": [{"at": 12, "v": 2}], "over": {"title": "PHAN HUY CHÚ NHẬN XÉT", "quote": ["KÍNH TRỜI · YÊU DÂN", "LẤY NHẸ TÔ RUỘNG"], "at": 12}}, { mood: 'serious' }),
  S(13, 13, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan", "expr": "neutral", "pose": "idle", "at": 13}], "ph": [{"at": 13, "v": 0}], "over": {"l1": "DỰNG NHIỀU CHÙA CHIỀN", "l2": null, "at": 13}}, { mood: 'serious' }),
  S(14, 14, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "idle", "at": 14}, {"cast": "vanhanh", "expr": "happy", "pose": "idle", "at": 14}], "ph": [{"at": 14, "v": 0}], "over": {"l1": "KÍNH TRỌNG CÁC NHÀ SƯ", "l2": "VẠN HẠNH · NGƯỜI THẦY CỦA ÔNG", "at": 14}}, { mood: 'serious' }),
  S(15, 15, 'fgs2', {"bg": "plain", "chars": [{"cast": "lyphatma", "expr": "determined", "pose": "hips", "at": 15}], "over": {"year": "1020", "text": "THÁI TỬ PHẬT MÃ ĐÁNH CHIÊM THÀNH (1020 HOẶC 1021)", "size": 34, "at": 15}}, { mood: 'serious' }),
  S(16, 16, 'fgs2', {"bg": "plain", "chars": [{"cast": "lyphatma", "expr": "proud", "pose": "idle", "at": 16}], "over": {"l1": "NHÀ LÝ ĐỦ VỮNG", "l2": "ĐỂ LO CẢ BIÊN CƯƠNG", "at": 16}}, { mood: 'serious' }),
  S(17, 17, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "neutral", "pose": "think", "at": 17}], "ph": [{"at": 17, "v": 2}], "over": {"l1": "SỬ GIA XƯA", "l2": "VỪA KHEN VỪA CHÊ", "at": 17}}, { mood: 'serious' }),
  S(18, 18, 'fgs2', {"bg": "city", "chars": [{"cast": "lycongan", "expr": "happy", "pose": "idle", "at": 18}], "ph": [{"at": 18, "v": 4}], "over": {"l1": "KHEN", "l2": "DỜI ĐÔ · LÒNG NHÂN HẬU", "at": 18}}, { mood: 'serious' }),
  S(19, 19, 'fgs2', {"bg": "temple", "chars": [{"cast": "lycongan", "expr": "sad", "pose": "idle", "at": 19}], "ph": [{"at": 19, "v": 0}], "over": {"l1": "CHÊ", "l2": "SÙNG PHẬT QUÁ MỨC · CHƯA CHĂM KHOA CỬ", "red": true, "at": 19}}, { mood: 'worried' }),
  S(20, 20, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "sad", "pose": "slump", "at": 20}], "ph": [{"at": 20, "v": 2}], "over": {"year": "1028", "text": "LÝ CÔNG UẨN QUA ĐỜI · THÁNG 3 ÂM LỊCH", "red": true, "at": 20}}, { mood: 'worried' }),
  S(21, 21, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "tired", "pose": "slump", "at": 21}], "ph": [{"at": 21, "v": 2}], "over": {"l1": "THỌ 55 TUỔI", "l2": "Ở NGÔI GẦN HAI MƯƠI NĂM", "at": 21}}, { mood: 'serious' }),
  S(22, 22, 'fgs2', {"bg": "hall", "chars": [{"cast": "lycongan", "expr": "proud", "pose": "idle", "at": 22}], "ph": [{"at": 22, "v": 2}], "over": {"l1": "MIẾU HIỆU", "l2": "THÁI TỔ", "at": 22}}, { mood: 'serious' }),
  S(23, 23, 'fgs2', {"bg": "hall", "chars": [{"cast": "lyphatma", "expr": "worried", "pose": "idle", "at": 23}], "ph": [{"at": 23, "v": 0}], "over": {"l1": "BA VƯƠNG VÂY CẤM THÀNH", "l2": null, "red": true, "at": 23}}, { mood: 'worried' }),
  S(24, 24, 'fgs2', {"bg": "hall", "chars": [{"cast": "lyphatma", "expr": "worried", "pose": "shock", "at": 24}], "ph": [{"at": 24, "v": 0}], "over": {"l1": "TRANH NGÔI", "l2": "VỚI THÁI TỬ PHẬT MÃ", "red": true, "at": 24}}, { mood: 'worried' }),
  S(25, 25, 'fgs2', {"bg": "hall", "chars": [{"cast": "lyphatma", "expr": "sad", "pose": "idle", "at": 25}], "ph": [{"at": 25, "v": 0}], "over": {"l1": "LOẠN BA VƯƠNG", "l2": "SỬ GỌI NHƯ THẾ", "red": true, "at": 25}}, { mood: 'worried' }),
  S(26, 26, 'fgs2', {"bg": "hall", "chars": [{"cast": "lephunghieu", "expr": "determined", "pose": "hips", "at": 26}, {"cast": "lyphatma", "expr": "determined", "pose": "idle", "at": 26}], "ph": [{"at": 26, "v": 2}], "over": {"l1": "LÊ PHỤNG HIỂU", "l2": "CÙNG THÁI TỬ DẸP LOẠN", "at": 26}}, { mood: 'serious' }),
  S(27, 27, 'fgs2', {"bg": "hall", "chars": [{"cast": "lyphatma", "expr": "happy", "pose": "cheer", "at": 27}], "ph": [{"at": 27, "v": 2}], "over": {"l1": "LÝ THÁI TÔNG", "l2": "LÊN NGÔI", "at": 27}}, { mood: 'serious' }),
  S(28, 28, 'fgs2', {"bg": "city", "chars": [{"cast": "lyphatma", "expr": "proud", "pose": "idle", "at": 28}], "ph": [{"at": 28, "v": 4}], "over": {"year": "200+", "text": "NHÀ LÝ TỒN TẠI HƠN HAI TRĂM NĂM", "at": 28}}, { mood: 'serious' }),
  S(29, 29, 'fgs2', {"bg": "city", "chars": [], "ph": [{"at": 29, "v": 4}], "over": {"l1": "THĂNG LONG", "l2": "KINH ĐÔ CỦA NHIỀU TRIỀU ĐẠI", "at": 29}}, { mood: 'serious' }),
  S(30, 30, 'fgs2', {"bg": "city", "chars": [], "ph": [{"at": 30, "v": 4}], "over": {"l1": "MỘT CÁI TÊN CÒN MÃI", "l2": "TRONG TÊN GỌI CỦA THỦ ĐÔ", "at": 30}}, { mood: 'serious' }),
  S(31, 31, 'fgs2', {"bg": "city", "chars": [], "ph": [{"at": 31, "v": 4}], "over": {"year": "2010", "text": "KỶ NIỆM 1000 NĂM THĂNG LONG · HÀ NỘI", "at": 31}}, { mood: 'serious' }),
  S(32, 32, 'fgs2', {"bg": "city", "chars": [], "ph": [{"at": 32, "v": 4}], "over": {"l1": "HOÀNG THÀNH THĂNG LONG", "l2": "DI SẢN THẾ GIỚI · UNESCO", "at": 32}}, { mood: 'serious' }),
  S(33, 33, 'fgs2', {"bg": "city", "chars": [{"cast": "lycongan", "expr": "proud", "pose": "idle", "at": 33}], "ph": [{"at": 33, "v": 4}], "over": {"title": "MỘT TỜ CHIẾU", "quote": ["GẦN HAI TRĂM CHỮ", "DẤU VẾT ĐẾN HÔM NAY"], "at": 33}}, { mood: 'serious' }),
  S(34, 34, 'fgs2', {"bg": "city", "chars": [{"cast": "lycongan_tre", "expr": "happy", "pose": "idle", "at": 34}, {"cast": "lycongan", "expr": "proud", "pose": "idle", "at": 34}], "ph": [{"at": 34, "v": 4}], "over": {"l1": "LÝ CÔNG UẨN", "l2": "DỜI ĐÔ · ĐẶT NỀN THĂNG LONG", "at": 34}}, { mood: 'happy' }),
];
