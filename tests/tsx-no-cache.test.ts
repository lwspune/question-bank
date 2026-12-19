/**
 * A tsx script that loads the whole /notes registry (about 8,200 modules) must
 * run as `tsx --no-cache`.
 *
 * tsx saves a cache file for every module it compiles with an async writeFile.
 * While thousands of modules load in one synchronous require chain, none of
 * those writes can finish, so their open files pile up until Windows refuses
 * more (EMFILE) and the script dies. It dies before the cache is ever filled,
 * so every run starts cold and fails again. notes:latex, notes:lint and
 * notes:nav-index all failed this way on 2026-12-19; tsx 4.23.16 writes its
 * cache the same way, so an upgrade does not help.
 *
 * This walks each npm script's real import graph and fails on a tsx step that
 * loads more than LARGE modules, or that cannot be measured, without the flag.
 * On 2026-12-19 the split was clean: 21 scripts at about 8,200 modules, every
 * other one at 171 or fewer.
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { collectImports } from "../scripts/lib/importGraph";

const REPO = path.resolve(__dirname, "..");
const LARGE = 2000;

const files = new Map<string, string | null>();
function readRepoFile(rel: string): string | null {
  if (files.has(rel)) return files.get(rel)!;
  let src: string | null = null;
  try {
    if (fs.statSync(path.join(REPO, rel)).isFile()) src = fs.readFileSync(path.join(REPO, rel), "utf8");
  } catch {
    src = null;
  }
  files.set(rel, src);
  return src;
}

type Step = { script: string; entry: string; noCache: boolean };

/** Every `tsx …` step of every npm script ("tsx a.ts && next build" has one). */
function tsxSteps(): Step[] {
  const pkg = JSON.parse(fs.readFileSync(path.join(REPO, "package.json"), "utf8")) as { scripts: Record<string, string> };
  const steps: Step[] = [];
  for (const [script, cmd] of Object.entries(pkg.scripts)) {
    for (const part of cmd.split(/&&|\|\||;/)) {
      const words = part.trim().split(/\s+/);
      if (words[0] !== "tsx") continue;
      const entry = words.slice(1).find((w) => !w.startsWith("-"));
      if (entry) steps.push({ script, entry, noCache: words.includes("--no-cache") });
    }
  }
  return steps;
}

/** Modules the step loads, or null when the walk cannot tell (it then needs the flag). */
function moduleCount(entry: string): number | null {
  try {
    return collectImports(entry, readRepoFile).size;
  } catch {
    return null;
  }
}

describe("tsx scripts that load the notes registry run without tsx's cache", () => {
  const steps = tsxSteps().map((s) => ({ ...s, modules: moduleCount(s.entry) }));

  it("finds both kinds of script (the check is not vacuous)", () => {
    expect(steps.filter((s) => s.modules !== null && s.modules > LARGE).length).toBeGreaterThan(5);
    expect(steps.filter((s) => s.modules !== null && s.modules <= LARGE).length).toBeGreaterThan(50);
  });

  it(`every step loading over ${LARGE} modules, or that cannot be measured, passes --no-cache`, () => {
    const missing = steps
      .filter((s) => !s.noCache && (s.modules === null || s.modules > LARGE))
      .map((s) => `${s.script} (${s.modules ?? "unmeasured"} modules)`);
    expect(missing, "add --no-cache after tsx in these package.json scripts (see this file's header)").toEqual([]);
  });
}, 120_000);
