import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Có một viên tướng từng bị đánh một trăm roi, bị tịch thu gia sản, rồi phải sống bằng nghề than củi.", "Khi giặc kéo tới cuối năm một nghìn hai trăm tám mươi bảy, chính người ấy đang giữ cửa biển phía đông bắc của Đại Việt.", "Từ phương bắc, một đạo thủy quân lớn của nhà Nguyên đang kéo tới.", "Theo sau chúng là cả một đoàn thuyền chở đầy lương thực.", "Ai giữ được cửa biển ấy sẽ nắm lấy cái bụng của đạo quân xâm lược.", "Đây là trận Vân Đồn, phần đầu tiên.", "Vân Đồn không phải một con sông, mà là cả một vùng đảo ở vịnh Bái Tử Long, thuộc Quảng Ninh ngày nay.", "Năm một nghìn một trăm bốn mươi chín, dưới thời vua Lý Anh Tông, thuyền buôn từ Trảo Oa, Xiêm La và Lộ Lạc xin ở lại buôn bán ở vùng biển này.", "Nhà vua cho lập một trang buôn bán trên đảo, gọi là Vân Đồn.", "Từ đó, nơi đây thành thương cảng với cả hệ thống bến thuyền trên các đảo, tồn tại gần bảy thế kỷ.", "Vân Đồn còn là vị trí canh giữ cửa ngõ đông bắc của Đại Việt trước các cuộc xâm lược từ phương bắc.", "Nhà Trần giao việc trấn giữ nơi này cho các thân vương và đại thần.", "Trần Khánh Dư quê ở Chí Linh, con của Trần Phó Duyệt, một người trong hoàng tộc nhà Trần, và được vua Trần Thánh Tông nhận làm con nuôi.", "Nhưng theo Toàn thư, ông có quan hệ bất chính với công chúa Thiên Thụy.", "Ông bị đánh một trăm roi, bị tước binh quyền, bị tịch thu gia sản, rồi phải về Chí Linh sống bằng nghề than củi.", "Năm một nghìn hai trăm tám mươi hai, trước nguy cơ giặc Nguyên trở lại, nhà vua gọi ông về Bình Than để bàn việc chống giặc.", "Sau đó ông được dùng lại và giao trấn giữ Vân Đồn.", "Ông cũng nổi tiếng là người giỏi buôn bán, và bị người đời chê là tham lợi.", "Sau thất bại năm một nghìn hai trăm tám mươi lăm, nhà Nguyên chuẩn bị đánh Đại Việt lần thứ ba.", "Thoát Hoan chỉ huy đại quân đi đường bộ, còn Ô Mã Nhi chỉ huy thủy quân đi đường biển.", "Nuôi một đạo quân lớn ở xa nhà là bài toán rất khó.", "Vì vậy nhà Nguyên cho một phần lương đi theo đường biển.", "Trương Văn Hổ chỉ huy đoàn thuyền lương đi theo thủy quân.", "Hai đoàn khác, của Phí Củng Thìn và Từ Khánh, đi sau để tiếp vận.", "Theo sử cũ, đoàn của Trương Văn Hổ chở khoảng mười bảy vạn thạch lương.", "Số thuyền và số lương, các sách chép không thống nhất.", "Cuối năm một nghìn hai trăm tám mươi bảy, Ô Mã Nhi xuất phát từ Khâm Châu rồi tách khỏi đoàn thuyền lương, tiến vào vùng biển Đại Việt.", "Ở cuối con đường biển ấy là vùng đảo Vân Đồn.", "Thủy quân Ô Mã Nhi sẽ đến đó trước, còn đoàn thuyền lương thì chưa.", "Ở phần sau, thủy quân Nguyên áp sát Vân Đồn, và Trần Khánh Dư gặp thử thách đầu tiên."]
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
