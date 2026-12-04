/**
 * The payment check (lib/billing/paymentCheck.ts) runs every 30 minutes. Since the move to AWS
 * (2026-12-04) the AWS stack schedules it (an EventBridge rule runs a small function that GETs the
 * route with the cron bearer); before that it was Vercel Cron (2026-11-22). vercel.json must carry NO cron: Vercel stays deployed as a fallback,
 * and a cron there would run the check a second time against the same database.
 * A wrong path fails silently (a 404 every half hour that nobody reads), so the route is checked too.
 */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { buildProdTemplate, CRON_CODE } from "../scripts/aws/prod-template.mjs";

const ROOT = process.cwd();
const ROUTE = "/api/cron/payment-check";
const output = {
  origins: { s3: {}, default: { streaming: true } },
  behaviors: [{ pattern: "_next/*", origin: "s3" }, { pattern: "*", origin: "default" }],
};

describe("payment check schedule", () => {
  const r: any = buildProdTemplate({ output, codeMode: "zip", settingNames: [] }).Resources;

  it("is scheduled by the AWS stack every 30 minutes, at the payment check route", () => {
    expect(r.PaymentCheckRule.Properties.ScheduleExpression).toBe("rate(30 minutes)");
    expect(r.PaymentCheckRule.Properties.Targets[0].Arn).toEqual({ "Fn::GetAtt": ["CronFunction", "Arn"] });
    expect(JSON.stringify(r.CronFunction.Properties.Environment.Variables.CRON_URL)).toContain(ROUTE);
    // fetch with no method is a GET, the only verb the route exports.
    expect(CRON_CODE).not.toMatch(/method\s*:/);
  });

  it("calls a route file that exports GET", () => {
    const file = path.join(ROOT, "src", "app", ...ROUTE.split("/").filter(Boolean), "route.ts");
    expect(existsSync(file), `${file} missing`).toBe(true);
    expect(readFileSync(file, "utf8")).toMatch(/export async function GET\b/);
  });

  it("is not also a Vercel Cron, which would run it twice", () => {
    const config = JSON.parse(readFileSync(path.join(ROOT, "vercel.json"), "utf8")) as { crons?: unknown[] };
    expect(config.crons ?? []).toEqual([]);
  });
});
