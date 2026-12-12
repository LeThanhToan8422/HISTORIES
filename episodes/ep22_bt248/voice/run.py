import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Năm hai trăm bốn mươi tám, ở quận Cửu Chân, một người phụ nữ đứng lên chống quân Đông Ngô.", "Sử cũ ghi bà là Triệu Ẩu, người đời sau gọi là Bà Triệu.", "Tương truyền, bà ra trận trên lưng voi.", "Đây là cuộc khởi nghĩa Bà Triệu.", "Thời ấy, vùng đất này thuộc Giao Châu, do nhà Đông Ngô cai quản.", "Bà sống cùng người anh trai là Triệu Quốc Đạt, ở quận Cửu Chân.", "Bà kéo quân nổi dậy chống lại chính quyền Đông Ngô.", "Phía nghĩa quân, Bà Triệu là người đứng đầu.", "Phía Đông Ngô, vua cử Lục Dận làm thứ sử Giao Châu, mang quân sang dẹp loạn.", "Lục Dận vừa đánh vừa dùng tiền của để chiêu dụ các thủ lĩnh.", "Hai bên giao tranh suốt nhiều tháng.", "Tương truyền, Bà Triệu cưỡi voi, dẫn quân xông trận.", "Nhưng nhiều thủ lĩnh bị mua chuộc và ra hàng.", "Nghĩa quân ngày càng yếu thế.", "Cuộc khởi nghĩa thất bại, và theo sử sách, bà tự vẫn.", "Dù vậy, hình ảnh người phụ nữ cưỡi voi ra trận vẫn được truyền lại qua nhiều đời.", "Khởi nghĩa Bà Triệu, ngọn lửa bùng lên từ Cửu Chân."]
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
