import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Trưa ngày ba mươi tháng bốn năm một nghìn chín trăm bảy mươi lăm.", "Những chiếc xe tăng húc đổ cổng Dinh Độc Lập, giữa trung tâm Sài Gòn.", "Lá cờ giải phóng được kéo lên nóc dinh.", "Đây là đòn kết thúc của chiến dịch Hồ Chí Minh.", "Đầu năm một nghìn chín trăm bảy mươi lăm, quân giải phóng mở cuộc tiến công chiến lược trên toàn miền Nam.", "Ngày mười tháng ba, trận Buôn Ma Thuột mở màn chiến dịch Tây Nguyên.", "Cuối tháng ba, Huế và Đà Nẵng lần lượt được giải phóng.", "Ngày mười bốn tháng bốn, trận quyết định cuối cùng được đặt tên là chiến dịch Hồ Chí Minh.", "Đại tướng Văn Tiến Dũng chỉ huy chiến dịch.", "Mục tiêu là Sài Gòn, thủ phủ của chính quyền miền Nam.", "Quân ta chia thành năm cánh quân, tiến vào Sài Gòn từ nhiều hướng.", "Ngày hai mươi sáu tháng bốn, chiến dịch Hồ Chí Minh mở màn.", "Các cánh quân đồng loạt đánh vào những cứ điểm vòng ngoài Sài Gòn.", "Sau đó, các mũi tiến công thọc sâu vào nội đô.", "Trưa ngày ba mươi tháng bốn, xe tăng của lữ đoàn hai không ba, thuộc Quân đoàn hai, tiến vào Dinh Độc Lập.", "Tổng thống Dương Văn Minh tuyên bố đầu hàng.", "Sài Gòn được giải phóng.", "Cuộc chiến tranh kéo dài nhiều năm trên đất nước đã đi đến hồi kết.", "Chiến dịch Hồ Chí Minh, năm cánh quân và một mục tiêu cuối cùng."]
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
