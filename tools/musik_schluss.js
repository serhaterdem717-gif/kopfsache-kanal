
// ---------- gemeinsamer Schluss (tools/musik_schluss.js) ----------
const WIPE = 0.32;
function background() {
  X.shadowBlur = 0; X.globalAlpha = 1;
  const g = X.createRadialGradient(W / 2, H * 0.45, 100, W / 2, H * 0.45, 1250);
  g.addColorStop(0, BG_IN || '#17171b'); g.addColorStop(1, BG_OUT || '#050506');
  X.fillStyle = g; X.fillRect(0, 0, W, H);
}
function punch(t) {
  let k = -1, s0 = 0; EVENTS.forEach((s, i) => { if (t >= s) { k = i; s0 = s; } });
  if (k <= 0) return 1;
  const target = k % 2 ? PUNCH_Z : 1.0, prev = k % 2 ? 1.0 : PUNCH_Z;
  return lerp(prev, target, eo((t - s0) / 0.12));
}
function camera(t, start, fn) {
  const z = (1 + 0.03 * (1 - eo((t - start) / 0.7)) + 0.02 * ease((t - start) / 6)) * punch(t);
  X.save(); X.translate(W / 2, H * 0.48); X.scale(z, z); X.translate(-W / 2, -H * 0.48);
  fn(t); X.restore();
}
function draw(t) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; background();
  let i = 0; for (let k = 0; k < PLAN.length; k++) if (t >= PLAN[k][0]) i = k;
  const [s, fn] = PLAN[i];
  const u = (t - s) / WIPE;
  if (i > 0 && u < 1) {
    const e = ease(u), xl = lerp(-300, W + 300, e);
    camera(t, PLAN[i - 1][0], PLAN[i - 1][1]);
    X.save(); X.beginPath(); X.moveTo(-400, 0); X.lineTo(xl + 260, 0); X.lineTo(xl - 260, H); X.lineTo(-400, H); X.closePath(); X.clip();
    background(); camera(t, s, fn); X.restore();
    stroke(WHITE, 5, 20); path([[xl + 260, 0], [xl - 260, H]]);
  } else camera(t, s, fn);
}
function init() {}
</script></body></html>
