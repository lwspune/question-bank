/**
 * The pre-push hook's whole-gate skip (owner, 2026-11-29: "can we skip the gate
 * ... its extremely time consuming").
 *
 * A push whose every changed file is one NO gate check reads cannot fail the
 * gate for any reason that matters, so the hook skips it (scripts/gate-skippable.ts).
 * The gate's steps are typecheck, lint, docs:budget (CLAUDE.md), notes:latex
 * (the notes) and the tests, so the only step that could read a workflow file or
 * a deploy shell script is a TEST.
 *
 * POLARITY: this is an allowlist of SKIPS, the polarity the notes:lint rule
 * deliberately avoided (tests/needs-notes-lint.test.ts), because it can rot: a
 * test starts reading a skipped file and the rule never learns. So the second
 * describe block below pins the list to the tests that exist: no test may name a
 * skippable file, and no test may read the workflow or deploy folders except for
 * the files the rule already refuses to skip.
 */
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { canSkipGate, GATE_READ_FILES } from "../scripts/lib/gateSkip";

describe("canSkipGate", () => {
  it.each([
    [[".github/workflows/deploy-cloudflare.yml"], "a trial workflow"],
    [[".github/workflows/ci.yml"], "the CI workflow (the gate cannot check what CI runs)"],
    [[".github/workflows/mock-report.yaml"], "a .yaml spelling"],
    [["scripts/deploy/mem-watchdog.sh"], "a deploy shell script"],
    [[".github/workflows/deploy-cloudflare.yml", "scripts/deploy/mem-watchdog.sh"], "both kinds"],
    [[".github\\workflows\\rooms-daily.yml"], "a Windows path"],
    [["  .github/workflows/ci.yml  ", ""], "blank lines and spaces from git diff"],
  ])("%j → skip (%s)", (files) => {
    expect(canSkipGate(files)).toBe(true);
  });

  it.each([
    [[], "nothing changed (cannot tell: run)"],
    [[""], "only blank lines"],
    [[".github/workflows/deploy.yml"], "deploy.yml (tests/prerender-budget.test.ts reads it)"],
    [[".github/workflows/prod-contract.yml"], "prod-contract.yml (a test names it)"],
    [[".github/workflows/ci.yml", "src/lib/acquisition/country.ts"], "a workflow plus app code"],
    [["scripts/deploy/cloudflare-env.ts"], "a deploy script in TypeScript (typecheck reads it)"],
    [["scripts/deploy/run-with-env.mjs"], "a deploy script in JS (lint reads it)"],
    [["scripts/deploy/sub/x.sh"], "a shell script in a sub-folder"],
    [[".github/workflows/sub/x.yml"], "a workflow in a sub-folder (GitHub ignores it, but so does the rule)"],
    [[".githooks/pre-push"], "the git hooks (tests/post-checkout-hook.test.ts)"],
    [["CLAUDE.md"], "CLAUDE.md (docs:budget)"],
    [["package.json"], "package.json"],
    [["tests/gate-skip.test.ts"], "a test"],
  ])("%j → run (%s)", (files) => {
    expect(canSkipGate(files)).toBe(false);
  });
});

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

describe("the skip list matches what the tests read", () => {
  const root = process.cwd();
  const self = join("tests", "gate-skip.test.ts");
  const tests = walk(join(root, "tests"))
    .filter((p) => /\.(ts|tsx|mjs|js)$/.test(p))
    .filter((p) => relative(root, p) !== self)
    .map((p) => ({ path: relative(root, p).replace(/\\/g, "/"), text: readFileSync(p, "utf8") }));

  const candidates = [
    ...readdirSync(join(root, ".github", "workflows")).map((n) => `.github/workflows/${n}`),
    ...readdirSync(join(root, "scripts", "deploy")).map((n) => `scripts/deploy/${n}`),
  ];
  const skippable = candidates.filter((f) => canSkipGate([f]));

  it("finds files to check (the scan is not empty)", () => {
    expect(tests.length).toBeGreaterThan(100);
    expect(skippable.length).toBeGreaterThan(5);
  });

  it("no test names a file the hook would skip the gate for", () => {
    const hits = skippable.flatMap((f) => {
      const base = f.split("/").pop()!;
      return tests.filter((t) => t.text.includes(base)).map((t) => `${t.path} names ${f}`);
    });
    expect(hits, "add the file to GATE_READ_FILES in scripts/lib/gateSkip.ts").toEqual([]);
  });

  it("a test reads the workflow or deploy folders only for files the rule refuses to skip", () => {
    const hits = tests.flatMap((t) => {
      const found = [...t.text.matchAll(/(\.github\/workflows|scripts\/deploy)(\/[\w.-]+)?/g)];
      return found
        .filter((m) => !m[2] || !GATE_READ_FILES.has(`${m[1]}${m[2]}`))
        .filter((m) => !m[2] || canSkipGate([`${m[1]}${m[2]}`]))
        .map((m) => `${t.path}: ${m[0]}`);
    });
    expect(hits, "a test reads a whole folder or a skippable file: extend GATE_READ_FILES").toEqual([]);
  });
});
