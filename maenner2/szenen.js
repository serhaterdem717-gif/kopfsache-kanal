// FARBSTIL
// ---------- „Jungs weinen nicht“ (Männer und Gefühle) ----------
const TA = [M.A0, M.A1, M.A2, M.A3, M.A4], SA = [M.S0, M.S1, M.S2, M.S3, M.S4];
const AGE = ['6 Jahre', '12 Jahre', '16 Jahre', '25 Jahre', '30 Jahre'];
const SAY = ['Jungs weinen nicht.', 'Stell dich nicht so an.', 'Reiß dich zusammen.', 'Sei ein Mann.', 'Alles gut bei dir?'];
const ME_SAY = [null, null, null, null, 'Passt.'];
const SZ = [0.65, 0.8, 0.95, 1.08, 1.15], LVL = [0.12, 0.32, 0.55, 0.78, 0.97];
const T_FULL = M.FULL, T_FRIEND = M.FRIEND, T_TXT = M.TXT, T_SHARE = M.SHARE, T_LOOP = M.ENDE + 0.7;
END = T_LOOP + 0.4;
const EVENTS = [0, ...TA, ...SA, T_FULL, T_FRIEND, T_TXT, T_SHARE];
const GY = 1380, MX = 380, WATER = '#5aa9ff';

