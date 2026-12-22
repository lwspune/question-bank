// One page's visitors, from CloudFront's own request log (owner 2026-12-22).
//
// Made for a bot that our counter (site_events) records as US desktop "direct" visitors, one page each
// (~160 a week on /questions/jee-mains/maths/relations-and-functions, ~1,360 across the site). It runs
// the page's script and sends an ordinary browser name, so request-log-summary.mjs counts it as people.
// This says who loads one page: referrer, browser name, CloudFront edge, network, TLS, IST hour, how
// often each IP came back, and what else the same IPs asked for.
//
// The repo is PUBLIC and this prints to the run page, so it never prints an IP address, cookie or query
// string. A browser name shows only with MIN_UA_LOADS+ loads, a referrer site with MIN_REFERRER_LOADS+,
// a network (first two parts of the IP) with MIN_NETWORK_LOADS+: floors that keep any one person out.
//
//   node scripts/aws/request-log-trace.mjs <path> [hours] [stack]   (hours default 48, max 336)
//   <path> is exact, or ends in * for everything under it: /questions/jee-mains/*
// Run from GitHub: aws-prod.yml with trace_path (deploys nothing).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, statSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { normalisePath, visitorFamily, hourIncludePatterns } from "./request-log-summary.mjs";

export const MIN_UA_LOADS = 5;
export const MIN_REFERRER_LOADS = 5;
export const MIN_NETWORK_LOADS = 20;
const MAX_HOURS = 336; // the log bucket keeps 14 days

const FIELD_MAP = {
  date: "date",
  time: "time",
  "x-edge-location": "edge",
  "c-ip": "ip",
  "cs-method": "method",
  "cs-uri-stem": "path",
  "sc-status": "status",
  "cs(Referer)": "referer",
  "cs(User-Agent)": "ua",
  "cs-uri-query": "query",
  "ssl-protocol": "tls",
  "ssl-cipher": "cipher",
  "cs-protocol-version": "http",
};

const decode = (s) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};

