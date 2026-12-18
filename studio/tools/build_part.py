"""Dựng một phần video từ wav đã có: timeline -> sfx -> render khung -> mux thân -> attach intro/outro -> kiểm tra.
  python -X utf8 studio/tools/build_part.py <ep> [PORT]      (chạy từ gốc repo; Node 22 tự tìm)
Ra: output/<ep>/<ep>.mp4. Xóa build/<ep>/frames cũ nếu timeline đổi độ dài (script tự xóa khi số khung lệch)."""
import subprocess, sys, os, json, glob, re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
import imageio_ffmpeg
FF = imageio_ffmpeg.get_ffmpeg_exe()
NODE = 'C:/Users/as/AppData/Local/nvm/v22.22.2/node.exe'
ep = sys.argv[1]; port = sys.argv[2] if len(sys.argv) > 2 else '8150'
def run(*a, **k): subprocess.check_call(list(a), **k)
run(sys.executable, '-X', 'utf8', 'studio/tools/timeline_ep.py', ep)
run(sys.executable, '-X', 'utf8', 'studio/tools/sfx_ep.py', ep)
total = json.load(open(f'build/{ep}/timeline.json'))['total']
need = int(-(-total * 30 // 1))
fr = glob.glob(f'build/{ep}/frames/f*.jpg')
if fr and abs(len(fr) - need) > 2:
    print('stale frames', len(fr), 'vs', need, '-> delete')
    for f in fr: os.remove(f)
env = dict(os.environ, PORT=port)
run(NODE, 'studio/tools/render_ep.mjs', ep, 'frames', os.environ.get('WORKERS', '10'), env=env)
n = len(glob.glob(f'build/{ep}/frames/f*.jpg')); assert n >= need - 1, (n, need)
body = f'build/{ep}/body.mp4'
fc = '[1:a]volume=1.0[v];[2:a]volume=0.55[s];[v][s]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95,aresample=48000[a]'
run(FF, '-y', '-loglevel', 'error', '-framerate', '30', '-i', f'build/{ep}/frames/f%06d.jpg', '-i', f'build/{ep}/voice.wav', '-i', f'build/{ep}/sfx.wav', '-filter_complex', fc,
    '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-ac', '1', '-shortest', body)
os.makedirs(f'output/{ep}', exist_ok=True); out = f'output/{ep}/{ep}.mp4'
run(sys.executable, '-X', 'utf8', 'studio/tools/attach_hist.py', ep, body, out)
p = subprocess.run([FF, '-i', out, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
dur = re.search(r'Duration: (\d+):(\d+):([\d.]+)', p); d = int(dur[1]) * 3600 + int(dur[2]) * 60 + float(dur[3])
mx = re.search(r'max_volume: (-?[\d.]+) dB', p)
print(f'RESULT {ep} duration {int(d // 60)}:{d % 60:04.1f} max {mx[1] if mx else "?"} dB', 'OK' if 135 <= d <= 180 else 'LENGTH OUT OF RANGE')
# thumbnail (mandatory for every post)
tp = str(int(port) + 500)
try:
    subprocess.check_call([NODE, 'studio/tools/make_thumbs_h.mjs', ep], env=dict(os.environ, PORT=tp))
    print('THUMB', ep, 'OK' if os.path.exists(f'output/{ep}/thumbnail_v.jpg') else 'MISSING')
except Exception as e:
    print('THUMB', ep, 'FAILED', e)
