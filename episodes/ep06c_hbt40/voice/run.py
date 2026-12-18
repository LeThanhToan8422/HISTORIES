import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Hai Bà thua trận ở Lãng Bạc, rồi lui về Cấm Khê, với quân Hán bám sát phía sau.", "Năm bốn mươi ba, cuộc khởi nghĩa đi đến hồi kết.", "Nhưng cách nó kết thúc lại được kể theo hai cách khác nhau.", "Theo Mã Viện truyện trong Hậu Hán thư, đến tháng Giêng năm bốn mươi ba, Mã Viện chém Trưng Trắc và Trưng Nhị.", "Đầu của Hai Bà được gửi về kinh đô Lạc Dương.", "Nhưng ở Nam Man truyện, cũng bộ sử ấy lại ghi là tháng bốn, và nhiều tài liệu hiện đại đặt vào khoảng tháng bốn hoặc tháng năm.", "Sử Việt thì kể khác.", "Sách xưa chép rằng ở Cấm Khê, nghĩa quân đã thất bại.", "Tương truyền, Hai Bà không chịu rơi vào tay giặc, nên gieo mình xuống sông Hát.", "Đó là truyền thuyết được lưu giữ ở Hát Môn, nơi nhân dân lập đền thờ.", "Các nhà nghiên cứu coi đây là truyền thuyết, vì sử Hán chép khác.", "Dù Hai Bà mất theo cách nào, hình ảnh hai người phụ nữ không chịu khuất phục vẫn được nhớ mãi.", "Cuộc khởi nghĩa chưa tắt hẳn.", "Ở Cửu Chân, tướng Đô Dương, một thủ lĩnh còn sót lại, vẫn tiếp tục chống cự.", "Theo sử Hán, Mã Viện đánh Đô Dương và buộc ông phải hàng.", "Sau đó, quân Hán còn truy đánh tàn quân từ Vô Công đến Cư Phong.", "Theo Hậu Hán thư, hơn năm nghìn người bị giết hoặc bị bắt ở vùng này.", "Hơn ba trăm thủ lĩnh người Việt bị đày sang Linh Lăng, nay thuộc Hồ Nam.", "Từ đây, nhà Hán dựng lại ách đô hộ trên đất Giao Chỉ.", "Mã Viện không chỉ đánh trận.", "Ông xin chia huyện Tây Vu ra thành hai huyện mới, là Phong Khê và Vọng Hải.", "Các lạc tướng của người Việt mất hẳn quyền lực.", "Nhà Hán cử quan cai trị xuống tận cấp huyện.", "Theo Hậu Hán thư, Mã Viện tâu lên hơn mười điều trong luật Việt trái với luật Hán.", "Rồi ông cùng người Việt nói rõ lại các phép cũ để ràng buộc dân chúng.", "Ông còn lấy trống đồng của người Lạc Việt đúc thành mẫu ngựa, rồi đem về dâng lên vua Hán.", "Với người Việt, ngọn lửa nổi dậy tạm thời bị dập tắt.", "Cuộc khởi nghĩa Hai Bà Trưng kéo dài chỉ khoảng ba năm.", "Trong thời gian ngắn ngủi ấy, người Việt tự làm chủ quê hương mình.", "Đây được xem là cuộc khởi nghĩa lớn đầu tiên của người Việt chống ách đô hộ phương bắc.", "Và cũng là cuộc khởi nghĩa lớn đầu tiên do phụ nữ lãnh đạo.", "Hơn hai thế kỷ sau, Bà Triệu lại dựng cờ nổi dậy vào năm hai trăm bốn mươi tám.", "Mãi đến năm chín trăm ba mươi tám, chiến thắng Bạch Đằng mới mở ra nền độc lập lâu dài.", "Hiện nay, nhiều nơi vẫn có đền thờ Hai Bà, như Hát Môn, Mê Linh, Đồng Nhân.", "Hai Bà Trưng thắp lên ngọn lửa đầu tiên của khát vọng độc lập."]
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
