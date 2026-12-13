// Server calls per hour over the last 7 days, beside CloudFront's requests (owner 2026-12-13).
// Server calls went 355k -> 577k a day on 2026-12-12 while page views stayed flat. Hourly numbers,
// lined up with deploy times and page views, tell a spike after each deploy (every deploy clears
// CloudFront's cache, `create-invalidation /*`) from steady extra traffic. Both series are
// CloudWatch's free default metrics, kept 15 months, so this reads history nothing else kept.
//
//   node scripts/aws/hourly-calls.mjs [stack] [days]   (default pyqvault-prod, 7)   -> markdown table
import { execFileSync } from "node:child_process";

/** The server function's names: the image one since 2026-12-12, the zip one before it. */
export const SERVER_FUNCTIONS = ["pyqvault-prod-server-image", "pyqvault-prod-server"];

const hourKey = (t) => new Date(t).toISOString();

/**
 * One row per hour any series has, oldest first. `calls` and `durationMs` hold one series per server
 * function and are summed. CloudWatch returns datapoints unordered and leaves out empty hours.
 * @param {{ requests: {Timestamp: string, Sum: number}[], calls: {Timestamp: string, Sum: number}[][], durationMs: {Timestamp: string, Sum: number}[][] }} input
 */
export function buildHourlyRows({ requests, calls, durationMs }) {
  /** @type {Map<string, {hourUtc: string, requests: number, calls: number, serverSeconds: number}>} */
  const rows = new Map();
  const row = (t) => {
    const k = hourKey(t);
    if (!rows.has(k)) rows.set(k, { hourUtc: k, requests: 0, calls: 0, serverSeconds: 0 });
    return rows.get(k);
  };
  for (const p of requests) row(p.Timestamp).requests += p.Sum;
  for (const series of calls) for (const p of series) row(p.Timestamp).calls += p.Sum;
  for (const series of durationMs) for (const p of series) row(p.Timestamp).serverSeconds += p.Sum / 1000;
  return [...rows.values()]
    .map((r) => ({ ...r, serverSeconds: Math.round(r.serverSeconds) }))
    .sort((a, b) => a.hourUtc.localeCompare(b.hourUtc));
}

const IST = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

/** Markdown table, hours in IST (the owner reads IST). */
export function formatHourlyTable(rows) {
  const lines = ["| hour (IST) | CloudFront requests | server calls | reached server | server seconds |", "|---|---|---|---|---|"];
  for (const r of rows) {
    const share = r.requests > 0 ? `${Math.round((100 * r.calls) / r.requests)}%` : "-";
    lines.push(`| ${IST.format(new Date(r.hourUtc)).replace(",", "")} | ${r.requests} | ${r.calls} | ${share} | ${r.serverSeconds} |`);
  }
  return lines.join("\n");
}

function aws(args) {
  return JSON.parse(execFileSync("aws", [...args, "--output", "json"], { encoding: "utf8" }));
}

function metric({ region, namespace, name, dimensions, start, end }) {
  const r = aws([
    "cloudwatch", "get-metric-statistics", "--region", region,
    "--namespace", namespace, "--metric-name", name,
    "--dimensions", ...dimensions.map(([k, v]) => `Name=${k},Value=${v}`),
    "--start-time", start, "--end-time", end, "--period", "3600", "--statistics", "Sum",
  ]);
  return r.Datapoints ?? [];
}

const isCli = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop());
if (isCli) {
  const stack = process.argv[2] || "pyqvault-prod";
  const days = Number(process.argv[3] || 7);
  const end = new Date();
  const start = new Date(end.getTime() - days * 86400_000);
  const window = { start: start.toISOString(), end: end.toISOString() };
  const dist = execFileSync("aws", ["cloudformation", "describe-stacks", "--stack-name", stack, "--query", "Stacks[0].Outputs[?OutputKey=='DistributionId'].OutputValue", "--output", "text"], { encoding: "utf8" }).trim();
  // CloudFront's metrics live in us-east-1 whatever the stack's region.
  const requests = metric({ ...window, region: "us-east-1", namespace: "AWS/CloudFront", name: "Requests", dimensions: [["DistributionId", dist], ["Region", "Global"]] });
  const lambda = (name) => SERVER_FUNCTIONS.map((fn) => metric({ ...window, region: process.env.AWS_REGION || "ap-south-1", namespace: "AWS/Lambda", name, dimensions: [["FunctionName", fn]] }));
  const rows = buildHourlyRows({ requests, calls: lambda("Invocations"), durationMs: lambda("Duration") });
  const total = rows.reduce((a, r) => ({ requests: a.requests + r.requests, calls: a.calls + r.calls }), { requests: 0, calls: 0 });
  console.log(`**Server calls per hour, last ${days} days** (${total.calls} calls, ${total.requests} CloudFront requests)\n`);
  console.log(formatHourlyTable(rows));
}
