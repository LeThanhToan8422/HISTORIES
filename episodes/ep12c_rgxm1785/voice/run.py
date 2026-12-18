import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Nguyễn Huệ đã giăng sẵn trận địa trên sông Tiền, còn Chiêu Tăng thì chuẩn bị đánh úp.", "Giữa tháng một năm một nghìn bảy trăm tám mươi lăm, đoàn thuyền Xiêm rời Trà Tân, tiến về phía Mỹ Tho.", "Họ nghĩ mình đang đi đánh một đối thủ yếu.", "Thực ra, họ đang đi vào một cái bẫy.", "Chiêu Tăng và Chiêu Sương đem toàn bộ thủy binh và một phần bộ binh.", "Quân của Nguyễn Ánh, do Lê Văn Quân chỉ huy, đi trước mở đường.", "Nguyễn Ánh đi sau cùng, cùng một số cận thần.", "Khi đoàn thuyền lọt hẳn vào khúc sông giữa Rạch Gầm và Xoài Mút, Nguyễn Huệ ra lệnh tấn công.", "Hai đội thủy binh Tây Sơn từ hai cửa rạch xông ra, chặn cả đầu lẫn đuôi.", "Pháo từ hai bờ và cù lao Thới Sơn dồn dập bắn vào khúc giữa, nơi thuyền địch đang ùn lại.", "Thuyền Tây Sơn ẩn trong các nhánh sông lao ra đánh tạt sườn, và thủy binh từ Mỹ Tho kịp đến tiếp ứng.", "Đội hình Xiêm rối loạn, bị chia thành nhiều mảng rồi bị tiêu diệt từng mảng.", "Ai bơi được vào bờ thì bị bộ binh Tây Sơn đón bắt.", "Trận đánh chỉ diễn ra trong một ngày.", "Theo sử Việt, gần như toàn bộ chiến thuyền Xiêm bị đánh đắm hoặc phá hủy.", "Các nguồn còn lệch nhau về ngày chính xác, giữa mười chín và hai mươi tháng một, và lệch nhiều về quân số.", "Chiêu Tăng và Chiêu Sương chạy lên bờ bắc sông Mỹ Tho, mở đường rút qua đất Chân Lạp.", "Phải đến tháng ba năm một nghìn bảy trăm tám mươi lăm, nhóm tàn quân này mới về tới Vọng Các.", "Ngày bốn tháng hai, vua Xiêm nhận được tin bại trận, và cho thuyền đi cứu những người còn sống.", "Quân Nguyễn tan vỡ.", "Nguyễn Ánh rút chạy theo sông ra Trấn Giang, bên cạnh chỉ còn rất ít người.", "Ông trú trên các đảo ngoài khơi, rồi sang Xiêm.", "Ông sống lưu vong ở đó, cho đến năm một nghìn bảy trăm tám mươi bảy.", "Cuộc can thiệp quân sự của Xiêm vào Gia Định bị chặn đứng.", "Tây Sơn giữ vững được phía nam.", "Các nhà nghiên cứu nhìn thấy ở Nguyễn Huệ nghệ thuật chọn địa hình, nghi binh, nhử địch ra xa căn cứ.", "Họ cũng thấy sự phối hợp giữa pháo binh, thủy binh và bộ binh, và cách chia cắt địch thành từng mảng.", "Nguyễn Ánh thì không bỏ cuộc.", "Ông tìm sự giúp đỡ của người phương Tây, và đến năm một nghìn bảy trăm tám mươi tám mới chiếm lại được Gia Định.", "Còn với Nguyễn Huệ, trận Rạch Gầm, Xoài Mút làm tên tuổi ông vang khắp cả nước.", "Bốn năm sau, ông đại phá quân Thanh ở Đống Đa.", "Ngày nay, khu di tích chiến thắng Rạch Gầm, Xoài Mút vẫn nằm bên dòng sông Tiền.", "Một trận mai phục, đã chặn đứng một cuộc xâm lược."]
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
