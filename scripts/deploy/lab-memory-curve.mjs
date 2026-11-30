// LAB ONLY (CLOUDFLARE_MOVE_SPEC.md, lab experiment 4). What does one copy of the Worker keep in
// memory as it serves more kinds of page, and does any of it come back?
//
//   node scripts/deploy/lab-memory-curve.mjs <out dir>
//
// WHY: run 46449042795 measured one copy at 87 MiB after its first page and 146 MiB after five
// kinds of page, after a forced cleanup each time; Cloudflare ends a copy past 128 MB.
// Four questions, each read after a forced cleanup, in the local Workers engine (wrangler dev
// --inspector-port, as measure-worker-memory.mjs):
//   1. one page asked 10 times: does a repeat visit add anything (a cache filling up)?
//   2. ~35 kinds of page (lab-pages.txt) once each: does the curve flatten or keep rising?
//   3. a minute idle and a few more cleanups: does anything come back?
//   4. the first five kinds again: does a second visit add more?
// Heap snapshots after the server loads, after 5 kinds, after 20 kinds and after the idle
// minute are written to <out dir>/<n>-<label>.heapsnapshot for heap-snapshot-summary.mjs.
// Needs the Worker served at BASE with scripts/deploy/trial-entry.mjs as its entry (/__isolate
// answers without loading the server). Prints Markdown on stdout, progress on stderr.
import { createWriteStream, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.BASE ?? "http://127.0.0.1:8787";
const INSPECT = process.env.INSPECT ?? "http://127.0.0.1:9229";
const OUT = process.argv[2] ?? "heap";
const PAGES = readFileSync(process.env.PAGES_FILE ?? new URL("./lab-pages.txt", import.meta.url), "utf8")
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith("#"));
const REPEAT = process.env.REPEAT_PAGE ?? "/notes/nda-maths/statistics/dispersion";
const SNAP_AFTER = new Set([5, 20]);
const mib = (n) => (typeof n === "number" ? (n / 1048576).toFixed(1) : "n/a");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const started = Date.now();
const note = (s) => console.error("[" + String(Math.round((Date.now() - started) / 1000)).padStart(4) + " s] " + s);
// Every wait is short and the whole script stops at the deadline (run 46342221735 sat silent
// for 20 minutes in an earlier script).
const DEADLINE_S = Number(process.env.DEADLINE_SECONDS ?? 1500);
setTimeout(() => { note("deadline reached, stopping"); process.exit(0); }, DEADLINE_S * 1000).unref();
const PAGE_TIMEOUT_MS = Number(process.env.PAGE_TIMEOUT_MS ?? 60000);

async function waitFor(url, seconds) {
  const until = Date.now() + seconds * 1000;
  let last = "";
  while (Date.now() < until) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (r.ok) return;
      last = String(r.status);
    } catch (e) {
      last = String(e && e.message);
    }
    await sleep(3000);
  }
  throw new Error(`${url} not ready after ${seconds} s (${last})`);
}

