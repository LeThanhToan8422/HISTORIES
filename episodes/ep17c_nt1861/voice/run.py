import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Nguyễn Trung Trực đã rút về Hòn Chông sau khi Hà Tiên thất thủ.", "Mùa hè năm một nghìn tám trăm sáu mươi tám, tại Rạch Giá, quân Pháp vẫn đóng ở đồn Kiên Giang.", "Gần một năm sau khi Hà Tiên thất thủ, ông chuẩn bị đánh thẳng vào đồn ấy.", "Đây là chặng cuối trong cuộc đời của ông.", "Căn cứ của nghĩa quân đặt ở Tà Niên, cách trung tâm Rạch Giá khoảng mười ki lô mét.", "Dân làng Tà Niên nổi tiếng với nghề dệt chiếu.", "Theo tài liệu lưu trữ, ông cho người vào Rạch Giá nắm tình hình quân Pháp.", "Đêm mười sáu tháng sáu năm một nghìn tám trăm sáu mươi tám, nghĩa quân men theo bờ biển.", "Họ đổ bộ gần rạch Lăng Ông.", "Gần sáng, họ tiến vào đồn.", "Nghĩa quân hạ lính gác, trèo tường, rồi phá cổng khi quân Pháp đang ngủ.", "Viên chỉ huy đồn và viên chủ tỉnh người Pháp đều bị giết.", "Theo một tài liệu địa phương, có năm sĩ quan và sáu mươi bảy lính Pháp thiệt mạng.", "Nghĩa quân thu hơn một trăm khẩu súng, cùng một kho đạn.", "Một tác giả Pháp sau này gọi đó là một sự kiện bi thảm.", "Đến ngày mười tám tháng sáu, tin tức mới tới bộ chỉ huy Pháp ở Mỹ Tho.", "Quân cứu viện từ Vĩnh Long kéo sang, do một sĩ quan tên là An-xa chỉ huy.", "Đi cùng có Trần Bá Lộc, một viên quan người Việt phục vụ cho Pháp.", "Ngày hai mươi mốt tháng sáu, họ tiến theo kênh Thoại Hà và chiếm lại đồn.", "Nghĩa quân rút về Hòn Chông, rồi ra đảo Phú Quốc.", "Họ lập chiến khu ở vùng Cửa Cạn.", "Tháng chín năm một nghìn tám trăm sáu mươi tám, quân Pháp đưa người ra đảo truy bắt ông.", "Dẫn đầu là Huỳnh Công Tấn, người từng theo Trương Định, nay đã làm việc cho Pháp.", "Nghĩa quân bị vây trên đảo, thiếu lương thực.", "Ngày mười chín tháng chín năm một nghìn tám trăm sáu mươi tám, Nguyễn Trung Trực rơi vào tay Pháp.", "Sử liệu kể khác nhau về chuyện này.", "Có nguồn nói ông ra hàng để cứu nghĩa quân và dân đảo.", "Có nguồn nói Pháp đã bắt mẹ ông để ép ông.", "Ông bị giam ở Khám Lớn Sài Gòn và bị hỏi cung.", "Ngày hai mươi bảy tháng mười năm một nghìn tám trăm sáu mươi tám, Pháp đưa ông ra chợ Rạch Giá để hành quyết.", "Khi ấy ông mới khoảng ba mươi tuổi.", "Tương truyền, dân Tà Niên dệt những chiếc chiếu hoa có chữ Thọ để trải trên đường ông đi.", "Sau khi ông mất, nhân dân Rạch Giá lập đền thờ ông.", "Mấy năm sau, Viện Cơ mật của triều Tự Đức mới tâu xin tìm hiểu sự trạng của ông.", "Hằng năm, từ ngày hai mươi sáu đến ngày hai mươi tám tháng tám âm lịch, Rạch Giá mở lễ hội tưởng nhớ ông.", "Lễ hội đình thần Nguyễn Trung Trực nay là di sản văn hóa phi vật thể quốc gia.", "Tương truyền, ông từng nói: Bao giờ người Tây nhổ hết cỏ nước Nam, thì mới hết người Nam đánh Tây.", "Một người dân chài, một con tàu, một đồn Kiên Giang.", "Hơn một trăm năm sau, tên ông vẫn được nhắc đến mỗi mùa lễ hội.", "Rạch Giá một nghìn tám trăm sáu mươi tám, ngày cuối của Nguyễn Trung Trực."]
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
