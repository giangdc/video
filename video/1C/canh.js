import { mo, moc, chay, c, TAU, clamp, lerp, smoothstep, Easing, INK, SKIN, pop, at, rr, el, line, curve, txt, big, kid, dad, bg, table, so } from "../chung.js";
import { DUR, CUES } from "./cues.js";
const { sin, cos, PI, abs, min } = Math, { T, cue } = moc(CUES);
const STOP = .42;                                    // ngon tay khung lai
mo({ id: "tiktok-1c", title: "5 câu hỏi trước khi mua đồ cho bé", dur: DUR, cues: CUES, events: [
  [.05, "whoosh", .5], [STOP, "stamp", .9], ...T.slice(1).map((t) => [t - .05, "whoosh", .35]),
  ...[0, 1, 2, 3].map((i) => [cue(1, 0) + .1 + i * .3, "pop", .4]), [cue(2, 0), "pop", .6], [cue(2, 1), "pop", .6], [cue(2, 1) + .9, "marker", .7],
  [cue(3, 0), "pop", .6], [cue(4, 0), "pop", .6], [cue(4, 0) + .8, "data_tick", .6], [cue(5, 0), "pop", .6], [cue(5, 0) + .5, "whoosh", .4], [cue(5, 1) + .1, "chime", .55], [cue(6, 0), "pop", .6]] });
function car(x, y, s, r = 0, col = "#F2654A") { at(x, y, s, r, () => { c.beginPath(); c.moveTo(-70, -40); c.quadraticCurveTo(-55, -110, 0, -110); c.quadraticCurveTo(60, -110, 78, -40); c.closePath(); c.fillStyle = col; c.fill(); rr(-48, -90, 44, 46, 10, "#CDEBFA"); rr(8, -90, 44, 46, 10, "#CDEBFA"); rr(-135, -48, 270, 82, 34, col); for (const q of [-72, 72]) { el(q, 38, 36, 36, INK); el(q, 38, 15, 15, "#F7F1E4"); } el(120, -12, 11, 11, "#FFE08A"); }); }
const X = (x, y, r, k) => { line([[x - r, y - r], [x - r + 2 * r * min(1, k * 2), y - r + 2 * r * min(1, k * 2)]], 20, "#E0341F"); if (k > .5) line([[x + r, y - r], [x + r - 2 * r * (k * 2 - 1), y - r + 2 * r * (k * 2 - 1)]], 20, "#E0341F"); };

