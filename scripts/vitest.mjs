// Start Vitest from this folder spelled with an UPPERCASE drive letter.
//
// From c:\... (lowercase, which is where the Bash tool starts in this repo)
// Vitest crashes every test file before a single test runs, so a push failed
// its gate for no reason in the code, at least six times by 2026-11-17.
// Fixing the folder inside vitest.config.ts is too late: Vitest has already
// recorded the lowercase paths by then (measured). Arguments pass straight
// through, so `npm test -- tests/x.test.ts` works as before. On Linux and on
// an uppercase C:\ this changes nothing.
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { upperDriveLetter } from "./lib/driveCase.mjs";
import { sharedLockPath } from "./lib/heavyLock.mjs";
import { isFullRun, otherLiveRuns, registerRun, workerArgs } from "./lib/testRuns.mjs";

const cwd = upperDriveLetter(process.cwd());
const require = createRequire(path.join(cwd, "package.json"));
const vitestBin = path.join(path.dirname(require.resolve("vitest/package.json")), "vitest.mjs");
const args = process.argv.slice(2);

// A full run that overlaps another session's full run asks for fewer worker
// processes (scripts/lib/testRuns.mjs). Runs of named files are not counted.
let extra = [];
let unregister = () => {};
if (isFullRun(args)) {
  const git = spawnSync("git", ["rev-parse", "--git-common-dir"], { cwd, encoding: "utf8" });
  const marker = sharedLockPath("test-runs", {
    env: process.env,
    gitCommonDir: git.status === 0 ? git.stdout.trim() : null,
    cwd,
  });
  if (marker) {
    const dir = path.join(path.dirname(marker), "test-runs");
    const others = otherLiveRuns(dir, process.pid);
    extra = workerArgs(args, others);
    if (extra.length) console.log(`[vitest.mjs] ${others} other full test run(s) live: using fewer workers (${extra[0]})`);
    unregister = registerRun(dir, process.pid);
  }
}

const result = spawnSync(process.execPath, [vitestBin, ...args, ...extra], {
  cwd,
  stdio: "inherit",
});
unregister();
if (result.error) {
  console.error(`[vitest.mjs] could not start Vitest: ${result.error.message}`);
  process.exit(1);
}
process.exit(result.status ?? 1);
