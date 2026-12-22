import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Gác-ni-ê chiếm thành Hà Nội ngày hai mươi tháng mười một năm một nghìn tám trăm bảy mươi ba với một lực lượng rất nhỏ.", "Nhưng cả đồng bằng sông Hồng vẫn còn nằm ngoài tầm tay ông.", "Theo ghi chép của phía Pháp, sau khi chiếm Hà Nội, Gác-ni-ê tính đến chuyện chiếm thêm các tỉnh quanh đó.", "Ông giao việc cho các sĩ quan trẻ, mỗi người dẫn một nhóm nhỏ lính cùng pháo thuyền.", "Ngày hai mươi bốn tháng mười một, Hưng Yên nộp thành mà không kháng cự.", "Ngày hai mươi sáu tháng mười một, thành Phủ Lý bị chiếm.", "Quân giữ thành bỏ chạy, và Pháp leo tường vào thành.", "Đầu tháng mười hai, Pháp tiến đến Hải Dương.", "Họ bắn pháo vào thành, tấn công, và chiếm được thành trong buổi sáng ngày bốn tháng mười hai.", "Hôm sau, Ninh Bình thất thủ.", "Gác-ni-ê còn nhận được thư của một giáo sĩ, nói về việc đàn áp ở Nam Định.", "Ông gác kế hoạch đánh Sơn Tây, đi xuống Nam Định bằng đường sông.", "Ngày mười tháng mười hai, pháo thuyền bắn vào các pháo đài ven sông, rồi vào thành Nam Định.", "Hôm sau, thành này cũng thất thủ.", "Chỉ trong khoảng ba tuần, quân Pháp đã kiểm soát nhiều thành quan trọng ở đồng bằng sông Hồng.", "Nhưng quân số ít ỏi phải dàn mỏng ra khắp nơi.", "Trong lúc ấy, triều đình Huế phải tìm người đứng ra chống giữ.", "Người được chọn là Hoàng Tá Viêm, còn gọi là Hoàng Kế Viêm, giữ chức Tiết chế quân vụ Bắc Kỳ.", "Ông quê ở Quảng Bình, từng làm quan ở nhiều tỉnh, và là con rể vua Minh Mạng.", "Từ năm một nghìn tám trăm bảy mươi, ông được giao chỉ huy việc quân ở vùng biên giới phía bắc, để dẹp tàn quân Thái Bình Thiên Quốc và các nhóm thổ phỉ.", "Ông cũng thu phục được Lưu Vĩnh Phúc, thủ lĩnh của quân Cờ Đen.", "Lưu Vĩnh Phúc người Hoa, sinh năm một nghìn tám trăm ba mươi bảy ở vùng Khâm Châu.", "Ông từng theo một nhóm tàn quân của Thái Bình Thiên Quốc.", "Năm một nghìn tám trăm sáu mươi lăm, ông đem khoảng hai trăm người sang đất Đại Nam, dưới lá cờ đen.", "Vì thế, đội quân này được gọi là quân Cờ Đen.", "Triều Nguyễn phong cho ông chức nhỏ, và dùng quân của ông để đánh các nhóm vũ trang khác, nhất là quân Cờ Vàng.", "Quân Cờ Đen đóng ở vùng Sơn Tây và Lào Cai, kiểm soát việc buôn bán trên sông Hồng.", "Có sử gia Việt Nam phê phán quân Cờ Đen vì cướp bóc dân.", "Nhưng trước quân Pháp, hai bên có chung một mục tiêu.", "Ở Sài Gòn, đô đốc Đuy-pê-rê lo ngại, vì Gác-ni-ê thiếu quân tiếp viện.", "Ngày mười chín tháng mười hai, sứ thần từ Huế đến Hà Nội.", "Gác-ni-ê hủy kế hoạch đánh Sơn Tây và tuyên bố hưu chiến.", "Nhưng trong lúc thương lượng, quân Hoàng Tá Viêm và quân Cờ Đen cũng tiến gần Hà Nội.", "Ở phần sau, ngày hai mươi mốt tháng mười hai năm một nghìn tám trăm bảy mươi ba, Gác-ni-ê ra khỏi thành và đi vào ổ phục kích ngoài cửa ô Cầu Giấy."]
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
