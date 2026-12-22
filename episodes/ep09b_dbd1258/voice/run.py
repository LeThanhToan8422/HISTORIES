import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ngày mười bảy tháng một năm một nghìn hai trăm năm mươi tám.", "Bên sông Cà Lồ, vua Trần Thái Tông đích thân cầm quân đối mặt với đạo quân Mông Cổ.", "Đây là trận đánh lớn đầu tiên của cuộc chiến.", "Nhưng kết cục của nó không phải là chiến thắng.", "Vì sao vua Trần vẫn quyết định lui khỏi kinh thành?", "Đây là cuộc kháng chiến chống Mông Cổ lần thứ nhất, phần thứ hai.", "Ở phần trước, quân Mông Cổ vượt biên giới sau khi sứ giả của họ bị nhà Trần giam giữ.", "Đầu tháng một năm một nghìn hai trăm năm mươi tám, quân Trần lập tuyến phòng ngự ở Bình Lệ Nguyên, nay thuộc Vĩnh Phúc.", "Lực lượng gồm bộ binh, kỵ binh, tượng binh, và chiến thuyền đậu sát bờ.", "Vua Trần Thái Tông trực tiếp chỉ huy.", "Tướng Lê Tần làm tiên phong.", "Quân Mông Cổ đến nơi vào ngày mười bảy tháng một.", "Họ chia làm ba đội để vượt sông.", "Đội tiên phong của giặc vừa tới bờ đã bị quân Trần đánh.", "Nhưng đây là vùng đất bằng phẳng, thuận lợi cho kỵ binh của giặc.", "Theo sử Việt, quân Trần dần mất trận địa.", "Các nghiên cứu hiện đại cho biết thêm, tướng A Truật ra lệnh bắn tên vào chân voi chiến của quân Trần.", "Đàn voi hoảng sợ, quay đầu giẫm lên quân mình.", "Hàng ngũ quân Trần rối loạn.", "Tướng tiên phong Lê Tần khuyên vua rút lui, để bảo toàn lực lượng và tính kế lâu dài.", "Vua nghe theo, rút xuống thuyền theo sông Cà Lồ.", "Theo Nguyên sử, tướng Triệt Triệt Đô bị Ngột Lương Hợp Thai quở trách vì đánh trái lệnh, rồi uống thuốc độc tự sát.", "Hôm sau, mười tám tháng một, quân Trần lui đến Phù Lỗ.", "Theo sử Việt, họ phá cầu, lập thế trận bên bờ phải, buộc giặc phải tìm chỗ nông để lội qua.", "Một số nghiên cứu phương Tây thì cho rằng ở Phù Lỗ, quân Trần cũng bị thất bại nặng.", "Dù thế nào, đường tới Thăng Long đã mở.", "Triều đình quyết định rời kinh đô.", "Theo sử Việt, vua tôi theo sông Hồng về bãi Thiên Mạc bên sông Hồng để củng cố lực lượng.", "Có nghiên cứu phương Tây lại cho rằng nhà vua lánh ra một hòn đảo ngoài khơi.", "Sử cũ chép rằng, trong lúc nguy nan, Thái sư Trần Thủ Độ tâu với vua rằng, đầu thần chưa rơi xuống đất, xin bệ hạ đừng lo.", "Ít ngày sau trận Bình Lệ Nguyên, quân Mông Cổ tiến vào Thăng Long.", "Họ chỉ thấy một kinh thành vắng người.", "Dân đã đi sơ tán, lương thực không còn.", "Trong ngục, giặc tìm thấy các sứ giả của mình.", "Họ bị trói bằng dây tre, siết sâu vào da thịt.", "Khi được cởi trói, có một người đã chết.", "Giận dữ, quân Mông Cổ cướp phá kinh thành để trả thù.", "Thế nhưng chiếm được thành không có nghĩa là thắng.", "Sau gần một tháng hành quân, quân giặc thiếu lương, ốm đau và kiệt sức.", "Ở phần sau, quân Mông Cổ đóng trại ở bến Đông Bộ Đầu, còn vua tôi nhà Trần chuẩn bị đòn phản công trong đêm."]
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
