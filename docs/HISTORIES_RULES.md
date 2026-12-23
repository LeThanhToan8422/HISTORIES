# Nhánh `histories` — quy trình làm một video "Một Phút Sử Việt"

Kênh: **Một Phút Sử Việt** · loạt "Các trận đánh lịch sử Việt Nam" · mỗi trận **một video reel 9:16 hoàn chỉnh, tổng < 3 phút** (intro + thân + outro), không cắt shorts.
Đọc kèm `docs/VIDEO_PLAYBOOK.md` (mục "Nhánh histories" trong nhật ký) và `CLAUDE.md` (luật Kaggle). **Sau mỗi trận: cập nhật bảng "Các trận đã làm" bên dưới + nhật ký playbook.**

## 0. QUY TẮC ĐỘ DÀI (BẮT BUỘC, người dùng đặt 12/2026)

- Mỗi video **không được quá ngắn** (người xem sẽ không hiểu) và **không được quá 3 phút**: tổng (intro + thân + outro) **khoảng 2:30–2:55, tối thiểu 2:15**, luôn < 3:00. Thân phim khoảng 500–560 từ (~40–50 beat) ứng với ~2:15–2:40.
- Nếu nội dung trận nhiều hơn một video: **chia thành nhiều phần** ("Phần 1/2", "Phần 2/2"...), mỗi phần là một video hoàn chỉnh dài 2:30–2:55, có tiêu đề riêng và ghi rõ trong ledger. Không nhồi nhét, không cắt cụt.
- Độ dài đến từ **chi tiết đã kiểm chứng** (bối cảnh, diễn biến theo mốc, hệ quả, ý nghĩa), không kéo dài bằng lặp ý. Nguồn mỏng thì tìm thêm nguồn (báo QĐND, Nhân Dân, Britannica, sử liệu gốc), vẫn tuân thủ luật ≥2 nguồn.

- **Mặc định là chia phần (người dùng nhắc 12/2026):** gần như trận nào cũng đủ nội dung cho nhiều video; chỉ làm 1 video khi đã khai thác hết chi tiết đã kiểm chứng mà vẫn đạt 2:30–2:55. Khi lên kế hoạch một trận, liệt kê các phần (bối cảnh/nguyên nhân, diễn biến, hệ quả/nhân vật) và làm từng phần như một video hoàn chỉnh, đánh số 'Phần n/N'.

## 1. Các trận đã làm (KHÔNG làm lại; muốn làm lại phải được người dùng yêu cầu rõ)

