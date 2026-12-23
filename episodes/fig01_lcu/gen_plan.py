"""Sinh plan.js cho 3 phần Lý Công Uẩn từ spec (khớp theo đầu câu). Chạy: python -X utf8 episodes/fig01_lcu/gen_plan.py"""
import json, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
G, R = 'G_', 'R_'
def banner(icon, l1, l2, red=False):
    g = 'H.red' if red else 'H.gold'; f = R if red else G
    return ('banner', f"{{ icon: '{icon}', glow: {g}, {'edge: H.red, ' if red else ''}lines: [{{ at: @, text: '{l1}', size: 48, max: 20{', fill: R_' if red else ''} }}, {{ at: @, dl: 1.8, text: '{l2}', size: 38, max: 28, fill: {f} }}] }}", 'doom' if red else 'plot')
def event(year, text, icon='scroll', red=False):
    return ('events', f"{{ items: [{{ at: @, year: '{year}', text: '{text}', icon: '{icon}', col: {R if red else G}, max: 24 }}] }}", 'doom' if red else 'plot')
def hero(cast, name, sub, expr='determined'):
    return ('hero', f"{{ cast: '{cast}', expr: '{expr}', pose: 'hips', name: '{name}', nameAt: @, sub: '{sub}' }}", 'plot')
def lab(text, red=False): return f"labels: [{{ at: @, text: '{text}', y: 92, size: 36, max: 32, fill: {R if red else G} }}]"
def sc(name, extra, mood='plot'): return (name, '{ ' + extra + ' }', mood)


def js(v):
    import json
    return json.dumps(v, ensure_ascii=False)
LT, K, VH, LLD, DCM, LH, PM, LPH = 'lycongan_tre', 'lycongan', 'vanhanh', 'lelongdinh', 'daocammoc', 'lehoan', 'lyphatma', 'lephunghieu'
def ch(*items):  # (cast, expr, pose)
    out = []
    for i, it in enumerate(items):
        if isinstance(it, str): it = (it,)
        d = {'cast': it[0], 'expr': it[1] if len(it) > 1 else 'determined', 'pose': it[2] if len(it) > 2 else 'idle', 'at': '@'}
        out.append(d)
    return out
def shot(bg, chars=(), over=None, ph=None, mood='plot', **kw):
    d = {'bg': bg, 'chars': ch(*chars)}
    if ph is not None: d['ph'] = ph
    if over: d['over'] = dict(over, at='@')
    d.update(kw)
    txt = js(d).replace('"@"', '@')
    txt = re.sub(r'"ph": \[\[([^\]]*)\]\]', r'"ph": [[\1]]', txt)
    return ('fgs2', txt, mood)
def PH(v, to=None):  # giai đoạn nền giữ/đổi theo nhịp
    d = {'at': '@', 'v': v}
    if to is not None: d['to'] = to
    return [d]
def O(l1=None, l2=None, red=False, **k):
    d = {'l1': l1, 'l2': l2}; d.update(k)
    if red: d['red'] = True
    return d
def Y(year, text=None, red=False, **k):
    d = {'year': year, 'text': text}; d.update(k)
    if red: d['red'] = True
    return d
def Q(title, lines, red=False, **k):
    d = {'title': title, 'quote': lines}; d.update(k)
    if red: d['red'] = True
    return d

