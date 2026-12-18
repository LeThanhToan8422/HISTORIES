"""Đăng lại toàn bộ loạt kênh MỘT PHÚT SỬ VIỆT từ ep01, MỖI NGÀY 1 TRẬN (cả các phần của trận đó), chạy trên GitHub Actions.
YouTube: đăng trực tiếp (publish.py: hẹn giờ công khai + đặt ảnh bìa sau khi xử lý). TikTok/Facebook/Instagram: qua Buffer (hẹn giờ cùng ngày).
Video nằm trên GitHub Release `hist-media` (repo public): <phần>.mp4 (YouTube), <phần>_b.mp4 (chèn ảnh bìa 0,2 s đầu cho Buffer), <phần>.jpg (ảnh bìa).
Chạy từ gốc repo (mặc định CHẠY THỬ, chỉ --go khi người dùng bảo):
  python -X utf8 studio/tools/hist_daily.py plan                   # sinh publish/hist_plan.json từ episodes/*/script.md
  python -X utf8 studio/tools/hist_daily.py status
  python -X utf8 studio/tools/hist_daily.py media [--ep epNN_x] [--go]   # tải video/ảnh bìa lên Release (chạy ở máy có output/)
  python -X utf8 studio/tools/hist_daily.py run [--platforms youtube tiktok facebook instagram] [--force] [--go]
Khóa (git bỏ qua): .secrets/publish.json (YouTube, kênh Một Phút Sử Việt), .secrets/buffer.json, .secrets/github.json.
Trạng thái: publish/hist_state.json. Quy tắc: mỗi ngày (giờ VN) chỉ bắt đầu một trận mới; trận chưa xong thì làm tiếp trước.
"""
import argparse, datetime as dt, glob, json, os, re, shutil, subprocess, sys, tempfile, time, unicodedata
import requests

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import publish as Y          # chdir về gốc repo
import publish_tiktok as T   # Buffer + GitHub helper
T.TAG = 'hist-media'
T.REPO = os.environ.get('HIST_REPO') or os.environ.get('GITHUB_REPOSITORY') or (T.jload('.secrets/github.json') or {}).get('repo') or T.REPO  # repo chứa Release hist-media
PLAN, STATE = 'publish/hist_plan.json', 'publish/hist_state.json'
VN = dt.timezone(dt.timedelta(hours=7))
PLATFORMS = ['youtube', 'tiktok', 'facebook', 'instagram']
CHANNEL = {'tiktok': 'motphutsuvietnam', 'facebook': 'Một Phút Sử Việt', 'instagram': 'motphutsuviet'}
HOURS = {1: [19], 2: [19, 19], 3: [19, 19, 19]}  # giờ VN: các phần của một trận đăng kề nhau (19:00, rồi cách nhau 15 phút)
ORDER = {20: ['ep20', 'ep20c', 'ep20b'], 24: ['ep24b', 'ep24', 'ep24c'], 25: ['ep25b', 'ep25c', 'ep25']}  # thứ tự thời gian ≠ mã thư mục
BASE = 'https://github.com/' + T.REPO + '/releases/download/hist-media/'
FF = shutil.which('ffmpeg')


def sentences(path, n):
    out = []
    for ln in open(path, encoding='utf-8'):
        ln = ln.strip()
        if ln and not ln.startswith('#'): out.append(ln)
        if len(out) >= n: break
    return out


def clean_title(h1):
    t = re.sub(r'\s*\(PHẦN \d\)', '', h1.lstrip('# ').strip())
    t = re.sub(r',?\s*PHẦN \d', '', t)
    t = re.sub(r'\s*·\s*', ' ', t) if 'PHẦN' in h1 and ':' not in t else t
    return t.strip(' :·')


