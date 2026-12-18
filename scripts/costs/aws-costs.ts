/**
 * npm run costs:aws: the owner's daily AWS cost email (owner, 2026-12-05). This month so far by
 * service, yesterday, the month-end forecast and last month, read from Cost Explorer.
 *
 *   npm run costs:aws -- --from-dir=<dir>          # DRY RUN from saved answers (cost.json, forecast.json)
 *   npm run costs:aws                              # DRY RUN: ask AWS (needs the aws CLI + credentials), print
 *   npm run costs:aws -- --sample-to=<email>       # send the email to one address
 *   npm run costs:aws -- --apply                   # email every superadmin
 *                                                  # (lives in .github/workflows/aws-costs.yml)
 *   npm run costs:aws -- --daily=7                 # BY HAND ONLY: each line item per UTC day, last 7 days,
 *                                                  # printed (no email); the workflow's daily_days input
 *   --save-dir=<dir>  keep AWS's raw answers (cost.json, lines.json, forecast.json; daily.json)
 *   --at=<ISO time>   as if run then
 *
 * AWS bills each Cost Explorer request $0.01: one cost request, one line-item request (this month by
 * service and USAGE_TYPE, added 2026-12-06; none on the 1st of a month) and one forecast request a
 * day, more only if AWS pages an answer: about $0.90 a month. The cost request failing fails the
 * run; the line items or the forecast failing is printed as "none (reason)" and the email still goes.
 * Owner mail, not student mail: no email_sends row, one email a day from the shared Resend quota.
 * Credentials: the read-only role github-costs-pyqvault (scripts/aws/costs-role.mjs).
 * Pure core: scripts/lib/awsCosts.ts.
 */
import { config } from "dotenv";
config({ path: ".env.local" });
import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import {
  buildCostEmail,
  costWindow,
  dailyWindow,
  formatDailyLines,
  summariseDailyLines,
  lineItemWindow,
  summariseCosts,
  summariseLineItems,
  type LineItemsResult,
  type CostResults,
  type CostWindow,
  type Forecast,
} from "../lib/awsCosts";

function flag(name: string): string | null {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : null;
}

