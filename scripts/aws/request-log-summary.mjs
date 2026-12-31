// What reaches the server, from CloudFront's own request log (owner 2026-12-14).
// On a day with no deploy ~330k requests a day reach the server, about 44% of CloudFront's. The hourly
// CloudWatch numbers (hourly-calls.mjs) cannot say WHAT they are; the log can: link data (_rsc
// prefetches and in-app navigations), API calls, pages, and which visitor sent them (people, Google,
// ChatGPT's search bots, training-only bots). The log bucket keeps 14 days (prod-storage.json).
//
// The repo is PUBLIC and this prints to the run page, so it prints TOTALS only: no IP, no query string,
// no referrer, no cookie (the log has none), and ids inside paths are collapsed to :id. A script's own
// name shows only at MIN_SCRIPT_REQUESTS+ requests, with emails, IPs and link queries masked.
//
//   node scripts/aws/request-log-summary.mjs [stack] [hours]   (default pyqvault-prod, 24) -> markdown
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, statSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

const FIELD_MAP = {
  date: "date",
  time: "time",
  "cs-method": "method",
  "cs-uri-stem": "path",
  "sc-status": "status",
  "cs(User-Agent)": "ua",
  "cs-uri-query": "query",
  "x-edge-result-type": "result",
  "x-host-header": "host",
  "time-taken": "taken",
};

const decode = (s) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

/**
 * One record per log line, keyed by the file's own #Fields header. Only the fields this summary
 * needs are kept: the IP, cookie and referrer never leave this function.
 */
export function parseLogText(text) {
  const out = [];
  let idx = null;
  for (const raw of text.split("\n")) {
    const lineText = raw.replace(/\r$/, "");
    if (!lineText) continue;
    if (lineText.startsWith("#")) {
      if (lineText.startsWith("#Fields:")) {
        const names = lineText.slice("#Fields:".length).trim().split(/\s+/);
        idx = {};
        names.forEach((n, i) => {
          if (FIELD_MAP[n]) idx[FIELD_MAP[n]] = i;
        });
      }
      continue;
    }
    if (!idx) continue;
    const f = lineText.split("\t");
    const get = (k) => (idx[k] === undefined ? "-" : (f[idx[k]] ?? "-"));
    out.push({
      date: get("date"),
      time: get("time"),
      method: get("method"),
      path: get("path"),
      status: Number(get("status")) || 0,
      ua: decode(get("ua")),
      query: get("query"),
      result: get("result"),
      host: get("host"),
      takenMs: Math.round(Number(get("taken")) * 1000) || 0,
    });
  }
  return out;
}

// CloudFront serves these from S3 (the open-next assets behaviours), never the server function.
const STATIC_EXT = /\.(js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp4|webm|mp3|wav)$/i;
// Results that mean the request went to an origin. Hit = served from cache; Redirect (http->https),
// FunctionGeneratedResponse (the apex 308), LimitExceeded / CapacityExceeded are answered at the edge.
const ORIGIN_RESULTS = new Set(["Miss", "RefreshHit", "Error"]);

/** Which kind of request, and did it reach the server function. */
export function classifyRequest(r) {
  if (r.path.startsWith("/_next/static/") || STATIC_EXT.test(r.path)) return { kind: "static", reached: false };
  const reached = ORIGIN_RESULTS.has(r.result);
  let kind;
  if (r.method !== "GET" && r.method !== "HEAD") kind = "post";
  else if (r.status === 307 || r.status === 308) kind = "redirect";
  else if (r.path.startsWith("/api/")) kind = "api";
  else if (/(^|&)_rsc=/.test(r.query)) kind = "rsc";
  else kind = "page";
  return { kind, reached };
}

