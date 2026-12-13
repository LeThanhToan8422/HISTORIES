import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Năm một nghìn chín trăm bảy mươi bốn, Bộ Chính trị đặt kế hoạch giải phóng miền Nam trong hai năm, một nghìn chín trăm bảy mươi lăm và một nghìn chín trăm bảy mươi sáu.", "Nhưng chỉ vài tháng sau, thời cuộc chuyển nhanh hơn mọi dự tính.", "Một loạt trận đánh liên tiếp đã đẩy cuộc chiến vào giai đoạn cuối.", "Mục tiêu cuối cùng là Sài Gòn.", "Chiến dịch cuối cùng ấy mang tên Chủ tịch Hồ Chí Minh.", "Đây là phần một: con đường đến Sài Gòn.", "Bộ Chính trị họp từ ngày ba mươi tháng chín đến ngày tám tháng mười năm một nghìn chín trăm bảy mươi bốn, thông qua phương án giải phóng miền Nam trong hai năm một nghìn chín trăm bảy mươi lăm và một nghìn chín trăm bảy mươi sáu.", "Năm một nghìn chín trăm bảy mươi lăm là bước một: tranh thủ bất ngờ, tiến công lớn và rộng khắp.", "Năm một nghìn chín trăm bảy mươi sáu là bước hai: tổng công kích, tổng khởi nghĩa.", "Nếu thời cơ đến sớm, sẽ giải phóng ngay trong năm một nghìn chín trăm bảy mươi lăm.", "Ngày sáu tháng một năm một nghìn chín trăm bảy mươi lăm, tỉnh Phước Long được giải phóng.", "Đó là tỉnh đầu tiên ở miền Nam được giải phóng.", "Trận này được xem như một phép thử, trước khi mở những đòn lớn hơn.", "Ngày mười tháng ba năm một nghìn chín trăm bảy mươi lăm, bộ đội ta tiến công thị xã Buôn Ma Thuột, ở Tây Nguyên.", "Sau hơn ba mươi giờ, thị xã bị chiếm.", "Đòn mở màn này làm cả hệ thống phòng thủ ở Tây Nguyên rung chuyển.", "Quân Sài Gòn bắt đầu rút lui.", "Sáng ngày hai mươi sáu tháng ba, bộ đội ta tiến vào Huế, qua cửa Ngọ Môn.", "Đến chiều ngày hai mươi chín tháng ba, toàn bộ căn cứ Đà Nẵng cũng thuộc về ta.", "Quân Sài Gòn không còn giữ được tuyến phòng thủ phía bắc.", "Con đường tiến về Sài Gòn mở ra.", "Các bức điện của Bộ Chính trị và Bộ chỉ huy lúc này đều nhấn mạnh một điều: thời gian.", "Ngày một tháng bốn, một bức điện viết: Tốt hơn cả là bắt đầu và kết thúc trong tháng bốn năm nay.", "Như vậy, kế hoạch hai năm đã được rút lại còn vài tuần.", "Ngày bảy tháng bốn, điện của tướng Võ Nguyên Giáp ghi: Thần tốc, thần tốc hơn nữa, táo bạo, táo bạo hơn nữa.", "Cũng trong những ngày đầu tháng bốn, Bộ chỉ huy chiến dịch được lập ra.", "Tướng Văn Tiến Dũng là tư lệnh, ông Phạm Hùng là chính ủy.", "Ngày chín tháng bốn, một bức điện khác nhắc lại: thần tốc, táo bạo, bất ngờ.", "Cũng ngày chín tháng bốn, một trận đánh ác liệt nổ ra ở Xuân Lộc, cửa ngõ phía đông Sài Gòn.", "Quân Sài Gòn giữ được Xuân Lộc đến ngày hai mươi mốt tháng bốn, rồi phải bỏ thị xã.", "Cũng ngày hai mươi mốt tháng bốn, Tổng thống Nguyễn Văn Thiệu từ chức.", "Ngày mười bốn tháng bốn, Bộ Chính trị đồng ý đặt tên chiến dịch giải phóng Sài Gòn là Chiến dịch Hồ Chí Minh.", "Năm cánh quân được giao nhiệm vụ tiến về thành phố từ nhiều hướng.", "Họ gồm Quân đoàn một, Quân đoàn hai, Quân đoàn ba, Quân đoàn bốn và Đoàn hai trăm ba mươi hai.", "Ngày hai mươi bốn tháng bốn, các đơn vị đã vào vị trí tập kết.", "Ở phần sau, chiều ngày hai mươi sáu tháng bốn, tiếng pháo mở màn chiến dịch sẽ vang lên."]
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
