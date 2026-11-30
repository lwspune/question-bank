// TRIAL ONLY (CLOUDFLARE_MOVE_SPEC.md Phase 1). How much memory does the Worker use once the
// server is loaded, and where does the first request's time go?
//
//   node scripts/deploy/measure-worker-memory.mjs [profile-out.json]
//
// Run 11 (2026-11-30) proved a copy of the Worker is thrown away after it loads the server,
// which is what Cloudflare does past 128 MB a copy. Cloudflare shows no memory figure, so this
// reads it from the same engine run locally: `wrangler dev --inspector-port` exposes the Chrome
// DevTools protocol, and Runtime.getHeapUsage is the copy's JavaScript memory.
//
// Needs the Worker served at BASE (default http://127.0.0.1:8787) with scripts/deploy/
// trial-entry.mjs as its entry (for /__isolate, a request that does not load the server), and
// the inspector at INSPECT (default http://127.0.0.1:9229). Prints Markdown.
import { writeFileSync } from "node:fs";

const BASE = process.env.BASE ?? "http://127.0.0.1:8787";
const INSPECT = process.env.INSPECT ?? "http://127.0.0.1:9229";
const PAGES = (process.env.PAGES ?? "/robots.txt /pricing / /mock /questions /guide /question-papers /exams").split(/\s+/).filter(Boolean);
const profileOut = process.argv[2];
const mib = (n) => (typeof n === "number" ? (n / 1048576).toFixed(1) + " MiB" : "n/a");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const started = Date.now();
const note = (s) => console.error("[" + String(Math.round((Date.now() - started) / 1000)).padStart(4) + " s] " + s);
// Run 46342221735 sat in this script for 20 minutes and printed nothing. Never again: every
// wait is short, every step says what it is doing, and the whole script stops at DEADLINE.
const DEADLINE_S = Number(process.env.DEADLINE_SECONDS ?? 600);
setTimeout(() => { note("deadline reached, stopping"); process.exit(0); }, DEADLINE_S * 1000).unref();
const PAGE_TIMEOUT_MS = Number(process.env.PAGE_TIMEOUT_MS ?? 45000);

async function waitFor(url, seconds) {
  const until = Date.now() + seconds * 1000;
  let last = "";
  while (Date.now() < until) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (r.ok) return true;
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
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(typeof ev.data === "string" ? ev.data : Buffer.from(ev.data).toString("utf8"));
      const w = msg.id && this.waiting.get(msg.id);
      if (!w) return;
      this.waiting.delete(msg.id);
      if (msg.error) w.reject(new Error(msg.error.message));
      else w.resolve(msg.result);
    });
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

// Run 46340678320: the first attempt (Node's own WebSocket, the address exactly as listed)
// failed with no reason given. The listed address may name `localhost` (which can resolve to
// ::1 while the proxy listens on 127.0.0.1), and wrangler's inspector proxy may check the
// Origin header. Try each combination with the `ws` library, which reports why one fails.
async function connect() {
  const { default: WS } = await import("ws");
  const list = await (await fetch(`${INSPECT}/json`)).json();
  console.error(`inspector targets: ${list.map((t) => `${t.title ?? t.id} -> ${t.webSocketDebuggerUrl}`).join(" | ")}`);
  const target = list.find((t) => t.webSocketDebuggerUrl);
  if (!target) throw new Error("no inspector target");
  const listed = target.webSocketDebuggerUrl;
  const pinned = listed.replace("//localhost", `//${new URL(INSPECT).hostname}`);
  const urls = [...new Set([pinned, listed])];
  const origins = [undefined, "devtools://devtools", INSPECT];
  const failures = [];
  for (const url of urls) {
    for (const origin of origins) {
      try {
        const ws = new WS(url, { headers: origin ? { origin } : {}, handshakeTimeout: 15000 });
        await new Promise((resolve, reject) => {
          ws.once("open", resolve);
          ws.once("unexpected-response", (_req, res) => reject(new Error(`HTTP ${res.statusCode}`)));
          ws.once("error", (e) => reject(e));
        });
        console.error(`inspector connected: ${url} (origin ${origin ?? "none"})`);
        return new Cdp(ws);
      } catch (e) {
        failures.push(`${url} origin ${origin ?? "none"}: ${String(e && e.message)}`);
      }
    }
  }
  throw new Error("inspector connection failed: " + failures.join(" ; "));
}

let canCollect = true;
async function heap(cdp, collect) {
  if (collect && canCollect) {
    try {
      await cdp.send("HeapProfiler.collectGarbage", {}, 15);
    } catch (e) {
      canCollect = false; // do not wait for it again
      note("cleanup before reading memory is not available here (" + String(e && e.message) + "); reading without it");
    }
  }
  try {
    return await cdp.send("Runtime.getHeapUsage", {}, 15);
  } catch (e) {
    note("memory read failed: " + String(e && e.message));
    return {};
  }
}

