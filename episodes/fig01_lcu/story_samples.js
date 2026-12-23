// Cảnh mẫu kiểu "minh họa theo lời dẫn" (không nhép miệng). Dùng cho storytest.html và gen_plan sau này.
const A = (cast, x, y, h, o = {}) => ({ cast, x, y, h, ...o });
export const SAMPLES = [
  { name: 'ngoi_vua_doi_chu', text: 'Cuối năm 1009, ngôi vua của nước Đại Cồ Việt đổi chủ mà không đổ một giọt máu.', dur: 6, p: {
    bg: 'hall', cam: { z: [1.02, 1.12], fy: [1000, 960] }, chip: { year: '1009', text: 'ĐẠI CỒ VIỆT · NGÔI VUA ĐỔI CHỦ' },
    actors: [
      A('quan2', 110, 1450, 450, { pose: 'vai', lower: 70, bow: 16, look: 0.5, at: 0.3 }),
      A('quan3', 970, 1450, 440, { pose: 'vai', lower: 70, bow: 16, look: -0.5, flip: true, at: 0.3 }),
      A('daocammoc', 215, 1540, 520, { pose: 'tau', lower: 70, bow: 16, look: 0.5, expr: 'serene', at: 0.1 }),
      A('quan4', 865, 1540, 540, { pose: 'vai', lower: 70, bow: 16, look: -0.5, flip: true, at: 0.1 }),
      A('lycongan', 540, 1500, 700, { pose: 'give', expr: 'serene', at: 0.0 }),
    ] } },
  { name: 'me_gui_con', text: 'Sử chỉ chép mẹ ông họ Phạm, còn cha ông thì không rõ.', dur: 6, p: {
    bg: 'temple', cam: { z: [1.02, 1.12], fx: [540, 600], fy: [1020, 1000] }, chip: { year: '974', text: 'LÀNG CỔ PHÁP · BẮC NINH' },
    actors: [
      A('mepham', 320, 1540, 720, { pose: 'carry', hold: 'baby', look: 0.6, expr: 'sad', at: 0.1 }),
      A('lykhanhvan', 770, 1530, 720, { pose: 'offer', flip: true, look: -0.6, expr: 'serene', at: 0.5 }),
    ] } },
  { name: 'su_nhan_nuoi', text: 'Từ khi còn rất nhỏ, ông được sư Lý Khánh Văn nhận nuôi, ở chùa Cổ Pháp.', dur: 6, p: {
    bg: 'temple', cam: { z: [1.0, 1.1], fx: [540, 520], fy: [1040, 1000] }, chip: { text: 'CHÙA CỔ PHÁP · SƯ LÝ KHÁNH VĂN' },
    actors: [A('lykhanhvan', 0, 1540, 720, { mv: [860, 470], flip: true, pose: 'carry', hold: 'baby', look: -0.3, expr: 'happy', at: 0.0 })] } },
  { name: 'van_hanh_day_hoc', text: 'Lớn lên một chút, ông theo học thiền sư Vạn Hạnh, một nhà sư có tiếng thời bấy giờ.', dur: 6, p: {
    bg: 'temple', cam: { z: [1.05, 1.14], fx: [540, 540], fy: [1100, 1060] },
    props: [{ k: 'mat', x: 540, y: 1550, s: 1.7, at: 0 }, { k: 'desk', x: 540, y: 1625, s: 1.05, at: 0.2 }],
    actors: [
      A('vanhanh', 285, 1540, 600, { pose: 'teach', lower: 100, look: 0.5, expr: 'happy', at: 0.1 }),
      A('lycongan_tre', 795, 1540, 560, { pose: 'sit', lower: 100, flip: true, look: -0.4, expr: 'awe', at: 0.3 }),
    ] } },
  { name: 'dien_tien_chi_huy', text: 'Ông được thăng dần, đến chức Điện tiền chỉ huy sứ.', dur: 6, p: {
    bg: 'hall', cam: { z: [1.0, 1.1], fy: [1000, 950] }, chip: { text: 'ĐIỆN TIỀN CHỈ HUY SỨ · QUÂN CẤM VỆ' },
    actors: [
      A('linh2', 105, 1440, 470, { pose: 'spear', hold: 'spear', at: 0.2 }), A('linh3', 975, 1440, 480, { pose: 'spear', hold: 'spear', flip: true, at: 0.2 }),
      A('linh3', 260, 1500, 550, { pose: 'spear', hold: 'spear', at: 0.35 }), A('linh2', 820, 1500, 530, { pose: 'spear', hold: 'spear', flip: true, at: 0.35 }),
      A('lycongan_vo', 540, 1560, 720, { pose: 'behind', expr: 'stern', at: 0.0 }),
    ] } },
  { name: 'ngoa_trieu', text: 'Về sau, vì bệnh nặng phải nằm mà thiết triều, nên sử gọi ông là Ngọa Triều.', dur: 6, snap: 3, p: {
    bg: 'hall', cam: { z: [1.0, 1.1], fy: [1000, 970] }, chip: { text: 'LÊ LONG ĐĨNH · NGỌA TRIỀU', red: true },
    props: [{ k: 'couch', x: 540, y: 1440, s: 1.75, at: 0, z: 1440 }, { k: 'quilt', x: 540, y: 1500, s: 1.7, at: 0.2, z: 1520 }],
    actors: [
      A('lelongdinh', 540, 1500, 600, { pose: 'slump', lower: 100, tilt: 9, lean: 4, expr: 'tired', at: 0.1 }),
      A('daocammoc', 175, 1585, 500, { pose: 'tau', lower: 70, bow: 14, look: 0.4, expr: 'worried', at: 0.4 }),
      A('quan3', 905, 1590, 480, { pose: 'hands', lower: 70, bow: 14, flip: true, look: -0.4, expr: 'worried', at: 0.5 }),
    ] } },
  { name: 'set_danh_cay_gao', text: 'Tương truyền, có lời sấm viết trên cây gạo ở Cổ Pháp bị sét đánh.', dur: 6, snap: 1.65, p: {
    bg: 'temple', ph: [{ at: 0, v: 0.2, to: 1.6, dur: 3 }], cam: { z: [1.0, 1.1], fx: [540, 500], fy: [1000, 960] },
    actors: [
      A('dan3', 470, 1530, 540, { pose: 'point', flip: true, expr: 'fear', look: -0.8, at: 0.2 }), A('dan4', 680, 1550, 560, { pose: 'shock', expr: 'fear', look: -0.8, at: 0.3 }),
      A('dan2', 890, 1560, 580, { pose: 'shock', expr: 'shock', look: -0.8, at: 0.1 }),
    ] } },
];
