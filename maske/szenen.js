// ---------- „Leute, die lachen, um nicht zu weinen“ – neuer Farb-Stil ----------
BG_IN = '#4a3596'; BG_OUT = '#170f3d';
const ME = '#4fd1c5', F1 = '#ff9f43', F2 = '#ff6b9a', F3 = '#7aa2ff', YEL = '#ffe066', FLOOR = '#6c5bbf';
const B = [0.25, 2.3, 4.3], T_HOME = 6.4, T_DROP = 7.2, T_EMPTY = 8.5, T_GRAPH = 10.2, T_FR = 13.2, T_REAL = 15.4, T_SHARE = 17.4, T_LOOP = 20.4;
END = 20.8;
const EVENTS = [0, ...B, T_HOME, T_DROP, T_EMPTY, T_GRAPH, T_GRAPH + 1.0, T_FR, T_REAL, T_SHARE];
const GY = 1450;

function floor(y = GY) { X.save(); X.fillStyle = 'rgba(20,12,60,0.55)'; X.fillRect(0, y, W, H - y); stroke(FLOOR, 6); path([[0, y], [W, y]]); X.restore(); }
function kicker(lines, kick, a = 1) {
  X.save(); X.globalAlpha *= a; label(kick, W / 2, 110, YEL, 44); richText(lines, W / 2, 230, 74, 1, 900);
  X.fillStyle = YEL; X.shadowColor = YEL; X.shadowBlur = 16; rrect(W / 2 - 90, 345, 180, 10, 5); X.fill(); X.restore();
}
// Riesiges Schlüsselwort (ploppt rein), darunter kleiner Satz
function bigWord(txt, sub, t, t0, t1, y = 690) {
  const a = appear(t, t0, 0.18) * (1 - eo((t - t1 + 0.12) / 0.12)); if (a <= 0) return;
  X.save(); X.globalAlpha *= a; X.translate(W / 2, y); const s = back(cl((t - t0) / 0.25)); X.scale(s, s);
  X.font = `900 168px ${FONT}`; X.textAlign = 'center'; X.textBaseline = 'middle';
  X.lineWidth = 18; X.strokeStyle = '#1b1240'; X.lineJoin = 'round'; X.strokeText(txt, 0, 0);
  X.fillStyle = YEL; X.shadowColor = 'rgba(255,224,102,0.6)'; X.shadowBlur = 30; X.fillText(txt, 0, 0); X.restore();
  if (sub) label(sub, W / 2, y + 125, WHITE, 46, a);
}
// Lach-Maske vor dem Gesicht. off: 0 = sitzt, 1 = weg (fällt runter)
function mask(x, y, s, off, t) {
  if (off >= 1) return;
  X.save(); X.translate(x + off * 140 * s, y + off * off * 700 * s); X.rotate(off * 1.6); X.scale(s, s);
  X.fillStyle = '#fff4d6'; X.shadowColor = 'rgba(255,240,200,0.5)'; X.shadowBlur = 18;
  X.beginPath(); X.ellipse(0, 0, 62, 66, 0, 0, Math.PI * 2); X.fill(); X.shadowBlur = 0;
  X.strokeStyle = '#2a1a55'; X.lineWidth = 7; X.lineCap = 'round';
  X.beginPath(); X.arc(-22, -8, 12, 1.15 * Math.PI, 1.85 * Math.PI); X.stroke();
  X.beginPath(); X.arc(22, -8, 12, 1.15 * Math.PI, 1.85 * Math.PI); X.stroke();
  X.fillStyle = '#2a1a55'; X.beginPath(); X.arc(0, 14, 30, 0.05 * Math.PI, 0.95 * Math.PI); X.closePath(); X.fill();
  X.fillStyle = '#ff7a9a'; circle(-40, 16, 9, true); circle(40, 16, 9, true);
  X.restore();
}
function headPos(x, s, pose) { return [x, GY + (pose === 'sit' ? -262 : -268) * s - (pose === 'sit' ? 60 * s : 0)]; }
function tear(x, y, t, a = 1) { const u = (t * 0.8) % 1; X.save(); X.globalAlpha *= a * (1 - u * 0.6); X.fillStyle = '#9fd8ff'; X.shadowColor = '#9fd8ff'; X.shadowBlur = 12;
  const yy = y + u * 70; X.beginPath(); X.moveTo(x, yy - 16); X.quadraticCurveTo(x + 11, yy, x, yy + 8); X.quadraticCurveTo(x - 11, yy, x, yy - 16); X.fill(); X.restore(); }
