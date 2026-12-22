import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Hai Bà Trưng đánh đuổi thái thú Tô Định, và Trưng Trắc lên làm vua ở Mê Linh.", "Nhưng nhà Hán không chịu bỏ Giao Chỉ.", "Lần này, họ cử đến một vị tướng từng trải trận mạc.", "Vua Hán Quang Vũ phong Mã Viện làm Phục Ba tướng quân.", "Theo sử nhà Hán, Mã Viện từng chinh chiến nhiều năm ở miền tây bắc.", "Cùng đi có Lưu Long làm phó tướng, và Đoàn Chí chỉ huy đội thuyền lầu.", "Đây là chuyến viễn chinh đường dài xuống đất Giao Chỉ.", "Con số quân thì các sách chép không giống nhau.", "Hậu Hán thư chép khoảng hai vạn quân và hơn hai nghìn thuyền.", "Một số học giả hiện đại cho rằng quân chính quy chỉ khoảng một vạn.", "Dù thế nào, đây là một đạo quân lớn, đã quen đánh trận.", "Đường đi cũng không dễ.", "Quân Hán phải vượt rừng núi để xuống phía nam.", "Khi quân đến Hợp Phố, Đoàn Chí lâm bệnh rồi chết.", "Mã Viện được lệnh nắm luôn quân của ông.", "Sử cũ chép quân Hán men theo bờ biển mà tiến, theo núi đẽo đường.", "Từ đó, đạo quân tiếp tục tiến sâu vào đất Giao Chỉ.", "Mùa xuân năm bốn mươi hai, hai bên giáp mặt ở Lãng Bạc.", "Hậu Hán thư chép rằng quân Hán tiến đến Lãng Bạc, giao chiến và thắng.", "Theo Hậu Hán thư, quân Hán chém hàng nghìn người, và hơn một vạn người ra hàng.", "Trận ấy còn lại rất ít chi tiết.", "Chúng ta không biết quân hai bên dàn trận ra sao, cũng không biết ai chỉ huy từng cánh.", "Chính Mã Viện về sau kể: vùng này nước lụt dưới chân, sương mù trên đầu, chim diều bay cũng rơi xuống nước.", "Ngay cả vị trí Lãng Bạc cũng còn bàn cãi.", "Toàn thư cho đó là Hồ Tây.", "Nhiều nhà nghiên cứu lại đoán là vùng Tiên Du, nay thuộc Bắc Ninh.", "Theo một số tác giả hiện đại, quân Hán chiếm được thế cao ở nơi này.", "Nghĩa quân thất thế.", "Nhiều thủ lĩnh tan rã, số khác ra hàng.", "Một số nhà sử học cổ cho rằng vì Hai Bà là phụ nữ nên nhiều người không phục.", "Các học giả ngày nay nghi ngờ cách giải thích này.", "Họ lưu ý rằng nghĩa quân làm chủ nhiều vùng nông thôn, nhưng không chiếm được các thành lớn có phòng thủ vững chắc.", "Trưng Trắc và Trưng Nhị không đầu hàng.", "Hai Bà lui quân về Cấm Khê, có sách chép là Kim Khê.", "Vị trí chính xác của nơi này cũng còn tranh cãi.", "Có nhà nghiên cứu đặt nó ở vùng Ba Vì hoặc Thạch Thất, Hà Nội, người khác lại chọn nơi khác.", "Mã Viện đuổi theo.", "Theo Hậu Hán thư, quân Hán đánh bại quân Trưng nhiều lần ở đây.", "Nghĩa quân càng lúc càng cô lập.", "Lực lượng còn lại ít dần, trong khi quân Hán vẫn bám sát phía sau.", "Thế trận đã xoay hẳn về phía nhà Hán.", "Ở phần sau, Hai Bà bước vào những ngày cuối cùng, và nhà Hán dựng lại chính quyền trên đất Giao Chỉ."]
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
