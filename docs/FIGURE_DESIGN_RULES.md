# Loạt "Những con người làm nên lịch sử Việt Nam" — quy tắc hình ảnh & cổng duyệt 9/10

Tham khảo từ `D:\Projects\VIDEOS_2D_3D\series\tay_du_ky\docs\DESIGN_RULES.md`, chỉnh cho khổ 9:16 và lối kể "giọng dẫn + hình minh họa". Kết quả các vòng duyệt ghi ở `docs/FIGURE_REVIEW_LOG.md`.

## 0. Nguyên tắc kể chuyện (người dùng yêu cầu, 12/2026)
- Thoại chỉ là **giọng dẫn**. Nhân vật KHÔNG nhép miệng, không quay ra "nói" với người xem.
- Mỗi câu dẫn = một **cảnh minh họa đúng nội dung câu đó**: ai, ở đâu, đang làm gì (bế con, quỳ tâu, giảng kinh, dàn quân...). Nhiều nhân vật, có hành động, có đạo cụ.
- Chữ trên hình tối thiểu: nhãn nhỏ góc trên (năm / địa danh). Phụ đề nằm dưới, nhân vật phải nằm trên vùng phụ đề (chân y ≤ ~1560, `BRAND.capTop` ≈ 1640).
- Mỗi 4–6 giây đổi góc máy hoặc cảnh; camera luôn chuyển động chậm.

## 1. Vai trò và cổng duyệt
Claude làm hai vai tách bạch: người thiết kế và người review khó tính. **Mọi hạng mục ≥ 9/10 mới dùng; dưới 9 là KHÔNG ĐẠT.** Lỗi nghiêm trọng (nhân vật chìm vào nền, sai chữ, cháy sáng, cắt xén, nhân vật dính vào nhau, lỗi vẽ rõ, sai nhận dạng) = trượt dù điểm khác cao.
Phải nhìn ảnh thật ở 3 mức trước khi chấm: (a) toàn khung, (b) crop 100% từng nhân vật/đạo cụ, (c) khung thật trong video (có phụ đề, nhãn, hậu kỳ). Ghi điểm từng hạng mục + danh sách lỗi + việc sửa vào `FIGURE_REVIEW_LOG.md`, báo điểm thật cho người dùng (điểm của người dùng là cuối cùng). Sửa xong phải review lại toàn bộ hạng mục bị ảnh hưởng.
Thang: 10 không tìm ra lỗi · 9 chỉ lỗi cực nhỏ · 8 đẹp nhưng người tinh ý thấy lỗi · ≤7 lỗi rõ.

## 2. Nhân vật
- Chibi đầu to, tô cel, viền mực đậm nhạt (dày hơn ở dưới-phải), bóng dưới cằm, bóng đất, điểm sáng, viền sáng (rim). Mắt có tròng + 2 điểm sáng, có mũi, không mi cong dài.
- Mỗi nhân vật 1 silhouette và phụ kiện riêng (mũ, râu, áo, vật cầm). Không đổi thiết kế nhân vật đã duyệt.
- **Dáng không đứng thẳng đối xứng**: luôn nghiêng đầu/thân nhẹ (`tilt`), thở, chớp mắt. Có đủ dáng: đứng, đi, ngồi, quỳ, cúi chào, bế, cầm giáo/cờ, chỉ tay, giật mình, nằm.
- Nhân vật chịu ánh sáng của cảnh: phủ tông màu cảnh, viền sáng ở phía có nguồn sáng, bóng đổ cùng hướng, bóng tiếp xúc dưới chân. Phải **nổi** khỏi nền sau lưng (tương phản giá trị/màu).
- Kích cỡ: nhân vật chính cao ≈ 620–740 px, phụ 450–560 px (khổ 1080×1920). Không chồng lên nhau che mặt.

## 3. Bối cảnh
- Tầng lớp: trời/xa (nhòe, sương) → trung cảnh → mặt đất có **chất liệu** (cỏ, gạch, ván; mặt phẳng một màu là lỗi) → đạo cụ có bóng tiếp xúc → **tiền cảnh mờ làm khung** → bụi/bokeh/tia sáng.
- Ánh sáng ấm/lạnh tương phản, có nguồn sáng chính, bloom vừa phải, không cháy trắng, không đen bệt, grain + vignette nhẹ.
- Viền nền mềm hơn viền nhân vật. Vùng diễn (giữa-dưới khung) không đặt chi tiết sặc sỡ/gắt.
- Chữ trong cảnh: đủ dấu, đúng chính tả.

## 4. Rubric (mỗi mục ≥ 9)
Nhân vật: nhận dạng & silhouette · giải phẫu & dáng · biểu cảm · trang phục & phụ kiện đúng thời đại · chất lượng render · nhất quán · tích hợp vào cảnh.
Bối cảnh: bố cục & vùng diễn · chiều sâu (có tiền cảnh) · ánh sáng & màu · chi tiết & chất liệu · tương phản với nhân vật · kỹ thuật (cháy, artefact, chữ) · chi tiết kể chuyện **đúng với câu dẫn** · sẵn sàng chuyển động.
Cảnh dựng: minh họa đúng lời dẫn · nhịp cắt · phụ đề đọc được · âm thanh · không lỗi hình.

## 5. Kỹ thuật
- Cảnh `story` (`studio/engine/story.js`); mỗi cảnh mẫu nằm trong `episodes/<ep>/story_samples.js`, xem bằng `studio/engine/storytest.html?i=<n>&t=<giây>` + `studio/tools/shot.mjs` (Node 22).
- Thử 1 khung cho MỌI cảnh trước khi render đầy đủ; xóa khung/`body.mp4` sau khi ghép xong.
- Giọng: VieNeu qua Kaggle, đã kiểm tra: khoảng lặng thừa chỉ ~7%, không cần làm lại; `timeline_ep.py` dùng GAP 0.2 s, đoạn mới 0.6 s.

## 6. Bài học đã chốt (từ vòng 1–3, 12/2026)
- Người dùng bác kiểu "nhân vật to đọc thoại"; muốn cảnh minh họa theo lời dẫn.
- Mỗi cảnh phải có: chất liệu mặt đất/sàn, tiền cảnh mờ làm khung, bóng đổ dưới chân, viền sáng theo hướng nguồn sáng, phủ tông màu cảnh, nhân vật hơi nghiêng (không đứng thẳng cứng).
- Vai phụ phải khác nhau (màu áo, mũ, râu, thể trạng, hình dáng đầu); hướng nhìn `look` tính theo hướng màn hình.
- Mắt quá to/tròn xoe = rùng rợn; bớt khi diễn "sợ".
- Giọng VieNeu qua Kaggle: khoảng lặng thừa ~7%, không cần làm lại.
