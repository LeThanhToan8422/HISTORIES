import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Mùa thu năm một nghìn bốn trăm hai mươi bảy, hai đạo quân lớn của nhà Minh kéo vào nước ta.", "Chúng đến để giải cứu một thành trì đang bị vây ngặt: thành Đông Quan.", "Nhưng nghĩa quân Lam Sơn đã chờ sẵn, và họ không định đánh thành, mà định diệt gọn đoàn viện binh.", "Đây là chiến dịch Chi Lăng, Xương Giang, kể theo thứ tự thời gian, qua ba phần.", "Phần đầu là chuyện những tháng chuẩn bị, trước khi tiếng trống trận nổ ra.", "Năm một nghìn bốn trăm mười tám, Lê Lợi dựng cờ khởi nghĩa ở Lam Sơn, xưng là Bình Định vương.", "Cuối năm một nghìn bốn trăm hai mươi sáu, quân Lam Sơn đại thắng quân Minh ở Tốt Động và Chúc Động.", "Tướng Vương Thông phải lui về thành Đông Quan, nay là Hà Nội, và bị nghĩa quân vây chặt.", "Nhiều tướng của Lê Lợi muốn đánh thành ngay, để kết thúc chiến tranh cho sớm.", "Nhưng theo sử cũ, Lê Lợi cho rằng đánh thành là hạ sách.", "Ông chọn cách khác: cứ vây thành, chờ viện binh nhà Minh kéo đến, rồi tiêu diệt chúng ở ngoài.", "Triều Minh quả nhiên sai hai đạo quân sang cứu Vương Thông.", "Đạo thứ nhất do Liễu Thăng chỉ huy, đi từ Quảng Tây, vào nước ta qua ải Pha Lũy ở Lạng Sơn.", "Đạo thứ hai do Mộc Thạnh chỉ huy, đi từ Vân Nam, theo hướng Lê Hoa và Tuyên Quang.", "Theo Đại Việt sử ký toàn thư, hai đạo cộng lại khoảng mười lăm vạn người.", "Vì thế, Lê Lợi và Nguyễn Trãi, những người trực tiếp điều hành mặt trận, không chia sức đánh cả hai nơi cùng lúc.", "Quyết định then chốt là dồn sức đánh đạo quân của Liễu Thăng trước.", "Nếu đạo ấy bị đánh bại, Mộc Thạnh nhiều khả năng sẽ không dám tiến.", "Với Mộc Thạnh, nghĩa quân chỉ để lực lượng nhỏ cầm chân ở phía Lê Hoa.", "Chiến trường được chọn là ải Chi Lăng, ở Lạng Sơn.", "Đó là thung lũng hẹp giữa núi, có đầm lầy, nơi kỵ binh khó xoay trở.", "Lê Sát, Lưu Nhân Chú, Đinh Liệt cùng các tướng khác được giao khoảng một vạn quân tinh nhuệ cùng năm thớt voi, theo Toàn thư, mai phục từ trước.", "Phía sau, thành Xương Giang đã nằm trong tay nghĩa quân, chặn con đường tiến về Đông Quan.", "Phía trước thung lũng, ải Pha Lũy do Trần Lựu giữ.", "Nhiệm vụ của ông không phải giữ đến cùng, mà là vừa đánh vừa lùi.", "Ông rút dần từ Pha Lũy về ải Lưu, rồi về phía Chi Lăng.", "Mỗi lần quân ta lùi, quân Minh lại càng tin rằng mình đang thắng.", "Theo sử cũ, nghĩa quân còn gửi thư khuyên Liễu Thăng lui quân.", "Liễu Thăng không nghe.", "Ngày mười tám tháng chín âm lịch năm một nghìn bốn trăm hai mươi bảy, tức khoảng ngày tám tháng mười dương lịch, Liễu Thăng cho quân vượt biên giới tiến vào Pha Lũy.", "Ở phần sau, Liễu Thăng sẽ đuổi theo quân ta đến tận thung lũng Chi Lăng, nơi phục binh đã chờ sẵn."]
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
