import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { planPrune } from "../scripts/aws/prune-cache.mjs";

describe("prod-deploy.sh", () => {
  const sh = readFileSync("scripts/aws/prod-deploy.sh", "utf8");
  it("prunes only after the stack update and the tag seed, and a prune failure never fails the deploy", () => {
    const prune = sh.indexOf("node scripts/aws/prune-cache.mjs");
    expect(prune).toBeGreaterThan(sh.indexOf('aws cloudformation deploy --stack-name "$STACK"'));
    expect(prune).toBeGreaterThan(sh.indexOf("tag table seed failed"));
    expect(sh.slice(prune).split("\n")[0]).toMatch(/\|\| echo "::warning::/);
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
