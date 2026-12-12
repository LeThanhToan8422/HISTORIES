import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ngày mười sáu tháng chín năm một nghìn chín trăm năm mươi.", "Ở vùng núi biên giới phía Bắc, tiếng súng nổ quanh cứ điểm Đông Khê.", "Quân Pháp tin rằng dãy đồn dọc Đường số bốn sẽ giữ chặt cửa ngõ biên giới.", "Họ không ngờ chỉ vài tuần sau, cả tuyến đường ấy sẽ sụp đổ.", "Đây là chiến dịch Biên giới thu đông năm một nghìn chín trăm năm mươi.", "Từ Cao Bằng, qua Thất Khê, Đông Khê, đến Lạng Sơn, quân Pháp dựng một chuỗi cứ điểm dọc Đường số bốn.", "Chuỗi đồn ấy chặn con đường nối căn cứ địa Việt Bắc với biên giới Việt Trung.", "Căn cứ địa Việt Bắc bị cô lập.", "Quân đội nhân dân Việt Nam muốn phá thế bao vây này.", "Đại tướng Võ Nguyên Giáp chỉ huy chiến dịch, Hoàng Văn Thái làm tham mưu trưởng.", "Mục tiêu đầu tiên là cứ điểm Đông Khê, nằm giữa tuyến đường.", "Sau đó, quân ta sẽ tiến lên Thất Khê, rồi Cao Bằng, và quấy rối đoạn đường từ Thất Khê đến Lạng Sơn.", "Theo tính toán của bộ chỉ huy, trận Đông Khê cần giải quyết thật nhanh.", "Ngày mười sáu tháng chín, quân ta nổ súng tiến công Đông Khê.", "Sau năm mươi bốn giờ chiến đấu, đến ngày mười tám tháng chín, cứ điểm này thất thủ.", "Pháp quyết định rút khỏi Cao Bằng, và đưa hai đạo quân ra ứng cứu.", "Một đạo từ Cao Bằng đi xuống, một đạo từ Thất Khê tiến lên, hẹn gặp nhau ở Đông Khê.", "Đầu tháng mười, hai đạo quân ấy bị chặn đánh giữa núi rừng, và tan rã.", "Giữa tháng mười, Pháp bỏ Lạng Sơn, rút khỏi Đường số bốn.", "Chiến dịch phá vỡ thế bao vây Việt Bắc, khai thông biên giới Việt Trung.", "Đây là thắng lợi chiến lược của quân đội nhân dân Việt Nam.", "Quân Pháp mất cả tuyến Đường số bốn chỉ trong vài tuần.", "Biên giới một nghìn chín trăm năm mươi, một tuyến đường bị cắt, thế trận đảo chiều."]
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
