// Rendert szene.html Bild für Bild. Aufruf:
//   node render.js vorschau 0 0.5 1 …   → PNG-Standbilder in build/
//   node render.js video                → build/video_stumm.mp4
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const D = __dirname;
const words = JSON.parse(fs.readFileSync(path.join(D, 'build/woerter.json'), 'utf8'));
const END = +(words[words.length - 1][2] + 1.5).toFixed(2);
const FPS = 30;

(async () => {
  const mode = process.argv[2];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(D, 'szene.html'));
  await p.evaluate(async ([w, e]) => {
    await document.fonts.load('800 80px Inter'); await document.fonts.load('900 80px Inter'); await document.fonts.load('700 56px Inter'); await document.fonts.load('500 28px Inter');
    init(w, e);
  }, [words, END]);
  const CUTS = await p.evaluate(() => (typeof CUTS !== 'undefined' ? CUTS : []));
  fs.writeFileSync(path.join(D, 'build/cuts.json'), JSON.stringify(CUTS));
  const OUT = +(END - CUTS.reduce((s, [a, b]) => s + b - a, 0)).toFixed(2);
  const shot = (t) => p.evaluate((t) => { draw(typeof srcT === 'function' ? srcT(t) : t); return document.getElementById('c').toDataURL('image/png').split(',')[1]; }, t);
  if (mode === 'vorschau') {
    for (const ts of process.argv.slice(3)) fs.writeFileSync(path.join(D, `build/v_${(+ts).toFixed(2)}.png`), Buffer.from(await shot(+ts), 'base64'));
  } else {
    const n = Math.round(OUT * FPS);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-tune', 'animation', '-pix_fmt', 'yuv420p', path.join(D, 'build/video_stumm.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < n; i++) {
      const buf = Buffer.from(await shot(i / FPS), 'base64');
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if (i % 150 === 0) console.log('Bild', i, '/', n);
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r));
    console.log('fertig', OUT);
  }
  await b.close();
})();
