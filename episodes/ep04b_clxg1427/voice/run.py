import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Lê Lợi vây thành Đông Quan để chờ viện binh, còn Trần Lựu nhử Liễu Thăng tiến sâu vào Lạng Sơn.", "Giờ là lúc cái bẫy khép lại.", "Chỉ trong mười ngày, ba viên tướng đầu sổ của đạo viện binh sẽ lần lượt gục ngã.", "Từ Pha Lũy, quân Minh thấy quân ta lùi, càng đuổi gấp.", "Chúng đi qua ải Lưu rồi tiến về Chi Lăng.", "Theo sử cũ, Liễu Thăng đích thân dẫn đội tiền quân, khoảng một vạn người, tiến vào thung lũng, bỏ lại phần lớn đại quân ở phía sau.", "Theo sử cũ, Thượng thư Lý Khánh từng khuyên Liễu Thăng phải cẩn thận, vì Lê Lợi nổi tiếng giỏi mai phục.", "Nhưng Liễu Thăng không để ý đến lời cảnh báo ấy.", "Hắn đã nếm quá nhiều chiến thắng dễ dàng trên đường đi.", "Ngày hai mươi tháng chín âm lịch năm một nghìn bốn trăm hai mươi bảy, tức ngày mười tháng mười dương lịch, đội tiền quân tiến vào cánh đồng lầy trước ải Chi Lăng.", "Ngựa sa xuống bùn, đội hình rối loạn.", "Trên các sườn núi, quân của Lê Sát và Lưu Nhân Chú đồng loạt đổ xuống.", "Liễu Thăng bị giết dưới chân núi Mã Yên.", "Sử cũ chép khác nhau về cách ông ta chết: có nơi nói bị chém, có nơi nói bị đâm bằng giáo.", "Cả đội tiền quân bị tiêu diệt gần hết.", "Nguyễn Trãi ghi lại trong Bình Ngô đại cáo:", "Ngày hai mươi, trận Mã Yên, Liễu Thăng cụt đầu.", "Phó tướng Lương Minh lên thay Liễu Thăng, cầm đầu số quân còn lại.", "Đạo quân ấy vẫn còn đông, nhưng đã mất người chỉ huy và mất cả tinh thần.", "Từ Chi Lăng, quân ta đuổi theo, không cho chúng kịp nghỉ.", "Nghĩa quân bám sát, đánh vào sườn và vào đuôi đoàn quân.", "Quân Minh mệt mỏi dừng lại nghỉ ở Cần Trạm.", "Ngày hai mươi lăm tháng chín âm lịch, tức mười lăm tháng mười,", "khoảng ba vạn phục binh của Lê Văn An và Nguyễn Đình Lý từ nơi mai phục đánh ập ra, vây kín.", "Lương Minh tử trận.", "Bình Ngô đại cáo viết: Ngày hăm lăm, Bá tước Lương Minh bại trận tử vong.", "Thôi Tụ lên nắm quyền chỉ huy, mở đường máu chạy về phía Xương Giang.", "Họ vẫn chưa biết rằng thành Xương Giang đã mất.", "Ngày hai mươi tám tháng chín âm lịch, tức mười tám tháng mười, họ lại bị chặn đánh ở Phố Cát.", "Theo Đại Việt sử ký toàn thư, Lưu Nhân Chú đánh bại đạo quân của Thôi Tụ và Hoàng Phúc, giết hàng vạn người.", "Thượng thư Binh bộ Lý Khánh cùng đường, đã tự vẫn.", "Bình Ngô đại cáo ghi: Ngày hăm tám, Thượng thư Lý Khánh cùng kế tự vẫn.", "Đến đây, đạo viện binh đã mất cả ba người đứng đầu là Liễu Thăng, Lương Minh và Lý Khánh, cùng hàng vạn quân.", "Ở phần sau, tàn quân của Thôi Tụ và Hoàng Phúc sẽ dừng lại trước thành Xương Giang, và gặp trận quyết định cuối cùng."]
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
