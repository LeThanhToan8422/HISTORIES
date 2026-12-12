import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Tối ngày mười tám tháng mười hai năm một nghìn chín trăm bảy mươi hai.", "Màn đêm buông xuống Hà Nội.", "Trên bầu trời miền Bắc, những chiếc máy bay ném bom khổng lồ B năm hai đang tiến vào.", "Mục tiêu của chúng là Hà Nội, Hải Phòng và nhiều nơi khác ở miền Bắc.", "Đây là trận Hà Nội, mười hai ngày đêm cuối năm một nghìn chín trăm bảy mươi hai.", "Cuối năm một nghìn chín trăm bảy mươi hai, đàm phán ở Paris giữa các bên đang đi vào bước cuối.", "Hai bên bất đồng, cuộc đàm phán chưa thể kết thúc.", "Chính quyền Mỹ quyết định dùng không quân để gây sức ép.", "Chiến dịch ném bom ấy mang tên Lai-bách-cơ hai.", "Máy bay Mỹ tập trung đánh vào các thành phố lớn ở miền Bắc.", "Lực lượng phòng không của ta xác định phải bảo vệ Hà Nội bằng tên lửa SA hai, cùng pháo cao xạ và không quân tiêm kích.", "Bộ đội tên lửa phải chọn đúng thời cơ để khai hỏa.", "Đêm mười tám tháng mười hai, những tốp B năm hai đầu tiên bay vào bầu trời Hà Nội.", "Tên lửa SA hai vút lên, và có những chiếc B năm hai bị bắn rơi.", "Những ngày sau, các cuộc ném bom nhằm vào Hà Nội, Hải Phòng và nhiều nơi khác.", "Phố Khâm Thiên và bệnh viện Bạch Mai bị bom tàn phá.", "Cuộc không kích kéo dài mười hai ngày đêm.", "Cuối tháng mười hai, Mỹ ngừng ném bom miền Bắc.", "Đầu năm một nghìn chín trăm bảy mươi ba, Hiệp định Paris được ký.", "Phía Việt Nam gọi đây là trận Điện Biên Phủ trên không.", "Hà Nội một nghìn chín trăm bảy mươi hai, mười hai ngày đêm trên bầu trời Thủ đô."]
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
