import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Tối ngày mười tám tháng mười hai năm một nghìn chín trăm bảy mươi hai, còi báo động vang lên khắp Hà Nội.", "Những chiếc B năm mươi hai, máy bay ném bom chiến lược của Mỹ, bay vào bầu trời thủ đô.", "Cuối tháng ấy, Báo Nhân Dân gọi cuộc đối đầu này là Điện Biên Phủ trên không.", "Đây là Hà Nội một nghìn chín trăm bảy mươi hai, phần một.", "Để hiểu vì sao B năm mươi hai đến Hà Nội, ta phải quay lại bàn đàm phán ở Paris.", "Ngày tám tháng mười năm một nghìn chín trăm bảy mươi hai, phái đoàn Việt Nam đưa ra dự thảo hiệp định chấm dứt chiến tranh.", "Dự thảo nói đến việc Mỹ rút quân và việc trao trả tù binh.", "Khoảng mười ngày sau, Henry Ki-xinh-giơ và Lê Đức Thọ về cơ bản đã thống nhất được văn bản.", "Ngày hai mươi sáu tháng mười, Ki-xinh-giơ tuyên bố hòa bình đã nằm trong tầm tay.", "Nhưng Nguyễn Văn Thiệu, người đứng đầu chính quyền Sài Gòn, không được hỏi ý kiến trong các cuộc đàm phán bí mật.", "Ông đòi sửa nhiều điều khoản, và Hà Nội cũng rút lại một số nhượng bộ.", "Ngày mười ba tháng mười hai, cuộc đàm phán ở Paris đổ vỡ.", "Ngày mười bốn tháng mười hai, Tổng thống Ri-chớt Níc-xơn đưa ra tối hậu thư.", "Rồi ông ra lệnh dội bom tập trung xuống Hà Nội và Hải Phòng.", "Phía Mỹ đặt tên cho chiến dịch này là Lai-bách-cơ II.", "Mỹ dùng B năm mươi hai vì loại máy bay này có thể ném bom ban đêm, xuyên qua mùa gió mùa.", "Đây là lần B năm mươi hai đánh dồn dập vào Hà Nội và Hải Phòng với quy mô rất lớn.", "Phía Mỹ là lực lượng B năm mươi hai của Bộ Tư lệnh Không quân Chiến lược.", "Họ cất cánh từ căn cứ An-đơ-sần ở đảo Goam và căn cứ U-ta-pao ở Thái Lan.", "Phía ta là bộ đội tên lửa phòng không sa hai.", "Cả Hà Nội trở thành một mặt trận.", "Chiều ngày mười tám tháng mười hai, hơn một trăm chiếc B năm mươi hai cất cánh hướng về miền Bắc.", "Tên lửa sa hai được phóng lên đón đầu.", "Trong đêm đầu tiên, phía Mỹ ghi nhận mất ba chiếc B năm mươi hai, còn phía Việt Nam ghi nhận bốn chiếc.", "Ngày hai mươi hai tháng mười hai, bệnh viện Bạch Mai bị bom đánh trúng.", "Hàng chục thầy thuốc, y tá và nhân viên bệnh viện thiệt mạng hoặc bị thương.", "Đêm Giáng sinh, Mỹ ngừng ném bom khoảng ba mươi sáu giờ.", "Hà Nội không có báo động.", "Nhiều người Hà Nội hiểu đó chỉ là sự yên tĩnh trước cơn bão.", "Rồi các đợt bom lại tiếp tục.", "Tối ngày hai mươi sáu tháng mười hai, bom B năm mươi hai rơi xuống phố Khâm Thiên.", "Theo số liệu chính thức, hai trăm tám mươi bảy người thiệt mạng và hai trăm chín mươi người bị thương.", "Phần lớn là phụ nữ, người già và trẻ em.", "Đó cũng là đợt đánh phá lớn nhất của B năm mươi hai trong cả chiến dịch.", "Ngày nay, ở số nhà bốn mươi bảy phố Khâm Thiên có một tượng đài người mẹ bế con.", "Ở phần sau, ta sẽ theo những phi công và bộ đội tên lửa trong các đêm hai mươi bảy và hai mươi tám tháng mười hai.", "Rồi đến đêm cuối cùng, và bản Hiệp định Paris ra đời sau đó."]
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
