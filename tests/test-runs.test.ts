import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { isFullRun, registerRun, otherLiveRuns, workerArgs, SHARED_WORKERS } from "../scripts/lib/testRuns.mjs";

// A full `npm test` starts 5 worker processes (vitest.config.ts maxWorkers).
// Three sessions testing at once means 15, so a run that finds another full
// run live drops to SHARED_WORKERS. Alone, it keeps the config's 5.

let dir: string;
const alive = (pids: number[]) => (pid: number) => pids.includes(pid);

beforeEach(() => {
  dir = mkdtempSync(path.join(tmpdir(), "test-runs-"));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe("isFullRun", () => {
  it("is a full run with no file arguments", () => {
    expect(isFullRun(["run"])).toBe(true);
    expect(isFullRun(["run", "--reporter=dot"])).toBe(true);
  });
  it("is not a full run when files or a filter are named", () => {
    expect(isFullRun(["run", "tests/x.test.ts"])).toBe(false);
    expect(isFullRun(["run", "heavy-lock"])).toBe(false);
  });
  it("treats the value of a spaced flag as part of the flag, not a file", () => {
    expect(isFullRun(["run", "--config", "vitest.prod-contract.config.ts"])).toBe(true);
  });
});

describe("registerRun / otherLiveRuns", () => {
  it("counts other live runs and not our own", () => {
    registerRun(dir, 11);
    registerRun(dir, 22);
    expect(otherLiveRuns(dir, 22, { isAlive: alive([11, 22]), now: Date.now() })).toBe(1);
  });

  it("ignores and removes runs whose process has died", () => {
    registerRun(dir, 11);
    expect(otherLiveRuns(dir, 22, { isAlive: alive([22]), now: Date.now() })).toBe(0);
    expect(readdirSync(dir)).toHaveLength(0);
  });

  it("ignores runs older than the age limit (pid reuse)", () => {
    writeFileSync(path.join(dir, "11.run"), JSON.stringify({ pid: 11, startedAt: 0 }));
    expect(otherLiveRuns(dir, 22, { isAlive: alive([11]), now: 60 * 60_000, maxAgeMs: 30 * 60_000 })).toBe(0);
  });

  it("is 0 when the folder does not exist yet", () => {
    expect(otherLiveRuns(path.join(dir, "missing"), 22, { isAlive: alive([]), now: 0 })).toBe(0);
  });

  it("the returned cleanup removes our own entry", () => {
    const done = registerRun(dir, 11);
    done();
    expect(existsSync(path.join(dir, "11.run"))).toBe(false);
  });
});

describe("workerArgs", () => {
  it("adds nothing when this run is alone", () => {
    expect(workerArgs(["run"], 0)).toEqual([]);
  });
  it("caps workers when another full run is live", () => {
    expect(workerArgs(["run"], 1)).toEqual([`--maxWorkers=${SHARED_WORKERS}`]);
  });
  it("never overrides a cap the caller set", () => {
    expect(workerArgs(["run", "--maxWorkers=2"], 2)).toEqual([]);
    expect(workerArgs(["run", "--maxWorkers", "2"], 2)).toEqual([]);
  });
});
