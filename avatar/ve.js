// nen: vang am, tia nang nhe
c.fillStyle = "#FFC94D"; c.fillRect(0, 0, 1080, 1080);
at(540, 560, 1, 0, () => { for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 900, i * TAU / 16, (i + .5) * TAU / 16); c.closePath(); c.fillStyle = "#FFD775"; c.fill(); } });
const BE = "#F2654A", QUAN = "#3E8F84";
const ba = () => dad(540, 706, 1.46, 1, { mood: "smile", eye: 0 });
// be ngoi tren vai, mot tay gio cao
kid(540, 306, 1.32, 1, { mood: "grin", body: BE, armL: [-190, -50], armR: [50, 235], lookY: 2 });
ba();
// tay ba + chan be, roi ve lai dau ba de che goc dui
for (const q of [-1, 1]) {
  curve(540 + q * 190, 960, 540 + q * 330, 1010, 540 + q * 290, 1130, 88, "#345F9E");
  curve(540 + q * 120, 800, 540 + q * 215, 860, 540 + q * 172, 965, 84, QUAN);
  el(540 + q * 164, 1016, 47, 36, "#fff"); 
  curve(540 + q * 262, 976, 540 + q * 220, 955, 540 + q * 172, 958, 62, DAD);
}
c.save(); c.beginPath(); c.rect(0, 0, 1080, 896); c.clip(); ba(); c.restore();
// tay be vin dau ba
curve(652, 478, 726, 500, 690, 566, 58, BE); el(682, 584, 38, 36, SKIN);
