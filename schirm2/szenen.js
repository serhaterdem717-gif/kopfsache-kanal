// FARBSTIL
// ---------- „Du hältst den Schirm für alle“ (People Pleaser) ----------
const PEOPLE = [['Freundin', 'Hilfst du mir?'], ['Chef', 'Machst du das noch?'], ['Mama', 'Kannst du kurz?'], ['Kumpel', 'Hast du Zeit?']];
const TP = [M.P0, M.P1, M.P2, M.P3], KT = [M.K0, M.K1, M.K2, M.K3];
const T_RAIN = M.RAIN, T_WHO = M.WHO, T_HELP = M.HELP, T_NO = M.NO, T_SHARE = M.SHARE, T_LOOP = M.ENDE + 0.7;
END = T_LOOP + 0.4;
const EVENTS = [0, ...TP, ...KT, T_RAIN, T_WHO, T_HELP, T_NO, T_SHARE];
const GY = 1380, FS = 1.0, PX = [200, 350, 500, 650], MEX = [540, 640, 740, 840, 900];
const RAIN = '#6f8fb3';

function kicker(lines, kick, t, a = 1) { // Titelbild-Muster: goldene Zeile + riesiger Titel + roter Strich
  X.save(); X.globalAlpha *= a;
  label(kick, W / 2, 110, GOLD, 44);
  richText(lines, W / 2, 230, 76, 1, 900);
  X.fillStyle = RED; X.shadowColor = RED; X.shadowBlur = 16; rrect(W / 2 - 90, 345, 180, 10, 5); X.fill();
  X.restore();
}
function covered(t) { let n = 0; KT.forEach(kt => { if (t >= kt) n++; }); return n; }
function stage(t) { // weicher Übergang 0..4
  let s = 0; KT.forEach(kt => { s += eo((t - kt) / 0.6); }); return s;
}
function personX(k, t) { return PX[k]; }
function meX(t) { const s = stage(t), i = Math.floor(s), f = s - i; return i >= 4 ? MEX[4] : lerp(MEX[i], MEX[i + 1], f); }
function canopy(t) { // [mitte, breite, y]
  const s = stage(t), n = Math.ceil(s - 0.001);
  if (n <= 0) return [meX(t), 300, GY - 440];
  const xs = []; for (let k = 0; k < n; k++) xs.push(PX[k]);
  const target = [(Math.min(...xs) + Math.max(...xs)) / 2, Math.max(...xs) - Math.min(...xs) + 280];
  const prev = n - 1 <= 0 ? [MEX[0], 300] : (() => { const p = PX.slice(0, n - 1); return [(Math.min(...p) + Math.max(...p)) / 2, Math.max(...p) - Math.min(...p) + 280]; })();
  const f = s - (n - 1);
  return [lerp(prev[0], target[0], f), lerp(prev[1], target[1], f), GY - 440];
}
function umbrella(cx, w, y, hx, hy, col = GOLD, a = 1) {
  X.save(); X.globalAlpha *= a;
  stroke('#bfbfc6', 7); path([[hx, hy], [cx, y]]);                  // Stiel
  X.fillStyle = col; X.shadowColor = col; X.shadowBlur = 24;
  X.beginPath(); X.moveTo(cx - w / 2, y); X.quadraticCurveTo(cx, y - w * 0.42, cx + w / 2, y);
  const n = Math.max(3, Math.round(w / 110)); // gewellter Rand
  for (let i = n; i > 0; i--) { const x1 = cx - w / 2 + (i - 1) * w / n, xm = x1 + w / n / 2; X.quadraticCurveTo(xm + w / n / 2 - w / n / 2, y + 26, x1, y); }
  X.closePath(); X.fill(); X.restore();
}
function rain(t, dry) { // dry = [[x0,x1,y], …] Bereiche ohne Regen
  X.save(); stroke(RAIN, 4); X.globalAlpha = 0.7;
  for (let i = 0; i < 170; i++) {
    const x = (i * 97.3) % W, sp = 1500 + (i % 7) * 120, y = ((t * sp + i * 311) % (H + 200)) - 100;
    if (dry.some(d => x > d[0] && x < d[1] && y > d[2] && y < GY + 20)) continue;
    path([[x, y], [x - 6, y + 34]]);
  }
  X.restore();
}
function people(t, mood = 'smile') {
  PEOPLE.forEach(([name, ask], k) => {
    if (t < TP[k]) return;
    const x = personX(k, t);
    const a = appear(t, TP[k], 0.3); X.save(); X.translate(x, GY); X.scale(1, back(a)); X.translate(-x, -GY);
    fig({ x, y: GY, s: FS, col: FCOL[k], mood, phase: k, a }, t); X.restore();
    label(name, x, GY + 50, WHITE, 32, appear(t, TP[k] + 0.3));
  });
}
function me(t, o = {}) {
  const x = o.x ?? meX(t), wet = o.wet ?? 0, sh = wet * Math.sin(t * 40) * 3;
  fig({ x: x + sh, y: GY, s: FS, col: ME, pose: 'stand', mood: o.mood || (wet > 0.4 ? 'sad' : 'smile'), glow: o.glow || 0 }, t);
  if (wet > 0.3) { sweat(x - 40, GY - 300, t, wet); sweat(x + 45, GY - 280, t + 0.5, wet); }
  return x;
}
function sceneMain(t) {
  kickerF(['DU HÄLTST DEN SCHIRM', '*FÜR ALLE.*'], 'People Pleaser:');
  const [cx, w, y] = canopy(t), x = meX(t);
  const meIn = x - 60 > cx - w / 2 && x + 60 < cx + w / 2;
  rain(t, [[cx - w / 2, cx + w / 2, y]]);
  floor(GY);
  people(t);
  me(t, { wet: meIn ? 0 : ease((x - (cx + w / 2) + 60) / 120) });
  umbrella(cx, w, y, x - 58, GY - 110 * FS);
  let k = -1; TP.forEach((tp, i) => { if (t >= tp) k = i; });
  if (k >= 0) {
    const nxt = k + 1 < TP.length ? TP[k + 1] : T_RAIN, out = 1 - eo((t - (nxt - 0.12)) / 0.12);
    X.font = `900 44px ${FONT}`; const bw = X.measureText(PEOPLE[k][1]).width + 80;
    bubble(Math.min(W - bw / 2 - 30, Math.max(bw / 2 + 30, PX[k])), 470, bw, 100, PEOPLE[k][1], appear(t, TP[k] + 0.15, 0.2) * out, 44, 0, '#2b1f63', WHITE);
    bigWord('KLAR!', null, t, KT[k] - 0.05, nxt, 650);
  }
}
function sceneRain(t) { // du stehst im Regen
  bigWord('REGEN', 'Und du? Du stehst im Regen.', t, T_RAIN, T_WHO + 0.2, 330);
  const [cx, w, y] = canopy(T_RAIN), x = MEX[4];
  rain(t, [[cx - w / 2, cx + w / 2, y]]);
  floor(GY);
  people(t, 'flat');
  me(t, { x, wet: 1 });
  umbrella(cx, w, y, x - 58, GY - 110 * FS);
}
function sceneWho(t) {
  bigWord('DEIN SCHIRM?', 'Wer hält eigentlich deinen Schirm?', t, T_WHO, T_HELP + 0.2, 560);
  rain(t, []);
  floor(GY);
  fig({ x: 540, y: GY, s: 1.4, col: ME, mood: 'sad' }, t); sweat(490, GY - 380, t); sweat(600, GY - 350, t + 0.4);
}
function sceneHelp(t) { // jemand hält den Schirm für dich
  const walk = eo((t - T_HELP) / 0.8), fx = lerp(-160, 360, walk);
  const cx = lerp(fx + 40, 470, walk);
  rain(t, walk > 0.95 ? [[cx - 190, cx + 190, GY - 470]] : []);
  floor(GY);
  fig({ x: 560, y: GY, s: 1.15, col: ME, mood: walk > 0.95 ? 'smile' : 'sad', glow: 20 * ease((t - T_HELP - 0.8) / 0.5) }, t);
  fig({ x: fx, y: GY, s: 1.15, col: FCOL[0], mood: 'smile' }, t);
  bigWord('EIN MENSCH', '…der fragt: „Und wie geht\'s dir?“', t, T_HELP, T_NO, 380);
  umbrella(cx, 380, GY - 470, fx + 67, GY - 127, GOLD);
  bigWord('NEIN', 'Du darfst auch mal Nein sagen.', t, T_NO, T_SHARE + 0.2, 380);
}
function sceneShare(t) {
  headline(['Schick das jemandem,', '~der immer für alle da ist.~'], t, T_SHARE, 420, 64);
  floor(1220);
  fig({ x: 540, y: 1220, s: 1.5, col: ME, mood: 'smile' }, t);
  label('Wer hält deinen Schirm? ↓', W / 2, 1330, YEL, 48, appear(t, T_SHARE + 0.6, 0.4));
}
function sceneLoop(t) { sceneMain(0); }
const PLAN = [[0, sceneMain], [T_RAIN - 0.1, sceneRain], [T_WHO - 0.1, sceneWho], [T_HELP - 0.1, sceneHelp], [T_SHARE - 0.1, sceneShare], [T_LOOP, sceneLoop]];