// First match wins. ChatGPT's search and user agents bring ~57% of signups: never block them.
const VISITORS = [
  ["ChatGPT search (keep)", /OAI-SearchBot|ChatGPT-User/i],
  ["GPTBot (training)", /GPTBot/i],
  ["Googlebot", /Googlebot|Google-InspectionTool|GoogleOther|Storebot-Google|AdsBot-Google|Mediapartners-Google|Google-Extended/i],
  ["Bing", /bingbot|BingPreview|msnbot/i],
  ["Claude", /ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai/i],
  ["Perplexity", /PerplexityBot|Perplexity-User/i],
  ["Bytespider (training)", /Bytespider/i],
  ["CCBot (training)", /CCBot/i],
  ["Meta", /meta-externalagent|meta-externalfetcher|facebookexternalhit|facebookcatalog/i],
  ["Apple", /Applebot/i],
  ["Amazon", /Amazonbot/i],
  ["Yandex", /YandexBot|YandexImages/i],
  ["SEO crawlers", /AhrefsBot|SemrushBot|MJ12bot|DotBot|DataForSeoBot|BLEXBot|serpstatbot|Barkrowler|SeznamBot|PetalBot/i],
  ["Scripts and tools", /HeadlessChrome|Lighthouse|PageSpeed|curl\/|Wget|python-|python\/|aiohttp|Go-http-client|node-fetch|undici|axios|okhttp|Java\/|libwww|Scrapy|httpx|^-$|^$/i],
  ["Other bots", /bot\b|bot\/|crawler|spider|crawl|slurp|scraper|fetcher|preview/i],
];

/** A visitor family from a user agent; anything unnamed is a browser, so a person. */
export function visitorFamily(ua) {
  for (const [name, re] of VISITORS) if (re.test(ua)) return name;
  return "Browsers (people)";
}

/** A script's name is printed only from this many server requests: the run page is public. */
export const MIN_SCRIPT_REQUESTS = 20;
const SCRIPTS = "Scripts and tools";

