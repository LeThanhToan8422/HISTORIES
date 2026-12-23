// Cast: each character is plain data. To add a character, add an entry here — no new drawing code needed
// unless you want a brand-new hat/outfit style (add it in rig.js HATS / OUTFITS).
export const CAST = {
  // --- Series "Các trận đánh lịch sử" · Bạch Đằng 1288: hai bên của trận đánh ---
  // --- Vân Đồn 1288: Trần Khánh Dư (Đại Việt) và Trương Văn Hổ (chỉ huy thuyền lương nhà Nguyên) ---
  khanhdu: {
    name: 'Trần Khánh Dư', hat: { type: 'vhelm', color: '#5a3a1c' }, hair: null, glasses: null, mustache: '#3a3a3a',
    outfit: { type: 'armor', coat: '#8a2430', accent: '#f2c14e' },
    body: { width: 1.1, belly: 2 }, leg: '#241812',
  },
  vanho: {
    name: 'Trương Văn Hổ', hat: { type: 'mongol', color: '#4a2f1f' }, hair: null, glasses: null, mustache: '#222222',
    outfit: { type: 'armor', coat: '#3a4f7a', accent: '#d6b25a' },
    body: { width: 1.12, belly: 6 }, leg: '#1a2030',
  },
  hungdao: {
    name: 'Trần Hưng Đạo', hat: { type: 'vhelm', color: '#d9a92b' }, hair: null, glasses: null, mustache: '#8a8a8a',
    outfit: { type: 'armor', coat: '#a9262c', accent: '#f2c14e' },
    body: { width: 1.04, belly: 0 }, leg: '#2a1a14',
  },
  omanhi: {
    name: 'Ô Mã Nhi', hat: { type: 'mongol', color: '#2c3f66' }, hair: null, glasses: null, mustache: '#26262a',
    outfit: { type: 'armor', coat: '#34506f', accent: '#c9d3e0' },
    body: { width: 1.14, belly: 8 }, leg: '#1c2433',
  },
  // --- Bạch Đằng 938: Ngô Quyền (Việt) và Hoằng Tháo (Nam Hán) ---
  ngoquyen: {
    name: 'Ngô Quyền', hat: { type: 'vhelm', color: '#8a6a3a' }, hair: null, glasses: null, mustache: '#3a2a20',
    outfit: { type: 'armor', coat: '#2f2a4a', accent: '#d9a92b' },
    body: { width: 1.06, belly: 0 }, leg: '#201a14',
  },
  hoangthao: {
    name: 'Hoằng Tháo', hat: { type: 'hanhelm', color: '#7a8590' }, hair: null, glasses: null, mustache: '#1c1c1c',
    outfit: { type: 'armor', coat: '#8e3326', accent: '#d8b45e' },
    body: { width: 1.12, belly: 6 }, leg: '#2a1a16',
  },
  // --- Như Nguyệt 1077: Lý Thường Kiệt (Đại Việt, râu bạc) và Quách Quỳ (chủ soái nhà Tống) ---
  lythuongkiet: {
    name: 'Lý Thường Kiệt', hat: { type: 'vhelm', color: '#c9a24a' }, hair: null, glasses: null, mustache: '#dcdcdc',
    outfit: { type: 'armor', coat: '#1f5a4c', accent: '#e8c25a' },
    body: { width: 1.04, belly: 0 }, leg: '#1c2a24',
  },
  quachquy: {
    name: 'Quách Quỳ', hat: { type: 'hanhelm', color: '#5b6b86' }, hair: null, glasses: null, mustache: '#26262a',
    outfit: { type: 'armor', coat: '#2f4a7a', accent: '#d8b45e' },
    body: { width: 1.16, belly: 9 }, leg: '#1a2236',
  },
  // --- Chi Lăng – Xương Giang 1427: Lê Lợi (Lam Sơn) và Liễu Thăng (tổng binh nhà Minh) ---
  leloi: {
    name: 'Lê Lợi', hat: { type: 'vhelm', color: '#d9a92b' }, hair: null, glasses: null, mustache: '#1c1c1c',
    outfit: { type: 'armor', coat: '#9a2a22', accent: '#e8c25a' },
    body: { width: 1.08, belly: 2 }, leg: '#2a1a16',
  },
  lieuthang: {
    name: 'Liễu Thăng', hat: { type: 'hanhelm', color: '#6b7280' }, hair: null, glasses: null, mustache: '#26262a',
    outfit: { type: 'armor', coat: '#3a3f55', accent: '#c9a24a' },
    body: { width: 1.18, belly: 10 }, leg: '#1a1c28',
  },
  // --- Chương Dương – Hàm Tử 1285: Trần Quang Khải (nhà Trần) và Toa Đô (tướng Nguyên) ---
  quangkhai: {
    name: 'Trần Quang Khải', hat: { type: 'vhelm', color: '#c9a24a' }, hair: null, glasses: null, mustache: '#1c1c1c',
    outfit: { type: 'armor', coat: '#8a3326', accent: '#e8c25a' },
    body: { width: 1.04, belly: 0 }, leg: '#2a1a16',
  },
  toado: {
    name: 'Toa Đô', hat: { type: 'mongol', color: '#3a4a6a' }, hair: null, glasses: null, mustache: '#26262a',
    outfit: { type: 'armor', coat: '#2e4766', accent: '#c9d3e0' },
    body: { width: 1.2, belly: 10 }, leg: '#1c2433',
  },
  // --- Lê Hoàn 981: Lê Hoàn (Đại Cồ Việt, giáp nâu đen viền vàng) và Hầu Nhân Bảo (chỉ huy quân Tống, giáp xanh rêu) ---
  lehoan: {
    name: 'Lê Hoàn', hat: { type: 'vhelm', color: '#b9904a' }, hair: null, glasses: null, mustache: '#2a1f18',
    outfit: { type: 'armor', coat: '#3a2a1c', accent: '#e8c25a' },
    body: { width: 1.1, belly: 2 }, leg: '#1c1510',
  },
  haunhanbao: {
    name: 'Hầu Nhân Bảo', hat: { type: 'hanhelm', color: '#6e7a5a' }, hair: null, glasses: null, mustache: '#2a2a22',
    outfit: { type: 'armor', coat: '#4a5a2e', accent: '#d8b45e' },
    body: { width: 1.14, belly: 7 }, leg: '#1e2414',
  },
  // --- Ung Châu 1075: Tô Giám (tri châu Ung Châu, quan văn nhà Tống giữ thành) ---
  togiam: {
    name: 'Tô Giám', hat: { type: 'quanmu', color: '#23232e' }, hair: null, glasses: null, mustache: '#3a3a3a',
    outfit: { type: 'armor', coat: '#6a3b52', accent: '#d8b45e' },
    body: { width: 1.06, belly: 3 }, leg: '#1c1a24',
  },
  // --- Bô Cô 1408: Giản Định Đế (Hậu Trần) và Mộc Thạnh (Kiềm quốc công, tướng nhà Minh) ---
  giandinh: {
    name: 'Giản Định Đế', hat: { type: 'vhelm', color: '#e0b43a' }, hair: null, glasses: null, mustache: '#2a2220',
    outfit: { type: 'armor', coat: '#b3361f', accent: '#f4d36a' },
    body: { width: 1.0, belly: 0 }, leg: '#2a1a16',
  },
  mocthanh: {
    name: 'Mộc Thạnh', hat: { type: 'hanhelm', color: '#4f6f5f' }, hair: null, glasses: null, mustache: '#3a3a3a',
    outfit: { type: 'armor', coat: '#35574a', accent: '#d8c27a' },
    body: { width: 1.14, belly: 8 }, leg: '#1a2620',
  },
  // --- Hai Bà Trưng 40–43: Trưng Trắc (khăn vàng cài lông chim, áo giáp đỏ sẫm) và Mã Viện (Phục Ba tướng quân nhà Hán, ria bạc) ---
  trungtrac: {
    name: 'Trưng Trắc', hat: { type: 'lacband', color: '#d9a92b' }, hair: '#14100e', glasses: null, mustache: null,
    outfit: { type: 'armor', coat: '#8f2a2a', accent: '#e8c25a' },
    body: { width: 0.96, belly: 0 }, leg: '#2a1a16',
  },
  maviem: {
    name: 'Mã Viện', hat: { type: 'hanhelm', color: '#4a4f58' }, hair: null, glasses: null, mustache: '#bdbdbd',
    outfit: { type: 'armor', coat: '#2c3f5c', accent: '#d8b45e' },
    body: { width: 1.12, belly: 6 }, leg: '#1a2030',
  },
  // --- Đông Bộ Đầu 1258: vua Trần Thái Tông (mũ trụ vàng, giáp vàng nâu) và Ngột Lương Hợp Thai (tướng Mông Cổ, mũ lông, giáp nâu) ---
  trantaiong: {
    name: 'Trần Thái Tông', hat: { type: 'vhelm', color: '#e8c25a' }, hair: null, glasses: null, mustache: '#2a2018',
    outfit: { type: 'armor', coat: '#b8892b', accent: '#8a1f26' },
    body: { width: 1.02, belly: 0 }, leg: '#2a1a16',
  },
  ngotluong: {
    name: 'Ngột Lương Hợp Thai', hat: { type: 'mongol', color: '#5a4630' }, hair: null, glasses: null, mustache: '#8a8a8a',
    outfit: { type: 'armor', coat: '#6a4a2c', accent: '#d0b070' },
    body: { width: 1.12, belly: 6 }, leg: '#2a2016',
  },
  // --- Điện Biên Phủ 1954: Võ Nguyên Giáp (mũ cối xanh, quân phục kaki) và Christian de Castries (kê-pi be, quân phục sĩ quan Pháp) ---
  vonguyengiap: {
    name: 'Võ Nguyên Giáp', hat: { type: 'muccoi', color: '#6a7a3a' }, hair: null, glasses: null, mustache: null,
    outfit: { type: 'uniform', coat: '#7d8450', accent: '#d8b45e' },
    body: { width: 0.98, belly: 0 }, leg: '#3a3a22',
  },
  decastries: {
    name: 'Christian de Castries', hat: { type: 'kepi', color: '#c9b78a' }, hair: null, glasses: null, mustache: '#3a2a1c',
    outfit: { type: 'uniform', coat: '#b9a574', accent: '#8a6a2a' },
    body: { width: 1.04, belly: 3 }, leg: '#4a3c24',
  },
  // --- Rạch Gầm – Xoài Mút 1785: Nguyễn Huệ (khăn đỏ, áo giáp đỏ sẫm) và Chiêu Tăng (tướng Xiêm, mũ nhọn vàng, áo xanh ngọc) ---
  nguyenhue: {
    name: 'Nguyễn Huệ', hat: { type: 'khando', color: '#c8312b' }, hair: null, glasses: null, mustache: '#1c1c1c',
    outfit: { type: 'armor', coat: '#8a1f24', accent: '#f0c850' },
    body: { width: 1.04, belly: 0 }, leg: '#2a1a16',
  },
  chieutang: {
    name: 'Chiêu Tăng', hat: { type: 'siamhat', color: '#d8b45e' }, hair: null, glasses: null, mustache: '#1c1c1c',
    outfit: { type: 'armor', coat: '#2f6f66', accent: '#f2c14e' },
    body: { width: 1.12, belly: 5 }, leg: '#1a2a26',
  },
  // --- Tốt Động – Chúc Động 1426: Vương Thông (tổng binh nhà Minh, mũ trụ Hán xám thép, giáp đỏ rượu) ---
  vuongthong: {
    name: 'Vương Thông', hat: { type: 'hanhelm', color: '#7a808c' }, hair: null, glasses: null, mustache: '#2e2e32',
    outfit: { type: 'armor', coat: '#5e2c3a', accent: '#d8b45e' },
    body: { width: 1.14, belly: 7 }, leg: '#201a22',
  },
  // --- Cầu Giấy 1873: Hoàng Tá Viêm (Hoàng Kế Viêm, khăn đóng quan võ triều Nguyễn, áo đỏ sẫm) và Francis Garnier (kê-pi hải quân Pháp, áo xanh thẫm, dải vàng) ---
  hoangtavien: {
    name: 'Hoàng Tá Viêm', hat: { type: 'khanxep', color: '#1d2a4a' }, hair: null, glasses: null, mustache: '#1c1c1c',
    outfit: { type: 'armor', coat: '#8a2b24', accent: '#e8c25a' },
    body: { width: 1.04, belly: 2 }, leg: '#2a1a16',
  },
  garnier: {
    name: 'Francis Garnier', hat: { type: 'kepi73', color: '#1f2d52' }, hair: null, glasses: null, mustache: '#6a4a2a',
    outfit: { type: 'uniform', coat: '#1f2d52', accent: '#e8c25a' },
    body: { width: 0.98, belly: 0 }, leg: '#14172b',
  },
  // --- Ngọc Hồi – Đống Đa 1789: Quang Trung (hoàng đế, mũ trụ đỏ cánh chuồn vàng, áo bào giáp đỏ tươi) và Tôn Sĩ Nghị (tổng đốc Lưỡng Quảng, mũ quan nhà Thanh tua đỏ, áo xanh sẫm) ---
  quangtrung: {
    name: 'Quang Trung', hat: { type: 'tayson', color: '#b3201f' }, hair: null, glasses: null, mustache: '#1c1c1c',
    outfit: { type: 'armor', coat: '#c0282b', accent: '#f4d36a' },
    body: { width: 1.08, belly: 0 }, leg: '#2a1a16',
  },
  tonsinghi: {
    name: 'Tôn Sĩ Nghị', hat: { type: 'qinghat', color: '#2a3550' }, hair: null, glasses: null, mustache: '#26262a',
    outfit: { type: 'armor', coat: '#2a4a6a', accent: '#d9b44a' },
    body: { width: 1.14, belly: 8 }, leg: '#1a2030',
  },
  // --- Nhật Tảo 1861: Nguyễn Trung Trực (khăn rằn, áo bà ba nâu) và thủy thủ trên tàu Hy Vọng (mũ lính thủy quả bông đỏ, áo xanh thẫm) ---
  nguyentrungtruc: {
    name: 'Nguyễn Trung Trực', hat: { type: 'khanran', color: '#e9e2cc' }, hair: null, glasses: null, mustache: '#1c1c1c',
    outfit: { type: 'uniform', coat: '#5a4430', accent: '#8a6a3a' },
    body: { width: 1.0, belly: 0 }, leg: '#1e1a16',
  },
  thuythuphap: {
    name: 'Thủy thủ Pháp', hat: { type: 'sailorcap', color: '#f2efe6' }, hair: null, glasses: null, mustache: '#7a5a34',
    outfit: { type: 'uniform', coat: '#2a3a6a', accent: '#f2efe6' },
    body: { width: 1.04, belly: 2 }, leg: '#14172b',
  },
  // --- Biên giới 1950: bộ đội (mũ tai bèo, quân phục kaki xanh) và đại tá Charton (kê-pi, quân phục be, đối phương trên Đường số 4) ---
  bodoibg: {
    name: 'Bộ đội', hat: { type: 'taibeo', color: '#6a7a3a' }, hair: null, glasses: null, mustache: null,
    outfit: { type: 'uniform', coat: '#6e7a40', accent: '#d8b45e' },
    body: { width: 0.96, belly: 0 }, leg: '#3a3a22',
  },
  charton: {
    name: 'Charton', hat: { type: 'kepi', color: '#2a3a6a' }, hair: null, glasses: null, mustache: '#5a3a22',
    outfit: { type: 'uniform', coat: '#3a4a70', accent: '#e8c25a' },
    body: { width: 1.04, belly: 3 }, leg: '#1a2038',
  },
  // --- Hà Nội 1972: chiến sĩ tên lửa SA-2 (mũ kaki, tai nghe, quân phục xanh) và phi công B-52 (mũ bay trắng, áo bay xám) ---
  tenlua: {
    name: 'Bộ đội tên lửa', hat: { type: 'headset', color: '#7a8450' }, hair: null, glasses: null, mustache: null,
    outfit: { type: 'uniform', coat: '#5f6c3c', accent: '#d8b45e' },
    body: { width: 0.98, belly: 0 }, leg: '#34382a',
  },
  phicongb52: {
    name: 'Phi công B-52', hat: { type: 'pilothelm', color: '#e8eaee' }, hair: null, glasses: null, mustache: '#5a4a3a',
    outfit: { type: 'uniform', coat: '#6a7078', accent: '#c9ced6' },
    body: { width: 1.04, belly: 2 }, leg: '#2a2e36',
  },
  // --- Sài Gòn 1975: bộ đội xe tăng (mũ xe tăng, quân phục xanh) và lính Sài Gòn (mũ sắt, quân phục rằn ri be) ---
  xetangbd: {
    name: 'Bộ đội xe tăng', hat: { type: 'tankcap', color: '#5a6a44' }, hair: null, glasses: null, mustache: null,
    outfit: { type: 'uniform', coat: '#5f6c3c', accent: '#d8b45e' },
    body: { width: 1.0, belly: 0 }, leg: '#34382a',
  },
  quansaigon: {
    name: 'Quân Sài Gòn', hat: { type: 'ironhat', color: '#6a7058' }, hair: null, glasses: null, mustache: null,
    outfit: { type: 'uniform', coat: '#8a8a64', accent: '#c9c19a' },
    body: { width: 1.0, belly: 1 }, leg: '#4a4a34',
  },
  // --- Việt Bắc 1947: du kích Việt Bắc (nón lá, áo nâu chàm) và lính dù Pháp (mũ nồi đỏ thẫm, áo rằn ri) ---
  dukich: {
    name: 'Du kích Việt Bắc', hat: { type: 'nonla', color: '#d8c283' }, hair: null, glasses: null, mustache: null,
    outfit: { type: 'uniform', coat: '#3a4a5e', accent: '#a0302a' },
    body: { width: 0.98, belly: 0 }, leg: '#1e1a16',
  },
  linhdu: {
    name: 'Lính dù Pháp', hat: { type: 'beret', color: '#8a2030' }, hair: null, glasses: null, mustache: '#6a4a2a',
    outfit: { type: 'uniform', coat: '#7a8060', accent: '#c9c19a' },
    body: { width: 1.04, belly: 2 }, leg: '#3a3e2a',
  },
  // --- Lý Công Uẩn (loạt nhân vật): vua nhà Lý, và sư Vạn Hạnh ---
  lycongan: {
    name: 'Lý Công Uẩn', hat: { type: 'mien', color: '#d8b13a' }, hair: null, glasses: null, mustache: '#2a2220',
    outfit: { type: 'armor', coat: '#a8261f', accent: '#f2c14e' },
    body: { width: 1.0, belly: 2 }, leg: '#2a1a14',
  },
  lycongan_tre: {
    name: 'Lý Công Uẩn', hat: { type: 'none' }, hair: '#14100e', glasses: null, mustache: null,
    outfit: { type: 'armor', coat: '#5a4a34', accent: '#c9a24a' },
    body: { width: 0.98, belly: 0 }, leg: '#2a1e14',
  },
  vanhanh: {
    name: 'Sư Vạn Hạnh', hat: { type: 'none' }, hair: null, glasses: null, mustache: '#e8e8e8',
    outfit: { type: 'armor', coat: '#b8761f', accent: '#7a4a14' },
    body: { width: 1.0, belly: 0 }, leg: '#3a2a14',
  },
  lelongdinh: {
    name: 'Lê Long Đĩnh', hat: { type: 'mien', color: '#6a5a2a' }, hair: null, glasses: null, mustache: '#1a1612',
    outfit: { type: 'armor', coat: '#4a2a4a', accent: '#c9a24a' },
    body: { width: 1.18, belly: 12 }, leg: '#201020',
  },
  daocammoc: {
    name: 'Đào Cam Mộc', hat: { type: 'quanmu', color: '#2a2a3a' }, hair: null, glasses: null, mustache: '#cfcfcf',
    outfit: { type: 'armor', coat: '#2f4a5a', accent: '#d8b45e' },
    body: { width: 1.0, belly: 1 }, leg: '#1a2230',
  },
  lehoan: {
    name: 'Lê Hoàn', hat: { type: 'vhelm', color: '#8a6a24' }, hair: null, glasses: null, mustache: '#2a2220',
    outfit: { type: 'armor', coat: '#3a4a2a', accent: '#e8c25a' },
    body: { width: 1.08, belly: 0 }, leg: '#1c2418',
  },
  lyphatma: {
    name: 'Lý Phật Mã', hat: { type: 'mien', color: '#d8b13a' }, hair: null, glasses: null, mustache: null,
    outfit: { type: 'armor', coat: '#7a2a8a', accent: '#f2c14e' },
    body: { width: 0.98, belly: 0 }, leg: '#2a1a30',
  },
  lephunghieu: {
    name: 'Lê Phụng Hiểu', hat: { type: 'vhelm', color: '#5a5a66' }, hair: null, glasses: null, mustache: '#2a2a2a',
    outfit: { type: 'armor', coat: '#2a3a5a', accent: '#c9a24a' },
    body: { width: 1.14, belly: 2 }, leg: '#1a2030',
  },
  // --- Bà Triệu 248 / Dạ Trạch thế kỷ 6 / Ấp Bắc 1963 / Thành cổ Quảng Trị 1972 ---
  batrieu: {
    name: 'Bà Triệu', hat: { type: 'lacband', color: '#6f8f3a' }, hair: '#14100e', glasses: null, mustache: null,
    outfit: { type: 'armor', coat: '#2f5a3a', accent: '#d9a92b' },
    body: { width: 0.96, belly: 0 }, leg: '#1a2a1a',
  },
  lucdan: {
    name: 'Lục Dận', hat: { type: 'hanhelm', color: '#7a2a2a' }, hair: null, glasses: null, mustache: '#26262a',
    outfit: { type: 'armor', coat: '#3a3f5a', accent: '#c9a24a' },
    body: { width: 1.02, belly: 1 }, leg: '#22222c',
  },
  trieuquangphuc: {
    name: 'Triệu Quang Phục', hat: { type: 'vhelm', color: '#3f5a4a' }, hair: null, glasses: null, mustache: '#2a2a2a',
    outfit: { type: 'armor', coat: '#4a3a24', accent: '#c9a24a' },
    body: { width: 1.0, belly: 0 }, leg: '#2a1e14',
  },
  tranbatien: {
    name: 'Trần Bá Tiên', hat: { type: 'quanmu', color: '#2c3a5a' }, hair: null, glasses: null, mustache: '#1c1c1c',
    outfit: { type: 'armor', coat: '#5a6a8a', accent: '#d8c27a' },
    body: { width: 1.06, belly: 2 }, leg: '#22222c',
  },
  qgpnambo: {
    name: 'Quân Giải phóng', hat: { type: 'nonla', color: '#7a8a4a' }, hair: null, glasses: null, mustache: null,
    outfit: { type: 'uniform', coat: '#1e1e22', accent: '#a0302a' },
    body: { width: 0.98, belly: 0 }, leg: '#14141a',
  },
  covanmy: {
    name: 'Cố vấn Mỹ', hat: { type: 'ironhat', color: '#55603e' }, hair: null, glasses: 'round', mustache: '#6a4a2a',
    outfit: { type: 'uniform', coat: '#6a7248', accent: '#cfc9a0' },
    body: { width: 1.06, belly: 2 }, leg: '#3a3e2a',
  },
  bodoiqt: {
    name: 'Bộ đội Thành cổ', hat: { type: 'muccoi', color: '#6a7a3a' }, hair: null, glasses: null, mustache: null,
    outfit: { type: 'uniform', coat: '#5a6638', accent: '#d8b45e' },
    body: { width: 1.0, belly: 0 }, leg: '#2a2a1c',
  },
  tqlcsg: {
    name: 'Thủy quân lục chiến Sài Gòn', hat: { type: 'beret', color: '#1e2a3a' }, hair: null, glasses: null, mustache: '#4a3a2a',
    outfit: { type: 'uniform', coat: '#7a7e56', accent: '#e0d9a8' },
    body: { width: 1.04, belly: 1 }, leg: '#3a3e2a',
  },
};
