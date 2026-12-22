import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, thủy quân Ô Mã Nhi rời Khâm Châu, bỏ lại sau lưng một đoàn thuyền lương nặng nề.", "Phía trước chúng là vùng đảo Vân Đồn do Trần Khánh Dư trấn giữ.", "Liệu người từng bị cách chức có chặn nổi chúng?", "Sử cũ chép về trận đầu tiên bằng một câu rất ngắn.", "Khánh Dư đánh nhau với giặc, bị thua.", "Thủy quân Nguyên áp sát vùng Vạn Ninh, nay là Móng Cái.", "Cùng đi với Ô Mã Nhi có Phàn Tiếp.", "Quân của Trần Khánh Dư giao chiến với chúng ở Vân Đồn, nhưng không giữ nổi.", "Ô Mã Nhi cho rằng thủy quân nhà Trần đã yếu.", "Vì vậy hắn không dừng lại để truy quét.", "Hắn thúc quân đi thẳng về Vạn Kiếp, theo cửa sông Bạch Đằng.", "Ở đó, Thoát Hoan đã lập căn cứ từ đầu tháng một năm một nghìn hai trăm tám mươi tám.", "Kế hoạch của nhà Nguyên là thủy quân phải bảo vệ đoàn thuyền lương đi sau.", "Nhưng Ô Mã Nhi đã bỏ mặc đoàn thuyền ấy.", "Con đường biển phía sau lưng hắn trở nên trống trải.", "Tin Khánh Dư để giặc vượt qua khiến Thượng hoàng Trần Thánh Tông nổi giận.", "Ông sai một viên Trung sứ đến Vân Đồn, triệu Khánh Dư về kinh để trị tội.", "Quân pháp nhà Trần rất nghiêm, kể cả với người trong hoàng tộc.", "Chính Khánh Dư từng bị đánh một trăm roi và bị tước hết binh quyền.", "Lần này ông biết mình có thể bị xử nặng.", "Theo Toàn thư, ông nói với viên Trung sứ rằng cứ theo quân luật mà xử, ông xin chịu tội.", "Nhưng ông xin hoãn vài ba ngày để lập công chuộc tội.", "Viên Trung sứ đồng ý.", "Vài ba ngày ấy là toàn bộ thời gian ông có.", "Trong những ngày ấy, Khánh Dư nhìn ra điều Ô Mã Nhi đã bỏ sót.", "Đại quân đi trước thì lương thực tất phải theo sau.", "Đoàn thuyền lương của Trương Văn Hổ vẫn ở phía sau, nặng nề, đi chậm, không có chiến thuyền hộ tống.", "Đó là mục tiêu quyết định, vì đó chính là nguồn lương của quân Nguyên.", "Ông gom lại những binh thuyền còn sót sau trận thua.", "Rồi ông bố trí quân giữa vùng đảo Vân Đồn, và dọc tuyến biển kéo dài tới Cửa Lục.", "Quần đảo đá vôi ở đây có vô số luồng lạch, rất thuận để giấu thuyền.", "Một trận thua, một lời xin hoãn, và một canh bạc đặt cả vào đoàn thuyền chở lương.", "Đoàn thuyền của Trương Văn Hổ chầm chậm đi trên biển mùa đông.", "Chúng không biết một cái bẫy đã giăng sẵn.", "Ngày giờ chính xác của trận đánh, các nguồn chép không thống nhất.", "Có nguồn ghi cuối tháng mười hai năm một nghìn hai trăm tám mươi bảy, có nguồn ghi đầu năm một nghìn hai trăm tám mươi tám.", "Rồi đoàn thuyền lương tiến vào vùng đảo Vân Đồn.", "Từ giữa những hòn đảo, thuyền của quân ta bất ngờ lao ra.", "Ở phần sau, trận phục kích bùng nổ, và số phận đoàn thuyền lương được định đoạt."]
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
