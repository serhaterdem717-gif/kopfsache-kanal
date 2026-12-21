// ---------- Farb-Stil (lila, bunte Figuren, riesiges gelbes Wort) ----------
BG_IN = '#4a3596'; BG_OUT = '#170f3d';
const ME = '#4fd1c5', YEL = '#ffe066', FLOOR = '#6c5bbf', FCOL = ['#ff9f43', '#ff6b9a', '#7aa2ff', '#ffb86b'];
function floor(y = 1450) { X.save(); X.fillStyle = 'rgba(20,12,60,0.55)'; X.fillRect(0, y, W, H - y); stroke(FLOOR, 6); path([[0, y], [W, y]]); X.restore(); }
function kickerF(lines, kick, a = 1) {
  X.save(); X.globalAlpha *= a; label(kick, W / 2, 110, YEL, 44); richText(lines, W / 2, 230, 74, 1, 900);
  X.fillStyle = YEL; X.shadowColor = YEL; X.shadowBlur = 16; rrect(W / 2 - 90, 345, 180, 10, 5); X.fill(); X.restore();
}
function bigWord(txt, sub, t, t0, t1, y = 690) {
  const a = appear(t, t0, 0.18) * (1 - eo((t - t1 + 0.12) / 0.12)); if (a <= 0) return;
  X.save(); X.globalAlpha *= a; X.translate(W / 2, y); X.font = `900 168px ${FONT}`;
  const fit = Math.min(1, 980 / X.measureText(txt).width); const s = back(cl((t - t0) / 0.25)) * fit; X.scale(s, s);
  X.textAlign = 'center'; X.textBaseline = 'middle';
  X.lineWidth = 18; X.strokeStyle = '#1b1240'; X.lineJoin = 'round'; X.strokeText(txt, 0, 0);
  X.fillStyle = YEL; X.shadowColor = 'rgba(255,224,102,0.6)'; X.shadowBlur = 30; X.fillText(txt, 0, 0); X.restore();
  if (sub) label(sub, W / 2, y + 125, WHITE, 46, a);
}