def cmd_plan(a):
    groups = {}
    for d in sorted(glob.glob('episodes/ep*_*')):
        m = re.match(r'episodes/(ep(\d+)[a-z]?)_(\w+)$', d.replace('\\', '/'))
        if m and os.path.exists(d + '/script.md'): groups.setdefault(int(m[2]), []).append((m[1], m[3], d))
    parts = []
    for g in sorted(groups):
        eps = groups[g]; suf = eps[0][1]
        names = {e: f'{e}_{s}' for e, s, _ in eps}
        order = ORDER.get(g) or sorted(names)
        N = len(order)
        for i, e in enumerate(order, 1):
            d = f'episodes/{names[e]}'; h1 = open(d + '/script.md', encoding='utf-8').readline()
            base = clean_title(h1)
            if i == 1: battle = base.split(':')[0].strip().title().replace('Hcm', 'HCM')  # cả loạt dùng tên trận của phần 1
            tail = f' (Phần {i}/{N})' if N > 1 else ''
            title = f'{base}{tail} | Lịch Sử Việt Nam'
            if len(title) > 100: title = f'{base[:100 - len(tail) - 22].rstrip()}…{tail} | Lịch Sử Việt Nam'
            lede = ' '.join(sentences(d + '/script.md', 4))
            tags = ['Một Phút Sử Việt', 'lịch sử Việt Nam', battle, battle.lower(), 'chiến thắng lịch sử', 'trận đánh lịch sử', 'history of vietnam']
            ascii_ = unicodedata.normalize('NFD', battle.replace('Đ', 'D').replace('đ', 'd')).encode('ascii', 'ignore').decode()
            hash_ = '#LichSuVietNam #MotPhutSuViet #' + re.sub(r'\W', '', ascii_.title())
            desc = f'{lede}\n\n📌 Loạt "{battle}": phần {i}/{N}.\n' if N > 1 else f'{lede}\n\n'
            desc += '\n' + hash_ + '\n\nVideo dùng đồ họa và giọng đọc do AI hỗ trợ tạo.'
            parts.append({'id': names[e], 'group': g, 'part': i, 'parts': N, 'hour': HOURS[N][i - 1], 'title': title, 'battle': battle,
                          'description': desc, 'tags': tags, 'caption': f'{title.split(" | ")[0]}\n\n{lede}\n\n{hash_}'})
    json.dump({'parts': parts}, open(PLAN, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    bad = [p['id'] for p in parts if len(p['title']) > 100]
    print(len(parts), 'phần,', len({p['group'] for p in parts}), 'trận ->', PLAN, '| tiêu đề quá dài:', bad or 'không')


def load():
    return (T.jload(PLAN) or sys.exit('Chạy `plan` trước')).get('parts', []), T.jload(STATE, {})


def local(pid, kind):
    if kind == 'mp4':
        d = f'output/{pid}'; f = sorted(x for x in os.listdir(d) if x.endswith('.mp4')) if os.path.isdir(d) else []
        return f'{d}/{f[0]}' if f else None
    p = f'output/{pid}/thumbnail_v.jpg'
    return p if os.path.exists(p) else None


def bake(pid, src):
    th = local(pid, 'jpg'); out = f'build/hist_b/{pid}.mp4'
    if not th: sys.exit(f'THIẾU ẢNH BÌA {pid}: không đăng video không có thumbnail')
    os.makedirs('build/hist_b', exist_ok=True)
    if os.path.exists(out) and os.path.getmtime(out) >= max(os.path.getmtime(src), os.path.getmtime(th)): return out
    subprocess.run([FF, '-y', '-loglevel', 'error', '-loop', '1', '-framerate', '30', '-t', '0.2', '-i', th, '-i', src,
                    '-f', 'lavfi', '-t', '0.2', '-i', 'anullsrc=r=48000:cl=mono',
                    '-filter_complex', '[0:v]format=yuv420p,setsar=1[a];[1:v]format=yuv420p,setsar=1[b];[a][2:a][b][1:a]concat=n=2:v=1:a=1[v][au]',
                    '-map', '[v]', '-map', '[au]', '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-r', '30',
                    '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out], check=True)
    return out


def release_assets():
    rid, up = T.release_id(); names, page = {}, 1
    while True:
        r = T.gh('GET', f'https://api.github.com/repos/{T.REPO}/releases/{rid}/assets?per_page=100&page={page}').json()
        for x in r: names[x['name']] = x['id']
        if len(r) < 100: return names, up
        page += 1


def cmd_media(a):
    parts, _ = load(); have, up = release_assets() if a.go else ({}, None)
    for p in parts:
        if a.ep and p['id'] != a.ep: continue
        src = local(p['id'], 'mp4'); th = local(p['id'], 'jpg')
        print(f"{'TẢI' if a.go else 'CHẠY THỬ'} {p['id']:16} video: {'có' if src else 'THIẾU'}  ảnh bìa: {'có' if th else 'THIẾU'}")
        if not (src and th): continue
        if not a.go: continue
        for name, path, ct in ((f"{p['id']}.jpg", th, 'image/jpeg'), (f"{p['id']}.mp4", src, 'video/mp4'), (f"{p['id']}_b.mp4", None, 'video/mp4')):
            if name in have: continue
            path = path or bake(p['id'], src)
            with open(path, 'rb') as f:
                r = T.gh('POST', f'{up}?name={name}', data=f, headers={'Content-Type': ct}, timeout=1800)
            r.raise_for_status(); have[name] = 1; print('  +', name)
            if name.endswith('_b.mp4'): os.remove(path)  # bản chèn ảnh bìa chỉ để tải lên, xóa ngay cho đỡ tốn ổ đĩa


def media_ok(pid):
    return all(requests.head(BASE + n, allow_redirects=True, timeout=60).status_code == 200 for n in (f'{pid}.jpg', f'{pid}_b.mp4'))


def slots(p, prev):
    day = dt.datetime.now(VN).replace(hour=p['hour'], minute=0, second=0, microsecond=0)
    t = max(day, (dt.datetime.now(VN) + dt.timedelta(minutes=20)).replace(second=0, microsecond=0))
    t += dt.timedelta(minutes=(-t.minute) % 15)
    return max(t, prev + dt.timedelta(minutes=15)) if prev else t


_CH = {}


def buffer_channel(service):
    if not _CH:
        org = T.gql('{ account { organizations { id } } }')['account']['organizations'][0]['id']
        for c in T.gql('query($o:OrganizationId!){ channels(input:{organizationId:$o}){ id name service } }', {'o': org})['channels']:
            _CH[c['service']] = c
    c = _CH.get(service) or sys.exit(f'Buffer chưa nối {service}')
    if c['name'] != CHANNEL[service] and c['name'].lower() != CHANNEL[service].lower(): sys.exit(f'SAI KÊNH {service}: {c["name"]}, cần {CHANNEL[service]}')
    return c['id']


def post_buffer(p, service, due):
    meta = {'tiktok': {'tiktok': {'title': p['title'].split(' | ')[0][:90], 'isAiGenerated': True}},
            'instagram': {'instagram': {'type': 'reel', 'shouldShareToFeed': True}},
            'facebook': {'facebook': {'type': 'reel'}}}[service]
    v = {'channelId': buffer_channel(service), 'text': p['caption'], 'assets': [{'video': {'url': BASE + f"{p['id']}_b.mp4", 'metadata': {'thumbnailOffset': 100}}}],
         'mode': 'customScheduled', 'dueAt': due.astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z'), 'schedulingType': 'automatic',
         'needsApproval': False, 'aiAssisted': False, 'metadata': meta}
    r = T.gql(T.MUT, {'i': v})['createPost']
    if r['__typename'] != 'PostActionSuccess': raise RuntimeError(r.get('message'))
    return {'state': 'queued', 'post': r['post']['id'], 'dueAt': r['post']['dueAt']}


def fetch(name, dest):
    with requests.get(BASE + name, stream=True, timeout=120) as r:
        r.raise_for_status()
        with open(dest, 'wb') as f:
            for ch in r.iter_content(1 << 20): f.write(ch)
    return dest


def post_youtube(p, due, tok, tmp):
    f = local(p['id'], 'mp4') or fetch(f"{p['id']}.mp4", os.path.join(tmp, p['id'] + '.mp4'))
    it = {'title': p['title'], 'description': p['description'], 'tags': p['tags'], 'file': f, 'publish_at': due.isoformat(timespec='seconds')}
    res = Y.upload(it, tok)
    return {'state': 'uploaded', **res}


def thumb_youtube(p, s, tok, tmp):
    th = local(p['id'], 'jpg') or fetch(f"{p['id']}.jpg", os.path.join(tmp, p['id'] + '.jpg'))
    Y.set_thumb(tok, s['id'], th); s['thumb'] = True


def done(s):
    return s.get('state') in ('queued', 'uploaded')


def cmd_status(a):
    parts, st = load()
    for p in parts:
        s = st.get(p['id'], {})
        print(f"{p['id']:16} T{p['group']:02d}.{p['part']} " + ' '.join(f"{k[:2]}={'ok' if done(s.get(k, {})) else ('ERR' if s.get(k) else '-')}" for k in PLATFORMS) + f"  {p['title'][:50]}")


def cmd_run(a):
    parts, st = load(); today = dt.datetime.now(VN).date().isoformat()
    groups = sorted({p['group'] for p in parts})
    plats = a.platforms
    def complete(g): return all(done(st.get(p['id'], {}).get(k, {})) for p in parts if p['group'] == g for k in plats)
    pending = [g for g in groups if not complete(g)]
    if not pending: print('Đã đăng hết cả loạt.'); return
    g = pending[0]; days = st.setdefault('_days', {})
    started_today = [x for x, d in days.items() if d == today and x != str(g)]
    if str(g) not in days and started_today and not a.force:
        print(f'Hôm nay ({today}) đã bắt đầu trận {started_today}; chờ ngày mai để đăng trận {g}.'); return
    days.setdefault(str(g), today)
    mine = [p for p in parts if p['group'] == g]
    print(f"Trận {g:02d}: {len(mine)} phần; nền tảng: {', '.join(plats)}; {'GỬI THẬT' if a.go else 'CHẠY THỬ'}")
    tok = None; tmp = tempfile.mkdtemp(prefix='hist_')
    if a.go:
        if 'youtube' in plats: tok = Y.token(); Y.check_channel(tok)
        for p in mine:
            if any(k != 'youtube' for k in plats) and not media_ok(p['id']): sys.exit(f"Chưa tải media {p['id']} lên Release hist-media (chạy `media --go` ở máy có output/)")
    prev = None
    for p in mine:
        due = slots(p, prev); prev = due; s = st.setdefault(p['id'], {})
        for k in plats:
            if done(s.get(k, {})): continue
            print(f"  {p['id']:16} {k:9} hẹn {due.strftime('%d/%m %H:%M')}  {p['title'][:60]}")
            if not a.go: continue
            try:
                s[k] = post_youtube(p, due, tok, tmp) if k == 'youtube' else post_buffer(p, k, due)
                print('    OK', s[k].get('url') or s[k].get('post'))
            except Exception as e:  # noqa
                s[k] = {'state': 'error', 'error': str(e)[:300]}; print('    LỖI:', e)
            T.jsave(STATE, st); time.sleep(1)
    if a.go and tok:  # ảnh bìa YouTube đặt SAU khi YouTube xử lý xong
        for p in mine:
            y = st.get(p['id'], {}).get('youtube', {})
            if y.get('state') == 'uploaded' and not y.get('thumb'):
                try: thumb_youtube(p, y, tok, tmp); print('  ảnh bìa', p['id'], 'OK')
                except Exception as e: y['thumb_error'] = str(e)[:200]; print('  ảnh bìa LỖI:', e)
                T.jsave(STATE, st)
    if not a.go: print('\n(chạy thử: chưa gửi gì. Thêm --go để gửi thật.)')
    if a.go and not complete(g): sys.exit(1)  # để workflow báo đỏ khi còn phần lỗi; lần chạy sau tự làm tiếp


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sp = p.add_subparsers(required=True)
    sp.add_parser('plan').set_defaults(f=cmd_plan); sp.add_parser('status').set_defaults(f=cmd_status)
    m = sp.add_parser('media'); m.add_argument('--ep'); m.add_argument('--go', action='store_true'); m.set_defaults(f=cmd_media)
    r = sp.add_parser('run'); r.add_argument('--platforms', nargs='+', choices=PLATFORMS, default=PLATFORMS); r.add_argument('--force', action='store_true')
    r.add_argument('--go', action='store_true'); r.set_defaults(f=cmd_run)
    a = p.parse_args(); a.f(a)


if __name__ == '__main__':
    main()
