/**
 * /notes is served by ONE shared route set (ARCHITECTURE_SPEC.md 1.7): /notes/[slug] (an exam hub
 * or a subject page), /notes/[slug]/[chapterSlug] and /notes/[slug]/[chapterSlug]/[subtopicSlug].
 *
 * WHY: on 2026-11-05 the 522 chapter page files and 522 subtopic page files were identical apart
 * from the chapter slug, each a separate build entry, while the deploy build grew from about 18 to
 * 30 minutes in three weeks (TECH_DEBT_SPEC.md 2.1-2.2). They became one route pair per subject;
 * by 2026-12-25 that was 201 subjects x 3 files, identical apart from the subject name, so the
 * subject moved into the URL too. A route file back inside a subject folder would shadow the shared
 * route for that subject and is the regression this test exists for.
 */
import { describe, it, expect } from "vitest";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { appPageExists } from "./helpers/appRoutes";

const NOTES = join(process.cwd(), "src", "app", "notes");
const SUBJECTS = [...new Set(NOTES_CHAPTERS.map((c) => c.subjectRoute))].sort();

describe("appPageExists", () => {
  it("resolves real notes pages and rejects made-up ones", () => {
    expect(appPageExists("/notes/nda-maths/statistics")).toBe(true);
    expect(appPageExists("/notes/nda-maths/statistics/central-tendency")).toBe(true);
    expect(appPageExists("/notes/nda-maths/not-a-chapter")).toBe(false);
    expect(appPageExists("/notes/nda-maths/statistics/not-a-subtopic")).toBe(false);
  });

  it("resolves ordinary static and dynamic routes", () => {
    expect(appPageExists("/browse")).toBe(true);
    expect(appPageExists("/no-such-page")).toBe(false);
  });
});

describe("notes subjects use the shared routes", () => {
  const ROUTE_FILE = /^(page|layout|route|loading|not-found|error|template|default)\.(tsx?|jsx?)$|^opengraph-image/;

  it("the notes tree holds only the shared routes, the index and the print route", () => {
    const routes: string[] = [];
    const walk = (dir: string) => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        if (e.name === "_data" || e.name === "_components") continue;
        const p = join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else if (ROUTE_FILE.test(e.name)) routes.push(p.slice(NOTES.length + 1).split("\\").join("/"));
      }
    };
    walk(NOTES);
    expect(routes.sort()).toEqual([
      "[slug]/[chapterSlug]/[subtopicSlug]/mr/page.tsx",
      "[slug]/[chapterSlug]/[subtopicSlug]/page.tsx",
      "[slug]/[chapterSlug]/mr/page.tsx",
      "[slug]/[chapterSlug]/page.tsx",
      "[slug]/page.tsx",
      "page.tsx",
      "print/[subjectRoute]/[chapterSlug]/page.tsx",
    ]);
  });

  it("the chapter route serves only registered chapters (unknown slugs get the site 404)", () => {
    const src = readFileSync(join(NOTES, "[slug]", "[chapterSlug]", "page.tsx"), "utf8");
    expect(src).toMatch(/notesChapterRoute/);
    expect(src).toMatch(/export const dynamicParams = false;/);
  });

  it("the shared routes pre-build every subject's chapters, as the per-subject routes did", async () => {
    const { notesChapterRoute } = await import("@/app/notes/_components/notesRoutes");
    for (const s of ["nda-maths", SUBJECTS[0], SUBJECTS[SUBJECTS.length - 1]]) {
      const want = NOTES_CHAPTERS.filter((c) => c.subjectRoute === s).map((c) => c.chapterSlug).sort();
      const got = notesChapterRoute.generateStaticParams({ params: { slug: s } }).map((p) => p.chapterSlug).sort();
      expect(got, s).toEqual(want);
    }
    expect(notesChapterRoute.generateStaticParams({ params: { slug: "nda" } })).toEqual([]);
    expect(notesChapterRoute.generateStaticParams({ params: {} }).length).toBe(NOTES_CHAPTERS.length);
  });

  // Next's build type-checks generateStaticParams' argument against `{ params: any }`, a REQUIRED
  // params. An optional one passes our typecheck and failed the hosted build (2026-12-27, 83b1ceb6f).
  it("generateStaticParams takes a required params, as Next's build checks", () => {
    type Routes = typeof import("@/app/notes/_components/notesRoutes");
    type ChapterArg = Parameters<Routes["notesChapterRoute"]["generateStaticParams"]>[0];
    type SubtopicArg = Parameters<Routes["notesSubtopicRoute"]["generateStaticParams"]>[0];
    const chapterFits: ChapterArg extends { params: unknown } ? true : false = true;
    const subtopicFits: SubtopicArg extends { params: unknown } ? true : false = true;
    expect([chapterFits, subtopicFits]).toEqual([true, true]);
  });

  it("subject folders hold content only (no folder left that existsSync could mistake for a page)", () => {
    const stray = SUBJECTS.filter((s) => existsSync(join(NOTES, s, "page.tsx")) || existsSync(join(NOTES, s, "[chapterSlug]")));
    expect(stray).toEqual([]);
  });
});
