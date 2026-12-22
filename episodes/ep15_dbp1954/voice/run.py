import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ngày hai mươi tháng mười một năm một nghìn chín trăm năm mươi ba.", "Những chiếc dù của quân Pháp bung ra trên lòng chảo Mường Thanh, vùng Tây Bắc nước ta.", "Đó là chiến dịch Ca-xtơ, mở đầu cho trận Điện Biên Phủ.", "Người chỉ huy phía Việt Nam là Đại tướng Võ Nguyên Giáp.", "Vì sao quân Pháp chọn một lòng chảo nằm sâu giữa núi rừng?", "Và vì sao Đại tướng phải đưa ra quyết định khó nhất trong đời cầm quân?", "Đây là Điện Biên Phủ, phần đầu tiên.", "Từ tháng năm năm một nghìn chín trăm năm mươi ba, tướng Ăng-ri Na-va chỉ huy quân Pháp ở Đông Dương.", "Theo các nhà nghiên cứu, ông muốn giữ Thượng Lào, và kéo chủ lực Việt Nam vào một trận đánh lớn.", "Lòng chảo Điện Biên Phủ có núi bao quanh và có sân bay, nên quân Pháp tin rằng có thể tiếp tế bằng đường không.", "Chỉ trong vài ngày, nhiều tiểu đoàn dù đã được thả xuống lòng chảo.", "Sang tháng mười hai, Pháp xây thêm các cứ điểm quanh sở chỉ huy, và lập nên một tập đoàn cứ điểm.", "Cri-xti-ăng de Cát-xtơ-ri được giao chỉ huy tập đoàn cứ điểm ấy.", "Đầu tháng mười hai năm một nghìn chín trăm năm mươi ba, Võ Nguyên Giáp quyết định biến Điện Biên Phủ thành trận đánh quyết định.", "Ngày năm tháng mười hai, bộ phận chỉ huy phía trước của chiến dịch đã có mặt ở Tuần Giáo.", "Muốn đánh tập đoàn cứ điểm ấy, trước hết phải đưa được lực lượng và pháo binh tới nơi.", "Đường từ Tuần Giáo đến Điện Biên Phủ dài gần một trăm ki-lô-mét, vốn chỉ là đường ngựa đi, bị gần một trăm con suối cắt ngang.", "Công binh mở đường cho xe cơ giới và bắc hàng chục cây cầu.", "Từ Thanh Hóa, Phú Thọ lên Tây Bắc, tuyến vận tải dài hàng trăm ki-lô-mét.", "Theo hồi ký của Đại tướng, dân công đã đóng góp hơn ba triệu ngày công.", "Họ dùng xe đạp thồ, bè mảng và ngựa thồ, mang gạo, đạn và pháo lên mặt trận.", "Ngày mười bốn tháng một năm một nghìn chín trăm năm mươi bốn, Bộ chỉ huy phổ biến kế hoạch tác chiến tại hội nghị cán bộ chiến dịch.", "Phương châm lúc ấy là đánh nhanh, giải quyết nhanh.", "Giờ nổ súng được định vào cuối tháng một.", "Quân Pháp đã củng cố tập đoàn cứ điểm vững chắc hơn nhiều.", "Pháo của ta chưa vào đủ trận địa như dự kiến, vì thời gian vận chuyển lâu hơn ba lần so với tính toán.", "Còn trận địa pháo thì trống trải, bị các cứ điểm nhìn xuống.", "Đại tướng Võ Nguyên Giáp hỏi các cán bộ có dám chắc thắng trăm phần trăm hay không.", "Nếu không, thì phải chọn một kế hoạch khác.", "Chiều ngày hai mươi sáu tháng một năm một nghìn chín trăm năm mươi bốn, ngay trước giờ nổ súng, Đại tướng quyết định hoãn cuộc tiến công.", "Đảng ủy mặt trận đồng ý với đề nghị của ông.", "Phương châm mới là đánh chắc, tiến chắc.", "Sau này, ông viết rằng đó là quyết định khó khăn nhất trong đời mình.", "Ở phần sau, pháo được kéo ra rồi kéo vào lại bằng sức người, và chiến dịch mở màn ở Him Lam."]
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
