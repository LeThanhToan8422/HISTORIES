// usage: node studio/tools/shot.mjs <url-path> <out.png> [w h]  — chụp một trang trong repo (dùng để duyệt hình)
import http from 'http'; import fs from 'fs'; import path from 'path'; import puppeteer from 'puppeteer-core';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../..');
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/^\//, '')); fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': mime[path.extname(p)] || 'application/octet-stream' }); r.end(d); }); }).listen(+(process.env.PORT || 8195));
const br = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });
const page = await br.newPage(); await page.setViewport({ width: +(process.argv[4] || 1080), height: +(process.argv[5] || 1920) });
page.on('pageerror', e => console.log('pageerror', e.message)); page.on('console', m => { if (m.type() === 'error') console.log('console', m.text()); });
await page.goto(`http://127.0.0.1:${process.env.PORT || 8195}/${process.argv[2].replace(/^\//, "")}`); await page.waitForFunction('window.READY === true', { timeout: 20000 });
await page.screenshot({ path: process.argv[3] }); await br.close(); srv.close();
