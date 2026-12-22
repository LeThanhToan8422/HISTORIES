import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ấp Bắc không phải một trận đánh bỗng dưng xảy ra.", "Phía sau nó là cả một chiến lược của Mỹ ở miền Nam.", "Phần này kể những năm tháng chuẩn bị trước ngày hai tháng một năm một nghìn chín trăm sáu mươi ba, từ cả hai phía.", "Ngày mười lăm tháng hai năm một nghìn chín trăm sáu mươi mốt, các lực lượng vũ trang ở miền Nam thống nhất thành Quân Giải phóng.", "Cũng năm đó, Mỹ chuyển sang chiến lược mà sử sách Việt Nam gọi là Chiến tranh đặc biệt.", "Kế hoạch Xtây-li,Tây-lơ đặt mục tiêu bình định miền Nam trong mười tám tháng.", "Cuối năm một nghìn chín trăm sáu mươi mốt, tướng Mác-xoen Tây-lơ sang khảo sát và đề nghị thêm máy bay lên thẳng.", "Tháng mười hai năm một nghìn chín trăm sáu mươi mốt, những đơn vị trực thăng đầu tiên của Mỹ đến Việt Nam.", "Tháng hai năm một nghìn chín trăm sáu mươi hai, Mỹ lập Bộ chỉ huy em ây xi vê, do tướng Pôn Hác-kin đứng đầu.", "Cách đánh mới được gọi là trực thăng vận và thiết xa vận.", "Đi kèm là chương trình ấp chiến lược, nhằm tách dân khỏi Quân Giải phóng.", "Một ghi nhớ của Bộ Ngoại giao Mỹ, đề ngày hai tháng một năm một nghìn chín trăm sáu mươi ba, ghi lại nhận xét của một thiếu tướng Mỹ về các cuộc càn.", "Một cuộc càn điển hình dựa vào không kích và trực thăng, tiến chậm, làng thường đã vắng.", "Tài liệu nói Tổng thống Ngô Đình Diệm chỉ chấp nhận thắng lợi, và coi mất một sĩ quan là một thất bại.", "Trung tá John Pôn Van là cố vấn Mỹ bên cạnh Sư đoàn bảy.", "Ông là cựu binh Triều Tiên, đến Việt Nam từ tháng ba năm một nghìn chín trăm sáu mươi hai.", "Ông chỉ là cố vấn, không có quyền ra lệnh.", "Theo nhiều nghiên cứu, Van nghi ngờ ông Huỳnh Văn Cao, tư lệnh Quân đoàn bốn, vì ông này ngại chịu tổn thất nặng.", "Ở Khu tám, Quân Giải phóng đã tính đến chiến thuật mới của đối phương.", "Theo sử liệu Việt Nam, họ chủ trương đứng lại đánh càn ở nơi đã chuẩn bị trước.", "Họ phối hợp ba thứ quân: chủ lực, địa phương và dân quân du kích.", "Lực lượng ở Ấp Bắc gồm đại đội một của tiểu đoàn hai trăm sáu mươi mốt và đại đội một của tiểu đoàn năm trăm mười bốn.", "Cùng với họ là một khẩu đội cối sáu mươi ly và một trung đội địa phương.", "Họ củng cố công sự dọc hàng cây và bờ kênh.", "Họ chuẩn bị sẵn phương án bắn máy bay và đánh xe bọc thép.", "Trước trận, tin tình báo báo có một đơn vị Quân Giải phóng ở khu vực Tân Thới, thuộc Ấp Bắc.", "Họ ước tính chỉ khoảng một đại đội, nhưng thực tế đông hơn nhiều.", "Phía cố vấn Mỹ soạn một kế hoạch tiến công nhiều mũi.", "Nó gồm bảo an từ phía nam, bộ binh đổ bằng trực thăng ở phía bắc, xe M một trăm mười ba từ phía tây và một tiểu đoàn dù dự bị.", "Đại tá Bùi Đình Đạm, tư lệnh Sư đoàn bảy, chấp thuận kế hoạch.", "Van xin ba mươi trực thăng H hai mươi mốt.", "Sư đoàn chỉ có mười chiếc.", "Một kế hoạch chặt chẽ trên giấy.", "Một chiến trường chưa ai hiểu hết.", "Ở phần sau, ta theo từng giờ của ngày hai tháng một năm một nghìn chín trăm sáu mươi ba."]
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
