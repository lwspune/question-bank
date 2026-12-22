// `npm run typecheck`: tsc --noEmit with TypeScript 7, one at a time across
// every worktree.
//
// TypeScript 7 is the native rewrite, installed BESIDE 5.9 as `typescript-7`
// (2026-12-22). On this repo it peaks at 3.5 GB and takes ~36 s; 5.9 peaked at
// 6.8 GB and ~4 min, and ran out of memory at a 6 GB ceiling. Lint and
// `next build` still need 5.9's JavaScript interface, so `typescript` stays.
// Even at 3.5 GB two checks plus a test run fill a 15.6 GB machine, so this
// takes a lock in the repo's shared .git folder first and a second caller
// waits its turn. Extra arguments pass through to tsc. No lock on CI.
import { spawn, spawnSync } from "node:child_process";
import path from "node:path";
import { acquire, release, sharedLockPath } from "./lib/heavyLock.mjs";

const TSC = "node_modules/typescript-7/bin/tsc";
// Its own build-info file: 5.9 (next build) writes tsconfig.tsbuildinfo in a
// different format. Gitignored by *.tsbuildinfo.
const BUILD_INFO = "tsconfig.tsc7.tsbuildinfo";

function gitCommonDir() {
  const r = spawnSync("git", ["rev-parse", "--git-common-dir"], { encoding: "utf8" });
  return r.status === 0 ? r.stdout.trim() : null;
}

const lockPath = sharedLockPath("typecheck", {
  env: process.env,
  gitCommonDir: gitCommonDir(),
  cwd: process.cwd(),
});
const owner = { pid: process.pid, where: path.basename(process.cwd()) };

if (lockPath) {
  await acquire(lockPath, owner, {
    onWait: (h) => {
      const mins = Math.max(0, Math.round((Date.now() - h.startedAt) / 60_000));
      console.log(
        `typecheck: one is already running in ${h.where} (pid ${h.pid}, started ${mins} min ago). ` +
          "Waiting for it to finish, since two at once fill the machine's memory.",
      );
    },
  });
}

const done = () => {
  if (lockPath) release(lockPath, process.pid);
};
const child = spawn(
  process.execPath,
  [TSC, "--noEmit", "--tsBuildInfoFile", BUILD_INFO, ...process.argv.slice(2)],
  { stdio: "inherit" },
);
for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    done();
    child.kill(sig);
  });
}
child.on("error", (e) => {
  done();
  console.error(`typecheck: could not start tsc: ${e.message}`);
  process.exit(1);
});
child.on("exit", (code, signal) => {
  done();
  process.exit(code ?? (signal ? 1 : 0));
});
