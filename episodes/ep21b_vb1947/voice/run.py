import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, lính dù Pháp đã nhảy xuống Bắc Kạn ngày bảy tháng mười năm một nghìn chín trăm bốn mươi bảy, mở đầu một gọng kìm lớn.", "Vì sao cuộc tiến công ấy vấp ngã ngay từ những tuần đầu?", "Một phần câu trả lời nằm trong một chiếc máy bay bị bắn rơi.", "Ngày chín tháng mười, một máy bay Pháp bị bắn rơi ở Cao Bằng.", "Trên máy bay có bản kế hoạch tiến công Việt Bắc của quân Pháp.", "Ngày mười ba tháng mười, Bộ Tổng chỉ huy nhận được bản kế hoạch ấy.", "Nhờ đó, Bộ Tổng chỉ huy nắm rõ Pháp định đánh những hướng nào.", "Bộ Tổng chỉ huy điều chỉnh phương án tác chiến.", "Các đại đội độc lập được đưa về địa phương để phát động chiến tranh du kích.", "Cách đánh chủ yếu là phục kích, tiêu hao và tiêu diệt từng bộ phận quân cơ động của địch.", "Lực lượng được chia lại thành ba mặt trận.", "Một là mặt trận sông Lô và Đường số hai.", "Hai là mặt trận Bắc Kạn và Đường số ba.", "Ba là mặt trận Cao Bằng và Đường số bốn.", "Giữa tháng mười, Thường vụ Trung ương Đảng ra một chỉ thị mang nhan đề Phải phá tan cuộc tiến công mùa đông của giặc Pháp.", "Chỉ thị nêu phương hướng rõ ràng.", "Giam chân địch trong những căn cứ vừa chiếm.", "Thực hiện vườn không nhà trống.", "Chặt đứt giao thông và liên lạc của địch.", "Bảo toàn chủ lực, chỉ đánh vào những điểm yếu.", "Ngày hai mươi mốt tháng mười, ta tấn công vào vị trí Pháp đang chiếm giữ ở Chợ Đồn.", "Những đòn đánh ngay trong vùng Pháp vừa chiếm ngày một nhiều hơn.", "Gọng kìm thứ hai của Pháp đi bằng đường sông, ngược sông Lô lên Tuyên Quang và Chiêm Hóa.", "Cánh quân này đã chiếm được hai nơi ấy.", "Ngày hai mươi bốn tháng mười, đoàn tàu Pháp từ Tuyên Quang đi xuôi, đến địa phận xã Chí Đám, huyện Đoan Hùng.", "Pháo binh của ta đã đặt trận địa sát bờ sông.", "Pháo nổ súng, bắn chìm hai tàu và làm hai tàu khác bị hư hại.", "Chiến thắng này phá vỡ bước đầu âm mưu của Pháp trong chiến dịch thu đông.", "Nhạc sĩ Văn Cao sau đó viết Trường ca Sông Lô để ngợi ca chiến thắng ấy.", "Các mũi quân Pháp không thể gặp nhau đúng như kế hoạch.", "Ngày hai mươi tám tháng mười, quân Pháp phải rút khỏi Bản Thi và Yên Thịnh.", "Từ một bản kế hoạch thu được, một chỉ thị kịp thời và những trận đánh trên đường tiếp tế, thế trận đã đổi chiều.", "Nhưng Pháp chưa bỏ cuộc.", "Ở phần sau, trận phục kích ở đèo Bông Lau trên Đường số bốn, ngày Pháp bỏ Chợ Đồn,", "và ngày cuối cùng của cuộc tiến công, khi Pháp rút khỏi Việt Bắc."]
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
