import subprocess, sys, json, time
subprocess.check_call([sys.executable,"-m","pip","install","-q","vieneu"])
from vieneu import Vieneu
LINES = ["Ở phần trước, đồn Ngọc Hồi bị phá, và các đồn quanh Thăng Long lần lượt tan vỡ.", "Giờ là ngày mồng năm Tết Kỷ Dậu, tức ngày ba mươi tháng một năm một nghìn bảy trăm tám mươi chín.", "Trong thành Thăng Long, Tôn Sĩ Nghị nhận ra mình đã thua.", "Theo Hoàng Lê nhất thống chí, ông ta sợ mất mật, không kịp đóng yên ngựa, vội dẫn một số kỵ binh chạy về phía bắc.", "Quân Thanh đổ về sông Hồng, nơi có một chiếc cầu phao.", "Sử Việt chép rằng quân lính chen nhau, khiến cầu đổ.", "Sử Thanh lại chép chính Tôn Sĩ Nghị cho cắt cầu để cản quân đuổi theo.", "Dù nguồn nào, nhiều người đã chết đuối.", "Một số tài liệu ghi hơn một vạn người, nhưng con số này không thống nhất.", "Theo nhiều nguồn, ông ta còn bỏ lại cả ấn tín.", "Lê Chiêu Thống cũng bỏ chạy theo quân Thanh sang Trung Quốc.", "Triều Hậu Lê từ đó chấm dứt.", "Còn đạo quân Vân Nam của Ô Đại Kinh rút về mà không đánh trận nào.", "Ngay trong ngày mồng năm, Quang Trung tiến vào Thăng Long.", "Voi chiến và quân Tây Sơn tiến qua những đồn vừa bị phá.", "Ông ra lệnh đuổi theo quân Thanh, hy vọng bắt được Tôn Sĩ Nghị.", "Theo sử cũ, ông hứa đối xử khoan hồng với những ai ra hàng.", "Nhiều người đã ra hàng.", "Quân Tây Sơn vào thành từ chiều mồng năm, sớm hơn hai ngày so với lời hẹn ăn Tết ở Thăng Long.", "Từ đêm Giao thừa đến mồng năm Tết, chiến dịch chỉ kéo dài khoảng năm ngày.", "Quân Thanh thiệt hại bao nhiêu?", "Sử nhà Thanh ghi gần một vạn hai nghìn người được xét tuất, trong đó có một trăm tám mươi sáu sĩ quan.", "Nhiều sử gia cho rằng con số thật còn lớn hơn.", "Các nguồn phương Tây thì ước từ hai vạn đến năm vạn người chết.", "Về phía Tây Sơn, giáo sĩ phương Tây ở Thăng Long ước tính khoảng tám nghìn người chết.", "Vì vậy các con số ấy chỉ nên coi là ước đoán.", "Điều chắc chắn là đạo quân Thanh đã bị đánh tan chỉ trong vài ngày.", "Vua Càn Long cử Phúc Khang An thay Tôn Sĩ Nghị, và ông này muốn tránh chiến tranh.", "Quang Trung cho Ngô Thì Nhậm soạn thư gửi nhà Thanh, lời lẽ mềm mỏng nhưng giữ vững lập trường.", "Trong năm một nghìn bảy trăm tám mươi chín, nhà Thanh chấp nhận, và công nhận Quang Trung là An Nam quốc vương.", "Năm một nghìn bảy trăm chín mươi, vua Càn Long mừng thọ tám mươi tuổi.", "Theo sử Việt, người sang Bắc Kinh dự lễ không phải chính Quang Trung mà là người thay thế.", "Năm một nghìn bảy trăm chín mươi hai, Quang Trung qua đời ở Phú Xuân.", "Chiến thắng Ngọc Hồi, Đống Đa chấm dứt cuộc xâm lược của nhà Thanh.", "Các sử gia thường nêu những lý do chính.", "Đó là bất ngờ về thời điểm, tập trung lực lượng, hành quân thần tốc, và lòng dân ủng hộ.", "Ngày nay, mỗi dịp mồng năm Tết, người Hà Nội vẫn mở hội ở gò Đống Đa để tưởng nhớ chiến thắng ấy.", "Ngọc Hồi, Đống Đa năm một nghìn bảy trăm tám mươi chín, mùa xuân đại phá quân Thanh."]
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
