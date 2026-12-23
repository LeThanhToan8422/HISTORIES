"""Ghép intro + video + outro kênh MỘT PHÚT SỬ VIỆT.
  python studio/tools/attach_hist.py <ep> <video_in.mp4> <video_out.mp4>
Cần: build/hintro, build/houtro đã có frames/, voice.wav, sfx.wav (render_ep.mjs + sfx_ep.py). Xem docs/VIDEO_PLAYBOOK.md."""
import subprocess, sys, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
import imageio_ffmpeg
PFX = os.environ.get('BRAND_PFX', 'h')  # 'h' = loạt trận đánh, 'f' = loạt nhân vật (fintro/foutro)
FF = imageio_ffmpeg.get_ffmpeg_exe()
def clip(ep, out):
    fc = '[1:a]volume=1.0[v];[2:a]volume=0.55[s];[v][s]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95,aresample=48000[a]'
    subprocess.check_call([FF, '-y', '-loglevel', 'error', '-framerate', '30', '-i', f'build/{ep}/frames/f%06d.jpg', '-i', f'build/{ep}/voice.wav', '-i', f'build/{ep}/sfx.wav',
        '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-ac', '1', '-shortest', out])
if __name__ == '__main__':
    src, dst = sys.argv[2], sys.argv[3]
    os.makedirs(f'build/{PFX}brand', exist_ok=True)
    clip(f'{PFX}intro', f'build/{PFX}brand/intro.mp4'); clip(f'{PFX}outro', f'build/{PFX}brand/outro.mp4')
    fc = ''.join(f'[{i}:v]fps=30,format=yuv420p[v{i}];[{i}:a]aresample=48000,aformat=channel_layouts=mono[a{i}];' for i in range(3)) + '[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[v][a]'
    subprocess.check_call([FF, '-y', '-loglevel', 'error', '-i', f'build/{PFX}brand/intro.mp4', '-i', src, '-i', f'build/{PFX}brand/outro.mp4', '-filter_complex', fc, '-map', '[v]', '-map', '[a]',
        '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', dst])
    print('ok', dst)
