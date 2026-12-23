// Gom moi thu vien hinh thanh bien toan cuc de canh.js (tu ngay 31) viet gon.
import * as A from "./chung.js"; import * as B from "./do-vat.js"; import * as C from "./bo.js"; import * as D from "./bo2.js"; import * as E from "./bo3.js";
const { sin, cos, PI, abs, min, max, floor, exp } = Math;
for (const m of [A, B, C, D, E]) for (const k of Object.keys(m)) if (k !== "c" && k !== "st") globalThis[k] = m[k];
Object.defineProperty(globalThis, "c", { get: () => A.c, configurable: true });
const O = "#F2A33A";
Object.assign(globalThis, { sin, cos, PI, abs, min, max, floor, exp, O, MAUS: ["#E8453C", "#4C8FD6", "#3FA66B", "#F2C230", "#8C6BD1"],
  // nguoi dung tren san y: Bo, Con, Me
  Bo: (x, s, t, o = {}, y = 1400) => A.dad(x, y - 430 * s, s, t, { mood: "smile", ...o }),
  Con: (x, s, t, o = {}, y = 1400) => A.kid(x, y - 285 * s, s, t, { body: O, ...o }),
  Me: (x, s, t, o = {}, y = 1400) => D.me(x, y - 430 * s, s, t, o),
  mo_: (a, f) => { A.c.save(); A.c.globalAlpha *= a; f(); A.c.restore(); },
  nhan: (s, x, y, size, k, col = "#33231C") => { if (k > 0) A.at(x, y, k, 0, () => A.big(s, 0, 0, size, { color: col })); },
});
