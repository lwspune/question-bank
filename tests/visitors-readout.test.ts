/**
 * The visitor readout's pure part (lib/visitors/readout.ts): RPC rows into
 * numbers, week totals, and signups per 100 India visitors, the denominator the
 * running experiments read from Vercel until 2026-12-04 (registry "summed by
 * day per week", so the same rule here).
 */
import { describe, it, expect } from "vitest";
import { toVisitorDays, toTopRows, weekTotals, signupsPer100, istDaysBack } from "@/lib/visitors/readout";

describe("toVisitorDays", () => {
  it("turns RPC rows into numbers, whatever type PostgREST used", () => {
    expect(
      toVisitorDays([
        { day: "2026-12-05", visitors: "120", india_visitors: 100, signed_in_visitors: 30, page_views: "400", signups: 12 },
      ])
    ).toEqual([{ day: "2026-12-05", visitors: 120, indiaVisitors: 100, signedInVisitors: 30, pageViews: 400, signups: 12 }]);
  });

  it("returns an empty list for nothing", () => {
    expect(toVisitorDays(null)).toEqual([]);
  });
});

describe("toTopRows", () => {
  it("keeps key, visitors and views", () => {
    expect(toTopRows([{ key: "/browse", visitors: "5", views: 9 }])).toEqual([{ key: "/browse", visitors: 5, views: 9 }]);
  });
});

describe("signupsPer100", () => {
  it("gives one decimal place", () => {
    expect(signupsPer100(10, 97)).toBe(10.3);
  });

  it("is null with no visitors", () => {
    expect(signupsPer100(5, 0)).toBeNull();
  });
});

describe("weekTotals", () => {
  it("sums the last seven days by day, the way the experiments read it", () => {
    const days = Array.from({ length: 9 }, (_, i) => ({
      day: `2026-12-${String(i + 1).padStart(2, "0")}`,
      visitors: 100,
      indiaVisitors: 80,
      signedInVisitors: 20,
      pageViews: 300,
      signups: 8,
    }));
    const t = weekTotals(days);
    expect(t).toEqual({ days: 7, visitorDays: 700, indiaVisitorDays: 560, pageViews: 2100, signups: 56, signupsPer100India: 10 });
  });

  it("handles fewer than seven days", () => {
    expect(weekTotals([])).toEqual({ days: 0, visitorDays: 0, indiaVisitorDays: 0, pageViews: 0, signups: 0, signupsPer100India: null });
  });
});

describe("istDaysBack", () => {
  it("counts back whole IST days", () => {
    // 2026-12-04 20:00 UTC is 2026-12-05 01:30 IST.
    expect(istDaysBack(new Date("2026-12-04T20:00:00Z"), 0)).toBe("2026-12-05");
    expect(istDaysBack(new Date("2026-12-04T20:00:00Z"), 13)).toBe("2026-11-22");
  });
});
