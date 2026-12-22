import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Cuối năm một nghìn bảy trăm tám mươi bốn, trên những dòng sông miền Tây Nam Bộ, quân Xiêm đã làm chủ nhiều vùng nước.", "Hàng trăm chiến thuyền ngoại quốc tiến sát Mỹ Tho, cửa ngõ của đất Gia Định.", "Họ đến theo lời cầu viện của một người Việt, người đang tìm mọi cách giành lại đất cũ.", "Còn Tây Sơn thì đang bị dồn vào thế rất khó.", "Đây là câu chuyện dẫn đến trận Rạch Gầm, Xoài Mút năm một nghìn bảy trăm tám mươi lăm, bắt đầu từ những năm đất Gia Định chìm trong chiến tranh.", "Năm một nghìn bảy trăm bảy mươi mốt, ba anh em Nguyễn Nhạc, Nguyễn Huệ và Nguyễn Lữ dấy binh ở Tây Sơn.", "Năm một nghìn bảy trăm bảy mươi bảy, họ tiêu diệt chính quyền chúa Nguyễn ở phía nam.", "Cháu của chúa là Nguyễn Ánh, khi ấy mới mười lăm tuổi, trốn thoát được.", "Từ đó, Nguyễn Ánh nhiều lần chiếm lại Gia Định, rồi lại bị Tây Sơn đánh bật.", "Đầu năm một nghìn bảy trăm tám mươi ba, Nguyễn Huệ và Nguyễn Lữ đem quân vào Nam.", "Quân của Nguyễn Ánh đại bại, và ông phải chạy ra các đảo ngoài khơi.", "Tướng Châu Văn Tiếp của ông tìm đường sang Xiêm, xin vua Xiêm giúp sức.", "Vua Xiêm vốn có tham vọng ở vùng Chân Lạp và Gia Định, nên nhận lời.", "Đầu năm một nghìn bảy trăm tám mươi bốn, Nguyễn Ánh đến Vọng Các, kinh đô Xiêm, để gặp vua Xiêm.", "Ngày hai mươi lăm tháng bảy năm một nghìn bảy trăm tám mươi bốn, theo sử Việt, khoảng ba trăm chiến thuyền Xiêm xuất phát từ Vọng Các.", "Hai tướng chỉ huy là Chiêu Tăng và Chiêu Sương.", "Quân Xiêm đổ bộ lên Rạch Giá, rồi lần lượt chiếm Trà Ôn, Sa Đéc và nhiều nơi khác.", "Tướng Tây Sơn Trương Văn Đa đem thủy quân từ Gia Định xuống Long Hồ để chặn đường, nhưng chưa thể ngăn được họ.", "Ngày ba mươi tháng mười một năm một nghìn bảy trăm tám mươi bốn, ở sông Mân Thít, quân Tây Sơn đánh trúng hạm đội Xiêm và quân Nguyễn.", "Tướng Châu Văn Tiếp tử trận.", "Nhưng thế trận chung vẫn không đổi.", "Lê Văn Quân thay Châu Văn Tiếp, tiếp tục đánh lũy Ba Lai và Trà Tân.", "Liên quân đóng dọc sông Tiền, lấy Trà Tân, gần Mỹ Tho, làm căn cứ lớn.", "Đến cuối năm một nghìn bảy trăm tám mươi bốn, Mỹ Tho và Gia Định vẫn trong tay Tây Sơn, nhưng vùng phía tây đã mất.", "Quân Xiêm cướp bóc, giết hại dân, rồi chở của cải và phụ nữ về nước.", "Dân chúng oán giận, và mâu thuẫn giữa quân Xiêm với quân Nguyễn ngày một tăng.", "Theo sử triều Nguyễn, chính Nguyễn Ánh từng tính rút quân, để dân bớt khổ.", "Cuối năm một nghìn bảy trăm tám mươi bốn, ông còn nhờ giám mục Bá Đa Lộc đưa hoàng tử Cảnh sang Pháp cầu viện.", "Về phía Tây Sơn, Trương Văn Đa sai người cấp tốc về Quy Nhơn báo tin.", "Nguyễn Nhạc giao cho em là Nguyễn Huệ chỉ huy cuộc phản công.", "Huệ không thể ở lại phương Nam lâu.", "Ở phía bắc, quân chúa Trịnh có thể đánh vào Quy Nhơn bất cứ lúc nào.", "Vì thế ông phải tìm một trận quyết định, đánh nhanh và đánh gọn.", "Ở phần sau, Nguyễn Huệ đến Mỹ Tho, và bắt đầu giăng cái bẫy trên sông Tiền."]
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
