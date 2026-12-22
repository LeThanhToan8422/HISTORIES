import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, quân Nguyên kéo về Thăng Long hội quân, còn nhà Trần quyết ngăn họ lại.", "Bây giờ, cuộc phản công bắt đầu.", "Sau nhiều tuần chịu lui, quân Trần đã gom đủ sức để đánh trả.", "Từ cửa Hàm Tử đến bến Chương Dương, thế trận đảo ngược.", "Khoảng giữa năm một nghìn hai trăm tám mươi lăm, theo âm lịch là tháng tư hoặc tháng năm, Trần Nhật Duật đón đánh Toa Đô ở Hàm Tử, thuộc Khoái Châu, Hưng Yên.", "Sử sách còn bất đồng về ngày đúng của trận này.", "Quân Nguyên vừa trải qua một chặng hành quân dài.", "Quân Trần dùng cả tên bắn vào trại giặc, kèm lời nhắn rằng họ chỉ đánh người Mông Cổ, không đánh người Hán.", "Nhiều binh sĩ người Hán trong hàng ngũ địch vì thế do dự, có người đã đầu hàng.", "Quân Trần thắng lớn.", "Nguyễn Khoái cùng quân của mình tham gia trận đánh.", "Đạo quân của Toa Đô bị đánh bại.", "Tiếp đó là bến Chương Dương, trên sông Hồng, ngay phía nam Thăng Long.", "Đây là tiền đồn giữ cửa ngõ kinh thành.", "Theo một số tài liệu, bên Nguyên lập hai căn cứ liền nhau là Hàm Tử và Chương Dương.", "Mất Chương Dương, Thoát Hoan sẽ hoàn toàn bị cô lập, không thể hợp quân với Toa Đô.", "Trần Quang Khải chỉ huy quân chủ lực, cùng Trần Quốc Toản, theo kế của Trần Quốc Tuấn.", "Quân Trần đánh bất ngờ vào bến Chương Dương.", "Quân Nguyên mỏi mệt, đạo quân Toa Đô thiếu lương từ lâu.", "Theo Nguyên sử, quân Trần đánh vào đại doanh cả thủy lẫn bộ, và nhiều chiến thuyền Nguyên bị đốt hoặc đánh chìm.", "Quân Nguyên mất thế chủ động ở cửa ngõ kinh thành.", "Sau Chương Dương, quân Trần tiến về Thăng Long.", "Quân Nguyên bỏ kinh thành, rút sang bờ bắc sông Hồng.", "Quân Trần chiếm lại kinh đô, nơi họ đã rời đi gần bốn tháng trước.", "Vào mùa hè năm ấy, nhà vua và triều đình trở về.", "Tương truyền, Trần Quang Khải làm hai câu thơ.", "Chương Dương cướp giáo giặc, Hàm Tử bắt quân thù.", "Toa Đô, hay tin Thoát Hoan đã bỏ Thăng Long, lui về vùng Thiên Mạc rồi Tây Kết.", "Ở Tây Kết, quân Trần đánh tan nốt đạo quân ấy.", "Toa Đô bị giết, còn Ô Mã Nhi thoát đi bằng thuyền nhỏ.", "Sử sách chép chưa thống nhất về nơi Toa Đô tử trận: Toàn thư ghi Tây Kết, còn Nguyên sử chép ở sông Càn Mãn.", "Thoát Hoan rút lui về phía biên giới.", "Tương truyền, quân Nguyên phải giấu ông trong một chiếc thùng đồng để chạy trốn.", "Quân Trần đuổi theo, đánh tan các đạo quân Nguyên rút chạy.", "Cuộc xâm lược lần thứ hai kết thúc sau chưa đầy sáu tháng.", "Hai chiến thắng Hàm Tử và Chương Dương cho thấy vua tôi và toàn dân cùng một lòng.", "Ba năm sau, quân Nguyên trở lại và gặp thất bại lớn ở Bạch Đằng, năm một nghìn hai trăm tám mươi tám."]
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
