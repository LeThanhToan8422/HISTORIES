import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, quân Lam Sơn bắt được gián điệp, biết kế hoạch của Vương Thông và giăng bẫy ở Tốt Động, Chúc Động.", "Giờ là ngày bảy tháng mười một dương lịch năm một nghìn bốn trăm hai mươi sáu, theo các nghiên cứu hiện nay.", "Cái bẫy ấy sẽ khép lại.", "Quân Minh biết hiệu lệnh của mình là một tiếng pháo nổ phía sau đội hình.", "Nghĩa quân cũng cho nổ một tiếng pháo ngay lúc ấy.", "Quân Minh tưởng đó là hiệu lệnh của mình, và thúc quân đi nhanh hơn.", "Trong khi đó, phục binh vẫn nằm im, dù nghe tiếng pháo.", "Quân Minh tưởng chẳng có ai chờ phía trước.", "Chúng đi đường tắt, tiến sâu vào cánh đồng lầy.", "Trời đổ mưa lớn, ruộng thành bùn dày.", "Ngựa và bộ binh Minh sa lầy, không còn đánh được nữa.", "Khi mũi tiên phong của quân chủ lực Minh đến Tốt Động, hậu quân vừa vào Chúc Động.", "Cả hai ổ phục kích cùng nổi lên.", "Quân ta đánh vào đầu, chặn phía sau, và đánh vào hai bên sườn.", "Đội hình quân Minh bị tách ra nhiều mảnh, và vỡ chỉ sau vài giờ.", "Đạo kỳ binh nghe tin quân chủ lực đã bị diệt ở Tốt Động.", "Chúng hoảng loạn, chạy về phía Đông Quan.", "Trên đường, chúng đâm vào ổ phục kích ở Chúc Động và gần như bị diệt hết.", "Nhiều người chạy ra sông Ninh Giang, rồi chết đuối.", "Theo sử cũ, xác người làm nghẽn cả một khúc sông.", "Thượng thư Trần Hiệp và nội quan Lý Lượng bị giết ngay tại trận.", "Vương Thông bị thương nặng, cùng Mã Kỳ chỉ kịp thoát thân về Đông Quan.", "Phương Chính chạy về qua bến Cổ Sở.", "Sử Việt chép hơn năm vạn quân Minh bị giết và hơn một vạn người bị bắt.", "Sử nhà Minh chỉ ghi từ hai đến ba vạn người chết.", "Nhà sử học Phan Huy Lê cho rằng sử nhà Minh và nhà Thanh đã làm nhẹ thất bại này.", "Nghĩa quân thu được vô số ngựa, khí giới và xe cộ.", "Vương Thông phải rút về cố thủ trong thành Đông Quan.", "Theo sử cũ, ông phải cho phá chuông Quy Điền và vạc Phổ Minh để lấy đồng đúc súng.", "Nghĩa quân thừa thắng tiến sát thành và vây Đông Quan.", "Dân các nơi quanh vùng hưởng ứng, góp sức cho cuộc vây.", "Bình Ngô đại cáo của Nguyễn Trãi ghi lại trận này:", "Ninh Kiều máu chảy thành sông;", "Tốt Động thây chất đầy nội.", "Tốt Động, Chúc Động đã bẻ gãy cuộc phản công của Vương Thông vào năm một nghìn bốn trăm hai mươi sáu.", "Nghĩa quân chỉ có khoảng năm đến mười nghìn quân, nhưng thắng một đội quân đông hơn nhiều lần.", "Họ làm được điều đó nhờ đoán trước kế hoạch của địch, chọn chiến trường lầy lội, và dùng tiếng pháo để đánh lừa đối phương.", "Từ đây, quân Minh ở Đông Quan mất thế chủ động.", "Vương Thông bị khóa chặt trong Đông Quan, và chờ viện binh.", "Chiến dịch cứu viện ấy diễn ra vào năm sau, và là một câu chuyện khác của lịch sử."]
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
