import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, nghĩa quân của Nguyễn Trung Trực đã đốt cháy tàu Hy Vọng trên sông Vàm Cỏ Đông.", "Nhưng chiến công ấy không làm quân Pháp rời khỏi Nam Kỳ.", "Chỉ vài tháng sau, một bản hòa ước đã đổi thay cục diện.", "Đây là câu chuyện về những năm sau Nhật Tảo.", "Ngày năm tháng sáu năm một nghìn tám trăm sáu mươi hai, hòa ước được ký ở Sài Gòn.", "Phan Thanh Giản đại diện triều đình của vua Tự Đức.", "Triều đình nhượng cho Pháp ba tỉnh Biên Hòa, Gia Định và Định Tường, cùng đảo Côn Lôn.", "Ba cảng Đà Nẵng, Quảng Yên và Ba Lạt phải mở cửa cho buôn bán.", "Người Pháp được đi lại và buôn bán trên sông Mê Kông.", "Đạo Công giáo cũng được tự do truyền bá trên đất Đại Nam.", "Triều đình ra lệnh cho các toán nghĩa quân giải tán.", "Trương Định được điều đi nhận chức ở nơi khác, nhưng ông không đi.", "Vì trái lệnh, ông bị cách chức.", "Ông ở lại Gò Công, mang danh hiệu Bình Tây, nghĩa là dẹp giặc phương Tây.", "Tháng mười hai năm một nghìn tám trăm sáu mươi hai, các cuộc nổi dậy bùng lên khắp ba tỉnh miền Đông.", "Quân Pháp liên tiếp tấn công các căn cứ của Trương Định trong những năm sau đó.", "Đêm mười chín tháng tám năm một nghìn tám trăm sáu mươi bốn, Trương Định bị một người từng theo mình phản bội.", "Người ấy tên là Huỳnh Công Tấn, đã dẫn quân Pháp đánh úp doanh trại của ông.", "Ông bị thương nặng.", "Phần lớn các nguồn cho rằng ông tự vẫn để khỏi rơi vào tay giặc.", "Khi ấy ông mới hơn bốn mươi tuổi.", "Nhà thơ Nguyễn Đình Chiểu làm thơ điếu ông.", "Trong thơ, ông viết rằng Trương Định tuy trái lệnh vua, nhưng không phải kẻ bất trung.", "Trương Định mất, nhưng kháng chiến ở Nam Kỳ chưa chấm dứt.", "Nguyễn Trung Trực rời miền Đông, đem quân về miền Tây.", "Năm một nghìn tám trăm sáu mươi bảy, quân Pháp tiến sang ba tỉnh còn lại ở miền Tây.", "Tháng sáu, họ chiếm Vĩnh Long.", "Theo yêu cầu của Pháp, Phan Thanh Giản gửi thư khuyên thủ thành An Giang và Hà Tiên buông súng.", "Đầu tháng tám, Phan Thanh Giản qua đời.", "Từ đây, cả sáu tỉnh Nam Kỳ nằm dưới quyền Pháp.", "Cũng trong năm một nghìn tám trăm sáu mươi bảy, triều đình giao cho Nguyễn Trung Trực chức Hà Tiên thành thủ úy.", "Nhưng ông chưa đến nơi thì thành Hà Tiên đã rơi vào tay Pháp.", "Ông không quay về, mà đưa nghĩa quân đến Hòn Chông, vùng ven biển phía tây.", "Ở Tà Niên, gần Rạch Giá, dân làng che chở cho nghĩa quân.", "Nam Kỳ mất đất, mất thành, nhưng nghĩa quân vẫn còn.", "Ngọn lửa Nhật Tảo vẫn chưa tắt.", "Trương Định ngã xuống ở Gò Công, còn Nguyễn Trung Trực giữ lửa ở miền Tây.", "Ở phần sau, ông sẽ đánh vào đồn Kiên Giang ở Rạch Giá, rồi bước tới chặng cuối của cuộc đời mình.", "Sau Nhật Tảo, những người giữ lửa."]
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
