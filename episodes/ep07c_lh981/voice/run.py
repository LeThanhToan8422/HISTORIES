import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, quân Tống bị chia cắt, bị cầm chân suốt hai tháng trên đất Đại Cồ Việt.", "Cuối tháng bốn năm chín trăm tám mươi mốt, Lê Hoàn ra tay.", "Đòn quyết định của ông không đến từ một trận đánh lớn, mà từ một mưu kế.", "Cuộc giằng co đã kéo dài hơn hai tháng.", "Theo sử Việt và cả sử Tống, Lê Hoàn giả vờ xin hàng để dụ Hầu Nhân Bảo.", "Hầu Nhân Bảo mắc mưu, tiến vào trận địa đã chuẩn bị sẵn.", "Ông bị giết.", "Nơi ông ngã xuống thì các sách chép không giống nhau.", "Toàn thư chép ở sông Chi Lăng.", "Việt sử lược chép ở thành Bình Lỗ.", "Một số nghiên cứu mới cho rằng ở sông Bạch Đằng.", "Dù ở đâu, các sách đều chép chủ tướng Tống chết vì mưu của Lê Hoàn.", "Các nghiên cứu hiện nay thường đặt trận quyết định vào ngày hai mươi tám tháng bốn năm chín trăm tám mươi mốt.", "Mất chủ tướng, quân Tống mất chỗ dựa.", "Lưu Trừng, tướng thủy quân, tháo chạy ra biển.", "Tôn Toàn Hưng cũng bỏ chạy.", "Đạo quân của Trần Khâm Tộ ở Tây Kết nghe tin chủ tướng bị giết thì vội rút lui.", "Quân ta đuổi theo, đánh tan đạo quân ấy.", "Các sách ước tính quá nửa số quân đạo này bị diệt.", "Hai tướng Quách Quân Biện và Triệu Phụng Huân bị bắt sống.", "Họ được đưa về Hoa Lư.", "Nơi Quách Quân Biện bị bắt, sử cũ và các nghiên cứu mới ghi khác nhau.", "Còn con số thương vong toàn cuộc, sử liệu không cho phép nêu chính xác.", "Cuộc xâm lược của nhà Tống thất bại hoàn toàn.", "Trong nước Tống, các tướng phải trả giá.", "Theo sử cũ, Lưu Trừng và Giả Thực bị xử tội nặng.", "Tôn Toàn Hưng bị bắt giam rồi bị xử tội chết.", "Trần Khâm Tộ và vài tướng khác bị khiển trách, giáng chức.", "Còn Lê Hoàn xử lý khéo léo.", "Ông giữ hai tướng Tống bị bắt trong nhiều năm.", "Đến tháng mười âm lịch năm chín trăm tám mươi sáu, ông trao trả Quách Quân Biện và Triệu Phụng Huân về nhà Tống.", "Cùng năm ấy, Tống Thái Tông chính thức công nhận ông là người cai trị Đại Cồ Việt.", "Hai nước lại giao hảo, theo lệ triều cống định kỳ.", "Năm chín trăm chín mươi, sứ nhà Tống sang gia phong cho ông.", "Theo sử cũ, Lê Hoàn tiếp sứ sơ sài, không hành lễ nhận chế thư.", "Ông đề nghị từ nay thư từ chỉ giao nhận tại biên giới, và nhà Tống chấp nhận.", "Chiến thắng năm chín trăm tám mươi mốt giữ vững nền độc lập mà nhà Đinh vừa dựng lên.", "Nó chứng tỏ một nước nhỏ, đang rối ren, vẫn có thể đứng vững trước một đạo quân lớn từ phương Bắc.", "Ông dùng sông ngòi, đóng cọc, chia cắt địch và chờ thời cơ.", "Sau chiến thắng, ông còn giữ được thế tự chủ trong quan hệ với nhà Tống.", "Cùng một dòng Bạch Đằng, đã có ba thời, ba người chống giặc: Ngô Quyền năm chín trăm ba mươi tám, Lê Hoàn năm chín trăm tám mươi mốt, Trần Hưng Đạo năm một nghìn hai trăm tám mươi tám.", "Lê Hoàn năm chín trăm tám mươi mốt, trận đại phá quân Tống, giữ vững nền độc lập."]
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
