import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Đông Khê thất thủ và Pháp phải bỏ Cao Bằng.", "Đạo quân của Lơ Pa-giơ bị chặn lại, còn đạo quân của Sác-tông vẫn đang tìm đường xuống.", "Hai đạo quân định gặp nhau ở Đông Khê, nhưng rốt cuộc chỉ gặp nhau ở vùng Cốc Xá, nơi kết thúc cuộc rút lui.", "Sau trận đánh ngày hai tháng mười, đạo quân của Lơ Pa-giơ lui về vùng Cốc Xá.", "Họ chờ đạo quân của Sác-tông đi xuống từ Cao Bằng.", "Trên đường, đoàn quân của Sác-tông liên tục bị chặn đánh.", "Đoàn xe và pháo nặng khiến họ đi rất chậm trên con đường hẹp.", "Cuối cùng, Sác-tông phải phá bỏ xe và pháo, rồi tìm đường đi qua vùng núi.", "Trong những ngày từ năm đến bảy tháng mười, đạo quân của Sác-tông đến được vùng Cốc Xá.", "Họ bắt liên lạc được với Lơ Pa-giơ.", "Nhưng Đại đoàn ba trăm linh tám của ta đã bao vây Cốc Xá và điểm cao bốn trăm bảy mươi bảy.", "Cả hai đạo quân Pháp giờ bị nhốt trong một vòng vây.", "Quân ta liên tiếp tiến công, và đạo quân của Lơ Pa-giơ gần như bị xóa sổ.", "Theo sử liệu phương Tây, một tiểu đoàn dù lê dương cố mở đường máu qua hẻm núi Cốc Xá.", "Sáng ngày bảy tháng mười, chỉ còn khoảng một trăm ba mươi người sống sót trong số năm trăm.", "Đến ngày tám tháng mười, cả Sác-tông và Lơ Pa-giơ đều đã thành tù binh.", "Khoảng ngày tám tháng mười, Pháp thả thêm quân dù xuống Thất Khê.", "Nhưng lực lượng này cũng bị tiêu diệt trong những ngày sau.", "Trước nguy cơ Thất Khê chịu chung số phận Đông Khê, quân Pháp vội vã bỏ đồn, vào khoảng ngày mười tháng mười.", "Quân ta truy kích theo đường số bốn.", "Sau đó, Pháp bỏ nốt các vị trí còn lại và rút khỏi Lạng Sơn.", "Ở Lạng Sơn, họ để lại vũ khí và quân trang nhiều đến mức đủ trang bị cho cả một đại đoàn.", "Theo thống kê của Việt Nam, hơn tám nghìn lính Pháp bị loại khỏi vòng chiến.", "Quân ta còn thu hơn ba nghìn tấn vũ khí và phương tiện chiến tranh.", "Khoảng ba mươi lăm vạn dân vùng biên giới từ Cao Bằng đến Đình Lập được giải phóng.", "Ở Hà Nội, tin dữ làm người Pháp lo ngại.", "Từ Paris, một phái đoàn có tướng Giuyên sang xem xét tình hình.", "Tướng Cạc-păng-chê, tổng chỉ huy ở Đông Dương, mất chức.", "Cuối năm một nghìn chín trăm năm mươi, tướng Đơ Lát-tơ đơ Ta-xi-nhi sang thay và chấn chỉnh quân đội.", "Với Việt Nam, chiến dịch là bước ngoặt của cuộc kháng chiến.", "Sử liệu Việt Nam gọi đây là chiến dịch tiến công quy mô lớn đầu tiên của quân đội ta.", "Biên giới được khai thông, nối Việt Bắc với Trung Quốc và các nước bạn.", "Ta bắt đầu giành quyền chủ động chiến lược ở chiến trường Bắc Bộ.", "Còn Pháp phải chuyển sang thế phòng ngự bị động.", "Từ Đông Khê đến Cốc Xá, Đường số bốn đã đổi chủ.", "Bốn năm sau là Điện Biên Phủ.", "Biên giới một nghìn chín trăm năm mươi, bước ngoặt của cuộc kháng chiến."]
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
