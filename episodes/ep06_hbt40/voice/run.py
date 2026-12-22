import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Mùa xuân năm bốn mươi, ở vùng đồng bằng sông Hồng, một người phụ nữ dựng cờ khởi nghĩa.", "Bà tên là Trưng Trắc.", "Bên bà là người em gái, Trưng Nhị.", "Chẳng bao lâu, thái thú nhà Hán phải bỏ chạy, hàng chục thành ấp rơi vào tay nghĩa quân.", "Vì sao hai người phụ nữ làm nên chuyện lớn như vậy?", "Câu trả lời bắt đầu từ khoảng một thế kỷ rưỡi trước đó.", "Năm một trăm mười một trước Công nguyên, nhà Tây Hán diệt nước Nam Việt, rồi đặt đất này thành quận Giao Chỉ.", "Cuối đời Tây Hán, Tích Quang làm thái thú Giao Chỉ; đầu đời Đông Hán, Nhâm Diên làm thái thú Cửu Chân.", "Hai người này đem lễ nghĩa và phong tục Hán vào đất Việt, từ chuyện hôn nhân đến cách ăn mặc.", "Với người Lạc Việt, đó là nguy cơ mất đi cách sống riêng của mình.", "Rồi Tô Định sang làm thái thú Giao Chỉ.", "Sử cũ chép ông ta tham lam, tàn bạo.", "Thuế khóa và phu dịch ngày càng nặng.", "Dùng luật nhà Hán, Tô Định trói buộc người Việt, có thủ lĩnh bị giết hại.", "Trưng Trắc và Trưng Nhị là con gái một gia đình lạc tướng ở Mê Linh.", "Chồng Trưng Trắc là Thi Sách, thuộc dòng lạc tướng vùng Chu Diên.", "Nhiều sử sách chép rằng Tô Định đã giết Thi Sách.", "Nhưng các nguồn khác kể không giống nhau, và điều họ đều nhắc tới là ách cai trị nặng nề.", "Tương truyền, Hai Bà làm lễ thề ở cửa sông Hát, tại Hát Môn.", "Sử nhà Hán chép rằng vào tháng hai năm bốn mươi, Trưng Trắc nổi dậy và chiếm được các thành ấp.", "Các thủ lĩnh người Lạc Việt khắp nơi nô nức hưởng ứng.", "Cuộc nổi dậy lan sang Cửu Chân, Nhật Nam, và cả vùng Hợp Phố, nay thuộc Quảng Tây và Quảng Đông.", "Tô Định không giữ nổi quận, phải bỏ chạy về Nam Hải.", "Theo các bộ sử xưa, nghĩa quân lấy được sáu mươi lăm thành.", "Con số này còn tranh cãi.", "Ngô Thì Sĩ đếm lại từng thành và chỉ được năm mươi sáu.", "Dù con số là bao nhiêu, đây vẫn là một cuộc nổi dậy rất rộng.", "Tương truyền, bên cạnh Hai Bà có nhiều nữ tướng cùng cầm quân.", "Sau chiến thắng, Trưng Trắc được tôn làm vua.", "Theo sử cũ, bà xưng là Trưng Vương và đóng đô ở Mê Linh, quê hương của mình.", "Hiện còn rất ít ghi chép về cách bà cai quản đất nước.", "Lần đầu tiên sau khoảng một thế kỷ rưỡi dưới ách đô hộ, người Việt tự đứng đầu quê hương mình.", "Nhưng ở Lạc Dương, vua Hán Quang Vũ không chịu để mất Giao Chỉ.", "Triều đình bắt đầu chuẩn bị một cuộc viễn chinh, và chọn một lão tướng dày dạn trận mạc, Mã Viện.", "Ở phần sau, đại quân nhà Hán kéo xuống phương nam, và Hai Bà phải đối mặt thử thách lớn nhất."]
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
