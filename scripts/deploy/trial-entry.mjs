// TRIAL ONLY (CLOUDFLARE_MOVE_SPEC.md Phase 1). Never the entry of a real deploy.
//
// Run 10 (2026-11-30): every request to the trial Worker took 1.3-1.8 s of the Worker's own CPU,
// 100 requests out of 100, cache hits included. The likely cause is that the server goes past
// Cloudflare's 128 MB a copy, so the runtime starts a fresh copy ("isolate") for every request
// and each one loads the whole 58 MB server again. This wrapper proves or disproves that.
//
// It wraps OpenNext's Worker and adds one header to every answer:
//   x-isolate: <id of this copy>;n=<requests this copy has served>;age=<ms since its first>;ms=<this request>
// and answers /__isolate itself, WITHOUT loading the server, as the control: a copy that has
// only answered /__isolate is small. If its `n` climbs across requests while a real page always
// arrives with n=1 and a new id, the server's weight is what ends each copy.
// Wraps the real entry, so the probe keeps /_content/* private too.
import inner from "./worker-entry.mjs";
export * from "./worker-entry.mjs";

let id = "";
let born = 0;
let n = 0;
let pages = 0;

function stamp(ms) {
  let mem = "";
  try {
    const m = globalThis.process?.memoryUsage?.();
    if (m && (m.rss || m.heapUsed)) mem = `;rss=${Math.round(m.rss / 1048576)}MB;heap=${Math.round(m.heapUsed / 1048576)}MB`;
  } catch {
    // not available in this runtime
  }
  return `${id};n=${n};pages=${pages};age=${Date.now() - born}ms;ms=${ms}${mem}`;
}

const worker = {
  ...inner,
  async fetch(request, env, ctx) {
    if (!id) {
      id = crypto.randomUUID().slice(0, 8);
      born = Date.now();
    }
    n++;
    const started = Date.now();
    const url = new URL(request.url);
    if (url.pathname === "/__isolate") {
      return new Response(`${stamp(0)};colo=${request.cf?.colo ?? "?"}\n`, {
        headers: { "content-type": "text/plain", "x-robots-tag": "noindex, nofollow", "cache-control": "no-store" },
      });
    }
    pages++;
    const res = await inner.fetch(request, env, ctx);
    const out = new Response(res.body, res);
    // colo: the Cloudflare data centre that ran this copy (lab experiment 5: where placement put it).
    out.headers.set("x-isolate", `${stamp(Date.now() - started)};colo=${request.cf?.colo ?? "?"}`);
    return out;
  },
};

export default worker;
