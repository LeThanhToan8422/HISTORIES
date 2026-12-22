import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, quân nhà Trần đã cắm cọc, bố trí ba cánh quân và chờ nước triều trên sông Bạch Đằng.", "Sáng ngày chín tháng bốn năm một nghìn hai trăm tám mươi tám, tức mồng tám tháng ba âm lịch, sự chờ đợi chấm dứt.", "Một đoàn thuyền lớn xuất hiện ở cửa sông.", "Đoàn thuyền ấy do Ô Mã Nhi chỉ huy, có tướng Phàn Tiếp đi cùng.", "Đến đây, Ô Mã Nhi đưa thuyền vào sông.", "Theo Nguyên sử, họ đang đưa quân thủy trở về thì bị chặn đánh.", "Họ không ngờ cái bẫy đã giăng sẵn phía trước.", "Họ vào sông lúc con nước còn cao.", "Lúc ấy, những hàng cọc nằm im dưới mặt nước, không ai nhìn thấy.", "Quân nhà Trần cho thuyền ra giao chiến.", "Rồi họ giả thua, lui dần vào sâu trong sông.", "Theo một số sách sử, Ô Mã Nhi trúng kế khích tướng và thúc quân đuổi theo.", "Nguyễn Khoái, chỉ huy quân Thánh Dực, cũng ra khiêu chiến, nhử thuyền địch tiến vào khúc sông đã cắm cọc.", "Đoàn thuyền Nguyên càng lúc càng đi sâu vào khu vực trận địa.", "Rồi thủy triều đổi chiều.", "Nước sông rút dần.", "Những ngọn cọc nhô lên, ngay dưới những chiếc thuyền chiến lớn.", "Thuyền Nguyên mắc lại ở khúc sông có cọc.", "Đội hình tan loạn.", "Đúng lúc ấy, quân nhà Trần quay lại, đánh thẳng vào đội hình đối phương.", "Thuyền của họ nhỏ và nhẹ, nên vẫn xoay trở được giữa những hàng cọc.", "Theo các sách sử, thủy quân nhà Trần kéo ra từ nhiều nhánh sông để chặn đầu thuyền địch.", "Thuyền của hai vua theo con nước rút, đánh vào phía sau đội hình địch.", "Nhiều thuyền Nguyên bốc cháy.", "Lửa lan trên mặt sông, giữa những chiếc thuyền không thể rời chỗ.", "Có những toán quân bỏ thuyền lên bờ để thoát thân.", "Trên bờ, quân nhà Trần đã mai phục sẵn.", "Cái bẫy không chỉ ở dưới nước.", "Theo Nguyên sử, Phàn Tiếp chiến đấu từ giờ mão đến giờ dậu.", "Tức là từ sáng sớm đến chiều tối.", "Thuyền của ông mắc cạn khi nước rút.", "Ông bị thương và bị bắt.", "Còn Ô Mã Nhi bị quân nhà Trần bắt sống.", "Ông bị dẫn đến trước Thượng hoàng.", "Thoát Hoan không đến được để cứu viện.", "Đạo thủy quân ấy đã bị đánh tan.", "Sử cũ chép quân nhà Trần bắt được hơn bốn trăm chiến thuyền của quân Nguyên.", "Số quân bị giết và bị bắt thì mỗi nguồn ghi một khác, từ hơn bốn vạn đến khoảng tám vạn.", "Vì vậy, người viết sử thường chỉ nói chắc một điều.", "Thủy quân Nguyên đã bị tiêu diệt ngay trên sông Bạch Đằng.", "Nhiều sử gia xem đây là một trong những trận thủy chiến lớn nhất lịch sử Việt Nam.", "Nhưng chiến thắng trên sông chưa phải là hồi kết.", "Đạo quân bộ của Thoát Hoan vẫn đang tìm đường về phía biên giới.", "Ô Mã Nhi và Phàn Tiếp thì còn đang bị giam giữ.", "Số phận của họ ra sao?", "Ở phần sau, ta sẽ đi tiếp qua những ngày và những năm sau trận đánh."]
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
