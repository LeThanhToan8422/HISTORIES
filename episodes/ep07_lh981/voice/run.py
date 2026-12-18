import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Cuối năm chín trăm bảy mươi chín, nước Đại Cồ Việt mất cả vua lẫn con trưởng của vua gần như cùng một lúc.", "Chưa đầy một năm sau, quân nhà Tống đã sẵn sàng vượt biên giới.", "Họ tin rằng một nước vừa mất vua sẽ tự rối loạn, không cần đánh cũng đổ.", "Người phải gánh lấy việc nặng ấy là Lê Hoàn.", "Đây là phần một của trận Lê Hoàn đại phá quân Tống năm chín trăm tám mươi mốt.", "Năm chín trăm sáu mươi tám, Đinh Bộ Lĩnh dẹp loạn mười hai sứ quân, thống nhất đất nước.", "Ông đóng đô ở Hoa Lư, đặt quốc hiệu là Đại Cồ Việt.", "Triều đình phương Bắc cũng đã có những lần phong tước cho cha con nhà Đinh.", "Nhưng nền thống nhất ấy còn rất mới, chưa kịp bền chặt.", "Cuối năm chín trăm bảy mươi chín, vua Đinh Tiên Hoàng và con trưởng là Đinh Liễn bị ám sát.", "Người nối ngôi là Đinh Toàn, còn nhỏ tuổi.", "Lê Hoàn, giữ chức Thập đạo tướng quân, nắm binh quyền và đứng ra nhiếp chính.", "Trong triều bất ổn, nhiều nơi nổi lên chống đối.", "Tin ấy nhanh chóng đến tai triều đình nhà Tống.", "Có quan nhà Tống tâu rằng Đại Cồ Việt đang rối ren.", "Vua Tống Thái Tông thấy đây là dịp tốt để đưa quân xuống phía nam.", "Họ viện cớ Lê Hoàn chuyên quyền, lấn át ông vua còn nhỏ tuổi.", "Năm chín trăm tám mươi, Tống Thái Tông giao cho Hầu Nhân Bảo giữ chức vụ cao nhất của cuộc tiến quân.", "Cùng đi có các tướng Tôn Toàn Hưng, Lưu Trừng, Trần Khâm Tộ và Giả Thực.", "Đến mùa đông năm chín trăm tám mươi, nhà vua hạ chiếu chinh phạt.", "Theo sử cũ, vua Tống còn gửi thư với giọng ngạo mạn, đe dọa kẻ nào cưỡng lại sẽ bị trị tội.", "Quân Tống chia làm hai đạo, một đạo thủy, một đạo bộ.", "Các sách chép rằng họ tiến theo nhiều hướng, từ Lạng Sơn cho đến cửa sông Bạch Đằng.", "Số quân được các nhà nghiên cứu ước tính khoảng ba đến bốn vạn người.", "Tại Hoa Lư, triều đình bàn việc chống giặc.", "Đại tướng Phạm Cự Lạng cùng các tướng lĩnh đều thấy cần một người đủ uy tín cầm quân.", "Theo sử cũ, Thái hậu Dương Vân Nga sai lấy áo long cổn khoác lên người Lê Hoàn.", "Bà trao ngôi vua cho ông, để việc chống giặc có người đứng đầu.", "Cũng trong năm chín trăm tám mươi, giữa lúc giặc đang tới, Lê Hoàn lên ngôi, đặt niên hiệu Thiên Phúc.", "Về sau, sử gọi ông là Lê Đại Hành.", "Từ một vị tướng nhiếp chính, ông trở thành vua và trở thành tổng chỉ huy.", "Ông quyết định đích thân cầm quân.", "Ông cho dựng thành Bình Lỗ làm một trận địa quan trọng.", "Ông cho cắm cọc trên sông Bạch Đằng, như Ngô Quyền từng làm năm chín trăm ba mươi tám.", "Mục tiêu là chặn đạo thủy trên sông và cầm chân đạo bộ trên đường tiến.", "Còn phía bắc, quân Tống đã sẵn sàng tiến xuống.", "Ở phần sau, hai đạo quân Tống tiến vào đất ta, và trận đầu tiên nổ ra trên sông Bạch Đằng."]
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