/** A script's user agent, safe for the public run page: contact details masked, one table cell long. */
export function scriptName(ua) {
  if (!ua || ua === "-") return "(no name sent)";
  return ua
    .replace(/[^\s@()<>;,]+@[^\s@()<>;,]+/g, "[email]")
    .replace(/(https?:\/\/[^\s?#;)]*)[?#][^\s;)]*/gi, "$1")
    // A version sits after a slash (HeadlessChrome/131.0.0.0); a bare dotted four is an address.
    .replace(/(?<![\w/.])\d{1,3}(\.\d{1,3}){3}(?![\w.])/g, "[ip]")
    .replace(/(?<![\w:])(?=[0-9a-f:]*[0-9a-f])(?:[0-9a-f]{0,4}:){2,7}[0-9a-f]{0,4}(?![\w:])/gi, "[ip]")
    .replace(/[|`<>\s]+/g, " ")
    .trim()
    .slice(0, 160);
}

/** The part of the site a path is in: its first two segments (/questions/jee-mains). */
const sectionOf = (path) => "/" + normalisePath(path).split("/").filter(Boolean).slice(0, 2).join("/");

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;

/** A path with ids collapsed to :id, so no student's or attempt's id reaches the public run page. */
export function normalisePath(path) {
  return path
    .split("/")
    .map((seg) => {
      if (!seg) return seg;
      const s = seg.replace(UUID, ":id");
      if (s !== seg) return s;
      if (/^\d{5,}$/.test(seg)) return ":id";
      if (seg.length >= 24 && /^[A-Za-z0-9_-]+$/.test(seg) && /\d/.test(seg) && /[A-Za-z]/.test(seg)) return ":id";
      return seg;
    })
    .join("/");
}

const KINDS = ["rsc", "page", "api", "post", "redirect", "static"];
const KIND_LABEL = {
  rsc: "Link data (_rsc: prefetch or in-app navigation)",
  page: "Pages (HTML, sitemaps, feeds)",
  api: "API calls (/api/...)",
  post: "Form posts and server actions",
  redirect: "Redirects (307/308)",
  static: "Static files (S3, not the server)",
};

/** IST hour of a UTC log date + time. */
function istHour(date, time) {
  const h = Number(time.slice(0, 2));
  const m = Number(time.slice(3, 5));
  return Math.floor(((h * 60 + m + 330) % 1440) / 60);
}

const median = (xs) => {
  if (!xs.length) return 0;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};

/** Totals by kind, visitor, host and path. Server time is CloudFront's time-taken (includes sending). */
export function summarise(records) {
  const byKind = Object.fromEntries(KINDS.map((k) => [k, { requests: 0, reached: 0, ms: [] }]));
  /** @type {Record<string, {requests: number, reached: number, night: number, rsc: number, page: number, api: number}>} */
  const byVisitor = {};
  /** @type {Record<string, number>} */
  const byHost = {};
  const paths = new Map();
  const byScript = new Map();
  const status = { "2xx": 0, "3xx": 0, "4xx": 0, "5xx": 0 };
  let total = 0;
  let reached = 0;
  for (const r of records) {
    total++;
    const c = classifyRequest(r);
    const v = visitorFamily(r.ua);
    const k = byKind[c.kind];
    k.requests++;
    const vis = (byVisitor[v] ??= { requests: 0, reached: 0, night: 0, rsc: 0, page: 0, api: 0 });
    vis.requests++;
    if (!c.reached) continue;
    reached++;
    k.reached++;
    k.ms.push(r.takenMs);
    vis.reached++;
    if (c.kind in vis) vis[c.kind]++;
    if (v === SCRIPTS) {
      const name = scriptName(r.ua);
      const g = byScript.get(name) ?? { name, reached: 0, ms: 0, sections: {} };
      g.reached++;
      g.ms += r.takenMs;
      const sec = sectionOf(r.path);
      g.sections[sec] = (g.sections[sec] ?? 0) + 1;
      byScript.set(name, g);
    }
    const h = istHour(r.date, r.time);
    if (h >= 1 && h < 6) vis.night++;
    byHost[r.host] = (byHost[r.host] ?? 0) + 1;
    const sc = `${Math.floor(r.status / 100)}xx`;
    if (sc in status) status[sc]++;
    const p = normalisePath(r.path);
    const e = paths.get(p) ?? { path: p, reached: 0, rsc: 0, ms: [], visitors: {} };
    e.reached++;
    if (c.kind === "rsc") e.rsc++;
    e.ms.push(r.takenMs);
    e.visitors[v] = (e.visitors[v] ?? 0) + 1;
    paths.set(p, e);
  }
  const all = [...paths.values()].map((e) => ({
    path: e.path,
    reached: e.reached,
    rsc: e.rsc,
    medianMs: median(e.ms),
    topVisitor: Object.entries(e.visitors).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "-",
  }));
  const topPaths = [...all].sort((a, b) => b.reached - a.reached).slice(0, 20);
  const slowest = all.filter((e) => e.reached >= 50).sort((a, b) => b.medianMs - a.medianMs).slice(0, 10);
  const scripts = [...byScript.values()]
    .sort((a, b) => b.reached - a.reached)
    .map((g) => {
      const [topSection, topSectionReached] = Object.entries(g.sections).sort((a, b) => b[1] - a[1])[0];
      return { name: g.name, reached: g.reached, seconds: g.ms / 1000, topSection, topSectionReached };
    });
  for (const k of KINDS) {
    byKind[k].medianMs = median(byKind[k].ms);
    delete byKind[k].ms;
  }
  return { total, reached, byKind, byVisitor, byHost, status, topPaths, slowest, scripts, pathCount: all.length };
}

const pct = (a, b) => (b > 0 ? `${Math.round((100 * a) / b)}%` : "-");

/** The summary as markdown for the run page. */
export function formatSummary(s, meta) {
  const out = [`**What reaches the server, last ${meta.hours} h of CloudFront's request log**`, ""];
  if (meta.files === 0) {
    out.push("No log files in this window: logging may be off, or CloudFront has not delivered them yet (it can take an hour).");
    return out.join("\n");
  }
  out.push(
    `${meta.files} log files, ${meta.mb.toFixed(1)} MB, hours ${meta.firstHour} to ${meta.lastHour}.`,
    `${s.total} requests; ${s.reached} reached the server (${pct(s.reached, s.total)}). Log totals run a little under the server's own call count (a log can arrive late).`,
    "",
    "| kind | requests | reached server | share of server requests | median ms |",
    "|---|---|---|---|---|",
  );
  for (const k of KINDS) {
    const r = s.byKind[k];
    out.push(`| ${KIND_LABEL[k]} | ${r.requests} | ${r.reached} | ${pct(r.reached, s.reached)} | ${r.medianMs} |`);
  }
  out.push("", "| visitor | requests | reached server | share of server requests | link data | pages | API | server requests 1-6 am IST |", "|---|---|---|---|---|---|---|---|");
  for (const [v, r] of Object.entries(s.byVisitor).sort((a, b) => b[1].reached - a[1].reached)) {
    out.push(`| ${v} | ${r.requests} | ${r.reached} | ${pct(r.reached, s.reached)} | ${r.rsc} | ${r.page} | ${r.api} | ${r.night} |`);
  }
  if (s.scripts.length) {
    const named = s.scripts.filter((g) => g.reached >= MIN_SCRIPT_REQUESTS).slice(0, 15);
    const all = s.scripts.reduce((n, g) => n + g.reached, 0);
    const hidden = all - named.reduce((n, g) => n + g.reached, 0);
    out.push("", `**Scripts and tools, by name** (${MIN_SCRIPT_REQUESTS}+ server requests each)`, "", "| name it sends | server requests | share of scripts | server seconds | opens most |", "|---|---|---|---|---|");
    for (const g of named) out.push(`| ${g.name} | ${g.reached} | ${pct(g.reached, all)} | ${Math.round(g.seconds)} | ${g.topSection} (${pct(g.topSectionReached, g.reached)}) |`);
    if (hidden > 0) out.push("", `${hidden} requests under other names, not shown.`);
  }
  out.push("", "| host | server requests |", "|---|---|");
  for (const [h, n] of Object.entries(s.byHost).sort((a, b) => b[1] - a[1])) out.push(`| ${h} | ${n} |`);
  out.push("", `Server answers: 2xx ${s.status["2xx"]}, 3xx ${s.status["3xx"]}, 4xx ${s.status["4xx"]}, 5xx ${s.status["5xx"]}.`);
  out.push("", `**Top 20 paths reaching the server** (of ${s.pathCount}; ids shown as :id)`, "", "| path | server requests | of which link data | median ms | most from |", "|---|---|---|---|---|");
  for (const e of s.topPaths) out.push(`| ${e.path} | ${e.reached} | ${e.rsc} | ${e.medianMs} | ${e.topVisitor} |`);
  out.push("", "**Slowest paths** (50+ server requests, by median time)", "", "| path | median ms | server requests |", "|---|---|---|");
  for (const e of s.slowest) out.push(`| ${e.path} | ${e.medianMs} | ${e.reached} |`);
  return out.join("\n");
}

const pad = (n) => String(n).padStart(2, "0");
const hourStamp = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}-${pad(d.getUTCHours())}`;

/** `aws s3 cp --include` patterns, one per UTC hour (log files are named <dist>.YYYY-MM-DD-HH.<id>.gz). */
export function hourIncludePatterns(dist, start, end) {
  const out = [];
  const t = new Date(start);
  t.setUTCMinutes(0, 0, 0);
  for (; t <= end; t.setUTCHours(t.getUTCHours() + 1)) out.push(`${dist}.${hourStamp(t)}.*`);
  return out;
}

const isCli = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop());
if (isCli) {
  const stack = process.argv[2] || "pyqvault-prod";
  const hours = Number(process.argv[3] || 24);
  const out = (s, key) =>
    execFileSync("aws", ["cloudformation", "describe-stacks", "--stack-name", s, "--query", `Stacks[0].Outputs[?OutputKey=='${key}'].OutputValue`, "--output", "text"], { encoding: "utf8" }).trim();
  const bucket = out(`${stack}-storage`, "RequestLogBucket");
  const dist = out(stack, "DistributionId");
  // Files for the last hour may still be arriving: the window ends an hour ago.
  const end = new Date(Date.now() - 3600_000);
  const start = new Date(end.getTime() - hours * 3600_000);
  const dir = mkdtempSync(join(tmpdir(), "cf-logs-"));
  try {
    const includes = hourIncludePatterns(dist, start, end).flatMap((p) => ["--include", p]);
    execFileSync("aws", ["s3", "cp", `s3://${bucket}/cloudfront/`, dir, "--recursive", "--only-show-errors", "--exclude", "*", ...includes], { stdio: "inherit" });
    const files = readdirSync(dir).filter((f) => f.endsWith(".gz")).sort();
    const bytes = files.reduce((n, f) => n + statSync(join(dir, f)).size, 0);
    // One file at a time: a day is ~800k lines, too many to hold as records at once.
    function* records() {
      for (const f of files) yield* parseLogText(gunzipSync(readFileSync(join(dir, f))).toString("utf8"));
    }
    const hourOf = (f) => f.split(".")[1] ?? "-";
    const meta = {
      files: files.length,
      mb: bytes / 1048576,
      firstHour: files.length ? `${hourOf(files[0])} UTC` : "-",
      lastHour: files.length ? `${hourOf(files[files.length - 1])} UTC` : "-",
      hours,
    };
    console.log(formatSummary(summarise(records()), meta));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