function haha(x, y, t, t0, a = 1) { const d = t - t0; if (d < 0 || d > 1.4) return; label('HAHA', x + Math.sin(d * 9) * 6, y - d * 70, YEL, 40, a * (1 - d / 1.4)); }

function sceneParty(t) {
  kicker(['LEUTE, DIE *LACHEN,*', 'UM NICHT ZU WEINEN.'], 'Lachen als Maske:');
  floor();
  [[120, F1, 0], [300, F2, 1.4], [780, F3, 2.1], [960, F1, 0.7]].forEach(([x, c, ph]) => fig({ x, y: GY, s: 1.0, col: c, mood: 'smile', phase: ph }, t));
  fig({ x: 540, y: GY, s: 1.25, col: ME, mood: 'sad' }, t);
  const lift = t > B[2] + 0.4 && t < B[2] + 1.6 ? Math.sin(cl((t - B[2] - 0.4) / 1.2) * Math.PI) : 0;
  const [hx, hy] = headPos(540, 1.25); mask(hx + lift * 30, hy - lift * 150, 1.25, 0, t);
  B.slice(0, 2).forEach(b => [120, 300, 780, 960].forEach((x, i) => haha(x, GY - 390, t, b + 0.3 + i * 0.08)));
  bigWord('WITZ', 'Du machst den Witz – bevor es wehtut.', t, B[0], B[1]);
  bigWord('LUSTIG', '„Ist doch lustig!“ – Ist es nicht.', t, B[1], B[2]);
  bigWord('MASKE', 'Keiner sieht, was dahinter ist.', t, B[2], T_HOME);
}
function room(t) { floor(); X.save(); X.fillStyle = '#2b1f63'; rrect(700, GY - 420, 200, 420, 8); X.fill(); stroke(FLOOR, 6); X.stroke(); X.restore(); // Tür
  X.save(); X.fillStyle = '#3a2c7a'; rrect(140, GY - 120, 420, 120, 26); X.fill(); X.restore(); } // Bett
function sceneHome(t) {
  room(t);
  fig({ x: 360, y: GY - 60, s: 1.3, col: ME, mood: 'sad', pose: 'sit' }, t);
  const off = cl((t - T_DROP) / 0.7), [hx, hy] = [360, GY - 60 - 262 * 1.3];
  mask(hx, hy, 1.3, off, t);
  if (t > T_DROP + 0.6) { tear(hx - 22, hy + 4, t); tear(hx + 24, hy + 4, t + 0.5); }
  bigWord('ALLEIN', 'Zuhause fällt die Maske.', t, T_HOME, T_EMPTY, 560);
  bigWord('LEER', 'Und keiner hat es gemerkt.', t, T_EMPTY, T_GRAPH, 560);
}
function bar(y, lbl, n, max, col, t, t0) { const u = ease((t - t0) / 0.9), v = Math.round(n * u);
  label(lbl, 140, y - 62, WHITE, 44, appear(t, t0)); X.save(); X.textAlign = 'left'; X.restore();
  X.save(); X.globalAlpha *= appear(t, t0); X.fillStyle = 'rgba(255,255,255,0.12)'; rrect(140, y - 30, 800, 60, 30); X.fill();
  X.fillStyle = col; X.shadowColor = col; X.shadowBlur = 20; rrect(140, y - 30, Math.max(60, 800 * (n / max) * u), 60, 30); X.fill(); X.restore();
  label(`${v}×`, 140 + Math.max(60, 800 * (n / max) * u) + 70, y, col, 52, appear(t, t0)); }
