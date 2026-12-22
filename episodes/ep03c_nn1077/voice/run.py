import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, quân Tống nhiều lần vượt sông thất bại, và ngày một kiệt sức vì bệnh tật, thiếu lương.", "Bên bờ nam sông Cầu, Lý Thường Kiệt chờ đến lúc đúng.", "Và rồi, trong một đêm, tương truyền, từ ngôi đền trên bờ sông vang lên một bài thơ.", "Bài thơ ấy về sau được nhắc đến như một lời khẳng định chủ quyền của nước Nam.", "Theo truyền thuyết, nơi vang lên bài thơ là đền thờ hai anh em Trương Hống, Trương Hát, trên bờ nam sông Như Nguyệt.", "Nam quốc sơn hà Nam đế cư,", "Tiệt nhiên định phận tại thiên thư.", "Như hà nghịch lỗ lai xâm phạm,", "Nhữ đẳng hành khan thủ bại hư.", "Nghĩa là: sông núi nước Nam, vua Nam ở.", "Điều ấy đã định rõ trong sách trời.", "Sao kẻ nghịch lại đến xâm phạm?", "Rồi các ngươi sẽ thấy, chuốc lấy thất bại.", "Đại Việt sử ký toàn thư, bộ sử thế kỷ mười lăm, chép lại chuyện này.", "Nhiều người nhận định, bài thơ nâng cao tinh thần quân ta, còn quân Tống thì hoang mang.", "Sử cũ không ghi tác giả; nhiều người cho là Lý Thường Kiệt, nhưng chưa được chứng minh.", "Sau nhiều tuần giằng co, Lý Thường Kiệt quyết định chuyển sang tấn công.", "Ông chia quân làm hai cánh.", "Một cánh theo đường thủy, đánh vào doanh trại Quách Quỳ, nhằm thu hút sự chú ý của địch.", "Cánh còn lại, do chính ông chỉ huy, vượt sông đánh vào doanh trại Triệu Tiết.", "Đòn đánh vào Quách Quỳ gặp kháng cự mạnh, quân ta phải lùi, và hai tướng chỉ huy cánh thủy tử trận.", "Nhưng theo sử Việt, đòn đánh vào doanh Triệu Tiết đạt kết quả nặng nề.", "Doanh trại bị phá, quân Tống thương vong lớn.", "Sử gia đánh giá trận này không hoàn toàn giống nhau.", "Sử Việt xem đó là chiến thắng của Đại Việt, còn một số nghiên cứu tiếng Anh cho rằng hai bên chưa phân thắng bại.", "Nhưng có một điều rõ ràng: quân Tống không còn đủ sức tiến lên Thăng Long.", "Đúng lúc ấy, Lý Thường Kiệt sai sứ sang xin giảng hòa với Quách Quỳ.", "Ông không truy kích đến cùng, để tránh một cuộc chiến kéo dài ngay sát kinh thành.", "Quách Quỳ chấp nhận, vì quân của ông đã kiệt quệ, và rút quân trong năm một nghìn không trăm bảy mươi bảy.", "Trên đường về, quân Tống chiếm giữ năm châu vùng biên giới, nay thuộc Cao Bằng và Lạng Sơn.", "Những năm sau, qua các cuộc giao tranh nhỏ và đàm phán, đất đai và tù binh được trao trả dần.", "Đến năm một nghìn không trăm tám mươi bốn, hai bên họp bàn để định lại biên giới.", "Cuộc kháng chiến một nghìn không trăm bảy mươi lăm đến một nghìn không trăm bảy mươi bảy chặn đứng ý đồ xâm lược của nhà Tống.", "Lý Thường Kiệt đã kết hợp đánh trước ở Ung Châu, giữ vững ở sông Như Nguyệt, rồi biết dừng đúng lúc để đàm phán.", "Bài Nam quốc sơn hà thường được xem là bản tuyên ngôn độc lập đầu tiên của dân tộc.", "Sông Như Nguyệt năm một nghìn không trăm bảy mươi bảy, nơi sông núi nước Nam được khẳng định."]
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
