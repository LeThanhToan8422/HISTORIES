import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, thuyền Nam Hán đã vào cửa sông Bạch Đằng, và thuyền nhẹ của Ngô Quyền ra khiêu chiến giữa lúc nước triều đang lên.", "Bây giờ, mọi thứ chỉ còn phụ thuộc vào một thứ: con nước.", "Quân ta giả cách thua, quay thuyền rút lui.", "Hoằng Tháo tưởng quân ta yếu thế, thúc thuyền đuổi theo.", "Đoàn thuyền Nam Hán lần lượt vượt qua bãi cọc đang nằm ngầm dưới nước.", "Đến khi thủy triều rút, mực nước hạ xuống.", "Những cọc nhọn bịt sắt chặn đường các thuyền chiến.", "Thuyền lớn mắc cạn, va vào nhau, đội hình rối loạn.", "Đúng lúc ấy, quân ta xuất hiện từ nhiều phía.", "Thuyền chiến áp sát, trong khi quân mai phục ở hai bờ và các nhánh sông cùng đánh xuống.", "Thuyền giặc bị đâm thủng, nhiều chiếc chìm.", "Theo sử, hơn một nửa quân Nam Hán thiệt mạng, phần lớn chết đuối.", "Hoằng Tháo bị giết ngay trong trận.", "Số thiệt hại cụ thể thì sử cũ không ghi rõ.", "Vua Nam Hán đang đóng quân ở gần biên giới.", "Ông không kịp tiếp viện cho con.", "Nghe tin thua trận, nhà vua khóc thương, rồi thu nhặt tàn quân rút về.", "Nam Hán từ bỏ cuộc tiến công vào đất Giao Châu.", "Cuộc xâm lược do chính con trai nhà vua cầm đầu đã thất bại hoàn toàn.", "Sử cũ khen Ngô Quyền là người mưu giỏi mà đánh cũng giỏi.", "Với Ngô Quyền, cuộc chiến đấu ngoài sông đã kết thúc.", "Nhưng việc dựng nên một nhà nước mới thì chỉ vừa bắt đầu.", "Mùa xuân năm chín trăm ba mươi chín, Ngô Quyền xưng vương.", "Theo Toàn thư, ông lập Dương thị làm hoàng hậu, đặt trăm quan, chế định triều nghi và phẩm phục.", "Ông đóng đô ở Cổ Loa, kinh thành cổ của đất Việt.", "Chức Tiết độ sứ, vốn do phương Bắc ban, không còn được dùng nữa.", "Nhà nước mới này sử gọi là nhà Ngô.", "Ông trị vì từ năm chín trăm ba mươi chín đến năm chín trăm bốn mươi bốn.", "Theo sử cũ, Ngô Quyền mất ngày mười tám tháng giêng năm Giáp Thìn, tức năm chín trăm bốn mươi bốn.", "Trước khi mất, ông giao Dương Tam Kha phò tá con trưởng là Ngô Xương Ngập.", "Nhưng Dương Tam Kha lại cướp ngôi.", "Năm chín trăm năm mươi, Ngô Xương Văn lật đổ Dương Tam Kha.", "Sau khi Ngô Xương Văn mất năm chín trăm sáu mươi lăm, triều Ngô suy tàn, loạn mười hai sứ quân lan khắp nơi.", "Năm chín trăm sáu mươi tám, Đinh Bộ Lĩnh dẹp loạn, lập nên nhà Đinh.", "Bạch Đằng năm chín trăm ba mươi tám được coi là bước ngoặt chấm dứt thời Bắc thuộc.", "Nền tự chủ ấy đã được dựng qua nhiều đời: họ Khúc, Dương Đình Nghệ, rồi Ngô Quyền.", "Trận đánh này nối lại một chuỗi nỗ lực kéo dài hơn ba mươi năm.", "Hơn ba trăm năm sau, năm một nghìn hai trăm tám mươi tám, Trần Hưng Đạo lại dùng kế bãi cọc ở chính dòng sông này.", "Bạch Đằng năm chín trăm ba mươi tám, một dòng sông, một bãi cọc, mở ra kỷ nguyên tự chủ."]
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
