import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Cuối năm một nghìn không trăm linh chín, ngôi vua của nước Đại Cồ Việt đổi chủ mà không đổ một giọt máu.", "Người được tôn lên ngai vàng không sinh ra trong cung điện.", "Ông lớn lên bên mái chùa, và theo sử cũ, cha ông không ai biết là ai.", "Đây là câu chuyện về Lý Công Uẩn, người sau này mở ra nhà Lý.", "Ông sinh năm chín trăm bảy mươi bốn, ở làng Cổ Pháp, nay thuộc Bắc Ninh.", "Sử chỉ chép mẹ ông họ Phạm, còn cha ông thì không rõ.", "Từ khi còn rất nhỏ, ông được sư Lý Khánh Văn nhận nuôi, ở chùa Cổ Pháp.", "Lớn lên một chút, ông theo học thiền sư Vạn Hạnh, một nhà sư có tiếng thời bấy giờ.", "Tương truyền, thấy cậu học trò, Vạn Hạnh khen rằng đây không phải người thường.", "Chi tiết ấy chỉ là lời truyền lại, nhưng nó cho thấy Vạn Hạnh sẽ còn đi cùng ông rất lâu.", "Triều Tiền Lê do Lê Hoàn lập nên, người đã đại phá quân Tống năm chín trăm tám mươi mốt.", "Lớn lên, Lý Công Uẩn ra làm quan võ cho triều đình ấy.", "Ông được thăng dần, đến chức Điện tiền chỉ huy sứ.", "Đó là người chỉ huy quân cấm vệ, những người canh giữ nhà vua ngay trong cung.", "Nhờ chức vụ ấy, ông ở rất gần trung tâm quyền lực.", "Nhưng triều đình lúc này không yên.", "Năm một nghìn không trăm linh năm, Lê Hoàn qua đời, các con tranh ngôi nhau.", "Lê Long Đĩnh giết anh là Lê Trung Tông để lên ngôi.", "Sử cũ chép ông ta tàn bạo, ham chơi bời.", "Về sau, vì bệnh nặng phải nằm mà thiết triều, nên sử gọi ông là Ngọa Triều.", "Quốc gia mệt mỏi, lòng người chờ đợi một người khác.", "Ở dân gian lúc ấy lan truyền những lời sấm, bảo rằng họ Lý sắp lên thay.", "Tương truyền, có lời sấm viết trên cây gạo ở Cổ Pháp bị sét đánh.", "Đó chỉ là truyền thuyết, và có sử gia về sau còn ngờ rằng lời sấm do người ta bày ra để tạo dư luận.", "Tháng mười âm lịch năm một nghìn không trăm linh chín, Lê Long Đĩnh qua đời.", "Con ông còn quá nhỏ để nối ngôi.", "Chức Chi hậu Đào Cam Mộc cùng các quan bàn nhau tôn Lý Công Uẩn lên làm vua.", "Nhà sư Vạn Hạnh cũng ủng hộ.", "Không có cuộc giao tranh nào xảy ra, và việc chuyển giao quyền lực diễn ra êm thấm.", "Lý Công Uẩn lên ngôi, mở đầu nhà Lý.", "Từ năm sau, ông đặt niên hiệu là Thuận Thiên, nghĩa là thuận theo trời.", "Thế là một cậu bé chùa Cổ Pháp trở thành vua.", "Nhưng kinh đô lúc ấy vẫn là Hoa Lư, giữa những dãy núi đá vây quanh.", "Và nhà vua mới đang nghĩ đến một nơi rộng rãi hơn.", "Ở phần sau, ông sẽ ban một tờ chiếu làm đổi thay vận mệnh đất nước."]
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
