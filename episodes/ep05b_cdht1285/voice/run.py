import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, quân Nguyên vào Thăng Long giữa tháng hai năm một nghìn hai trăm tám mươi lăm và chỉ thấy một kinh thành bỏ trống.", "Chiếm được kinh đô, nhưng họ vẫn chưa bắt được vua Trần.", "Những tuần sau là khoảng thời gian khó khăn nhất của nhà Trần.", "Quân Nguyên ở phía bắc, và một đạo quân khác đang tiến lên từ phía nam.", "Quân Trần rút xuôi theo sông Hồng, và quân Nguyên đuổi theo.", "Tướng Trần Bình Trọng được giao chặn hậu ở vùng Đà Mạc, thuộc Khoái Châu ngày nay.", "Quân ít hơn nhiều, ông bị bắt.", "Theo Toàn thư, ông nhất quyết không hàng.", "Khi bị hỏi có muốn làm vương đất Bắc không, ông đáp rằng thà làm ma nước Nam.", "Ông bị giết vào khoảng cuối tháng hai hoặc đầu tháng ba năm một nghìn hai trăm tám mươi lăm.", "Nhờ trận chặn hậu ấy, vua tôi nhà Trần có thêm thời gian rút lui.", "Đầu tháng ba, đạo quân của Toa Đô từ Chiêm Thành đánh ra phía bắc.", "Toa Đô tiến qua Bố Chính, rồi vào Nghệ An và Thanh Hóa.", "Các tướng nhà Trần ở phía nam phải lui trước sức ép ấy.", "Ngày mười lăm tháng ba, Trần Ích Tắc cùng gia đình ra hàng quân Nguyên.", "Một người trong hoàng tộc đã quay lưng với triều đình.", "Trước đó, Trần Nhật Duật cũng phải rút lui khỏi mặt trận sông Chảy, về tận Bạch Hạc.", "Đó là lúc lòng người dễ dao động nhất.", "Theo sử cũ, vua Trần Nhân Tông hỏi Trần Quốc Tuấn nên đánh tiếp hay nên hàng.", "Ông đáp rằng nếu bệ hạ muốn hàng, xin hãy chém đầu thần trước.", "Đầu tháng bốn, Trần Quốc Tuấn đưa vua đi đường sông và đường biển về phía Thanh Hóa.", "Quân Nguyên đuổi theo nhưng không tìm thấy nhà vua.", "Có một chiếc thuyền giả được cho đi hướng khác để đánh lạc hướng truy binh.", "Giữa tháng bốn, Thoát Hoan phái Ô Mã Nhi đánh xuống Thiên Trường, và Toa Đô lại đánh vào Thanh Hóa.", "Cả hai đều không bắt được triều đình.", "Càng đi sâu, quân Nguyên càng xa hậu phương.", "Quân Nguyên chiếm được kinh thành, nhưng cũng bị căng ra trên một địa bàn quá rộng.", "Đường tiếp tế kéo dài, lương thực và khí giới dần thiếu hụt.", "Mùa hè đến, khí hậu nóng ẩm khiến quân phương bắc mỏi mệt.", "Thoát Hoan buộc phải gọi Toa Đô và Ô Mã Nhi trở về Thăng Long để hội quân.", "Trần Quang Khải báo tin ấy về triều đình.", "Vua Trần Nhân Tông cùng Trần Quốc Tuấn nhận ra đây là cơ hội.", "Cần chặn đạo quân phía nam, không cho họ hợp với quân chủ lực ở Thăng Long.", "Trần Nhật Duật cùng Nguyễn Khoái được giao đón đánh đoàn thuyền của Toa Đô.", "Ở phần sau, trận Hàm Tử, trận Chương Dương, và ngày kinh thành được giành lại."]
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
