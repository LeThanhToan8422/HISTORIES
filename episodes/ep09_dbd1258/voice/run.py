import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Mùa thu năm một nghìn hai trăm năm mươi bảy.", "Trong ngục ở Thăng Long, có những sứ giả Mông Cổ đang bị giam.", "Họ đến để đòi nhà Trần cho quân Mông Cổ mượn đường.", "Nhà Trần từ chối, và đó là khởi đầu của một cuộc chiến.", "Vì sao một lời đòi mượn đường lại kéo theo cả một đạo quân tiến vào Đại Việt?", "Đây là cuộc kháng chiến chống Mông Cổ lần thứ nhất, năm một nghìn hai trăm năm mươi tám, phần đầu tiên.", "Từ đầu thế kỷ mười ba, đế quốc Mông Cổ lớn mạnh, từ thảo nguyên vươn ra khắp châu Á.", "Năm một nghìn hai trăm năm mươi ba, quân Mông Cổ chiếm vương quốc Đại Lý, ở vùng Vân Nam.", "Tham gia chiến dịch ấy có Hốt Tất Liệt, và tướng Ngột Lương Hợp Thai, con trai danh tướng Tốc Bất Đài.", "Vào những năm một nghìn hai trăm năm mươi, Đại hãn Mông Kha quyết định tiến đánh nước Tống, theo kế hoạch đánh từ nhiều hướng cùng lúc.", "Ngột Lương Hợp Thai, từ Vân Nam, sẽ là mũi kiếm đâm vào sườn phía nam của quân Tống.", "Mà con đường từ Vân Nam xuống phía nam Trung Hoa lại đi qua đất Đại Việt.", "Lúc ấy, Đại Việt do vua Trần Thái Tông cai trị, nhà Trần lập ngôi mới hơn ba mươi năm.", "Thái sư Trần Thủ Độ nắm việc quân dân trong triều.", "Mùa thu năm một nghìn hai trăm năm mươi bảy, Ngột Lương Hợp Thai cử sứ sang Thăng Long.", "Theo sử Việt, sứ giả đòi mượn đường để đánh vào các châu Ung và Quế của nhà Tống.", "Một số nghiên cứu hiện đại cho biết, ông ta gửi tới ba bức thư, và ba đoàn sứ lần lượt bị giam.", "Vua Trần không đồng ý cho một đạo quân ngoại bang đi qua đất nước mình.", "Ông cho giam sứ giả, không cho về.", "Cũng theo các nghiên cứu ấy, nhà Trần còn chuẩn bị tượng binh, những đàn voi chiến.", "Tháng mười hai năm một nghìn hai trăm năm mươi bảy, Ngột Lương Hợp Thai cho quân tập trung sát biên giới.", "Đạo quân gồm kỵ binh Mông Cổ, và kỵ binh Lô Lô, người dân tộc ở Vân Nam.", "Sử Việt chép là khoảng ba vạn quân.", "Các nhà nghiên cứu hiện đại thì cho rằng số quân Mông Cổ ít hơn nhiều.", "Quân giặc vượt biên giới, theo hai đường bộ, dọc hai bờ sông Thao.", "Theo sử Việt, tướng Triệt Triệt Đô chỉ huy đội tiên phong.", "A Truật, con trai Ngột Lương Hợp Thai, đi sau để tiếp ứng và dò xét thế phòng thủ của ta.", "Phía nhà Trần, theo sử Việt, kế hoạch là không đón đánh quyết liệt ở biên giới.", "Họ để giặc tiến vào sâu, kéo dài đường tiếp tế, đánh tiêu hao dọc đường.", "Dân được sơ tán, lương thực không để lọt vào tay giặc.", "Đó là cách mà người Việt gọi là vườn không nhà trống.", "Nhưng trước khi lui, nhà Trần vẫn phải chặn giặc một trận, để biết sức giặc đến đâu.", "Nơi ấy là Bình Lệ Nguyên, bên sông Cà Lồ, nay thuộc Vĩnh Phúc.", "Ở phần sau, quân Mông Cổ tiến đến Bình Lệ Nguyên, nơi vua Trần đích thân cầm quân, và Thăng Long sẽ phải đối diện với thử thách đầu tiên."]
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
