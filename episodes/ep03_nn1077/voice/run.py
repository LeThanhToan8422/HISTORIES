import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Cuối năm một nghìn không trăm bảy mươi lăm, ở biên giới phía bắc của Đại Việt, một cơn bão đang đến gần.", "Bên kia biên giới, nhà Tống đóng thuyền, luyện thủy quân, chuẩn bị đánh xuống phương nam.", "Người gánh vận nước lúc ấy là Thái úy Lý Thường Kiệt, và ông quyết định không ngồi chờ.", "Đây là phần một của trận Như Nguyệt, kể từ lúc cuộc chiến bắt đầu.", "Triều Lý lúc ấy do vua Lý Nhân Tông, lên ngôi từ năm một nghìn không trăm bảy mươi hai khi còn nhỏ tuổi.", "Việc nước và việc binh nằm trong tay Thái úy Lý Thường Kiệt phò tá.", "Vùng núi biên giới phía bắc lâu nay đầy tranh chấp.", "Các tù trưởng địa phương, như họ Nùng, khi theo nhà Lý, khi nghiêng về nhà Tống.", "Về phía nhà Tống, tể tướng Vương An Thạch đang theo đuổi cải cách, và triều đình muốn mạnh tay với phương nam.", "Ở Quế Châu, thuộc Quảng Tây, các quan Tống là Thẩm Khởi và Lưu Di huy động lực lượng, đóng thuyền, huấn luyện thủy chiến.", "Lý Thường Kiệt nhìn những việc ấy và hiểu rằng, đó là sự chuẩn bị cho một cuộc tấn công vào Thăng Long.", "Ông chọn cách đi trước một bước: tiên phát chế nhân, ra tay trước để chặn thế giặc.", "Cuối năm một nghìn không trăm bảy mươi lăm, hai đạo quân tiến vào đất Tống.", "Tông Đản, thủ lĩnh người Nùng, đem quân bộ đi từ biên giới.", "Lý Thường Kiệt cầm quân thủy, đi đường biển.", "Cuối năm một nghìn không trăm bảy mươi lăm, quân ta hạ châu Khâm.", "Đầu năm một nghìn không trăm bảy mươi sáu, hạ tiếp châu Liêm.", "Hai đạo hội lại, vây Ung Châu, nơi nhà Tống tập trung quân và lương thảo.", "Viện binh của Trương Thủ Tiết bị đánh tan ở ải Côn Lôn, và ông bị chém ngay tại trận.", "Thành Ung Châu cố thủ hơn bốn mươi ngày.", "Đầu tháng ba năm một nghìn không trăm bảy mươi sáu, thành bị hạ, tri châu Tô Giám tự thiêu.", "Cuộc tiến công gây nhiều mất mát, cả với dân thường.", "Rồi quân ta phá hủy kho tàng, và chủ động rút về nước, không ở lại chiếm đất.", "Kế hoạch của nhà Tống bị đảo lộn, nhưng họ không bỏ ý định.", "Trong năm một nghìn không trăm bảy mươi sáu, triều đình cử Quách Quỳ làm chiêu thảo sứ, Triệu Tiết làm phó, cùng chín tướng khác.", "Các nguồn sử lệch nhau về quân số, nhưng đều cho biết đại quân kéo theo hàng chục vạn dân phu để vận chuyển lương thực.", "Lý Thường Kiệt không đem toàn lực ra biên giới đối đầu.", "Ông giao cho các tướng chặn giặc ở vùng núi Cao Bằng, Bắc Kạn, Lạng Sơn, đánh quấy rối, làm giặc mệt mỏi, tiêu hao dần.", "Quân Tống vì thế phải đi chậm, qua những con đường hiểm.", "Còn chính ông lui về phía nam sông Cầu, nơi sông chảy trước cửa ngõ Thăng Long.", "Ở đó, ông cho dựng một phòng tuyến để chặn đường tiến về kinh thành.", "Ở phần sau, đại quân Tống tiến đến bờ bắc sông Như Nguyệt, và phòng tuyến trên sông Cầu bắt đầu bị thử thách.", "Sông Cầu, năm một nghìn không trăm bảy mươi bảy."]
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
