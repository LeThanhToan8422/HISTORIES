import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ngày hai mươi tám tháng sáu năm một nghìn chín trăm bảy mươi hai, quân Sài Gòn vượt sông Mỹ Chánh, tiến lên phía bắc.", "Ở phần trước, cả tỉnh Quảng Trị đã đổi chủ, và đà tiến của ta dừng lại ở tuyến Mỹ Chánh.", "Sài Gòn quyết lấy lại tỉnh đã mất.", "Họ phải mất hơn hai tháng mới mở được cuộc đánh cuối cùng vào Thành cổ.", "Đây là chiến dịch Lam Sơn bảy mươi hai.", "Giữa tháng sáu năm một nghìn chín trăm bảy mươi hai, Tổng thống Nguyễn Văn Thiệu quyết định mở cuộc hành quân tái chiếm Quảng Trị.", "Mật danh của nó là Lam Sơn bảy mươi hai.", "Trung tướng Ngô Quang Trưởng, tư lệnh Quân đoàn một, chỉ huy cuộc hành quân.", "Lực lượng chính là Sư đoàn Dù và Sư đoàn Thủy quân lục chiến, lực lượng tổng trừ bị của Sài Gòn.", "Không quân và hải quân Mỹ yểm trợ, kể cả máy bay B năm mươi hai.", "Ngày hai mươi bảy tháng sáu, Mỹ còn dàn cảnh một cuộc đổ bộ giả gần Cửa Việt.", "Theo ý ông Trưởng, quân Sài Gòn sẽ vòng qua thị xã Quảng Trị.", "Nhưng ông Thiệu ra lệnh phải chiếm thị xã trước.", "Đến ngày bảy tháng bảy, Sư đoàn Dù mới tới ngoại ô phía nam thị xã.", "Ông Thiệu gọi thị xã là một biểu tượng, và đòi chiếm cho bằng được.", "Ngày mười một tháng bảy, một tiểu đoàn Thủy quân lục chiến đổ xuống phía đông bắc thị xã bằng trực thăng.", "Mục tiêu là cắt Đường năm trăm sáu mươi, tuyến tiếp tế của ta.", "Ba trực thăng bị bắn rơi ngay trong ngày hôm ấy.", "Sau vài ngày giao tranh, Đường năm trăm sáu mươi bị chặn.", "Nhưng ta vẫn giữ được liên lạc với bờ bắc bằng đường sông.", "Mục tiêu cuối cùng của họ là tòa thành của tỉnh, bên bờ sông Thạch Hãn.", "Năm một nghìn tám trăm linh chín, vua Gia Long cho dời thành của tỉnh về đây, lúc đầu chỉ đắp bằng đất.", "Năm một nghìn tám trăm ba mươi bảy, vua Minh Mạng cho xây lại bằng gạch.", "Thành có hình vuông, bốn cổng, bao quanh là hào nước.", "Sư đoàn Dù tiến lên ngoại ô rồi bị chặn lại, chưa vào được thành.", "Mọi tiếp tế của ta cho thị xã phải được chuyển qua sông Thạch Hãn.", "Ngày mười lăm tháng bảy, ông Thiệu cấm máy bay Mỹ ném bom trong thị xã.", "Ông muốn quân đội Sài Gòn tự chiếm lại thị xã.", "Lệnh này làm cuộc tiến công chậm lại.", "Ngày hai mươi bảy tháng bảy, Sư đoàn Thủy quân lục chiến thay Sư đoàn Dù làm mũi chính.", "Trận đánh trở thành những cuộc giao tranh từng nhà.", "Ngày ba tháng tám, một đợt tiến công sa lầy, và ông Thiệu bãi bỏ lệnh cấm.", "Nhưng phần lớn thị xã vẫn nằm trong tay ta.", "Ngày tám tháng chín, Biệt động quân thay một lữ đoàn Thủy quân lục chiến giữ phía bắc thị xã.", "Ngày chín tháng chín, Hạm đội bảy của Mỹ dàn cảnh đổ bộ giả ở phía đông thị xã.", "Ngay sau đó, Thủy quân lục chiến mở cuộc tấn công cuối cùng vào Thành cổ.", "Ở phần sau, ta nhìn trận đánh ấy từ bên trong Thành cổ.", "Thành cổ Quảng Trị, từ tháng sáu đến tháng chín năm một nghìn chín trăm bảy mươi hai."]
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
