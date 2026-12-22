import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Cuối năm chín trăm ba mươi tám, một đạo thủy quân từ Quảng Đông vượt biển, tiến về cửa sông Bạch Đằng.", "Dưới mặt nước, những cọc gỗ bịt sắt đã nằm chờ sẵn.", "Nhưng để hiểu vì sao một vị tướng dám đặt cả vận mệnh vào một dòng sông, ta phải quay về hơn ba mươi năm trước.", "Đó là câu chuyện của những người đi tìm quyền tự chủ cho đất Tĩnh Hải quân, từng bước, qua từng đời.", "Hơn một nghìn năm, đất Giao Châu nằm dưới quyền các triều đại phương Bắc.", "Năm chín trăm linh năm, Tiết độ sứ Tĩnh Hải quân là Độc Cô Tổn bị triều đình giáng chức, đất này bỗng không có người đứng đầu.", "Khúc Thừa Dụ nhân dịp ấy đem quân chiếm Đại La, thủ phủ của vùng.", "Năm chín trăm linh sáu, ông được cử làm Tiết độ sứ, và triều Đường đang suy đã phải chấp nhận.", "Khúc Thừa Dụ mất năm chín trăm linh bảy, con trai là Khúc Hạo nối quyền.", "Khúc Hạo chia lại việc cai trị thành các cấp lộ, phủ, châu, giáp, xã.", "Ông bình quân thuế ruộng, tha bỏ lực dịch, lập sổ hộ khẩu.", "Khúc Hạo mất năm chín trăm mười bảy, con là Khúc Thừa Mỹ kế nghiệp.", "Nhưng ở Quảng Châu, nước Nam Hán đang lớn mạnh, và không muốn buông đất phía nam.", "Theo sử Trung Quốc, năm chín trăm ba mươi quân Nam Hán đánh Giao Châu, bắt Khúc Thừa Mỹ, còn sử Việt chép mốc này sớm hơn.", "Nam Hán đặt người cai trị ngay trong thành, đứng đầu là Lý Tiến.", "Ở Ái Châu, nay thuộc Thanh Hóa, có một người từng làm tướng cho họ Khúc: Dương Đình Nghệ.", "Theo sử cũ, ông nuôi ba nghìn giả tử, tức con nuôi, và chiêu tập hào kiệt.", "Năm chín trăm ba mươi mốt, ông đem quân ra Bắc vây thành.", "Lý Tiến bỏ chạy về nước.", "Nam Hán sai Trần Bảo đem quân sang cứu, nhưng đến nơi thì thành đã mất.", "Trần Bảo vây thành, và bị Dương Đình Nghệ đánh giết.", "Dương Đình Nghệ tự xưng Tiết độ sứ, giữ quyền từ năm chín trăm ba mươi mốt đến năm chín trăm ba mươi bảy.", "Suốt sáu năm ấy, Nam Hán chưa thể đòi lại Đại La.", "Tháng ba năm chín trăm ba mươi bảy, nha tướng Kiều Công Tiễn, người đất Phong Châu, giết Dương Đình Nghệ để đoạt chức Tiết độ sứ.", "Ở Ái Châu có một người không thể làm ngơ: Ngô Quyền.", "Ông người Đường Lâm, là nha tướng của Dương Đình Nghệ, được gả con gái và giao giữ Ái Châu.", "Nghe tin chủ tướng bị giết, ông chiêu mộ quân ở Ái Châu, chuẩn bị ra Bắc trừ kẻ phản bội.", "Còn Công Tiễn biết mình khó địch nổi, liền cầu cứu nhà Nam Hán.", "Nhiều sử gia Việt Nam về sau lên án hành động rước quân ngoại bang ấy.", "Ở phần sau, Ngô Quyền sẽ kéo quân ra Đại La, còn Nam Hán cử con trai nhà vua dẫn thủy quân vượt biển.", "Hai bên sẽ gặp nhau ở cửa sông Bạch Đằng."]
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
