import { mo, moc, chay, c, TAU, clamp, lerp, smoothstep, Easing, createRng, INK, SKIN, pop, at, rr, el, line, curve, txt, big, kid, bg, table, so } from "../chung.js";
import { DUR, CUES } from "./cues.js";
const { sin, cos, PI, abs, min } = Math, { T, cue } = moc(CUES);
const NEM = [.3, 1.2], BAY = .55;            // cac lan nem bong o canh 3
mo({ id: "tiktok-1b", title: "3 trò chơi 0 đồng", dur: DUR, cues: CUES, events: [
  [.12, "whoosh", .5], [.62, "stamp", .6], ...T.slice(1).map((t) => [t - .05, "whoosh", .35]),
  [cue(1, 1) + .45, "pop", .5], [cue(1, 1) + .95, "pop", .5], [cue(1, 2) + .1, "pop", .5],
  ...NEM.map((d) => [T[3] + d + BAY, "pop", .55]), [cue(3, 2) + .25, "marker", .7],
  [cue(4, 0) + .1, "pop", .4], [cue(4, 0) + .4, "pop", .4], [cue(4, 0) + .7, "pop", .4], [cue(5, 0) + .1, "chime", .5]] });
const MAU = [["#F2654A", "#FFE3A8"], ["#4C8FD6", "#FFFFFF"], ["#8C6BD1", "#F2C230"]];
function sock(x, y, s, r, [a, b]) {
  at(x, y, s, r, () => {
    c.beginPath(); c.moveTo(-38, -110); c.lineTo(38, -110); c.lineTo(38, 20); c.quadraticCurveTo(42, 48, 80, 58); c.quadraticCurveTo(122, 72, 108, 106); c.quadraticCurveTo(98, 122, 60, 120); c.lineTo(0, 118); c.quadraticCurveTo(-40, 112, -38, 60); c.closePath(); c.fillStyle = a; c.fill();
    c.save(); c.clip(); c.fillStyle = b; c.fillRect(-50, -70, 100, 20); c.fillRect(-50, -30, 100, 20); el(112, 92, 34, 40, b); c.restore();
    rr(-46, -124, 92, 34, 14, b);
  });
}
function basket(x, y, s, r) { at(x, y, s, r, () => { c.beginPath(); c.moveTo(-190, -90); c.lineTo(190, -90); c.lineTo(150, 130); c.lineTo(-150, 130); c.closePath(); c.fillStyle = "#D9A25F"; c.fill(); for (let i = 0; i < 3; i++) line([[-172 + i * 9, -35 + i * 52], [172 - i * 9, -35 + i * 52]], 9, "#B57F40"); for (let i = -3; i < 4; i++) line([[i * 50, -80], [i * 41, 125]], 7, "#B57F40"); rr(-205, -115, 410, 42, 21, "#EDBB79"); }); }
const R = createRng(5), ROI = Array.from({ length: 11 }, (_, i) => [R() * 2 - 1, R(), R(), i % 3]);

