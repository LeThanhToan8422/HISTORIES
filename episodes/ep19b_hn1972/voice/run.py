import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, ta đã kể vì sao B năm mươi hai đến Hà Nội, và đêm bom Khâm Thiên ngày hai mươi sáu tháng mười hai.", "Phần này theo những đêm cuối của chiến dịch, rồi đến bản hiệp định ra đời sau đó.", "Đây là Hà Nội một nghìn chín trăm bảy mươi hai, phần hai.", "Đêm hai mươi bảy tháng mười hai, một chiếc B năm mươi hai rơi xuống hồ Hữu Tiệp, bị tên lửa phòng không bắn hạ.", "Đến nay, phần xác máy bay vẫn còn trong lòng hồ.", "Cũng đêm ấy, phi công Phạm Tuân nhận lệnh cất cánh từ sân bay Yên Bái.", "Ông phải tránh các tốp ép bốn của Mỹ, rồi áp sát B năm mươi hai và phóng hai quả tên lửa.", "Phía Việt Nam ghi nhận đây là chiếc B năm mươi hai đầu tiên bị Mích hai mươi mốt bắn hạ.", "Phía Mỹ không xác nhận các vụ máy bay MiG bắn rơi B năm mươi hai.", "Năm một nghìn chín trăm tám mươi, ông trở thành người Việt Nam đầu tiên bay vào vũ trụ.", "Đêm hai mươi tám tháng mười hai, phi công Vũ Xuân Thiều xuất kích từ sân bay Cẩm Thủy, hướng về vùng Mộc Châu, Sơn La.", "Theo các nguồn Việt Nam, máy bay của ông lao vào đội hình B năm mươi hai, và ông hy sinh.", "Đêm hai mươi chín tháng mười hai là đêm cuối cùng của các đợt bom.", "Cũng ngày hai mươi chín tháng mười hai, theo chính Báo Nhân Dân, tờ báo lần đầu dùng cái tên Điện Biên Phủ trên không.", "Ngày ba mươi tháng mười hai, Níc-xơn ra lệnh ngừng ném bom từ vĩ tuyến hai mươi trở ra phía bắc.", "Phía Mỹ tính chiến dịch kéo dài mười một ngày ném bom, còn phía Việt Nam gọi đó là mười hai ngày đêm.", "Con số mười một khớp với việc Mỹ ngừng ném bom ngày Giáng sinh, còn hai bên đều tính từ tối ngày mười tám tháng mười hai.", "Mỹ thừa nhận mất từ mười lăm đến mười sáu chiếc B năm mươi hai.", "Phía Việt Nam ghi nhận đã bắn rơi ba mươi bốn chiếc.", "Hai con số khác nhau, nhưng cả hai bên đều thừa nhận tổn thất rất nặng.", "Phía Mỹ ghi nhận bốn mươi ba phi công và tổ bay thiệt mạng, bốn mươi chín người bị bắt trong chiến dịch.", "Về thường dân, con số một.sáu trăm hai mươi bốn người chết ở Hà Nội và Hải Phòng thường được dẫn, còn nhiều nguồn Việt Nam nêu hơn hai.ba trăm người.", "Ngày tám tháng một năm một nghìn chín trăm bảy mươi ba, đàm phán nối lại ở Pa-ri.", "Văn bản cuối cùng gần như giống dự thảo tháng mười.", "Ngày hai mươi bảy tháng một năm một nghìn chín trăm bảy mươi ba, Hiệp định Pa-ri được ký.", "Mỹ phải rút quân trong vòng sáu mươi ngày, và hai bên trao trả tù binh.", "Người lính Mỹ cuối cùng rời Việt Nam ngày hai mươi chín tháng ba năm một nghìn chín trăm bảy mươi ba.", "Quân đội miền Bắc vẫn ở lại miền Nam.", "Các nhà sử học còn tranh luận liệu bom B năm mươi hai có buộc Hà Nội quay lại bàn đàm phán hay không.", "Phía Việt Nam phủ nhận rằng bom đạn là lý do khiến họ trở lại bàn đàm phán.", "Cả hai phía về sau đều tuyên bố mình đã giành thắng lợi.", "Hà Nội một nghìn chín trăm bảy mươi hai, phần hai: một bản hiệp định gần như cũ, sau mười hai ngày đêm rất nặng nề."]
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