async function page(path) {
  const t = performance.now();
  try {
    note("asking for " + path);
    const r = await fetch(BASE + path, { redirect: "manual", signal: AbortSignal.timeout(PAGE_TIMEOUT_MS) });
    const body = await r.arrayBuffer();
    return { status: r.status, ms: Math.round(performance.now() - t), bytes: body.byteLength, copy: (r.headers.get("x-isolate") ?? "").split(";")[0] };
  } catch (e) {
    return { status: "error: " + String(e && e.message).slice(0, 60), ms: Math.round(performance.now() - t), bytes: 0, copy: "" };
  }
}

function summarise(profile) {
  const byId = new Map(profile.nodes.map((n) => [n.id, n]));
  const self = new Map();
  const deltas = profile.timeDeltas ?? [];
  let total = 0;
  profile.samples.forEach((id, i) => {
    const d = deltas[i] ?? 0;
    total += d;
    self.set(id, (self.get(id) ?? 0) + d);
  });
  const rows = new Map();
  for (const [id, us] of self) {
    const f = byId.get(id).callFrame;
    const key = `${f.functionName || "(anonymous)"} @${f.lineNumber}:${f.columnNumber}`;
    rows.set(key, (rows.get(key) ?? 0) + us);
  }
  return { total, top: [...rows].sort((a, b) => b[1] - a[1]).slice(0, 30) };
}

const out = [];
const say = (s) => { out.push(s); console.log(s); };

note("waiting for the Worker");
await waitFor(`${BASE}/__isolate`, Number(process.env.READY_SECONDS ?? 300));
note("Worker is answering");
const cdp = await connect();
note("inspector connected");
try { await cdp.send("Runtime.enable"); } catch (e) { note("Runtime.enable: " + String(e && e.message)); }
try { await cdp.send("HeapProfiler.enable"); } catch { /* optional */ }
try { await cdp.send("Profiler.enable"); } catch (e) { note("Profiler.enable: " + String(e && e.message)); }

say(`### Memory of one copy of the Worker (local Workers engine)${process.env.LABEL ? ": " + process.env.LABEL : ""}`);
say("Cloudflare ends a copy that goes past 128 MB.");
say("```");
const light = await (await fetch(`${BASE}/__isolate`)).text();
const h0 = await heap(cdp, true);
say(`before the server is loaded (control request, copy ${light.split(";")[0]}): used ${mib(h0.usedSize)}, reserved ${mib(h0.totalSize)}`);

try { await cdp.send("Profiler.setSamplingInterval", { interval: 500 }); } catch { /* default interval */ }
try { await cdp.send("Profiler.start"); } catch (e) { note("profiler did not start: " + String(e && e.message)); }
const first = await page(PAGES[0]);
let profile = null;
try {
  ({ profile } = await cdp.send("Profiler.stop", {}, 90));
} catch (e) {
  note("profile not returned: " + String(e && e.message));
}
const h1raw = await heap(cdp, false);
const h1 = await heap(cdp, true);
say(`first real page ${PAGES[0]}: ${first.status}, ${first.ms} ms, copy ${first.copy}`);
say(`after it, before cleanup: used ${mib(h1raw.usedSize)}, reserved ${mib(h1raw.totalSize)}`);
say(`after it, after cleanup:  used ${mib(h1.usedSize)}, reserved ${mib(h1.totalSize)}  (loading the server added ${mib(h1.usedSize - h0.usedSize)})`);
for (const k of Object.keys(h1)) if (!["usedSize", "totalSize"].includes(k)) say(`  ${k}: ${mib(h1[k])}`);
say("");
say("page | status | ms | copy | used after cleanup | reserved");
for (const p of [PAGES[0], ...PAGES.slice(1), ...PAGES.slice(1, 4)]) {
  const r = await page(p);
  const h = await heap(cdp, true);
  say(`${p} | ${r.status} | ${r.ms} | ${r.copy} | ${mib(h.usedSize)} | ${mib(h.totalSize)}`);
}
say("```");

if (profile && profile.samples) {
  if (profileOut) writeFileSync(profileOut, JSON.stringify(profile));
  const { total, top } = summarise(profile);
  say("### Where the first page's time went (CPU samples, self time)");
  say("```");
  say(`sampled ${(total / 1000).toFixed(0)} ms in all`);
  for (const [key, us] of top) say(`${(us / 1000).toFixed(0).padStart(6)} ms  ${key.slice(0, 110)}`);
  say("```");
}
process.exit(0);
