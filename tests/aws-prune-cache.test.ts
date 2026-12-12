import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { planPrune, batches, deleteRequest, runPrune, AWS_EXEC_OPTIONS } from "../scripts/aws/prune-cache.mjs";

/**
 * 2026-12-12: the first prune ran inside "Deploy production stack" and deleted one file at a time
 * (`aws s3 rm --recursive`): 8-16 minutes per 20,700-file folder, 3 of 18 folders done when the
 * step hit its 45-minute limit, so the run went red and the Page check never ran. Now the deploy
 * only records what to prune; a separate step after the Page check deletes in bulk, inside a time
 * budget, and can never fail the run.
 */
describe("prod-deploy.sh", () => {
  const sh = readFileSync("scripts/aws/prod-deploy.sh", "utf8");
  it("does not prune itself; it records the bucket and build id after the stack update and the tag seed", () => {
    expect(sh).not.toContain("node scripts/aws/prune-cache.mjs");
    const record = sh.indexOf('> "$RUNNER_TEMP/prune-build-id.txt"');
    expect(record).toBeGreaterThan(sh.indexOf('aws cloudformation deploy --stack-name "$STACK"'));
    expect(record).toBeGreaterThan(sh.indexOf("tag table seed failed"));
    expect(sh).toContain('> "$RUNNER_TEMP/prune-bucket.txt"');
  });
});

describe("aws-prod.yml", () => {
  const yml = readFileSync(".github/workflows/aws-prod.yml", "utf8");
  const step = yml.slice(yml.indexOf("- name: Delete old stored pages"));
  const body = step.slice(0, step.indexOf("\n      - name:", 1));
  it("prunes in its own step, after the Page check, never failing the run, inside a time budget", () => {
    expect(yml.indexOf("- name: Delete old stored pages")).toBeGreaterThan(yml.indexOf("- name: Page check"));
    expect(body).toMatch(/continue-on-error: true/);
    expect(body).toMatch(/timeout-minutes: \d+/);
    expect(body).toMatch(/node scripts\/aws\/prune-cache\.mjs .*--budget-seconds=\d+/);
    expect(body).toContain("prune-build-id.txt");
  });
});

describe("AWS_EXEC_OPTIONS", () => {
  // 2026-12-12: the first bulk prune died on its first folder with `spawnSync aws ENOBUFS`.
  // execFileSync keeps 1 MB of output by default, and listing one build's ~20,700 stored-page
  // keys prints more than that, so nothing was deleted.
  it("keeps a listing far bigger than 1 MB (a child printing 3 MB comes back whole)", () => {
    const out = execFileSync(process.execPath, ["-e", "process.stdout.write('x'.repeat(3e6))"], AWS_EXEC_OPTIONS);
    expect(out.length).toBe(3e6);
  });
});

describe("batches / deleteRequest", () => {
  it("splits keys into S3's 1,000-a-request limit", () => {
    const keys = Array.from({ length: 2501 }, (_, i) => `_cache/aaa/${i}`);
    expect(batches(keys).map((b) => b.length)).toEqual([1000, 1000, 501]);
    expect(batches([])).toEqual([]);
  });
  it("builds a quiet delete-objects body", () => {
    expect(JSON.parse(deleteRequest(["a", "b"]))).toEqual({ Objects: [{ Key: "a" }, { Key: "b" }], Quiet: true });
  });
});

describe("runPrune", () => {
  const folders = ["_cache/aaa/", "_cache/bbb/", "_cache/ccc/"];
  it("deletes every folder when time allows", () => {
    const done: string[] = [];
    const r = runPrune(folders, { deleteFolder: (p: string) => done.push(p), now: () => 0, budgetMs: 1000 });
    expect(done).toEqual(folders);
    expect(r).toEqual({ deleted: folders, left: [] });
  });
  it("starts no new folder once the budget is spent, and says what is left for the next deploy", () => {
    let t = 0;
    const done: string[] = [];
    const r = runPrune(folders, {
      deleteFolder: (p: string) => { done.push(p); t += 400; },
      now: () => t,
      budgetMs: 700,
    });
    expect(done).toEqual(["_cache/aaa/", "_cache/bbb/"]);
    expect(r).toEqual({ deleted: ["_cache/aaa/", "_cache/bbb/"], left: ["_cache/ccc/"] });
  });
});

