// One heavy check at a time across every worktree of this repo.
//
// The typecheck needs ~7 GB (measured 2026-12-22: 6.8 GB peak at an 8 GB
// ceiling; at 6 GB it ran out of memory). On a 15.6 GB machine two at once
// fill RAM and the machine swaps, so a second caller waits its turn instead.
//
// The lock is a file holding {pid, where, startedAt}, created with the
// exclusive "wx" flag so two callers cannot both win. A lock whose holder is
// gone (crash, Ctrl+C, a closed terminal) is taken over: its pid is no longer
// running, or it is older than maxAgeMs (a Windows pid can be reused by an
// unrelated process, so "alive" alone is not proof). See tests/heavy-lock.test.ts.
import { openSync, writeSync, closeSync, readFileSync, unlinkSync } from "node:fs";
import path from "node:path";

export const DEFAULT_MAX_AGE_MS = 20 * 60_000;

/**
 * Where the named lock lives: the repo's SHARED .git folder (`git rev-parse
 * --git-common-dir`), which every worktree of the repo points at, so a lock
 * taken in one worktree is seen by all. Null = run without a lock: on CI (one
 * job per runner) or outside a git checkout.
 * @param {string} name
 * @param {{env: Record<string, string | undefined>, gitCommonDir: string | null, cwd: string}} ctx
 * @returns {string | null}
 */
export function sharedLockPath(name, { env, gitCommonDir, cwd }) {
  if (env.CI) return null;
  if (!gitCommonDir) return null;
  return path.join(path.resolve(cwd, gitCommonDir), `${name}.lock`);
}

/** True when a process with this pid is running. EPERM means it exists. */
export function isPidAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return e && e.code === "EPERM";
  }
}

function readHolder(lockPath) {
  try {
    const h = JSON.parse(readFileSync(lockPath, "utf8"));
    return h && typeof h.pid === "number" ? h : null;
  } catch {
    return null;
  }
}

function removeQuietly(lockPath) {
  try {
    unlinkSync(lockPath);
  } catch {
    /* already gone */
  }
}

/**
 * Try once to take the lock.
 * @param {string} lockPath
 * @param {{pid: number, where: string}} owner
 * @param {{now?: number, isAlive?: (pid: number) => boolean, maxAgeMs?: number}} [opts]
 * @returns {{acquired: true} | {acquired: false, holder: {pid: number, where: string, startedAt: number}}}
 */
export function tryAcquire(lockPath, owner, opts = {}) {
  const now = opts.now ?? Date.now();
  const isAlive = opts.isAlive ?? isPidAlive;
  const maxAgeMs = opts.maxAgeMs ?? DEFAULT_MAX_AGE_MS;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const fd = openSync(lockPath, "wx");
      writeSync(fd, JSON.stringify({ pid: owner.pid, where: owner.where, startedAt: now }));
      closeSync(fd);
      return { acquired: true };
    } catch (e) {
      if (!e || e.code !== "EEXIST") throw e;
    }
    const holder = readHolder(lockPath);
    const stale =
      !holder || !isAlive(holder.pid) || now - (holder.startedAt ?? 0) > maxAgeMs;
    if (!stale) return { acquired: false, holder };
    removeQuietly(lockPath);
  }
  const holder = readHolder(lockPath);
  return holder ? { acquired: false, holder } : { acquired: false, holder: { pid: -1, where: "unknown", startedAt: now } };
}

/** Remove the lock, but only if this pid holds it. */
export function release(lockPath, pid) {
  const holder = readHolder(lockPath);
  if (holder && holder.pid === pid) removeQuietly(lockPath);
}

/**
 * Wait until the lock is ours. onWait fires once, with the holder, the first
 * time we have to wait; onPoll fires on every retry.
 */
export async function acquire(lockPath, owner, opts = {}) {
  const pollMs = opts.pollMs ?? 2000;
  let waited = false;
  for (;;) {
    const r = tryAcquire(lockPath, owner, { ...opts, now: Date.now() });
    if (r.acquired) return;
    if (!waited) {
      waited = true;
      opts.onWait?.(r.holder);
    }
    await new Promise((res) => setTimeout(res, pollMs));
    opts.onPoll?.();
  }
}
