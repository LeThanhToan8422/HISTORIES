import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Khi tiếng súng ở Ấp Bắc ngừng, một cuộc tranh luận khác bắt đầu.", "Cùng một trận đánh, nhưng mỗi bên kể một khác.", "Ở phần trước, trận đánh kết thúc khi Quân Giải phóng rút đi trong đêm.", "Phần này nói về những gì đến sau.", "Báo chí, các sĩ quan Mỹ và phong trào lan ra khắp miền Nam.", "Sáng hôm sau, các phóng viên Mỹ có mặt tại Ấp Bắc.", "Trong số đó có Niu Si-han của hãng U P I.", "Hình ảnh trực thăng bị bắn hỏng nhanh chóng đến với báo chí thế giới.", "Van nói chuyện với phóng viên, và chỉ trích nặng nề cách đánh của quân Sài Gòn.", "Niu Si-han và Đây-vít Hôn-bơ-xtam của tờ Niu Yoóc Taimz viết bài về trận đánh.", "Họ cho thấy một khoảng cách giữa báo cáo chính thức và điều xảy ra trên chiến trường.", "Câu chuyện làm lung lay hình ảnh lạc quan trong các báo cáo chính thức.", "Tướng Hác-kin, chỉ huy em ây xi vê, coi đây là một thành công.", "Lý do là quân Sài Gòn đã chiếm lại khu ấp.", "Van thì cho đó là một thất bại.", "Ông bực bội vì Quân Giải phóng đã rút được.", "Về sau, một số nhà nghiên cứu như Mác Mô-i-a cho rằng Van kể lại một chiều.", "Họ nói ông che đi những sai sót của chính phía Mỹ.", "Đến nay, giới sử học vẫn tranh luận về điều đó.", "Số quân và thương vong ở hai phía cũng chênh lệch rất xa giữa các nguồn.", "Vì vậy, đây là điều chưa thể kết luận chắc chắn.", "Van kết thúc nhiệm kỳ ở Việt Nam vào tháng ba năm một nghìn chín trăm sáu mươi ba.", "Ông rời quân ngũ vào mùa hè năm đó.", "Ông quay lại Việt Nam tháng ba năm một nghìn chín trăm sáu mươi lăm với tư cách dân sự.", "Ngày chín tháng sáu năm một nghìn chín trăm bảy mươi hai, ông chết trong một vụ rơi trực thăng ở Tây Nguyên.", "Năm một nghìn chín trăm tám mươi tám, Niu Si-han xuất bản cuốn sách về cuộc đời ông, mang tên Ơ Brai Sai-ning Lai.", "Cuốn sách được trao giải Piu-lit-xơ năm một nghìn chín trăm tám mươi chín.", "Ấp Bắc là một chương quan trọng trong cuốn sách ấy.", "Sử liệu Việt Nam nhấn mạnh một điều.", "Họ nhấn mạnh quy mô tương đối lớn của trận đánh so với các trận trước.", "Và việc lực lượng tại chỗ trụ lại đánh thắng trên đồng bằng sông nước.", "Theo họ, đối thủ đông hơn nhiều lần.", "Trận đánh được xem là cú đánh vào chiến thuật trực thăng vận và thiết xa vận.", "Nó cũng nâng cao tinh thần và uy tín của Quân Giải phóng ở địa phương.", "Sau trận, phong trào Thi đua Ấp Bắc, giết giặc lập công lan ra miền Nam.", "Chiến sĩ được khuyến khích đánh máy bay lên thẳng và xe M một trăm mười ba.", "Theo sử liệu Việt Nam, đơn vị Mỹ Tho đã đánh trận này sau đó được mang tên tiểu đoàn Ấp Bắc.", "Còn chính quyền Sài Gòn thì bị sức ép lớn hơn.", "Tháng mười một năm một nghìn chín trăm sáu mươi ba, Tổng thống Ngô Đình Diệm bị lật đổ.", "Ngày tám tháng ba năm một nghìn chín trăm sáu mươi lăm, lính thủy đánh bộ Mỹ đổ bộ xuống Đà Nẵng.", "Ấp Bắc một nghìn chín trăm sáu mươi ba, một trận đánh, hai cách kể."]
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
