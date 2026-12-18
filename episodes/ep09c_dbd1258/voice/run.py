import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Đêm hai mươi tám rạng ngày hai mươi chín tháng một năm một nghìn hai trăm năm mươi tám.", "Theo sử Việt, trên sông Hồng, thuyền của vua tôi nhà Trần lặng lẽ ngược dòng.", "Phía trước là bến Đông Bộ Đầu, nơi quân Mông Cổ đóng trại.", "Quân giặc đang thiếu ăn và mệt mỏi.", "Họ không biết đòn đánh đang đến gần.", "Đây là cuộc kháng chiến chống Mông Cổ lần thứ nhất, phần cuối.", "Ở phần trước, quân Mông Cổ vào Thăng Long, và chỉ thấy một kinh thành bỏ ngỏ.", "Tướng Ngột Lương Hợp Thai không đóng trong thành.", "Ông đưa quân ra bến Đông Bộ Đầu bên sông Hồng.", "Đây vốn là bến thủy quân của nhà Trần, sát kinh thành.", "Giặc dựng lều da, bố trí ba tuyến canh gác.", "Từng toán kỵ binh nhỏ đi lùng sục, cướp lương thực quanh vùng.", "Theo Hà Văn Tấn và Phạm Thị Tâm, ở Cổ Sở, nhân dân đoàn kết chống trả, đánh tan một toán giặc đi cướp.", "Quân Trần cũng vây chặt Thăng Long, không cho giặc tự do đi lại.", "Thời cơ phản công đã đến.", "Theo sử Việt, vua Trần Thái Tông cùng thái tử Hoảng chỉ huy thuyền lớn, từ Thiên Mạc ngược sông Hồng lên Đông Bộ Đầu.", "Đêm hai mươi tám rạng ngày hai mươi chín tháng một năm một nghìn hai trăm năm mươi tám, tức ngày hai mươi bốn tháng Chạp năm Đinh Tỵ, trận đánh bắt đầu.", "Tiền quân của ta áp sát tuyến canh gác mà giặc không hay biết.", "Cuộc tập kích đánh thẳng vào doanh trại của chúng.", "Giặc hỗn loạn, nhiều người không kịp mặc giáp, ngựa chưa kịp đóng yên.", "Đến sáng, Ngột Lương Hợp Thai thấy quân mình thiệt hại nặng.", "Ông ra lệnh mở đường máu, rút về phía Bạch Hạc.", "Sáng ngày hai mươi chín tháng một, vua cùng tướng sĩ tiến vào kinh thành.", "Thăng Long được lấy lại.", "Giặc chỉ chiếm kinh thành khoảng chín ngày.", "Trên đường rút, quân giặc không được yên.", "Theo sử Việt, ở Bạch Hạc và Sơn Vi, quân địa phương do Phùng Lộc Hộ chỉ huy đánh chặn.", "Lên đến vùng Quy Hóa, thủ lĩnh Hà Bổng cùng dân miền núi phục kích, giặc lại thua nặng.", "Sử Việt coi đó là chiến thắng kết thúc cuộc kháng chiến lần thứ nhất.", "Nhưng các nhà nghiên cứu hiện đại có cách nhìn khác.", "Họ dựa vào Nguyên sử, cho rằng Ngột Lương Hợp Thai rút quân, vì còn phải đánh nước Tống ở Quảng Tây.", "Họ không nhắc đến trận phản công Đông Bộ Đầu.", "Điều chắc chắn là đạo quân Mông Cổ đã rời Thăng Long, và nhà Trần vẫn giữ được đất nước.", "Sau đó, nhà Trần sai sứ sang Vân Nam, bắt đầu quan hệ triều cống với Mông Cổ.", "Trong năm một nghìn hai trăm năm mươi tám, vua Trần Thái Tông nhường ngôi cho thái tử Hoảng, tức vua Trần Thánh Tông, và làm Thái thượng hoàng.", "Theo sử Việt, nhà Trần đã lui để giữ sức, rồi đánh khi giặc đã mỏi.", "Gần ba mươi năm sau, quân Nguyên Mông còn trở lại hai lần nữa, và nhà Trần lại dùng đúng cách ấy.", "Đông Bộ Đầu một nghìn hai trăm năm mươi tám, theo sử Việt, là trận lui để giữ sức, đánh để giành lại kinh thành."]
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
