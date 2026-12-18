/**
 * Pure core of the daily AWS cost email (npm run costs:aws). The script asks Cost Explorer for
 * every day from the first of last month to today, grouped by SERVICE and RECORD_TYPE, plus a
 * month-end forecast; this file turns those answers into a summary and an email. Spec:
 * tests/aws-costs.test.ts.
 *
 * Cost Explorer counts by UTC day and its End date is EXCLUSIVE, so every window here is UTC and
 * ends on today (= up to and including yesterday). "Charges" are spend before credits: the account
 * carries promotional credits, so the net figure sits near zero and hides what the site costs.
 */

export type CostGroup = { Keys: string[]; Metrics: Record<string, { Amount: string; Unit: string }> };
export type CostDay = {
  TimePeriod: { Start: string; End: string };
  Groups?: CostGroup[];
  Estimated?: boolean;
};
export type CostResults = CostDay[];

export type CostWindow = {
  start: string;
  end: string;
  monthStart: string;
  yesterday: string;
  forecastStart: string;
  forecastEnd: string;
};

export type Bucket = { charges: number; credits: number; tax: number; net: number };
export type ServiceRow = { service: string; monthToDate: number; lastMonth: number };
export type CostSummary = {
  lastMonth: Bucket;
  monthToDate: Bucket;
  yesterday: Bucket;
  byService: ServiceRow[];
  estimated: boolean;
};
export type Forecast = { amount: number; reason?: undefined } | { amount: null; reason: string };

const ymd = (d: Date) => d.toISOString().slice(0, 10);
const utcDate = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d));
const r6 = (x: number) => Math.round(x * 1e6) / 1e6 + 0; // + 0 turns -0 into 0

export function costWindow(now: Date): CostWindow {
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const today = utcDate(y, m, now.getUTCDate());
  const yesterday = new Date(today);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  return {
    start: ymd(utcDate(y, m - 1, 1)),
    end: ymd(today),
    monthStart: ymd(utcDate(y, m, 1)),
    yesterday: ymd(yesterday),
    forecastStart: ymd(today),
    forecastEnd: ymd(utcDate(y, m + 1, 1)),
  };
}

function kindOf(recordType: string): keyof Omit<Bucket, "net"> {
  if (recordType === "Credit" || recordType === "Refund") return "credits";
  if (recordType === "Tax") return "tax";
  return "charges";
}

const emptyBucket = (): Bucket => ({ charges: 0, credits: 0, tax: 0, net: 0 });

function finish(b: Bucket): Bucket {
  const charges = r6(b.charges);
  const credits = r6(b.credits);
  const tax = r6(b.tax);
  return { charges, credits, tax, net: r6(charges + credits + tax) };
}

export function summariseCosts(results: CostResults, w: CostWindow): CostSummary {
  const last = emptyBucket();
  const mtd = emptyBucket();
  const yday = emptyBucket();
  const services = new Map<string, { monthToDate: number; lastMonth: number }>();
  let estimated = false;

  for (const day of results) {
    const date = day.TimePeriod.Start;
    if (date < w.start || date >= w.end) continue;
    const thisMonth = date >= w.monthStart;
    if (thisMonth && day.Estimated) estimated = true;
    for (const g of day.Groups ?? []) {
      const [service, recordType] = g.Keys;
      const amount = Number(g.Metrics.UnblendedCost?.Amount ?? 0);
      if (!Number.isFinite(amount) || amount === 0) continue;
      const kind = kindOf(recordType ?? "Usage");
      (thisMonth ? mtd : last)[kind] += amount;
      if (date === w.yesterday) yday[kind] += amount;
      if (kind === "charges") {
        const row = services.get(service) ?? { monthToDate: 0, lastMonth: 0 };
        if (thisMonth) row.monthToDate += amount;
        else row.lastMonth += amount;
        services.set(service, row);
      }
    }
  }

  const byService = [...services.entries()]
    .map(([service, r]) => ({ service, monthToDate: r6(r.monthToDate), lastMonth: r6(r.lastMonth) }))
    .filter((r) => r.monthToDate !== 0 || r.lastMonth !== 0)
    .sort((a, b) => b.monthToDate - a.monthToDate || b.lastMonth - a.lastMonth || a.service.localeCompare(b.service));

  return { lastMonth: finish(last), monthToDate: finish(mtd), yesterday: finish(yday), byService, estimated };
}

