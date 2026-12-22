// Fewer test workers when two full `npm test` runs overlap.
//
// vitest.config.ts starts up to 5 worker processes (maxWorkers, measured
// green at 6 on 2026-09-21). Three sessions running the full suite at once
// means 15 processes, so each full run registers itself in the repo's shared
// .git folder, and a run that finds another one live asks for SHARED_WORKERS
// instead. Alone, it keeps the config's 5, so a lone run is no slower.
// See tests/test-runs.test.ts.
import { mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { isPidAlive } from "./heavyLock.mjs";

export const SHARED_WORKERS = 3;
export const DEFAULT_RUN_MAX_AGE_MS = 30 * 60_000;

// Vitest flags whose value may follow as the next argument.
const VALUE_FLAGS = new Set([
  "--config", "-c", "--reporter", "--project", "--maxWorkers", "--pool", "--dir", "--root", "-r",
  "--testNamePattern", "-t", "--exclude", "--outputFile", "--shard", "--retry", "--bail", "--environment",
]);
const SUBCOMMANDS = new Set(["run", "watch", "dev"]);

/** True when no file or filter is named, i.e. the whole suite runs. */
export function isFullRun(args) {
  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    if (a.startsWith("-")) {
      if (VALUE_FLAGS.has(a)) i += 1;
      continue;
    }
    if (i === 0 && SUBCOMMANDS.has(a)) continue;
    return false;
  }
  return true;
}

/** Record this run; returns a function that removes the record. */
export function registerRun(dir, pid) {
  mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${pid}.run`);
  writeFileSync(file, JSON.stringify({ pid, startedAt: Date.now() }));
  return () => {
    try {
      unlinkSync(file);
    } catch {
      /* already gone */
    }
  };
}

/** How many OTHER full runs are live. Dead or over-age records are removed. */
export function otherLiveRuns(dir, ownPid, opts = {}) {
  const isAlive = opts.isAlive ?? isPidAlive;
  const now = opts.now ?? Date.now();
  const maxAgeMs = opts.maxAgeMs ?? DEFAULT_RUN_MAX_AGE_MS;
  let names;
  try {
    names = readdirSync(dir).filter((n) => n.endsWith(".run"));
  } catch {
    return 0;
  }
  let live = 0;
  for (const n of names) {
    const file = path.join(dir, n);
    let rec = null;
    try {
      rec = JSON.parse(readFileSync(file, "utf8"));
    } catch {
      /* unreadable: treat as dead */
    }
    if (rec && rec.pid === ownPid) continue;
    if (rec && typeof rec.pid === "number" && isAlive(rec.pid) && now - (rec.startedAt ?? 0) <= maxAgeMs) {
      live += 1;
    } else {
      try {
        unlinkSync(file);
      } catch {
        /* already gone */
      }
    }
  }
  return live;
}

/** Extra Vitest arguments: a worker cap when another full run is live. */
export function workerArgs(args, othersLive) {
  if (args.some((a) => a === "--maxWorkers" || a.startsWith("--maxWorkers="))) return [];
  return othersLive > 0 ? [`--maxWorkers=${SHARED_WORKERS}`] : [];
}