function s0(t) {
  bg("#BFE0F7", "#8FC3EA"); const k = clamp(t / STOP), hit = t >= STOP, h = t - STOP;
  at(500, 1110, 1, -.04, () => {
    rr(-285, -455, 570, 960, 62, INK); rr(-260, -430, 520, 910, 42, "#FFFDF6"); rr(-225, -390, 450, 420, 28, "#FFE3A8"); car(0, -140 + abs(sin(t * 3)) * -8, 1.45);
    line([[-215, 90], [90, 90]], 22, "#D9D0BE"); line([[-215, 140], [-20, 140]], 22, "#EAE3D4"); rr(-225, 205, 450, 130, 65, hit ? "#C9C2B4" : "#F2654A"); txt("MUA NGAY", 0, 270, 66, { color: "#fff" });
  });
  // ban tay lao toi nut mua roi khung lai
  const q = k * k * (3 - 2 * k), hx = lerp(1010, 730, q) + (hit ? sin(h * 60) * 16 * Math.exp(-h * 7) : 0), hy = lerp(1700, 1470, q) + (hit ? smoothstep(.9, 1.5, h) * 60 : 0);
  at(hx, hy, 1.25, -.62, () => { rr(-62, 90, 150, 420, 60, "#3F6FB5"); rr(-70, 0, 166, 170, 60, "#E9B88E"); rr(-30, -140, 52, 200, 26, "#E9B88E"); for (let i = 0; i < 2; i++) rr(28 + i * 34, -8, 38, 90, 18, "#DDA878"); rr(-22, -134, 36, 40, 16, "#F9DCC4"); });
  if (hit) at(540, 800, pop(t, STOP, .25), -.07, () => { rr(-330, -115, 660, 230, 40, "#D8402A", "#fff", 14); txt("KHOAN!", 0, 6, 180, { color: "#fff", maxWidth: 600 }); });
  big("5 câu hỏi", 540, 330, 118); big("cứu ví bố mẹ", 540, 475, 112, { color: "#D8402A" });
}
function s1(t) {
  bg("#FFE3A3", "#FFCB7A"); big("5 câu hỏi", 540, 330, 118, { color: "#D8402A" }); big("trước khi mua", 540, 470, 92);
  dad(300, 935, 1.0, t, { mood: "tired", eye: 7 }); table(1390, "#F2B25C", "#DE9A42");
  const tc = cue(1, 0) + .1, hop = ["#F2654A", "#4C8FD6", "#8C6BD1", "#4FB6A8"];
  hop.forEach((m, i) => { const u = clamp((t - tc - i * .3) / .28); if (u > 0) at(620 + (i % 2) * 165, lerp(480, 1130 - (i > 1 ? 135 : 0), u * u), 1, 0, () => { rr(-76, -66, 152, 132, 14, m); rr(-14, -66, 28, 132, 0, "#FFFFFF88"); }); });
  c.beginPath(); c.moveTo(500, 1080); c.lineTo(910, 1080); c.lineTo(860, 1300); c.lineTo(545, 1300); c.closePath(); c.fillStyle = "#FFFFFFAA"; c.fill(); c.lineWidth = 13; c.strokeStyle = INK; c.stroke();
  for (let i = 1; i < 5; i++) line([[500 + i * 82, 1080], [545 + i * 63, 1300]], 6, INK); line([[500, 1080], [450, 1000], [395, 1000]], 15, INK); el(595, 1352, 36, 36, INK); el(815, 1352, 36, 36, INK);
}
function s2(t) {
  bg("#CDEBDD", "#A7DAC4"); table(1400, "#5BA98A", "#4C9478"); const b = t >= cue(2, 1) - .06;
  if (!b) {
    so(1, "Đúng tuổi chưa?", t, cue(2, 0) - .06);
    rr(230, 760, 620, 640, 26, "#4C8FD6"); rr(275, 890, 530, 330, 24, "#CDEBFA"); car(540, 1090, 1.5); txt("Ô TÔ", 540, 1310, 72, { color: "#fff" });
    const z = 1 + .22 * smoothstep(T[2] + .5, T[2] + 1, t); at(740, 800, z, .08, () => { el(0, 0, 112, 112, "#F2C230", "#fff", 12); txt("3+", 0, -12, 104); txt("tuổi", 0, 58, 42); });
    at(lerp(330, 735, smoothstep(T[2] + .3, T[2] + .95, t)), 805, 1.15, 0, () => { line([[118, 118], [230, 230]], 38, "#8A5A3C"); el(0, 0, 150, 150, null, INK, 20); });
  } else {
    so(2, "Có mảnh nhỏ?", t, cue(2, 1) - .06);
    const u = t - cue(2, 1); car(400, 1230, 1.75, sin(u * 18) * .05 * Math.exp(-u * 2)); at(775, 1000, 1, 0, () => {});
    // banh xe roi ra: manh nho
    const f = clamp((u - .3) / .5); [["#F2C230", 690, 1330], ["#4FB6A8", 800, 1350], ["#8C6BD1", 890, 1320]].forEach(([m, x, y], i) => { const g = clamp(f * 1.2 - i * .1); if (g > 0) el(lerp(480, x, g), lerp(1150, y, g) - 260 * sin(g * PI), 33, 33, m, INK, 7); });
    const p = pop(t, cue(2, 1) + .7); if (p > 0) at(540, 720, p, -.02, () => { rr(-390, -110, 780, 220, 34, "#fff", INK, 8); txt("Nhét vừa miệng", 0, -40, 72); txt("là dễ hóc!", 0, 48, 80, { color: "#D8402A" }); });
    const k = clamp((t - cue(2, 1) - .9) / .35); if (k > 0) X(790, 1310, 95, k);
  }
}
function s3(t) {
  const b = t >= cue(3, 1) - .06;
  if (!b) {
    bg("#BFE6F5", "#DDF1EE"); rr(150, 1230, 780, 210, 60, "#FFFFFF", "#B9CBD6", 8); table(1440, "#8DB8CC", "#7AA7BC");
    rr(500, 720, 60, 160, 20, "#A9B7C2"); rr(500, 700, 250, 62, 30, "#A9B7C2"); rr(700, 720, 54, 110, 16, "#A9B7C2");
    for (let i = 0; i < 5; i++) { const y = 830 + ((t * 700 + i * 80) % 400); rr(712 + (i % 2) * 14, y, 16, 60, 8, "#6FB6E8"); }
    car(600, 1190 + sin(t * 9) * 8, 1.5, sin(t * 9) * .06); for (let i = 0; i < 12; i++) { const r = 26 + (i % 4) * 12; el(260 + i * 52, 1245 - abs(sin(t * 3 + i)) * 40, r, r, "#FFFFFFDD", "#BFDDF0", 4); }
  } else {
    bg("#8E8794", "#6F6877"); c.fillStyle = "#7D7684"; c.fillRect(-300, -300, 840, 1700); table(1400, "#5C5462", "#4E4755");
    // goc nha, mang nhen
    line([[540, -100], [540, 1400]], 8, "#5C5462"); for (let i = 0; i < 5; i++) { const a = PI * (.12 + i * .19); line([[540, 640], [540 + cos(a) * 330, 640 + sin(a) * 330]], 4, "#D8D3DD"); } for (const r of [110, 200, 290]) { c.beginPath(); for (let i = 0; i < 5; i++) { const a = PI * (.12 + i * .19); c[i ? "lineTo" : "moveTo"](540 + cos(a) * r, 640 + sin(a) * r); } c.lineWidth = 4; c.strokeStyle = "#D8D3DD"; c.stroke(); }
    car(540, 1320, 1.6, 0, "#A8857D"); for (let i = 0; i < 9; i++) el(330 + i * 52, 1165 + (i % 3) * 22 + sin(t * 2 + i) * 6, 12, 8, "#CFC9D4AA");
    at(540, 505, pop(t, cue(3, 1)), 0, () => big("Khó rửa = nằm góc", 0, 0, 84, { color: "#D8402A" }));
  }
  so(3, "Có dễ rửa không?", t, cue(3, 0) - .06);
}
function s4(t) {
  bg("#D9CDF3", "#C3B3EA"); table(1430, "#A78FDB", "#957BCD"); so(4, "Tuần dùng mấy lần?", t, cue(4, 0) - .06);
  rr(90, 520, 900, 560, 40, "#FFFDF6", INK, 9); rr(90, 520, 900, 130, 40, "#8C6BD1"); txt("LỊCH TUẦN", 540, 588, 72, { color: "#fff" });
  ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].forEach((d, i) => { const x = i < 4 ? 210 + i * 220 : 320 + (i - 4) * 220, y = i < 4 ? 755 : 950, on = i === 5 && t > cue(4, 0) + .8; rr(x - 88, y - 76, 176, 152, 26, on ? "#FFE08A" : "#EFE9F9"); txt(d, x, y - (on ? 34 : 0), 58, { color: on ? INK : "#A79BC2" }); if (on) at(x, y + 42, pop(t, cue(4, 0) + .8) * .42, 0, () => car(0, 0, 1)); });
  const b = t >= cue(4, 1);
  kid(260, 1250, .72, t, { mood: "smile", body: "#4FB6A8", armR: b ? [165, 60] : [120, 90], lookX: b ? 7 : 0 }); kid(820, 1250, .72, t + 1, { mood: b ? "grin" : "smile", body: "#F2A33A", armL: b ? [-165, 60] : [-120, 90], lookX: b ? -7 : 0 }); table(1430, "#A78FDB", "#957BCD");
  if (b) { const u = t - cue(4, 1); car(lerp(420, 660, smoothstep(.1, 1, u)), 1300, .8); at(540, 1140, pop(t, cue(4, 1)), 0, () => { rr(-215, -48, 430, 96, 48, "#fff", INK, 7); txt("Mượn thử đã!", 0, 2, 54, { color: "#D8402A" }); }); }
}
function s5(t) {
  bg("#FFD1C2", "#FFAE96"); table(1430, "#C98F55", "#B57A41"); so(5, "Nhà có gì thay?", t, cue(5, 0) - .06);
  const o = smoothstep(cue(5, 0) + .4, cue(5, 0) + .9, t), b = t >= cue(5, 1) - .04;
  if (!b) {
    rr(170, 560, 740, 870, 24, "#A8683A"); rr(205, 595, 670, 800, 12, "#6E4022"); rr(205, 985, 670, 24, 0, "#A8683A");
    // noi, muoi, hop giay, coc
    rr(265, 810, 230, 150, 26, "#9AA9B5"); rr(245, 790, 270, 36, 18, "#BCC9D3"); el(380, 780, 20, 16, INK); line([[640, 950], [700, 740]], 20, "#C99A5B"); el(712, 715, 42, 54, "#C99A5B", null, 0, .3); rr(750, 860, 90, 100, 12, "#4FB6A8");
    rr(250, 1180, 270, 215, 10, "#D9A25F"); line([[385, 1180], [385, 1395]], 18, "#C08643"); rr(590, 1240, 110, 155, 12, "#F2C230"); rr(725, 1240, 110, 155, 12, "#F2654A");
    // hai canh tu mo ra
    for (const q of [0, 1]) { const w = 335 * (1 - o * .86); rr(q ? 875 - w : 205, 595, w, 800, 10, "#C98F55", "#A8683A", 8); el(q ? 875 - w + 30 : 205 + w - 30, 1000, 14, 14, "#F2C230"); }
    if (o > .8) [["Trống", 380, 700], ["Micro", 655, 655], ["Hang gấu", 385, 1125]].forEach(([s, x, y], i) => at(x, y, pop(t, cue(5, 0) + .85 + i * .18), 0, () => { rr(-125, -42, 250, 84, 42, "#fff", INK, 6); txt(s, 0, 2, 48, { maxWidth: 220 }); }));
  } else {
    dad(330, 960, 1.05, t, { mood: "smile", eye: 7, tilt: sin(t * 3) * .03 }); table(1430, "#C98F55", "#B57A41");
    at(765, 1190, pop(t, cue(5, 1)) * (1 + sin(t * 8) * .02), .03, () => { rr(-190, -135, 380, 270, 40, "#8A5A3C"); rr(-190, -135, 380, 80, 36, "#A8683A"); rr(90, -35, 120, 80, 30, "#A8683A"); el(135, 5, 16, 16, "#F2C230"); curve(-105, 20, -80, -10, -55, 20, 10, INK); curve(-25, 20, 0, -10, 25, 20, 10, INK); curve(-80, 55, -40, 95, 0, 55, 10, INK); });
    for (let i = 0; i < 6; i++) { const u = (t * .8 + i / 6) % 1; at(620 + i * 58, 1030 - u * 260, 1, 0, () => { c.globalAlpha = sin(u * PI); el(0, 0, 32, 32, "#F2C230", "#C9961C", 7); }); }
    at(540, 560, pop(t, cue(5, 1)), 0, () => big("CỨU VÍ NHẤT!", 0, 0, 126, { color: "#D8402A" }));
  }
}
function s6(t) {
  bg("#FFE08A", "#FFC05C"); big("Món nào mua xong", 540, 330, 96); at(540, 480, pop(t, cue(6, 0) + .1), 0, () => big("HỐI HẬN?", 0, 0, 156, { color: "#D8402A" }));
  dad(540, 900, 1.05, t, { mood: "tired", eye: sin(t * 2) * 8, tilt: sin(t * 2) * .03 });
  [["#F2654A", 190, 1370], ["#4C8FD6", 890, 1370], ["#4FB6A8", 390, 1390], ["#8C6BD1", 690, 1390], ["#F2A33A", 540, 1330], ["#4C8FD6", 270, 1280], ["#F2654A", 810, 1280]].forEach(([m, x, y], i) => i % 2 ? (rr(x - 80, y - 80, 160, 160, 18, m), rr(x - 14, y - 80, 28, 160, 0, "#FFFFFF77")) : car(x, y, .95, sin(i) * .12, m));
  table(1430, "#F2A33A", "#E08F27");
  const q = pop(t, cue(6, 1)); if (q > 0) at(540, 650 + sin(t * 6) * 8, q, 0, () => { rr(-265, -62, 530, 124, 62, "#fff", INK, 8); txt("Kể mình nghe với", 0, 2, 54, { maxWidth: 480 }); });
}
chay([s0, s1, s2, s3, s4, s5, s6], T, CUES, STOP);
