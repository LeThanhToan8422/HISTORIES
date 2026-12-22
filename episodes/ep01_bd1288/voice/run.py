import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Đầu năm một nghìn hai trăm tám mươi tám, quân Nguyên tiến vào Thăng Long.", "Họ gặp một kinh thành bỏ trống.", "Vị tướng giữ trọng trách chống giặc, Quốc công Tiết chế Trần Hưng Đạo, đang chờ họ ở một nơi khác.", "Đó là một con sông.", "Đây là trận Bạch Đằng năm một nghìn hai trăm tám mươi tám, phần đầu tiên.", "Đây là lần thứ ba nhà Nguyên đưa quân sang đánh Đại Việt.", "Họ chiếm được Thăng Long, nhưng quân đội nhà Trần vẫn còn nguyên.", "Triều đình rút lui, thực hiện kế sách vườn không nhà trống.", "Quân Nguyên đóng giữa một vùng đất thiếu người, thiếu kho lương.", "Trần Hưng Đạo từng chỉ huy quân dân nhà Trần đánh thắng cuộc xâm lược năm một nghìn hai trăm tám mươi lăm.", "Ông biết một đạo quân lớn ở xa nhà cần nhất là lương thực.", "Cắt nguồn tiếp tế, sớm muộn đạo quân ấy sẽ phải rút.", "Cùng thời gian ấy, quân Nguyên cho một đoàn thuyền chở lương đi tiếp tế cho đạo quân ở Đại Việt.", "Chỉ huy đoàn thuyền ấy là Trương Văn Hổ.", "Ở vùng biển Vân Đồn, họ bị thủy quân nhà Trần do Trần Khánh Dư chỉ huy đánh tan.", "Ở Thăng Long, quân Nguyên chờ lương mà không thấy lương đến.", "Thoát Hoan, chủ soái đạo quân, phải lui về căn cứ Vạn Kiếp, rồi tính chuyện rút về nước.", "Quân Nguyên rút theo hai đường.", "Bộ binh đi đường bộ về phía Lạng Sơn.", "Thủy quân của Ô Mã Nhi đi theo đường sông.", "Đường sông thì sao?", "Sông Bạch Đằng chảy ra biển ở vùng ngày nay thuộc Quảng Ninh và Hải Phòng.", "Từ cửa sông ấy, thuyền có thể đi ngược vào nội địa.", "Theo sử cũ, đường biển đã bị thủy quân nhà Trần phong tỏa.", "Vậy nên Ô Mã Nhi chọn đi đường sông.", "Năm chín trăm ba mươi tám, Ngô Quyền đã đánh thắng quân Nam Hán ngay trên dòng sông này.", "Ông dùng cọc gỗ cắm dưới lòng sông, chờ nước triều lên rồi rút.", "Hơn ba trăm năm sau, Trần Hưng Đạo dùng lại chính kế ấy.", "Gỗ lim được chặt ở rừng, vót nhọn đầu, rồi cắm xuống lòng sông.", "Theo một số tài liệu, đầu cọc còn được bịt sắt.", "Cọc chỉ là một nửa của cái bẫy.", "Nửa còn lại là con người.", "Theo một công trình nghiên cứu gần đây, quân nhà Trần chia làm ba cánh.", "Cánh thứ nhất, do chính Trần Hưng Đạo chỉ huy, dồn thuyền giặc vào bãi cọc khi nước rút.", "Cánh thứ hai, do Nguyễn Khoái chỉ huy, nhử địch vào bãi cọc rồi chặn đường lui ra biển.", "Cánh thứ ba gồm thuyền của hai vua, Thượng hoàng và vua Trần Nhân Tông, đánh vào phía sau đội hình địch.", "Trên bờ, bộ binh mai phục sẵn.", "Giặc mà bỏ thuyền lên bờ sẽ gặp quân phục kích.", "Tất cả đều chờ một thứ.", "Nước triều.", "Khi nước lớn, bãi cọc chìm dưới mặt sông, thuyền giặc có thể đi qua.", "Khi nước rút, cọc nhô lên, chiến thuyền lớn nặng nề sẽ mắc kẹt.", "Ở phần sau, Ô Mã Nhi dẫn đoàn thuyền vào sông Bạch Đằng, và cái bẫy khép lại."]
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
