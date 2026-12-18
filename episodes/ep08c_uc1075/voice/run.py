import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, viện binh nhà Tống bị đánh tan ở ải Côn Lôn, và Ung Châu bị cô lập sau những vòng vây.", "Giờ chỉ còn lại tòa thành ấy, và người giữ nó.", "Thành Ung Châu sẽ cầm cự được bao lâu?", "Trong thành, tri châu Tô Giám đã hết đường chờ cứu.", "Không còn viện binh, ông vẫn quyết giữ thành.", "Quân Đại Việt công thành, còn quân Tống dùng lửa để chặn những người leo lên tường.", "Ngày qua ngày, thành vẫn đứng vững.", "Theo Khâm định Việt sử thông giám cương mục, Tông Đản vây Ung Châu hơn bốn mươi ngày đêm.", "Các nguồn khác tính cụ thể là bốn mươi hai ngày.", "Với một đạo quân xa nhà, thời gian càng dài thì càng bất lợi.", "Cần một cách khác để lên được mặt thành.", "Quân Đại Việt dùng kế thổ công.", "Họ xúc đất đổ vào hàng loạt bao, rồi xếp sát chân tường.", "Từng bao đất chồng lên nhau, thành một con dốc đất, cao dần đến mặt thành.", "Các tài liệu ghi khác nhau: có nơi nói một tù binh Tống hiến kế, có nơi ghi là kế của Lý Thường Kiệt và Tông Đản.", "Khi dốc đất chạm tới đầu tường, quân Đại Việt tràn lên.", "Ngày một tháng ba năm một nghìn không trăm bảy mươi sáu, sau bốn mươi hai ngày, thành Ung Châu thất thủ.", "Theo Cương mục, Tô Giám giết ba mươi sáu người nhà rồi tự thiêu.", "Ông không chịu hàng.", "Số người chết ở Ung Châu được các nguồn ghi rất khác nhau.", "Có nguồn nói hơn năm mươi.không không không người chết ở Ung Châu, có nguồn nói hơn một trăm.không không không nếu tính cả Khâm và Liêm.", "Vì con số lệch nhau xa, ta chỉ nên nói chung là mất mát rất nặng.", "Sau khi hạ Ung Châu, Lý Thường Kiệt cho phá thành lũy, kho tàng ở vùng đó.", "Ông cho lấp sông bằng đá để chặn đường tiến của viện binh.", "Rồi ông quyết định rút về nước.", "Quân đã mệt sau hơn một tháng đánh thành, và có tin quân Tống từ phương Bắc đang kéo xuống.", "Mục tiêu của Đại Việt là phá căn cứ, không phải chiếm đất.", "Chiến dịch đã đánh sập các căn cứ Khâm, Liêm, Ung, nơi nhà Tống đang chuẩn bị xâm lược.", "Theo một nghiên cứu quân sự, thành công của nó đến từ ba điều: đánh đúng lúc Tống chưa chuẩn bị xong,", "giữ được lòng người nhờ lời tuyên cáo, và cách đánh linh hoạt, nhử địch ở biên giới rồi đánh vào bờ biển.", "Sử gia Hoàng Xuân Hãn cho rằng nhờ chủ động, Đại Việt đã tránh được một thất bại lớn hơn.", "Giới nghiên cứu hiện đại vẫn tranh luận về tính chất của nó, một đòn phòng thủ chủ động hay một cuộc tiến công.", "Nhà Tống chưa bỏ ý định báo thù.", "Cuối năm một nghìn không trăm bảy mươi sáu, đại quân của Quách Quỳ tiến vào Đại Việt, và bị chặn lại ở sông Như Nguyệt năm một nghìn không trăm bảy mươi bảy.", "Về sau, cuộc đàm phán do Lê Văn Thịnh dẫn đầu năm một nghìn không trăm tám mươi bốn đã giúp phân định lại biên giới.", "Ung Châu một nghìn không trăm bảy mươi lăm, đánh trước để chặn giặc."]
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
