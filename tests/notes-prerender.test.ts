import { describe, it, expect, afterEach, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { notesPrerenderParams } from "@/lib/notes/prerender";

// A local build prerenders ONE subtopic page per notes chapter; a Vercel build
// prerenders that one plus every subtopic read 2+ times in the measured window
// (tests/prerender-budget.test.ts); NOTES_FULL_PRERENDER=1 or PRERENDER_ALL=1
// builds them all. Why the local sample: on 2026-10-04 two back-to-back local
// builds took the production database down, and the notes subtopic pages were
// the bulk of every build's queries.

describe("notesPrerenderParams", () => {
  const slugs = ["fundamentals", "mean", "median"] as const;

  it("returns only the first subtopic on a normal build", () => {
    expect(notesPrerenderParams("s/c", slugs, "sample")).toEqual([{ subtopicSlug: "fundamentals" }]);
  });

  it("returns every subtopic on a full build", () => {
    expect(notesPrerenderParams("s/c", slugs, "all")).toEqual([
      { subtopicSlug: "fundamentals" },
      { subtopicSlug: "mean" },
      { subtopicSlug: "median" },
    ]);
  });

  it("returns nothing for a chapter with no subtopics", () => {
    for (const mode of ["sample", "hot", "all"] as const) expect(notesPrerenderParams("s/c", [], mode)).toEqual([]);
  });

  describe("reads the environment when no mode is passed", () => {
    const names = ["NOTES_FULL_PRERENDER", "VERCEL", "PRERENDER_ALL"] as const;
    const saved = Object.fromEntries(names.map((n) => [n, process.env[n]]));
    beforeEach(() => {
      for (const n of names) delete process.env[n];
    });
    afterEach(() => {
      for (const n of names) {
        if (saved[n] === undefined) delete process.env[n];
        else process.env[n] = saved[n];
      }
    });

    it("is full when NOTES_FULL_PRERENDER is 1", () => {
      process.env.NOTES_FULL_PRERENDER = "1";
      expect(notesPrerenderParams("s/c", slugs)).toHaveLength(3);
    });

    it("is the sample when no variable is set", () => {
      expect(notesPrerenderParams("s/c", slugs)).toHaveLength(1);
    });

    it("is the sample for any other NOTES_FULL_PRERENDER value", () => {
      process.env.NOTES_FULL_PRERENDER = "true";
      expect(notesPrerenderParams("s/c", slugs)).toHaveLength(1);
    });

    // Since 2026-11-05 a Vercel build keeps only pages people read (TECH_DEBT_SPEC.md 2.3):
    // the first subtopic of every chapter plus the hot list. This chapter is not on it.
    it("is the first subtopic plus hot pages on a Vercel build", () => {
      process.env.VERCEL = "1";
      expect(notesPrerenderParams("s/c", slugs)).toHaveLength(1);
      process.env.PRERENDER_ALL = "1";
      expect(notesPrerenderParams("s/c", slugs)).toHaveLength(3);
    });
  });
});

// Since ARCHITECTURE_SPEC.md 1.7 one route file serves every subtopic page of
// every subject. Its params must go through notesPrerenderParams, or a plain build
// would prerender every subtopic of all ~2,000 chapters and the build load
// (TECH_DEBT_SPEC.md 2.2) would come back.
describe("the one notes subtopic route uses the helper", () => {
  const root = path.join(process.cwd(), "src/app/notes");

  function subtopicRoutes(dir: string): string[] {
    const out: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (!entry.isDirectory()) continue;
      if (entry.name === "[subtopicSlug]") {
        const page = path.join(full, "page.tsx");
        if (fs.existsSync(page)) out.push(page);
      } else {
        out.push(...subtopicRoutes(full));
      }
    }
    return out;
  }

  it("is the only subtopic route, and it uses notesSubtopicRoute", () => {
    const routes = subtopicRoutes(root).map((f) => path.relative(root, f).split(path.sep).join("/"));
    expect(routes).toEqual(["[slug]/[chapterSlug]/[subtopicSlug]/page.tsx"]);
    const src = fs.readFileSync(path.join(root, routes[0]), "utf8");
    expect(src).toMatch(/notesSubtopicRoute/);
    const helper = fs.readFileSync(path.join(root, "_components", "notesRoutes.tsx"), "utf8");
    expect(helper).toMatch(/notesPrerenderParams\(/);
  });

  it("prerenders one subtopic per chapter on a plain build", async () => {
    const saved = { VERCEL: process.env.VERCEL, HOSTED: process.env.HOSTED_BUILD, ALL: process.env.PRERENDER_ALL, FULL: process.env.NOTES_FULL_PRERENDER };
    delete process.env.VERCEL;
    delete process.env.HOSTED_BUILD;
    delete process.env.PRERENDER_ALL;
    delete process.env.NOTES_FULL_PRERENDER;
    try {
      const { notesSubtopicRoute } = await import("@/app/notes/_components/notesRoutes");
      const { NOTES_CHAPTER_INDEX } = await import("@/lib/notes/chapterIndex");
      const params = notesSubtopicRoute.generateStaticParams({ params: {} });
      expect(params).toHaveLength(NOTES_CHAPTER_INDEX.length);
    } finally {
      for (const [k, v] of Object.entries({ VERCEL: saved.VERCEL, HOSTED_BUILD: saved.HOSTED, PRERENDER_ALL: saved.ALL, NOTES_FULL_PRERENDER: saved.FULL })) {
        if (v === undefined) delete process.env[k];
        else process.env[k] = v;
      }
    }
  });
});
