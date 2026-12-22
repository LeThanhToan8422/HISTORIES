import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, đợt tiến công thứ hai vào Điện Biên Phủ đã bắt đầu từ ngày ba mươi tháng ba.", "Trên đồi Amột, hai bên chia nhau mỗi bên một nửa ngọn đồi.", "Phía đông thuộc về ta, phía tây thuộc về quân Pháp.", "Làm sao phá được thế giằng co ấy?", "Đây là Điện Biên Phủ, phần cuối cùng.", "Ở đồi Cmột, quân Pháp phản kích suốt ba ngày liền.", "Đến ngày mười một tháng bốn, trên đỉnh đồi không còn chiến hào hay hầm trú ẩn nào nguyên vẹn.", "Trung đoàn chín mươi tám giữ đồi, Đại đội tám trăm mười một được tăng cường, vào thay vị trí chiều hôm ấy.", "Đồi Cmột cũng bị chia đôi, mỗi bên giữ một nửa.", "Hai bên vẫn ném lựu đạn, bắn súng máy, dùng súng phun lửa và đánh những trận chớp nhoáng.", "Đại đội tám trăm mười một giữ Cmột suốt hai mươi ngày đêm.", "Còn trên đồi Amột, hai bên giằng co nhiều tuần liền.", "Từ đầu tháng bốn, ta chuyển sang đào hào, tiến sát từng bước.", "Cách đánh ấy được gọi là vây lấn, và về sau được phổ biến trên toàn mặt trận.", "Chiến hào nối các đồi với nhau, rồi vươn tới sát hàng rào của quân Pháp.", "Đến cuối tháng bốn, sân bay Mường Thanh gần như nằm trong tầm kiểm soát của ta.", "Máy bay Pháp thả dù tiếp tế rất khó rơi đúng chỗ.", "Quân Pháp bị thu hẹp dần trong một vùng ngày một nhỏ.", "Đêm hai mươi tháng bốn, bộ đội công binh bắt đầu đào đường hầm dưới đồi Amột.", "Đường hầm hẹp đến mức mỗi lần chỉ một người bò qua được.", "Sau mười lăm ngày đêm, đường hầm hoàn thành vào ngày năm tháng năm.", "Dưới các lô cốt của quân Pháp, ta đặt gần một tấn thuốc nổ.", "Từ ngày một tháng năm, đợt tiến công thứ ba bắt đầu.", "Đêm một rạng ngày hai tháng năm, ta chiếm đồi Cmột và các cứ điểm xung quanh.", "Ngày sáu tháng năm, từ tám giờ tối, pháo binh bắn dồn dập vào các đồi phía đông.", "Lần đầu tiên, dàn hỏa tiễn nhiều nòng cũng nổ súng.", "Hai mươi giờ ba mươi phút, khối thuốc nổ dưới đồi Amột nổ tung.", "Tiếng nổ ấy là tín hiệu tổng công kích.", "Rạng sáng ngày bảy tháng năm, đồi Amột hoàn toàn thuộc về ta.", "Sáng ngày bảy tháng năm, các đồi phía đông lần lượt thất thủ.", "Chiều hôm ấy, quân ta tiến vào khu trung tâm từ ba hướng, rồi vào hầm chỉ huy của Pháp ở Mường Thanh.", "Tướng de Cát-xtơ-ri cùng bộ tham mưu ra hàng.", "Đêm đó, lực lượng còn lại ở Hồng Cúm cũng đầu hàng.", "Sau năm mươi sáu ngày đêm, chiến dịch Điện Biên Phủ toàn thắng.", "Hôm sau, ngày tám tháng năm, Hội nghị Giơ-ne-vơ bắt đầu bàn về Đông Dương.", "Tháng bảy năm một nghìn chín trăm năm mươi bốn, hiệp định được ký, và Việt Nam tạm chia ở vĩ tuyến mười bảy.", "Điện Biên Phủ trở thành trận đánh quyết định của cuộc kháng chiến chống thực dân Pháp.", "Thắng lợi ấy đến từ một quyết định khó: biết dừng lại, để đánh chắc, tiến chắc.", "Điện Biên Phủ năm một nghìn chín trăm năm mươi bốn, chắc thắng mới đánh."]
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
