import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Gác-ni-ê tuyên bố hưu chiến khi sứ thần triều đình đến Hà Nội, trong lúc quân Hoàng Tá Viêm và quân Cờ Đen đã tiến gần thành.", "Ngày hai mươi mốt tháng mười hai năm một nghìn tám trăm bảy mươi ba, giao tranh nổ ra.", "Hôm ấy, quân Cờ Đen áp sát thành Hà Nội từ phía tây nam.", "Theo ghi chép của phía Pháp, họ tấn công từ một ngôi làng cách thành chừng hai trăm mét.", "Quân Pháp trong thành đưa một khẩu pháo ra bắn.", "Quân Cờ Đen chậm rãi rút lui.", "Gác-ni-ê cho rằng thời cơ đã đến.", "Ông dẫn một nhóm nhỏ lính cùng một khẩu pháo đuổi theo về phía làng Thủ Lệ, ngoài cửa ô Cầu Giấy.", "Khẩu pháo lún xuống ruộng lúa.", "Gác-ni-ê bỏ nó lại và dẫn quân tiến lên bằng chân.", "Ông chạy lên một gò đất, hô quân xung phong.", "Phía bên kia gò, một loạt đạn nổ ra.", "Gác-ni-ê ngã xuống một chỗ trũng, và bị quân Cờ Đen giết chết.", "Sĩ quan Ban-ni Đa-vơ-ri-cua dẫn một toán thủy binh đi vòng sang phía tây để tiếp ứng.", "Ông tiến đến con đê gần đền Voi Phục, rồi bị bao vây và tử trận.", "Sử Việt gọi đây là trận Cầu Giấy lần thứ nhất, do Hoàng Tá Viêm và Lưu Vĩnh Phúc cùng tổ chức.", "Tin Gác-ni-ê chết gây chấn động ở Pháp.", "Quân Pháp ở Hà Nội mất người chỉ huy.", "Họ không tiến công nữa.", "Đô đốc Đuy-pê-rê cử sĩ quan Phi-lát-trơ ra Bắc.", "Theo ghi chép của phía Pháp, ngày hai mươi bốn tháng mười hai, ông đến Hải Phòng cùng Nguyễn Văn Tường, đại diện triều đình.", "Phi-lát-trơ chủ trương rút quân.", "Cuối tháng mười hai, ông ra lệnh trao trả các thành đã chiếm.", "Theo ghi chép của phía Pháp, ngày năm tháng một năm một nghìn tám trăm bảy mươi bốn, hai bên ký một thỏa thuận sơ bộ.", "Ngày sáu tháng hai, hai bên ký thỏa hiệp trao trả thành Hà Nội, và quân Pháp rút dần về Hải Phòng.", "Ngày mười lăm tháng ba năm một nghìn tám trăm bảy mươi bốn, hai bên ký Hòa ước Giáp Tuất, gồm hai mươi hai điều.", "Phía Việt Nam có Lê Tuấn và Nguyễn Văn Tường.", "Phi-lát-trơ là người đàm phán cho phía Pháp, còn đô đốc Đuy-pê-rê ký.", "Pháp đồng ý trả lại Hà Nội và các tỉnh đã chiếm ở Bắc Kỳ.", "Nhưng triều đình Huế phải công nhận Nam Kỳ thuộc Pháp, và mở sông Hồng cho việc buôn bán.", "Các cảng Hà Nội, Hải Phòng và Quy Nhơn cũng mở cho Pháp buôn bán.", "Điều hai công nhận Việt Nam độc lập với các nước khác.", "Nhưng điều ba lại buộc chính sách ngoại giao của Việt Nam phải phù hợp với Pháp.", "Vì thế, hiệp ước ấy giữ lại cho Pháp cớ để can thiệp về sau.", "Chiến thắng ở Cầu Giấy không đổi được thế cờ lâu dài.", "Năm một nghìn tám trăm tám mươi hai, Pháp lại đưa quân ra Bắc Kỳ dưới quyền Ăng-ri Ri-vi-e.", "Ngày mười chín tháng năm năm một nghìn tám trăm tám mươi ba, Ăng-ri Ri-vi-e tử trận ngay tại Cầu Giấy.", "Còn trận Cầu Giấy năm một nghìn tám trăm bảy mươi ba đã buộc người Pháp phải đàm phán và rời Hà Nội."]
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
