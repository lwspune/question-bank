/**
 * Gate helper: can this push skip the whole pre-push gate?
 *
 *   npx tsx scripts/gate-skippable.ts <baseRef> <headRef>
 *
 * Exits 0 when it CAN be skipped (every changed file is one no gate step reads:
 * the rule in scripts/lib/gateSkip.ts, pinned by tests/gate-skip.test.ts), 1
 * when the gate must run. Called by .githooks/pre-push before the gate.
 *
 * A brand-new branch (base = the all-zeros SHA) is compared with origin/main at
 * their merge base, so a new branch holding only a workflow change skips too.
 *
 * FAIL-SAFE: any reason the changeset cannot be read (unknown ref, no
 * origin/main, shallow clone, git missing) exits 1 and the gate runs. A broken
 * diff must never be the reason the gate was skipped.
 */
import { execFileSync } from "node:child_process";
import { canSkipGate } from "./lib/gateSkip";

const ZERO_SHA = /^0{40}$/;

function git(args: string[]): string {
  return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}

function changedFiles(base: string, head: string): string[] | null {
  try {
    let from = base;
    if (!from || ZERO_SHA.test(from)) from = git(["merge-base", head, "origin/main"]).trim();
    if (!from) return null;
    return git(["diff", "--name-only", from, head]).split("\n");
  } catch {
    return null;
  }
}

const [base = "", head = "HEAD"] = process.argv.slice(2);
const files = changedFiles(base, head);

if (files === null) {
  console.log("[gate-skippable] cannot read the changeset → running the gate (fail-safe)");
  process.exit(1);
}

const changed = files.map((f) => f.trim()).filter(Boolean);
if (canSkipGate(changed)) {
  console.log(
    `[gate-skippable] ${changed.length} file(s) changed, none read by any gate step → skipping the gate` +
      `\n                 (${changed.slice(0, 3).join(", ")}; rule: scripts/lib/gateSkip.ts)`
  );
  process.exit(0);
}

console.log("[gate-skippable] the change touches files the gate reads → running the gate");
process.exit(1);
