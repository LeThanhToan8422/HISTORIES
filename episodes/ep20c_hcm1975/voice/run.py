import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, chiến dịch giải phóng Sài Gòn được đặt tên, và năm cánh quân đã vào vị trí.", "Lúc này, Sài Gòn bị bao quanh bởi những tuyến phòng thủ vòng ngoài.", "Trong bốn ngày, từ hai mươi sáu đến hai mươi chín tháng bốn, các cánh quân lần lượt phá vỡ chúng.", "Đây là phần hai: vòng vây siết chặt.", "Kế hoạch tiến công nhắm vào năm mục tiêu then chốt trong nội đô.", "Đó là Bộ Tổng tham mưu, Dinh Độc Lập, Biệt khu Thủ đô, Tổng nha Cảnh sát và sân bay Tân Sơn Nhất.", "Nhưng trước hết, phải phá các tuyến bảo vệ phía ngoài.", "Năm giờ chiều ngày hai mươi sáu tháng bốn, pháo binh của ta bắn cấp tập vào các căn cứ phía đông Sài Gòn.", "Mục tiêu gồm Trảng Bom, Long Thành và nhiều vị trí quanh Biên Hòa.", "Quân đoàn hai và Quân đoàn bốn lần lượt tiến công ở hướng này.", "Quân đoàn một ở phía bắc đến chậm một ngày, nên chưa nổ súng.", "Ngày hai mươi bảy tháng bốn, Quân đoàn bốn đánh chiếm chi khu Trảng Bom.", "Đến ngày hai mươi tám tháng bốn, khu vực Long Thành và Nhơn Trạch đã nằm trong tay ta.", "Tuyến phòng thủ phía đông nam của quân Sài Gòn bị phá vỡ.", "Ở phía tây nam, lực lượng của ta cắt đường số bốn, tuyến đường nối Sài Gòn với miền Tây.", "Chiều ngày hai mươi tám tháng bốn, pháo binh làm tê liệt sân bay Biên Hòa.", "Bộ Tư lệnh Quân đoàn ba của quân Sài Gòn phải rút về Gò Vấp.", "Sài Gòn bị bao vây từ nhiều phía.", "Ngày hai mươi tám tháng bốn, chiến dịch bước sang đợt tổng công kích thứ hai.", "Cùng ngày, Dương Văn Minh nhận chức Tổng thống từ tay Trần Văn Hương.", "Ông Minh tuyên bố sẵn sàng thương lượng để ngừng bắn.", "Phía ta không đáp ứng.", "Sáng ngày hai mươi chín tháng bốn, Bộ Chính trị và Quân ủy Trung ương gửi chỉ thị: tiếp tục tiến công vào Sài Gòn theo kế hoạch.", "Năm giờ ba mươi sáng ngày hai mươi chín tháng bốn, Sư đoàn ba trăm hai mươi của Quân đoàn ba đánh vào căn cứ Đồng Dù, ở Củ Chi.", "Đến mười một giờ, căn cứ bị chiếm hoàn toàn.", "Cánh cửa phía tây bắc của Sài Gòn đã mở.", "Năm giờ chiều, thị trấn Trảng Bàng cũng về tay ta.", "Cùng ngày, Mỹ bắt đầu cuộc sơ tán bằng trực thăng.", "Những chiếc trực thăng chở người rời khỏi Sài Gòn đến rạng sáng hôm sau.", "Không phải hướng nào cũng thuận lợi.", "Ở phía đông, Quân đoàn bốn gặp sức kháng cự mạnh quanh Hố Nai.", "Sư đoàn ba trăm bốn mươi mốt tiến đến ngã ba Hố Nai, nhưng gặp một hào sâu, xe tăng phải đi vòng.", "Đến tối ngày hai mươi chín tháng bốn, quân đoàn vẫn chưa vượt qua thị xã Biên Hòa.", "Cuối ngày hai mươi chín tháng bốn, vòng vây đã khép lại quanh Sài Gòn.", "Lực lượng đột kích sâu của Quân đoàn hai nhắm thẳng vào Dinh Độc Lập.", "Ở phần sau, sáng ngày ba mươi tháng bốn, họ sẽ tiến vào trung tâm thành phố."]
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
