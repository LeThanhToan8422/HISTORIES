"""Theo dõi hàng đợi Buffer (Facebook + TikTok): slot nào trống thì đẩy video kế tiếp lên; đăng hết thì dừng.
  python -X utf8 studio/tools/publish_refill.py once [--dry]       # kiểm tra 1 lần
  python -X utf8 studio/tools/publish_refill.py watch [--minutes 10]  # lặp đến khi xong (thoát 0 = hết video, 1 = có lỗi)
Chỉ đẩy video đã có trong state; mỗi kênh tối đa 10 bài chờ (gói free). Thumbnail luôn được chèn (xem HISTORIES_RULES.md).
"""
import argparse, datetime as dt, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import publish_tiktok as T, publish_facebook as F

MAXQ = 10
PLAT = {'facebook': (F, F.STATE), 'tiktok': (T, T.STATE)}


def pending(org, service):
    cid = [c['id'] for c in T.gql('query($o:OrganizationId!){ channels(input:{organizationId:$o}){ id service } }', {'o': org})['channels'] if c['service'] == service]
    r = T.gql('query($o:OrganizationId!,$c:[ChannelId!]){ posts(first:100,input:{organizationId:$o,filter:{channelIds:$c,status:[scheduled,sending]},sort:[{field:dueAt,direction:asc}]}){ edges{ node{ dueAt } } } }', {'o': org, 'c': cid})
    return [e['node']['dueAt'] for e in r['posts']['edges']]


def once(dry):
    org = T.gql('{ account { organizations { id } } }')['account']['organizations'][0]['id']
    left, err = 0, False
    for name, (mod, state) in PLAT.items():
        st = T.jload(state, {})
        todo = [e for e in T.episodes() if st.get(e, {}).get('state') != 'queued']
        due = pending(org, name); free = MAXQ - len(due)
        print(f'[{name}] chờ trên Buffer: {len(due)}, trống: {free}, chưa xếp: {len(todo)}')
        left += len(todo) + len(due)
        if not todo or free <= 0: continue
        start = dt.datetime.now().astimezone() + dt.timedelta(minutes=10)
        if due: start = max(start, dt.datetime.fromisoformat(due[-1].replace('Z', '+00:00')).astimezone() + dt.timedelta(minutes=15))
        a = argparse.Namespace(ep=None, limit=free, start=start.isoformat(timespec='minutes'), per_day=2, every=15, go=not dry)
        mod.cmd_run(a)
        err |= any(v.get('state') == 'error' for v in T.jload(state, {}).values())
    return left, err


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sp = p.add_subparsers(required=True)
    o = sp.add_parser('once'); o.add_argument('--dry', action='store_true')
    w = sp.add_parser('watch'); w.add_argument('--minutes', type=int, default=10)
    a = p.parse_args()
    if a.__dict__.get('minutes') is None:
        once(a.dry); return
    while True:
        left, err = once(False)
        if err: sys.exit('LỖI khi đẩy bài, dừng theo dõi (xem publish/*_state.json)')
        if left == 0: print('ĐÃ ĐĂNG HẾT, dừng theo dõi.'); return
        print(dt.datetime.now().strftime('%H:%M'), f'còn {left} việc, kiểm tra lại sau {a.minutes} phút', flush=True); time.sleep(a.minutes * 60)


if __name__ == '__main__':
    main()