// Cost Explorer's API lives in us-east-1 whatever region the site runs in.
function aws(args: string[]): unknown {
  const out = execFileSync("aws", [...args, "--region", "us-east-1", "--output", "json"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  return JSON.parse(out);
}

type CostPage = { ResultsByTime?: CostResults; NextPageToken?: string };

function fetchCosts(w: CostWindow): CostResults {
  const results: CostResults = [];
  let token: string | undefined;
  let pages = 0;
  do {
    const page = aws([
      "ce",
      "get-cost-and-usage",
      "--time-period",
      `Start=${w.start},End=${w.end}`,
      "--granularity",
      "DAILY",
      "--metrics",
      "UnblendedCost",
      "--group-by",
      "Type=DIMENSION,Key=SERVICE",
      "Type=DIMENSION,Key=RECORD_TYPE",
      ...(token ? ["--next-page-token", token] : []),
    ]) as CostPage;
    results.push(...(page.ResultsByTime ?? []));
    token = page.NextPageToken || undefined;
    if (++pages > 20) throw new Error("Cost Explorer returned more than 20 pages; stopping (each page costs $0.01).");
  } while (token);
  return results;
}

const NOT_CREDITS = JSON.stringify({ Not: { Dimensions: { Key: "RECORD_TYPE", Values: ["Credit", "Refund"] } } });
// Line items are charges only: credits would net each one to zero, and tax has no usage type.
const CHARGES_ONLY = JSON.stringify({ Not: { Dimensions: { Key: "RECORD_TYPE", Values: ["Credit", "Refund", "Tax"] } } });

/** This month by service and usage type. Never throws: a failure is the email's "none (reason)". */
function fetchLineItems(w: CostWindow): { raw: unknown; lines: LineItemsResult | undefined } {
  const lw = lineItemWindow(w);
  if (!lw) return { raw: { skipped: "first of the month" }, lines: undefined };
  try {
    const results: CostResults = [];
    let token: string | undefined;
    let pages = 0;
    do {
      const page = aws([
        "ce",
        "get-cost-and-usage",
        "--time-period",
        `Start=${lw.start},End=${lw.end}`,
        "--granularity",
        "MONTHLY",
        "--metrics",
        "UnblendedCost",
        "UsageQuantity",
        "--group-by",
        "Type=DIMENSION,Key=SERVICE",
        "Type=DIMENSION,Key=USAGE_TYPE",
        "--filter",
        CHARGES_ONLY,
        ...(token ? ["--next-page-token", token] : []),
      ]) as CostPage;
      results.push(...(page.ResultsByTime ?? []));
      token = page.NextPageToken || undefined;
      if (++pages > 10) throw new Error("more than 10 pages; stopped (each page costs $0.01)");
    } while (token);
    return { raw: { ResultsByTime: results }, lines: summariseLineItems(results) };
  } catch (e) {
    const msg = e instanceof Error ? ((e as { stderr?: string }).stderr || e.message) : String(e);
    const reason = `AWS said: ${msg.trim().split("\n").pop()}`;
    return { raw: { error: reason }, lines: { reason } };
  }
}

/** --daily: each line item per UTC day. One request (more only if AWS pages); a failure fails the run. */
function fetchDailyLines(now: Date, days: number): CostResults {
  const dw = dailyWindow(now, days);
  const results: CostResults = [];
  let token: string | undefined;
  let pages = 0;
  do {
    const page = aws([
      "ce",
      "get-cost-and-usage",
      "--time-period",
      `Start=${dw.start},End=${dw.end}`,
      "--granularity",
      "DAILY",
      "--metrics",
      "UnblendedCost",
      "UsageQuantity",
      "--group-by",
      "Type=DIMENSION,Key=SERVICE",
      "Type=DIMENSION,Key=USAGE_TYPE",
      "--filter",
      CHARGES_ONLY,
      ...(token ? ["--next-page-token", token] : []),
    ]) as CostPage;
    results.push(...(page.ResultsByTime ?? []));
    token = page.NextPageToken || undefined;
    if (++pages > 10) throw new Error("Cost Explorer returned more than 10 pages; stopping (each page costs $0.01).");
  } while (token);
  return results;
}

function readLineItems(raw: unknown): LineItemsResult | undefined {
  const r = raw as { ResultsByTime?: CostResults; error?: string; skipped?: string } | null;
  if (!r || r.skipped) return undefined;
  if (r.error) return { reason: r.error };
  return summariseLineItems(r.ResultsByTime ?? []);
}

function fetchForecast(w: CostWindow): { raw: unknown; forecast: Forecast } {
  try {
    const raw = aws([
      "ce",
      "get-cost-forecast",
      "--time-period",
      `Start=${w.forecastStart},End=${w.forecastEnd}`,
      "--metric",
      "UNBLENDED_COST",
      "--granularity",
      "MONTHLY",
      "--filter",
      NOT_CREDITS,
    ]) as { Total?: { Amount?: string } };
    return { raw, forecast: readForecast(raw) };
  } catch (e) {
    const msg = e instanceof Error ? ((e as { stderr?: string }).stderr || e.message) : String(e);
    const reason = /DataUnavailable/i.test(msg) ? "not enough data yet" : `AWS said: ${msg.trim().split("\n").pop()}`;
    return { raw: { error: reason }, forecast: { amount: null, reason } };
  }
}

function readForecast(raw: unknown): Forecast {
  const r = raw as { Total?: { Amount?: string }; error?: string };
  if (r?.error) return { amount: null, reason: r.error };
  const rest = Number(r?.Total?.Amount);
  if (!Number.isFinite(rest)) return { amount: null, reason: "AWS gave no amount" };
  return { amount: rest };
}

async function main() {
  const apply = process.argv.includes("--apply");
  const sampleTo = flag("sample-to");
  const fromDir = flag("from-dir");
  const saveDir = flag("save-dir");
  const at = flag("at");
  if (apply && sampleTo) throw new Error("--apply and --sample-to do not go together.");
  if (apply && fromDir) throw new Error("--apply sends real figures: it cannot read saved answers (--from-dir).");
  const now = at ? new Date(at) : new Date();
  if (Number.isNaN(now.getTime())) throw new Error(`--at is not a date: ${at}`);

  const daily = flag("daily");
  if (daily !== null) {
    if (apply || sampleTo) throw new Error("--daily only prints: it does not go with --apply or --sample-to.");
    const days = Number(daily);
    dailyWindow(now, days); // validates the day count before any request
    const results = fromDir
      ? ((JSON.parse(readFileSync(join(fromDir, "daily.json"), "utf8")) as CostPage).ResultsByTime ?? [])
      : fetchDailyLines(now, days);
    if (saveDir) {
      mkdirSync(saveDir, { recursive: true });
      writeFileSync(join(saveDir, "daily.json"), JSON.stringify({ ResultsByTime: results }, null, 2));
    }
    const table = formatDailyLines(summariseDailyLines(results));
    console.log(table);
    if (process.env.GITHUB_STEP_SUMMARY) {
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### AWS cost per line item, last ${days} days\n\n${table}\n`);
    }
    return;
  }

  const w = costWindow(now);

  let results: CostResults;
  let forecastRaw: unknown;
  let forecast: Forecast;
  let linesRaw: unknown;
  let lines: LineItemsResult | undefined;
  if (fromDir) {
    results = (JSON.parse(readFileSync(join(fromDir, "cost.json"), "utf8")) as CostPage).ResultsByTime ?? [];
    forecastRaw = JSON.parse(readFileSync(join(fromDir, "forecast.json"), "utf8"));
    forecast = readForecast(forecastRaw);
    // Saved before line items existed: no lines.json, so no section.
    const linesFile = join(fromDir, "lines.json");
    linesRaw = existsSync(linesFile) ? JSON.parse(readFileSync(linesFile, "utf8")) : null;
    lines = readLineItems(linesRaw);
  } else {
    results = fetchCosts(w);
    ({ raw: linesRaw, lines } = fetchLineItems(w));
    ({ raw: forecastRaw, forecast } = fetchForecast(w));
  }
  if (saveDir) {
    mkdirSync(saveDir, { recursive: true });
    writeFileSync(join(saveDir, "cost.json"), JSON.stringify({ ResultsByTime: results }, null, 2));
    writeFileSync(join(saveDir, "forecast.json"), JSON.stringify(forecastRaw, null, 2));
    writeFileSync(join(saveDir, "lines.json"), JSON.stringify(linesRaw, null, 2));
  }

  // The forecast covers today to month end; add what is already spent so it reads as the whole month.
  const summary = summariseCosts(results, w);
  const whole: Forecast =
    forecast.amount === null ? forecast : { amount: forecast.amount + summary.monthToDate.charges };
  const email = buildCostEmail(summary, whole, w, now, lines);

  console.log(`Subject: ${email.subject}\n\n${email.text}`);
  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${email.subject}\n\n\`\`\`\n${email.text}\n\`\`\`\n`);
  }
  if (!apply && !sampleTo) {
    console.log("\nDry run. Add -- --apply to email every superadmin.");
    return;
  }

  // Loaded only when sending, so a dry run needs no database or email settings.
  const { sendEmail } = await import("../../src/lib/email/resend");
  let to: string[];
  if (sampleTo) to = [sampleTo];
  else {
    const { readGraderEmails } = await import("../../src/lib/answerSheets/grader");
    const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    to = await readGraderEmails(admin);
  }
  if (to.length === 0) throw new Error("No superadmin email to send to.");
  let failed = 0;
  for (const address of to) {
    const r = await sendEmail({ to: address, ...email });
    if (!r.ok) {
      failed++;
      console.error(`Send to ${address} failed: ${r.error}`);
    } else console.log(`Sent to ${address}`);
  }
  if (failed > 0) process.exit(1);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
