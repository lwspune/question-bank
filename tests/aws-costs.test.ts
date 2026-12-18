import { describe, it, expect } from "vitest";
import {
  costWindow,
  summariseCosts,
  buildCostEmail,
  formatUsd,
  lineItemWindow,
  summariseLineItems,
  describeUsageType,
  dailyWindow,
  summariseDailyLines,
  formatDailyLines,
  type CostResults,
} from "../scripts/lib/awsCosts";
import { costsTrustPolicy, costsPermissionPolicy, COSTS_ROLE_NAME } from "../scripts/aws/costs-role.mjs";

/**
 * Spec for the daily AWS cost email (npm run costs:aws; its schedule is the "AWS costs" workflow).
 * Cost Explorer counts by UTC day and its End date is EXCLUSIVE; every window below follows that.
 */

function group(service: string, recordType: string, amount: number) {
  return { Keys: [service, recordType], Metrics: { UnblendedCost: { Amount: String(amount), Unit: "USD" } } };
}

function day(start: string, groups: ReturnType<typeof group>[], estimated = false) {
  const d = new Date(`${start}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return { TimePeriod: { Start: start, End: d.toISOString().slice(0, 10) }, Total: {}, Groups: groups, Estimated: estimated };
}

describe("costWindow", () => {
  it("reads from the first of last month to today (exclusive), forecasting to the first of next month", () => {
    const w = costWindow(new Date("2026-12-05T01:30:00Z"));
    expect(w).toEqual({
      start: "2026-11-01",
      end: "2026-12-05",
      monthStart: "2026-12-01",
      yesterday: "2026-12-04",
      forecastStart: "2026-12-05",
      forecastEnd: "2027-01-01",
    });
  });

  it("on the first of a month there is no month-to-date yet, and last month runs to today", () => {
    const w = costWindow(new Date("2027-01-01T01:30:00Z"));
    expect(w.start).toBe("2026-12-01");
    expect(w.end).toBe("2027-01-01");
    expect(w.monthStart).toBe("2027-01-01");
    expect(w.yesterday).toBe("2026-12-31");
  });

  it("uses the UTC day, not the IST day (Cost Explorer's days are UTC)", () => {
    // 2026-12-05 03:00 IST is still 2026-12-04 in UTC.
    const w = costWindow(new Date("2026-12-04T21:30:00Z"));
    expect(w.end).toBe("2026-12-04");
    expect(w.yesterday).toBe("2026-12-03");
  });
});

describe("summariseCosts", () => {
  const w = costWindow(new Date("2026-12-05T01:30:00Z"));
  const results: CostResults = [
    day("2026-11-10", [group("AWS Lambda", "Usage", 1.5), group("AWS Lambda", "Credit", -1.5)]),
    day("2026-11-20", [group("Amazon CloudFront", "Usage", 2), group("Tax", "Tax", 0.36)]),
    day("2026-12-01", [group("AWS Lambda", "Usage", 0.4), group("Amazon CloudFront", "Usage", 0.6)]),
    day(
      "2026-12-04",
      [
        group("AWS Lambda", "Usage", 0.1),
        group("Amazon Simple Storage Service", "Usage", 0.05),
        group("AWS Lambda", "Credit", -0.15),
        group("AWS Lambda", "Refund", -0.01),
      ],
      true,
    ),
  ];
  const s = summariseCosts(results, w);

  it("splits charges, credits and tax for last month and this month", () => {
    expect(s.lastMonth).toEqual({ charges: 3.5, credits: -1.5, tax: 0.36, net: 2.36 });
    expect(s.monthToDate.charges).toBeCloseTo(1.15);
    expect(s.monthToDate.credits).toBeCloseTo(-0.16);
    expect(s.monthToDate.tax).toBe(0);
    expect(s.monthToDate.net).toBeCloseTo(0.99);
  });

  it("reports yesterday's charges and net", () => {
    expect(s.yesterday.charges).toBeCloseTo(0.15);
    expect(s.yesterday.net).toBeCloseTo(-0.01);
  });

  it("lists services by this month's charges, biggest first, credits and tax left out", () => {
    expect(s.byService.map((r) => r.service)).toEqual([
      "Amazon CloudFront",
      "AWS Lambda",
      "Amazon Simple Storage Service",
    ]);
    expect(s.byService[0]).toEqual({ service: "Amazon CloudFront", monthToDate: 0.6, lastMonth: 2 });
    expect(s.byService.find((r) => r.service === "Tax")).toBeUndefined();
  });

  it("marks the figures estimated when any day this month is still estimated", () => {
    expect(s.estimated).toBe(true);
  });

  it("an empty answer is all zeros, never NaN", () => {
    const e = summariseCosts([], w);
    expect(e.monthToDate).toEqual({ charges: 0, credits: 0, tax: 0, net: 0 });
    expect(e.byService).toEqual([]);
    expect(e.estimated).toBe(false);
  });

  it("a month total equals the sum of its days (no day counted twice or dropped at the month edge)", () => {
    const edge: CostResults = [
      day("2026-11-30", [group("AWS Lambda", "Usage", 1)]),
      day("2026-12-01", [group("AWS Lambda", "Usage", 2)]),
    ];
    const t = summariseCosts(edge, w);
    expect(t.lastMonth.charges).toBe(1);
    expect(t.monthToDate.charges).toBe(2);
  });
});

describe("formatUsd", () => {
  it("shows two decimals, and names a tiny charge rather than rounding it to nothing", () => {
    expect(formatUsd(12.345)).toBe("$12.35");
    expect(formatUsd(0)).toBe("$0.00");
    expect(formatUsd(0.004)).toBe("under $0.01");
    expect(formatUsd(-1.5)).toBe("-$1.50");
  });
});

describe("buildCostEmail", () => {
  const w = costWindow(new Date("2026-12-05T01:30:00Z"));
  const s = summariseCosts(
    [
      day("2026-11-10", [group("AWS Lambda", "Usage", 4)]),
      day("2026-12-04", [group("AWS Lambda", "Usage", 1), group("Amazon <b>CloudFront</b>", "Usage", 0.5)]),
    ],
    w,
  );
  const now = new Date("2026-12-05T01:30:00Z");

  it("names this month, the forecast and yesterday in the subject", () => {
    const e = buildCostEmail(s, { amount: 5 }, w, now);
    expect(e.subject).toBe("AWS costs: $1.50 so far in December, forecast $5.00");
    expect(e.text).toContain("Yesterday (2026-12-04, UTC): $1.50");
    expect(e.text).toContain("Last month (November): $4.00");
  });

  it("flags a forecast more than 50% above last month (and above $1) in the subject", () => {
    const e = buildCostEmail(s, { amount: 6.5 }, w, now);
    expect(e.subject.startsWith("Cost jump: ")).toBe(true);
    const calm = buildCostEmail(s, { amount: 5.9 }, w, now);
    expect(calm.subject.startsWith("Cost jump: ")).toBe(false);
  });

  it("says why there is no forecast instead of printing one", () => {
    const e = buildCostEmail(s, { amount: null, reason: "not enough data yet" }, w, now);
    expect(e.subject).toBe("AWS costs: $1.50 so far in December");
    expect(e.text).toContain("Forecast: none (not enough data yet)");
  });

  it("escapes service names in the HTML", () => {
    const e = buildCostEmail(s, { amount: 5 }, w, now);
    expect(e.html).toContain("Amazon &lt;b&gt;CloudFront&lt;/b&gt;");
    expect(e.html).not.toContain("<b>CloudFront</b>");
  });

  it("says credits were taken off when there are any", () => {
    const withCredit = summariseCosts(
      [day("2026-12-04", [group("AWS Lambda", "Usage", 1), group("AWS Lambda", "Credit", -1)])],
      w,
    );
    const e = buildCostEmail(withCredit, { amount: 1 }, w, now);
    expect(e.text).toContain("Credits: -$1.00");
    expect(e.text).toContain("After credits and tax: $0.00");
  });
});

/**
 * The line items: this month's charges by SERVICE and USAGE_TYPE, so the email says WHICH part of a
 * service costs money (S3 uploads vs storage vs reads). Added 2026-12-06 because the by-service
 * figures could not tell a deploy's 4.5 GB upload from a visitor's page read.
 */
function line(service: string, usageType: string, amount: number, quantity: number, unit: string) {
  return {
    Keys: [service, usageType],
    Metrics: {
      UnblendedCost: { Amount: String(amount), Unit: "USD" },
      UsageQuantity: { Amount: String(quantity), Unit: unit },
    },
  };
}

function period(start: string, end: string, groups: ReturnType<typeof line>[]) {
  return { TimePeriod: { Start: start, End: end }, Total: {}, Groups: groups, Estimated: true };
}

describe("lineItemWindow", () => {
  it("covers this month so far", () => {
    expect(lineItemWindow(costWindow(new Date("2026-12-06T01:30:00Z")))).toEqual({
      start: "2026-12-01",
      end: "2026-12-06",
    });
  });

  it("is null on the first of a month (Cost Explorer refuses an empty period, and it would cost $0.01)", () => {
    expect(lineItemWindow(costWindow(new Date("2027-01-01T01:30:00Z")))).toBeNull();
  });
});

describe("describeUsageType", () => {
  it("names the common line items in plain words, region prefix ignored", () => {
    const S3 = "Amazon Simple Storage Service";
    expect(describeUsageType(S3, "APS3-Requests-Tier1")).toBe("uploads and lists");
    expect(describeUsageType(S3, "APS3-Requests-Tier2")).toBe("reads");
    expect(describeUsageType(S3, "APS3-TimedStorage-ByteHrs")).toBe("storage");
    expect(describeUsageType("Amazon DynamoDB", "APS3-ReadRequestUnits")).toBe("reads");
    expect(describeUsageType("Amazon DynamoDB", "APS3-WriteRequestUnits")).toBe("writes");
    expect(describeUsageType("Amazon Route 53", "HostedZone")).toBe("domain zone, monthly");
    expect(describeUsageType("AWS Lambda", "APS3-Lambda-GB-Second")).toBe("compute time");
  });

  it("does not read CloudFront's Requests-Tier1 as S3 uploads (same words, different service)", () => {
    expect(describeUsageType("Amazon CloudFront", "IN-Requests-Tier1")).toBe("visitor requests");
  });

  it("gives nothing for a line item it does not know, so the raw name stands alone", () => {
    expect(describeUsageType("Amazon S3 Glacier", "APS3-Something-New")).toBe("");
  });
});

describe("summariseLineItems", () => {
  const S3 = "Amazon Simple Storage Service";
  const results: CostResults = [
    period("2026-12-01", "2026-12-06", [
      line(S3, "APS3-Requests-Tier1", 0.9, 180000, "Requests"),
      line(S3, "APS3-TimedStorage-ByteHrs", 0.2, 8, "GB-Mo"),
      line("Amazon DynamoDB", "APS3-WriteRequestUnits", 1.0, 1400000, "WriteRequestUnits"),
      line("Amazon Route 53", "HostedZone", 0.5, 1, "HostedZone"),
      line("AWS Lambda", "APS3-Request", 0, 50000, "Requests"),
    ]),
  ];

  it("lists charged line items, biggest first, zero-cost ones left out", () => {
    const r = summariseLineItems(results);
    expect(r.items.map((i) => `${i.service}|${i.usageType}`)).toEqual([
      "Amazon DynamoDB|APS3-WriteRequestUnits",
      `${S3}|APS3-Requests-Tier1`,
      "Amazon Route 53|HostedZone",
      `${S3}|APS3-TimedStorage-ByteHrs`,
    ]);
    expect(r.items[1]).toEqual({
      service: S3,
      usageType: "APS3-Requests-Tier1",
      label: "uploads and lists",
      amount: 0.9,
      quantity: 180000,
      unit: "Requests",
    });
    expect(r.restCount).toBe(0);
  });

  it("adds up one line item across pages (Cost Explorer can split an answer)", () => {
    const paged: CostResults = [
      period("2026-12-01", "2026-12-06", [line(S3, "APS3-Requests-Tier1", 0.5, 100000, "Requests")]),
      period("2026-12-01", "2026-12-06", [line(S3, "APS3-Requests-Tier1", 0.25, 50000, "Requests")]),
    ];
    const r = summariseLineItems(paged);
    expect(r.items).toHaveLength(1);
    expect(r.items[0].amount).toBe(0.75);
    expect(r.items[0].quantity).toBe(150000);
  });

  it("keeps the top N and counts the rest, so a long tail cannot swamp the email", () => {
    const r = summariseLineItems(results, 2);
    expect(r.items).toHaveLength(2);
    expect(r.restCount).toBe(2);
    expect(r.restAmount).toBeCloseTo(0.7);
  });
});

describe("buildCostEmail with line items", () => {
  const w = costWindow(new Date("2026-12-06T01:30:00Z"));
  const now = new Date("2026-12-06T01:30:00Z");
  const s = summariseCosts([day("2026-12-04", [group("Amazon DynamoDB", "Usage", 1)])], w);
  const lines = summariseLineItems([
    period("2026-12-01", "2026-12-06", [
      line("Amazon DynamoDB", "APS3-WriteRequestUnits", 1, 1400000, "WriteRequestUnits"),
      line("Amazon <i>X</i>", "Odd<Type>", 0.2, 3, "Units"),
    ]),
  ]);

  it("lists each line item with its plain name, cost and how much was used", () => {
    const e = buildCostEmail(s, { amount: 5 }, w, now, lines);
    expect(e.text).toContain("Line items, December so far (before credits):");
    expect(e.text).toContain("Amazon DynamoDB, APS3-WriteRequestUnits (writes): $1.00 (1,400,000 WriteRequestUnits)");
  });

  it("says why there are no line items when the request failed, and still sends", () => {
    const e = buildCostEmail(s, { amount: 5 }, w, now, { reason: "AWS said: throttled" });
    expect(e.text).toContain("Line items: none (AWS said: throttled)");
  });

  it("leaves the section out entirely when none were asked for (the first of a month)", () => {
    const e = buildCostEmail(s, { amount: 5 }, w, now);
    expect(e.text).not.toContain("Line items");
  });

  it("escapes line items in the HTML", () => {
    const e = buildCostEmail(s, { amount: 5 }, w, now, lines);
    expect(e.html).toContain("Odd&lt;Type&gt;");
    expect(e.html).not.toContain("<i>X</i>");
  });
});

describe("costs role (least privilege)", () => {
  it("can only read costs and the forecast", () => {
    const p = costsPermissionPolicy();
    const actions = p.Statement.flatMap((st: { Action: string | string[] }) => [st.Action].flat());
    expect(actions.sort()).toEqual(["ce:GetCostAndUsage", "ce:GetCostForecast"]);
    expect(p.Statement.every((st: { Effect: string }) => st.Effect === "Allow")).toBe(true);
  });

  it("only GitHub runs of this repo on main may use it", () => {
    const t = costsTrustPolicy("094813111570");
    const cond = t.Statement[0].Condition.StringEquals;
    expect(cond["token.actions.githubusercontent.com:sub"]).toEqual(["repo:lwspune/question-bank:ref:refs/heads/main"]);
    expect(cond["token.actions.githubusercontent.com:aud"]).toBe("sts.amazonaws.com");
    expect(t.Statement[0].Principal.Federated).toBe(
      "arn:aws:iam::094813111570:oidc-provider/token.actions.githubusercontent.com",
    );
    expect(COSTS_ROLE_NAME).toBe("github-costs-pyqvault");
  });
});

// Per-day line items (owner, 2026-12-18): run by hand (`--daily=N`, the workflow's daily_days input)
// to tell a deploy day from a quiet day per line, which month-to-date diffs of two emails cannot.
function usage(service: string, usageType: string, amount: number, quantity: number) {
  return {
    Keys: [service, usageType],
    Metrics: {
      UnblendedCost: { Amount: String(amount), Unit: "USD" },
      UsageQuantity: { Amount: String(quantity), Unit: "N/A" },
    },
  };
}

describe("dailyWindow", () => {
  it("covers the N whole UTC days before today (End exclusive)", () => {
    expect(dailyWindow(new Date("2026-12-18T13:00:00Z"), 7)).toEqual({ start: "2026-12-11", end: "2026-12-18" });
  });
  it("crosses a month boundary", () => {
    expect(dailyWindow(new Date("2026-12-02T00:30:00Z"), 3)).toEqual({ start: "2026-11-29", end: "2026-12-02" });
  });
  it("refuses a day count outside 1..31", () => {
    expect(() => dailyWindow(new Date("2026-12-18T00:00:00Z"), 0)).toThrow();
    expect(() => dailyWindow(new Date("2026-12-18T00:00:00Z"), 32)).toThrow();
    expect(() => dailyWindow(new Date("2026-12-18T00:00:00Z"), 2.5)).toThrow();
  });
});

describe("summariseDailyLines", () => {
  const ddb = "Amazon DynamoDB";
  const cf = "Amazon CloudFront";
  const results: CostResults = [
    day("2026-12-16", [usage(ddb, "APS3-WriteRequestUnits", 0.9, 1_300_000), usage(cf, "APS3-Requests-OriginShield", 0.24, 267_000)]),
    day("2026-12-17", [usage(ddb, "APS3-WriteRequestUnits", 0.1, 140_000), usage(cf, "APS3-Requests-OriginShield", 0.25, 270_000)], true),
  ];

  it("keeps one column per day, in order, with AWS's own estimated flag", () => {
    const d = summariseDailyLines(results);
    expect(d.days).toEqual([
      { date: "2026-12-16", estimated: false },
      { date: "2026-12-17", estimated: true },
    ]);
  });

  it("gives each line its amount and quantity per day, biggest window total first, with plain labels", () => {
    const d = summariseDailyLines(results);
    expect(d.rows.map((r) => [r.label, r.amounts, r.quantities])).toEqual([
      ["writes", [0.9, 0.1], [1_300_000, 140_000]],
      ["Origin Shield requests", [0.24, 0.25], [267_000, 270_000]],
    ]);
    expect(d.dayTotals).toEqual([1.14, 0.35]);
  });

  it("shows a line missing on a day as 0 that day", () => {
    const d = summariseDailyLines([
      day("2026-12-16", [usage(ddb, "APS3-WriteRequestUnits", 0.9, 1)]),
      day("2026-12-17", [usage(cf, "APS3-Requests-OriginShield", 0.25, 2)]),
    ]);
    expect(d.rows.find((r) => r.label === "writes")!.amounts).toEqual([0.9, 0]);
  });

  it("folds lines past the limit into a per-day rest", () => {
    const d = summariseDailyLines(results, 1);
    expect(d.rows).toHaveLength(1);
    expect(d.restCount).toBe(1);
    expect(d.restAmounts).toEqual([0.24, 0.25]);
  });

  it("drops lines that are zero on every day", () => {
    const d = summariseDailyLines([day("2026-12-16", [usage(ddb, "APS3-ReadRequestUnits", 0, 5)])]);
    expect(d.rows).toEqual([]);
  });
});

describe("formatDailyLines", () => {
  it("is a markdown table: one row per line, one column per day, estimated days starred and explained", () => {
    const text = formatDailyLines(
      summariseDailyLines([
        day("2026-12-16", [usage("Amazon DynamoDB", "APS3-WriteRequestUnits", 0.9, 1_300_000)]),
        day("2026-12-17", [usage("Amazon DynamoDB", "APS3-WriteRequestUnits", 0.1, 140_000)], true),
      ]),
    );
    expect(text).toContain("| line | 16 Dec | 17 Dec* |");
    expect(text).toContain("| Amazon DynamoDB, writes (APS3-WriteRequestUnits) | $0.90 (1.3M) | $0.10 (140k) |");
    expect(text).toContain("| total | $0.90 | $0.10 |");
    expect(text).toMatch(/\* AWS still marks this day as an estimate/);
  });
});
