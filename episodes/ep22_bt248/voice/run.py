import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Năm hai trăm bốn mươi tám, ở quận Cửu Chân, một người phụ nữ đứng lên chống quân Đông Ngô.", "Sử cũ ghi bà là Triệu Ẩu, người đời sau gọi là Bà Triệu.", "Hình ảnh người phụ nữ cưỡi voi ra trận đã đi vào sử sách.", "Nhưng ngọn lửa ấy không bùng lên từ khoảng trống.", "Hãy lùi lại hơn hai mươi năm, đến lúc Giao Châu đổi chủ.", "Giao Châu nằm trong tay Sĩ Nhiếp nhiều năm.", "Năm hai trăm hai mươi sáu, Sĩ Nhiếp qua đời.", "Vua Đông Ngô liền chia Giao Châu, lấy Hợp Phố làm ranh giới, giao Đới Lương cai phần phía nam, Lữ Đại phần phía bắc.", "Con Sĩ Nhiếp là Sĩ Huy tự nắm quyền thái thú Giao Chỉ, không chờ triều đình cho phép.", "Vua Ngô sai Lữ Đại đem quân vào Giao Chỉ.", "Sĩ Huy ra hàng, nhưng Lữ Đại vẫn chém ông.", "Ngô Sĩ Liên chê việc ấy là bất nghĩa.", "Dẹp xong họ Sĩ, Lữ Đại tiến vào Cửu Chân.", "Toàn thư chép quân Ngô giết và bắt hàng vạn người.", "Từ năm hai trăm hai mươi bảy, Đông Ngô nắm quyền cai quản trực tiếp vùng đất này.", "Năm hai trăm ba mươi mốt, Lữ Đại được triệu về, vì vua Ngô cho rằng phương nam đã yên hẳn.", "Mười bảy năm sau, thành trì ở Cửu Chân lại bị đánh phá.", "Đó là năm hai trăm bốn mươi tám.", "Sử Trung Quốc chỉ ghi chung rằng ở Giao Chỉ và Cửu Chân có người nổi dậy, đánh chiếm các thành.", "Tên của bà chủ yếu được ghi lại trong sử sách của người Việt.", "Theo sử sách, bà là người quận Cửu Chân, tên là Triệu Ẩu.", "Bà tập hợp những người theo mình, đánh phá các quận huyện.", "Theo Đại Việt sử ký toàn thư, Triệu Ẩu thường cưỡi voi ra trận.", "Phía Đông Ngô, vua cử Lục Dận làm thứ sử Giao Châu, kiêm chức hiệu úy.", "Hai bên giao tranh trong nhiều tháng.", "Lục Dận vừa đánh, vừa dùng cách chiêu dụ.", "Ông công bố chính sách ân tín, cho tiền của để lấy lòng các thủ lĩnh.", "Toàn thư chép hơn ba vạn hộ ra hàng.", "Tam quốc chí chép hơn một trăm thủ lĩnh đem hơn năm vạn hộ ra hàng.", "Hai sách nêu số khác nhau, nên chỉ nên hiểu đó là một làn sóng lớn.", "Nhiều thủ lĩnh quy phục, nghĩa quân suy yếu dần.", "Cương mục chép Triệu Ẩu bị Lục Dận đánh dẹp.", "Cuộc khởi nghĩa thất bại.", "Tương truyền, bà tự vẫn.", "Nhưng Giao Châu vẫn chưa yên.", "Năm hai trăm sáu mươi ba, Toàn thư chép quan Đặng Tuân tự ý đưa ba mươi con công về Kiến Nghiệp.", "Dân oán giận, nên nổi dậy.", "Mùa hè năm ấy, viên lại Lã Hưng giết thái thú Tôn Tư và Đặng Tuân.", "Năm hai trăm tám mươi, nhà Tấn diệt Đông Ngô.", "Dân gian cho rằng mộ bà ở núi Tùng, thuộc huyện Hậu Lộc, Thanh Hóa.", "Vùng này có đền thờ bà, ngày nay là di tích quốc gia đặc biệt.", "Lễ hội đền Bà Triệu cũng là di sản văn hóa phi vật thể quốc gia.", "Hình ảnh người phụ nữ cưỡi voi ra trận vẫn được truyền lại qua nhiều đời.", "Khởi nghĩa Bà Triệu, ngọn lửa bùng lên từ Cửu Chân."]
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
