/**
 * The notes OUTLINE: every chapter's names and structure, without its teaching text
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 3). Code that needs a chapter's title, its topics' names
 * or its concepts' names reads the outline, never the full registry (src/lib/notes/chapters.ts),
 * which imports all 784 chapters' content. src/lib/notes/chapterOutline.ts says why.
 *
 * The outline is generated from the registry by `npm run notes:chapter-loaders`; these tests hold
 * it to the registry field by field, so the two can never name things differently.
 */
import { describe, it, expect } from "vitest";
import { NOTES_CHAPTERS, getNotesChapterBySlug, getNotesChaptersForSubject } from "@/lib/notes/chapters";
import { NOTES_CHAPTER_OUTLINE } from "@/lib/notes/chapterOutline.generated";
import { buildNotesChapterOutline } from "@/lib/notes/chapterIndexBuild";
import { getOutlineChapter, getOutlineChaptersForSubject, NOTES_OUTLINE_CHAPTERS } from "@/lib/notes/chapterOutline";
import { chapterCardBlurb } from "@/lib/notes/cardBlurb";

describe("the generated outline", () => {
  it("matches the registry: run `npm run notes:chapter-loaders` after changing a notes chapter", () => {
    expect(NOTES_CHAPTER_OUTLINE).toEqual(buildNotesChapterOutline(NOTES_CHAPTERS));
  });

  it("carries no teaching text", () => {
    const text = JSON.stringify(NOTES_CHAPTER_OUTLINE);
    for (const key of ["oneLineDefinition", "whyItMatters", "intuition", "definition", "authoredExample", "traps", "intro"]) {
      expect(text.includes(`"${key}"`), key).toBe(false);
    }
  });
});

describe("NOTES_OUTLINE_CHAPTERS", () => {
  it("lists every registered chapter, in the registry's order", () => {
    expect(NOTES_OUTLINE_CHAPTERS.map((c) => `${c.subjectRoute}/${c.chapterSlug}`)).toEqual(
      NOTES_CHAPTERS.map((c) => `${c.subjectRoute}/${c.chapterSlug}`),
    );
  });

  it("gives each chapter the registry's names, order and concepts", () => {
    NOTES_CHAPTERS.forEach((reg, i) => {
      const o = NOTES_OUTLINE_CHAPTERS[i];
      const at = `${reg.subjectRoute}/${reg.chapterSlug}`;
      expect(o.examName, at).toBe(reg.examName);
      expect(o.subjectName, at).toBe(reg.subjectName);
      expect(o.subjectDisplay, at).toBe(reg.subjectDisplay);
      expect(o.chipLabel, at).toBe(reg.chipLabel);
      expect(o.chapter.chapterName, at).toBe(reg.chapter.chapterName);
      expect(o.chapter.title, at).toBe(reg.chapter.title);
      expect(o.chapter.blurb, at).toBe(chapterCardBlurb(reg.chapter));
      expect(o.chapter.subtopicOrder, at).toEqual(reg.chapter.subtopicOrder);
      expect(Object.keys(o.notes), at).toEqual(Object.keys(reg.notes));
      for (const [slug, note] of Object.entries(reg.notes)) {
        expect(o.notes[slug], `${at}/${slug}`).toEqual({
          title: note.title,
          subtopicName: note.subtopicName,
          concepts: note.concepts.map((c) => ({ slug: c.slug, name: c.name })),
        });
      }
    });
  });
});

describe("lookups", () => {
  it("getOutlineChapter finds a chapter as getNotesChapterBySlug does, and null otherwise", () => {
    for (const reg of NOTES_CHAPTERS.slice(0, 20)) {
      const o = getOutlineChapter(reg.subjectRoute, reg.chapterSlug);
      expect(o?.chapter.chapterName).toBe(getNotesChapterBySlug(reg.subjectRoute, reg.chapterSlug)?.chapter.chapterName);
    }
    expect(getOutlineChapter("nda-maths", "not-a-chapter")).toBeNull();
  });

  it("getOutlineChaptersForSubject orders a subject exactly as the registry does", () => {
    for (const s of new Set(NOTES_CHAPTERS.map((c) => c.subjectRoute))) {
      expect(getOutlineChaptersForSubject(s).map((c) => c.chapterSlug), s).toEqual(getNotesChaptersForSubject(s).map((c) => c.chapterSlug));
    }
    expect(getOutlineChaptersForSubject("no-such-subject")).toEqual([]);
  });
});
