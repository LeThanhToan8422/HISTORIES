import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, vòng vây đã khép lại quanh Sài Gòn, và Quân đoàn hai nhắm vào Dinh Độc Lập.", "Sáng ngày ba mươi tháng bốn năm một nghìn chín trăm bảy mươi lăm, các cánh quân tiến vào trung tâm thành phố.", "Trên đường phố, xe tăng chạy về phía Dinh.", "Chỉ trong ít giờ nữa, cuộc chiến tranh kéo dài hai mươi năm sẽ khép lại.", "Đây là phần ba, phần cuối của Chiến dịch Hồ Chí Minh.", "Trong lúc ấy, cuộc sơ tán của Mỹ bằng trực thăng vẫn tiếp diễn.", "Đại sứ Mỹ rời Sài Gòn bằng trực thăng vào rạng sáng ngày ba mươi tháng bốn.", "Ở Dinh Độc Lập, Tổng thống Dương Văn Minh nhậm chức mới hai ngày.", "Cuộc sơ tán của Mỹ kết thúc vào sáng hôm ấy.", "Sáng ngày ba mươi tháng bốn, pháo ta bắn vào Tân Sơn Nhất và Bộ Tổng tham mưu.", "Khoảng mười giờ ba mươi, Biệt khu Thủ đô bị chiếm.", "Cùng lúc, xe tăng của Lữ đoàn hai trăm linh ba, Quân đoàn hai, tiến đến Dinh Độc Lập.", "Có hai chiếc xe tăng được nhắc đến nhiều nhất: xe tám trăm bốn mươi ba và xe ba trăm chín mươi.", "Chiếc ba trăm chín mươi húc đổ cổng chính của Dinh.", "Giờ chính xác các sự kiện được ghi lại khác nhau, tùy theo từng tài liệu.", "Khoảng mười một giờ ba mươi, lá cờ được kéo lên nóc Dinh.", "Theo kết luận chính thức, người cắm cờ là Bùi Quang Thận.", "Bộ đội ta vào Dinh, tìm thấy Tổng thống Dương Văn Minh cùng nội các ở tầng hai.", "Theo kết luận chính thức, ông Phạm Xuân Thệ, phó trung đoàn trưởng Trung đoàn sáu mươi sáu, dẫn người vào Dinh bắt giữ nội các.", "Cũng theo kết luận ấy, ông Bùi Văn Tùng, chính ủy Lữ đoàn hai trăm linh ba, soạn và đọc bản tuyên bố tiếp nhận đầu hàng.", "Theo một số tài liệu, ông Minh nói rằng họ đã chờ để bàn giao chính quyền.", "Phía ta đáp rằng không có gì để bàn giao, chỉ còn đầu hàng vô điều kiện.", "Dương Văn Minh tuyên bố đầu hàng vô điều kiện.", "Bản tuyên bố cũng được phát trên đài phát thanh Sài Gòn.", "Cuộc chiến tranh kéo dài hai mươi năm kết thúc.", "Chiến dịch không dừng lại ở Sài Gòn.", "Ngày một tháng năm, thị xã Cà Mau được giải phóng.", "Đến ngày hôm ấy, toàn bộ đất liền miền Nam đã được giải phóng.", "Năm một nghìn chín trăm bảy mươi sáu, đất nước được thống nhất về mặt nhà nước.", "Kế hoạch ban đầu của Bộ Chính trị là hai năm.", "Từ Buôn Ma Thuột đến Sài Gòn, mục tiêu ấy được hoàn thành chưa đầy hai tháng.", "Bức điện ngày một tháng bốn đề ra: bắt đầu và kết thúc trong tháng bốn.", "Chiến dịch Hồ Chí Minh kéo dài năm ngày, từ ngày hai mươi sáu đến ngày ba mươi tháng bốn.", "Hai chiếc xe tăng tám trăm bốn mươi ba và ba trăm chín mươi sau này được công nhận là bảo vật quốc gia.", "Ngày ba mươi tháng bốn từ đó được ghi nhớ là ngày giải phóng miền Nam, thống nhất đất nước."]
v = Vieneu()
out = []
for i, t in enumerate(LINES, 1):
    t0 = time.time()
    a = None
    for attempt in range(3):
        try:
            a = v.infer(t, voice="Hải Đăng"); break
        except Exception as e:
            print("retry", i, repr(e)[:120], flush=True)
    if a is None: out.append({"id": i, "sec": 0}); continue
    v.save(a, f"/kaggle/working/b{i:03d}.wav")
    out.append({"id": i, "sec": len(a) / 48000})
    if i % 10 == 0: print(i, "done", flush=True)
json.dump(out, open("/kaggle/working/durations.json", "w"))
print("TOTAL SEC", sum(o["sec"] for o in out))
