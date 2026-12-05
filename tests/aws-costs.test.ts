import { describe, it, expect } from "vitest";
import {
  costWindow,
  summariseCosts,
  buildCostEmail,
  formatUsd,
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