/**
 * Line items: this month's charges by SERVICE and USAGE_TYPE (one more Cost Explorer request, $0.01),
 * so the email says which PART of a service costs money: S3 uploads against storage against reads,
 * DynamoDB writes against reads. Null on the first of a month, when there is no month so far.
 */
export function lineItemWindow(w: CostWindow): { start: string; end: string } | null {
  return w.monthStart < w.end ? { start: w.monthStart, end: w.end } : null;
}

export type LineItem = {
  service: string;
  usageType: string;
  label: string;
  amount: number;
  quantity: number;
  unit: string;
};
export type LineItems = { items: LineItem[]; restCount: number; restAmount: number };
export type LineItemsResult = LineItems | { reason: string };

// Per service, because the same words mean different things: CloudFront's Requests-Tier1 is
// visitor requests, S3's is uploads. Matched on the end of the usage type, so a region prefix
// (APS3-, IN-, US-) does not matter.
const USAGE_LABELS: Record<string, [RegExp, string][]> = {
  "Amazon Simple Storage Service": [
    [/Requests-Tier1$/, "uploads and lists"],
    [/Requests-Tier2$/, "reads"],
    [/TimedStorage-ByteHrs$/, "storage"],
    [/DataTransfer-Out-Bytes$/, "data sent out"],
  ],
  "Amazon DynamoDB": [
    [/ReadRequestUnits$/, "reads"],
    [/WriteRequestUnits$/, "writes"],
    [/TimedStorage-ByteHrs$/, "storage"],
  ],
  "Amazon CloudFront": [
    [/OriginShield/, "Origin Shield requests"],
    [/Invalidations$/, "cache clears"],
    [/Requests-/, "visitor requests"],
    [/DataTransfer-Out-Bytes$/, "data sent to visitors"],
    [/DataTransfer-Out-OBytes$/, "data sent to the server"],
  ],
  "AWS Lambda": [
    [/GB-Second/, "compute time"],
    [/Request$/, "calls"],
  ],
  "Amazon Route 53": [
    [/^HostedZone$/, "domain zone, monthly"],
    [/DNS-Queries$/, "DNS lookups"],
  ],
};

export function describeUsageType(service: string, usageType: string): string {
  for (const [pattern, label] of USAGE_LABELS[service] ?? []) if (pattern.test(usageType)) return label;
  return "";
}

export function summariseLineItems(results: CostResults, limit = 12): LineItems {
  const byKey = new Map<string, LineItem>();
  for (const p of results) {
    for (const g of p.Groups ?? []) {
      const [service = "", usageType = ""] = g.Keys;
      const amount = Number(g.Metrics.UnblendedCost?.Amount ?? 0);
      const quantity = Number(g.Metrics.UsageQuantity?.Amount ?? 0);
      if (!Number.isFinite(amount)) continue;
      const key = `${service}\u0000${usageType}`;
      const row = byKey.get(key) ?? {
        service,
        usageType,
        label: describeUsageType(service, usageType),
        amount: 0,
        quantity: 0,
        unit: g.Metrics.UsageQuantity?.Unit ?? "",
      };
      row.amount += amount;
      if (Number.isFinite(quantity)) row.quantity += quantity;
      byKey.set(key, row);
    }
  }
  const all = [...byKey.values()]
    .map((r) => ({ ...r, amount: r6(r.amount), quantity: r6(r.quantity) }))
    .filter((r) => r.amount !== 0)
    .sort((a, b) => b.amount - a.amount || a.service.localeCompare(b.service) || a.usageType.localeCompare(b.usageType));
  const rest = all.slice(limit);
  return { items: all.slice(0, limit), restCount: rest.length, restAmount: r6(rest.reduce((t, r) => t + r.amount, 0)) };
}

const formatQuantity = (q: number) => q.toLocaleString("en-US", { maximumFractionDigits: 2 });

function lineItemText(i: LineItem): string {
  const name = `${i.service}, ${i.usageType}${i.label ? ` (${i.label})` : ""}`;
  return `${name}: ${formatUsd(i.amount)} (${formatQuantity(i.quantity)} ${i.unit})`.trimEnd();
}

export function formatUsd(x: number): string {
  if (x > 0 && x < 0.005) return "under $0.01";
  const cents = Math.round(Math.abs(x) * 100) / 100;
  if (cents === 0) return "$0.00";
  return `${x < 0 ? "-" : ""}$${cents.toFixed(2)}`;
}

const monthName = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleString("en-US", { month: "long", timeZone: "UTC" });

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** A forecast above 1.5x last month's charges (and above $1, so cents never alarm) is a jump. */
export function isJump(s: CostSummary, f: Forecast): boolean {
  return f.amount !== null && f.amount > 1 && f.amount > s.lastMonth.charges * 1.5;
}

