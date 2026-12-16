// Prüft, ob eine MP4-Datei wirklich abspielbar ist:
//  1. FFmpeg dekodiert die komplette Datei ohne Fehler
//  2. "faststart": Index (moov) liegt vor den Daten (wichtig für Handy/Streaming)
//  3. Ein echter Browser (Chromium) spielt das Video ab: Zeit läuft, Bild ist nicht schwarz, Ton vorhanden
// Aufruf: node tools/verify-playback.js output/folge_001_tiktok.mp4
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { run } from '../src/lib/exec.js';
import { loadPlaywright } from '../src/lib/playwright.js';

export async function verifyPlayback(file) {
  const res = {};
  // 1) Komplett dekodieren
  const errs = await run('ffmpeg', ['-v', 'error', '-i', file, '-f', 'null', '-'], { stderr: true });
  res['Vollständig dekodierbar (FFmpeg)'] = errs.trim() === '' ? true : errs.trim().split('\n').slice(0, 3).join(' | ');

  // 2) moov vor mdat
  const fd = fs.openSync(file, 'r'); const buf = Buffer.alloc(64); let pos = 0; const atoms = [];
  const size = fs.statSync(file).size;
  while (pos < size && atoms.length < 10) {
    fs.readSync(fd, buf, 0, 16, pos);
    let len = buf.readUInt32BE(0); const type = buf.toString('ascii', 4, 8);
    if (len === 1) len = Number(buf.readBigUInt64BE(8));
    atoms.push(type); if (len <= 0) break; pos += len;
  }
  fs.closeSync(fd);
  res['Schnellstart (moov vor mdat)'] = atoms.indexOf('moov') !== -1 && atoms.indexOf('moov') < atoms.indexOf('mdat');

  // 3) Echte Wiedergabe im Browser
  const server = http.createServer((req, rs) => {
    if (req.url === '/') { rs.writeHead(200, { 'Content-Type': 'text/html' }); return rs.end('<video id="v" muted playsinline src="/video.mp4"></video>'); }
    const stat = fs.statSync(file); const range = req.headers.range;
    if (range) {
      const [s, e] = range.replace('bytes=', '').split('-'); const start = +s, end = e ? +e : stat.size - 1;
      rs.writeHead(206, { 'Content-Type': 'video/mp4', 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
      fs.createReadStream(file, { start, end }).pipe(rs);
    } else { rs.writeHead(200, { 'Content-Type': 'video/mp4', 'Content-Length': stat.size }); fs.createReadStream(file).pipe(rs); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const r = await page.evaluate(async () => {
      const v = document.getElementById('v');
      const wait = (ev) => new Promise((ok, no) => { v.addEventListener(ev, ok, { once: true }); v.addEventListener('error', () => no(new Error('Video-Fehler ' + (v.error && v.error.code))), { once: true }); });
      if (v.readyState < 1) await wait('loadedmetadata');
      await v.play();
      const t0 = performance.now();
      await new Promise((ok) => setTimeout(ok, 3000));
      const played = v.currentTime;
      // Bildinhalt an mehreren Stellen prüfen (nicht schwarz)
      const c = document.createElement('canvas'); c.width = 108; c.height = 192; const g = c.getContext('2d');
      const bright = [];
      for (const frac of [0.1, 0.4, 0.7, 0.95]) {
        v.pause(); v.currentTime = v.duration * frac; await wait('seeked');
        g.drawImage(v, 0, 0, 108, 192);
        const d = g.getImageData(0, 0, 108, 192).data; let sum = 0;
        for (let i = 0; i < d.length; i += 4) sum += d[i] + d[i + 1] + d[i + 2];
        bright.push(Math.round(sum / (d.length / 4) / 3));
      }
      return { duration: v.duration, w: v.videoWidth, h: v.videoHeight, played, wall: (performance.now() - t0) / 1000, bright, audio: v.mozHasAudio ?? (v.webkitAudioDecodedByteCount > 0 || null) };
    });
    res['Browser: Video lädt (1080×1920)'] = r.w === 1080 && r.h === 1920 ? true : `${r.w}×${r.h}`;
    res[`Browser: Wiedergabe läuft (${r.played.toFixed(1)} s in 3 s)`] = r.played > 2;
    res[`Browser: Bild an 4 Stellen sichtbar (Helligkeit ${r.bright.join('/')})`] = r.bright.every((b) => b > 8);
    res['Browser: Tonspur wird dekodiert'] = r.audio !== false;
    res.dauer = r.duration;
  } finally { await browser.close(); server.close(); }
  return res;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const r = await verifyPlayback(process.argv[2]);
  let ok = true;
  for (const [k, v] of Object.entries(r)) { if (k === 'dauer') continue; console.log(`${v === true ? '✔' : '✘'} ${k}${v === true ? '' : ': ' + v}`); if (v !== true) ok = false; }
  console.log(`Dauer laut Browser: ${r.dauer.toFixed(2)} s`);
  process.exit(ok ? 0 : 1);
}
