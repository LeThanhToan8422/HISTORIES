import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, quân ta đã chuẩn bị xong cho chiến dịch Biên giới.", "Cứ điểm Đông Khê được chọn làm trận mở màn.", "Nếu nó thất thủ, Đường số bốn sẽ bị cắt làm đôi.", "Giờ nổ súng đã đến.", "Đây là trận đầu tiên của cả chiến dịch.", "Đồn Đông Khê có hai đại đội lê dương, khoảng ba trăm lính.", "Họ giữ cứ điểm trên đồi, giữa con đường hẹp dưới chân núi đá vôi.", "Đúng năm giờ sáng ngày mười sáu tháng chín, quân ta nổ súng tiến công.", "Trung đoàn một trăm bảy mươi bốn và Trung đoàn hai trăm linh chín là hai đơn vị tiến đánh.", "Trận đánh mở màn bằng pháo, rồi bộ binh xung phong vào cứ điểm.", "Quân Pháp có không quân yểm trợ, nhưng không cứu nổi đồn.", "Sáng ngày mười tám tháng chín, sau hơn hai ngày đêm, Đông Khê thất thủ.", "Chỉ một số ít lính trong đồn thoát được vào rừng.", "Từ khoảnh khắc ấy, Đường số bốn bị cắt làm đôi.", "Đông Khê nằm giữa hai nơi ấy, nên khi nó mất, chúng không còn nối được với nhau.", "Cao Bằng ở phía bắc bị tách khỏi Thất Khê ở phía nam.", "Cao Bằng không còn đường lui an toàn.", "Với Pháp, giữ Cao Bằng giờ chỉ còn là một canh bạc.", "Bộ chỉ huy Pháp quyết định rút khỏi Cao Bằng.", "Họ tính một hành quân kép.", "Một đạo quân từ Cao Bằng đi xuống, một đạo quân từ Thất Khê đi lên.", "Hai đạo sẽ gặp nhau ở Đông Khê, rồi cùng rút về phía nam.", "Như vậy, nơi vừa thất thủ lại trở thành điểm hẹn của cuộc rút lui.", "Đạo quân Cao Bằng do Sác-tông chỉ huy.", "Ông được lệnh phá bỏ pháo và xe nặng trước khi đi.", "Nhưng đoàn quân vẫn mang theo các thứ ấy trên con đường hẹp.", "Cùng đi còn có khoảng năm trăm thường dân.", "Một đoàn quân nặng nề như vậy sẽ đi rất chậm.", "Pháp còn mở một cuộc hành quân lên Thái Nguyên.", "Mục đích là đánh lạc hướng, che giấu việc rút khỏi Cao Bằng.", "Họ muốn kéo sự chú ý của quân ta về phía Thái Nguyên, xa hẳn Đường số bốn.", "Đạo quân thứ hai do Lơ Pa-giơ chỉ huy.", "Đêm ngày ba mươi tháng chín, đạo quân của Lơ Pa-giơ rời Thất Khê, tiến lên theo Đường số bốn.", "Họ muốn chiếm lại Đông Khê để mở đường cho Sác-tông.", "Nhưng việc ấy không thành.", "Ngày hai tháng mười, quân ta giao chiến với đạo quân này ở vùng Đông Khê.", "Lơ Pa-giơ bị chặn lại, không thể tiến thêm.", "Cuộc hội quân đã vỡ ngay từ bước đầu.", "Con đường Pháp từng coi là mạch sống, nay trở thành cái bẫy.", "Một đạo quân bị chặn ở phía nam, một đạo quân nặng nề còn đang lê bước từ phía bắc.", "Ở phần sau, ta sẽ đến Cốc Xá, nơi hai đạo quân ấy gặp nhau lần cuối."]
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
