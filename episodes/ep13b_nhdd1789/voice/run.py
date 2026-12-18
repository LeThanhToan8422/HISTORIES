import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Quang Trung hội quân ở Tam Điệp và chia quân thành năm đạo, hẹn ăn Tết thật ở Thăng Long.", "Giờ là đêm Giao thừa Tết Kỷ Dậu, khoảng ngày hai mươi lăm tháng một năm một nghìn bảy trăm tám mươi chín.", "Quân Thanh đang ăn Tết.", "Còn quân Tây Sơn thì lặng lẽ lên đường.", "Đêm ấy, đại quân rời Tam Điệp, đi về phía Thăng Long.", "Họ vượt sông, đánh chiếm đồn Gián Khẩu, nơi quân của vua Lê Chiêu Thống đang trấn giữ.", "Những ngày đầu năm, các tiền đồn Nguyệt Quyết và Nhật Tảo cũng lần lượt bị quét sạch.", "Quân Thanh vẫn chưa hay biết gì.", "Theo sử cũ, nhiều tướng Thanh còn đang yến tiệc.", "Đêm mồng ba Tết, tức ngày hai mươi tám tháng một, quân Tây Sơn tới đồn Hà Hồi, cách Thăng Long khoảng hai mươi cây số.", "Họ vây chặt đồn, rồi hô gọi quân Thanh ra hàng.", "Quân giữ đồn không kịp trở tay, và đầu hàng gần như không đánh.", "Nhiều khí giới và lương thực rơi vào tay Tây Sơn.", "Sáng mồng bốn, Tôn Sĩ Nghị nghe tin Hà Hồi thất thủ.", "Ông ta vội cho quân ra tiếp viện đồn Ngọc Hồi.", "Nhưng quân chủ lực của Quang Trung đã đến sát nơi này.", "Đạo của đô đốc Bảo cũng tới Đại Áng, ở phía tây nam Ngọc Hồi.", "Ngọc Hồi là đồn kiên cố nhất của quân Thanh.", "Quanh đồn có hào sâu, chông tre, hố bẫy và mìn.", "Đêm mồng bốn, đạo của đô đốc Long đánh vào Khương Thượng, tức vùng Đống Đa.", "Theo sử cũ, voi chiến kéo đại bác tiến sát đồn, nã thẳng vào trong.", "Quân Thanh bị đánh bất ngờ và tan vỡ.", "Chủ tướng giữ đồn là Sầm Nghi Đống đã chết ở đây.", "Sử sách chép ông tự vẫn, có nguồn lại chép ông tử trận.", "Tương truyền, xác quân Thanh được chôn thành những gò lớn, về sau gọi là gò Đống Đa.", "Rạng sáng mồng năm Tết, tức ngày ba mươi tháng một năm một nghìn bảy trăm tám mươi chín, Quang Trung tấn công Ngọc Hồi.", "Quân Thanh bắn dữ dội từ trong đồn.", "Quân Tây Sơn tiến lên sau những tấm mộc ghép bằng ván, theo sử cũ có phủ rơm ướt.", "Voi chiến xông lên phía trước.", "Ngựa của quân Thanh sợ hãi, quay đầu chạy lùi.", "Quang Trung cưỡi voi, đích thân đốc chiến.", "Quân Tây Sơn ập vào chân lũy, rồi giáp lá cà với quân giữ đồn.", "Nhiều quân Thanh chạy trốn, giẫm phải chính mìn của mình đặt.", "Theo Đại Nam liệt truyện, các tướng Hứa Thế Hanh, Trương Triều Long và Thượng Duy Thăng đều bị giết.", "Đồn Ngọc Hồi bị phá.", "Quân Thanh bỏ chạy, và các đồn khác lần lượt vỡ.", "Văn Điển và Yên Quyết thất thủ.", "Có toán quân chạy đến Quỳnh Đô, rơi vào đầm Mực, nơi đô đốc Bảo đã mai phục.", "Theo sử cũ, voi chiến giẫm nát nhiều người ở đó.", "Đạo của đô đốc Long cũng đánh tới sát bản doanh của Tôn Sĩ Nghị ở Thăng Long.", "Ở phần sau, Tôn Sĩ Nghị bỏ chạy, Quang Trung vào Thăng Long, và số phận của nhà Lê sẽ ngã ngũ."]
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
