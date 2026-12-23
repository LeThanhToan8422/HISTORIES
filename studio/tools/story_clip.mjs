// usage: node studio/tools/story_clip.mjs <sampleIdx> <seconds> <fps> <outdir>  — xuất chuỗi khung PNG (nửa kích thước) của cảnh mẫu để ghép mp4 duyệt chuyển động
import http from 'http'; import fs from 'fs'; import path from 'path'; import puppeteer from 'puppeteer-core';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/^\//, '')); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': mime[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); }).listen(+(process.env.PORT || 8231));
const [idx, secs, fps, out] = [+process.argv[2], +process.argv[3], +process.argv[4], process.argv[5]]; fs.mkdirSync(out, { recursive: true });
const br = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await br.newPage(); await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 0.5 });
page.on('pageerror', e => console.log('pageerror', e.message));
await page.goto(`http://127.0.0.1:${process.env.PORT || 8231}/studio/engine/storytest.html?i=${idx}&clip=1`); await page.waitForFunction('window.READY === true');
const n = Math.round(secs * fps);
for (let f = 0; f < n; f++) { await page.evaluate((i, t) => window.draw(i, t), idx, f / fps); await page.screenshot({ path: path.join(out, String(f).padStart(4, '0') + '.png') }); }
await br.close(); srv.close(); console.log('frames', n);
