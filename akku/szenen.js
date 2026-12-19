// ---------- „Dein sozialer Akku“ ----------
const TE = [0.8, 2.6, 4.2, 5.7, 7.1];
const ASK = [[220, 'Und, was machst du so?'], [860, 'Erzähl mal!'], [380, 'Noch ein Spiel?'], [700, 'Kennst du schon …?'], [860, 'Bleib doch noch!']];
const LV = [100, 82, 61, 40, 18, 3], CLK = ['20:00', '21:00', '22:00', '23:00', '00:00', '00:40'];
const T_EMPTY = 8.6, T_HOME = 10.9, T_OK = 15.0, T_SHARE = 17.4, T_LOOP = 20.4;
END = 20.8;
const EVENTS = [0, ...TE, ...TE.map(t => t + 0.5), T_EMPTY, T_HOME, T_OK, T_SHARE];
const GY = 1350, FS = 1.1, GREEN = '#4cd964';

function kicker(lines, kick, t, a = 1) {
  X.save(); X.globalAlpha *= a; label(kick, W / 2, 110, GOLD, 44); richText(lines, W / 2, 230, 76, 1, 900);
  X.fillStyle = RED; X.shadowColor = RED; X.shadowBlur = 16; rrect(W / 2 - 90, 345, 180, 10, 5); X.fill(); X.restore();
}
function level(t) { let v = LV[0]; TE.forEach((te, i) => { v = lerp(v, LV[i + 1], eo((t - te - 0.5) / 0.4)); }); return v; }
function step(t) { let k = 0; TE.forEach((te, i) => { if (t >= te + 0.5) k = i + 1; }); return k; }
function battery(cx, cy, s, v, t, charging = false) {
  const w = 220 * s, h = 100 * s, col = v > 50 ? GREEN : v > 20 ? GOLD : RED;
  const blink = v < 10 && !charging ? (0.5 + 0.5 * Math.sin(t * 12)) : 1;
  X.save(); X.translate(cx, cy);
  stroke(WHITE, 7 * s, 0); rrect(-w / 2, -h / 2, w, h, 18 * s); X.stroke();
  X.fillStyle = WHITE; rrect(w / 2 + 4 * s, -h * 0.2, 14 * s, h * 0.4, 5 * s); X.fill();
  X.globalAlpha = blink; X.fillStyle = col; X.shadowColor = col; X.shadowBlur = 22;
  rrect(-w / 2 + 10 * s, -h / 2 + 10 * s, Math.max(6, (w - 20 * s) * v / 100), h - 20 * s, 10 * s); X.fill();
  X.restore();
  label(`${Math.round(v)} %`, cx, cy + h / 2 + 46 * s, col, 46 * s, blink);
  if (charging) { X.save(); X.fillStyle = GOLD; X.shadowColor = GOLD; X.shadowBlur = 24; X.translate(cx, cy); X.scale(s, s);
    X.beginPath(); X.moveTo(8, -40); X.lineTo(-22, 6); X.lineTo(-2, 6); X.lineTo(-10, 40); X.lineTo(22, -8); X.lineTo(2, -8); X.closePath(); X.fill(); X.restore(); }
}
function lights(t) { // Party-Lichter im Hintergrund
  for (let i = 0; i < 9; i++) { const c = [GOLD, RED, '#7d6bff'][i % 3], a = 0.25 + 0.25 * Math.sin(t * 3 + i * 1.7);
    X.save(); X.globalAlpha = a; X.fillStyle = c; X.shadowColor = c; X.shadowBlur = 50; circle(120 + i * 105, 470 + (i % 2) * 40, 16, true); X.restore(); }
}
function party(t, moodMe) {
  ground(GY, 60, 1020);
  [220, 380, 700, 860].forEach((x, i) => fig({ x, y: GY, s: 0.95, col: FRIEND, mood: 'talk', phase: i * 1.3 }, t));
  fig({ x: 540, y: GY, s: FS, mood: moodMe }, t);
}
function sceneParty(t) {
  kicker(['DEIN SOZIALER AKKU', '*AUF EINER PARTY.*'], 'Soziale Batterie:', t);
  lights(t);
  const k = step(t), v = level(t);
  label(CLK[k], W / 2, 590, GOLD, 52);
  party(t, v > 70 ? 'smile' : v > 35 ? 'forced' : 'sad');
  battery(540, 880, 0.9, v, t);
  TE.forEach((te, i) => {
    const nxt = i + 1 < TE.length ? TE[i + 1] : T_EMPTY, a = appear(t, te, 0.2) * (1 - eo((t - (nxt - 0.12)) / 0.12));
    X.font = `900 42px ${FONT}`; const bw = X.measureText(ASK[i][1]).width + 70;
    bubble(Math.min(W - bw / 2 - 20, Math.max(bw / 2 + 20, ASK[i][0])), 720, bw, 96, ASK[i][1], a, 42, 0, '#55555c', WHITE);
    const d = (t - te - 0.5); if (d > 0 && d < 1) label(`−${LV[i] - LV[i + 1]} %`, 780, 870 - d * 80, RED, 52, 1 - d);
  });
}
function sceneEmpty(t) {
  headline(['Und alle sagen:', '*„Bleib doch noch!“*'], t, T_EMPTY, 330, 78);
  battery(540, 760, 1.6, 3, t);
  ground(GY, 300, 780);
  fig({ x: 540, y: GY, s: 1.2, mood: 'sad', pose: 'slump' }, t); sweat(600, GY - 330, t);
}
function lamp(x, y, a) { X.save(); X.globalAlpha *= a; const g = X.createRadialGradient(x, y + 40, 10, x, y + 160, 380);
  g.addColorStop(0, 'rgba(255,180,60,0.35)'); g.addColorStop(1, 'rgba(255,180,60,0)'); X.fillStyle = g; X.fillRect(0, y - 200, W, GY - y + 200);
  X.fillStyle = GOLD; X.shadowColor = GOLD; X.shadowBlur = 30; X.beginPath(); X.moveTo(x - 60, y + 40); X.lineTo(x + 60, y + 40); X.lineTo(x + 36, y); X.lineTo(x - 36, y); X.closePath(); X.fill();
  stroke(GREY, 6); path([[x, y + 40], [x, GY]]); X.restore(); }
