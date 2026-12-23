import { mo, moc, chay, c, TAU, clamp, lerp, smoothstep, Easing, createRng, INK, SKIN, pop, at, rr, el, line, curve, txt, big, kid, dad, bg, table, so } from "../chung.js";
import { car, mat, potty, toilet, nap, bear, cup, book, tick, cross, noi, the } from "../do-vat.js";
import { DUR, CUES } from "./cues.js";
const { sin, cos, PI, abs, min, max } = Math, { T, cue } = moc(CUES), RED = "#D8402A";
const W = T.slice(1).map((t) => [t - .05, "whoosh", .35]);
mo({ id: "tiktok-2a", title: "Con ăn vạ giữa siêu thị", dur: DUR, cues: CUES, events: [[.12, "stamp", .8], [cue(0, 1), "pop", .6], ...W, [cue(1, 1), "whoosh", .25], [cue(2, 1), "pop", .5], [cue(3, 1), "glitch", .3], [cue(4, 0) + .1, "chime", .5], [cue(4, 1) + .5, "stamp", .6]] });
// ke hang sieu thi: hang hoa co mat, quay lai nhin
function ke(t, nhin) {
  bg("#FFF0C9", "#FFE1A0"); const m = ["#F2654A", "#4C8FD6", "#F2C230", "#4FB6A8", "#8C6BD1", "#F2A33A"];
  for (let h = 0; h < 2; h++) { const y = 830 + h * 235; for (let i = 0; i < 6; i++) { const x = 110 + i * 172, w = 124, H = 150 + (i * 37 + h * 20) % 40, k = m[(i + h * 2) % 6]; rr(x - w / 2, y - H, w, H, 18, k); rr(x - w / 2, y - H, w, 26, 12, "#FFFFFF66");
    if (nhin > 0) for (const q of [-26, 26]) { el(x + q, y - 92, 22 * nhin, 25 * nhin, "#fff", INK, 5); el(x + q + clamp((540 - x) / 60, -8, 8), y - 85, 9 * nhin, 10 * nhin, INK); } } rr(-20, y, 1120, 26, 0, "#B9713F"); }
  table(1290, "#D7E4EA", "#BFD0D9"); for (let i = 0; i < 5; i++) line([[i * 270 - 60, 1350], [i * 330 - 190, 1920]], 5, "#A9BDC8");
}
const nam = (t, x, y, s) => at(x, y + sin(t * 22) * 5, s, -PI / 2 + sin(t * 9) * .05, () => { // be nam ngua, chan dap
  for (const q of [-45, 45]) { const k = sin(t * 20 + q) * 34; line([[q, 280], [q + k, 390]], 46, "#3F6FB5"); el(q + k, 408, 36, 28, "#F2C230"); }
  kid(0, 0, 1, t, { mood: "o", body: "#F2A33A", armL: [-185, 40 + sin(t * 18) * 55], armR: [185, 40 - sin(t * 18) * 55] }); });
const het = (x, y, t, n = 3) => { for (let i = 0; i < n; i++) { const u = (t * 1.6 + i / n) % 1; c.globalAlpha = 1 - u; c.beginPath(); c.arc(x, y, 130 + u * 190, PI * .75, PI * 1.6); c.lineWidth = 16; c.strokeStyle = "#E0341F"; c.stroke(); c.globalAlpha = 1; } };
function s0(t) { ke(t, pop(t, cue(0, 1) - .1)); nam(t, 330, 1330, 1.05); het(330, 1330, t); if (t > .5) txt("OAAAA!", 270, 1130, 84 + sin(t * 20) * 5, { color: "#E0341F", strokeColor: "#fff", strokeWidth: 16 }); big("Con ăn vạ", 540, 300, 118); at(540, 455, 1 + .06 * Math.exp(-t * 7), 0, () => big("GIỮA SIÊU THỊ", 0, 0, 120, { color: RED })); }
function s1(t) {
  const b = t >= cue(1, 2) - .05, h = t >= cue(1, 1) - .05;
  if (b) { bg("#F9C6B4", "#F6A894"); dad(300, 930, 1.05, t, { mood: "tired" }); el(300, 1022, 34, 40, "#9B3340"); kid(790, 1080, 1.05, t, { mood: "o", body: "#F2A33A", armL: [-175, 20 + sin(t * 18) * 40], armR: [175, 20 - sin(t * 18) * 40] }); table(1390, "#D7E4EA", "#BFD0D9"); at(540, 620, pop(t, cue(1, 2)), sin(t * 30) * .02, () => big("OAAA!  OAAA!", 0, 0, 110, { color: "#E0341F" })); big("Mình hét theo?", 540, 330, 92); big("2 người ăn vạ!", 540, 460, 104, { color: RED }); return; }
  bg("#BFE6F5", "#DDF1EE"); const br = h ? sin(clamp((t - cue(1, 1)) / 1.7) * PI) : 0;
  for (let i = 3; i > 0; i--) el(540, 960, 260 + i * 60 + br * 130, 260 + i * 60 + br * 130, `rgba(255,255,255,${.22})`);
  dad(540, 940, 1.15 + br * .07, t, { mood: h ? "smile" : "tired" }); table(1430, "#8FC7A0", "#76B58A");
  if (!h) { big("Việc đầu tiên:", 540, 330, 96); at(540, 460, pop(t, T[1] + .3), 0, () => { big("dạy con", 0, 0, 100, { color: "#8A7F78" }); const k = clamp((t - T[1] - .9) / .25); if (k > 0) line([[-220, 26], [-220 + 440 * k, 26 - 40 * k]], 18, "#E0341F"); }); }
  else { big("Việc đầu tiên:", 540, 330, 96); at(540, 470, pop(t, cue(1, 1)), 0, () => big("HÍT THỞ", 0, 0, 140, { color: "#2D63B0" })); }
}
function s2(t) { bg("#CDEBDD", "#A7DAC4"); const k = smoothstep(T[2] + .2, T[2] + 1.1, t); big("Ngồi ngang tầm con", 540, 330, 88);
  dad(320, lerp(780, 1010, k), 1.0, t, { mood: "smile", eye: 7 }); kid(780, 1125, .95, t, { mood: "flat", body: "#F2A33A", lookX: -7, armL: [-105, 165], armR: [105, 165] }); el(733, 1185, 9, 13, "#6FB6E8"); table(1400, "#5BA98A", "#4C9478");
  if (k > .9) line([[455, 1022], [635, 1125]], 0.1, INK); noi(["Con giận vì không", "được mua, bố biết rồi."], 540, 640, 860, pop(t, cue(2, 1)), { h: 220, size: 62 }); }
