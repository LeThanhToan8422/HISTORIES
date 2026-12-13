import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Mùa thu năm một nghìn chín trăm năm mươi, trên vùng biên giới phía bắc, một con đường đang bóp nghẹt cả một căn cứ kháng chiến.", "Đó là Đường số bốn, nơi quân Pháp dựng chuỗi đồn bốt để chặn các lối ra biên giới.", "Muốn phá thế bị vây, quân ta phải đánh vỡ chính con đường ấy.", "Nhưng quyết định đó không đến trong một ngày.", "Nó bắt đầu từ những biến động ở rất xa Việt Nam.", "Đường số bốn chạy từ Lạng Sơn lên Cao Bằng, dọc theo biên giới với Trung Quốc.", "Con đường hẹp, một bên là rừng rậm, một bên là những dãy núi đá vôi.", "Dọc đường, quân Pháp dựng nhiều đồn bốt để giữ các điểm xung yếu.", "Họ giữ con đường này để cô lập căn cứ Việt Bắc.", "Giữa năm một nghìn chín trăm bốn mươi chín, tướng Gioóc Rơ-vẹc, tham mưu trưởng lục quân Pháp, sang Đông Dương khảo sát.", "Báo cáo của ông nhận xét rằng các đồn bốt của Pháp nằm rải rác, rất dễ bị tấn công.", "Tháng tám năm một nghìn chín trăm bốn mươi chín, một phần báo cáo ấy bị đài phát thanh của phía Việt Minh đọc lên.", "Ngày một tháng mười năm một nghìn chín trăm bốn mươi chín, nước Cộng hòa Nhân dân Trung Hoa ra đời.", "Đầu năm một nghìn chín trăm năm mươi, Trung Quốc và Liên Xô công nhận nước Việt Nam Dân chủ Cộng hòa.", "Mở được đường biên giới là cơ hội để nhận viện trợ từ bên ngoài.", "Quân Pháp hiểu rất rõ điều đó, nên tìm cách khóa chặt biên giới.", "Cuối tháng năm năm một nghìn chín trăm năm mươi, quân ta đã đánh vào chính Đông Khê một lần.", "Nhưng quân Pháp nhảy dù xuống phản kích và chiếm lại cứ điểm.", "Cuộc chạm trán ấy chỉ là lời báo trước cho trận đánh lớn.", "Tháng sáu năm một nghìn chín trăm năm mươi, Thường vụ Trung ương Đảng quyết định mở một chiến dịch lớn ở biên giới.", "Mục tiêu là khai thông đường biên giới, phá thế cô lập của Việt Bắc.", "Tháng bảy, hướng Đông Bắc, vùng Cao Bằng và Lạng Sơn, được chọn.", "Chiến dịch có mật danh Lê Hồng Phong hai.", "Ngày hai mươi lăm tháng bảy, bộ chỉ huy chiến dịch được thành lập.", "Tướng Võ Nguyên Giáp là chỉ huy, kiêm chính ủy.", "Chủ tịch Hồ Chí Minh cũng ra mặt trận để chỉ đạo chiến dịch.", "Ban đầu, kế hoạch là đánh thẳng vào Cao Bằng.", "Từ đầu tháng tám, bộ chỉ huy trinh sát khu vực này.", "Theo sử liệu Việt Nam, sau khi trinh sát, tướng Giáp đề nghị đổi hướng sang Đông Khê.", "Chủ tịch Hồ Chí Minh đồng ý với đề nghị ấy.", "Đông Khê nằm giữa Cao Bằng và Thất Khê.", "Đánh được Đông Khê là chia cắt hai nơi ấy.", "Nguyên tắc của chiến dịch là đánh điểm, diệt viện.", "Nghĩa là đánh một cứ điểm trước, rồi tiêu diệt quân đến cứu.", "Sau Đông Khê mới đến Thất Khê, và cuối cùng là Cao Bằng.", "Đến giữa tháng chín, mọi việc chuẩn bị hoàn tất.", "Mọi thứ đã sẵn sàng, nhưng Đông Khê vẫn là một cứ điểm có lô cốt và lính lê dương.", "Liệu quân ta có phá được nó?", "Ở phần sau, ta sẽ đến với trận Đông Khê."]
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
