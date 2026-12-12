import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ngày bảy tháng mười năm một nghìn chín trăm bốn mươi bảy.", "Trên bầu trời thị xã Bắc Kạn, những chiếc dù của quân Pháp bung ra.", "Họ nhắm vào đầu não kháng chiến của Việt Nam.", "Chiến dịch ấy mang tên Lê-a, và thất bại ngay trong mục tiêu chính.", "Đây là chiến dịch Việt Bắc thu đông năm một nghìn chín trăm bốn mươi bảy.", "Từ cuối năm một nghìn chín trăm bốn mươi sáu, cuộc kháng chiến toàn quốc chống thực dân Pháp bùng nổ.", "Cơ quan lãnh đạo của Việt Nam đặt ở căn cứ Việt Bắc, giữa núi rừng phía bắc.", "Tướng Pháp Va-luy lên kế hoạch tiến công vào chính nơi này.", "Kế hoạch của Pháp là một gọng kìm ba mũi.", "Một mũi nhảy dù xuống Bắc Kạn.", "Một mũi bộ binh đi theo Đường số bốn lên Cao Bằng, rồi xuống Đường số ba.", "Một mũi đi theo đường sông, ngược dòng lên vùng thượng du.", "Phía ta, Võ Nguyên Giáp chỉ huy chiến dịch.", "Ngày bảy tháng mười, lính dù Pháp đổ xuống Bắc Kạn.", "Họ không bắt được cơ quan đầu não của ta.", "Các mũi tiến công của Pháp bị đánh trả ở nhiều nơi.", "Pháp chiếm được một số vùng, nhưng không tiêu diệt được cơ quan lãnh đạo và chủ lực của ta.", "Chiến dịch Lê-a thất bại về mặt chiến lược.", "Cuộc kháng chiến của Việt Nam tiếp tục.", "Việt Bắc một nghìn chín trăm bốn mươi bảy, một mũi nhảy dù không bắt được người cần bắt."]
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
