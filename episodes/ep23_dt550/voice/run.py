import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Giữa thế kỷ sáu, trong đầm Dạ Trạch, một đạo quân biến mất.", "Ban ngày, không một làn khói.", "Ban đêm, thuyền độc mộc lao ra đánh úp.", "Đó là cuộc chiến của Triệu Quang Phục chống quân Lương.", "Nhưng để hiểu vì sao họ phải trốn vào đầm, phải bắt đầu từ một vị vua vừa dựng nước.", "Những năm năm trăm bốn mươi, Lý Bí nổi dậy chống chính quyền nhà Lương, đuổi thứ sử Tiêu Tư.", "Trước đó, ông từng làm quan cho nhà Lương rồi trở về quê.", "Triệu Túc, một tướng người Chu Diên, cùng con là Triệu Quang Phục theo ông.", "Năm năm trăm bốn mươi bốn, Lý Bí xưng đế, đặt niên hiệu Thiên Đức, lập trăm quan.", "Ông đặt tên nước là Vạn Xuân.", "Sử gọi ông là Lý Nam Đế.", "Nhà Lương không chịu bỏ qua.", "Năm năm trăm bốn mươi lăm, quân Lương kéo sang đánh, do Dương Phiêu chỉ huy.", "Trần Bá Tiên giữ chức tư mã, đi tiên phong.", "Lý Nam Đế đem ba vạn quân ra đánh ở Chu Diên, nhưng thất bại.", "Quân ông lại thua ở cửa sông Tô Lịch.", "Ông lui về giữ thành Gia Ninh.", "Tháng giêng năm năm trăm bốn mươi sáu, Trần Bá Tiên hạ được thành Gia Ninh.", "Lý Nam Đế phải chạy vào vùng người Lạo ở Tân Xương.", "Tháng tám năm ấy, ông lại đem hai vạn quân ra đóng ở hồ Điển Triệt.", "Thuyền đậu nhiều trên mặt hồ, quân Lương không dám vào.", "Nhưng đêm đó, nước sông dâng cao bảy thước, đổ vào hồ.", "Trần Bá Tiên thừa thế tiến quân theo dòng nước.", "Quân Vạn Xuân không kịp phòng bị, tan vỡ.", "Lý Nam Đế lui vào động Khuất Lão.", "Ông giao việc giữ nước cho đại tướng Triệu Quang Phục, và sai điều quân đánh Trần Bá Tiên.", "Triệu Quang Phục thuộc đường đi lối lại ở quê mình.", "Ông đem hơn hai vạn người lui vào đầm Dạ Trạch, ở vùng Chu Diên.", "Theo Toàn thư, đầm rộng mênh mông, không ai biết chu vi.", "Giữa đầm có nền đất cao, đủ chỗ đóng quân.", "Quanh đó toàn bùn lầy và lau sậy, chỉ đi được bằng thuyền độc mộc.", "Quân Lương muốn vào đầm đánh, nhưng không có đường đi.", "Ban ngày, quân của ông tuyệt không để khói lửa, không để dấu người.", "Ban đêm, họ chèo thuyền độc mộc ra đánh doanh trại Trần Bá Tiên.", "Quân Lương bị đánh liên tục mà không biết quân địch ở đâu.", "Triệu Quang Phục đã chuẩn bị lương thực để cầm cự lâu dài.", "Trần Bá Tiên đánh nhiều lần nhưng không chiếm được đầm.", "Trần Bá Tiên bèn tính vây lâu ngày, để quân trong đầm hết lương rồi mới phá.", "Người dân gọi Triệu Quang Phục là Dạ Trạch Vương.", "Năm năm trăm bốn mươi tám, Lý Nam Đế qua đời trong động Khuất Lão, vì bệnh.", "Theo Đại Việt sử ký toàn thư, Triệu Quang Phục xưng vương, sử gọi ông là Triệu Việt Vương.", "Ông chỉ có đầm lầy, thuyền độc mộc và bóng đêm.", "Ở phần sau, một biến loạn bên nước Lương sẽ phá vỡ thế giằng co ấy, và họ Lý trở lại trên đất Vạn Xuân."]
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
