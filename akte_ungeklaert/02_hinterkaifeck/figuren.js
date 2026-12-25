// Bausteine: Strichmensch mit Lauf-Zyklus, Schiff, Meer, Requisiten. Alles Canvas, 1080x1920.
const W = 1080, H = 1920, WH = '#f3f1ea', GOLD = '#f0b94f', RED = '#ff4a45', INK = '#0a0f18', SEE = ['#1b3049', '#13243a', '#0c192a'], HOLZ = '#5b4030', HOLZ2 = '#3b2a22';
let X, T = 0;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ez = x => { x = cl(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k, sin = Math.sin, cos = Math.cos, PI = Math.PI;
const back = x => { x = cl(x); const c = 1.9; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
const rnd = i => { const v = sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
function pen(c = WH, w = 8) { X.strokeStyle = c; X.lineWidth = w; X.lineCap = X.lineJoin = 'round'; }
function li(...p) { X.beginPath(); X.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) X.lineTo(p[i], p[i + 1]); X.stroke(); }
function poly(p, f, s, w = 5) { X.beginPath(); X.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) X.lineTo(p[i], p[i + 1]); X.closePath(); if (f) { X.fillStyle = f; X.fill(); } if (s) { pen(s, w); X.stroke(); } }
function ci(x, y, r, f, s, w = 5) { X.beginPath(); X.arc(x, y, Math.max(0, r), 0, 7); if (f) { X.fillStyle = f; X.fill(); } if (s) { pen(s, w); X.stroke(); } }
function rr(x, y, w, h, r, f, s, lw = 5) { X.beginPath(); X.roundRect(x, y, w, h, r); if (f) { X.fillStyle = f; X.fill(); } if (s) { pen(s, lw); X.stroke(); } }
function at(x, y, s, r, fn, a = 1) { X.save(); X.translate(x, y); X.rotate(r); X.scale(s, Math.abs(s)); X.globalAlpha *= cl(a); fn(); X.restore(); }
function glow(x, y, r, c = '240,185,79', a = .5) { const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(.35, `rgba(${c},${a * .38})`); g.addColorStop(1, `rgba(${c},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }
function tx(s, x, y, g, c = WH, f = 'Oswald', al = 'center', out = 0) { X.font = `${g}px ${f}`; X.textAlign = al; X.textBaseline = 'middle'; if (out) { X.lineJoin = 'round'; X.strokeStyle = 'rgba(4,7,12,.92)'; X.lineWidth = out; X.strokeText(s, x, y); } X.fillStyle = c; X.fillText(s, x, y); }

// Strichmensch. x,y = Bodenpunkt. o: s Größe, dir 1/-1, ph Laufphase (null = steht), arm [[oben,unten],[oben,unten]] in Rad (0 = hängt, + = nach vorn)
function man(x, y, o = {}) {
  const { s = 1, dir = 1, ph = null, arm, hut, bart, kleid, kind, mund = 0, a = 1, lean = 0, blick = 1, col = WH, hock = 0, halt, augen = 1 } = o, L = 55, ge = (px, py, w, l) => [px + sin(w) * l, py + cos(w) * l];
  at(x, y, s, 0, () => { X.scale(dir, 1);
    const leg = f => { if (ph === null) return [f ? .13 + hock : -.13 + hock * .7, f ? -.0 - hock * 1.2 : -.02 - hock * 1.5]; const q = ph + (f ? 0 : PI), th = .52 * sin(q); return [th, th - .12 - .85 * Math.max(0, cos(q))]; };
    const B = [leg(0), leg(1)].map(([p, q]) => { const k = ge(0, 0, p, L), f = ge(k[0], k[1], q, L); return [k, f]; }), hy = -Math.max(B[0][1][1], B[1][1][1]) - 5, atm = ph === null ? sin(T * 2.2 + x) * 1.6 : 0;
    const nx = sin(lean) * 95, ny = hy - cos(lean) * 95 + atm, kx = nx + sin(lean) * 40, ky = ny - 46;
    pen(col, 13);
    const arms = i => { let w = arm && arm[i]; if (!w) { const q = ph === null ? 0 : ph + (i ? 0 : PI); w = ph === null ? [i ? .2 : -.2, i ? .35 : -.05] : [.55 * sin(q + PI), .55 * sin(q + PI) + .5]; } const e = ge(nx, ny + 14, w[0] + lean, 46), h = ge(e[0], e[1], w[1] + lean, 46); li(nx, ny + 14, e[0], e[1], h[0], h[1]); return h; };
    const h0 = arms(0);
    for (const b of B) { if (kleid) li(b[1][0] * .7, -26, b[1][0] * .7, -6, b[1][0] * .7 + 14, -5); else li(0, hy, b[0][0], hy + b[0][1], b[1][0], hy + b[1][1], b[1][0] + 15, hy + b[1][1]); }
    if (kleid) { const w = ph === null ? sin(T * 2) * 3 : sin(ph * 2) * 7; poly([nx - 9, ny + 4, nx + 9, ny + 4, 20, hy - 12, 58 + w, -24, -58 + w, -24, -20, hy - 12], col, INK, 3); }
    else li(0, hy, nx, ny);
    if (kind) {} ci(kx, ky, 41, col, INK, 4);
    if (kleid && !kind) { ci(kx - 34, ky - 24, 19, col, INK, 4); }
    if (kind) { pen(col, 7); li(kx - 34, ky - 16, kx - 58, ky - 2); li(kx - 34, ky - 16, kx - 54, ky - 30); }
    const bl = (T * .37 + x * .013) % 1 < .035 ? .15 : 1; X.fillStyle = INK;
    if (augen) for (const e of [4, 24]) { X.beginPath(); X.ellipse(kx + e * blick, ky - 5, 4.6, 7.5 * bl, 0, 0, 7); X.fill(); }
    pen(INK, 4); X.beginPath(); if (mund === 'o') { X.ellipse(kx + 14 * blick, ky + 17, 6, 8, 0, 0, 7); X.fill(); } else { X.moveTo(kx + 4 * blick, ky + 17); X.quadraticCurveTo(kx + 14 * blick, ky + 17 + mund * 9, kx + 25 * blick, ky + 17); X.stroke(); }
    if (bart) { X.fillStyle = '#6d5844'; X.beginPath(); X.moveTo(kx - 24, ky + 4); X.quadraticCurveTo(kx - 26, ky + 62, kx + 12, ky + 60); X.quadraticCurveTo(kx + 44, ky + 50, kx + 39, ky + 6); X.quadraticCurveTo(kx + 14, ky + 20, kx - 24, ky + 4); X.fill(); pen(INK, 4); li(kx + 6, ky + 27, kx + 24, ky + 27); }
    if (hut === 'kapitaen') { poly([kx - 42, ky - 20, kx - 48, ky - 50, kx + 40, ky - 56, kx + 40, ky - 22], '#22344e', WH, 4); li(kx + 26, ky - 20, kx + 60, ky - 15); ci(kx + 14, ky - 38, 6, GOLD); }
    else if (hut === 'mutze') { X.beginPath(); X.arc(kx, ky - 12, 43, PI * 1.02, PI * 1.98); X.closePath(); X.fillStyle = o.hc || '#b0443e'; X.fill(); pen(INK, 4); X.stroke(); rr(kx - 45, ky - 23, 90, 13, 6, o.hc || '#b0443e', INK, 3); }
    pen(col, 13); const h1 = arms(1); if (halt) halt(h1, h0, [kx, ky]);
  }, a);
}
const lauf = (x, s = 1) => x / (232 * s) * 2 * PI; // Phase aus Strecke: Füße rutschen nicht
function laterne(x, y, s = 1, g = 1) { const f = 1 + .06 * sin(T * 17) + .05 * sin(T * 29); X.save(); X.globalCompositeOperation = 'lighter'; glow(x, y + 32 * s, 330 * s * f * g, '240,170,70', .42); X.restore(); at(x, y, s, sin(T * 3) * .08, () => { pen(WH, 4); li(0, 0, 0, 10); rr(-15, 10, 30, 42, 6, GOLD, WH, 4); ci(0, 32, 7 * f, '#fff6d8'); }); }
function fass(x, y, s = 1, o = {}) { at(x, y, s, o.r || 0, () => { X.beginPath(); X.moveTo(-42, -60); X.quadraticCurveTo(-62, 0, -42, 60); X.lineTo(42, 60); X.quadraticCurveTo(62, 0, 42, -60); X.closePath(); if (o.leer) { X.setLineDash([12, 12]); pen(RED, 5); X.stroke(); X.setLineDash([]); } else { X.fillStyle = HOLZ; X.fill(); pen(WH, 5); X.stroke(); pen('#241a16', 4); li(-15, -58, -20, 0, -15, 58); li(15, -58, 20, 0, 15, 58); pen(WH, 5); li(-51, -28, 51, -28); li(-51, 28, 51, 28); } }, o.a ?? 1); }
function rad(x, y, s, r) { at(x, y, s, r, () => { pen(WH, 9); for (let i = 0; i < 8; i++) { const a = i * PI / 4; li(0, 0, cos(a) * 178, sin(a) * 178); } ci(0, 0, 130, null, HOLZ, 26); ci(0, 0, 144, null, WH, 6); ci(0, 0, 116, null, WH, 6); ci(0, 0, 30, GOLD, WH, 6); }); }

// Schiff (Brigantine, Bug rechts). Nullpunkt = Deckmitte
function segel(p, bx, by, riss) { X.beginPath(); X.moveTo(p[0], p[1]); X.lineTo(p[2], p[3]); X.quadraticCurveTo(p[2] + bx, (p[3] + p[5]) / 2, p[4], p[5]); if (riss) { for (let i = 1; i < 7; i++) X.lineTo(mix(p[4], p[6], i / 7), mix(p[5], p[7], i / 7) - (i % 2 ? 38 : 4) * riss + sin(T * 7 + i) * 4); X.lineTo(p[6], p[7]); } else X.quadraticCurveTo((p[4] + p[6]) / 2, (p[5] + p[7]) / 2 + by, p[6], p[7]); X.quadraticCurveTo(p[0] + bx, (p[1] + p[7]) / 2, p[0], p[1]); X.fillStyle = '#d9d2c0'; X.fill(); pen(INK, 4); X.stroke(); }
function schiff(x, y, s, r = 0, o = {}) {
  const b = 16 + 7 * sin(T * 1.6), ri = o.riss || 0, sil = o.sil;
  at(x, y, s, r, () => {
    pen(WH, 4); X.globalAlpha *= .55; li(120, -560, 535, -92); li(-130, -530, 120, -380); li(-130, -530, -390, -20); li(120, -560, -20, 0); li(120, -400, 210, 0); X.globalAlpha /= .55;
    pen(HOLZ, 15); li(120, 0, 120, -560); li(-130, 0, -130, -535); pen(HOLZ, 13); li(370, -15, 545, -95);
    pen(HOLZ, 9); li(-130, -52, -410, -40); li(-130, -330, -330, -415);
    if (o.segel !== 0) { segel([-138, -318, -325, -402, -400, -52, -138, -62], 10, 8, ri); if (!ri) segel([-20, -330, -10, -335, 95, -60, -110, -60], 6, 6);
      segel([160, -470, 165, -475, 515, -92, 215, -60], 14, 10, ri * .6);
      if (!ri) segel([55, -540, 185, -540, 205, -425, 35, -425], b, 14); segel([35, -412, 205, -412, 228, -250, 12, -250], b, 16, ri); if (!ri) segel([12, -238, 228, -238, 245, -70, -5, -70], b, 16); }
    pen(HOLZ, 9); li(45, -544, 195, -544); li(22, -418, 218, -418); li(0, -244, 240, -244);
    if (o.an) o.an();
    X.beginPath(); X.moveTo(-395, -34); X.quadraticCurveTo(0, 22, 395, -40); X.quadraticCurveTo(350, 90, 285, 150); X.lineTo(-345, 150); X.quadraticCurveTo(-385, 60, -395, -34); X.closePath(); X.fillStyle = '#16202e'; X.fill(); pen(WH, 7); X.stroke();
    pen(GOLD, 4); X.beginPath(); X.moveTo(-388, 6); X.quadraticCurveTo(0, 56, 376, 0); X.stroke();
    if (o.name) { X.save(); X.rotate(-.01); tx('MARY CELESTE', -130, 84, 58, WH, 'Elite'); X.restore(); }
  }, o.a ?? 1);
}
function wellenY(x, i, amp) { return sin(x * .006 + T * (1.1 + i * .25) + i * 2.1) * amp + sin(x * .0137 - T * (.8 + i * .2) + i) * amp * .45; }
function meer(y, amp = 14, von = 0, bis = 3) { for (let i = von; i < bis; i++) { const y0 = y + i * 78; X.beginPath(); X.moveTo(-40, H + 40); for (let x = -40; x <= W + 40; x += 20) X.lineTo(x, y0 + wellenY(x, i, amp * (1 + i * .35))); X.lineTo(W + 40, H + 40); X.closePath(); X.fillStyle = SEE[i]; X.fill(); X.save(); X.globalAlpha *= .6 - i * .14; pen(WH, 4); X.beginPath(); for (let x = -40; x <= W + 40; x += 20) X.lineTo(x, y0 + wellenY(x, i, amp * (1 + i * .35))); X.stroke(); X.restore(); } }
function himmel(o = {}) { const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.a || '#060a14'); g.addColorStop(.62, o.b || '#1a2c44'); g.addColorStop(1, o.c || '#0a1220'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);
  if (o.sterne !== 0) for (let i = 0; i < 70; i++) { X.globalAlpha = .25 + .5 * rnd(i + 3) * (.6 + .4 * sin(T * 2 + i)); ci(rnd(i) * W, rnd(i + 99) * 900, 1.5 + 2 * rnd(i + 7), WH); } X.globalAlpha = 1;
  if (o.mond) { const [mx, my, r] = o.mond; X.save(); X.globalCompositeOperation = 'lighter'; glow(mx, my, r * 4.5, '170,195,225', .4); X.restore(); ci(mx, my, r, '#e9e6d8'); X.globalAlpha = .12; ci(mx - r * .3, my - r * .2, r * .2, INK); ci(mx + r * .35, my + r * .25, r * .28, INK); X.globalAlpha = 1; } }
function nebel(a = .3, y = 1000, h = 420) { for (let i = 0; i < 7; i++) { const x = ((rnd(i + 40) * 1700 + T * (22 + 26 * rnd(i))) % 1900) - 400, r = h * (.8 + .7 * rnd(i + 5)); X.save(); X.translate(x, y + (rnd(i + 60) - .5) * h); X.scale(1.9, .55); glow(0, 0, r, '165,182,200', a); X.restore(); } }
function regen(a = .4) { pen(`rgba(200,215,235,${a})`, 3); for (let i = 0; i < 90; i++) { const v = 1500 + 700 * rnd(i), y = (rnd(i + 9) * 2200 + T * v) % 2200 - 150, x = (rnd(i + 33) * 1400 - y * .22 + 1400) % 1400 - 100; li(x, y, x - 9, y + 42); } }
function deck(y, o = {}) { X.fillStyle = HOLZ2; X.fillRect(-300, y, W + 600, H); pen('#241a16', 5); for (let i = 1; i < 9; i++) li(-300, y + i * i * 11, W + 300, y + i * i * 11); pen(WH, 7); li(-300, y, W + 300, y); if (o.reling) { pen(HOLZ, 13); li(-300, y - 150, W + 300, y - 150); for (let x = -40; x < W + 80; x += 135) li(x, y, x, y - 150); pen(WH, 4); li(-300, y - 157, W + 300, y - 157); } }
function innen(y = 1230) { X.fillStyle = '#17120f'; X.fillRect(-300, -300, W + 600, H + 600); pen('#2a201a', 6); for (let i = 0; i < 12; i++) li(-300, 250 + i * 92, W + 300, 250 + i * 92); pen(HOLZ2, 44); li(120, 200, 120, y); li(960, 200, 960, y); li(-300, 235, W + 300, 235); X.fillStyle = HOLZ2; X.fillRect(-300, y, W + 600, H); pen(WH, 6); li(-300, y, W + 300, y); pen('#241a16', 5); for (let i = 1; i < 8; i++) li(-300, y + i * i * 12, W + 300, y + i * i * 12); }
function ruderboot(x, y, s, r, leute, o = {}) { at(x, y, s, r, () => { leute.forEach((p, i) => { const ph = T * 3.1, z = sin(ph), px = p.x; man(px, 46 - (p.kind ? 26 : 0), Object.assign({ s: p.kind ? .5 : .82, lean: p.r ? -.12 - z * .28 : sin(T * 1.5 + i) * .05, arm: p.r ? [[1.15 + z * .2, 1.5], [1.2 + z * .2, 1.55]] : [[.5, 1.3], [.3, 1.2]], hock: .9 }, p)); });
    leute.forEach((p, i) => { if (p.r) { const ph = T * 3.1; pen(HOLZ, 11); const ex = p.x - 40 + cos(ph) * 105, ey = 95 + sin(ph) * 26; li(p.x + 62 + sin(ph) * 18, -62, ex, ey); pen(WH, 14); li(ex, ey, ex - 16, ey + 24); } });
    X.beginPath(); X.moveTo(-o.l || -300, -14); X.quadraticCurveTo(0, 18, o.l || 300, -26); X.quadraticCurveTo((o.l || 300) * .85, 74, (o.l || 300) * .65, 82); X.lineTo(-(o.l || 300) * .75, 82); X.quadraticCurveTo(-(o.l || 300) * .95, 50, -(o.l || 300), -14); X.closePath(); X.fillStyle = HOLZ; X.fill(); pen(WH, 6); X.stroke(); }, o.a ?? 1); }
function blase(x, y, w, h, fn, k = 1, tail = [-1, 1]) { if (k <= 0) return; at(x, y, back(k), 0, () => { X.fillStyle = WH; for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; ci(cos(a) * w * .42, sin(a) * h * .4, h * .2 + 6 * sin(T * 2 + i), WH); } ci(tail[0] * w * .42, tail[1] * h * .68, 26, WH); ci(tail[0] * w * .5, tail[1] * h * .86, 15, WH); X.beginPath(); X.ellipse(0, 0, w * .5, h * .48, 0, 0, 7); X.fill(); X.save(); X.beginPath(); X.ellipse(0, 0, w * .5, h * .5, 0, 0, 7); X.clip(); fn(); X.restore(); }); }
function puff(x, y, k, r = 90) { if (k <= 0 || k >= 1) return; for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI + rnd(i + x); ci(x + cos(a) * r * (.3 + ez(k)), y + sin(a) * r * (.4 + ez(k)) - 30 * k, (1 - k) * r * .42, `rgba(215,222,232,${.8 * (1 - k)})`); } }
