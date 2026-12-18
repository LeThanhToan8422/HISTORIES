import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, quân Xiêm chiếm nhiều vùng ở Nam Bộ, và Nguyễn Huệ được cử vào Nam để chặn họ.", "Đầu tháng một năm một nghìn bảy trăm tám mươi lăm, ông đưa thủy quân vượt biển vào Gia Định.", "Ông đặt sở chỉ huy ở Mỹ Tho, chỉ cách căn cứ Trà Tân của địch một quãng sông.", "Trước mặt ông là một đạo quân lớn, và đang tin rằng mình sắp thắng.", "Nguyễn Huệ không vội đánh lớn.", "Ông cho thủy binh theo con nước lên khiêu chiến, rồi rút khi nước ròng.", "Những trận tập kích nhỏ ấy giúp ông dò được sức địch.", "Đồng thời, nó khiến quân Xiêm và quân Nguyễn tin rằng Tây Sơn yếu.", "Rồi ông gửi sứ giả mang vàng bạc, gấm vóc đến xin giảng hòa với Chiêu Tăng.", "Chiêu Tăng càng thêm chủ quan.", "Còn Nguyễn Ánh thì bắt đầu nghi ngờ người Xiêm.", "Nguyễn Huệ cũng hiểu rõ những rạn nứt trong hàng ngũ địch: giữa Xiêm và Nguyễn Ánh, và giữa quân Xiêm với dân chúng.", "Ông nhận thấy không thể đánh thẳng vào Trà Tân.", "Nơi đó cù lao, sông rạch chằng chịt, rất khó tiến công.", "Nếu quân chủ lực bị giam chân ở đây, quân Trịnh ở phía bắc có thể đánh vào Quy Nhơn.", "Vì thế, ông quyết định nhử địch ra khỏi căn cứ, và đánh ở nơi có lợi cho mình.", "Ông chọn một khúc sông Tiền, từ Rạch Gầm đến Xoài Mút.", "Đoạn sông này dài chừng bảy cây số, rộng hơn một cây số.", "Hai bên bờ là rừng bần, cỏ lác, đủ che giấu cả một đạo quân.", "Giữa sông có cù lao Thới Sơn, nơi có thể đặt pháo bắn vào sườn đoàn thuyền địch.", "Hai đội thủy binh tinh nhuệ ẩn trong hai cửa rạch, Rạch Gầm và Xoài Mút.", "Nhiệm vụ của họ là chặn đầu và khóa đuôi đoàn thuyền địch.", "Pháo binh và bộ binh nấp ở hai bên bờ sông và trên cù lao Thới Sơn.", "Một số thuyền khác giấu trong các nhánh sông, sẵn sàng xông ra đánh vào sườn, cắt đội hình địch làm nhiều khúc.", "Một lực lượng thủy binh vẫn đóng ở Mỹ Tho, vừa để nghi binh, vừa chờ ứng cứu.", "Quân Tây Sơn có bộ binh, tượng binh, kỵ binh và thủy binh, cùng nhiều đại bác thu được của quân chúa Nguyễn.", "Các nhà nghiên cứu gọi đó là kế điệu hổ ly sơn: nhử hổ rời núi, rồi đánh nó nơi đồng bằng.", "Về phía địch, Chiêu Tăng tin rằng Tây Sơn không dám giao chiến.", "Ông ta định đánh úp, dẫn thuyền theo sông Mỹ Tho, tiến thẳng tới sở chỉ huy của Nguyễn Huệ.", "Nguyễn Ánh thì dè chừng.", "Ông sai Mạc Tử Sinh chuẩn bị sẵn thuyền ở Long Hồ, để còn đường chạy nếu chuyện chẳng lành.", "Cả hai bên đều đã sẵn sàng.", "Chỉ còn chờ đoàn thuyền Xiêm rời Trà Tân.", "Ở phần sau, trận đánh nổ ra trên sông Tiền, và số phận của Nguyễn Ánh được định đoạt."]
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
