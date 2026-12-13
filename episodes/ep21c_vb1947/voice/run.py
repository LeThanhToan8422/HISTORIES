import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, đoàn tàu Pháp bị chặn ở sông Lô, và các mũi quân không gặp nhau đúng kế hoạch.", "Nhưng chiến dịch chưa kết thúc.", "Phần này kể từ đèo Bông Lau trên Đường số bốn đến ngày Pháp rút khỏi Việt Bắc.", "Đèo Bông Lau thuộc tỉnh Lạng Sơn, trên Đường số bốn.", "Cuối tháng mười, ngay sau trận Sông Lô, Trung đoàn mười một bố trí phục kích ở đoạn Bản Sao và đèo Bông Lau.", "Một đoàn xe Pháp tiến vào, có xe bọc thép đi hộ tống.", "Hàng chục xe bị phá hủy.", "Hàng trăm lính Pháp bị diệt hoặc bị bắt.", "Các nguồn ghi ngày là hai mươi chín hoặc ba mươi tháng mười.", "Khi đường tiếp tế bị cắt, các vị trí phía trước càng khó trụ lại.", "Ngày mười ba tháng mười một, quân Pháp rút khỏi Chợ Đồn, nơi lính dù đổ xuống từ đầu chiến dịch.", "Kế hoạch Lê-a, bước đầu của cuộc tiến công, thất bại sau hơn một tháng.", "Từ khoảng hai mươi tháng mười một, Pháp chuyển sang bước hai, mang tên Xanh-tuya.", "Lần này họ càn quét khu vực giữa Tuyên Quang, Thái Nguyên, Phủ Lạng Thương và Việt Trì.", "Pháp phá được một số cơ sở của ta, trong đó có đài phát thanh.", "Nhưng họ vẫn không bắt được cơ quan đầu não.", "Trong tháng mười một, Pháp bí mật rút khỏi thị xã Tuyên Quang.", "Càng ở sâu trong vùng núi, họ càng bị bộ đội và du kích đánh vào đường tiếp tế.", "Ngày mười lăm tháng mười hai, bộ đội ta phục kích trên đèo Giàng, trên Đường số ba.", "Mười bảy xe Pháp bị phá hủy.", "Khoảng sáu mươi lính Pháp bị diệt.", "Bốn ngày sau, ngày mười chín tháng mười hai năm một nghìn chín trăm bốn mươi bảy, phần lớn quân Pháp rút khỏi Việt Bắc.", "Cuộc tiến công mùa đông của Pháp kết thúc.", "Theo thống kê của ta, từ sáu nghìn đến hơn bảy nghìn quân địch bị loại khỏi vòng chiến đấu.", "Ta cũng bắn rơi mười tám máy bay và phá hủy hai trăm năm mươi lăm xe quân sự.", "Phía ta có hai trăm sáu mươi người hy sinh và một trăm sáu mươi tám người bị thương.", "Các con số của phía Pháp thấp hơn nhiều, nên người đọc cần thận trọng khi so sánh.", "Điều không tranh cãi là Pháp không tiêu diệt được cơ quan lãnh đạo và bộ đội chủ lực.", "Chiến lược đánh nhanh thắng nhanh bị phá sản.", "Tạp chí Quốc phòng toàn dân gọi đây là chiến thắng có ý nghĩa chiến lược đầu tiên của quân đội ta.", "Một bài nghiên cứu trên Tạp chí Quốc phòng toàn dân nêu ba bài học.", "Thứ nhất, nắm chắc tình hình và chỉ đạo sát sao công tác chuẩn bị trước các cuộc tiến công lớn của địch.", "Thứ hai, kịp thời chuyển hóa thế trận, linh hoạt và sáng tạo để bẻ gãy từng gọng kìm của địch.", "Thứ ba, vận dụng cách đánh linh hoạt, sáng tạo để đánh bại cuộc hành binh quy mô lớn của địch.", "Việt Bắc một nghìn chín trăm bốn mươi bảy, nơi cuộc kháng chiến bước sang giai đoạn mới."]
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
