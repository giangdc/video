// Phan dung chung cho cac video: net ve, nhan vat, phu de, chuyen canh.
import { ExplainerStage } from "/core/runtime/stage.js";
import { TAU, clamp, smoothstep, Easing, createRng } from "/core/runtime/motion.js";
export { TAU, clamp, lerp, smoothstep, Easing, createRng } from "/core/runtime/motion.js";
const { abs, max, min } = Math;
export let st, c;
export function mo({ id, title, dur, cues, events }) {
  st = new ExplainerStage({ id, title, aspect: "9:16", duration: dur, fps: 30, bg: "#FFE9C9", bgm: "none", captions: cues,
    events: events.sort((a, b) => a[0] - b[0]).map(([t, sfx, gain]) => ({ t, sfx, gain })) });
  c = st.ctx; return st;
}
/* moc(cues): T = luc bat dau tung canh, cue(s, i) = luc bat dau cau i cua canh s */
export function moc(cues) {
  const n = max(...cues.map((q) => q.s)) + 1, S = Array.from({ length: n }, (_, s) => cues.filter((q) => q.s === s));
  return { T: S.map((q, i) => i ? q[0].start - .16 : 0), cue: (s, i) => S[s][i].start };
}
export const FONT = '"Noto Sans", sans-serif', INK = "#33231C";
export const SKIN = "#F6CDA8", DAD = "#E9B88E", HAIR = "#3B2820";
export const pop = (t, t0, d = .38) => t < t0 ? 0 : Easing.easeOutBack ? Easing.easeOutBack(clamp((t - t0) / d)) : smoothstep(0, 1, (t - t0) / d);
export const at = (x, y, s, r, f) => { c.save(); c.translate(x, y); c.rotate(r || 0); c.scale(s, s); f(); c.restore(); };
export const rr = (x, y, w, h, r, fill, stroke, lw = 6) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
export const el = (x, y, a, b, fill, stroke, lw = 6, r = 0) => { c.beginPath(); c.ellipse(x, y, a, b, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
export const line = (p, w, col) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.lineWidth = w; c.strokeStyle = col; c.lineCap = c.lineJoin = "round"; c.stroke(); };
export const curve = (x0, y0, x1, y1, x2, y2, w, col) => { c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x1, y1, x2, y2); c.lineWidth = w; c.strokeStyle = col; c.lineCap = "round"; c.stroke(); };
export const txt = (s, x, y, size, o = {}) => st.drawText(s, x, y, { size, weight: 900, family: FONT, color: INK, align: "center", baseline: "middle", maxWidth: 900, ...o });
// chu co vien trang day, doc ro tren moi nen
export const big = (s, x, y, size, o = {}) => txt(s, x, y, size, { strokeColor: "#FFFFFF", strokeWidth: size * .2, ...o });

