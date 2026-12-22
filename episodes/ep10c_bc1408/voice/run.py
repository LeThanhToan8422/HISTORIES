import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, quân Hậu Trần thắng lớn ở Bô Cô, nhưng vua muốn đánh thẳng Đông Quan, còn Đặng Tất muốn diệt nốt tàn quân trước.", "Chỉ khoảng hai tháng sau, người đã đánh trống thúc quân ở Bô Cô lại ra một mệnh lệnh khác.", "Mệnh lệnh ấy khiến chính hai viên tướng làm nên chiến thắng phải bỏ mạng.", "Đây là phần cuối của chuỗi ba phần về trận Bô Cô.", "Tháng hai âm lịch năm một nghìn bốn trăm linh chín, quân của Giản Định Đế đóng ở Hoàng Giang.", "Hai người thân cận là Nguyễn Quỹ và Nguyễn Mộng Trang bí mật tâu với vua.", "Họ nói rằng Đặng Tất và Nguyễn Cảnh Chân nắm quyền quá lớn, làm việc chuyên quyền.", "Trước đó, vua và Đặng Tất đã bất đồng về hướng tiến quân.", "Nhà vua nghe lời tâu ấy, cho gọi hai tướng đến.", "Đặng Tất bị người của nhà vua bóp cổ đến chết.", "Nguyễn Cảnh Chân tìm cách chạy lên bờ, nhưng cũng bị giết.", "Cho đến nay, các sử gia vẫn còn bàn về nguyên nhân thật sự của vụ án này.", "Con của hai ông là Đặng Dung và Nguyễn Cảnh Dị bất bình, bỏ vua mà đi.", "Hai người đưa quân về Nghệ An.", "Ngày mười bảy tháng ba âm lịch năm một nghìn bốn trăm linh chín, họ lập Trần Quý Khoáng làm vua tại Chi La, nay thuộc Hà Tĩnh.", "Ông lấy niên hiệu Trùng Quang, tức Trùng Quang Đế.", "Theo sử Việt, Nguyễn Súy, một tướng của họ, bắt được Giản Định Đế ở thành Ngự Thiên.", "Trùng Quang Đế tôn ông làm Thái thượng hoàng.", "Nhưng họ đã mất hai viên tướng giỏi nhất.", "Nhà Minh không bỏ lỡ cơ hội.", "Trương Phụ được cử sang Giao Chỉ, cùng Mộc Thạnh đàn áp phong trào.", "Sử Trung Quốc chép khác: theo Minh thực lục, quân Minh bắt sống Giản Định Đế cùng các tướng của ông, như Trần Hy Cát và Nguyễn Nhữ Lệ.", "Ông bị giải sang Trung Quốc rồi bị giết.", "Trùng Quang Đế còn lại một mình tiếp tục cuộc chiến.", "Trong nhiều năm sau, Trùng Quang Đế, Đặng Dung và Nguyễn Cảnh Dị vẫn tiếp tục kháng Minh.", "Năm một nghìn bốn trăm mười ba, Đặng Dung và Nguyễn Cảnh Dị bị Trương Phụ bắt.", "Theo Toàn thư, Nguyễn Cảnh Dị đã mắng thẳng vào mặt Trương Phụ, rồi bị giết.", "Năm một nghìn bốn trăm mười bốn, Trùng Quang Đế cũng bị bắt.", "Theo sử Việt, trên đường bị giải sang Trung Quốc, ông nhảy xuống biển tự vẫn, còn Minh thực lục chép ông bị xử ở Trung Quốc.", "Nhà Hậu Trần chấm dứt từ đó.", "Bô Cô cho thấy sức mạnh của một ngọn cờ khi vua tôi đồng lòng.", "Nhưng cuộc chiến này cũng cho thấy cái giá của nghi kỵ và chia rẽ.", "Chỉ khoảng hai tháng sau chiến thắng, nhà Hậu Trần tự mất đi hai trụ cột.", "Theo tài liệu địa phương, về sau Lê Lợi truy tặng Đặng Tất tám chữ vàng, tiết liệt cương trung, trung thần hiếu tử.", "Công của người thắng ở Bô Cô, cuối cùng vẫn được ghi nhớ."]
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
