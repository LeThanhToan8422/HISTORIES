import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, cậu bé chùa Cổ Pháp đã trở thành vua.", "Sang năm một nghìn không trăm mười, ông quyết định một việc mà các triều trước chưa dám làm: rời bỏ kinh đô Hoa Lư.", "Đó là chiếu dời đô, một văn bản chỉ khoảng hai trăm chữ.", "Hoa Lư là kinh đô của nhà Đinh, từ thời Đinh Bộ Lĩnh dựng nước.", "Sau đó nhà Tiền Lê cũng đóng đô ở đây.", "Nơi ấy có núi đá hiểm trở, rất tiện để phòng thủ.", "Nhưng núi non cũng làm đất chật hẹp, khó mở mang thành một kinh thành lớn.", "Nhà vua nhìn về một vùng đồng bằng rộng hơn, bên dòng sông Hồng.", "Đó là thành Đại La.", "Thành này do Cao Biền đắp rộng vào khoảng năm tám trăm sáu mươi sáu, từ thời Bắc thuộc.", "Tờ chiếu dời đô được chép trong Đại Việt sử ký toàn thư.", "Mở đầu, nhà vua nhắc chuyện xưa.", "Nhà Thương từng năm lần dời đô, nhà Chu cũng dời đô.", "Họ làm vậy để mưu nghiệp lớn, cho đời sau được lâu dài.", "Rồi ông nói đến hiện tại.", "Nhà Đinh, nhà Tiền Lê đóng đô ở Hoa Lư, nên vận nước ngắn ngủi, dân chúng hao tổn.", "Ông viết rằng thành Đại La từng là kinh đô cũ của Cao Vương.", "Nơi ấy ở giữa trời đất, thế như rồng cuộn hổ ngồi.", "Đất rộng mà bằng phẳng, lại có núi có sông, đủ chỗ cho dân cư đông đúc.", "Cuối chiếu, nhà vua không ra lệnh.", "Ông hỏi các quan rằng ông muốn nhân địa lợi ấy mà định nơi ở, các khanh nghĩ thế nào.", "Mùa thu năm một nghìn không trăm mười, tháng bảy âm lịch, nhà vua rời Hoa Lư.", "Theo sử chép, đoàn thuyền ngự đi theo đường sông.", "Khi thuyền cập dưới thành Đại La, sử chép có rồng vàng hiện lên ở thuyền ngự.", "Đây là chi tiết tương truyền, mang màu sắc điềm lành, chứ không phải điều có thể kiểm chứng.", "Nhưng chính từ đó, nhà vua đổi tên thành là Thăng Long, nghĩa là rồng bay lên.", "Cái tên ấy đã đi cùng kinh đô suốt nhiều thế kỷ.", "Cho đến nay, người ta vẫn gọi Hà Nội bằng cái tên Thăng Long đầy tự hào.", "Cung điện được xây từ mùa thu năm một nghìn không trăm mười, đến đầu năm một nghìn không trăm mười một thì hoàn thành.", "Quê hương của nhà vua, châu Cổ Pháp, được nâng thành phủ Thiên Đức.", "Cùng năm ấy, nhiều ngôi chùa được dựng ở phủ này.", "Triều đình chia lại đất nước thành các lộ, các phủ để dễ cai quản.", "Lúc này quốc hiệu vẫn là Đại Cồ Việt.", "Cái tên Đại Việt chỉ xuất hiện về sau.", "Một kinh thành mới đã hình thành bên sông Hồng.", "Từ một tờ chiếu ngắn, cả vùng đất ấy bước vào một thời kỳ mới.", "Còn nhà vua phải chứng minh rằng quyết định táo bạo của mình là đúng.", "Phần sau sẽ kể ông trị vì đất nước ra sao."]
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
