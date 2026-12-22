import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, thủy quân Nguyên đã bị tiêu diệt trên sông Bạch Đằng, và hai tướng Ô Mã Nhi, Phàn Tiếp bị bắt.", "Còn đạo quân bộ của Thoát Hoan thì sao?", "Và chiến thắng ấy đã để lại điều gì?", "Khi hạm đội thất bại, quân bộ của Thoát Hoan vẫn đang trên đường rút về phía Lạng Sơn.", "Sau đó, ở cửa ải Nội Bàng, họ rơi vào một trận phục kích của quân nhà Trần.", "Quân bộ thiệt hại nặng, tướng A Bát Xích trúng tên độc, theo một số nguồn đã chết trên đường rút.", "Ngày mười chín tháng bốn năm một nghìn hai trăm tám mươi tám, Thoát Hoan mới thoát khỏi biên giới, về đến Tư Minh.", "Đạo quân ấy tan rã trên đường rút, chỉ còn lại tàn quân.", "Theo Nguyên sử, quân còn bị dịch bệnh hoành hành.", "Tin dữ truyền về triều đình nhà Nguyên.", "Hốt Tất Liệt giận dữ.", "Ông đày Thoát Hoan đến Dương Châu.", "Sang năm một nghìn hai trăm tám mươi chín, hai bên bàn chuyện trao trả tù binh.", "Đại Việt cho một số tù binh Mông Cổ trở về.", "Hốt Tất Liệt đặc biệt đòi lại Ô Mã Nhi.", "Theo Toàn thư, mùa xuân năm ấy, triều Trần sai người đưa ông về nước.", "Nhưng thuyền chở ông bị chìm giữa đường, và ông chết đuối.", "Toàn thư chép đó là kế của Trần Hưng Đạo, dùng người giỏi bơi lặn làm phu thuyền, ban đêm đục thuyền cho đắm.", "Các sử liệu không hoàn toàn thống nhất về chi tiết này.", "Nên ta nói thận trọng.", "Điều chắc chắn là Ô Mã Nhi không bao giờ trở về.", "Hốt Tất Liệt vẫn muốn khuất phục Đại Việt.", "Năm một nghìn hai trăm chín mươi hai, một sứ đoàn nhà Nguyên do Trương Lập Đạo dẫn đầu đến Đại Việt.", "Vua Trần Nhân Tông không sang Trung Quốc.", "Ông gửi một pho tượng bằng vàng, kèm lời tạ lỗi.", "Nhà Nguyên còn chuẩn bị chiến dịch thứ tư, và bàn kế hoạch với Trần Ích Tắc, người đã theo về phía họ.", "Nhưng đầu năm một nghìn hai trăm chín mươi bốn, Hốt Tất Liệt qua đời.", "Người kế vị là Thiết Mộc Nhĩ chấm dứt cuộc chiến và khôi phục quan hệ.", "Đại Việt vẫn giữ quan hệ triều cống với nhà Nguyên.", "Đó là cách hai bên chọn để giữ hòa bình.", "Bạch Đằng một nghìn hai trăm tám mươi tám được xem là một trong những chiến thắng tiêu biểu nhất của ba lần kháng chiến chống Nguyên Mông.", "Nó đánh dấu thất bại của cuộc xâm lược lần thứ ba của nhà Nguyên.", "Những người đời sau còn nhắc đến nó qua thơ.", "Vua Trần Minh Tông, Phạm Sư Mạnh và Nguyễn Trãi đều để lại thơ viết về dòng sông này.", "Các nhà khảo cổ đã tìm thấy nhiều bãi cọc ở vùng cửa sông.", "Nhưng bãi cọc chính của năm một nghìn hai trăm tám mươi tám nằm ở đâu, và các cọc thuộc niên đại nào, vẫn còn được nghiên cứu.", "Trần Hưng Đạo mất năm một nghìn ba trăm.", "Theo Toàn thư, ông dặn hỏa táng, chôn kín ở vườn An Lạc, san đất trồng cây như cũ để không ai biết chỗ.", "Về sau, người Việt tôn ông là Đức Thánh Trần.", "Ba lần kháng chiến, một dòng sông, và một cái tên được nhớ mãi."]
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
