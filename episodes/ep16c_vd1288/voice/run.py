import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Trần Khánh Dư xin hoãn vài ba ngày để chuộc tội, rồi giấu quân giữa các đảo chờ đoàn thuyền lương.", "Giờ thì đoàn thuyền ấy đã lọt vào vòng vây.", "Vân Đồn bước vào giờ quyết định.", "Khi thuyền lương vừa tiến vào Vân Đồn, quân ta từ các đảo xông ra đánh.", "Theo Nguyên sử, đoàn thuyền lương chạm trán khoảng ba mươi thuyền của Giao Chỉ.", "Lúc đầu, hai bên thương vong ngang nhau.", "Nhưng đoàn thuyền lương không có chiến thuyền hộ tống, nên nhanh chóng tan vỡ.", "Quân ta đuổi đánh hàng chục ki-lô-mét, tới tận vùng Cửa Lục.", "Theo Nguyên sử, tới đây thuyền ta càng đông, còn thuyền lương nặng nề không đi nổi.", "Gạo bị đổ xuống biển, nhiều thuyền bị đánh đắm hoặc bị tiêu diệt.", "Toàn thư chép rằng quân ta thu được lương thực, khí giới của giặc không xiết kể.", "Nhiều quân giặc bị bắt sống, và lương thực của đại quân bị cắt ngang giữa đường.", "Trương Văn Hổ chỉ kịp lên một chiếc thuyền để thoát thân.", "Các sách chép khác nhau về nơi ông chạy tới.", "Nguyên sử chép là Quỳnh Châu, còn An Nam chí lược chép là Khâm Châu.", "Hai đoàn thuyền lương đi sau cũng không tới được Đại Việt.", "Đoàn của Phí Củng Thìn gặp gió ngược, trôi tới Quỳnh Châu.", "Đoàn của Từ Khánh đi lạc tới tận Chiêm Thành, rồi quay về Quảng Đông.", "Như vậy, lương thực dành cho quân Nguyên ở Đại Việt coi như mất sạch.", "Các nguồn không thống nhất về quy mô thiệt hại.", "Nhưng cả sử Việt lẫn sử Nguyên đều thừa nhận đoàn thuyền lương đã tan vỡ.", "Ở Thăng Long, quân Nguyên chờ lương mà không thấy lương đến.", "Thoát Hoan sai Ô Mã Nhi quay ra tìm đoàn thuyền lương.", "Ô Mã Nhi không tìm thấy gì.", "Thoát Hoan phải cho các tướng đi thu thóc gạo của dân.", "Số lương kiếm được không đủ nuôi cả đại quân.", "Sách Cương mục nhận định quân Nguyên từ đó thiếu lương, không còn ý chí chiến đấu.", "Cuối tháng ba năm một nghìn hai trăm tám mươi tám, các tướng nhà Nguyên bàn nhau rút quân.", "Ngày chín tháng bốn, thủy quân Nguyên bị đánh tan ở Bạch Đằng.", "Còn Trần Khánh Dư, theo Toàn thư, ông được tha tội.", "Một viên tướng từng bị đánh roi, bị tịch thu gia sản, đã chuộc lỗi bằng một trận đánh vào nguồn lương của giặc.", "Về sau, ông viết lời tựa cho bộ Vạn Kiếp tông bí truyền thư của Trần Hưng Đạo.", "Toàn thư còn chép lại lời tựa ấy.", "Ông mất năm một nghìn ba trăm ba mươi chín, ở trại An Trung do chính ông khai khẩn.", "Vân Đồn không phải trận cuối của cuộc chiến năm một nghìn hai trăm tám mươi tám.", "Nhưng nó cho thấy một đạo quân lớn có thể bị đánh bại ngay trên con đường tiếp tế.", "Vân Đồn năm một nghìn hai trăm tám mươi tám, trận đánh cắt đứt bữa ăn của đạo quân xâm lược."]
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
