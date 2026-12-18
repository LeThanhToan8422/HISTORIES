import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Lý Thường Kiệt quyết định ra tay trước, chia quân làm hai đạo, một đạo bộ binh biên giới và một đạo đi biển.", "Cuối năm một nghìn không trăm bảy mươi lăm, kế hoạch ấy bắt đầu chạy.", "Điều gì xảy ra khi quân Đại Việt vượt qua biên giới?", "Quân Đại Việt hạ trại Cổ Vạn, một đồn biên giới của nhà Tống, ngay cửa ngõ Ung Châu.", "Sau đó là hàng loạt trại khác: Vĩnh Bình, Thái Bình, Hoành Sơn.", "Mỗi trại bị đánh là một tiếng chuông báo động ở Ung Châu.", "Quân Tống phải điều binh từ trong thành xuống các trại, lực lượng bị kéo về phía tây.", "Đó chính là điều Lý Thường Kiệt mong muốn.", "Tông Đản và các thủ lĩnh biên giới cứ thế gây sức ép, giữ chân đối phương ở nơi xa biển.", "Trong khi đó, đạo chính xuất phát từ Vĩnh An bằng đường biển.", "Theo sử sách, đoàn quân có kèm theo voi chiến.", "Mục tiêu đầu tiên là châu Khâm, một châu ven biển của nhà Tống.", "Đây là hướng mà nhà Tống bỏ ngỏ, vì lực lượng của họ đã bị kéo về phía tây.", "Cuối tháng mười hai năm một nghìn không trăm bảy mươi lăm, quân Đại Việt chiếm thành Khâm Châu và bắt tướng giữ thành là Trần Vĩnh Thái.", "Ngày hai tháng một năm một nghìn không trăm bảy mươi sáu, Liêm Châu cũng thất thủ.", "Hai châu ven biển ấy nằm trên con đường biển nối với Đại Việt.", "Mất cả hai, nhà Tống mất luôn bàn đạp để đưa quân xuống phía Nam bằng đường biển.", "Số người chết và số tù binh trong hai trận này, các nguồn ghi lệch nhau, nên chưa thể nói chắc.", "Theo một số sử liệu, dân Tống ở nhiều nơi đã đón quân Đại Việt,", "vì lời tuyên cáo kể rõ cuộc đánh này nhắm vào triều đình nhà Tống, không nhắm vào dân.", "Chi tiết ấy chủ yếu đến từ văn bia, nên cần đọc thận trọng.", "Giữa tháng một năm một nghìn không trăm bảy mươi sáu, đạo bộ binh của Tông Đản và đạo chính của Lý Thường Kiệt gặp nhau trước Ung Châu.", "Hai cánh quân khép lại, vây thành nhiều vòng.", "Mục tiêu cuối cùng của cả chiến dịch đã hiện ra: Ung Châu, kho lương và binh khí của nhà Tống ở Quảng Tây.", "Trong thành, tri châu Tô Giám có khoảng hai.tám trăm quân.", "Ông phát lương thưởng cho binh lính và quyết giữ thành.", "Trong lúc thành bị vây, nhà Tống cử Trương Thủ Tiết đem viện binh tới cứu.", "Lý Thường Kiệt theo nguyên tắc: vây thành thì phải diệt viện binh.", "Quân Đại Việt đón đánh ở ải Côn Lôn.", "Viện binh tan vỡ, Trương Thủ Tiết bị chém tại trận.", "Ung Châu bị cô lập.", "Còn Tô Giám thì sao?", "Ở phần sau, cuộc vây hãm hơn bốn mươi ngày, kế đắp đất bằng bao, ngày thành vỡ và cuộc rút quân."]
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
