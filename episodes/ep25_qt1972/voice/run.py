import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Từ ngày hai mươi tám tháng sáu đến ngày mười sáu tháng chín năm một nghìn chín trăm bảy mươi hai, thị xã và Thành cổ Quảng Trị chìm trong bom đạn.", "Ở phần trước, Thủy quân lục chiến Sài Gòn đã tới chân thành và mở cuộc tấn công cuối cùng.", "Phần này nhìn trận đánh từ bên trong thành.", "Đây là trận Thành cổ Quảng Trị, tám mươi mốt ngày đêm.", "Phía ta, nhiều đơn vị chủ lực giữ thị xã và Thành cổ.", "Trong đó có Trung đoàn bốn mươi tám, thuộc Sư đoàn ba trăm hai mươiB.", "Bom và pháo dội xuống Thành cổ ngày đêm.", "Theo số liệu của Việt Nam, hơn ba trăm nghìn tấn bom đạn đã đổ xuống trong tám mươi mốt ngày.", "Theo cách tính của phía Việt Nam, sức công phá ấy tương đương bảy quả bom nguyên tử ném xuống Nhật Bản năm một nghìn chín trăm bốn mươi lăm.", "Thành cổ bị san phẳng, nhưng bộ đội vẫn bám trụ.", "Họ giữ các chốt như Long Quang, nhà thờ Trí Bưu, ngã ba Long Hưng và ngã ba Cầu Ga.", "Có ngày, ta phải đánh lui tới năm đợt tiến công của bộ binh, xe tăng và máy bay.", "Muốn giữ thành, phải có người thay thế liên tục.", "Mỗi ngày, một đại đội vượt sông Thạch Hãn vào thị xã.", "Theo báo thời ấy, có đêm một đại đội vào thành, hôm sau chỉ còn vài người sống sót.", "Cuối tháng bảy, bão và lũ cũng làm ngập và sập nhiều hầm.", "Sông Thạch Hãn trở thành tuyến lửa.", "Đầu tháng chín, Thủy quân lục chiến Sài Gòn từng bước tiến vào Thành cổ.", "Đêm mười rạng ngày mười một tháng chín, họ chiếm được một đoạn chân tường thành.", "Ngày mười lăm tháng chín, Lữ đoàn hai trăm năm mươi tám và Lữ đoàn một trăm bốn mươi bảy tổng công kích, cuối ngày kiểm soát các cổng phía nam và phía đông.", "Tối hôm ấy, bộ chỉ huy quyết định rút toàn bộ lực lượng sang bờ bắc sông Thạch Hãn.", "Theo hồi ký, quân số còn rất ít, và lực lượng bổ sung chưa thể sang sông.", "Trưa ngày mười sáu tháng chín, cờ của Sài Gòn được kéo lên cổng tây.", "Phía ta không giữ được Thành cổ.", "Ngày hai mươi tháng chín, ông Thiệu đến thăm Sư đoàn Thủy quân lục chiến.", "Một số báo Mỹ khi ấy gọi đó là một chiến thắng phải trả giá đắt.", "Theo cách nhìn của phía Việt Nam, tám mươi mốt ngày đêm ấy góp phần cho cuộc đàm phán ở Paris.", "Ngày hai mươi bảy tháng một năm một nghìn chín trăm bảy mươi ba, Hiệp định Paris được ký kết.", "Sau hiệp định, sông Thạch Hãn trở thành ranh giới thực tế.", "Sau chiến tranh, chỉ còn một số đoạn tường gạch và các cổng thành.", "Nơi đây được gọi là nghĩa trang không nấm mồ.", "Từ năm một nghìn chín trăm bảy mươi sáu, cựu chiến binh Lê Bá Dương bắt đầu thả hoa trên sông Thạch Hãn để tưởng nhớ đồng đội.", "Ngày mười chín tháng ba năm một nghìn chín trăm bảy mươi lăm, tỉnh Quảng Trị được giải phóng hoàn toàn.", "Hải Lăng là huyện cuối cùng được giải phóng.", "Từ thập niên một nghìn chín trăm chín mươi, Thành cổ được trùng tu từng bước, với tượng đài và bảo tàng.", "Ngày nay, Thành cổ Quảng Trị là di tích quốc gia đặc biệt, từ năm hai nghìn không trăm mười ba.", "Thành cổ Quảng Trị, tám mươi mốt ngày đêm năm một nghìn chín trăm bảy mươi hai."]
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