/**
 * Cost (2026-12-11): every AWS deploy uploads its stored pages (4.9 GB, ~20,700 files) under
 * `_cache/<build id>/` and `_cache/__fetch/<build id>/`, and nothing ever deleted an old build's.
 * After a deploy succeeds, all but the live build and the one before it go. The one before stays
 * because old server copies can still run for a short while after the switch.
 */
const at = (iso: string) => new Date(iso).toISOString();
const builds = [
  { id: "aaa", lastModified: at("2026-12-04T03:00:00Z") },
  { id: "bbb", lastModified: at("2026-12-08T09:00:00Z") },
  { id: "ccc", lastModified: at("2026-12-10T07:00:00Z") },
  { id: "new", lastModified: at("2026-12-11T10:00:00Z") },
];

describe("planPrune", () => {
  it("keeps the live build and the one the record says was live before; deletes the rest, pages and fetches", () => {
    const p = planPrune({ current: "new", previous: "bbb", builds, fetchBuilds: ["aaa", "bbb", "new"] });
    expect(p.keep).toEqual(["new", "bbb"]);
    expect(p.delete.sort()).toEqual(["_cache/__fetch/aaa/", "_cache/aaa/", "_cache/ccc/"]);
  });

  it("with no record yet (the first run), keeps the newest other build by upload time", () => {
    const p = planPrune({ current: "new", previous: null, builds, fetchBuilds: [] });
    expect(p.keep).toEqual(["new", "ccc"]);
    expect(p.delete.sort()).toEqual(["_cache/aaa/", "_cache/bbb/"]);
  });

  it("a redeploy of the live build falls back to the newest other build", () => {
    const p = planPrune({ current: "new", previous: "new", builds, fetchBuilds: [] });
    expect(p.keep).toEqual(["new", "ccc"]);
  });

  it("keeps the recorded previous build even when its pages are already gone", () => {
    const p = planPrune({ current: "new", previous: "zzz", builds, fetchBuilds: ["zzz"] });
    expect(p.keep).toEqual(["new", "zzz"]);
    expect(p.delete.sort()).toEqual(["_cache/aaa/", "_cache/bbb/", "_cache/ccc/"]);
  });

  it("deletes nothing when this build's pages are not in the bucket (something went wrong)", () => {
    expect(() => planPrune({ current: "new", previous: "bbb", builds: builds.filter((b) => b.id !== "new"), fetchBuilds: [] })).toThrow(
      /not in the bucket/,
    );
  });

  it("refuses a current or previous id that is not a plain build id", () => {
    for (const bad of ["", "../x", "a/b", "__fetch", "*"]) {
      expect(() => planPrune({ current: bad, previous: null, builds, fetchBuilds: [] }), bad).toThrow();
    }
    expect(() => planPrune({ current: "new", previous: "a/b", builds, fetchBuilds: [] })).toThrow();
  });

  it("never deletes a folder whose name is not a plain build id, and never the whole cache", () => {
    const odd = [...builds, { id: "__fetch", lastModified: at("2026-12-01T00:00:00Z") }, { id: "a b", lastModified: at("2026-12-01T00:00:00Z") }];
    const p = planPrune({ current: "new", previous: "ccc", builds: odd, fetchBuilds: ["", "x/y"] });
    expect(p.delete.sort()).toEqual(["_cache/aaa/", "_cache/bbb/"]);
    expect(p.skipped.sort()).toEqual(["", "__fetch", "a b", "x/y"]);
    for (const d of p.delete) expect(d).toMatch(/^_cache\/(__fetch\/)?[A-Za-z0-9_-]+\/$/);
  });
});
