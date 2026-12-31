/**
 * Step 4: play a lesson's page in headless Edge, giving every wrong answer first, with the voice sped up.
 *   node scripts/spoken-lessons/check.mjs moment-of-inertia [width] [height] [dark]
 * Fails on a page error, a missing recording, a page wider than the screen, or a lesson that does not reach its end.
 * Pictures of each part go to generated-papers/spoken-lessons/<lesson>/shots. It cannot judge how the voice sounds.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join, resolve } from "node:path";

const [slug, width = "390", height = "844", theme = "light"] = process.argv.slice(2);
if (!slug || !/^[a-z0-9-]+$/.test(slug)) throw new Error("usage: check.mjs <lesson folder> [width] [height] [dark]");
const out = resolve("generated-papers/spoken-lessons", slug);
const page = join(out, "page");
const shots = join(out, "shots");
mkdirSync(shots, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mp3": "audio/mpeg" };
const missing = [];
const server = createServer((req, res) => {
  const name = req.url === "/" ? "index.html" : req.url.slice(1).split("?")[0];
  const file = resolve(page, name);
  if (!file.startsWith(page) || !existsSync(file)) {
    if (name !== "favicon.ico") missing.push(name);
    return res.writeHead(404).end();
  }
  const body = readFileSync(file);
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream", "content-length": body.length });
  res.end(req.method === "HEAD" ? undefined : body);
}).listen(0, "127.0.0.1");

const port = 9300 + Math.floor(Math.random() * 400);
const profile = join(tmpdir(), `spoken-lesson-${process.pid}`);
const edge = spawn("C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", [
  "--headless=new", "--autoplay-policy=no-user-gesture-required", "--mute-audio", "--no-first-run",
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank",
]);
const problems = [];
try {
  let tab;
  for (let n = 0; n < 40 && !tab; n++) {
    await sleep(300);
    tab = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => undefined);
  }
  if (!tab) throw new Error("Edge did not start");
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const waiting = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id) waiting.get(d.id)?.(d.result);
    else if (d.method === "Runtime.exceptionThrown") problems.push(d.params.exceptionDetails.exception?.description ?? "page error");
  };
  const send = (method, params = {}) => new Promise((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const run = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.value;
  const shot = async (name) => writeFileSync(join(shots, `${width}-${name}.png`), Buffer.from((await send("Page.captureScreenshot", { format: "png" })).data, "base64"));

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: +width, height: +height, deviceScaleFactor: 1, mobile: +width < 600 });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: theme }] });
  await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}/` });
  await sleep(1500);
  await shot("00");
  await run(`{const play=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){this.playbackRate=12;return play.call(this)};window.played=new Set();document.getElementById('au').addEventListener('ended',e=>played.add(e.target.src.split('/').pop()));document.getElementById('start').click()}`);
  const started = Date.now();
  let part = 0;
  let done = false;
  while (!done && Date.now() - started < 100_000) {
    await sleep(120);
    const s = JSON.parse(await run(`JSON.stringify({part:[...document.querySelectorAll('#segs button')].findIndex(b=>b.className=='now')+1,state:document.getElementById('pt').textContent,wide:document.documentElement.scrollWidth>innerWidth})`));
    if (s.wide) problems.push(`part ${s.part} is wider than the screen`);
    done = s.state === "Finished";
    if ((s.part !== part && s.state === "Your turn") || done) {
      part = s.part;
      await shot(String(part).padStart(2, "0"));
    }
    if (s.state === "Your turn")
      await run(`{const go=document.getElementById('cont');if(go)go.click();else{const q=LESSON[${s.part - 1}].ask,b=[...document.querySelectorAll('#opts button')];const wrong=b.findIndex((x,n)=>!x.disabled&&!q.options[n][1]);(b[!q.predict&&wrong>=0?wrong:q.options.findIndex(o=>o[1])]).click()}}`);
  }
  if (!done) problems.push(`stopped in part ${part}: the lesson did not reach its end`);
  console.log(`${await run("played.size")} recordings played in ${Math.round((Date.now() - started) / 1000)} s, ${width}x${height} ${theme}`);
  ws.close();
} finally {
  server.close();
  await new Promise((r) => spawn("taskkill", ["/PID", String(edge.pid), "/T", "/F"]).on("close", r));
  await sleep(800);
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  } catch {
    console.log(`could not delete ${profile}`);
  }
}
for (const m of new Set(missing)) problems.push(`missing file ${m}`);
for (const p of new Set(problems)) console.error(`PROBLEM ${p}`);
console.log(problems.length ? "FAIL" : "PASS");
process.exit(problems.length ? 1 : 0);
