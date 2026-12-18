import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Lê Hoàn lên ngôi giữa lúc quân Tống chia hai đạo thủy bộ tiến vào Đại Cồ Việt.", "Bước sang đầu năm chín trăm tám mươi mốt, hai bên bắt đầu giáp mặt.", "Trận đầu tiên diễn ra ngay trên sông Bạch Đằng.", "Tháng một năm chín trăm tám mươi mốt, quân Tống vào cửa sông Bạch Đằng.", "Quân ta ra chặn đánh trên sông.", "Các sách chép kết quả không giống nhau: có sách nói quân ta thắng, nhiều sách khác nói quân ta bất lợi và mất khoảng hai trăm thuyền.", "Sử Tống cũng ghi họ thu được hai trăm chiến thuyền, có sách ghi thêm hơn một nghìn quân ta bị giết.", "Dù thế nào, trận này không quyết định cả cuộc chiến.", "Lê Hoàn không dốc cả lực lượng vào một trận để ăn thua.", "Ông lui quân, giữ lực lượng và tìm cách đánh khác.", "Quân Tống có đông người, nhưng bị chia làm nhiều đạo.", "Hầu Nhân Bảo là tổng chỉ huy, Tôn Toàn Hưng giữ chức phó, còn mỗi đạo lại do một tướng dẫn đầu.", "Đạo bộ của Tôn Toàn Hưng bị quân ta chặn đánh trên đường tiến.", "Theo sử cũ, đạo bộ ấy không liên lạc được với các đạo còn lại.", "Thủy quân ở Bạch Đằng cũng không phối hợp được với đạo bộ.", "Hai đạo Tống bị tách nhau.", "Từ đó, quân ta quấy rối, chặn đường và cầm chân quân Tống suốt hơn hai tháng.", "Cuộc chiến kéo dài qua tháng hai, tháng ba và sang tháng bốn.", "Các sử gia cũng chưa thống nhất đường tiến của từng đạo.", "Sử cũ chép quân bộ Tống vào Lạng Sơn rồi tiến xuống vùng Chi Lăng.", "Một số nghiên cứu mới lại cho rằng họ đi theo đường ven biển Quảng Ninh.", "Dù đi đường nào, họ cũng phải xuyên qua vùng sông ngòi chằng chịt, nơi quân ta thuộc từng bến nước.", "Trong khi đó, đạo của Trần Khâm Tộ tiến đến Tây Kết bên sông Hồng, nay thuộc Khoái Châu, Hưng Yên.", "Đạo quân ấy đi càng sâu, càng xa các đạo kia.", "Các đạo Tống tản ra, khó chi viện cho nhau.", "Điều đó mở ra thời cơ cho Lê Hoàn.", "Ông không đuổi theo từng đạo.", "Ông chờ dịp đánh vào chỗ yếu nhất.", "Phạm Cự Lạng được sử cũ nhắc đến là đại tướng giúp vua cầm quân.", "Quân ta quen đất, quen sông, nên có thể chặn đường và rút đi đúng lúc.", "Quân Tống thì đứng giữa đất lạ, các đạo cách xa nhau.", "Cuộc chiến bước vào những ngày cuối tháng bốn năm chín trăm tám mươi mốt.", "Chủ tướng Tống là Hầu Nhân Bảo đứng trước một tình thế khó.", "Ở phần sau, Lê Hoàn tung đòn quyết định, quân Tống tan vỡ, và hai tướng Tống bị bắt về Hoa Lư."]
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
