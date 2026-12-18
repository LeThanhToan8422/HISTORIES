import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Mùa thu năm một nghìn không trăm bảy mươi lăm, ở vùng biên giới phía bắc Đại Việt, một cuộc hành quân bắt đầu.", "Quân Đại Việt không chờ giặc, mà tiến sang đất nhà Tống, nơi một đạo quân lớn đang được dồn lại để đánh xuống phương Nam.", "Người cầm quân là Thái úy Lý Thường Kiệt.", "Đây là cuộc tiến công Ung Châu, phần đầu tiên.", "Năm một nghìn không trăm bảy mươi hai, vua Lý Thánh Tông qua đời, Lý Nhân Tông lên ngôi khi còn rất nhỏ.", "Việc nước do Thái phi Ỷ Lan nhiếp chính, với sự phò tá của Lý Thường Kiệt và Lý Đạo Thành.", "Nhà Tống phải đối phó với nước Liêu và nước Tây Hạ, mất đất và phải nộp tiền của để giữ hòa bình.", "Triều đình Tống, dưới ảnh hưởng của cải cách Vương An Thạch, nghĩ đến việc đánh các nước phía Nam để lấy lại thế mạnh.", "Theo Đại Việt sử ký toàn thư, Vương An Thạch cho rằng Đại Việt đang yếu.", "Việc chuẩn bị diễn ra ngay ở vùng Quảng Tây.", "Thẩm Khởi, rồi Lưu Di, được giao phụ trách Quế Châu.", "Họ huy động lực lượng địa phương, luyện quân, đóng thuyền, huấn luyện thủy chiến.", "Họ còn hạn chế việc buôn bán của người Đại Việt trên đất Tống.", "Ung Châu, nay là thành phố Nam Ninh, trở thành căn cứ xuất phát, nơi tập trung lương thảo và binh khí.", "Chỉ huy ở đó là tri châu Tô Giám.", "Theo các nghiên cứu, khoảng mười vạn quân mới được dồn về Ung, Khâm và Liêm.", "Nhưng đa số vẫn là tân binh, còn lực lượng thiện chiến từ phương Bắc chưa kịp điều xuống đủ.", "Triều đình nhà Lý sớm biết rõ những động thái ấy.", "Lý Thường Kiệt đứng trước hai lựa chọn.", "Một là chờ giặc vào rồi mới đánh.", "Hai là ra tay trước, phá thế chuẩn bị của giặc ngay trên đất của chúng.", "Theo sử sách, ông nói: ngồi yên đợi giặc, không bằng đem quân ra trước để chặn thế mạnh của giặc.", "Chủ trương ấy gọi là tiên phát chế nhân.", "Triều đình đã đồng ý.", "Điều quan trọng là phải đánh khi quân Tống chưa kịp tập hợp.", "Ông chia quân làm hai đạo.", "Đạo bộ binh gồm quân các châu động vùng biên giới, dưới quyền các thủ lĩnh như Tông Đản, Lưu Kỷ và Hoàng Kim Mãn.", "Tông Đản là tù trưởng người Nùng, thông thuộc rừng núi, nhiều năm giao tranh với quan quân Tống ở vùng biên giới.", "Đạo này đánh các trại biên giới, kéo quân Tống về hướng tây.", "Đạo chính do Lý Thường Kiệt chỉ huy, theo đường biển từ châu Vĩnh An, nay thuộc Quảng Ninh.", "Khi quân Tống bị kéo lên phía tây, các châu ven biển sẽ trở nên trống trải.", "Ông còn cho soạn bài Phạt Tống lộ bố văn.", "Theo sử sách, bài văn nói rõ việc xuất quân là để phá âm mưu xâm lược của nhà Tống, nhắm vào triều đình chứ không nhắm vào dân thường.", "Ở phần sau, hai đạo quân ấy bắt đầu hành quân: từ trại Cổ Vạn đến hai châu Khâm và Liêm."]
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
