import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Đầu tháng mười một năm một nghìn bốn trăm hai mươi sáu, một viên tướng nhà Minh tin rằng chỉ cần một trận là bắt gọn cả nghĩa quân Lam Sơn.", "Ông ta là Vương Thông, người vừa đến thành Đông Quan, nay là Hà Nội, cùng hàng vạn quân mới.", "Nhưng trước khi ông ta kịp ra tay, nghĩa quân đã tiến ra phía bắc, và đang chờ sẵn.", "Đây là trận Tốt Động, Chúc Động, kể theo thứ tự thời gian, qua ba phần.", "Phần đầu là chặng đường đưa quân Lam Sơn từ Nghệ An ra tới cửa ngõ Đông Quan.", "Năm một nghìn bốn trăm mười tám, Lê Lợi dựng cờ khởi nghĩa ở Lam Sơn, Thanh Hóa, chống ách đô hộ của nhà Minh.", "Cuối năm một nghìn bốn trăm hai mươi bốn, theo kế của Nguyễn Chích, nghĩa quân không ra bắc ngay, mà tiến vào Nghệ An để lập căn cứ vững chắc trước.", "Ở Khả Lưu và Bồ Ải, Trần Trí thua trận và phải rút về thành Nghệ An.", "Từ đầu năm một nghìn bốn trăm hai mươi lăm, nghĩa quân vây thành Nghệ An, rồi mở rộng sang những nơi khác.", "Giữa năm một nghìn bốn trăm hai mươi lăm, họ làm chủ Thanh Hóa và Diễn Châu.", "Tháng tám năm một nghìn bốn trăm hai mươi lăm, Trần Nguyên Hãn dẫn quân tiến vào Tân Bình và Thuận Hóa.", "Đầu năm một nghìn bốn trăm hai mươi sáu, phần lớn đất từ Thanh Hóa đến Thuận Hóa đã nằm trong tay nghĩa quân.", "Năm một nghìn bốn trăm hai mươi sáu, vua Minh sai Vương Thông làm Tổng binh, Mã Anh làm Tham tướng, đem khoảng năm vạn quân và năm nghìn ngựa sang cứu Đông Quan.", "Theo sử cũ, Lê Lợi nhận ra tinh binh nhà Minh đang dồn ở Nghệ An, nên các thành phía bắc yếu đi.", "Quân Lam Sơn chia làm ba đạo.", "Đạo thứ nhất do Phạm Văn Xảo, Lý Triện, Trịnh Khả và Đỗ Bí chỉ huy, tiến về phía tây Đông Quan để chặn viện binh từ Vân Nam.", "Đạo thứ hai do Lưu Nhân Chú và Bùi Bị chỉ huy, chặn viện binh từ Quảng Tây và Quảng Đông.", "Đạo thứ ba do Đinh Lễ và Nguyễn Xí chỉ huy, đi sau và đóng ở Thanh Đàm.", "Mùa thu năm một nghìn bốn trăm hai mươi sáu, Lý Triện đánh quân Minh ở Ninh Kiều, chém hơn hai nghìn người.", "Ngày hai mươi tháng mười dương lịch, Phạm Văn Xảo và Trịnh Khả đánh tan đạo viện binh hơn một vạn người từ Vân Nam do Vương An Lão chỉ huy.", "Cuối tháng mười năm một nghìn bốn trăm hai mươi sáu, Vương Thông vào thành Đông Quan và nắm quyền tổng chỉ huy.", "Quân Minh ở đây lúc này đông hơn nhiều, và sách sử ghi con số khác nhau, từ khoảng năm vạn đến hơn mười vạn người.", "Vương Thông không muốn ngồi yên trong thành.", "Theo các nghiên cứu quân sự, ông tự tin sẽ bắt gọn cả nghĩa quân trong một trận.", "Kế hoạch của ông là đánh tan lực lượng Lam Sơn quanh Đông Quan, rồi tiến thẳng vào Cao Bộ, nơi đóng quân chủ lực của đối phương.", "Nghĩa quân đoán trước nguy cơ ấy.", "Ở phần sau, Vương Thông chia quân làm ba đạo và ra khỏi thành.", "Những cuộc đụng độ đầu tiên sẽ đưa hai bên về phía cánh đồng Tốt Động."]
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
