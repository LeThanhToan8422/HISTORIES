import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Liễu Thăng, Lương Minh và Lý Khánh lần lượt chết, và tàn quân Minh chạy về phía thành Xương Giang.", "Họ đến nơi mà họ tin là chỗ dựa cuối cùng.", "Nhưng thành ấy đã không còn thuộc về họ.", "Thôi Tụ và Hoàng Phúc đến Xương Giang, và thấy thành đã nằm trong tay nghĩa quân.", "Họ đóng quân trên khoảng đất trống ở phía bắc thành, đắp lũy, bắn pháo hiệu để gọi quân Đông Quan ra cứu.", "Nhưng quân Đông Quan đã bị vây chặt, không thể ra cứu.", "Lê Lợi cho chặn các ải phía sau, cắt đường lương và đường rút của họ.", "Nghĩa quân vây bốn mặt, siết dần vòng vây.", "Theo sử cũ, Thôi Tụ và Hoàng Phúc còn giả vờ xin hòa, mong chạy thoát.", "Lê Lợi không chấp nhận.", "Ngày mười lăm tháng mười âm lịch năm một nghìn bốn trăm hai mươi bảy, tức ngày ba tháng mười một dương lịch, nghĩa quân tổng tiến công.", "Quân Minh tan vỡ.", "Theo sử cũ, hơn năm vạn quân bị giết, và hàng vạn người bị bắt, trong đó có Thôi Tụ và Hoàng Phúc.", "Bình Ngô đại cáo viết: Đô đốc Thôi Tụ lê gối dâng tờ tạ tội, Thượng thư Hoàng Phúc trói tay để tự xin hàng.", "Trong lúc ấy, Mộc Thạnh vẫn đóng quân ở phía Lê Hoa, chờ xem Liễu Thăng thắng hay thua.", "Lê Lợi đoán trước điều đó, nên dặn các tướng cứ mai phục chứ chưa giao chiến.", "Sau khi Liễu Thăng bại trận, Lê Lợi cho gửi sang trại Mộc Thạnh những tù binh cùng ấn tín và sắc thư của Liễu Thăng.", "Mộc Thạnh kinh hoàng, và ra lệnh rút quân.", "Phạm Văn Xảo và Trịnh Khả truy kích, đánh tan quân của hắn ở Lãnh Câu và Đan Xá.", "Theo sử cũ, Mộc Thạnh chỉ còn một mình một ngựa chạy thoát về Vân Nam.", "Trong thành Đông Quan, Vương Thông không còn hy vọng nào.", "Ông không thể thắng, và cũng không thể giữ thành.", "Ông cho người mang thư xin cầu hòa, xin được mở đường rút về nước.", "Theo sử cũ, Lê Lợi đồng ý, để tránh đổ thêm máu.", "Hoàng Phúc, người vừa bị bắt, được Lê Lợi đưa đến Đông Quan.", "Ngày mười tháng mười hai năm một nghìn bốn trăm hai mươi bảy, tức hai mươi hai tháng mười một âm lịch, hội thề Đông Quan được tổ chức ở phía nam thành.", "Quân Minh rút khỏi các thành trì, trở về phương Bắc.", "Theo sử cũ, Vương Thông rút quân khi chưa được triều Minh cho phép.", "Bình Ngô đại cáo tổng kết chiến thắng:", "Đánh một trận, sạch không kình ngạc;", "Đánh hai trận, tan tác chim muông.", "Chỉ trong chưa đầy một tháng, đạo viện binh của Liễu Thăng gần như bị diệt hoàn toàn.", "Cuộc chiến mười năm, bắt đầu từ Lam Sơn năm một nghìn bốn trăm mười tám, chấm dứt bằng một chiến dịch được chuẩn bị bằng trí tuệ nhiều hơn bằng sức mạnh.", "Năm một nghìn bốn trăm hai mươi tám, Lê Lợi lên ngôi hoàng đế, lập nên nhà Hậu Lê.", "Chi Lăng, Xương Giang năm một nghìn bốn trăm hai mươi bảy là chiến thắng quyết định, mở ra một thời kỳ độc lập mới của Đại Việt."]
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
