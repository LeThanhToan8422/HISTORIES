import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, Kiều Công Tiễn đã giết Dương Đình Nghệ năm chín trăm ba mươi bảy, rồi cầu cứu nhà Nam Hán.", "Từ Ái Châu, người con rể của Dương Đình Nghệ lên đường ra Bắc.", "Ông phải đối phó cùng lúc với hai kẻ thù: kẻ phản bội ở Đại La, và một đạo quân sắp vượt biển tới.", "Ngô Quyền tiến ra Đại La, thủ phủ của Tĩnh Hải quân.", "Kiều Công Tiễn bị đánh bại và bị giết.", "Việc ấy diễn ra khi quân Nam Hán còn chưa vào đến đất ta.", "Nhưng cái chết của Công Tiễn không làm đạo quân kia quay về.", "Nam Hán đã mất Giao Châu từ năm chín trăm ba mươi mốt, và vẫn muốn lấy lại.", "Lấy cớ cứu viện, vua Nam Hán phong con trai là Hoằng Tháo làm vương, giao chỉ huy đạo thủy quân.", "Chính nhà vua cũng đem quân theo sau, đóng ở gần biên giới làm lực lượng dự bị.", "Có một cận thần can rằng đường biển hiểm trở, mà Ngô Quyền không phải người tầm thường.", "Nhà vua không nghe.", "Nam Hán trông cậy vào kẻ nội ứng ở Đại La.", "Kẻ ấy nay đã chết.", "Theo Toàn thư, Ngô Quyền nói với các tướng rằng Hoằng Tháo còn trẻ dại, đem quân từ xa đến, quân lính mỏi mệt.", "Lại nghe tin Công Tiễn đã chết, giặc không còn người làm nội ứng.", "Nhưng ông cũng thấy rõ sức mạnh của đối phương: thuyền chiến.", "Muốn thắng thuyền, phải biết dùng dòng nước.", "Sông Bạch Đằng chảy ra vịnh Bắc Bộ, chịu ảnh hưởng của thủy triều rất mạnh.", "Cửa sông lại nằm trên đường biển từ Quảng Đông, nên thủy quân Nam Hán tất phải đi qua.", "Ông đề ra kế sách: đóng cọc lớn ngầm ở cửa biển, vạt nhọn đầu và bịt sắt.", "Khi nước triều lên, thuyền giặc theo nước vào trong hàng cọc.", "Khi nước triều rút, thuyền sẽ mắc lại, lúc ấy mới dễ chế ngự.", "Các tướng đều nghe theo kế ấy.", "Quân dân đốn gỗ, vót nhọn, bịt sắt, đóng cọc xuống lòng sông thành nhiều hàng.", "Một đội thuyền nhẹ được giao nhiệm vụ ra khiêu chiến để nhử địch.", "Các nhánh sông và hai bờ là nơi quân thủy bộ ẩn mình chờ lệnh.", "Các nhà nghiên cứu đến nay vẫn chưa tìm đủ di tích để chỉ đúng vị trí bãi cọc năm chín trăm ba mươi tám.", "Cuối năm chín trăm ba mươi tám, đạo thủy quân Nam Hán vượt biển từ Quảng Đông.", "Các bộ sử chép tháng khác nhau: tháng chín, tháng mười, hoặc tháng chạp.", "Vì thế người ta chỉ nói chắc được là vào cuối năm.", "Số quân hai bên cũng mỗi sách ghi một khác, nên không thể nêu con số.", "Chỉ biết đoàn thuyền Nam Hán tiến qua vùng vịnh, rồi đổ vào cửa sông Bạch Đằng.", "Trên mặt sông, nước triều đang lên.", "Hàng cọc nằm sâu dưới làn nước, không lộ ra một dấu hiệu nào.", "Thuyền nhẹ của Ngô Quyền xuất hiện, tiến ra khiêu chiến.", "Đạo thủy quân Nam Hán đang tiến vào đúng nơi Ngô Quyền đã chọn.", "Ở phần sau, nước sẽ rút, và những cọc gỗ bịt sắt sẽ lộ diện."]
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
