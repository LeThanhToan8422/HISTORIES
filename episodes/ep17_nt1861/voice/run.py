import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ngày mười tháng mười hai năm một nghìn tám trăm sáu mươi mốt, trên sông Vàm Cỏ Đông, tại cửa sông Nhật Tảo.", "Một chiếc tàu chiến nhỏ của Pháp đang neo giữ cửa sông.", "Nó mang tên Hy Vọng, tiếng Pháp là Lê-xpê-ra-nxơ.", "Trong ngày hôm ấy, con tàu chìm trong biển lửa.", "Đứng sau ngọn lửa ấy là Nguyễn Trung Trực.", "Đây là trận Nhật Tảo, chương đầu trong câu chuyện của người dân chài ấy.", "Tháng hai năm một nghìn tám trăm năm mươi chín, quân Pháp đánh chiếm thành Gia Định.", "Ngày hai mươi lăm tháng hai năm một nghìn tám trăm sáu mươi mốt, đại đồn Chí Hòa, thành lũy lớn bảo vệ Gia Định, thất thủ.", "Tháng bốn năm một nghìn tám trăm sáu mươi mốt, Mỹ Tho cũng rơi vào tay Pháp.", "Nhiều nơi ở Nam Kỳ lần lượt nằm dưới quyền kiểm soát của quân Pháp.", "Nhưng không phải ai cũng chịu khuất phục.", "Ở các vùng sông nước, nhiều toán nghĩa binh vẫn kiên trì chống lại quân xâm lược.", "Người đứng đầu các toán nghĩa binh ở vùng Gò Công là Trương Định.", "Khi đại đồn Chí Hòa thất thủ, ông lui về Gò Công.", "Năm một nghìn tám trăm sáu mươi mốt, lực lượng của ông lên tới khoảng sáu nghìn người.", "Triều đình Huế phong cho ông chức quan để tiếp tục kháng chiến.", "Ngày hai mươi hai tháng sáu năm một nghìn tám trăm sáu mươi mốt, nghĩa quân tấn công đồn Pháp ở Gò Công, nhưng không thành.", "Dù vậy, họ vẫn không chịu buông cờ.", "Dưới ngọn cờ ấy có một người trẻ tuổi tên là Nguyễn Trung Trực.", "Nguyễn Trung Trực sinh năm một nghìn tám trăm ba mươi tám, trong một gia đình làm nghề chài lưới.", "Theo nhiều tài liệu, tổ tiên ông gốc Bình Định, nhưng ông lớn lên ở vùng Tân An.", "Tên thật của ông là Nguyễn Văn Lịch, người ta còn gọi ông là Quản Lịch.", "Ông tham gia nghĩa binh chống Pháp, dưới quyền Trương Định.", "Phía bên kia là tàu Hy Vọng, một chiếc tàu nhỏ chạy bằng hơi nước và có trang bị pháo.", "Quân Pháp dùng nó để chốt giữ cửa sông Nhật Tảo.", "Nghĩa quân chỉ có gươm, giáo và đuốc.", "Muốn thắng một con tàu như thế, họ cần một cách đánh thật bất ngờ.", "Nguyễn Trung Trực chọn cách đánh từ bên trong, thay vì đối đầu từ xa.", "Ông chuẩn bị một nhóm nghĩa quân, cùng những thanh gươm, ngọn giáo và đuốc.", "Một số người cải trang thành dân thường, chèo thuyền từ từ tiến lại gần tàu giặc.", "Số còn lại mai phục sẵn trên bờ.", "Khi thuyền áp sát, nghĩa quân bất ngờ nhảy lên tàu.", "Họ giáp chiến với lính trên tàu bằng gươm và giáo.", "Viên chỉ huy tàu là Pác-phê lúc đó không có mặt.", "Rồi nghĩa quân châm lửa.", "Tàu Hy Vọng bốc cháy dữ dội và chìm xuống dòng sông.", "Phần lớn thủy thủ đoàn bị tiêu diệt.", "Sau trận đánh, Pác-phê mang quân đến trả đũa, đốt nhà dân ở làng Nhật Tảo.", "Dù vậy, chiến công trên sông Vàm Cỏ vang dội khắp Nam Kỳ.", "Nhưng quân Pháp vẫn chưa rời Nam Kỳ.", "Ở phần sau, một bản hòa ước sẽ đổi thay vận mệnh ba tỉnh miền Đông, và buộc Trương Định phải chọn con đường của mình.", "Nhật Tảo một nghìn tám trăm sáu mươi mốt, ngọn lửa trên sông Vàm Cỏ."]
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
