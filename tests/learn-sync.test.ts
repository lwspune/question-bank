/**
 * `npm run learn:sync` (scripts/learn/sync.ts, 2026-12-14): the one-command handoff from Concept
 * Ladder to the Learn tab. Its pure core is scripts/lib/learnSync.ts. What matters here:
 *   - a run that fails at any step stops there (production is never touched after a test failure);
 *   - the same Concept Ladder commit is not imported twice unless asked;
 *   - lessons with no topic row are named, so the topic review is not forgotten;
 *   - removing the temporary Concept Ladder copy removes the node_modules LINK, never its target
 *     (a recursive delete through a junction emptied a checkout's node_modules on 2026-09-27).
 */
import { existsSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { isNothingNew, lessonTopicGaps, listedLessons, parseSyncArgs, removeLink, runSteps } from "../scripts/lib/learnSync";
import type { Outline } from "@/lib/learn/lessonState";

describe("parseSyncArgs", () => {
  it("is a dry run by default, with Concept Ladder beside the bank", () => {
    expect(parseSyncArgs([])).toEqual({ apply: false, force: false, cl: null });
  });
  it("reads --apply, --force and --cl=<path>", () => {
    expect(parseSyncArgs(["--apply", "--force", "--cl=D:/x/ConceptLadder"])).toEqual({ apply: true, force: true, cl: "D:/x/ConceptLadder" });
  });
  it("refuses an unknown flag rather than ignoring it", () => {
    expect(() => parseSyncArgs(["--aply"])).toThrow(/--aply/);
  });
});

describe("isNothingNew", () => {
  // contentChanged: Concept Ladder's lesson files differ between the last imported commit and main.
  it("is true when no lesson file changed since the last import, even on a newer commit", () => {
    expect(isNothingNew("abc123", false, false)).toBe(true);
  });
  it("is false when lessons changed, on a first import, or with --force", () => {
    expect(isNothingNew("abc123", true, false)).toBe(false);
    expect(isNothingNew(null, false, false)).toBe(false);
    expect(isNothingNew("abc123", false, true)).toBe(false);
  });
});

describe("runSteps", () => {
  it("runs every step in order when all pass", () => {
    const ran: string[] = [];
    const out = runSteps(["a", "b", "c"], (s) => (ran.push(s), true));
    expect(ran).toEqual(["a", "b", "c"]);
    expect(out).toEqual({ ok: true, failed: null });
  });
  it("stops at the first failure and runs nothing after it", () => {
    const ran: string[] = [];
    const out = runSteps(["import test", "smoke test", "import prod"], (s) => (ran.push(s), s !== "smoke test"));
    expect(ran).toEqual(["import test", "smoke test"]);
    expect(out).toEqual({ ok: false, failed: "smoke test" });
  });
});

const outline = (concepts: { code: string; slug: string; published: boolean }[], parts: { chapter: string; concepts: string[] }[]): Outline =>
  ({
    slug: "nda-physics",
    title: "",
    exam: "nda",
    subject: "Physics",
    standard: 12,
    chapters: [{ slug: "motion", title: "", standard: 12, pyqvault: null, parts }],
    pools: { "pool-motion": { title: "", concepts: concepts.map((c) => ({ ...c, title: "", tier: "core", prereqs: [] })) } },
  }) as unknown as Outline;

describe("lessonTopicGaps", () => {
  const o = outline(
    [
      { code: "C01", slug: "speed", published: true },
      { code: "C02", slug: "velocity", published: true },
      { code: "C03", slug: "draft-one", published: false },
    ],
    [{ chapter: "pool-motion", concepts: ["C01", "C02", "C03"] }],
  );
  it("names published lessons with no row, and rows whose lesson is gone", () => {
    expect(lessonTopicGaps(o, () => ["speed", "old-lesson"])).toEqual({ missing: ["motion/velocity"], stale: ["motion/old-lesson"] });
  });
  it("ignores unpublished lessons", () => {
    expect(lessonTopicGaps(o, () => ["speed", "velocity"])).toEqual({ missing: [], stale: [] });
  });
  it("counts a lesson shown twice in a chapter once", () => {
    const twice = outline([{ code: "C01", slug: "speed", published: true }], [
      { chapter: "pool-motion", concepts: ["C01"] },
      { chapter: "pool-motion", concepts: ["C01"] },
    ]);
    expect(lessonTopicGaps(twice, () => [])).toEqual({ missing: ["motion/speed"], stale: [] });
  });
});

describe("listedLessons", () => {
  it("reads the Maths rows first, then the course's topic file, else nothing", () => {
    const vLinks = { "cbse-12-maths/matrices": { addition: "Matrix Operations" } };
    const files = { "nda-physics": { motion: { speed: ["Kinematics"] } } };
    expect(listedLessons("cbse-12-maths", "matrices", vLinks, files)).toEqual(["addition"]);
    expect(listedLessons("nda-physics", "motion", vLinks, files)).toEqual(["speed"]);
    expect(listedLessons("new-course", "motion", vLinks, files)).toEqual([]);
  });
});

describe("removeLink", () => {
  it("removes the link and leaves everything inside its target", () => {
    const root = mkdtempSync(join(tmpdir(), "learn-sync-"));
    try {
      const target = join(root, "real_node_modules");
      mkdirSync(join(target, "katex"), { recursive: true });
      writeFileSync(join(target, "katex", "index.js"), "x");
      const link = join(root, "copy", "node_modules");
      mkdirSync(join(root, "copy"));
      symlinkSync(target, link, "junction");
      removeLink(link);
      expect(existsSync(link)).toBe(false);
      expect(existsSync(join(target, "katex", "index.js"))).toBe(true);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
  it("refuses a real folder rather than deleting it", () => {
    const root = mkdtempSync(join(tmpdir(), "learn-sync-"));
    try {
      mkdirSync(join(root, "node_modules"));
      writeFileSync(join(root, "node_modules", "keep.txt"), "x");
      expect(() => removeLink(join(root, "node_modules"))).toThrow(/not a link/);
      expect(existsSync(join(root, "node_modules", "keep.txt"))).toBe(true);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