function s3(t) { const b = t >= cue(3, 1) - .05; bg("#D9CDF3", "#C3B3EA"); big(b ? "Đang khóc to:" : "Ra chỗ vắng", 540, 330, 100); if (b) big("khoan giảng giải", 540, 465, 100, { color: RED }); else big("ngồi cạnh, chờ", 540, 465, 100, { color: "#5E429E" });
  rr(140, 1230, 800, 60, 24, "#B9713F"); rr(190, 1280, 44, 130, 10, "#9A5830"); rr(846, 1280, 44, 130, 10, "#9A5830");
  dad(340, 890, .85, t, { mood: "smile", eye: b ? 0 : 5 }); kid(740, 990, .82, t, { mood: b ? "o" : "flat", body: "#F2A33A", armL: [-105, 170], armR: [105, 170] }); rr(140, 1230, 800, 60, 24, "#B9713F"); table(1410, "#A78FDB", "#957BCD");
  if (b) { ["Vì sao con", "Phải ngoan", "Lần sau"].forEach((s, i) => { const u = (t - cue(3, 1) - i * .55) / .9; if (u > 0 && u < 1.3) { const q = clamp(u), h = max(0, u - 1) * 3; c.globalAlpha = 1 - clamp(h); txt(s, lerp(440, 590, q) - h * 60, 620 + i * 80 + h * 60, 56, { color: "#5E429E", alpha: 1 - clamp(h) }); c.globalAlpha = 1; } }); } }
function tim(x, y, s) { at(x, y, s, 0, () => { c.beginPath(); c.moveTo(0, 60); c.bezierCurveTo(-110, -20, -60, -95, 0, -40); c.bezierCurveTo(60, -95, 110, -20, 0, 60); c.fillStyle = "#E8453C"; c.fill(); }); }
function s4(t) { const b = t >= cue(4, 1) - .05; bg("#FFD1C2", "#FFAE96");
  if (!b) { big("Con dịu rồi", 540, 330, 100); big("mới ôm, mới nói", 540, 465, 104, { color: RED }); dad(470, 950, 1.1, t, { mood: "smile", eye: 5, tilt: .06 }); kid(700, 1110, .95, t, { mood: "smile", body: "#F2A33A", tilt: -.14, armL: [-150, 110], armR: [90, 170] }); curve(330, 1160, 520, 1330, 800, 1255, 74, "#3F6FB5"); el(815, 1250, 42, 42, "#E9B88E"); table(1430, "#F2B25C", "#DE9A42"); for (let i = 0; i < 4; i++) { const u = (t * .5 + i / 4) % 1; c.globalAlpha = sin(u * PI); tim(330 + i * 140, 800 - u * 190, .6); c.globalAlpha = 1; } }
  else { big("Món kia vẫn", 540, 330, 100); big("KHÔNG MUA", 540, 470, 130, { color: RED }); rr(100, 1130, 880, 30, 10, "#B9713F"); car(540, 1055, 1.7); table(1400, "#F2B25C", "#DE9A42"); const p = pop(t, cue(4, 1) + .5); if (p > 0) cross(790, 850, p * 1.7); kid(270, 1300, .62, t, { mood: "smile", lookX: 6, lookY: -6, body: "#F2A33A" }); dad(800, 1330, .55, t, { mood: "smile" }); table(1430, "#F2B25C", "#DE9A42"); } }
function s5(t) { bg("#FFE08A", "#FFC05C"); big("Nhà bạn từng gặp", 540, 330, 92); at(540, 470, pop(t, cue(5, 0) + .1), 0, () => big("cảnh này chưa?", 0, 0, 116, { color: RED })); dad(300, 1010, .95, t, { mood: "smile", eye: 4 }); kid(760, 1110, 1.05, t, { mood: "grin", body: "#F2A33A", armR: [160, -10 + sin(t * 9) * 25] }); table(1430, "#F2A33A", "#E08F27"); the("Giơ tay nào!", 540, 670 + sin(t * 6) * 8, 480, pop(t, cue(5, 0) + .6), { size: 60 }); }
chay([s0, s1, s2, s3, s4, s5], T, CUES, .12);
