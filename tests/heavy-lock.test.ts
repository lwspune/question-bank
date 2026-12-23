import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { mkdtempSync, readFileSync, rmSync, existsSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { tryAcquire, release, acquire, sharedLockPath } from "../scripts/lib/heavyLock.mjs";

// One heavy check at a time across every worktree of this repo: the typecheck
// needs ~7 GB (measured 2026-12-22), and two at once fill a 15.6 GB machine.

let dir: string;
let lock: string;
const MINUTE = 60_000;
const alive = (pids: number[]) => (pid: number) => pids.includes(pid);

beforeEach(() => {
  dir = mkdtempSync(path.join(tmpdir(), "heavy-lock-"));
  lock = path.join(dir, "typecheck.lock");
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe("tryAcquire", () => {
  it("takes a free lock and records who holds it", () => {
    const r = tryAcquire(lock, { pid: 11, where: "qb-a" }, { now: 1000, isAlive: alive([11]) });
    expect(r.acquired).toBe(true);
    const held = JSON.parse(readFileSync(lock, "utf8"));
    expect(held).toEqual({ pid: 11, where: "qb-a", startedAt: 1000 });
  });

  it("refuses while a live holder has it, and says who", () => {
    tryAcquire(lock, { pid: 11, where: "qb-a" }, { now: 1000, isAlive: alive([11, 22]) });
    const r = tryAcquire(lock, { pid: 22, where: "qb-b" }, { now: 2000, isAlive: alive([11, 22]) });
    expect(r.acquired).toBe(false);
    if (r.acquired) throw new Error("expected the lock to be refused");
    expect(r.holder).toMatchObject({ pid: 11, where: "qb-a" });
  });

  it("takes over a lock whose holder has died", () => {
    tryAcquire(lock, { pid: 11, where: "qb-a" }, { now: 1000, isAlive: alive([11]) });
    const r = tryAcquire(lock, { pid: 22, where: "qb-b" }, { now: 2000, isAlive: alive([22]) });
    expect(r.acquired).toBe(true);
    expect(JSON.parse(readFileSync(lock, "utf8")).pid).toBe(22);
  });

  it("takes over a lock older than the age limit even if its pid looks alive (pid reuse)", () => {
    tryAcquire(lock, { pid: 11, where: "qb-a" }, { now: 0, isAlive: alive([11]) });
    const r = tryAcquire(
      lock,
      { pid: 22, where: "qb-b" },
      { now: 21 * MINUTE, isAlive: alive([11, 22]), maxAgeMs: 20 * MINUTE },
    );
    expect(r.acquired).toBe(true);
  });

  it("takes over a lock file it cannot read", () => {
    writeFileSync(lock, "not json");
    const r = tryAcquire(lock, { pid: 22, where: "qb-b" }, { now: 2000, isAlive: alive([22]) });
    expect(r.acquired).toBe(true);
  });
});

describe("release", () => {
  it("removes the lock when we hold it", () => {
    tryAcquire(lock, { pid: 11, where: "qb-a" }, { now: 1000, isAlive: alive([11]) });
    release(lock, 11);
    expect(existsSync(lock)).toBe(false);
  });

  it("leaves another holder's lock alone", () => {
    tryAcquire(lock, { pid: 11, where: "qb-a" }, { now: 1000, isAlive: alive([11]) });
    release(lock, 22);
    expect(existsSync(lock)).toBe(true);
  });

  it("does nothing when there is no lock", () => {
    expect(() => release(lock, 11)).not.toThrow();
  });
});

describe("sharedLockPath", () => {
  // Absolute on whichever system runs the test: "C:\repo" on Windows, "/repo" on
  // CI's Linux runner. A literal "C:/repo" is a RELATIVE path on Linux, so CI
  // resolved it under its own working folder and failed (2026-12-23).
  const repo = path.resolve("/repo");
  const wt = path.resolve("/wt");

  it("puts the lock in the repo's shared .git folder, so every worktree sees the same one", () => {
    // From a worktree git prints the main checkout's .git as an absolute path.
    expect(sharedLockPath("typecheck", { env: {}, gitCommonDir: path.join(repo, ".git"), cwd: wt })).toBe(
      path.join(repo, ".git", "typecheck.lock"),
    );
  });

  it("resolves the relative .git git prints from the main checkout", () => {
    expect(sharedLockPath("typecheck", { env: {}, gitCommonDir: ".git", cwd: repo })).toBe(
      path.join(repo, ".git", "typecheck.lock"),
    );
  });

  it("uses no lock on CI, where a job runs alone", () => {
    expect(sharedLockPath("typecheck", { env: { CI: "true" }, gitCommonDir: ".git", cwd: "/x" })).toBeNull();
  });

  it("uses no lock outside a git checkout", () => {
    expect(sharedLockPath("typecheck", { env: {}, gitCommonDir: null, cwd: "/x" })).toBeNull();
  });
});

describe("acquire", () => {
  it("waits while the lock is held, reports the wait, and gets it once released", async () => {
    tryAcquire(lock, { pid: 11, where: "qb-a" }, { now: Date.now(), isAlive: alive([11, 22]) });
    const waits: unknown[] = [];
    let polls = 0;
    const got = acquire(lock, { pid: 22, where: "qb-b" }, {
      isAlive: alive([11, 22]),
      pollMs: 5,
      onWait: (holder: unknown) => waits.push(holder),
      onPoll: () => {
        polls += 1;
        if (polls === 3) release(lock, 11);
      },
    });
    await got;
    expect(polls).toBeGreaterThanOrEqual(3);
    expect(waits).toHaveLength(1);
    expect(waits[0]).toMatchObject({ pid: 11, where: "qb-a" });
    expect(JSON.parse(readFileSync(lock, "utf8")).pid).toBe(22);
  });

  it("returns at once when the lock is free", async () => {
    const waits: unknown[] = [];
    await acquire(lock, { pid: 22, where: "qb-b" }, { isAlive: alive([22]), pollMs: 5, onWait: (h: unknown) => waits.push(h) });
    expect(waits).toHaveLength(0);
    expect(existsSync(lock)).toBe(true);
  });
});
