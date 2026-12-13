import { describe, it, expect } from "vitest";
import { buildHourlyRows, formatHourlyTable } from "../scripts/aws/hourly-calls.mjs";

/**
 * Server calls per hour (owner 2026-12-13): server calls rose ~63% in a day while page views were
 * flat. Hourly CloudFront requests beside hourly server calls, lined up later with deploy times and
 * page views, tell a deploy-driven spike (calls jump after each deploy, then settle) from steady
 * extra traffic. CloudWatch returns unordered datapoints and leaves out hours with no data.
 */
const pt = (iso: string, Sum: number) => ({ Timestamp: iso, Sum });

describe("buildHourlyRows", () => {
  it("joins the series by hour, sums the server functions, orders by time", () => {
    const rows = buildHourlyRows({
      requests: [pt("2026-12-12T11:00:00Z", 900), pt("2026-12-12T10:00:00Z", 1000)],
      calls: [
        [pt("2026-12-12T10:00:00Z", 300), pt("2026-12-12T11:00:00Z", 100)],
        [pt("2026-12-12T10:00:00Z", 200)],
      ],
      durationMs: [[pt("2026-12-12T10:00:00Z", 72_000)], [pt("2026-12-12T10:00:00Z", 18_000)]],
    });
    expect(rows).toEqual([
      { hourUtc: "2026-12-12T10:00:00.000Z", requests: 1000, calls: 500, serverSeconds: 90 },
      { hourUtc: "2026-12-12T11:00:00.000Z", requests: 900, calls: 100, serverSeconds: 0 },
    ]);
  });

  it("keeps an hour that only one series has, with the other at 0", () => {
    const rows = buildHourlyRows({ requests: [], calls: [[pt("2026-12-12T10:00:00Z", 7)]], durationMs: [] });
    expect(rows).toEqual([{ hourUtc: "2026-12-12T10:00:00.000Z", requests: 0, calls: 7, serverSeconds: 0 }]);
  });
});

describe("formatHourlyTable", () => {
  it("labels hours in IST and shows the share of requests that reached the server", () => {
    const out = formatHourlyTable([{ hourUtc: "2026-12-12T10:00:00.000Z", requests: 1000, calls: 500, serverSeconds: 90 }]);
    expect(out).toContain("| hour (IST) | CloudFront requests | server calls | reached server | server seconds |");
    expect(out).toContain("| 12 Dec 15:30 | 1000 | 500 | 50% | 90 |");
  });

  it("shows a dash, not a division by zero, when CloudFront has no count for the hour", () => {
    const out = formatHourlyTable([{ hourUtc: "2026-12-12T10:00:00.000Z", requests: 0, calls: 7, serverSeconds: 1 }]);
    expect(out).toContain("| 12 Dec 15:30 | 0 | 7 | - | 1 |");
  });
});