function s0(t) {
  bg("#FFD1C2", "#FFAE96"); const k = Easing.easeOutCubic(clamp(t / .45));
  kid(540, 960, 1.15, t, { mood: "grin", armL: [-135, -70], armR: [135, -70], lookY: 5 });
  table(1310, "#9FD3B4", "#82BF9B");
  // tat bay ra khoi ro ngay tu khung hinh dau
  ROI.forEach(([a, b, d, m], i) => { const u = t - .02 - b * .75; if (u < 0) return; const g = min(1, u / .5), x = 540 + a * 400 * g, y = lerp(860, 1345 + d * 130, g * g); sock(x, y, .82, a * 2 + (1 - g) * 5, MAU[m]); });
  basket(540, 815, 1.0, lerp(1.9, PI, k) + sin(t * 11) * .05 * (t < 2 ? 1 : 0));
  big("3 trò chơi", 540, 300, 104); at(540, 470, 1 + .06 * Math.exp(-t * 7), 0, () => big("0 ĐỒNG", 0, 0, 140, { color: "#D8402A" })); big("cho bé 2-3 tuổi", 540, 620, 70);
}
function s1(t) {
  bg("#FFE3A3", "#FFCB7A"); so(1, "Tìm đôi cho tất", t, T[1] + .1);
  kid(540, 850, 1.0, t, { mood: t > cue(1, 1) + .4 ? "grin" : "o", lookY: 5, armL: [-150, 170], armR: [150, 170] }); table(1130, "#F2B25C", "#DE9A42");
  MAU.forEach((m, i) => {
    const t0 = i < 2 ? cue(1, 1) + i * .5 : cue(1, 2) - .3, k = smoothstep(t0, t0 + .4, t), X = 230 + i * 300;
    const st0 = [[840, 1240], [190, 1400], [520, 1245]][i], st1 = [[330, 1235], [900, 1405], [560, 1410]][i];
    sock(lerp(st0[0], X - 45, k), lerp(st0[1], 1325, k), .84, lerp(1.1 + i, 0, k), m); sock(lerp(st1[0], X + 32, k), lerp(st1[1], 1325, k), .84, lerp(-.9 - i, 0, k), m);
    const h = t - t0 - .4; if (h > 0) at(X + 10, 1165, pop(t, t0 + .4), 0, () => { el(0, 0, 40, 40, "#3FA66B", "#fff", 7); line([[-17, 1], [-4, 15], [19, -13]], 10, "#fff"); });
  });
}
// duong bang dinh: doan thang roi duong cong
const P = (u) => u < .42 ? [lerp(170, 520, u / .42), 1285] : [lerp(520, 860, (u - .42) / .58), 1285 - 150 * sin((u - .42) / .58 * PI * 1.5) * .95];
function s2(t) {
  bg("#BFE6F5", "#DDF1EE"); so(2, "Đi trên dây", t, T[2] + .1); table(960, "#EBCB9A", "#E2BD85");
  for (let i = 0; i < 6; i++) line([[-20, 1080 + i * 90], [1100, 1080 + i * 90]], 4, "#CFA76B");
  const d = smoothstep(cue(2, 1) - .1, cue(2, 1) + 1.6, t), pts = []; for (let i = 0; i <= 60 * d; i++) pts.push(P(i / 60));
  if (pts.length > 1) { line(pts, 50, "#FFFDF6"); line(pts, 38, "#5BA9E0"); }
  const [hx, hy] = P(d); if (d > 0 && d < 1) { el(hx, hy - 26, 56, 56, "#5BA9E0", INK, 7); el(hx, hy - 26, 24, 24, "#FFFDF6", INK, 6); }
  const w = clamp((t - cue(2, 1) - .5) / (T[3] - cue(2, 1) - .6)), [x, y] = P(w * .97), go = w > 0 && w < 1;
  // chan be
  const f = go ? sin(t * 13) * 16 : 0; line([[x - 26, y - 62], [x - 26 + f, y - 6]], 30, SKIN); line([[x + 26, y - 62], [x + 26 - f, y - 6]], 30, SKIN);
  at(x, y - 40, 1, sin(t * 4.5) * .09, () => kid(0, -265 - (go ? abs(sin(t * 13)) * 7 : 0), .8, t, { mood: w > .9 ? "grin" : "o", lookY: 6, body: "#F2A33A", armL: [-215, 95 + sin(t * 4.5) * 40], armR: [215, 95 - sin(t * 4.5) * 40] }));
}
function s3(t) {
  bg("#D9CDF3", "#C3B3EA"); so(3, "Ném bóng vào hộp", t, T[3] + .1); table(1390, "#A78FDB", "#957BCD");
  const u = t - T[3]; let n = 0; NEM.forEach((d) => { if (u > d + BAY) n++; });
  const last = NEM.filter((d) => u >= d).pop(), v = last === undefined ? -1 : (u - last) / BAY, hit = v > 1 ? Math.exp(-(v - 1) * 4) : 0;
  kid(235, 1165, .86, t, { mood: n ? "grin" : "smile", body: "#F2654A", lookX: 7, armL: [-110, 150], armR: v >= 0 && v < 1.2 ? [170, -10] : [150, 70] });
  table(1390, "#A78FDB", "#957BCD");
  at(790, 1390, 1 + hit * .05, 0, () => { rr(-190, -400, 380, 400, 14, "#C98F55"); rr(-190, -400, 380, 46, 10, "#B57A41"); el(0, -205, 118, 118, "#4A2C1A"); txt("HỘP CŨ", 0, -40, 42, { color: "#7A4B22" }); });
  if (v >= 0 && v < 1) { const x = lerp(370, 790, v), y = lerp(1140, 1185, v) - 330 * sin(v * PI), r = lerp(80, 62, v); el(x, y, r, r, "#F2C230", INK, 7); curve(x - r * .7, y, x, y + r * .5 * sin(t * 9), x + r * .7, y, 7, INK); }
  else if (t < cue(3, 1)) { el(375, 1165, 80, 80, "#F2C230", INK, 7); curve(319, 1165, 375, 1195, 431, 1165, 7, INK); }
  if (t > cue(3, 1) - .05) at(540, 640, pop(t, cue(3, 1) - .05), 0, () => {
    rr(-430, -165, 860, 330, 36, "#FFFDF6", INK, 8);
    el(-215, -25, 88, 88, "#F2C230", INK, 7); curve(-277, -25, -215, 10, -153, -25, 7, INK); txt("Bóng to", -215, 118, 52, { color: "#2E8B57" });
    el(175, -5, 24, 24, "#4C8FD6", INK, 6); el(245, 0, 20, 20, "#F2654A", INK, 6); el(210, -52, 18, 18, "#4FB6A8", INK, 6); txt("Bi, bóng nhỏ", 215, 118, 52, { color: "#D8402A" });
    const k = clamp((t - cue(3, 2) - .2) / .25); if (k > 0) { line([[125, -95], [125 + 180 * k, -95 + 160 * k]], 20, "#E0341F"); if (k >= 1) line([[305, -95], [125, 65]], 20, "#E0341F"); }
  });
}
function s4(t) {
  bg("#CDEBDD", "#A7DAC4"); const a = cue(4, 0);
  big("Mỗi trò chỉ", 540, 330, 88); big("5-10 phút", 540, 470, 144, { color: "#D8402A" });
  at(540, 790, 1, 0, () => { el(0, 0, 190, 190, "#FFFDF6", INK, 14); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 165, -PI / 2, -PI / 2 + TAU / 6 * smoothstep(a, a + 1.6, t)); c.closePath(); c.fillStyle = "#FFB870"; c.fill(); for (let i = 0; i < 12; i++) { const q = i * TAU / 12; line([[sin(q) * 148, -cos(q) * 148], [sin(q) * 164, -cos(q) * 164]], 9, INK); } const m = TAU / 6 * smoothstep(a, a + 1.6, t); line([[0, 0], [sin(m) * 135, -cos(m) * 135]], 13, "#D8402A"); el(0, 0, 14, 14, INK); });
  const doi = t > cue(4, 1), chon = doi ? Math.floor((t - cue(4, 1)) / .6) % 3 : -1;
  ["Tìm đôi", "Đi trên dây", "Ném bóng"].forEach((s, i) => { const p = pop(t, a + .1 + i * .3); if (p > 0) at(205 + i * 335, 1230, p * (chon === i ? 1.08 : 1), 0, () => { rr(-150, -170, 300, 340, 34, chon === i ? "#FFE9A8" : "#FFFDF6", INK, 7); if (i === 0) { sock(-45, -30, .7, 0, MAU[0]); sock(25, -30, .7, 0, MAU[0]); } if (i === 1) curve(-95, 20, 0, -190, 95, 20, 32, "#5BA9E0"); if (i === 2) el(0, -45, 72, 72, "#F2C230", INK, 7); txt(s, 0, 118, 48, { maxWidth: 270 }); }); });
}
function s5(t) {
  bg("#7D9BC4", "#A9C0DC"); rr(150, 700, 780, 640, 34, "#FFF3D9"); rr(190, 740, 700, 560, 18, "#5E7FAE");
  c.save(); c.beginPath(); c.rect(190, 740, 700, 560); c.clip(); for (let i = 0; i < 34; i++) { const x = 190 + (i * 137) % 720, y = 700 + ((i * 211 + t * 900) % 680); line([[x, y], [x - 12, y + 46]], 7, "#CFE3F7"); } c.restore();
  line([[540, 740], [540, 1300]], 18, "#FFF3D9");
  kid(330, 1190, .95, t, { mood: "smile", body: "#F2A33A", lookY: -4, armR: [140, 40] }); table(1440, "#E0A765", "#C98F4E");
  at(735, 1185, pop(t, cue(5, 0) + .1) * (1 + sin(t * 6) * .03), .05, () => { rr(-125, -160, 250, 320, 34, "#F2C230", INK, 9); c.beginPath(); c.moveTo(-58, -95); c.lineTo(58, -95); c.lineTo(58, 85); c.lineTo(0, 35); c.lineTo(-58, 85); c.closePath(); c.fillStyle = "#fff"; c.fill(); });
  big("LƯU LẠI", 540, 350, 150, { color: "#D8402A" }); big("cho ngày mưa", 540, 505, 104);
}
chay([s0, s1, s2, s3, s4, s5], T, CUES);