export function buildCostEmail(
  s: CostSummary,
  f: Forecast,
  w: CostWindow,
  now: Date,
  lines?: LineItemsResult,
): { subject: string; text: string; html: string } {
  const thisMonth = monthName(w.monthStart);
  const lastMonth = monthName(w.start);
  const forecastPart = f.amount === null ? "" : `, forecast ${formatUsd(f.amount)}`;
  const subject = `${isJump(s, f) ? "Cost jump: " : ""}AWS costs: ${formatUsd(s.monthToDate.charges)} so far in ${thisMonth}${forecastPart}`;
  const sentAt = now.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

  const summaryLines = [
    `This month so far (${thisMonth}, before credits): ${formatUsd(s.monthToDate.charges)}`,
    ...(s.monthToDate.credits !== 0 ? [`Credits: ${formatUsd(s.monthToDate.credits)}`] : []),
    ...(s.monthToDate.tax !== 0 ? [`Tax: ${formatUsd(s.monthToDate.tax)}`] : []),
    `After credits and tax: ${formatUsd(s.monthToDate.net)}`,
    `Yesterday (${w.yesterday}, UTC): ${formatUsd(s.yesterday.charges)}`,
    f.amount === null
      ? `Forecast: none (${f.reason})`
      : `Forecast: ${formatUsd(f.amount)} for all of ${thisMonth}, before credits`,
    `Last month (${lastMonth}): ${formatUsd(s.lastMonth.charges)} (after credits and tax: ${formatUsd(s.lastMonth.net)})`,
  ];
  const footer = [
    ...(s.estimated ? ["The last day or two are AWS estimates and can still change."] : []),
    `Days are UTC days, as AWS counts them. Sent ${sentAt} IST.`,
  ];
  const serviceLines = s.byService.length
    ? s.byService.map((r) => `  ${r.service}: ${formatUsd(r.monthToDate)} (last month ${formatUsd(r.lastMonth)})`)
    : ["  No charges yet."];

  // Absent on the first of a month (nothing asked); a reason when the request failed.
  const lineSection: string[] = !lines
    ? []
    : "reason" in lines
      ? [`Line items: none (${lines.reason})`]
      : [
          `Line items, ${thisMonth} so far (before credits):`,
          ...(lines.items.length ? lines.items.map((i) => `  ${lineItemText(i)}`) : ["  No charges yet."]),
          ...(lines.restCount ? [`  and ${lines.restCount} more: ${formatUsd(lines.restAmount)}`] : []),
        ];

  const text = [
    ...summaryLines,
    "",
    `By service, ${thisMonth} so far (last month):`,
    ...serviceLines,
    ...(lineSection.length ? ["", ...lineSection] : []),
    "",
    ...footer,
  ].join("\n");

  const cell = "padding:4px 12px 4px 0;border-bottom:1px solid #e5e7eb;";
  const rows = s.byService.length
    ? s.byService
        .map(
          (r) =>
            `<tr><td style="${cell}">${escapeHtml(r.service)}</td><td style="${cell}text-align:right">${formatUsd(r.monthToDate)}</td><td style="${cell}text-align:right">${formatUsd(r.lastMonth)}</td></tr>`,
        )
        .join("")
    : `<tr><td style="${cell}" colspan="3">No charges yet.</td></tr>`;
  const html = [
    `<div style="font-family:Arial,sans-serif;font-size:14px;color:#0F1D4A">`,
    ...summaryLines.map((l) => `<p style="margin:0 0 6px">${escapeHtml(l)}</p>`),
    `<table style="border-collapse:collapse;margin:12px 0"><tr><th style="${cell}text-align:left">Service</th><th style="${cell}text-align:right">${escapeHtml(thisMonth)} so far</th><th style="${cell}text-align:right">${escapeHtml(lastMonth)}</th></tr>${rows}</table>`,
    ...lineSection.map((l) => `<p style="margin:0 0 4px">${escapeHtml(l.trim())}</p>`),
    ...footer.map((l) => `<p style="margin:0 0 4px;color:#4b5563;font-size:12px">${escapeHtml(l)}</p>`),
    `</div>`,
  ].join("");

  return { subject, text, html };
}

