import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Từ ngày hai mươi tám tháng sáu đến ngày mười sáu tháng chín năm một nghìn chín trăm bảy mươi hai.", "Suốt tám mươi mốt ngày đêm, Thành cổ Quảng Trị chìm trong bom đạn.", "Bên dưới là dòng sông Thạch Hãn.", "Đây là trận Thành cổ Quảng Trị.", "Mùa xuân hè năm một nghìn chín trăm bảy mươi hai, quân đội Việt Nam Dân chủ Cộng hòa mở chiến dịch lớn ở Trị Thiên.", "Sau đó, mỗi bên giữ một nửa tỉnh Quảng Trị.", "Ngày hai mươi tám tháng sáu, quân Sài Gòn mở cuộc phản công để lấy lại tỉnh này.", "Phía Sài Gòn có Sư đoàn Thủy quân lục chiến, được không quân và hải quân Mỹ yểm trợ.", "Không quân Mỹ còn dùng cả máy bay B năm mươi hai.", "Phía ta, các đơn vị bộ đội chủ lực bám giữ Thành cổ.", "Bom và pháo dội xuống Thành cổ ngày đêm.", "Sông Thạch Hãn trở thành tuyến lửa.", "Bộ đội vẫn bám trụ trong thành, giữa mưa bom bão đạn.", "Ngày mười sáu tháng chín, quân Sài Gòn tái chiếm Thành cổ.", "Cái giá của tám mươi mốt ngày đêm ấy rất nặng nề.", "Tên Thành cổ Quảng Trị gắn liền với những ngày đó."]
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
