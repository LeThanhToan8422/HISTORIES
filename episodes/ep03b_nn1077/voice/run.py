import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, nhà Tống cử đại quân báo thù, còn Lý Thường Kiệt lui về giữ sông Cầu.", "Đầu năm một nghìn không trăm bảy mươi bảy, đại quân Tống đến bờ bắc dòng sông ấy.", "Họ đã vượt qua núi non biên giới, và chỉ còn một con sông chắn trước đường về Thăng Long.", "Con sông tên là Như Nguyệt, nay là một đoạn của sông Cầu, thuộc vùng Bắc Ninh.", "Đây là nơi hai đạo quân đối mặt nhau suốt nhiều tuần.", "Lý Thường Kiệt đã chuẩn bị bờ nam rất kỹ.", "Dọc theo sông, quân ta đắp lũy đất, cắm cọc tre thành nhiều lớp.", "Dưới bãi và dưới lòng sông là những hàng chông giấu sẵn, chờ quân địch lội qua.", "Quân chủ lực của nhà Lý đứng sau lũy, còn các toán dân binh đánh quấy rối đường tiếp tế của giặc.", "Ở phía đông bắc, thủy quân do Lý Kế Nguyên chỉ huy chặn vùng cửa sông Bạch Đằng.", "Thủy binh Tống đến đó, nhưng bị chặn lại, không thể ngược sông lên hỗ trợ bộ binh.", "Quân Tống đông đảo, nhưng thiếu thủy binh yểm trợ, họ khó vượt một dòng sông rộng.", "Quách Quỳ và Triệu Tiết đóng quân thành hai doanh riêng, ở bờ bắc.", "Chờ mãi không thấy thủy binh, họ quyết định tự tìm cách vượt sông.", "Máy bắn đá của quân Tống ném đá sang bờ nam, xua các thuyền nhỏ của ta ra xa.", "Rồi họ bắc cầu phao, đưa một toán quân sang bờ.", "Toán quân ấy chọc qua được một đoạn, nhưng không phá nổi những lớp lũy tre.", "Quân ta phản kích, đánh bật họ trở lại, và cầu phao bị phá hủy.", "Một lần khác, quân Tống đóng bè lớn để chở người qua sông.", "Lần này, họ vấp phải hàng chông ngầm dưới lòng sông, rồi bị phản công mạnh, thiệt hại nặng.", "Sau những lần thất bại, Quách Quỳ không còn dám cho quân vượt sông nữa.", "Ông chuyển sang thế thủ, chỉ dùng máy bắn đá bắn sang bờ nam, hy vọng chờ thủy quân.", "Cuộc giằng co kéo dài, và thời gian dần nghiêng về phía quân ta.", "Quân Tống từ phương bắc đến, chưa quen khí hậu nóng ẩm của đồng bằng sông Hồng.", "Bệnh tật lan ra trong doanh trại, nhiều binh sĩ ốm, một số chết.", "Con đường tiếp tế vừa dài vừa hiểm, lại bị dân binh quấy rối.", "Kho lương của nhà Tống ở vùng biên đã bị phá từ chiến dịch trước, nên lương thực càng thiếu.", "Họ không muốn rút lui, vì sợ mang nhục với triều đình.", "Một số nghiên cứu cho rằng, trước khi rút, quân Tống mất hơn một nửa lực lượng, trong đó khoảng một nửa vì bệnh.", "Nhưng phía Đại Việt cũng không dễ dàng.", "Chiến trường ở ngay gần kinh thành, và triều đình lo một cuộc chiến kéo dài sẽ làm kiệt quệ đất nước.", "Lý Thường Kiệt phải chọn đúng lúc, để kết thúc cuộc chiến.", "Ở phần sau, một đêm trên bờ nam sông Cầu vang lên tiếng ngâm thơ, rồi Lý Thường Kiệt tung đòn phản công.", "Sông Cầu, năm một nghìn không trăm bảy mươi bảy."]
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