// ---- Per-day line items (owner, 2026-12-18) ----
// Run by hand (`npm run costs:aws -- --daily=N`, or the AWS costs workflow's daily_days input), never
// in the daily email: one more Cost Explorer request ($0.01). It answers what a diff of two emails
// cannot: what each line cost on a deploy day vs a quiet day, since both emails' windows move with
// Cost Explorer's lag.

/** The N whole UTC days before today; Cost Explorer's End is exclusive, so today is left out. */
export function dailyWindow(now: Date, days: number): { start: string; end: string } {
  if (!Number.isInteger(days) || days < 1 || days > 31) throw new Error(`--daily wants a whole number of days, 1 to 31 (got ${days}).`);
  const end = utcDate(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - days);
  return { start: ymd(start), end: ymd(end) };
}

export type DailyRow = {
  service: string;
  usageType: string;
  label: string;
  amounts: number[];
  quantities: number[];
  total: number;
};
export type DailyLines = {
  days: { date: string; estimated: boolean }[];
  rows: DailyRow[];
  restCount: number;
  restAmounts: number[];
  dayTotals: number[];
};

/** Cost Explorer's DAILY answer grouped by SERVICE + USAGE_TYPE, as one row per line, one column per day. */
export function summariseDailyLines(results: CostResults, limit = 15): DailyLines {
  const days = results.map((p) => ({ date: p.TimePeriod.Start, estimated: p.Estimated === true }));
  const n = days.length;
  const byKey = new Map<string, DailyRow>();
  results.forEach((p, i) => {
    for (const g of p.Groups ?? []) {
      const [service = "", usageType = ""] = g.Keys;
      const amount = Number(g.Metrics.UnblendedCost?.Amount ?? 0);
      const quantity = Number(g.Metrics.UsageQuantity?.Amount ?? 0);
      if (!Number.isFinite(amount)) continue;
      const key = `${service}\u0000${usageType}`;
      const row = byKey.get(key) ?? {
        service,
        usageType,
        label: describeUsageType(service, usageType),
        amounts: Array<number>(n).fill(0),
        quantities: Array<number>(n).fill(0),
        total: 0,
      };
      row.amounts[i] = r6(row.amounts[i]! + amount);
      if (Number.isFinite(quantity)) row.quantities[i] = r6(row.quantities[i]! + quantity);
      row.total = r6(row.total + amount);
      byKey.set(key, row);
    }
  });
  const all = [...byKey.values()]
    .filter((r) => r.amounts.some((a) => a !== 0))
    .sort((a, b) => b.total - a.total || a.service.localeCompare(b.service) || a.usageType.localeCompare(b.usageType));
  const rest = all.slice(limit);
  const sumAt = (rows: DailyRow[], i: number) => r6(rows.reduce((t, r) => t + r.amounts[i]!, 0));
  return {
    days,
    rows: all.slice(0, limit),
    restCount: rest.length,
    restAmounts: days.map((_, i) => sumAt(rest, i)),
    dayTotals: days.map((_, i) => sumAt(all, i)),
  };
}

const shortDay = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

function shortQuantity(q: number): string {
  const a = Math.abs(q);
  if (a >= 1e6) return `${Math.round(q / 1e5) / 10}M`;
  if (a >= 1e3) return `${Math.round(q / 100) / 10}k`;
  return q.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

/** A markdown table for the run summary (it reads fine as plain text in a terminal too). */
export function formatDailyLines(d: DailyLines): string {
  if (d.days.length === 0) return "No days in the answer.";
  const head = `| line | ${d.days.map((x) => shortDay(x.date) + (x.estimated ? "*" : "")).join(" | ")} |`;
  const rule = `|---|${d.days.map(() => "---:").join("|")}|`;
  const rows = d.rows.map((r) => {
    const name = `${r.service}, ${r.label ? `${r.label} (${r.usageType})` : r.usageType}`;
    const cells = r.amounts.map((a, i) => `${formatUsd(a)} (${shortQuantity(r.quantities[i]!)})`);
    return `| ${name} | ${cells.join(" | ")} |`;
  });
  if (d.restCount > 0) rows.push(`| and ${d.restCount} more | ${d.restAmounts.map(formatUsd).join(" | ")} |`);
  rows.push(`| total | ${d.dayTotals.map(formatUsd).join(" | ")} |`);
  const lines = [
    "Each cell: cost before credits (quantity: requests, GB-seconds, write units...). Days are UTC days.",
    "",
    head,
    rule,
    ...rows,
  ];
  if (d.days.some((x) => x.estimated)) lines.push("", "* AWS still marks this day as an estimate: it may still grow.");
  return lines.join("\n");
}
