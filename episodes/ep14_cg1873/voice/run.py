import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Rạng sáng ngày hai mươi tháng mười một năm một nghìn tám trăm bảy mươi ba, tiếng đại bác vang lên ở thành Hà Nội.", "Theo ghi chép của phía Pháp, chưa đầy hai trăm người đã tấn công một tòa thành có vài nghìn quân trấn giữ.", "Người chỉ huy cuộc tấn công là Phờ-răng-xít Gác-ni-ê, một sĩ quan hải quân Pháp.", "Đó mới chỉ là khởi đầu của chuỗi sự kiện dẫn tới trận Cầu Giấy lần thứ nhất.", "Để hiểu vì sao Gác-ni-ê ra Bắc, phải quay về miền Nam.", "Từ năm một nghìn tám trăm năm mươi chín, quân Pháp đặt chân đến Nam Kỳ.", "Năm một nghìn tám trăm sáu mươi hai, triều Nguyễn ký hòa ước nhượng cho Pháp ba tỉnh miền Đông Nam Kỳ.", "Đến năm một nghìn tám trăm sáu mươi bảy, Pháp chiếm nốt ba tỉnh miền Tây.", "Có Nam Kỳ trong tay, người Pháp nhìn lên phía bắc.", "Họ muốn tìm đường buôn bán sang miền nam Trung Hoa, qua sông Hồng.", "Chính Gác-ni-ê từng đi tìm con đường ấy, trong đoàn thám hiểm sông Mê Công những năm một nghìn tám trăm sáu mươi sáu đến một nghìn tám trăm sáu mươi tám.", "Từ cuối năm một nghìn tám trăm bảy mươi hai sang năm một nghìn tám trăm bảy mươi ba, một thương nhân người Pháp tên Giăng Đuy-pui ngược sông Hồng buôn bán với vùng Vân Nam.", "Ông ta xung đột với chính quyền Hà Nội, vốn không muốn mở sông Hồng cho thương nhân nước ngoài.", "Triều đình Huế yêu cầu phía Pháp đưa Đuy-pui rời khỏi Bắc Kỳ.", "Đô đốc Đuy-pê-rê, thống đốc Pháp ở Nam Kỳ, cử Gác-ni-ê ra Bắc với lý do giải quyết vụ tranh chấp ấy.", "Gác-ni-ê mang theo gần hai trăm quân cùng vài khẩu pháo.", "Ngày năm tháng mười một năm một nghìn tám trăm bảy mươi ba, Gác-ni-ê đến Hà Nội.", "Quan trấn thủ thành Hà Nội là Nguyễn Tri Phương, vị danh tướng già, từng chỉ huy chống Pháp ở Nam Kỳ.", "Ông không ra tiếp Gác-ni-ê.", "Gác-ni-ê cho rằng ông đã đối xử bất công với Đuy-pui.", "Thay vì đứng giữa hòa giải, Gác-ni-ê đứng về phía Đuy-pui và tuyên bố sông Hồng đã mở cửa buôn bán.", "Ngày mười hai tháng mười một, hai pháo thuyền Pháp cũng đến Hà Nội, lực lượng của Gác-ni-ê đã đủ mặt.", "Ông quyết định dùng vũ lực.", "Rạng sáng ngày hai mươi tháng mười một, cuộc tấn công bắt đầu.", "Một mũi quân nhỏ đánh vào cửa tây nam, chiếm công sự trước cổng rồi phá cửa.", "Gác-ni-ê dẫn mũi chính đến cửa đông nam, dùng pháo bắn vào tường thành rồi phá cửa.", "Cùng lúc, các pháo thuyền trên sông bắn vào cửa bắc và cửa tây.", "Nhiều quân giữ thành rút chạy qua cửa bắc, ra cánh đồng lúa.", "Chưa đến bảy giờ sáng, lá cờ Pháp được kéo lên cột cờ.", "Nguyễn Tri Phương bị thương nặng khi đang đi đầu chỉ huy.", "Ông cố lên ngựa thoát thân nhưng bị bắt.", "Con trai ông là Nguyễn Lâm, con rể vua Thiệu Trị, tử trận trong cuộc chiến.", "Thành Hà Nội thất thủ chỉ trong một buổi sáng.", "Gác-ni-ê đã nắm được Hà Nội, nhưng trong tay ông chỉ có một lực lượng rất nhỏ.", "Thành đã mất, tướng giỏi đã bị bắt, và triều đình Huế còn đang tìm cách ứng phó.", "Ở phần sau, Gác-ni-ê đưa quân đánh chiếm các tỉnh quanh đồng bằng sông Hồng, và triều đình bắt đầu tổ chức đáp trả."]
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
