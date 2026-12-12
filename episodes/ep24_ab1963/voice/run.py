import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ngày hai tháng một năm một nghìn chín trăm sáu mươi ba, trên cánh đồng Ấp Bắc, tỉnh Định Tường.", "Quân Sài Gòn được Mỹ trang bị xe bọc thép và trực thăng.", "Quân Giải phóng chờ sẵn trong hàng cây.", "Đây là trận Ấp Bắc.", "Lực lượng Sài Gòn gồm các đơn vị của Sư đoàn bảy, do đại tá Bùi Đình Đạm chỉ huy.", "Cố vấn Mỹ bên cạnh là John Paul Vann.", "Họ mở cuộc hành quân vào Ấp Bắc, huyện Châu Thành.", "Quân Sài Gòn có xe bọc thép M một trăm mười ba và trực thăng H hai mươi mốt.", "Quân Giải phóng có lực lượng ít hơn nhiều.", "Đó là các đại đội thuộc tiểu đoàn hai trăm sáu mươi mốt và tiểu đoàn năm trăm mười bốn.", "Trực thăng đổ quân xuống cánh đồng.", "Quân Giải phóng nổ súng từ các hàng cây.", "Khoảng năm trực thăng bị bắn rơi hoặc phá hủy.", "Xe bọc thép bị cản lại giữa đồng lúa.", "Quân Giải phóng giành thắng lợi.", "Ấp Bắc là một trong những chiến thắng lớn đầu tiên của họ trước thiết giáp và trực thăng.", "Ấp Bắc một nghìn chín trăm sáu mươi ba, trận đánh trên cánh đồng."]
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