function sceneGraph(t) {
  bigWord('ECHT?', null, t, T_GRAPH, T_FR, 380);
  X.save(); X.textAlign = 'left'; X.restore();
  [['Heute gelacht', 47, YEL, T_GRAPH + 0.5, 760], ['Wirklich gelacht', 2, F2, T_GRAPH + 1.0, 960]].forEach(([l, n, c, t0, y]) => {
    const a = appear(t, t0); X.save(); X.globalAlpha *= a; X.font = `800 46px ${FONT}`; X.fillStyle = WHITE; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(l, 140, y - 75); X.restore();
    const u = ease((t - t0) / 0.9), w = Math.max(60, 800 * (n / 47) * u);
    X.save(); X.globalAlpha *= a; X.fillStyle = 'rgba(255,255,255,0.12)'; rrect(140, y - 32, 800, 64, 32); X.fill(); X.fillStyle = c; X.shadowColor = c; X.shadowBlur = 20; rrect(140, y - 32, w, 64, 32); X.fill(); X.restore();
    X.save(); X.globalAlpha *= a; X.font = `900 54px ${FONT}`; X.fillStyle = c; X.textAlign = 'right'; X.textBaseline = 'middle'; X.fillText(`${Math.round(n * u)}×`, 940, y - 75); X.restore();
  });
  floor(); fig({ x: 540, y: GY, s: 1.1, col: ME, mood: 'sad', pose: 'slump' }, t);
}
function sceneFriend(t) {
  floor(); X.save(); X.fillStyle = '#3a2c7a'; rrect(200, GY - 120, 680, 120, 26); X.fill(); X.restore();
  const real = t >= T_REAL, fx = lerp(1200, 720, eo((t - T_FR) / 0.6));
  fig({ x: 370, y: GY - 60, s: 1.2, col: ME, mood: real ? 'smile' : 'sad', pose: 'sit', glow: real ? 26 : 0 }, t);
  fig({ x: fx, y: GY - 60, s: 1.2, col: F1, mood: 'calm', pose: 'sit' }, t);
  if (!real) mask(370, GY - 60 - 262 * 1.2, 1.2, cl((t - T_FR - 1.2) / 0.7), t);
  if (t > T_FR + 0.7 && !real) { X.font = `900 42px ${FONT}`; const tx = 'Du musst hier nicht lustig sein.'; bubble(560, GY - 580, X.measureText(tx).width + 70, 100, tx, appear(t, T_FR + 0.7), 42, 80); }
  if (real) heart(370, GY - 480 - 20 * Math.sin(t * 3), 30, F2, true, 26);
  bigWord('EHRLICH', null, t, T_FR, T_REAL, 520);
  bigWord('ECHT', 'Ein echtes Lächeln. Endlich.', t, T_REAL, T_SHARE, 520);
}
function sceneShare(t) {
  headline(['Schick das dem *Lustigsten*', 'in deiner Gruppe.'], t, T_SHARE, 420, 66);
  floor(); fig({ x: 540, y: GY, s: 1.4, col: ME, mood: 'smile' }, t);
  label('Wer ist bei euch der Lustige? ↓', W / 2, 640, YEL, 48, appear(t, T_SHARE + 0.6, 0.4));
}
function sceneLoop(t) { sceneParty(0); }
const PLAN = [[0, sceneParty], [T_HOME - 0.1, sceneHome], [T_GRAPH - 0.1, sceneGraph], [T_FR - 0.1, sceneFriend], [T_SHARE - 0.1, sceneShare], [T_LOOP, sceneLoop]];