SPECS = {
'fig01_lcu': dict(part=1, specs=[
 ('Cuối năm 1009', shot('hall', (), Y('1009', 'ĐẠI CỒ VIỆT · NGÔI VUA ĐỔI CHỦ'), PH(0))),
 ('Người được tôn', shot('temple', ((LT, 'neutral'),), O('KHÔNG SINH RA', 'TRONG CUNG ĐIỆN'), PH(0))),
 ('Ông lớn lên bên mái chùa', shot('temple', ((LT, 'sad'),), O('LỚN LÊN BÊN MÁI CHÙA', 'SỬ CŨ KHÔNG RÕ CHA LÀ AI'), PH(0))),
 ('Đây là câu chuyện', shot('hall', ((K, 'determined', 'hips'),), O('LÝ CÔNG UẨN', 'NGƯỜI MỞ RA NHÀ LÝ'), PH(2))),
 ('Ông sinh năm 974', shot('temple', ((LT, 'neutral'),), Y('974', 'SINH Ở CỔ PHÁP · BẮC NINH'), PH(0))),
 ('Sử chỉ chép mẹ', shot('temple', ((LT, 'sad'),), O('MẸ HỌ PHẠM', 'CHA KHÔNG RÕ'), PH(0))),
 ('Từ khi còn rất nhỏ', shot('temple', ((LT, 'happy'),), O('SƯ LÝ KHÁNH VĂN', 'NHẬN NUÔI Ở CHÙA CỔ PHÁP'), PH(0))),
 ('Lớn lên một chút', shot('temple', ((LT, 'neutral'), (VH, 'happy')), O('THIỀN SƯ VẠN HẠNH', 'NGƯỜI THẦY CỦA ÔNG'), PH(0))),
 ('Tương truyền, thấy', shot('temple', ((LT, 'shock'), (VH, 'happy', 'point')), O('TƯƠNG TRUYỀN', 'VẠN HẠNH KHEN: KHÔNG PHẢI NGƯỜI THƯỜNG'), PH(0))),
 ('Chi tiết ấy chỉ là lời', shot('temple', ((VH, 'determined'),), O('VẠN HẠNH', 'SẼ ĐI CÙNG ÔNG RẤT LÂU'), PH(0))),
 ('Triều Tiền Lê', shot('hall', ((LH, 'proud', 'hips'),), Y('981', 'LÊ HOÀN ĐẠI PHÁ QUÂN TỐNG'), PH(2))),
 ('Lớn lên, Lý Công Uẩn', shot('hall', ((LT, 'determined', 'hips'),), O('QUAN VÕ NHÀ TIỀN LÊ'), PH(2))),
 ('Ông được thăng dần', shot('hall', ((LT, 'proud', 'hips'),), O('ĐIỆN TIỀN CHỈ HUY SỨ', 'CHỨC CAO TRONG QUÂN ĐỘI'), PH(2))),
 ('Đó là người chỉ huy', shot('hall', ((LT, 'determined'),), O('QUÂN CẤM VỆ', 'CANH GIỮ NHÀ VUA TRONG CUNG'), PH(2))),
 ('Nhưng triều đình', shot('hall', ((LT, 'worried'),), O('TRIỀU ĐÌNH KHÔNG YÊN', red=True), PH(0), mood='doom')),
 ('Năm 1005', shot('hall', ((LH, 'sad', 'slump'),), Y('1005', 'LÊ HOÀN QUA ĐỜI · CÁC CON TRANH NGÔI', True), PH(0), mood='doom')),
 ('Lê Long Đĩnh giết anh', shot('hall', ((LLD, 'smug', 'crossed'),), O('LÊ LONG ĐĨNH', 'GIẾT ANH LÊN NGÔI', True), PH(0), mood='doom')),
 ('Sử cũ chép ông ta', shot('hall', ((LLD, 'smug', 'hips'),), O('SỬ CŨ CHÉP', 'TÀN BẠO · HAM CHƠI BỜI', True), PH(0), mood='doom')),
 ('Về sau, vì bệnh', shot('hall', ((LLD, 'tired', 'slump'),), O('NGỌA TRIỀU', 'NẰM MÀ THIẾT TRIỀU', True), PH(0), mood='doom')),
 ('Quốc gia mệt mỏi', shot('hall', ((LT, 'worried'),), O('LÒNG NGƯỜI CHỜ', 'MỘT NGƯỜI KHÁC'), PH(2))),
 ('Ở dân gian', shot('temple', ((VH, 'determined'),), O('LỜI SẤM', 'LAN TRONG DÂN GIAN'), PH(0, 0.6))),
 ('Tương truyền, có lời sấm', shot('temple', ((VH, 'shock'),), O('TƯƠNG TRUYỀN', 'SÉT ĐÁNH CÂY GẠO Ở CỔ PHÁP'), PH(0.7, 1.6))),
 ('Đó chỉ là truyền thuyết', shot('temple', ((VH, 'smug'),), O('CHỈ LÀ TRUYỀN THUYẾT', 'CÓ SỬ GIA NGỜ LỜI SẤM DO NGƯỜI BÀY RA'), PH(2))),
 ('Tháng mười âm lịch', shot('hall', ((LLD, 'sad', 'slump'),), Y('1009', 'LÊ LONG ĐĨNH QUA ĐỜI · THÁNG 10 ÂM LỊCH', True), PH(0), mood='doom')),
 ('Chức Chi hậu', shot('hall', ((DCM, 'determined', 'point'), (LT, 'neutral')), O('ĐÀO CAM MỘC', 'CÙNG CÁC QUAN BÀN TÔN VUA'), PH(2))),
 ('Nhà sư Vạn Hạnh', shot('temple', ((VH, 'happy'),), O('SƯ VẠN HẠNH', 'CŨNG ỦNG HỘ'), PH(0))),
 ('Không có cuộc giao tranh', shot('hall', ((DCM, 'happy'), (LT, 'happy')), O('KHÔNG GIAO TRANH', 'CHUYỂN GIAO ÊM THẤM'), PH(2))),
 ('Lý Công Uẩn lên ngôi', shot('hall', ((K, 'happy', 'cheer'),), Y('1009', 'LÝ CÔNG UẨN LÊN NGÔI · MỞ NHÀ LÝ'), PH(2))),
 ('Từ năm sau', shot('hall', ((K, 'proud', 'hips'),), Y('1010', 'NIÊN HIỆU THUẬN THIÊN'), PH(2))),
 ('Thế là một cậu bé', shot('hall', ((K, 'proud', 'hips'),), O('CẬU BÉ CHÙA CỔ PHÁP', 'TRỞ THÀNH VUA'), PH(2))),
 ('Nhưng kinh đô lúc ấy', shot('hoalu', ((K, 'worried'),), O('HOA LƯ', 'GIỮA NHỮNG DÃY NÚI ĐÁ VÂY QUANH'), PH(0))),
 ('Và nhà vua mới', shot('daila', ((K, 'determined', 'point'),), O('MỘT NƠI RỘNG RÃI HƠN'), PH(0))),
 ('Ở phần sau', shot('city', ((K, 'happy'),), Q('PHẦN SAU', ['MỘT TỜ CHIẾU', 'DỜI ĐÔ']), PH(4), mood='lose')),
]),
'fig01b_lcu': dict(part=2, specs=[
 ('Ở phần trước', shot('hall', ((K, 'happy'),), Y('1010', 'THUẬN THIÊN NGUYÊN NIÊN'), PH(2))),
 ('Sang năm 1010', shot('hoalu', ((K, 'worried'),), O('RỜI BỎ HOA LƯ'), PH(0))),
 ('Đó là chiếu dời đô', shot('hall', ((K, 'determined', 'point'),), Q('CHIẾU DỜI ĐÔ', ['THIÊN ĐÔ CHIẾU', 'KHOẢNG HAI TRĂM CHỮ']), PH(2))),
 ('Hoa Lư là kinh đô', shot('hoalu', (), O('HOA LƯ', 'KINH ĐÔ NHÀ ĐINH'), PH(0))),
 ('Sau đó nhà Tiền Lê', shot('hoalu', ((LH, 'proud'),), O('NHÀ TIỀN LÊ', 'CŨNG ĐÓNG ĐÔ Ở HOA LƯ'), PH(0))),
 ('Nơi ấy có núi', shot('hoalu', (), O('NÚI ĐÁ HIỂM TRỞ', 'DỄ PHÒNG THỦ'), PH(0))),
 ('Nhưng núi non', shot('hoalu', ((K, 'worried'),), O('ĐẤT CHẬT HẸP', 'KHÓ MỞ RA KINH THÀNH LỚN', True), PH(0), mood='doom')),
 ('Nhà vua nhìn về', shot('daila', ((K, 'determined', 'point'),), O('ĐỒNG BẰNG', 'BÊN DÒNG SÔNG HỒNG'), PH(0))),
 ('Đó là thành Đại La', shot('daila', (), O('THÀNH ĐẠI LA'), PH(0))),
 ('Thành này do Cao Biền', shot('daila', (), Y('866', 'CAO BIỀN ĐẮP RỘNG THÀNH ĐẠI LA'), PH(0))),
 ('Tờ chiếu dời đô', shot('hall', ((K, 'determined'),), O('ĐẠI VIỆT SỬ KÝ TOÀN THƯ', 'CHÉP LẠI TỜ CHIẾU', s1=44), PH(2))),
 ('Mở đầu, nhà vua', shot('hall', ((K, 'happy', 'point'),), O('MỞ ĐẦU CHIẾU', 'NHẮC CHUYỆN XƯA'), PH(2))),
 ('Nhà Thương từng', shot('plain', ((K, 'neutral', 'think'),), O('NHÀ THƯƠNG · NHÀ CHU', 'TỪNG DỜI ĐÔ'))),
 ('Họ làm vậy', shot('plain', ((K, 'determined', 'hips'),), O('MƯU NGHIỆP LỚN', 'CHO ĐỜI SAU LÂU DÀI'))),
 ('Rồi ông nói đến', shot('hall', ((K, 'sad'),), O('RỒI ÔNG NÓI ĐẾN', 'HIỆN TẠI'), PH(2))),
 ('Nhà Đinh, nhà Tiền Lê', shot('hoalu', ((K, 'sad', 'slump'),), O('VẬN NƯỚC NGẮN', 'DÂN CHÚNG HAO TỔN', True), PH(0), mood='doom')),
 ('Ông viết rằng', shot('daila', ((K, 'determined'),), O('ĐẠI LA', 'KINH ĐÔ CŨ CỦA CAO VƯƠNG'), PH(0))),
 ('Nơi ấy ở giữa', shot('daila', ((K, 'happy', 'point'),), Q('THẾ ĐẤT ĐẠI LA', ['Ở GIỮA TRỜI ĐẤT', 'RỒNG CUỘN HỔ NGỒI']), PH(0))),
 ('Đất rộng mà bằng', shot('daila', ((K, 'happy'),), O('ĐẤT RỘNG BẰNG PHẲNG', 'CÓ NÚI CÓ SÔNG'), PH(0))),
 ('Cuối chiếu', shot('hall', ((K, 'neutral', 'crossed'),), O('CUỐI CHIẾU', 'NHÀ VUA KHÔNG RA LỆNH'), PH(2))),
 ('Ông hỏi các quan', shot('hall', ((K, 'determined', 'point'), (DCM, 'neutral')), Q('CÂU HỎI CUỐI CHIẾU', ['CÁC KHANH', 'NGHĨ THẾ NÀO?']), PH(2))),
 ('Mùa thu năm 1010', shot('fleet', ((K, 'neutral'),), Y('1010', 'THÁNG 7 ÂM LỊCH · RỜI HOA LƯ'), PH(0), small=True)),
 ('Theo sử chép, đoàn thuyền', shot('fleet', ((K, 'determined'),), O('ĐOÀN THUYỀN NGỰ', 'ĐI THEO ĐƯỜNG SÔNG'), PH(0, 1.0), small=True)),
 ('Khi thuyền cập', shot('fleet', ((K, 'shock'),), O('SỬ CHÉP', 'RỒNG VÀNG HIỆN LÊN Ở THUYỀN NGỰ'), PH(1.2, 2.6), small=True)),
 ('Đây là chi tiết', shot('fleet', ((K, 'smug'),), O('TƯƠNG TRUYỀN', 'ĐIỀM LÀNH, KHÔNG THỂ KIỂM CHỨNG'), PH(2.8), small=True)),
 ('Nhưng chính từ đó', shot('fleet', ((K, 'proud', 'hips'),), Y('THĂNG LONG', 'NGHĨA LÀ RỒNG BAY LÊN', ysize=96), PH(2.8), small=True)),
 ('Cái tên ấy', shot('city', (), O('THĂNG LONG', 'TÊN KINH ĐÔ SUỐT NHIỀU THẾ KỶ'), PH(4))),
 ('Cho đến nay', shot('city', (), O('THĂNG LONG · HÀ NỘI', 'MỘT CÁI TÊN ĐẦY TỰ HÀO'), PH(4))),
 ('Cung điện được xây', shot('city', ((K, 'determined'),), O('XÂY CUNG ĐIỆN', 'THU 1010 – ĐẦU 1011'), PH(0, 2))),
 ('Quê hương của nhà vua', shot('temple', ((K, 'happy'),), O('CHÂU CỔ PHÁP', 'THÀNH PHỦ THIÊN ĐỨC'), PH(0))),
 ('Cùng năm ấy', shot('temple', ((VH, 'happy'),), O('NHIỀU NGÔI CHÙA', 'ĐƯỢC DỰNG Ở PHỦ THIÊN ĐỨC'), PH(0))),
 ('Triều đình chia lại', shot('hall', ((K, 'determined'), (DCM, 'neutral')), O('CHIA LẠI ĐẤT NƯỚC', 'THÀNH CÁC LỘ, CÁC PHỦ'), PH(2))),
 ('Lúc này quốc hiệu', shot('hall', ((K, 'neutral'),), Y('ĐẠI CỒ VIỆT', 'QUỐC HIỆU NĂM 1010', ysize=96), PH(2))),
 ('Cái tên Đại Việt', shot('hall', ((K, 'neutral', 'think'),), O('TÊN ĐẠI VIỆT', 'CHỈ XUẤT HIỆN VỀ SAU'), PH(2))),
 ('Một kinh thành mới', shot('city', (), O('KINH THÀNH MỚI', 'BÊN SÔNG HỒNG'), PH(2, 4))),
 ('Từ một tờ chiếu ngắn', shot('city', ((K, 'proud', 'hips'),), None, PH(4))),
 ('Còn nhà vua phải', shot('city', ((K, 'determined', 'hips'),), O('QUYẾT ĐỊNH TÁO BẠO', 'PHẢI CHỨNG MINH LÀ ĐÚNG'), PH(4))),
 ('Phần sau sẽ kể', shot('city', ((K, 'happy'),), O('PHẦN SAU', 'LÝ CÔNG UẨN TRỊ VÌ RA SAO'), PH(4), mood='lose')),
]),
'fig01c_lcu': dict(part=3, specs=[
 ('Kinh đô Thăng Long đã dựng xong', shot('city', ((K, 'proud', 'hips'),), O('THĂNG LONG', 'ĐÃ DỰNG XONG'), PH(4))),
 ('Giờ nhà vua phải', shot('hall', ((K, 'determined'),), O('GIỮ YÊN ĐẤT NƯỚC', 'ĐANG CÒN NON TRẺ'), PH(2))),
 ('Gần hai mươi năm', shot('hall', ((K, 'proud'),), O('GẦN HAI MƯƠI NĂM TRỊ VÌ'), PH(2))),
 ('Trước hết là quan hệ', shot('plain', ((K, 'neutral', 'think'),), O('PHƯƠNG BẮC', 'QUAN HỆ VỚI NHÀ TỐNG'))),
 ('Năm 1010, nhà Tống', shot('plain', ((K, 'neutral'),), Y('1010', 'TỐNG PHONG GIAO CHỈ QUẬN VƯƠNG'))),
 ('Ông giữ hòa hiếu', shot('plain', ((K, 'happy'),), O('HÒA HIẾU VỚI TỐNG', 'ĐỂ ĐẤT NƯỚC YÊN ỔN'))),
 ('Trong nước', shot('plain', ((K, 'determined', 'point'),), O('ĐÍCH THÂN ĐEM QUÂN', 'DẸP LOẠN Ở NHIỀU NƠI'))),
 ('Năm 1011 là Ái Châu', shot('plain', ((K, 'determined', 'hips'),), Q('DẸP LOẠN', ['1011 · ÁI CHÂU', '1012 · DIỄN CHÂU', '1013 · VỊ LONG'], size=50))),
 ('Ông cũng chú ý', shot('daila', ((K, 'happy'),), O('ĐỜI SỐNG CỦA DÂN', 'ĐƯỢC TRIỀU ĐÌNH QUAN TÂM'), PH(0))),
 ('Năm 1013, triều đình', shot('daila', (), Y('1013', 'ĐỊNH LẠI CÁC LOẠI THUẾ'), PH(0))),
 ('Sau đó, nhà vua còn', shot('daila', ((K, 'happy', 'cheer'),), O('MIỄN THUẾ RUỘNG', 'TRONG MỘT SỐ NĂM'), PH(0))),
 ('Phan Huy Chú', shot('hall', ((K, 'proud'),), Q('PHAN HUY CHÚ NHẬN XÉT', ['KÍNH TRỜI · YÊU DÂN', 'LẤY NHẸ TÔ RUỘNG']), PH(2))),
 ('Nhà vua nhiều lần', shot('temple', ((K, 'neutral'),), O('DỰNG NHIỀU CHÙA CHIỀN'), PH(0))),
 ('Ông kính trọng', shot('temple', ((K, 'happy'), (VH, 'happy')), O('KÍNH TRỌNG CÁC NHÀ SƯ', 'VẠN HẠNH · NGƯỜI THẦY CỦA ÔNG'), PH(0))),
 ('Khoảng năm 1020', shot('plain', ((PM, 'determined', 'hips'),), Y('1020', 'THÁI TỬ PHẬT MÃ ĐÁNH CHIÊM THÀNH (1020 HOẶC 1021)', size=34))),
 ('Cuộc hành quân', shot('plain', ((PM, 'proud'),), O('NHÀ LÝ ĐỦ VỮNG', 'ĐỂ LO CẢ BIÊN CƯƠNG'))),
 ('Các sử gia xưa', shot('hall', ((K, 'neutral', 'think'),), O('SỬ GIA XƯA', 'VỪA KHEN VỪA CHÊ'), PH(2))),
 ('Họ khen việc dời đô', shot('city', ((K, 'happy'),), O('KHEN', 'DỜI ĐÔ · LÒNG NHÂN HẬU'), PH(4))),
 ('Nhưng họ cũng chê', shot('temple', ((K, 'sad'),), O('CHÊ', 'SÙNG PHẬT QUÁ MỨC · CHƯA CHĂM KHOA CỬ', True), PH(0), mood='doom')),
 ('Năm 1028, vào tháng ba', shot('hall', ((K, 'sad', 'slump'),), Y('1028', 'LÝ CÔNG UẨN QUA ĐỜI · THÁNG 3 ÂM LỊCH', True), PH(2), mood='doom')),
 ('Theo sử cũ, ông thọ', shot('hall', ((K, 'tired', 'slump'),), O('THỌ 55 TUỔI', 'Ở NGÔI GẦN HAI MƯƠI NĂM'), PH(2))),
 ('Ông được dâng miếu hiệu', shot('hall', ((K, 'proud'),), O('MIẾU HIỆU', 'THÁI TỔ'), PH(2))),
 ('Ngay sau đó, ba vương', shot('hall', ((PM, 'worried'),), O('BA VƯƠNG VÂY CẤM THÀNH', None, True), PH(0), mood='doom')),
 ('Họ muốn tranh ngôi', shot('hall', ((PM, 'worried', 'shock'),), O('TRANH NGÔI', 'VỚI THÁI TỬ PHẬT MÃ', True), PH(0), mood='doom')),
 ('Sử gọi đó', shot('hall', ((PM, 'sad'),), O('LOẠN BA VƯƠNG', 'SỬ GỌI NHƯ THẾ', True), PH(0), mood='doom')),
 ('Tướng Lê Phụng Hiểu', shot('hall', ((LPH, 'determined', 'hips'), (PM, 'determined')), O('LÊ PHỤNG HIỂU', 'CÙNG THÁI TỬ DẸP LOẠN'), PH(2))),
 ('Thái tử lên ngôi', shot('hall', ((PM, 'happy', 'cheer'),), O('LÝ THÁI TÔNG', 'LÊN NGÔI'), PH(2))),
 ('Nhà Lý nhờ thế', shot('city', ((PM, 'proud'),), Y('200+', 'NHÀ LÝ TỒN TẠI HƠN HAI TRĂM NĂM'), PH(4))),
 ('Thăng Long trở thành', shot('city', (), O('THĂNG LONG', 'KINH ĐÔ CỦA NHIỀU TRIỀU ĐẠI'), PH(4))),
 ('Cái tên ấy còn', shot('city', (), O('MỘT CÁI TÊN CÒN MÃI', 'TRONG TÊN GỌI CỦA THỦ ĐÔ'), PH(4))),
 ('Năm 2010, Việt Nam', shot('city', (), Y('2010', 'KỶ NIỆM 1000 NĂM THĂNG LONG · HÀ NỘI'), PH(4))),
 ('Cũng năm đó', shot('city', (), O('HOÀNG THÀNH THĂNG LONG', 'DI SẢN THẾ GIỚI · UNESCO'), PH(4))),
 ('Một quyết định trong tờ chiếu', shot('city', ((K, 'proud'),), Q('MỘT TỜ CHIẾU', ['GẦN HAI TRĂM CHỮ', 'DẤU VẾT ĐẾN HÔM NAY']), PH(4))),
 ('Cậu bé chùa Cổ Pháp đã dời đô', shot('city', ((LT, 'happy'), (K, 'proud')), O('LÝ CÔNG UẨN', 'DỜI ĐÔ · ĐẶT NỀN THĂNG LONG'), PH(4), mood='lose')),
]),
}

