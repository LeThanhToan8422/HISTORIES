import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Giữa thế kỷ sáu, trong đầm Dạ Trạch, một đạo quân biến mất.", "Ban ngày, không một làn khói.", "Ban đêm, thuyền độc mộc lao ra đánh úp.", "Đó là cuộc chiến của Triệu Quang Phục chống quân Lương.", "Lý Nam Đế dựng nước Vạn Xuân, nhưng quân Lương kéo sang đánh.", "Tướng Lương là Trần Bá Tiên dẫn quân tiến sâu.", "Lý Nam Đế rút lui, giao việc quân cho Triệu Quang Phục.", "Triệu Quang Phục lui vào đầm Dạ Trạch.", "Giữa đầm có nền đất cao, đủ chỗ đóng quân.", "Quanh đó toàn bùn lầy và lau sậy, chỉ đi được bằng thuyền độc mộc.", "Ban ngày, quân của ông giấu khói lửa, xóa dấu người.", "Ban đêm, họ chèo thuyền độc mộc ra đánh doanh trại Trần Bá Tiên.", "Quân Lương bị đánh liên tục mà không biết quân địch ở đâu.", "Người dân gọi ông là Dạ Trạch Vương.", "Về sau, trong nước Lương có loạn, Trần Bá Tiên phải rút quân.", "Triệu Quang Phục xưng là Triệu Việt Vương.", "Năm năm trăm bảy mươi mốt, ông thua Lý Phật Tử và qua đời.", "Dạ Trạch, trận đánh của đầm lầy và bóng đêm."]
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
