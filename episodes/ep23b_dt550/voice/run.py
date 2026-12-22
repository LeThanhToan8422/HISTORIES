import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Triệu Quang Phục giữ vững đầm Dạ Trạch trước quân Lương, trong lúc Trần Bá Tiên chờ quân ông hết lương.", "Nhưng giữ được đầm chưa có nghĩa là giữ được nước.", "Phần này kể chuyện sau Dạ Trạch.", "Một cuộc loạn ở phương Bắc, một cuộc giảng hòa, và một lời hứa bị phá bỏ.", "Năm năm trăm bốn mươi tám, bên nước Lương, tướng Hầu Cảnh nổi loạn.", "Ông ta kéo quân đến kinh đô Kiến Khang.", "Năm năm trăm bốn mươi chín, Hầu Cảnh chiếm được Đài Thành, và Lương Vũ Đế qua đời.", "Năm năm trăm năm mươi, theo Toàn thư, nhà Lương gọi Trần Bá Tiên về, để lại tì tướng Dương Sàn đánh Triệu Quang Phục.", "Triệu Quang Phục cho quân phản công.", "Dương Sàn chống cự, thua và tử trận.", "Quân Lương tan vỡ, chạy về phía bắc.", "Triệu Việt Vương vào ở thành Long Biên.", "Còn Trần Bá Tiên, về đến Trung Hoa, góp công dẹp Hầu Cảnh.", "Năm năm trăm năm mươi hai, Hầu Cảnh bị giết.", "Lúc này, Lý Thiên Bảo, người cùng họ với Lý Nam Đế, đang ở vùng người Di Lạo.", "Ông xưng là Đào Lang Vương, lập nước Dã Năng.", "Năm năm trăm năm mươi lăm, Lý Thiên Bảo mất mà không có con nối dõi.", "Mọi người tôn Lý Phật Tử, một tướng cùng họ, lên thay.", "Theo Toàn thư, Lý Phật Tử đem quân xuống phía đông đánh Triệu Việt Vương ở huyện Thái Bình.", "Nhiều trận diễn ra, không bên nào phân được thắng bại.", "Hai bên giảng hòa, chia địa giới ở châu Quân Thần.", "Lý Phật Tử lui về thành Ô Diên.", "Về sau, con trai Lý Phật Tử cầu hôn con gái Triệu Việt Vương, và hai nhà kết thành thông gia.", "Rồi đến năm năm trăm bảy mươi mốt.", "Theo Toàn thư, Lý Phật Tử bội ước, cất quân đánh úp Triệu Việt Vương.", "Ông thúc ngựa chạy đến cửa biển Đại Nha, bị nước chắn lối.", "Toàn thư chép ông than rằng mình đã cùng đường, rồi gieo mình xuống biển.", "Họ Triệu mất nước từ đó.", "Lý Phật Tử xưng là Nam Đế, đóng đô ở Ô Diên, rồi dời lên Phong Châu.", "Đời sau gọi ông là Hậu Lý Nam Đế.", "Năm năm trăm tám mươi chín, nhà Tùy diệt nhà Trần, thống nhất Trung Hoa.", "Nhà Trần ấy do Trần Bá Tiên lập nên năm năm trăm năm mươi bảy, sau khi ông phế vua Lương.", "Chính ông là người từng không hạ nổi đầm Dạ Trạch.", "Từ năm năm trăm bảy mươi mốt, Lý Phật Tử cai trị Vạn Xuân suốt ba mươi mốt năm.", "Năm sáu trăm linh hai, nhà Tùy sai Lưu Phương đem quân sang đánh Vạn Xuân.", "Lý Phật Tử đầu hàng.", "Nước Vạn Xuân chấm dứt, đất này lại bị phương Bắc cai trị.", "Dạ Trạch thắng được giặc ngoài.", "Nhưng Vạn Xuân không vượt qua được cuộc tranh giành bên trong.", "Một chiến thắng bằng đầm lầy và bóng đêm giữ được đất trong vài chục năm.", "Cái giá của nội chiến là cả một nước.", "Đầm lầy Dạ Trạch, nơi một chiến thắng không đủ cứu cả một nước."]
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
