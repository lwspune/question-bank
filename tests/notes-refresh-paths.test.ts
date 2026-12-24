/**
 * Which pages a notes publish refreshes (ARCHITECTURE_SPEC.md 1.4): every page that renders a
 * chapter's content, in Next's page cache (revalidatePath) and in CloudFront (invalidation paths).
 */
import { describe, it, expect } from "vitest";
import { NOTES_CHAPTER_INDEX } from "@/lib/notes/chapterIndex";
import { formulaPageForNotesChapter, formulaChapterHref } from "@/lib/formula/chapterPages";
import { CLOUDFRONT_CHAPTER_LIMIT, TEACH_PANEL_PATH, notesCloudFrontPaths, notesRevalidateTargets } from "@/lib/notes/refreshPaths";

const keys = NOTES_CHAPTER_INDEX.map((c) => ({ subjectRoute: c.subjectRoute, chapterSlug: c.chapterSlug }));
const withFormula = keys.find((k) => formulaPageForNotesChapter(k.subjectRoute, k.chapterSlug));
const withoutFormula = keys.find((k) => !formulaPageForNotesChapter(k.subjectRoute, k.chapterSlug));

describe("notesRevalidateTargets", () => {
  it("refreshes the chapter with its subtopic pages, its print page and its formula page", () => {
    const k = withFormula!;
    const formula = formulaChapterHref(formulaPageForNotesChapter(k.subjectRoute, k.chapterSlug)!);
    expect(notesRevalidateTargets([k])).toEqual([
      { path: `/notes/${k.subjectRoute}/${k.chapterSlug}`, type: "layout" },
      { path: `/notes/print/${k.subjectRoute}/${k.chapterSlug}`, type: "page" },
      { path: formula, type: "page" },
    ]);
  });

  it("leaves out the formula page of a chapter that has none", () => {
    const k = withoutFormula!;
    expect(notesRevalidateTargets([k]).map((t) => t.path)).toEqual([
      `/notes/${k.subjectRoute}/${k.chapterSlug}`,
      `/notes/print/${k.subjectRoute}/${k.chapterSlug}`,
    ]);
  });

  it("names each page once when chapters repeat", () => {
    const k = withoutFormula!;
    expect(notesRevalidateTargets([k, k])).toHaveLength(2);
  });

  it("refuses a key that is not a plain slug", () => {
    expect(() => notesRevalidateTargets([{ subjectRoute: "nda-maths", chapterSlug: "../x" }])).toThrow(/slug/);
  });
});

describe("notesCloudFrontPaths", () => {
  it("lists the chapter, everything under it, its print page and its formula page", () => {
    const k = withFormula!;
    const formula = formulaChapterHref(formulaPageForNotesChapter(k.subjectRoute, k.chapterSlug)!);
    expect(notesCloudFrontPaths([k])).toEqual([
      `/notes/${k.subjectRoute}/${k.chapterSlug}`,
      `/notes/${k.subjectRoute}/${k.chapterSlug}/*`,
      `/notes/print/${k.subjectRoute}/${k.chapterSlug}`,
      formula,
      TEACH_PANEL_PATH,
    ]);
  });

  it("clears the Teach me panel's notes once, whatever the number of chapters", () => {
    // /api/notes/subtopic?route=&chapter=&subtopic= is kept a day by CloudFront, and the chapter
    // is in the query, so one path clears every chapter's panel responses.
    expect(TEACH_PANEL_PATH).toBe("/api/notes/subtopic*");
    const two = notesCloudFrontPaths([withFormula!, withoutFormula!]);
    expect(two.filter((p) => p === TEACH_PANEL_PATH)).toHaveLength(1);
    expect(two[two.length - 1]).toBe(TEACH_PANEL_PATH);
  });

  it("falls back to whole sections past the chapter limit (each path is billed)", () => {
    expect(notesCloudFrontPaths(keys.slice(0, CLOUDFRONT_CHAPTER_LIMIT + 1))).toEqual(["/notes/*", "/formula/*", TEACH_PANEL_PATH]);
  });

  it("is empty for no chapters", () => {
    expect(notesCloudFrontPaths([])).toEqual([]);
  });
});
