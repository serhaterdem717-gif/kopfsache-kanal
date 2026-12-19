// ---------- „Du hältst den Schirm für alle“ (People Pleaser) ----------
const PEOPLE = [['Freundin', 'Hilfst du mir?'], ['Chef', 'Machst du das noch?'], ['Mama', 'Kannst du kurz …?'], ['Kumpel', 'Hast du Zeit?']];
const TP = [1.0, 3.0, 4.9, 6.6];               // Person kommt
const T_RAIN = 8.4, T_WHO = 11.4, T_HELP = 13.8, T_NO = 15.4, T_SHARE = 17.8, T_LOOP = 20.8;
END = 21.2;
const EVENTS = [0, ...TP, ...TP.map(t => t + 0.8), T_RAIN, T_WHO, T_HELP, T_NO, T_SHARE];
const GY = 1380, FS = 1.0, PX = [200, 350, 500, 650], MEX = [540, 640, 740, 840, 900];
const RAIN = '#6f8fb3';

function kicker(lines, kick, t, a = 1) { // Titelbild-Muster: goldene Zeile + riesiger Titel + roter Strich
  X.save(); X.globalAlpha *= a;
  label(kick, W / 2, 110, GOLD, 44);
  richText(lines, W / 2, 230, 76, 1, 900);
  X.fillStyle = RED; X.shadowColor = RED; X.shadowBlur = 16; rrect(W / 2 - 90, 345, 180, 10, 5); X.fill();
  X.restore();
}
function covered(t) { let n = 0; TP.forEach(tp => { if (t >= tp + 0.8) n++; }); return n; }
function stage(t) { // weicher Übergang 0..4
  let s = 0; TP.forEach(tp => { s += eo((t - tp - 0.8) / 0.6); }); return s;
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
    fig({ x, y: GY, s: FS, col: FRIEND, mood, phase: k, a }, t); X.restore();
    label(name, x, GY + 50, GREY, 30, appear(t, TP[k] + 0.3));
  });
}
function me(t, o = {}) {
  const x = o.x ?? meX(t), wet = o.wet ?? 0, sh = wet * Math.sin(t * 40) * 3;
  fig({ x: x + sh, y: GY, s: FS, pose: 'stand', mood: o.mood || (wet > 0.4 ? 'sad' : 'smile'), glow: o.glow || 0 }, t);
  if (wet > 0.3) { sweat(x - 40, GY - 300, t, wet); sweat(x + 45, GY - 280, t + 0.5, wet); }
  return x;
}
function sceneMain(t) {
  kicker(['DU HÄLTST DEN SCHIRM', '*FÜR ALLE.*'], 'People Pleaser:', t);
  const [cx, w, y] = canopy(t), x = meX(t);
  const meIn = x - 60 > cx - w / 2 && x + 60 < cx + w / 2;
  rain(t, [[cx - w / 2, cx + w / 2, y]]);
  ground(GY, 80, 1000);
  people(t);
  me(t, { wet: meIn ? 0 : ease((x - (cx + w / 2) + 60) / 120) });
  umbrella(cx, w, y, x - 58, GY - 110 * FS);
  let k = -1; TP.forEach((tp, i) => { if (t >= tp) k = i; });
  if (k >= 0) {
    const nxt = k + 1 < TP.length ? TP[k + 1] : T_RAIN, out = 1 - eo((t - (nxt - 0.12)) / 0.12);
    X.font = `900 44px ${FONT}`; const bw = X.measureText(PEOPLE[k][1]).width + 80;
    bubble(Math.min(W - bw / 2 - 30, Math.max(bw / 2 + 30, PX[k])), 560, bw, 100, PEOPLE[k][1], appear(t, TP[k] + 0.25, 0.2) * out, 44, 0, '#55555c', WHITE);
    bubble(Math.min(W - 160, x), 700, 230, 100, 'Klar!', appear(t, TP[k] + 0.75, 0.2) * out, 46, 0, WHITE, INK);
  }
}
function sceneRain(t) { // du stehst im Regen
  headline(['Und du?', '*Du stehst im Regen.*'], t, T_RAIN, 260, 82);
  const [cx, w, y] = canopy(T_RAIN), x = MEX[4];
  rain(t, [[cx - w / 2, cx + w / 2, y]]);
  ground(GY, 80, 1000);
  people(t, 'flat');
  me(t, { x, wet: 1 });
  umbrella(cx, w, y, x - 58, GY - 110 * FS);
}
function sceneWho(t) {
  headline(['Wer hält eigentlich', '~deinen Schirm?~'], t, T_WHO, 520, 86);
  rain(t, []);
  ground(GY, 300, 780);
  fig({ x: 540, y: GY, s: 1.4, mood: 'sad' }, t); sweat(490, GY - 380, t); sweat(600, GY - 350, t + 0.4);
}
function sceneHelp(t) { // jemand hält den Schirm für dich
  const walk = eo((t - T_HELP) / 0.8), fx = lerp(-160, 360, walk);
  const cx = lerp(fx + 40, 470, walk);
  rain(t, walk > 0.95 ? [[cx - 190, cx + 190, GY - 470]] : []);
  ground(GY, 120, 960);
  fig({ x: 560, y: GY, s: 1.15, mood: walk > 0.95 ? 'smile' : 'sad', glow: 20 * ease((t - T_HELP - 0.8) / 0.5) }, t);
  fig({ x: fx, y: GY, s: 1.15, col: FRIEND, mood: 'smile' }, t);
  umbrella(cx, 380, GY - 470, fx + 67, GY - 127, GOLD);
  if (t >= T_NO) headline(['Du darfst auch mal', '~Nein sagen.~'], t, T_NO, 330, 84);
}
function sceneShare(t) {
  headline(['Schick das jemandem,', '~der immer für alle da ist.~'], t, T_SHARE, 420, 64);
  ground(1220, 220, 860);
  fig({ x: 540, y: 1220, s: 1.5, mood: 'smile' }, t);
  label('Wer hält deinen Schirm? ↓', W / 2, 1330, WHITE, 48, appear(t, T_SHARE + 0.6, 0.4));
}
function sceneLoop(t) { sceneMain(0); }
const PLAN = [[0, sceneMain], [T_RAIN - 0.1, sceneRain], [T_WHO - 0.1, sceneWho], [T_HELP - 0.1, sceneHelp], [T_SHARE - 0.1, sceneShare], [T_LOOP, sceneLoop]];
