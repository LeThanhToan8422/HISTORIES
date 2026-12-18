import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Cuối năm một nghìn bảy trăm tám mươi tám, đại quân nhà Thanh tiến vào Thăng Long.", "Họ tin rằng mọi việc đã xong.", "Vua Lê Chiêu Thống được đưa trở lại ngôi, còn quân Tây Sơn thì rút lui.", "Nhưng ở tận phương nam, Nguyễn Huệ đã nhận được tin.", "Chỉ vài ngày sau, ông xưng hoàng đế và dẫn quân ra bắc.", "Đây là trận Ngọc Hồi, Đống Đa năm một nghìn bảy trăm tám mươi chín, phần đầu tiên.", "Từ năm một nghìn bảy trăm tám mươi sáu, Nguyễn Huệ đưa quân Tây Sơn ra Bắc Hà, đánh vào chính quyền chúa Trịnh.", "Năm một nghìn bảy trăm tám mươi sáu, vua Lê Hiển Tông mất, cháu nội là Lê Chiêu Thống nối ngôi, nhưng đến cuối năm một nghìn bảy trăm tám mươi bảy phải bỏ chạy khỏi Thăng Long.", "Sang năm một nghìn bảy trăm tám mươi tám, Nguyễn Huệ lại ra bắc.", "Ông giao Ngô Văn Sở giữ Thăng Long, rồi quay về Phú Xuân.", "Lê Chiêu Thống không chịu bó tay.", "Mẹ và con trai ông sang Long Châu, Quảng Tây, xin nhà Thanh giúp đỡ.", "Vua Càn Long nhận lời, lấy danh nghĩa khôi phục nhà Lê.", "Tôn Sĩ Nghị, Tổng đốc Lưỡng Quảng, được giao đem quân sang.", "Cuối tháng mười âm lịch năm Mậu Thân, tức cuối năm một nghìn bảy trăm tám mươi tám, quân Thanh chia đường tiến vào.", "Mũi chính do Tôn Sĩ Nghị chỉ huy, qua Nam Quan và Lạng Sơn.", "Mưu sĩ Ngô Thì Nhậm khuyên không nên đánh ngay, mà nên lui binh, giữ sức chờ viện quân.", "Quân Tây Sơn rút về Tam Điệp, nơi giáp ranh Ninh Bình và Thanh Hóa.", "Quân Thanh vào Thăng Long gần như không gặp cản trở.", "Tôn Sĩ Nghị làm lễ đưa Lê Chiêu Thống trở lại ngôi.", "Họ đóng nhiều đồn quanh kinh thành, trong đó có Hà Hồi, Ngọc Hồi và Khương Thượng.", "Theo sử cũ, họ định ăn Tết xong sẽ tiến vào phía nam.", "Ngày hai mươi bốn tháng mười một âm lịch, tin dữ đến Phú Xuân.", "Hôm sau, ngày hai mươi hai tháng mười hai năm một nghìn bảy trăm tám mươi tám, Nguyễn Huệ lên ngôi hoàng đế, lấy hiệu là Quang Trung.", "Ngay hôm đó, ông dẫn quân ra bắc.", "Đến Nghệ An, ông dừng lại hơn mười ngày để tuyển quân, và hỏi ý kiến La Sơn Phu Tử Nguyễn Thiếp.", "Theo sử cũ, quân đội lớn dần, lên đến khoảng mười vạn.", "Ở Thanh Hóa, ông làm lễ thệ sư tại Thọ Hạc.", "Theo sử cũ, phía Tây Sơn còn gửi thư xin hòa, khiến viên tổng đốc càng chủ quan.", "Ngày hai mươi tháng Chạp, tức ngày mười lăm tháng một năm một nghìn bảy trăm tám mươi chín, Quang Trung tới Tam Điệp.", "Ông gặp Ngô Văn Sở và chấp nhận kế của Ngô Thì Nhậm.", "Rồi ông chia quân thành năm đạo.", "Đạo chủ lực do ông chỉ huy, đánh vào phía nam Thăng Long.", "Hai đạo đi đường thủy, ra Hải Dương.", "Hai đạo còn lại có kỵ binh và voi chiến, do các đô đốc Long và Bảo chỉ huy.", "Tin báo cho biết quân Thanh định tiến về phương nam vào ngày mồng sáu tháng Giêng.", "Quang Trung quyết định ra tay trước.", "Theo sử cũ, ông cho quân ăn Tết sớm, và hẹn ba quân vào Thăng Long ăn Tết ngày mồng bảy.", "Ở phần sau, đêm Giao thừa, quân Tây Sơn rời Tam Điệp, và quân Thanh sẽ bị đánh úp ngay giữa những ngày Tết."]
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