/** One record per log line, by the file's own #Fields header. The cookie is never read. */
export function parseTraceText(text) {
  const out = [];
  let idx = null;
  for (const raw of text.split("\n")) {
    const lineText = raw.replace(/\r$/, "");
    if (!lineText) continue;
    if (lineText.startsWith("#")) {
      if (lineText.startsWith("#Fields:")) {
        idx = {};
        lineText
          .slice("#Fields:".length)
          .trim()
          .split(/\s+/)
          .forEach((n, i) => {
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
      edge: get("edge").slice(0, 3),
      ip: get("ip"),
      method: get("method"),
      path: get("path"),
      status: Number(get("status")) || 0,
      referer: get("referer"),
      ua: decode(get("ua")),
      query: get("query"),
      tls: get("tls"),
      cipher: get("cipher"),
      http: get("http"),
    });
  }
  return out;
}

/** The page to trace: an exact path, or a prefix ending in *. Strict, since it comes from a workflow input. */
export function parseTarget(input) {
  const s = String(input ?? "");
  if (!/^\/[A-Za-z0-9\-._~/%]*\*?$/.test(s) || s.length > 200) {
    throw new Error(`trace path must start with / and hold only letters, digits and - . _ ~ / % (an optional * at the end): ${JSON.stringify(s.slice(0, 60))}`);
  }
  return s.endsWith("*") ? { prefix: s.slice(0, -1) } : { exact: s };
}

export function parseHours(input) {
  if (input === undefined || input === null || input === "") return 48;
  const s = String(input);
  const n = Number(s);
  if (!/^\d+$/.test(s) || n < 1 || n > MAX_HOURS) throw new Error(`trace hours must be a whole number from 1 to ${MAX_HOURS}: ${JSON.stringify(s)}`);
  return n;
}

export function matchesTarget(t, path) {
  return t.exact !== undefined ? path === t.exact : path.startsWith(t.prefix);
}

const STATIC = /^\/_next\/static\/|\.(js|mjs|css|map|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp4|webm|mp3|wav)$/i;

/** A page load: GET or HEAD of a page, not link data (_rsc) and not a static file. */
function isPageLoad(r) {
  return (r.method === "GET" || r.method === "HEAD") && !/(^|&)_rsc=/.test(r.query) && !STATIC.test(r.path);
}

/** The first two parts of an IPv4 address, or the first two groups of an IPv6 one. */
export function networkOf(ip) {
  if (ip.includes(":")) return `${ip.split(":").slice(0, 2).join(":")}::/32`;
  return `${ip.split(".").slice(0, 2).join(".")}.x.x`;
}

function istHour(time) {
  const h = Number(time.slice(0, 2));
  const m = Number(time.slice(3, 5));
  return Math.floor(((h * 60 + m + 330) % 1440) / 60);
}

function referrerHost(referer) {
  try {
    return new URL(referer).host || "(unreadable)";
  } catch {
    return "(unreadable)";
  }
}

const bump = (map, key, by = 1) => map.set(key, (map.get(key) ?? 0) + by);

/** Who loaded the target. `ips` (ip -> loads) stays in this process: formatTrace never prints it. */
export function traceTarget(records, t) {
  const tr = {
    loads: 0,
    ips: new Map(),
    noReferrer: 0,
    referrers: new Map(),
    uas: new Map(),
    edges: new Map(),
    networks: new Map(),
    tls: new Map(),
    hours: Array(24).fill(0),
    status: new Map(),
    perIp: { once: 0, few: 0, many: 0 },
  };
  for (const r of records) {
    if (!matchesTarget(t, r.path) || !isPageLoad(r)) continue;
    tr.loads++;
    bump(tr.ips, r.ip);
    if (r.referer === "-" || r.referer === "") tr.noReferrer++;
    else bump(tr.referrers, referrerHost(r.referer));
    bump(tr.uas, r.ua);
    bump(tr.edges, r.edge);
    const net = networkOf(r.ip);
    const n = tr.networks.get(net) ?? { loads: 0, ips: new Set() };
    n.loads++;
    n.ips.add(r.ip);
    tr.networks.set(net, n);
    bump(tr.tls, `${r.tls} · ${r.cipher} · ${r.http}`);
    tr.hours[istHour(r.time)]++;
    bump(tr.status, `${Math.floor(r.status / 100)}xx`);
  }
  for (const n of tr.ips.values()) {
    if (n === 1) tr.perIp.once++;
    else if (n <= 5) tr.perIp.few++;
    else tr.perIp.many++;
  }
  return tr;
}

/** What the same IPs asked for besides loading the target; `wentOn` = IPs that loaded another page. */
export function followIps(records, ips, t) {
  const paths = new Map();
  const wentOn = new Set();
  for (const r of records) {
    if (!ips.has(r.ip)) continue;
    if (matchesTarget(t, r.path) && isPageLoad(r)) continue;
    const key = STATIC.test(r.path) ? "Static files" : `${r.method} ${normalisePath(r.path)}`;
    const e = paths.get(key) ?? { requests: 0, ipSet: new Set() };
    e.requests++;
    e.ipSet.add(r.ip);
    paths.set(key, e);
    if (isPageLoad(r) && !r.path.startsWith("/api/")) wentOn.add(r.ip);
  }
  const out = new Map();
  for (const [k, e] of paths) out.set(k, { requests: e.requests, ips: e.ipSet.size });
  return { paths: out, wentOn: wentOn.size };
}

const cell = (s) => String(s).replace(/\|/g, "\\|").replace(/[\r\n]+/g, " ").slice(0, 180);
const pct = (a, b) => (b > 0 ? `${Math.round((100 * a) / b)}%` : "-");
const desc = (m) => [...m.entries()].sort((a, b) => b[1] - a[1]);

/** The trace as markdown for the run page. No IP, cookie or query string ever reaches this text. */
export function formatTrace(tr, follow, meta) {
  const out = [`**Who loads ${meta.target}, last ${meta.hours} h of CloudFront's request log**`, ""];
  if (meta.files === 0) {
    out.push("No log files in this window: logging may be off, or CloudFront has not delivered them yet (it can take an hour).");
    return out.join("\n");
  }
  out.push(`${meta.files} log files, ${meta.mb.toFixed(1)} MB, hours ${meta.firstHour} to ${meta.lastHour}.`, "");
  if (tr.loads === 0) {
    out.push("No page loads of this path in the window (link data, posts and static files are not page loads).");
    return out.join("\n");
  }
  const ipCount = tr.ips.size;
  out.push(
    `**${tr.loads} page loads from ${ipCount} IP addresses.** Each IP loaded it once: ${tr.perIp.once} · 2-5 times: ${tr.perIp.few} · 6+ times: ${tr.perIp.many}.`,
    `Answers: ${desc(tr.status).map(([k, n]) => `${k} ${n}`).join(", ")}.`,
    "",
    `**Referrer:** none ${tr.noReferrer} (${pct(tr.noReferrer, tr.loads)}).`,
  );
  const refShown = desc(tr.referrers).filter(([, n]) => n >= MIN_REFERRER_LOADS);
  const refHidden = tr.loads - tr.noReferrer - refShown.reduce((a, [, n]) => a + n, 0);
  if (refShown.length) {
    out.push("", "| referrer site | loads |", "|---|---|");
    for (const [h, n] of refShown) out.push(`| ${cell(h)} | ${n} |`);
  }
  if (refHidden > 0) out.push("", `${refHidden} loads from referrer sites with fewer than ${MIN_REFERRER_LOADS} loads each, not shown.`);

  const uaShown = desc(tr.uas).filter(([, n]) => n >= MIN_UA_LOADS).slice(0, 10);
  const uaHidden = tr.loads - uaShown.reduce((a, [, n]) => a + n, 0);
  out.push("", `**Browser names** (${MIN_UA_LOADS}+ loads each)`, "", "| browser name | counted as | loads | share |", "|---|---|---|---|");
  for (const [ua, n] of uaShown) out.push(`| ${cell(ua)} | ${visitorFamily(ua)} | ${n} | ${pct(n, tr.loads)} |`);
  if (uaHidden > 0) out.push("", `${uaHidden} loads under other browser names, not shown.`);

  out.push("", "**CloudFront edge** (airport code of the city that answered)", "", "| edge | loads |", "|---|---|");
  for (const [e, n] of desc(tr.edges).slice(0, 8)) out.push(`| ${cell(e)} | ${n} |`);

  const nets = [...tr.networks.entries()].sort((a, b) => b[1].loads - a[1].loads);
  const netShown = nets.filter(([, v]) => v.loads >= MIN_NETWORK_LOADS).slice(0, 10);
  const netHidden = tr.loads - netShown.reduce((a, [, v]) => a + v.loads, 0);
  out.push("", `**Networks** (first two parts of the IP; ${MIN_NETWORK_LOADS}+ loads each)`, "");
  if (netShown.length) {
    out.push("| network | loads | IPs in it |", "|---|---|---|");
    for (const [net, v] of netShown) out.push(`| ${net} | ${v.loads} | ${v.ips.size} |`);
  }
  out.push("", `${netHidden} loads from smaller networks, not shown.`);

  out.push("", "**Connection** (TLS · cipher · HTTP)", "", "| connection | loads |", "|---|---|");
  for (const [k, n] of desc(tr.tls).slice(0, 6)) out.push(`| ${cell(k)} | ${n} |`);

  out.push("", "**Page loads by IST hour**", "", `| ${tr.hours.map((_, h) => h).join(" | ")} |`, `|${"---|".repeat(24)}`, `| ${tr.hours.join(" | ")} |`);

  out.push(
    "",
    `**What the same IPs asked for besides this page** (ids shown as :id). ${follow.wentOn} of ${ipCount} IPs (${pct(follow.wentOn, ipCount)}) loaded another page.`,
    "",
    "| request | requests | IPs |",
    "|---|---|---|",
  );
  for (const [k, v] of [...follow.paths.entries()].sort((a, b) => b[1].ips - a[1].ips || b[1].requests - a[1].requests).slice(0, 15)) {
    out.push(`| ${cell(k)} | ${v.requests} | ${v.ips} |`);
  }
  return out.join("\n");
}

const isCli = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop());
if (isCli) {
  let target, hours;
  try {
    target = parseTarget(process.argv[2]);
    hours = parseHours(process.argv[3]);
  } catch (e) {
    console.error(e.message);
    process.exit(2);
  }
  const stack = process.argv[4] || "pyqvault-prod";
  const out = (s, key) =>
    execFileSync("aws", ["cloudformation", "describe-stacks", "--stack-name", s, "--query", `Stacks[0].Outputs[?OutputKey=='${key}'].OutputValue`, "--output", "text"], { encoding: "utf8" }).trim();
  const bucket = out(`${stack}-storage`, "RequestLogBucket");
  const dist = out(stack, "DistributionId");
  // Files for the last hour may still be arriving: the window ends an hour ago.
  const end = new Date(Date.now() - 3600_000);
  const start = new Date(end.getTime() - hours * 3600_000);
  const dir = mkdtempSync(join(tmpdir(), "cf-trace-"));
  try {
    const includes = hourIncludePatterns(dist, start, end).flatMap((p) => ["--include", p]);
    execFileSync("aws", ["s3", "cp", `s3://${bucket}/cloudfront/`, dir, "--recursive", "--only-show-errors", "--exclude", "*", ...includes], { stdio: "inherit" });
    const files = readdirSync(dir).filter((f) => f.endsWith(".gz")).sort();
    const bytes = files.reduce((n, f) => n + statSync(join(dir, f)).size, 0);
    // Two passes, one file at a time: the IPs come from the first, what they did elsewhere from the second.
    function* records() {
      for (const f of files) yield* parseTraceText(gunzipSync(readFileSync(join(dir, f))).toString("utf8"));
    }
    const tr = traceTarget(records(), target);
    const follow = followIps(records(), tr.ips, target);
    const hourOf = (f) => f.split(".")[1] ?? "-";
    console.log(
      formatTrace(tr, follow, {
        target: process.argv[2],
        hours,
        files: files.length,
        mb: bytes / 1048576,
        firstHour: files.length ? `${hourOf(files[0])} UTC` : "-",
        lastHour: files.length ? `${hourOf(files[files.length - 1])} UTC` : "-",
      }),
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
