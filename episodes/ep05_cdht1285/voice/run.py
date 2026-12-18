import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Giữa tháng hai năm một nghìn hai trăm tám mươi lăm, quân Nguyên Mông tiến vào Thăng Long.", "Họ chỉ thấy một kinh thành vắng lặng, không một bóng người.", "Đại quân đã đến tận nơi, nhưng đối thủ vẫn chưa bị bắt.", "Vua tôi nhà Trần đã rời đi từ trước.", "Họ đi đâu, và vì sao họ bỏ lại cả kinh đô?", "Câu chuyện bắt đầu từ một yêu sách tưởng như rất nhỏ.", "Đầu thập niên một nghìn hai trăm tám mươi, nhà Nguyên muốn đánh Chiêm Thành ở phía nam.", "Năm một nghìn hai trăm tám mươi hai, Chiêm Thành giữ sứ giả của nhà Nguyên, và Hốt Tất Liệt cho đưa quân đi đánh bằng đường biển.", "Họ đòi Đại Việt cho mượn đường và cấp lương thực cho quân.", "Nhà Trần từ chối.", "Triều đình hiểu rằng mượn đường chỉ là cái cớ để đưa quân vào bờ cõi.", "Năm một nghìn hai trăm tám mươi bốn, vua Trần Nhân Tông ra lệnh chuẩn bị kháng chiến.", "Hốt Tất Liệt phong con trai là Thoát Hoan làm Trấn Nam vương, giao việc đánh Đại Việt.", "Tướng A Lý Hải Nha, người Duy Ngô Nhĩ, được cử làm phó cho Thoát Hoan.", "Tướng Toa Đô, đang ở phía nam, cũng được giao việc đánh vòng từ Chiêm Thành ra.", "Cùng thời gian ấy, Thượng hoàng Trần Thánh Tông mời các bô lão về điện Diên Hồng.", "Theo Toàn thư, được hỏi nên đánh hay nên hòa, các bô lão đều đáp rằng đánh.", "Trần Quốc Tuấn được giao làm Quốc công tiết chế, thống lĩnh quân đội cả nước.", "Trần Quang Khải giữ chức Thượng tướng thái sư.", "Theo sử cũ, quân sĩ nhà Trần thích lên cánh tay hai chữ Sát Thát, nghĩa là giết giặc Thát Đát.", "Cuối tháng một năm một nghìn hai trăm tám mươi lăm, Thoát Hoan đưa quân vượt biên giới ở Lạng Sơn.", "Quân Nguyên chia thành nhiều đạo, Thoát Hoan cùng A Lý Hải Nha chỉ huy bộ binh, cùng tiến xuống.", "Đến Nội Bàng, họ tấn công bằng sáu mũi cùng lúc.", "Một đạo khác, do Nạp Tốc Lạt Đinh chỉ huy, từ Vân Nam men theo sông Chảy tiến vào.", "Đầu tháng hai, quân Trần thất bại ở ải Khả Ly và Nội Bàng.", "Trần Quốc Tuấn rút về Vạn Kiếp, nơi đóng đại bản doanh của ông.", "Chưa đầy mười ngày sau, thủy quân Nguyên do Ô Mã Nhi chỉ huy đánh vào Vạn Kiếp.", "Một trận thủy chiến lớn nổ ra trên sông.", "Quân Trần không giữ nổi, phải lui về phía sông Hồng, gần Thăng Long.", "Quân Nguyên vượt sông Đuống và kéo đến sát kinh thành.", "Vua Trần cho sứ giả sang trại giặc xin hòa, nhưng bị bác bỏ.", "Giao tranh nổ ra, quân Trần rút xuôi theo dòng sông.", "Thăng Long bỏ trống, và quân Nguyên vào thành.", "Họ chiếm được kinh đô, nhưng chưa bắt được triều đình.", "Ở phần sau, vua tôi nhà Trần sẽ phải đi qua những tháng ngày khó khăn nhất của cuộc chiến."]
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
