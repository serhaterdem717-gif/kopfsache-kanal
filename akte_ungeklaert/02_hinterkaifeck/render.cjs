// AI=<Arbeitsordner> node render.cjs vorschau 0 1.5 …  |  node render.cjs video [von bis]
const { chromium } = require('playwright'), { spawn, execFileSync } = require('child_process'), fs = require('fs'), A = process.env.AI, FPS = 30, N = 4;
const Z = JSON.parse(fs.readFileSync(A + '/zeiten.json')), K = JSON.parse(fs.readFileSync(A + '/karte.json'));
(async () => {
  const b = await chromium.launch(), seite = async () => { const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('FEHLER', e.message)); await p.goto('file://' + __dirname + '/szene.html'); await p.evaluate(async ([w, e, k]) => { await document.fonts.load('80px Oswald'); await document.fonts.load('80px Elite'); init(w, e, k); }, [Z.woerter, Z.ende, K]); return p; };
  const bild = (p, t) => p.evaluate(t => { draw(t); return document.getElementById('c').toDataURL('image/jpeg', .96).split(',')[1]; }, t).then(s => Buffer.from(s, 'base64'));
  if (process.argv[2] === 'plan') { const p = await seite(); console.log(await p.evaluate(() => SZ.map((s, i) => s.von.toFixed(2) + ' ' + PLAN[i][0]).join('\n'))); }
  else if (process.argv[2] === 'vorschau') { const p = await seite(); fs.mkdirSync(A + '/vor', { recursive: true }); for (const t of process.argv.slice(3)) fs.writeFileSync(`${A}/vor/${(+t).toFixed(2).padStart(6, '0')}.jpg`, await bild(p, +t)); }
  else { const n = Math.round(Z.ende * FPS), v = Math.round((+process.argv[3] || 0) * FPS), e = process.argv[4] ? Math.round(process.argv[4] * FPS) : n; fs.mkdirSync(A + '/teile', { recursive: true });
    await Promise.all([...Array(N)].map(async (_, k) => { const p = await seite(), a = v + Math.floor((e - v) * k / N), z = v + Math.floor((e - v) * (k + 1) / N), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '' + FPS, '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-threads', '1', `${A}/teile/${k}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let i = a; i < z; i++) if (!ff.stdin.write(await bild(p, i / FPS))) await new Promise(r => ff.stdin.once('drain', r)); ff.stdin.end(); await new Promise(r => ff.on('close', r)); }));
    fs.writeFileSync(A + '/teile/l.txt', [...Array(N)].map((_, k) => `file '${k}.mp4'\n`).join('')); execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', A + '/teile/l.txt', '-c', 'copy', A + '/stumm.mp4']); console.log('fertig', e - v, 'Bilder'); }
  await b.close();
})();
