import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Vương Thông đã vào Đông Quan với quân mới, còn nghĩa quân Lam Sơn đã tiến ra sát cửa ngõ.", "Giờ là những ngày đầu tháng mười một năm một nghìn bốn trăm hai mươi sáu.", "Tướng Minh bắt đầu ra khỏi thành để tìm quân Lam Sơn.", "Ngày năm tháng mười một dương lịch, Vương Thông chia quân làm ba đạo.", "Chính ông dẫn đạo chủ lực, đóng ở bến Cổ Sở trên sông Đáy, và cho bắc cầu phao qua sông.", "Phương Chính đóng ở cầu Sa Đôi, trên sông Nhuệ.", "Mã Kỳ và Sơn Thọ đóng ở cầu Thanh Oai.", "Lý Triện không để ba đạo quân ấy yên.", "Ông đặt phục binh ở đồng Cổ Lãm, rồi cho quân ra khiêu chiến và giả thua.", "Quân Minh đuổi theo đến cầu Tam La, nơi ruộng sâu bùn lầy.", "Phục binh đổ ra đánh.", "Theo sử cũ, hơn một nghìn quân Minh bị chém, và hơn năm trăm người bị bắt sống ở cầu Nhân Mục.", "Đạo của Phương Chính thấy vậy liền rút về Đông Quan.", "Hôm sau, Lý Triện và Đỗ Bí tiến đánh các trại ngoài của Vương Thông ở Cổ Sở.", "Lần này, quân Minh đã chuẩn bị sẵn.", "Chúng dùng khiên đan bằng tre, gài chông sắt bên trong, rồi giả vờ vứt khiên bỏ chạy.", "Voi chiến của nghĩa quân xông vào trại, giẫm phải chông và hoảng loạn.", "Nghĩa quân thất lợi và phải tạm lui.", "Đỗ Bí thấy khó chặn được địch.", "Ông phá doanh trại cũ, lui về giữ nơi hiểm yếu ở Cao Bộ, rồi cầu cứu Đinh Lễ, Nguyễn Xí và Trương Chiến.", "Ba tướng này đang đóng ở Thanh Đàm cùng đạo quân tinh nhuệ.", "Theo Đại Việt sử ký toàn thư, họ đem hơn ba nghìn quân và hai thớt voi, kéo đến Cao Bộ ngay trong đêm.", "Quân Lam Sơn bắt được một tên gián điệp của Minh.", "Qua hắn, họ biết rõ kế hoạch của Vương Thông.", "Đạo chủ lực của Vương Thông sẽ vượt sông Đáy ở Ninh Kiều, rồi tiến về Cao Bộ.", "Một đạo khác có kỵ binh và pháo sẽ đi vòng qua Tốt Động và Yên Duyệt, để đánh vào sau lưng nghĩa quân.", "Hai đạo hẹn nhau nghe tiếng pháo nổ thì cùng khép lại.", "Biết điều đó, Đinh Lễ, Lý Triện và các tướng quyết định giăng bẫy ở hai nơi.", "Tốt Động là cánh đồng trũng, nhiều bùn và cói, chỉ có một con đường nhỏ dẫn đến Cao Bộ.", "Chỗ này ngựa khó chạy, và quân đông cũng bị kéo dài thành hàng dài.", "Gò đống và cỏ cói rậm cho quân ta chỗ ẩn nấp.", "Chúc Động nằm dưới chân núi Chúc Sơn, cách Tốt Động khoảng sáu cây số, gần Ninh Kiều.", "Ở đây, quân ta chặn đường lui và đánh vào sau lưng địch.", "Nghĩa quân chia thành những nhóm nhỏ, mang vũ khí nhẹ, nấp hai bên đường.", "Ở phần sau, tiếng pháo sẽ vang lên.", "Nhưng lần này, nó không còn là hiệu lệnh của quân Minh."]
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