HEAD = """// Scene plan {ep} (loạt nhân vật). Beat ids absolute; S() converts to segment-relative. SINH TỪ gen_plan.py
export const BRAND = {{
  name: 'MỘT PHÚT SỬ VIỆT', epNo: '01', epLabel: 'NHÂN VẬT 01 · PHẦN {part}', series: 'NHỮNG CON NGƯỜI LÀM NÊN LỊCH SỬ VIỆT NAM', theme: 'history', full: true, accent: '#c8312b',
}};
import {{ H }} from '/studio/engine/war.js';

const relKey = k => k === 'at' || /At$/.test(k);
function rel(o, from) {{
  if (Array.isArray(o)) return o.map(x => rel(x, from));
  if (o && typeof o === 'object') {{ const r = {{}}; for (const k in o) r[k] = (relKey(k) && typeof o[k] === 'number') ? o[k] - from : rel(o[k], from); return r; }}
  return o;
}}
const S = (from, to, scene, params = {{}}, o = {{}}) => ({{ from, to, scene, params: rel(params, from), ...o }});
const G_ = H.gold, R_ = '#ff8f86';

export const PLAN = [
"""
MM = {'plot': 'serious', 'doom': 'worried', 'lose': 'happy'}
for ep, d in SPECS.items():
    beats = json.load(open(f'{ROOT}/{ep}/beats.json', encoding='utf-8')); n = len(beats)
    starts = []
    for pref, spec in d['specs']:
        ids = [b['id'] for b in beats if b['text'].startswith(pref)]
        assert len(ids) >= 1, (ep, pref)
        starts.append((ids[0], spec))
    starts.sort(key=lambda x: x[0]); assert starts[0][0] == 1, (ep, starts[0])
    out = HEAD.format(ep=ep, part=d['part'])
    for i, (bid, (scene, params, mood)) in enumerate(starts):
        to = (starts[i + 1][0] - 1) if i + 1 < len(starts) else n
        extra = ", hosts: false" if scene in ('endcard2',) else ''
        out += f"  S({bid}, {to}, '{scene}', {params.replace('@', str(bid))}, {{ mood: '{MM[mood]}'{extra} }}),\n"
    out += '];\n'
    open(f'{ROOT}/{ep}/plan.js', 'w', encoding='utf-8').write(out)
    print(ep, n, 'beats', len(starts), 'scenes')
