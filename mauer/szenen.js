// ---------- „Jede Verletzung ist ein Ziegel“ (Vertrauensprobleme) ----------
const TE = [0.8, 2.4, 3.9, 5.3, 6.6, 7.8];
const HURT = ['Ghosting', '„Du übertreibst.“', 'Angelogen', 'Vergessen', 'Ausgelacht', 'Allein gelassen'];
const T_SAFE = 9.2, T_KNOCK = 12.4, T_DOOR = 13.3, T_TXT = 14.6, T_SHARE = 17.8, T_LOOP = 20.8;
END = 21.2;
const EVENTS = [0, ...TE.map(t => t + 0.4), T_SAFE, T_KNOCK, T_DOOR, T_TXT, T_SHARE];
const GY = 1380, WX = 600, WW = 320, BH = 108, BRICK = '#8a3b2e';

function kicker(lines, kick, t, a = 1) {
  X.save(); X.globalAlpha *= a; label(kick, W / 2, 110, GOLD, 44); richText(lines, W / 2, 230, 76, 1, 900);
  X.fillStyle = RED; X.shadowColor = RED; X.shadowBlur = 16; rrect(W / 2 - 90, 345, 180, 10, 5); X.fill(); X.restore();
}
function brick(x, y, txt, a = 1) {
  X.save(); X.globalAlpha *= a; X.fillStyle = BRICK; X.strokeStyle = '#3d1a14'; X.lineWidth = 6;
  rrect(x - WW / 2, y - BH, WW, BH - 4, 10); X.fill(); X.stroke();
  X.fillStyle = WHITE; X.font = `800 38px ${FONT}`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(txt, x, y - BH / 2); X.restore();
}
function wall(t, upto = 99) { if (t === 99) t = 99;
  TE.forEach((te, k) => {
    if (k >= upto) return;
    const u = (t - te) / 0.4; if (u < 0) return;
    const y0 = GY - k * BH, y = u < 1 ? lerp(560, y0, u * u) : y0 - Math.sin(Math.min(1, (u - 1) * 3) * Math.PI) * 8;
    if (u < 1) label(HURT[k], WX, y - BH - 40, RED, 0, 0);
    brick(WX, y, HURT[k]);
  });
}
function height(t) { let n = 0; TE.forEach(te => { if (t >= te + 0.4) n++; }); return n; }
function others(t, a = 1) { [820, 960].forEach((x, i) => fig({ x, y: GY, s: 0.95, col: FRIEND, mood: 'smile', phase: i, a, pose: i === 0 && height(t) < 2 ? 'wave' : 'stand' }, t)); }
function sceneBuild(t) {
  kicker(['JEDE VERLETZUNG', '*IST EIN ZIEGEL.*'], 'Vertrauensprobleme:', t);
  ground(GY, 60, 1020);
  others(t);
  const n = height(t);
  fig({ x: 250, y: GY, s: 1.1, mood: n < 2 ? 'smile' : n < 4 ? 'flat' : 'sad' }, t);
  wall(t);
  label(`${n} / 6`, 250, GY + 60, RED, 44, n > 0 ? 1 : 0);
}
function sceneSafe(t) {
  headline(['Jetzt tut dir keiner mehr weh.', '*Aber es kommt auch keiner rein.*'], t, T_SAFE, 330, 60);
  ground(GY, 60, 1020);
  others(t, 0.5);
  fig({ x: 250, y: GY, s: 1.1, mood: 'sad', pose: 'slump' }, t);
  wall(99);
}
function sceneDoor(t) {
  ground(GY, 60, 1020);
  others(t);
  const o = ease((t - T_DOOR) / 0.8);
  fig({ x: lerp(250, 380, ease((t - T_DOOR - 0.6) / 0.8)), y: GY, s: 1.1, mood: o > 0.5 ? 'smile' : 'flat', glow: 20 * o }, t);
  wall(99);
  if (t >= T_DOOR - 0.2) { // kleine Tür unten in der Mauer
    const dw = 140, dh = 230, x0 = WX - dw / 2, y0 = GY - dh;
    X.save(); X.globalAlpha = appear(t, T_DOOR - 0.2, 0.3);
    const g = X.createLinearGradient(x0, 0, x0 + dw, 0); g.addColorStop(0, 'rgba(255,180,60,0.9)'); g.addColorStop(1, 'rgba(255,220,140,0.9)');
    X.fillStyle = o > 0 ? g : INK; X.shadowColor = GOLD; X.shadowBlur = 40 * o; rrect(x0, y0, dw, dh, 14); X.fill();
    X.shadowBlur = 0; X.fillStyle = '#5a2a20'; rrect(x0, y0, dw * (1 - 0.85 * o), dh, 10); X.fill();   // Türblatt geht auf
    stroke(GOLD, 6, 16); rrect(x0, y0, dw, dh, 14); X.stroke(); X.restore();
    if (o > 0.6) fig({ x: WX + 10, y: GY, s: 0.7, col: FRIEND, mood: 'smile', a: (o - 0.6) * 2.5 }, t);
  }
  if (t < T_TXT) { label('Klopf, klopf.', WX, 520, WHITE, 64, appear(t, T_KNOCK + 0.1)); }
  else headline(['Du musst nicht die ganze Mauer abreißen.', '~Eine kleine Tür reicht.~'], t, T_TXT, 330, 52);
}
function sceneShare(t) {
  headline(['Schick das jemandem,', '~der niemanden mehr reinlässt.~'], t, T_SHARE, 420, 62);
  ground(1220, 220, 860);
  fig({ x: 540, y: 1220, s: 1.5, mood: 'smile' }, t);
  label('Was war dein erster Ziegel? ↓', W / 2, 1330, WHITE, 46, appear(t, T_SHARE + 0.6, 0.4));
}
function sceneLoop(t) { sceneBuild(0); }
const PLAN = [[0, sceneBuild], [T_SAFE - 0.1, sceneSafe], [T_KNOCK - 0.1, sceneDoor], [T_SHARE - 0.1, sceneShare], [T_LOOP, sceneLoop]];
