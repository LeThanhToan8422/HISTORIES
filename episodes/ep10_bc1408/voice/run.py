import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Cuối năm một nghìn bốn trăm linh bảy.", "Nhà Hồ vừa sụp đổ, quân Minh đã chiếm gần hết đất nước ta.", "Vậy mà ở vùng Ninh Bình, một người họ Trần dám xưng vua, dựng cờ chống lại.", "Ngọn cờ ấy mới dựng đã suýt tắt.", "Vì sao nó vẫn cháy tiếp được?", "Đây là phần đầu tiên của chuỗi ba phần về trận Bô Cô năm một nghìn bốn trăm linh tám.", "Năm một nghìn bốn trăm linh sáu, nhà Minh đem quân sang đánh nước Đại Ngu của nhà Hồ.", "Hai viên tướng chủ chốt của cuộc xâm lược là Trương Phụ và Mộc Thạnh.", "Cuộc chiến ngã ngũ vào năm một nghìn bốn trăm linh bảy.", "Giữa năm ấy, Hồ Quý Ly cùng con là Hồ Hán Thương bị bắt ở vùng Hà Tĩnh ngày nay.", "Hai cha con bị giải sang Trung Quốc.", "Nhà Minh không dừng lại ở đó.", "Họ đặt nước ta thành đất Giao Chỉ của họ, và gọi kinh thành Thăng Long cũ là Đông Quan.", "Lữ Nghị được giao đứng đầu quân sự, cùng Hoàng Phúc cai quản vùng đất mới.", "Triều Minh còn lùng bắt con cháu họ Trần và những người có tài.", "Tướng Mộc Thạnh, người cùng Trương Phụ đánh nhà Hồ, được phong Kiềm quốc công.", "Nhưng ở Mô Độ, thuộc châu Trường Yên, nay là vùng Yên Mô, Ninh Bình, có người chưa chịu khuất phục.", "Đó là Trần Ngỗi, con của vua Trần Nghệ Tông.", "Bên cạnh ông có Trần Triệu Cơ, người đang gom quân chống Minh.", "Ngày mồng hai tháng mười âm lịch năm một nghìn bốn trăm linh bảy, Trần Ngỗi lên ngôi, tức Giản Định Đế.", "Ông đặt niên hiệu là Hưng Khánh, mở đầu nhà Hậu Trần.", "Quân Minh kéo đến đánh, và quân Hậu Trần mới tập hợp nên nhanh chóng tan vỡ.", "Giản Định Đế phải rút vào Nghệ An.", "Nhưng ở phương nam, đang có những người sẵn sàng giương ngọn cờ ấy lên lần nữa.", "Một trong số đó là Đặng Tất, người xứ Nghệ.", "Ông đỗ Thái học sinh thời Trần, rồi làm quan ở Hóa Châu thời nhà Hồ.", "Khi nhà Hồ mất, ông giữ chức đại tri châu Hóa Châu dưới quyền quân Minh.", "Nghe tin vua Trần dấy cờ, ông giết quan Minh ở đó, rồi đem quân ra Nghệ An theo vua.", "Giản Định Đế phong ông làm Quốc công.", "Cùng đến còn có Nguyễn Cảnh Chân, người đỗ Thái học sinh năm một nghìn ba trăm tám mươi bốn, nổi tiếng mưu lược.", "Nhà vua phong ông làm Đồng tri khu mật.", "Từ đó, mỗi người một việc.", "Đặng Tất thường cầm quân nơi trận mạc.", "Nguyễn Cảnh Chân đảm nhận việc bày mưu tính kế.", "Có hai viên tướng giỏi, quân Hậu Trần mạnh dần.", "Giữa năm một nghìn bốn trăm linh tám, họ làm chủ cả vùng đất từ Nghệ An vào tới Thuận Hóa.", "Ngọn cờ khôi phục nhà Trần, từng suýt tắt ở Mô Độ, nay đã vững chân ở phương nam.", "Từ căn cứ ấy, vua tôi nhà Hậu Trần tính chuyện tiến ra bắc.", "Mục tiêu của họ là thành Đông Quan, nơi Lữ Nghị đang trấn giữ.", "Ở phần sau, Đặng Tất dẫn quân ra bắc, nhà Minh cử Mộc Thạnh sang cứu viện, và hai bên gặp nhau ở bến Bô Cô."]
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
