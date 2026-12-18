import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Đại tướng Võ Nguyên Giáp đã hoãn cuộc tiến công, và chuyển sang đánh chắc, tiến chắc.", "Chiều ngày hai mươi sáu tháng một năm một nghìn chín trăm năm mươi bốn, lệnh được truyền xuống các trận địa.", "Theo hồi ký, lệnh yêu cầu kéo pháo ra khu tập kết cũ từ mười bảy giờ, rồi chờ lệnh mới.", "Đây là Điện Biên Phủ, phần thứ hai.", "Từ năm giờ chiều hôm ấy, hàng chục khẩu pháo bắt đầu rút khỏi trận địa.", "Trận địa cũ nằm trên địa hình trống trải, bị các cao điểm của Pháp nhìn xuống.", "Nay, pháo phải được đặt lại trên các sườn núi.", "Công binh và pháo binh làm công sự trong lòng núi, để chịu được đạn pháo một trăm linh năm ly và một trăm năm mươi lăm ly của Pháp.", "Mỗi khẩu pháo lại phải kéo vào bằng sức người, qua dốc cao và suối sâu.", "Theo hồi ký của Đại tướng, có đoạn đường mà bộ đội phải kéo pháo nhiều ngày đêm liền.", "Ngày bảy tháng hai, hội nghị cán bộ được triệu tập để phổ biến phương châm mới.", "Từ ngày hai mươi đến ngày hai mươi hai tháng hai, một cuộc họp ba ngày giải tỏa những băn khoăn của cán bộ.", "Theo hồi ký, ta có thêm gần năm mươi ngày để chuẩn bị.", "Giữa tháng ba, mọi công tác chuẩn bị hoàn tất và được kiểm tra kỹ.", "Chiều ngày mười ba tháng ba năm một nghìn chín trăm năm mươi bốn, chiến dịch bắt đầu.", "Lúc mười bảy giờ năm phút, pháo binh ta nổ súng vào cứ điểm Him Lam.", "Sau loạt pháo, bộ binh xung phong.", "Rạng sáng hôm sau, Him Lam bị chiếm.", "Pháo của ta cũng bắn vào sân bay Mường Thanh.", "Từ những ngày ấy, máy bay Pháp ngày càng khó hạ cánh, và việc tiếp tế phải dựa nhiều vào dù.", "Đêm mười bốn tháng ba, ta tiến công cụm cứ điểm Độc Lập.", "Sáng hôm sau, quân Pháp không giữ được Độc Lập.", "Trong những ngày ấy, Charles Piroth, người chỉ huy pháo binh Pháp ở Điện Biên Phủ, đã tự sát.", "Ngày mười bảy tháng ba, cụm cứ điểm Bản Kéo ở phía bắc cũng bị bức hàng.", "Sau bốn ngày, cửa ngõ phía bắc của tập đoàn cứ điểm đã bị phá vỡ.", "Đợt tiến công thứ nhất kết thúc.", "Ngày mười tám tháng ba, ta bắt đầu xây dựng trận địa tiến công, và đào chiến hào cho đợt hai.", "Vòng vây siết dần quanh khu trung tâm, còn cứ điểm Hồng Cúm ở phía nam bị cô lập.", "Ngày ba mươi tháng ba, đợt tiến công thứ hai bắt đầu.", "Đêm ấy, ta đồng loạt tiến công các cứ điểm phía đông khu trung tâm, trong đó có hai đồi Cmột và Amột.", "Sáng sớm ngày một tháng bốn, quân Pháp phản kích đồi Amột bằng xe tăng.", "Trong ngày, họ mở ba đợt xung phong, nhưng Trung đoàn một trăm linh hai đều đẩy lùi được.", "Đêm ấy, bộ đội đánh lần nữa vào hầm ngầm trên đồi, nhưng không tìm thấy cửa hầm, nên phải rút ra.", "Ở phần sau, hai bên giằng co từng mét chiến hào trên đồi Amột, và một khối thuốc nổ gần một tấn được đặt dưới đồi Amột."]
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