function sceneHome(t) {
  const v = lerp(3, 100, ease((t - T_HOME - 0.6) / 3.2));
  if (t < T_OK) { label('Dann zuhause:', W / 2, 250, GOLD, 52, appear(t, T_HOME)); label('Allein. Ruhig. Endlich.', W / 2, 330, WHITE, 52, appear(t, T_HOME + 1.0, 0.4)); }
  else headline(['Das ist nicht unhöflich.', '~Du lädst nur auf.~'], t, T_OK, 290, 74);
  lamp(820, 760, 1);
  X.save(); X.fillStyle = '#3a3a44'; rrect(240, GY - 150, 520, 150, 30); X.fill(); rrect(220, GY - 260, 70, 260, 26); X.fill(); rrect(710, GY - 260, 70, 260, 26); X.fill(); X.restore(); // Sofa
  ground(GY, 120, 960);
  fig({ x: 500, y: GY - 60, s: 1.1, mood: v > 60 ? 'calm' : 'flat', pose: 'sit', glow: v > 95 ? 24 : 0 }, t);
  battery(500, 760, 1.0, v, t, v < 99.5);
}
function sceneShare(t) {
  headline(['Schick das jemandem,', '~der nach Partys Ruhe braucht.~'], t, T_SHARE, 420, 62);
  ground(1220, 220, 860);
  fig({ x: 540, y: 1220, s: 1.5, mood: 'smile' }, t);
  label('Wie voll ist dein Akku gerade? ↓', W / 2, 1330, WHITE, 46, appear(t, T_SHARE + 0.6, 0.4));
}
function sceneLoop(t) { sceneParty(0); }
const PLAN = [[0, sceneParty], [T_EMPTY - 0.1, sceneEmpty], [T_HOME - 0.1, sceneHome], [T_SHARE - 0.1, sceneShare], [T_LOOP, sceneLoop]];