/* ── Be (hinh ve, khong phai chan dung that) ── */
export function kid(x, y, s, t, { mood = "smile", armL = [-120, 90], armR = [120, 90], lookX = 0, lookY = 0, tilt = 0, sleep = false, body = "#4FB6A8" } = {}) {
  at(x, y, s, tilt, () => {
    rr(-95, 95, 190, 210, 70, body); rr(-95, 175, 190, 26, 0, "#FFFFFF66");
    curve(-80, 135, -120, 130, armL[0], armL[1], 44, body); el(armL[0], armL[1], 27, 27, SKIN);
    curve(80, 135, 120, 130, armR[0], armR[1], 44, body); el(armR[0], armR[1], 27, 27, SKIN);
    el(-128, 8, 24, 28, SKIN); el(128, 8, 24, 28, SKIN);
    el(0, 0, 132, 122, SKIN);
    c.beginPath(); c.moveTo(-133, -8); c.bezierCurveTo(-140, -150, 140, -150, 133, -8); c.quadraticCurveTo(95, -72, 20, -62); c.quadraticCurveTo(-70, -52, -133, -8); c.fillStyle = HAIR; c.fill();
    curve(0, -118, 6, -150, 32, -152, 13, HAIR);
    const bl = sleep || (t % 2.9) > 2.78;
    for (const q of [-48, 48]) bl ? curve(q - 17, 16, q, 29, q + 17, 16, 8, INK) : (el(q + lookX, 14 + lookY, 14, 17, INK), el(q + lookX + 5, 8 + lookY, 5, 5, "#fff"));
    el(-82, 48, 23, 15, "#F58A7A66"); el(82, 48, 23, 15, "#F58A7A66");
    if (mood === "smile") curve(-26, 54, 0, 82, 26, 54, 8, INK);
    if (mood === "grin") { c.beginPath(); c.moveTo(-36, 50); c.quadraticCurveTo(0, 104, 36, 50); c.closePath(); c.fillStyle = "#9B3340"; c.fill(); rr(-20, 50, 40, 11, 4, "#fff"); }
    if (mood === "o") el(0, 64, 13, 17, "#9B3340");
    if (mood === "flat") line([[-20, 62], [20, 58]], 8, INK);
    if (!sleep && mood === "grin") { curve(-66, -22, -48, -32, -30, -20, 8, HAIR); curve(30, -20, 48, -32, 66, -22, 8, HAIR); }
  });
}
/* ── Bo (hinh ve) ── */
export function dad(x, y, s, t, { mood = "tired", tilt = 0, eye = 0 } = {}) {
  at(x, y, s, tilt, () => {
    rr(-150, 135, 300, 330, 90, "#3F6FB5"); rr(-36, 95, 72, 80, 26, DAD);
    el(-128, 12, 22, 30, DAD); el(128, 12, 22, 30, DAD); rr(-126, -125, 252, 262, 112, DAD);
    c.beginPath(); c.moveTo(-130, -18); c.bezierCurveTo(-150, -175, 150, -175, 130, -18); c.quadraticCurveTo(112, -78, 40, -80); c.lineTo(-60, -66); c.quadraticCurveTo(-112, -60, -130, -18); c.fillStyle = "#231A17"; c.fill();
    const bl = (t % 3.3) > 3.18;
    for (const q of [-50, 50]) { bl ? line([[q - 15, 12], [q + 15, 12]], 7, INK) : el(q + eye, 12, 12, 14, INK); if (mood === "tired") curve(q - 20, 34, q, 44, q + 20, 34, 5, "#B9835C"); }
    const b = mood === "tired" ? 9 : 0; line([[-74, -20 + b], [-30, -28 - b / 2]], 10, "#231A17"); line([[30, -28 - b / 2], [74, -20 + b]], 10, "#231A17");
    curve(-6, 24, 8, 46, -6, 50, 6, "#B9835C");
    mood === "tired" ? line([[-24, 84], [24, 80]], 8, INK) : curve(-34, 72, 0, 104, 34, 72, 8, INK);
  });
}
export function bowl(x, y, s, r, full) {
  at(x, y, s, r, () => {
    if (full) { c.beginPath(); c.moveTo(-135, -48); c.bezierCurveTo(-110, -150, 110, -150, 135, -48); c.fillStyle = "#FFFDF6"; c.fill(); for (let i = 0; i < 16; i++) el(-95 + (i % 8) * 27, -62 - (i > 7 ? 32 : 0) - (i % 3) * 5, 10, 5, "#E9E0CC", null, 0, i); }
    c.beginPath(); c.moveTo(-160, -50); c.lineTo(160, -50); c.bezierCurveTo(150, 60, 90, 92, 55, 95); c.lineTo(-55, 95); c.bezierCurveTo(-90, 92, -150, 60, -160, -50); c.closePath(); c.fillStyle = "#F2654A"; c.fill();
    rr(-168, -64, 336, 28, 14, "#FF8368"); rr(-60, 88, 120, 20, 8, "#CF4A33");
    for (const q of [-80, 0, 80]) el(q, 15, 17, 17, "#FFE3A8");
  });
}
export const bg = (a, b) => { const g = c.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(-300, -300, 1680, 2520); };
export const table = (y, top, side) => { c.fillStyle = top; c.fillRect(-300, y, 1680, 60); c.fillStyle = side; c.fillRect(-300, y + 60, 1680, 1200); };


/* tieu de co so thu tu, ca cum luon nam giua */
export function so(n, title, t, t0, y = 330, size = 88) {
  const p = pop(t, t0); if (p <= 0) return;
  c.font = `900 ${size}px ${FONT}`; const w0 = c.measureText(title).width, k = min(1, 730 / w0), w = w0 * k, x = -(w + 165) / 2;
  at(540, y, p, 0, () => { rr(x, -68, 136, 136, 68, "#D8402A", "#fff", 10); txt(String(n), x + 68, 2, 94, { color: "#fff" }); big(title, x + 165 + w / 2, 0, size * k); });
}
function caption(t, cues) {
  const q = cues.find((k) => t >= k.start - .04 && t < k.end + .1); if (!q || q.s === 0 && t < .05) return;
  c.font = `900 50px ${FONT}`; const L = [""];
  for (const x of q.text.split(" ")) { const n = (L[L.length - 1] + " " + x).trim(); c.measureText(n).width > 760 ? L.push(x) : L[L.length - 1] = n; }
  const W = max(...L.map((l) => c.measureText(l).width)) + 64, H = L.length * 66 + 34, y = 1555;
  rr(500 - W / 2, y - H / 2, W, H, 26, "#1E1512E6"); L.forEach((l, i) => txt(l, 500, y + (i - (L.length - 1) / 2) * 66, 50, { color: "#FFFFFF", role: "caption" }));
}
/* chay(canh[], T, cues, luc rung may) */
export function chay(SC, T, cues, hit = 99) {
  document.fonts.ready.then(() => st.start((t) => {
    let i = 0; while (i < SC.length - 1 && t >= T[i + 1]) i++;
    const u = t - T[i], sh = i === 0 && t > hit ? 22 * Math.exp(-(t - hit) * 9) : 0, inn = i ? 1 - Easing.easeOutCubic(clamp(u / .22)) : 0;
    c.fillStyle = "#FFE9C9"; c.fillRect(0, 0, 1080, 1920);
    if (inn > 0) { c.save(); c.translate(-1080 * (1 - inn), 0); SC[i - 1](T[i] - .001); c.restore(); }
    c.save(); c.translate(1080 * inn, 0); c.beginPath(); c.rect(0, 0, 1080, 1920); c.clip();
    st.useCamera({ zoom: 1 + min(.03, u * .008), shake: sh, t }, () => SC[i](t)); c.restore();
    caption(t, cues);
  }));
}
