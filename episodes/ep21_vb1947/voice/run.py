import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ngày bảy tháng mười năm một nghìn chín trăm bốn mươi bảy.", "Trên bầu trời thị xã Bắc Kạn, những chiếc dù của quân Pháp bung ra.", "Họ nhắm vào đầu não kháng chiến của Việt Nam.", "Chiến dịch ấy mang tên Lê-a.", "Quân Pháp muốn đánh nhanh, thắng nhanh.", "Vì sao họ tin mình sẽ thắng?", "Đây là chiến dịch Việt Bắc thu đông năm một nghìn chín trăm bốn mươi bảy, phần đầu tiên.", "Từ cuối năm một nghìn chín trăm bốn mươi sáu, cuộc kháng chiến toàn quốc chống thực dân Pháp bùng nổ.", "Cơ quan lãnh đạo kháng chiến đặt ở căn cứ Việt Bắc, giữa núi rừng phía bắc.", "Ông Nguyễn Lương Bằng được giao tìm địa điểm cho các cơ quan của Đảng và Chính phủ.", "Các huyện Định Hóa, Đại Từ, Chợ Đồn, Sơn Dương và Chiêm Hóa được chọn làm an toàn khu.", "Còn phía Pháp thì sao?", "Đầu năm một nghìn chín trăm bốn mươi bảy, giải pháp chính trị của Pháp, nhằm lập một chính phủ thân Pháp, rơi vào bế tắc.", "Họ chuyển sang giải pháp quân sự.", "Tướng Va-luy, người chỉ huy cao nhất của quân Pháp ở Đông Dương, giao tướng Sa-lăng soạn kế hoạch tiến công Việt Bắc.", "Diệt và bắt cơ quan đầu não của kháng chiến.", "Tìm diệt chủ lực của ta.", "Phá tan căn cứ địa Việt Bắc.", "Kế hoạch này nằm trong chủ trương đánh nhanh thắng nhanh.", "Trong những tháng trước đó, Pháp được tăng viện lực lượng ở miền Bắc.", "Quân Pháp huy động hơn mười nghìn người.", "Bước đầu của kế hoạch mang tên Lê-a.", "Mục tiêu là vùng tam giác Bắc Kạn, Chợ Đồn, Chợ Mới.", "Pháp bố trí hai gọng kìm.", "Gọng kìm thứ nhất là quân dù, nhảy xuống Bắc Kạn, Chợ Mới và Chợ Đồn.", "Cùng lúc, bộ binh đi theo Đường số bốn từ Lạng Sơn lên Cao Bằng, rồi tiến xuống theo Đường số ba.", "Gọng kìm thứ hai đi bằng đường sông.", "Các tàu của Pháp ngược sông Lô và sông Gâm, hướng về Tuyên Quang và Chiêm Hóa.", "Hai gọng kìm phải khép lại ngay trên vùng đất đầu não của ta.", "Võ Nguyên Giáp chỉ huy chiến dịch.", "Ta đã nhận định Pháp có thể đánh lên Việt Bắc vào mùa thu đông.", "Cuối tháng chín, Hội nghị quân sự toàn quốc xác định phải giữ vững chủ lực, tiêu diệt từng bộ phận địch và bảo vệ căn cứ.", "Trên địa bàn chiến dịch, ta có bảy trung đoàn bộ binh, cùng các đại đội độc lập và dân quân du kích địa phương.", "Nhưng hướng tiến công cụ thể của Pháp vẫn chưa được xác định rõ.", "Ngày bảy tháng mười năm một nghìn chín trăm bốn mươi bảy, lính dù Pháp đổ xuống Bắc Kạn.", "Quân Pháp muốn bắt gọn cơ quan đầu não ngay từ cú đánh đầu.", "Nhưng cơ quan đầu não của ta không nằm trong tay họ.", "Theo đánh giá của phía ta, ta đã đoán chưa đúng hướng tiến công của Pháp.", "Vì thế trong thời gian đầu, ta bị bất ngờ.", "Bộ binh và đường sông vẫn đang tiến tới.", "Ở phần sau, một chiếc máy bay Pháp bị bắn rơi, và bản kế hoạch trên máy bay làm thay đổi cục diện."]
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
