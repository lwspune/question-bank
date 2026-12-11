/**
 * Data API, phase 3: the nightly snapshot build runs on the AWS stack at
 * 00:30 IST (19:00 UTC), before the 01:00 IST sync window. GitHub's daily
 * schedules ran 8 to 15 hours late in December 2026, so they cannot carry it.
 * A small function calls the cron route, one exam per call, until the route
 * says none remain. A wrong path fails silently, so the route file is checked.
 */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { buildProdTemplate, SNAPSHOT_CRON_CODE } from "../scripts/aws/prod-template.mjs";

const ROUTE = "/api/cron/data-snapshots";
const output = {
  origins: { s3: {}, default: { streaming: true } },
  behaviors: [{ pattern: "_next/*", origin: "s3" }, { pattern: "*", origin: "default" }],
};

describe("data snapshot schedule", () => {
  const r: any = buildProdTemplate({ output, codeMode: "zip", settingNames: [] }).Resources;

  it("runs at 00:30 IST every night, switched on with the other schedules", () => {
    expect(r.DataSnapshotRule.Properties.ScheduleExpression).toBe("cron(0 19 * * ? *)");
    expect(r.DataSnapshotRule.Properties.State).toEqual({ "Fn::If": ["CronOn", "ENABLED", "DISABLED"] });
    expect(r.DataSnapshotRule.Properties.Targets[0].Arn).toEqual({ "Fn::GetAtt": ["DataSnapshotFunction", "Arn"] });
    expect(r.DataSnapshotPermission.Properties.SourceArn).toEqual({ "Fn::GetAtt": ["DataSnapshotRule", "Arn"] });
  });

  it("calls the snapshot route with the cron bearer, and has time for every exam", () => {
    const fn = r.DataSnapshotFunction.Properties;
    expect(JSON.stringify(fn.Environment.Variables.CRON_URL)).toContain(ROUTE);
    expect(fn.Environment.Variables.CRON_SECRET).toEqual({ Ref: "CronSecret" });
    expect(fn.Timeout).toBeGreaterThanOrEqual(600);
    expect(r.DataSnapshotRetries.Properties.MaximumRetryAttempts).toBe(0);
  });

  it("emails the alarm when a night's build fails", () => {
    const a = r.DataSnapshotErrorsAlarm.Properties;
    expect(a.Dimensions[0].Value).toEqual({ Ref: "DataSnapshotFunction" });
    expect(a.Threshold).toBe(1);
    expect(a.AlarmActions).toEqual([{ Ref: "AlertTopic" }]);
  });

  /** Runs the inline function with a fake fetch answering these replies in turn. */
  async function runCaller(replies: { status: number; remaining?: number }[], msLeft = 900_000) {
    const calls: { url: string; init: { headers: Record<string, string> } }[] = [];
    const mod: { exports: { handler?: (e: unknown, c: unknown) => Promise<void> } } = { exports: {} };
    const env = { CRON_URL: "https://www.pyqvault.com/api/cron/data-snapshots", CRON_SECRET: "s3cret" };
    const fakeFetch = async (url: string, init: { headers: Record<string, string> }) => {
      const r = replies[Math.min(calls.length, replies.length - 1)];
      calls.push({ url, init });
      return { status: r.status, ok: r.status < 300, text: async () => JSON.stringify({ ok: r.status < 300, remaining: r.remaining }) };
    };
    new Function("exports", "module", "process", "fetch", "console", "AbortSignal", SNAPSHOT_CRON_CODE)(
      mod.exports, mod, { env }, fakeFetch, { log: () => {} }, AbortSignal,
    );
    let error: unknown = null;
    try {
      await mod.exports.handler!({}, { getRemainingTimeInMillis: () => msLeft });
    } catch (e) {
      error = e;
    }
    return { calls, error };
  }

  it("keeps calling with the bearer while exams remain, then stops", async () => {
    const run = await runCaller([{ status: 200, remaining: 2 }, { status: 200, remaining: 1 }, { status: 200, remaining: 0 }]);
    expect(run.error).toBeNull();
    expect(run.calls).toHaveLength(3);
    expect(run.calls[0].url).toBe("https://www.pyqvault.com/api/cron/data-snapshots");
    expect(run.calls[0].init.headers.authorization).toBe("Bearer s3cret");
    expect(SNAPSHOT_CRON_CODE).not.toMatch(/method\s*:/);
  });

  it("fails on a refused call, and rather than start a call it has no time to finish", async () => {
    const refused = await runCaller([{ status: 500 }]);
    expect(String(refused.error)).toContain("500");
    const late = await runCaller([{ status: 200, remaining: 3 }], 30_000);
    expect(late.calls).toHaveLength(0);
    expect(String(late.error)).toContain("out of time");
  });

  it("calls a route file that exports GET", () => {
    const file = path.join(process.cwd(), "src", "app", ...ROUTE.split("/").filter(Boolean), "route.ts");
    expect(existsSync(file), `${file} missing`).toBe(true);
    expect(readFileSync(file, "utf8")).toMatch(/export async function GET\b/);
  });
});
