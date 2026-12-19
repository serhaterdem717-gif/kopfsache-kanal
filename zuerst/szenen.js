// ---------- „Du schreibst immer zuerst“ (einseitige Freundschaft) ----------
const MSG = [[0.0, 1, 'Hey, wie geht’s?'], [1.3, 0, 'gut'], [2.5, 1, 'Lust auf Kino am Freitag?'], [3.7, 1, 'Alles okay bei dir?'],
  [4.8, 0, 'sorry, stress'], [5.8, 1, 'Hab an dich gedacht :)'], [6.8, 1, 'Meld dich mal']];
const T_STOP = 8.2, T_DAYS = 9.3, T_NIX = 11.4, T_TXT = 12.8, T_SHARE = 16.2, T_LOOP = 19.2;
END = 19.6;
const DAYS = [[9.3, 'Tag 1'], [9.9, 'Tag 3'], [10.5, 'Tag 7'], [11.0, 'Tag 14']];
const EVENTS = [0, ...MSG.map(m => m[0]), T_STOP, ...DAYS.map(d => d[0]), T_NIX, T_TXT, T_SHARE];
const PX0 = 200, PX1 = 880, PY0 = 420, PY1 = 1500, MINE = '#2e7d4f';

function kicker(lines, kick, t, a = 1, size = 76) {
  X.save(); X.globalAlpha *= a; label(kick, W / 2, 110, GOLD, 44); richText(lines, W / 2, 230, size, 1, 900);
  X.fillStyle = RED; X.shadowColor = RED; X.shadowBlur = 16; rrect(W / 2 - 90, 345, 180, 10, 5); X.fill(); X.restore();
}
function phone(t, upto, extra) {
  X.save(); X.fillStyle = '#121216'; X.strokeStyle = '#4a4a52'; X.lineWidth = 8; rrect(PX0, PY0, PX1 - PX0, PY1 - PY0, 56); X.fill(); X.stroke();
  X.fillStyle = '#1e1e24'; rrect(PX0 + 8, PY0 + 8, PX1 - PX0 - 16, 120, 50); X.fill();
  X.fillStyle = FRIEND; circle(PX0 + 90, PY0 + 70, 34, true);
  X.fillStyle = WHITE; X.font = `800 40px ${FONT}`; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText('Jonas', PX0 + 145, PY0 + 70);
  X.restore();
  const shown = MSG.filter(m => t >= m[0] - 0.05 && m[0] <= upto);
  let y = PY1 - 90 - (extra || 0);
  X.save(); X.beginPath(); X.rect(PX0, PY0 + 130, PX1 - PX0, PY1 - PY0 - 140); X.clip();
  for (let i = shown.length - 1; i >= 0; i--) {
    const [tm, mine, txt] = shown[i], a = tm === 0 ? 1 : appear(t, tm, 0.22);
    X.font = `700 40px ${FONT}`; const bw = X.measureText(txt).width + 56, bh = 82;
    const x = mine ? PX1 - 40 - bw : PX0 + 40, yy = y - bh + (1 - a) * 30;
    X.save(); X.globalAlpha = a; X.fillStyle = mine ? MINE : '#3c3c44'; rrect(x, yy, bw, bh, 30); X.fill();
    X.fillStyle = WHITE; X.textAlign = 'left'; X.textBaseline = 'middle'; X.fillText(txt, x + 28, yy + bh / 2 + 2); X.restore();
    if (i === shown.length - 1 && mine) label('Gesehen', PX1 - 90, y + 26, GREY, 26, appear(t, tm + 0.5));
    y -= bh + 46;
  }
  X.restore();
  const me = shown.filter(m => m[1]).length, him = shown.length - me;
  label(`Du: ${me}   ·   Er: ${him}`, W / 2, PY1 + 60, RED, 46);
}
function sceneChat(t) {
  kicker(['DU SCHREIBST', '*IMMER ZUERST.*'], 'Einseitige Freundschaft:', t);
  phone(t, 99);
}
function sceneStop(t) {
  headline(['Und wenn du mal', '*nicht zuerst schreibst?*'], t, T_STOP, 250, 70);
  phone(99, 99);
  let d = null; DAYS.forEach(x => { if (t >= x[0]) d = x; });
  const dim = appear(t, T_DAYS - 0.1, 0.3);
  X.save(); X.globalAlpha = 0.92 * dim; X.fillStyle = '#050506'; rrect(PX0 + 4, PY0 + 130, PX1 - PX0 - 8, PY1 - PY0 - 134, 50); X.fill(); X.restore();
  if (d) label(d[1], W / 2, 860, GOLD, 92, appear(t, d[0], 0.15));
  if (t >= T_NIX) label('Keine Nachricht.', W / 2, 1010, WHITE, 60, appear(t, T_NIX, 0.25));
}
function sceneTxt(t) {
  headline(['Du bist nicht zu viel.', '~Du verdienst jemanden,~', '~der auch schreibt.~'], t, T_TXT, 380, 70);
  ground(1300, 300, 780);
  fig({ x: 540, y: 1300, s: 1.5, mood: 'calm', glow: 24 * appear(t, T_TXT + 0.4, 0.6) }, t);
}
function sceneShare(t) {
  headline(['Schick das jemandem,', '~der immer zuerst schreibt.~'], t, T_SHARE, 420, 64);
  ground(1220, 220, 860);
  fig({ x: 540, y: 1220, s: 1.5, mood: 'smile' }, t);
  label('Wer schreibt bei euch zuerst? ↓', W / 2, 1330, WHITE, 46, appear(t, T_SHARE + 0.6, 0.4));
}
function sceneLoop(t) { sceneChat(0); }
const PLAN = [[0, sceneChat], [T_STOP - 0.1, sceneStop], [T_TXT - 0.1, sceneTxt], [T_SHARE - 0.1, sceneShare], [T_LOOP, sceneLoop]];
