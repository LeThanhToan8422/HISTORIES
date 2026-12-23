import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Kinh đô Thăng Long đã dựng xong.", "Giờ nhà vua phải giữ yên đất nước đang còn non trẻ.", "Gần hai mươi năm trị vì của Lý Công Uẩn được nhớ qua những việc thực tế.", "Trước hết là quan hệ với nhà Tống ở phương bắc.", "Năm một nghìn không trăm mười, nhà Tống phong ông làm Giao Chỉ quận vương.", "Ông giữ hòa hiếu với Tống, để đất nước yên ổn mà xây dựng.", "Trong nước, ông đích thân đem quân dẹp loạn ở nhiều nơi.", "Năm một nghìn không trăm mười một là Ái Châu, năm một nghìn không trăm mười hai là Diễn Châu, năm một nghìn không trăm mười ba là Vị Long.", "Ông cũng chú ý đến đời sống của dân.", "Năm một nghìn không trăm mười ba, triều đình định lại các loại thuế.", "Sau đó, nhà vua còn miễn thuế ruộng trong một số năm.", "Phan Huy Chú nhận xét rằng vua kính trời, yêu dân, lấy nhẹ tô ruộng.", "Nhà vua nhiều lần cho dựng chùa, vì ông lớn lên bên cửa Phật.", "Ông kính trọng các nhà sư, như Vạn Hạnh, người thầy đã đi cùng ông từ thuở nhỏ.", "Khoảng năm một nghìn không trăm hai mươi hoặc một nghìn không trăm hai mươi mốt, thái tử Lý Phật Mã đem quân đánh Chiêm Thành ở phía nam.", "Cuộc hành quân này cho thấy nhà Lý đã đủ vững để lo cả biên cương.", "Các sử gia xưa vừa khen vừa chê.", "Họ khen việc dời đô và lòng nhân hậu của ông.", "Nhưng họ cũng chê ông sùng Phật quá mức, chưa chăm lo việc khoa cử.", "Năm một nghìn không trăm hai mươi tám, vào tháng ba âm lịch, Lý Công Uẩn qua đời.", "Theo sử cũ, ông thọ năm mươi lăm tuổi, ở ngôi gần hai mươi năm.", "Ông được dâng miếu hiệu là Thái Tổ.", "Ngay sau đó, ba vương là Vũ Đức vương, Dực Thánh vương và Đông Chinh vương đem quân vây Cấm Thành.", "Họ muốn tranh ngôi với thái tử Phật Mã.", "Sử gọi đó là loạn ba vương.", "Tướng Lê Phụng Hiểu cùng thái tử dẹp được cuộc loạn.", "Thái tử lên ngôi, tức Lý Thái Tông.", "Nhà Lý nhờ thế đứng vững, và tồn tại hơn hai trăm năm.", "Thăng Long trở thành kinh đô của nhiều triều đại, suốt nhiều thế kỷ.", "Cái tên ấy còn sống mãi trong tên gọi của thủ đô.", "Năm hai nghìn không trăm mười, Việt Nam kỷ niệm một nghìn năm Thăng Long, Hà Nội.", "Cũng năm đó, khu trung tâm Hoàng thành Thăng Long được UNESCO ghi vào danh sách Di sản thế giới.", "Một quyết định trong tờ chiếu gần hai trăm chữ vẫn còn dấu vết đến hôm nay.", "Cậu bé chùa Cổ Pháp đã dời đô, và đặt nền cho một kinh thành nghìn năm."]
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
