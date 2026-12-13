import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ngày ba mươi tháng ba năm một nghìn chín trăm bảy mươi hai, giữa trưa, pháo nổ trên vùng Trị Thiên.", "Chỉ hơn một tháng sau, gần như cả tỉnh Quảng Trị đổi chủ.", "Đây là chiến dịch Trị Thiên năm một nghìn chín trăm bảy mươi hai, chương đầu của một trận đánh kéo dài suốt mùa hè.", "Sau Hiệp định Giơ ne vơ ngày hai mươi tháng bảy năm một nghìn chín trăm năm mươi bốn, vĩ tuyến mười bảy chia đôi đất nước.", "Quảng Trị là tỉnh nằm sát giới tuyến, ngay phía nam sông Bến Hải.", "Từ năm một nghìn chín trăm bảy mươi mốt, Quân ủy Trung ương chuẩn bị một cuộc tiến công chiến lược ở miền Nam.", "Lúc đầu, hướng chính được dự kiến ở Đông Nam Bộ.", "Đến tháng ba năm một nghìn chín trăm bảy mươi hai, hướng chính được chuyển ra Trị Thiên.", "Lý do là việc chuẩn bị ở Đông Nam Bộ chưa đủ, còn Trị Thiên lại ở sát hậu phương miền Bắc.", "Lê Trọng Tấn làm tư lệnh chiến dịch, Lê Quang Đạo làm chính ủy.", "Phía Sài Gòn không đoán được hướng đánh chính.", "Một số đơn vị của Sư đoàn ba còn đang luân phiên đóng quân.", "Trưa ngày ba mươi tháng ba, pháo binh bắn vào các căn cứ, rồi xe tăng và bộ binh tiến lên.", "Ngày hai tháng bốn, căn cứ Ca rôn bị bao vây.", "Trung tá Phạm Văn Đính, chỉ huy Trung đoàn năm mươi sáu, ra đầu hàng cùng đơn vị.", "Mất Ca rôn, phòng tuyến phía tây của Sài Gòn bị xé vỡ.", "Căn cứ Mai Lộc cũng mất ngay sau đó.", "Trong những ngày đầu tháng bốn, hai huyện Gio Linh và Cam Lộ được giải phóng hoàn toàn.", "Không quân và hải quân Mỹ vẫn yểm trợ cho quân Sài Gòn, kể cả máy bay B năm mươi hai.", "Ngay trong tháng bốn, các cuộc tiến công cũng nổ ra ở Tây Nguyên và Đông Nam Bộ.", "Nhưng sức nặng của chiến dịch vẫn dồn về Quảng Trị.", "Đến ngày hai mươi tám tháng bốn, quân giải phóng làm chủ hoàn toàn khu vực Đông Hà.", "Quân giải phóng tiến tiếp về phía Ái Tử, cửa ngõ của thị xã Quảng Trị.", "Ngày một tháng năm, tướng Vũ Văn Giai, tư lệnh Sư đoàn ba, ra lệnh rút khỏi thị xã.", "Quân Sài Gòn lùi về tuyến sông Mỹ Chánh, ở phía nam.", "Thành cổ lần đầu nằm trong tay quân giải phóng.", "Đầu tháng năm, phía Việt Nam tuyên bố giải phóng tỉnh Quảng Trị, trừ huyện Hải Lăng ở phía nam.", "Các nguồn của Việt Nam ghi ngày một hoặc ngày hai tháng năm.", "Đây là tỉnh đầu tiên ở miền Nam được giải phóng gần trọn.", "Sau thất bại ở Quảng Trị, Sài Gòn thay người chỉ huy Quân đoàn một.", "Trung tướng Ngô Quang Trưởng được đưa lên thay.", "Sư đoàn Dù và Sư đoàn Thủy quân lục chiến được điều ra lập tuyến phòng thủ mới.", "Phía ta tiếp tục đánh xuống phía nam, nhưng đến cuối tháng sáu, tuyến Mỹ Chánh chặn đà tiến của ta.", "Ta chuyển sang giữ vùng đã giải phóng.", "Ở phần sau, Sài Gòn dồn Sư đoàn Dù và Thủy quân lục chiến vào cuộc phản công Lam Sơn bảy mươi hai, để chiếm lại Quảng Trị.", "Quảng Trị một nghìn chín trăm bảy mươi hai, mùa xuân đổi chủ gần cả một tỉnh."]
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
