import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, nhà Hậu Trần dựng cờ ở Ninh Bình, rồi nhờ Đặng Tất và Nguyễn Cảnh Chân mà làm chủ vùng đất từ Nghệ An đến Thuận Hóa.", "Cuối tháng mười hai năm một nghìn bốn trăm linh tám, họ kéo quân ra bắc.", "Trên một bến sông ở Nam Định, hai đạo quân sắp chạm trán.", "Một bên là quân Hậu Trần đang lên.", "Một bên là đại quân nhà Minh vừa sang cứu viện.", "Đây là phần hai, trận Bô Cô.", "Tháng mười hai năm một nghìn bốn trăm linh tám, theo lệnh Giản Định Đế, Đặng Tất điều quân từ nhiều đạo tiến ra bắc.", "Quân Hậu Trần đi qua Thanh Hóa, ra tới vùng Trường Yên, uy hiếp thành Đông Quan.", "Với nhà Minh, đây không còn là đám tàn quân ở xa.", "Ngọn cờ nhà Trần đã tiến sát trung tâm cai trị của họ.", "Lữ Nghị, người đứng đầu quân sự ở Giao Chỉ, vội lo đối phó.", "Từ Trung Quốc, vua Minh điều Mộc Thạnh sang tiếp viện.", "Theo Minh thực lục, ngày mười tám tháng mười hai năm một nghìn bốn trăm linh tám, Mộc Thạnh tâu rằng ông đang đem quân sang Giao Chỉ để dẹp nốt phần còn lại của giặc.", "Đi cùng ông có Lưu Tuấn, quan Bộ Binh, làm cố vấn quân sự.", "Mộc Thạnh hợp quân với Lữ Nghị, rồi tiến đến bến Bô Cô, nay thuộc Nam Định.", "Hai bên đều chia thủy quân và bộ quân.", "Quân số mỗi sử chép một khác.", "Toàn thư chép quân Minh tới mười vạn, còn Cương mục chép viện binh của Mộc Thạnh là bốn vạn.", "Giản Định Đế và Đặng Tất không né tránh.", "Họ chọn đón đánh ngay tại bến Bô Cô.", "Theo sử cũ, quân Hậu Trần cho đóng cọc xuống sông và đắp lũy hai bên bờ.", "Mộc Thạnh phải chia quân chống đỡ cả hai cánh.", "Ngày ba mươi tháng mười hai năm một nghìn bốn trăm linh tám, trận đánh bắt đầu.", "Giản Định Đế đích thân cầm dùi, đánh trống khích lệ tướng sĩ.", "Đặng Tất chỉ huy quân xông lên.", "Trận đánh kéo dài nhiều giờ, trên sông và hai bên bờ.", "Rồi thế trận quân Minh vỡ ra.", "Lữ Nghị chết giữa trận, như sử Minh cũng ghi nhận.", "Lưu Tuấn bị vây và cũng mất mạng.", "Sử Việt chép ông bị chém, còn sử Trung Quốc chép ông tự vẫn.", "Một viên quan Minh khác là Lưu Dục cũng chết trong trận.", "Mộc Thạnh thua chạy, rút vào thành Cổ Lộng.", "Toàn thư chép quân Minh chết tới mười vạn, con số nhiều nhà nghiên cứu cho là phóng đại.", "Bô Cô được xem là chiến thắng lớn nhất của nhà Hậu Trần.", "Từ Đông Quan, viện binh Minh kéo đến tiếp ứng, đón Mộc Thạnh về thành.", "Giản Định Đế muốn thừa thắng đánh thẳng Đông Quan.", "Đặng Tất lại muốn diệt nốt quân địch còn lại, rồi vây các thành trước.", "Vua tôi chưa quyết thì quân Minh đã kịp tiếp ứng.", "Bất đồng ấy để lại một vết nứt.", "Ở phần sau, vết nứt ấy sẽ đưa đến một quyết định làm nhà Hậu Trần đổ vỡ."]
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