| # | Trận | Năm | Hai phe (người dẫn) | Mã tập | Video | Độ dài | Trạng thái |
|---|------|-----|---------------------|--------|-------|--------|-----------|
| 01 | Bạch Đằng 1288 (kháng chiến Nguyên Mông lần 3) | 1288 | Trần Hưng Đạo `hungdao` · Ô Mã Nhi `omanhi` | `episodes/ep01_bd1288/` (+ b, c) | `output/ep01_bd1288/` + `ep01b_bd1288`, `ep01c_bd1288` | P1 2:42 · P2 2:41 · P3 2:42 | xong, đã push; 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 02 | Bạch Đằng 938 (Ngô Quyền đánh Nam Hán) | 938 | Ngô Quyền `ngoquyen` · Hoằng Tháo `hoangthao` | `episodes/ep02_bd938/` (+ b, c) | `output/ep02_bd938/` + `ep02b_bd938`, `ep02c_bd938` | P1 2:33 · P2 2:40 · P3 2:39 | xong, đã push; 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 03 | Như Nguyệt 1077 (kháng chiến chống Tống) | 1077 | Lý Thường Kiệt `lythuongkiet` · Quách Quỳ `quachquy` | `episodes/ep03_nn1077/` (+ b, c) | `output/ep03_nn1077/` + `ep03b_nn1077`, `ep03c_nn1077` | P1 2:38 · P2 2:35 · P3 2:40 | xong, đã push; 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 04 | Chi Lăng – Xương Giang (khởi nghĩa Lam Sơn) | 1427 | Lê Lợi `leloi` · Liễu Thăng `lieuthang` | `episodes/ep04_clxg1427/` (+ b, c) | `output/ep04_clxg1427/` + `ep04b_clxg1427`, `ep04c_clxg1427` | P1 2:33 · P2 2:29 · P3 2:38 | xong, đã push; 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 05 | Chương Dương – Hàm Tử (kháng chiến Nguyên Mông lần 2) | 1285 | Trần Quang Khải `quangkhai` · Toa Đô `toado` | `episodes/ep05_cdht1285/` (+ b, c) | `output/ep05_cdht1285/` + `ep05b_cdht1285`, `ep05c_cdht1285` | P1 2:28 · P2 2:24 · P3 2:31 | xong, đã push; 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 06 | Khởi nghĩa Hai Bà Trưng (Mê Linh – Lãng Bạc) | 40–43 | Trưng Trắc · Mã Viện | `episodes/ep06_hbt40/` (+ b, c) | `output/ep06_hbt40/` + `ep06b_hbt40`, `ep06c_hbt40` | P1 2:26 · P2 2:37 · P3 2:28 | xong, đã đăng (https://youtu.be/fiUOxUG9VV4); 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 07 | Lê Hoàn đại phá quân Tống (Bạch Đằng – Chi Lăng) | 981 | Lê Hoàn · Hầu Nhân Bảo | `episodes/ep07_lh981/` (+ b, c) | `output/ep07_lh981/` + `ep07b_lh981`, `ep07c_lh981` | P1 2:38 · P2 2:20 · P3 2:47 | xong, đã đăng (https://youtu.be/2Y6mK-A0XRo); 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 08 | Lý Thường Kiệt tiến công Ung Châu | 1075–1076 | Lý Thường Kiệt · Tô Giám | `episodes/ep08_uc1075/` (+ b, c) | `output/ep08_uc1075/` + `ep08b_uc1075`, `ep08c_uc1075` | P1 2:34 · P2 2:27 · P3 2:39 | xong, đã đăng (https://youtu.be/Wpu5JlptQ4Q); 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 09 | Đông Bộ Đầu (kháng chiến Nguyên Mông lần 1) | 1258 | Trần Thái Tông · Ngột Lương Hợp Thai | `episodes/ep09_dbd1258/` (+ b, c) | `output/ep09_dbd1258/` + `ep09b_dbd1258`, `ep09c_dbd1258` | P1 2:40 · P2 2:38 · P3 2:41 | xong, đã đăng (https://youtu.be/bbLOMxiww84); 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 10 | Bô Cô (Hậu Trần) | 1408 | Giản Định Đế · Mộc Thạnh | `episodes/ep10_bc1408/` (+ b, c) | `output/ep10_bc1408/` + `ep10b_bc1408`, `ep10c_bc1408` | P1 2:40 · P2 2:37 · P3 2:34 | xong, đã đăng (https://youtu.be/aRipRZZ_hjs); 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 11 | Tốt Động – Chúc Động (khởi nghĩa Lam Sơn) | 1426 | Lê Lợi · Vương Thông | `episodes/ep11_tdcd1426/` (+ b, c) | `output/ep11_tdcd1426/` + `ep11b_tdcd1426`, `ep11c_tdcd1426` | P1 2:37 · P2 2:32 · P3 2:36 | xong, đã đăng (https://youtu.be/JPAkYhj7EgA); 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 12 | Rạch Gầm – Xoài Mút | 1785 | Nguyễn Huệ · quân Xiêm (Chiêu Tăng) | `episodes/ep12_rgxm1785/` (+ b, c) | `output/ep12_rgxm1785/` + `ep12b_rgxm1785`, `ep12c_rgxm1785` | P1 2:43 · P2 2:28 · P3 2:25 | xong, đã đăng (https://youtu.be/f4jep4GQX3E); 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 13 | Ngọc Hồi – Đống Đa | 1789 | Quang Trung · Tôn Sĩ Nghị | `episodes/ep13_nhdd1789/` (+ b, c) | `output/ep13_nhdd1789/` + `ep13b_nhdd1789`, `ep13c_nhdd1789` | P1 2:50 · P2 2:43 · P3 2:42 | xong, đã đăng (https://youtu.be/-qFHrPlnzqE); 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 14 | Cầu Giấy lần thứ nhất | 1873 | Hoàng Tá Viêm · Francis Garnier | `episodes/ep14_cg1873/` (+ b, c) | `output/ep14_cg1873/` + `ep14b_cg1873`, `ep14c_cg1873` | P1 2:49 · P2 2:36 · P3 2:40 | xong, đã đăng (https://youtu.be/ftew8CrCyTg); 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 15 | Điện Biên Phủ | 1954 | Võ Nguyên Giáp · Christian de Castries | `episodes/ep15_dbp1954/` (+ b, c) | `output/ep15_dbp1954/` + `ep15b_dbp1954`, `ep15c_dbp1954` | P1 2:39 · P2 2:38 · P3 2:42 | xong, đã đăng (https://youtu.be/Paf_zfRkvO4); 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 16 | Vân Đồn | 1288 | Trần Khánh Dư · Trương Văn Hổ | `episodes/ep16_vd1288/` (+ b, c) | `output/ep16_vd1288/` + `ep16b_vd1288`, `ep16c_vd1288` | P1 2:29 · P2 2:33 · P3 2:30 | xong, đã đăng (https://youtu.be/os5ixGgjO4M), cảnh 3D low-poly; 12/2026 làm lại thành 3 phần liên kết (b, c mới, chưa đăng) |
| 17 | Nhật Tảo 1861 — 3 phần: P1 Nhật Tảo · P2 Hòa ước 1862 (ep17b) · P3 Rạch Giá 1868 (ep17c) | Nguyễn Trung Trực · thủy thủ Pháp | `episodes/ep17_nt1861/` (+ các phần) | `output/<ep>/<ep>.mp4` | ep17 2:51 · ep17b 2:35 · ep17c 2:44 | xong, chưa đăng; các phần nối liền theo thứ tự thời gian, đã rà soát độc lập. |
| 18 | Biên giới thu đông 1950 — 3 phần: P1 quyết định mở đường · P2 Đông Khê (ep18b) · P3 Cốc Xá, Đường số 4 (ep18c) | bộ đội Việt Nam · Charton | `episodes/ep18_bg1950/` (+ các phần) | `output/<ep>/<ep>.mp4` | ep18 2:40 · ep18b 2:30 · ep18c 2:40 | xong, chưa đăng; các phần nối liền theo thứ tự thời gian, đã rà soát độc lập. |
| 19 | Hà Nội 1972 (Linebacker II) — 2 phần: P1 12 ngày đêm · P2 những đêm cuối, Hiệp định Paris (ep19b) | bộ đội tên lửa SA-2 · phi công B-52 | `episodes/ep19_hn1972/` (+ các phần) | `output/<ep>/<ep>.mp4` | ep19 2:45 · ep19b 2:44 | xong, chưa đăng; các phần nối liền theo thứ tự thời gian, đã rà soát độc lập. Lưu ý: câu Vũ Xuân Thiều chỉ có nguồn Việt Nam. |
| 20 | Chiến dịch Hồ Chí Minh 1975 — 3 phần: P1 Buôn Ma Thuột→HCM · P2 vòng vây (ep20c) · P3 Sài Gòn 30/4 (ep20b) | bộ đội xe tăng · quân Sài Gòn | `episodes/ep20_hcm1975/` (+ các phần) | `output/<ep>/<ep>.mp4` | ep20 2:42 · ep20c 2:34 · ep20b 2:34 | xong, chưa đăng; các phần nối liền theo thứ tự thời gian, đã rà soát độc lập. |
| 21 | Việt Bắc thu đông 1947 — 3 phần: P1 nhảy dù Bắc Kạn · P2 kế hoạch→sông Lô (ep21b) · P3 Đường số 4, Pháp rút (ep21c) | du kích Việt Bắc · lính dù Pháp | `episodes/ep21_vb1947/` (+ các phần) | `output/<ep>/<ep>.mp4` | ep21 2:40 · ep21b 2:22 · ep21c 2:36 | xong, chưa đăng; các phần nối liền theo thứ tự thời gian, đã rà soát độc lập. |
| 22 | Khởi nghĩa Bà Triệu 248 — 1 phần: 1 video (nguồn mỏng: chủ yếu Wikipedia + Toàn thư/Cương mục) | Bà Triệu · Lục Dận | `episodes/ep22_bt248/` (+ các phần) | `output/<ep>/<ep>.mp4` | ep22 2:46 | xong, chưa đăng; các phần nối liền theo thứ tự thời gian, đã rà soát độc lập. |
| 23 | Dạ Trạch (thế kỷ 6) — 2 phần: P1 Dạ Trạch · P2 sau chiến thắng (ep23b) | Triệu Quang Phục · Trần Bá Tiên | `episodes/ep23_dt550/` (+ các phần) | `output/<ep>/<ep>.mp4` | ep23 2:41 · ep23b 2:40 | xong, chưa đăng; các phần nối liền theo thứ tự thời gian, đã rà soát độc lập. |
| 24 | Ấp Bắc 1963 — 3 phần: P1 trước ngày nổ súng (ep24b) · P2 trận đánh (ep24) · P3 một trận hai cách kể (ep24c) | Quân Giải phóng · cố vấn Mỹ (nguồn mỏng: Wikipedia + blog + virtualwall) | `episodes/ep24b_ab1963/` (+ các phần) | `output/<ep>/<ep>.mp4` | ep24b 2:46 · ep24 2:37 · ep24c 2:48 | xong, chưa đăng; các phần nối liền theo thứ tự thời gian, đã rà soát độc lập. |
| 25 | Quảng Trị 1972 — 3 phần: P1 mùa xuân tiến công (ep25b) · P2 phản công Lam Sơn 72 (ep25c) · P3 Thành cổ 81 ngày đêm (ep25) | bộ đội Thành cổ · TQLC Sài Gòn | `episodes/ep25b_qt1972/` (+ các phần) | `output/<ep>/<ep>.mp4` | ep25b 2:42 · ep25c 2:42 · ep25 2:50 | xong, chưa đăng; các phần nối liền theo thứ tự thời gian, đã rà soát độc lập. |

| 26 | LOẠT NHÂN VẬT — nhân vật 01: Lý Công Uẩn — 3 phần: P1 cậu bé chùa Cổ Pháp (fig01_lcu) · P2 chiếu dời đô (fig01b_lcu) · P3 đế nghiệp, Thăng Long (fig01c_lcu) | 974–1028 | Lý Công Uẩn · sư Vạn Hạnh | `episodes/fig01_lcu/` (+ b, c) | `output/<ep>/<ep>.mp4` | P1 2:28 · P2 2:30 · P3 2:20 | phong cách chibi mới (`chibi2.js`, `fig2.js`), intro/outro riêng `fintro`/`foutro`; chưa đăng |

Lưu ý tránh trùng: hai trận trên đều là Bạch Đằng nhưng khác năm/phe — **không** làm "Bạch Đằng" lần thứ ba (981 Lê Hoàn là trận khác, nếu muốn làm phải xác nhận với người dùng). Chương Dương/Hàm Tử (1285) thuộc cuộc kháng chiến Nguyên Mông nhưng là trận riêng, chưa làm.
## 1b. LỘ TRÌNH SERIES "Các trận đánh lịch sử Việt Nam" (làm theo THỨ TỰ này)

**Tập 06–15 đã làm xong (xem mục 1).** Khi người dùng nói "làm tập tiếp" thì lấy trận kế tiếp trong danh sách dự phòng (hỏi người dùng chọn). Mỗi trận vẫn phải qua quy trình ở mục 2 (kiểm chứng ≥2 nguồn uy tín, không bịa số liệu); năm/tên ở đây chỉ là gợi ý **phải kiểm tra lại** khi làm. Làm xong thì chuyển dòng sang bảng mục 1 và đánh dấu ✅ ở đây.

Thứ tự theo "mùa": mùa 1 (tập 01–05) đã xong (Nguyên Mông, Tống, Nam Hán, Minh). Mùa 2 đi từ thời Bắc thuộc đến Lý, Trần; mùa 3 từ Hồ, Lê đến Tây Sơn; mùa 4 là thời cận–hiện đại.

| Tập | Trận | Năm | Hai phe (người dẫn gợi ý) | Ghi chú / điểm cần kiểm chứng kỹ |
|-----|------|-----|---------------------------|----------------------------------|
| 06 | Khởi nghĩa Hai Bà Trưng (Mê Linh – Lãng Bạc) | 40–43 | Trưng Trắc · Mã Viện | Năm khởi nghĩa 40 và thất bại 43 (sử cũ vs. sử hiện đại); nơi cuối cùng (Cấm Khê / Lãng Bạc) và cái chết của hai Bà còn tranh cãi → "tương truyền". Cần hình ảnh nữ tướng mới (cast), voi trận. |
| 07 | Lê Hoàn đại phá quân Tống (Bạch Đằng – Chi Lăng) | 981 | Lê Hoàn · Hầu Nhân Bảo | Chi tiết hai trận (Bạch Đằng 981, Chi Lăng 981) nguồn lệch nhau; trùng địa danh với tập 02/04 → phải nhấn "khác năm, khác phe, khác tướng"; hỏi người dùng nếu muốn đổi tên. |
| 08 | Lý Thường Kiệt tiến công Ung Châu (đánh trước chặn giặc) | 1075–1076 | Lý Thường Kiệt · Tô Giám | Tiền đề của tập 03; tránh lặp lại nội dung (tập 03 đã nói ngắn gọn). Ngày tháng: đối chiếu lịch âm/dương. |
| 09 | Đông Bộ Đầu (kháng chiến Nguyên Mông lần 1) | 1258 | Trần Thái Tông · Ngột Lương Hợp Thai | Ngày 29/1/1258 hay lịch âm; quân số bỏ; "đầu thần chưa rơi xuống đất" là lời Trần Thủ Độ — chỉ đơn nguồn trước, kiểm tra. |
| 10 | Bô Cô (Hậu Trần) | 1408 | Trần Quý Khoáng · Trương Phụ | Chọn trận có đủ nguồn; người dẫn: Trần Quý Khoáng (Trùng Quang) / Giản Định Đế (khác nhau theo trận). Phải phân biệt hai trận Bô Cô – Đông Bộ Đầu cùng thời kỳ. |
| 11 | Tốt Động – Chúc Động (khởi nghĩa Lam Sơn) | 1426 | Lê Lợi · Vương Thông | Tiền đề của tập 04; ngày/tháng (cuối 1426) lệch giữa nguồn → chỉ nói "cuối năm". |
| 12 | Rạch Gầm – Xoài Mút | 1785 | Nguyễn Huệ · Xiêm | Năm 1785; số quân Xiêm bỏ; tránh nói quá về "5 vạn". |
| 13 | Ngọc Hồi – Đống Đa | 1789 | Quang Trung (Nguyễn Huệ) · Tôn Sĩ Nghị | Ngày giáp Tết Kỷ Dậu (âm lịch) → đối chiếu dương lịch; lời hiệu triệu và lời Hoàng Lê nhất thống chí là nguồn thứ cấp. |
| 14 | Trận Cầu Giấy (Hà Nội) | 1873 | Nguyễn Tri Phương / Hoàng Tá Viêm · Francis Garnier | Ngày 21/12/1873; nguồn tiếng Pháp và tiếng Việt cần đối chiếu. |
| 15 | Điện Biên Phủ | 1954 | Võ Nguyên Giáp · Christian de Castries | Nhiều giai đoạn (13/3–7/5/1954); chỉ nêu mốc chắc chắn; số liệu quân bỏ; trận lớn → có thể cần video nhịp nhiều hơn (nhưng vẫn < 3 phút). |

Đã xét và LOẠI (12/2026): Tây Kết 1285 (không đọc được nguồn, dễ trùng tập 05); Phùng Hưng 791 (các nguồn lệch năm khởi nghĩa 785/791/Đại Lịch, thời gian cầm quyền 7 hay 11 năm, người cố vấn Đỗ Anh Hàn/Đỗ Anh Luân → không đủ chuẩn kiểm chứng); Dương Đình Nghệ 931 (hậu quả 937 trùng bối cảnh tập 02); Cầu Giấy 1883 (trùng địa danh/đề tài tập 14).
Ứng viên dự phòng (đưa vào bảng khi người dùng muốn): Vạn Kiếp (1285–1288), Ba Đình 1886–87, Chí Hòa 1861, Vạn Tường 1965, Đường 9 Nam Lào, Mậu Thân 1968 (chưa kiểm chứng). Bà Triệu, Dạ Trạch, Ấp Bắc, Thành cổ Quảng Trị đã làm (tập 22–25) — **không** trùng nội dung tập 01/05, Đông Bộ Đầu → đã có tập 09.

## 2. Các bước (theo thứ tự)

1. **Chọn trận**: đối chiếu bảng trên. Người dùng thường gửi sẵn kịch bản + storyboard 8 cảnh; "cải thiện hoặc làm theo ý bạn" nghĩa là được tự sửa kịch bản.
2. **Kiểm chứng lịch sử (bắt buộc, luôn luôn đúng mốc)**: người dùng nhấn mạnh "không được phép sai các mốc lịch sử". Kể cả khi kịch bản do người dùng gửi, vẫn phải kiểm lại từng năm/tên/địa danh/diễn biến trước khi viết lời đọc.
   - **Nguồn uy tín**: ưu tiên sử liệu gốc và công trình sử học (Đại Việt sử ký toàn thư, Việt sử lược, Tống sử/Nguyên sử qua bản dịch/nghiên cứu), Wikipedia có chú thích dẫn nguồn, báo/tạp chí của cơ quan nhà nước hoặc viện nghiên cứu (Viện Sử học, tạp chí chuyên ngành, báo Nhân Dân, Quân đội nhân dân…). Không dựa vào blog/mạng xã hội/video không dẫn nguồn.
   - **Đối chiếu ít nhất 2 nguồn độc lập** cho mỗi mốc ngày/năm và sự kiện chính; dùng WebSearch rồi đọc trang gốc (agent `web-fetch`) khi cần ngày chính xác. Không tin bản tóm tắt tự động: đọc văn bản gốc.
   - Mốc nào chỉ có 1 nguồn hoặc các nguồn lệch nhau (quân số, thương vong, ngày chính xác, tác giả...) thì **bỏ hoặc nói chung/"tương truyền"**, không chọn bừa. Đổi lịch âm/dương phải kiểm lại.
   - **Lưu nguồn**: ghi các nguồn đã dùng và những điểm đã sửa/bỏ vào mục "Mốc đã kiểm" của nhật ký playbook (hoặc `episodes/<id>/sources.md`). Khi báo cáo cho người dùng, nêu rõ mốc nào đã đối chiếu, mốc nào bỏ vì nguồn bất đồng.
   - Không dùng tên/khái niệm thời sau cho thời trước (938 không gọi "Đại Việt").
   - Không dùng tên thời sau cho thời trước (938 không gọi "Đại Việt" → "quân ta"/"quân của Ngô Quyền").
   - Chi tiết các nguồn bất đồng (ai bắt tướng địch, số quân...) thì **bỏ hoặc nói chung**, không chọn bừa.
   - Ghi những điểm đã sửa trong nhật ký playbook.
3. **Kịch bản** `episodes/<id>/script.md`: 5 phần (Mở đầu · Bối cảnh · Kế hoạch · Diễn biến · Kết quả & dấu ấn), ~40–45 nhịp, thân ≈ 2:25–2:35 (intro 5,2 s + outro 9 s + thân phải < 3:00). **Không nói tên kênh trong thân** (intro/outro lo); kết bằng câu chốt của trận. `build_beats.py` (copy từ tập gần nhất) tách nhịp, đổi số/năm sang chữ đọc, sinh `beats.json` + `voice/run.py`.
4. **Nhân vật**: hai người dẫn = hai phe của trận, vẽ bằng code (`studio/characters/cast.js`, mũ trong `HATS` ở `rig.js`, áo `outfit()`); không dùng ảnh AI, không dùng lại nhân vật của trận khác. Biểu cảm đổi theo diễn biến qua `mood`.
5. **Cảnh** `episodes/<id>/plan.js`: dùng lại `studio/engine/scenes_war.js` + `war.js` (armada, warmap, banner, triple, titlecard, march, village, naval, ambush, stakes, river, date, result, invasions, victory, lessons, endcard, hero, events, coloa, endcard2, intro/outro). Cần cảnh mới thì thêm vào đó, đừng tạo engine riêng. Mô hình `river` (mực triều `lv` + giai đoạn `ph`) dùng cho trận thủy chiến; cao trào dùng `cam {shake, pulse}`. Nhãn bọc `<!--UI-->…<!--/UI-->` để không bị zoom. Duyệt ảnh tĩnh (`render_ep.mjs <ep> still t1,t2,…`) trước khi render đầy đủ; nhớ ảnh tĩnh trước khi có giọng chỉ là giờ ước lượng.
6. **Giọng**: VieNeu "Hải Đăng" trên Kaggle (`bash studio/tools/kaggle_run.sh <ep>`, luật trong CLAUDE.md: QUEUED → xóa + đẩy lại; một key/job; không tự đổi key — key 1 hay nghẽn, hỏi người dùng rồi dùng `KEY_IDX=2`). Sửa một câu: job nhỏ chỉ gồm câu đó rồi thay file wav. `timeline_ep.py <ep>` sau khi có wav.
7. **Âm thanh**: `episodes/<id>/sfx.json` (cue theo id nhịp) → `python -X utf8 studio/tools/sfx_ep.py <ep>`; lấy bản của trận gần nhất làm mẫu (nền, biển, trống, tù và, va chạm, lửa, boom kết).
8. **Render**: Node 22 (`C:/Users/as/AppData/Local/nvm/v22.22.2/node.exe studio/tools/render_ep.mjs <ep> frames 4`, ~4 khung/s, ~20 phút). Đổi độ dài, tên kênh hay `BRAND` ⇒ phải render lại **toàn bộ** (thanh tiến trình theo tổng thời lượng). Khung đã có thì bỏ qua (xóa `build/<ep>/frames` khi cần làm lại).
9. **Ghép**: mux thân (voice 1.0 + sfx 0.55, `amix normalize=0`, `alimiter 0.95`, crf 18) → `python -X utf8 studio/tools/attach_hist.py <ep> <thân.mp4> output/<ep>/<tên>.mp4` (intro + thân + outro). Kiểm tra độ dài < 3:00 và `volumedetect` (max ≈ -0.3 dB).
10. **Kết thúc**: cập nhật bảng ở mục 1, nhật ký playbook (bài học mới), README nếu có công cụ mới. **Chỉ commit/push khi người dùng bảo**, trên nhánh `histories`. Video mp4 và `build/` không commit.

## 3. Nhận diện kênh (đã cố định)
- Tên: **MỘT PHÚT SỬ VIỆT** (`BRAND.name`), nhãn `TRẬN NN`, series "CÁC TRẬN ĐÁNH LỊCH SỬ VIỆT NAM", theme `history`, màu nhấn `#c8312b`.
- Ảnh gốc của người dùng: `studio/assets/brand/` (huy hiệu trống đồng + kiếm, banner, bản nền đỏ). Intro `episodes/hintro`, outro `episodes/houtro` (giọng `episodes/hbrand`) đã làm xong — **dùng lại**, không làm lại; chỉ ghép bằng `attach_hist.py`.

## 4. Lỗi hay gặp
- Node mặc định 16 không chạy được render → dùng Node 22.
- Cổng 8140 bận khi render song song → đặt `PORT=81xx` khác nhau.
- Nhãn bị cắt khi zoom camera → bọc `UI`.
- Logo trộn `screen` lộ viền vuông nếu thiếu mặt nạ tròn; ảnh phải nằm trong `BRAND.assets` để được tải trước (không thì khung đầu trắng).
- Lời đọc thay đổi mà quên chạy lại timeline/sfx → lệch âm thanh với hình.
- Ổ đĩa đầy (ENOSPC): render ghi ~1 GB khung JPG mỗi phần; ổ D đầy làm `render_ep.mjs` chết, `build_part.py` báo rc 0 nhưng không có mp4. Luôn kiểm tra `RESULT` + có mp4, ổ D còn ≥ 3 GB, xoá `build/<ep>/frames` và `body.mp4` sau khi xong.
- Số beat thực (beats.json) ≠ số beat trong `plan.js`/`sfx.json` (ví dụ giọng đọc chỉ 34 beat mà plan còn cảnh `endcard2` ở beat 35): `sfx_ep.py` báo KeyError, render báo `Cannot read properties of undefined (reading 'start')`. Sửa plan/sfx cho khớp số beat trước khi render.

## Đăng mạng xã hội (MANDATORY)

- **Mọi bài đăng, ở mọi nền tảng (YouTube, Facebook, TikTok, ...), PHẢI có thumbnail/ảnh bìa** (`output/<ep>/thumbnail_v.jpg`); thumbnail là một phần thu hút người xem. Không đăng video thiếu thumbnail.
- Buffer API không nhận ảnh bìa riêng cho Facebook và TikTok (`thumbnailUrl` bị từ chối; `thumbnailOffset` chỉ hỗ trợ Instagram/TikTok/Pinterest). Cách làm: chèn `thumbnail_v.jpg` làm 0,2 s đầu video (`publish_tiktok.bake`). `publish_facebook.py` (Reels lên fanpage Một Phút Sử Việt) dùng cách này và dừng nếu thiếu ảnh bìa.
- Gói Buffer free: tối đa 10 bài chờ mỗi kênh.

## 5. HƯỚNG MỚI (12/2026): loạt "Những con người làm nên lịch sử Việt Nam"

Loạt "Các trận đánh" đã đóng (tập 01–25). Từ nay mỗi nhân vật = một tập (mã `figNN_<tên>`), chia phần như mục 0 (mỗi phần 2:30–2:55, mặc định 2–3 phần). Mọi quy tắc độ dài, kiểm chứng ≥2 nguồn, thumbnail, intro/outro giữ nguyên. Khác biệt:
- **Người dẫn**: nhân vật chính + (tùy tập) một người đối thoại/đối trọng. Vẽ bằng code, không dùng lại nhân vật cũ.
- **Cấu trúc phần**: P1 xuất thân – bối cảnh · P2 sự nghiệp, quyết định then chốt · P3 di sản, đánh giá của hậu thế (nêu cả tranh luận học thuật).
- **Cẩn trọng**: năm sinh/mất, chức tước, thơ văn/lời nói trích dẫn phải có nguồn gốc rõ; giai thoại ghi "tương truyền"; không tô hồng hay bôi đen, không áp khái niệm hiện đại.
- Thân phim đổi nhãn "TRẬN NN" thành "NHÂN VẬT NN", series "NHỮNG CON NGƯỜI LÀM NÊN LỊCH SỬ VIỆT NAM" (cần chỉnh `BRAND`/intro: hỏi người dùng trước khi dựng lại intro).

### Lộ trình dự kiến (chọn tập kế tiếp cùng người dùng; mọi mốc phải kiểm lại)
| Tập | Nhân vật | Gợi ý trục kể |
|-----|----------|---------------|
| fig01 | Lý Công Uẩn | từ cửa chùa đến Chiếu dời đô 1010 |
| fig02 | Trần Thủ Độ | quyền thần dựng nhà Trần, các tranh luận |
| fig03 | Nguyễn Trãi | Bình Ngô đại cáo, vụ án Lệ Chi Viên 1442 |
| fig04 | Lê Thánh Tông | Bộ luật Hồng Đức, cải cách hành chính, mở cõi |
| fig05 | Hồ Quý Ly | cải cách và thất bại |
| fig06 | Chu Văn An | thầy giáo, "thất trảm sớ" (kiểm chứng) |
| fig07 | Lương Thế Vinh | trạng Lường, toán học, Đại thành toán pháp |
| fig08 | Hải Thượng Lãn Ông Lê Hữu Trác | thầy thuốc, Thượng kinh ký sự |
| fig09 | Nguyễn Trường Tộ | những bản điều trần canh tân |
| fig10 | Phan Bội Châu | Đông du, Duy Tân hội |
| fig11 | Nguyễn Du | đời và Truyện Kiều |
| fig12 | Lê Quý Đôn | học giả, Phủ biên tạp lục |

Ưu tiên nhân vật có tư liệu dồi dào; nhân vật nguồn mỏng thì tìm thêm hoặc đổi.

### Phong cách vẽ của loạt nhân vật (từ 12/2026, người dùng yêu cầu)
Giữ quy trình HISTORIES (9:16, Kaggle voice, `build_part.py`) nhưng vẽ theo phong cách VIDEOS_2D_3D: nhân vật chibi đầu to tô cel (`studio/characters/chibi2.js`, bảng `CH2`), nền tranh nhiều lớp + bloom + grain (`studio/engine/fig2.js`, cảnh `fgs2`), `BRAND.full = true` (nhân vật to toàn màn hình, chữ mỏng phía trên, phụ đề phía dưới). Kế hoạch cảnh sinh bằng `episodes/fig01_lcu/gen_plan.py` (khớp theo đầu câu). Ảnh bìa: `studio/engine/thumb_fig.html` (tự chạy trong `build_part.py` cho mã `fig*`). Ghép intro/outro riêng: `BRAND_PFX=f python studio/tools/attach_hist.py ...`. Render cần `npm i puppeteer-core` ở gốc repo (node_modules không commit).

> Quy tắc hình ảnh của loạt nhân vật (cảnh minh họa, cổng duyệt 9/10, log chấm điểm): xem `docs/FIGURE_DESIGN_RULES.md` và `docs/FIGURE_REVIEW_LOG.md`.
