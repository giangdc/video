#!/usr/bin/env node
// node dung.mjs <ma> --xem t1,t2,...   -> out/xem.jpg (bang khung hinh de kiem tra)
// node dung.mjs <ma>                   -> out/<ma>.mp4 (khong nhac nen, render 3 doan song song)
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, "../../..");
const { startStaticServer, resolvePythonBin } = await import(root + "/core/render/server.mjs");
const { launchHeadlessBrowser } = await import(root + "/core/render/browser.mjs");
const { renderExplainer } = await import(root + "/core/render/render-video.mjs");
const id = process.argv[2], dir = path.join(here, id), out = path.join(dir, "out"), xem = process.argv[4]; fs.mkdirSync(out, { recursive: true });
const b = await launchHeadlessBrowser(), srv = await startStaticServer({ rootDir: root });
try {
  const p = await (await b.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: xem ? .4 : 1 })).newPage(), errs = [];
  p.on("response", (r) => r.status() >= 400 && errs.push(r.status() + " " + r.url())); p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(`${srv.baseUrl}/${path.relative(root, dir)}/index.html?aspect=9:16&capture=1`); await p.waitForFunction(() => window.READY === true, null, { timeout: 6000 }).catch((e) => { throw new Error("trang khong san sang: " + errs.join(" | ")); });
  if (xem) {
    const ts = xem.split(",").map(Number); let i = 0;
    for (const t of ts) { await p.evaluate((s) => window.seekTo(s), t); await p.screenshot({ path: `${out}/_x${String(i++).padStart(2, "0")}.png` }); }
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", `${out}/_x%02d.png`, "-vf", `tile=${Math.min(5, ts.length)}x${Math.ceil(ts.length / 5)}`, "-frames:v", "1", "-update", "1", `${out}/xem.jpg`]);
    for (let k = 0; k < i; k++) fs.unlinkSync(`${out}/_x${String(k).padStart(2, "0")}.png`);
    console.log("loi JS:", errs);
  } else {
    const m = await p.evaluate(() => ({ d: window.DUR, ev: window.EV })); await p.context().close();
    fs.writeFileSync(`${out}/_ev.json`, JSON.stringify(m.ev));
    const N = Math.round(m.d * 30), K = 3, cut = Array.from({ length: K + 1 }, (_, i) => Math.round(N * i / K));
    await Promise.all(Array.from({ length: K }, (_, i) => renderExplainer({ target: path.join(dir, "index.html"), aspect: "9:16", fps: 30, startTime: cut[i] / 30, duration: (cut[i + 1] - cut[i]) / 30, outMp4: `${out}/_p${i}.mp4`, browserInstance: b })));
    execFileSync(resolvePythonBin(), [root + "/core/audio/mix_master.py", "--duration", String(m.d), "--bgm", "none", "--events-json", `${out}/_ev.json`, "--voice", `${dir}/voice.wav`, "--out", `${out}/_mix.wav`], { stdio: "inherit" });
    fs.writeFileSync(`${out}/_l.txt`, Array.from({ length: K }, (_, i) => `file '_p${i}.mp4'`).join("\n"));
    execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-i", `${out}/_l.txt`, "-i", `${out}/_mix.wav`, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", String(N / 30), "-movflags", "+faststart", `${out}/${id}.mp4`], { stdio: "inherit" });
    for (const f of fs.readdirSync(out)) if (/^_(p\d|l|ev|mix)/.test(f)) fs.unlinkSync(path.join(out, f));
    console.log("xong", `${out}/${id}.mp4`, N, "khung hinh");
  }
} finally { await b.close(); await srv.close(); }