class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.waiting = new Map();
    this.listeners = new Map();
    ws.on("message", (data) => {
      const msg = JSON.parse(Buffer.isBuffer(data) ? data.toString("utf8") : String(data));
      if (msg.method) {
        this.listeners.get(msg.method)?.(msg.params);
        return;
      }
      const w = msg.id && this.waiting.get(msg.id);
      if (!w) return;
      this.waiting.delete(msg.id);
      if (msg.error) w.reject(new Error(msg.error.message));
      else w.resolve(msg.result);
    });
  }
  on(method, fn) {
    this.listeners.set(method, fn);
  }
  send(method, params = {}, seconds = 20) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.waiting.delete(id);
        reject(new Error(`${method} timed out`));
      }, seconds * 1000);
      this.waiting.set(id, {
        resolve: (v) => { clearTimeout(timer); resolve(v); },
        reject: (e) => { clearTimeout(timer); reject(e); },
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
}

// As measure-worker-memory.mjs: the listed address may say `localhost` while the proxy listens
// on 127.0.0.1, and the proxy may check Origin, so try each combination.
async function connect() {
  const { default: WS } = await import("ws");
  const list = await (await fetch(`${INSPECT}/json`)).json();
  const target = list.find((t) => t.webSocketDebuggerUrl);
  if (!target) throw new Error("no inspector target");
  const listed = target.webSocketDebuggerUrl;
  const urls = [...new Set([listed.replace("//localhost", `//${new URL(INSPECT).hostname}`), listed])];
  const failures = [];
  for (const url of urls) {
    for (const origin of [undefined, "devtools://devtools", INSPECT]) {
      try {
        const ws = new WS(url, { headers: origin ? { origin } : {}, handshakeTimeout: 15000, maxPayload: 1 << 30 });
        await new Promise((resolve, reject) => {
          ws.once("open", resolve);
          ws.once("unexpected-response", (_req, res) => reject(new Error(`HTTP ${res.statusCode}`)));
          ws.once("error", reject);
        });
        return new Cdp(ws);
      } catch (e) {
        failures.push(`${url} origin ${origin ?? "none"}: ${String(e && e.message)}`);
      }
    }
  }
  throw new Error("inspector connection failed: " + failures.join(" ; "));
}

async function used(cdp) {
  try {
    await cdp.send("HeapProfiler.collectGarbage", {}, 30);
  } catch (e) {
    note("cleanup failed: " + String(e && e.message));
  }
  try {
    return (await cdp.send("Runtime.getHeapUsage", {}, 15)).usedSize;
  } catch (e) {
    note("memory read failed: " + String(e && e.message));
    return undefined;
  }
}

async function page(path) {
  const t = performance.now();
  try {
    note("asking for " + path);
    const r = await fetch(BASE + path, { redirect: "manual", signal: AbortSignal.timeout(PAGE_TIMEOUT_MS) });
    const body = await r.arrayBuffer();
    return { status: r.status, ms: Math.round(performance.now() - t), kb: Math.round(body.byteLength / 1024), copy: (r.headers.get("x-isolate") ?? "").split(";")[0] };
  } catch (e) {
    return { status: "err " + String(e && e.message).slice(0, 30), ms: Math.round(performance.now() - t), kb: 0, copy: "" };
  }
}

let snapN = 0;
async function snapshot(cdp, label) {
  const file = join(OUT, `${++snapN}-${label}.heapsnapshot`);
  const out = createWriteStream(file);
  cdp.on("HeapProfiler.addHeapSnapshotChunk", ({ chunk }) => out.write(chunk));
  try {
    note("snapshot " + file);
    await cdp.send("HeapProfiler.takeHeapSnapshot", { reportProgress: false, captureNumericValue: false }, 240);
  } catch (e) {
    note("snapshot failed: " + String(e && e.message));
  }
  await new Promise((r) => out.end(r));
  cdp.on("HeapProfiler.addHeapSnapshotChunk", () => {});
  return file;
}

const say = (s) => console.log(s);
mkdirSync(OUT, { recursive: true });
note("waiting for the Worker");
await waitFor(`${BASE}/__isolate`, Number(process.env.READY_SECONDS ?? 300));
const cdp = await connect();
note("inspector connected");
try { await cdp.send("HeapProfiler.enable"); } catch { /* optional */ }

const rows = [];
let prev;
async function step(what, path) {
  const r = path ? await page(path) : { status: "", ms: "", kb: "", copy: "" };
  const u = await used(cdp);
  const change = typeof u === "number" && typeof prev === "number" ? (u - prev >= 0 ? "+" : "") + mib(u - prev) : "";
  if (typeof u === "number") prev = u;
  const row = `${what} | ${path ?? ""} | ${r.status} | ${r.ms} | ${r.kb} | ${r.copy} | ${mib(u)} | ${change}`;
  rows.push(row);
  note(row);
}

await fetch(`${BASE}/__isolate`);
await step("before the server loads");
await step("server loaded", "/robots.txt");
await snapshot(cdp, "loaded");
for (let i = 1; i <= 10; i++) await step(`same page, visit ${i}`, REPEAT);
let kinds = 0;
for (const p of PAGES) {
  await step(`kind ${++kinds}`, p);
  if (SNAP_AFTER.has(kinds)) await snapshot(cdp, `after-${kinds}-kinds`);
}
note("idle for a minute");
await sleep(60000);
for (let i = 1; i <= 3; i++) {
  await step(`idle, cleanup ${i}`);
  await sleep(5000);
}
await snapshot(cdp, "after-idle");
for (const p of PAGES.slice(0, 5)) await step("second visit", p);

say(`### Memory of one copy as it serves more kinds of page (local Workers engine)`);
say("Used memory after a forced cleanup, MiB. Cloudflare ends a copy past 128 MB (122 MiB).");
say("```");
say("step | page | status | ms | KB | copy | used | change");
for (const r of rows) say(r);
say("```");
process.exit(0);
