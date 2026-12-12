import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ngày mười tháng mười hai năm một nghìn tám trăm sáu mươi mốt.", "Trên sông Nhật Tảo, vùng Vàm Cỏ ở Nam Kỳ, một chiếc tàu của Pháp neo giữa dòng.", "Chẳng ai trên tàu nghĩ rằng nó sắp cháy.", "Người châm lửa là Nguyễn Trung Trực, một thủ lĩnh nghĩa quân xuất thân dân chài.", "Đây là trận đốt tàu Hy Vọng.", "Tháng hai năm một nghìn tám trăm năm mươi chín, quân Pháp đánh chiếm thành Gia Định.", "Tháng hai năm một nghìn tám trăm sáu mươi mốt, đại đồn Chí Hòa cũng thất thủ.", "Trong tay Pháp có tàu chiến chạy trên sông rạch, đi đến đâu cũng kiểm soát được đường nước.", "Nhưng nhiều nơi ở Nam Kỳ, nghĩa quân vẫn nổi lên đánh giặc.", "Nguyễn Trung Trực cùng nghĩa quân nhắm vào chiếc tàu Hy Vọng, tức Lê-xpê-ra-nxơ, đang neo ở vàm Nhật Tảo.", "Tàu có súng, có lính, đánh từ xa thì khó thắng.", "Vì thế, họ chọn cách cải trang, tiến lại thật gần, rồi bất ngờ xông lên.", "Lửa là thứ sẽ kết thúc trận này.", "Ngày mười tháng mười hai, thuyền của nghĩa quân áp sát mạn tàu.", "Trên tàu chưa kịp đề phòng, thì nghĩa quân đã nhảy lên.", "Hai bên đánh giáp lá cà trên boong, dao kiếm chạm súng lưỡi lê.", "Nghĩa quân hạ phần lớn thủy thủ trên tàu, rồi châm lửa.", "Chiếc tàu bốc cháy giữa dòng sông.", "Chỉ một số ít người trên tàu sống sót.", "Tin tàu Hy Vọng bị đốt lan khắp Nam Kỳ.", "Triều đình cũng ghi nhận chiến công này.", "Năm một nghìn tám trăm sáu mươi hai, triều đình ký hòa ước với Pháp, nhượng ba tỉnh miền Đông là Gia Định, Định Tường và Biên Hòa.", "Nguyễn Trung Trực vẫn tiếp tục kháng chiến.", "Năm một nghìn tám trăm sáu mươi tám, ông bị Pháp bắt và xử tử ở Rạch Giá.", "Tương truyền, ông nói: bao giờ Tây nhổ hết cỏ nước Nam, thì mới hết người Nam đánh Tây.", "Nhật Tảo một nghìn tám trăm sáu mươi mốt, ngọn lửa trên sông thắp sáng ý chí đánh giặc của người Nam Kỳ."]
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
