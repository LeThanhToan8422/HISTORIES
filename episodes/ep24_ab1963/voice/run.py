import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Sư đoàn bảy soạn xong kế hoạch càn vào Ấp Bắc, nhưng chỉ có mười trực thăng thay vì ba mươi.", "Ngày hai tháng một năm một nghìn chín trăm sáu mươi ba, kế hoạch ấy bắt đầu chạy.", "Phía trước là một đối thủ đã đào sẵn công sự.", "Trước bình minh, trinh sát Quân Giải phóng nghe tiếng xe cộ và tàu thuyền kéo đến.", "Các đơn vị vào vị trí, nằm trong công sự dọc theo bờ ruộng và hàng cây.", "Khoảng bảy giờ ba mươi, cánh quân bảo an từ phía nam chạm vào đầu ấp.", "Một đại đội trưởng bị bắn chết, chỉ huy cánh quân bị thương.", "Ở phía bắc, sương mù làm chậm đợt đổ quân đến khoảng chín giờ ba mươi.", "Bộ binh tiến vào xóm Tân Thới thì bị chặn lại.", "Van theo dõi trận đánh từ chiếc máy bay trinh sát L mười chín.", "Quân Giải phóng không bắn vào nó, theo một số tài liệu là để giữ bí mật trận địa.", "Khoảng mười giờ hai mươi, chuyến trực thăng thứ tư chở đại đội dự bị hạ cánh phía tây ấp.", "Họ xuống gần hơn nhiều so với vị trí trong kế hoạch.", "Chỉ trong vài phút, bốn chiếc đã cháy hoặc bị hỏng.", "Một chiếc xuống cứu tổ lái cũng bị bắn trúng.", "Các trực thăng vũ trang bắn rốc két, nhưng không dập được hỏa lực.", "Khoảng năm trực thăng bị bắn rơi, gần như chiếc nào cũng trúng đạn.", "Mười ba xe M một trăm mười ba dừng lại ở con kênh cuối cùng trước ấp.", "Chỉ huy đơn vị là đại úy Bá, người ngại đưa xe nặng vượt kênh.", "Van phải dọa ông mới chịu tiến.", "Khoảng mười ba giờ ba mươi, những chiếc xe đầu tiên lăn vào đồng lúa.", "Xạ thủ súng máy ngồi hở nửa người trên nóc xe, trở thành mục tiêu.", "Đại úy Bá bị hất ngất, bộ binh không chịu rời xe.", "Quân Giải phóng không có vũ khí chống tăng, nên dồn hỏa lực vào tốp xe đi đầu.", "Đợt xung kích bị chặn lại.", "Van đề nghị thả tiểu đoàn dù xuống phía đông ấp, con đường rút lui của Quân Giải phóng.", "Bộ chỉ huy quân Sài Gòn quyết định thả ở phía tây.", "Cuối chiều, tiểu đoàn dù số tám nhảy xuống, ngay trước trận địa.", "Nhiều lính dù bị bắn khi còn lơ lửng, số khác bị bắn khi dù mắc trên cây.", "Giao tranh rời rạc kéo dài đến khi trời tối, còn phía đông vẫn bỏ ngỏ.", "Trời tối, quân Sài Gòn rút ra ngoài đóng chốt, định đánh tiếp vào hôm sau.", "Khoảng hai mươi hai giờ, Quân Giải phóng rút về phía đông, hướng Đồng Tháp Mười.", "Đến bảy giờ sáng ngày ba tháng một, họ về đến nơi an toàn.", "Khi quân Sài Gòn tiến vào, ấp đã trống.", "Phía Mỹ có ba người chết và khoảng tám người bị thương.", "Quân Sài Gòn có hơn sáu mươi người chết, hơn một trăm người bị thương.", "Con số thường được nêu cho Quân Giải phóng là mười tám người chết.", "Ở phần sau, ta xem báo chí và các sĩ quan Mỹ kể lại trận đánh ra sao."]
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