function kicker(lines, kick, t, a = 1, size = 76) {
  X.save(); X.globalAlpha *= a; label(kick, W / 2, 110, GOLD, 44); richText(lines, W / 2, 230, size, 1, 900);
  X.fillStyle = RED; X.shadowColor = RED; X.shadowBlur = 16; rrect(W / 2 - 90, 345, 180, 10, 5); X.fill(); X.restore();
}
function stage(t) { let k = 0; TA.forEach((ta, i) => { if (t >= ta - 0.1) k = i; }); return k; }
function bottle(x, y, s, lv, crack = 0, t = 0) { // Flasche im Bauch der Figur (x, y = Boden der Figur)
  X.save(); X.translate(x, y); X.scale(s, s);
  const top = -205, bot = -96, w = 34;
  X.beginPath(); X.moveTo(-10, top); X.lineTo(-10, top + 18); X.quadraticCurveTo(-w, top + 30, -w, top + 46); X.lineTo(-w, bot); X.lineTo(w, bot); X.lineTo(w, top + 46); X.quadraticCurveTo(w, top + 30, 10, top + 18); X.lineTo(10, top); X.closePath();
  X.fillStyle = '#1a1a20'; X.fill();
  X.save(); X.clip(); const ly = bot - (bot - top) * lv;
  X.fillStyle = crack > 0.5 ? '#ff6a6a' : WATER; X.shadowColor = X.fillStyle; X.shadowBlur = 20;
  X.beginPath(); X.moveTo(-w - 5, ly); for (let i = 0; i <= 10; i++) X.lineTo(-w + i * w / 5, ly + Math.sin(t * 5 + i) * 2.5); X.lineTo(w + 5, bot + 5); X.lineTo(-w - 5, bot + 5); X.closePath(); X.fill(); X.restore();
  stroke('#9aa3ad', 3.5); X.stroke();
  if (crack > 0) { stroke(WHITE, 3, 10); X.globalAlpha = crack; path([[-6, top + 50], [6, top + 68], [-4, top + 84], [8, top + 102]]); path([[14, top + 60], [24, top + 74]]); }
  X.restore();
}
function tears(x, y, t, a = 1) { for (let i = 0; i < 2; i++) { const u = (t * 1.6 + i * 0.5) % 1; X.save(); X.globalAlpha = a * (1 - u); X.fillStyle = WATER; circle(x + (i ? 22 : -22), y + u * 60, 7, true); X.restore(); } }
function me(t, s, lv, mood, o = {}) {
  fig({ x: MX, y: GY, s, col: ME, mood, pose: o.pose || 'stand', glow: o.glow || 0 }, t);
  bottle(MX, GY, s, lv, o.crack || 0, t);
}
function sceneLife(t) {
  kickerF(['„JUNGS WEINEN NICHT.“', '*WAS DIESER SATZ MACHT.*'], 'Männer und Gefühle:');
  const k = stage(t), ta = TA[k], g = eo((t - ta) / 0.5);
  const s = k === 0 ? SZ[0] : lerp(SZ[k - 1], SZ[k], g), lv = lerp(k === 0 ? 0.05 : LVL[k - 1], LVL[k], eo((t - SA[k] - 0.3) / 0.5));
  label(AGE[k], MX, GY + 70, YEL, 52, k === 0 ? 1 : appear(t, ta - 0.1));
  floor(GY);
  fig({ x: 790, y: GY, s: 1.25, col: FCOL[2], mood: k === 4 ? 'smile' : 'flat' }, t);
  const said = t >= SA[k] + 0.2;
  me(t, s, lv, k === 0 && !said ? 'sad' : k >= 3 ? 'flat' : 'sad');
  if (k === 0 && !said) tears(MX, GY - 268 * s + 10 * s, t);
  X.font = `900 46px ${FONT}`; const bw = X.measureText(SAY[k]).width + 80;
  const nxt = k + 1 < TA.length ? TA[k + 1] : T_FULL, out = 1 - eo((t - (nxt - 0.12)) / 0.12);
  bubble(Math.min(W - bw / 2 - 70, 760), 760, bw, 104, SAY[k], appear(t, SA[k] - 0.1, 0.2) * out, 46, 0, '#2b1f63', WHITE);
  if (ME_SAY[k]) bubble(MX, 900, 220, 100, ME_SAY[k], appear(t, M.P - 0.1, 0.2) * out, 46, 0, WHITE, INK);
}
function sceneFull(t) {
  bigWord('ALLEIN', 'Er weint nicht mehr. Er trägt alles allein.', t, T_FULL, T_FRIEND + 0.2, 380);
  floor(GY);
  const c = ease((t - T_FULL - 0.6) / 0.6);
  X.save(); X.translate(540, GY); X.scale(1.25, 1.25); X.translate(-540, -GY);
  fig({ x: 540, y: GY, s: 1.15, col: ME, mood: 'flat', pose: 'slump' }, t); bottle(540, GY, 1.15, 0.99, c, t); X.restore();
}
function sceneFriend(t) {
  floor(GY);
  const walk = eo((t - T_FRIEND) / 0.7), drain = ease((t - T_FRIEND - 1.6) / 2.2);
  fig({ x: lerp(1150, 720, walk), y: GY, s: 1.15, col: FCOL[0], mood: 'calm' }, t);
  fig({ x: MX + 40, y: GY, s: 1.15, col: ME, mood: drain > 0.5 ? 'calm' : 'sad', glow: 22 * drain }, t);
  bottle(MX + 40, GY, 1.15, lerp(0.99, 0.35, drain), 1 - drain, t);
  if (drain > 0.02 && drain < 0.98) tears(MX + 40, GY - 268 * 1.15 + 12, t, 1);
  bubble(720, 780, 470, 104, 'Du darfst das.', appear(t, T_FRIEND + 0.6, 0.25) * (1 - eo((t - T_TXT + 0.1) / 0.15)), 46, 0, '#2b1f63', WHITE);
  bigWord('STARK', 'Gefühle zeigen ist keine Schwäche.', t, T_TXT, T_SHARE + 0.2, 400);
}
function sceneShare(t) {
  headline(['Schick das einem Mann,', '~der alles in sich reinfrisst.~'], t, T_SHARE, 420, 62);
  floor(1220);
  fig({ x: 540, y: 1220, s: 1.5, col: ME, mood: 'smile' }, t);
  label('Welchen Satz hast du oft gehört? ↓', W / 2, 1330, YEL, 44, appear(t, T_SHARE + 0.6, 0.4));
}
function sceneLoop(t) { sceneLife(0); }
const PLAN = [[0, sceneLife], [T_FULL - 0.1, sceneFull], [T_FRIEND - 0.1, sceneFriend], [T_SHARE - 0.1, sceneShare], [T_LOOP, sceneLoop]];
