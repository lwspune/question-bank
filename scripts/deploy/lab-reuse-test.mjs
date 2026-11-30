// TRIAL LAB (CLOUDFLARE_MOVE_SPEC.md Appendix B). How long does a copy of the Worker live on
// real Cloudflare, and how fast does it answer?
//
//   node scripts/deploy/lab-reuse-test.mjs <base url> [label]
//
// Needs the Worker deployed with scripts/deploy/trial-entry.mjs as its entry, which stamps
//   x-isolate: <copy id>;n=<requests this copy served>;pages=<of them, real pages>;age;ms
// Run 11 (before the character fix): every copy served exactly ONE real page, 25 of 25, and
// every request took 2-4 s. This prints the same reading so the two can be compared.
// "ms" here is the time until the response headers arrive, measured by this script.
const base = (process.argv[2] ?? "").replace(/\/$/, "");
const label = process.argv[3] ?? "";
if (!base) {
  console.error("usage: lab-reuse-test.mjs <base url> [label]");
  process.exit(2);
}
// PAGES_FILE (lab experiment 4): one path a line, # comments, e.g. scripts/deploy/lab-pages.txt.
const PAGES = process.env.PAGES_FILE
  ? (await import("node:fs")).readFileSync(process.env.PAGES_FILE, "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"))
  : ["/robots.txt", "/pricing", "/", "/mock", "/questions", "/guide", "/question-papers", "/exams"];
const q = (arr, p) => (arr.length ? [...arr].sort((a, b) => a - b)[Math.min(arr.length - 1, Math.floor(arr.length * p))] : null);

async function ask(path) {
  const t = performance.now();
  try {
    const r = await fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(60000) });
    const ms = Math.round(performance.now() - t);
    await r.arrayBuffer();
    const iso = r.headers.get("x-isolate") ?? "";
    const m = iso.match(/^([^;]+);n=(\d+);pages=(\d+)/);
    return { path, status: r.status, ms, id: m ? m[1] : "", n: m ? +m[2] : 0, pages: m ? +m[3] : 0, placed: r.headers.get("cf-placement") ?? "" };
  } catch (e) {
    return { path, status: "error " + String(e && e.message).slice(0, 40), ms: Math.round(performance.now() - t), id: "", n: 0, pages: 0, placed: "" };
  }
}

function sumUp(name, rows) {
  const ok = rows.filter((r) => r.id);
  const ids = new Map();
  for (const r of ok) ids.set(r.id, Math.max(ids.get(r.id) ?? 0, r.pages));
  const fresh = ok.filter((r) => r.pages === 1).length;
  const ms = ok.map((r) => r.ms);
  const statuses = [...new Set(rows.map((r) => r.status))].join(",");
  console.log(
    `SUMMARY ${name}: ${rows.length} requests (status ${statuses}); ${ids.size} copies; ` +
      `${fresh} of ${ok.length} were a copy's FIRST real page; most pages one copy served: ${Math.max(0, ...ids.values())}; ` +
      `time to headers median ${q(ms, 0.5)} ms, 9 in 10 under ${q(ms, 0.9)} ms, slowest ${q(ms, 1)} ms`,
  );
}

async function series(name, paths, show) {
  const rows = [];
  for (const p of paths) {
    const r = await ask(p);
    rows.push(r);
    if (show) console.log(`  ${r.path.padEnd(17)} ${String(r.status).padEnd(4)} ${String(r.ms).padStart(5)} ms  copy ${r.id || "-"}  n=${r.n} pages=${r.pages}  ${r.placed}`);
  }
  sumUp(name, rows);
  return rows;
}

console.log(`### Does a copy of the Worker live on? ${label} (${base})`);
console.log("```");
console.log("A. the same page 40 times, one after another");
await series("same page", Array(40).fill("/robots.txt"), true);
// The page renders read the production database, so a long page list gets fewer rounds and at
// most 24 requests in flight at once (the eight-page default keeps its original shape).
const ROUNDS = PAGES.length > 8 ? 3 : 6;
console.log(`B. ${PAGES.length} page types, ${ROUNDS} rounds, one after another`);
await series("mixed pages", Array(ROUNDS).fill(PAGES).flat(), true);
console.log("C. 24 requests at once (page types in turn)");
{
  const burst = Array.from({ length: 24 }, (_, i) => PAGES[i % PAGES.length]);
  const rows = await Promise.all(burst.map((p) => ask(p)));
  sumUp("at once", rows);
}
console.log("D. the same page 30 more times, after all of the above");
await series("same page again", Array(30).fill("/robots.txt"), false);
console.log("```");
