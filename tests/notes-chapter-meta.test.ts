/**
 * The chapter summary (migration 0378, ARCHITECTURE_SPEC.md 1.6): what `notes:publish` stores beside
 * each chapter so V's lists are a database read, not a generated file. The proof that retires
 * notesConcepts.generated.ts and notesChapters.generated.ts: rebuilt from the summaries, the lists
 * equal what the generators build from the registry, for every chapter.
 */
import { describe, it, expect } from "vitest";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { NOTES_NAV_INDEX } from "@/lib/notes/notesNavIndex.generated";
import { buildChapterMeta, serializeChapterMeta, parseChapterMeta, conceptEntriesFromMeta, chapterRefsFromMeta, type ChapterMeta } from "@/lib/notes/chapterMeta";
import { notesConceptIndex } from "@/lib/chat/conceptSearch";
import { notesChapterIndex } from "@/lib/chat/chapterOverview";

const fixture = {
  subjectRoute: "s",
  chapterSlug: "c",
  slugs: ["two", "one"],
  chapter: { chapterName: "Chapter" },
  notes: {
    one: { title: "One", concepts: [{ slug: "a", name: "A" }] },
    two: { title: "Two", concepts: [{ slug: "b", name: "B" }, { slug: "c", name: "C" }] },
  },
};

describe("buildChapterMeta", () => {
  it("keeps the chapter's name, its slugs in teaching order, and each topic's title and concept names in notes order", () => {
    expect(buildChapterMeta(fixture)).toEqual({
      chapterName: "Chapter",
      slugs: ["two", "one"],
      subtopics: [
        ["one", "One", [["a", "A"]]],
        ["two", "Two", [["b", "B"], ["c", "C"]]],
      ],
    });
  });

  it("serializes in JSON.stringify's own form, so the database stores it byte for byte", () => {
    const text = serializeChapterMeta(buildChapterMeta(fixture));
    expect(JSON.stringify(JSON.parse(text))).toBe(text);
    expect(parseChapterMeta(text, "s/c")).toEqual(buildChapterMeta(fixture));
  });

  it("refuses text that is not a summary, naming the chapter", () => {
    expect(() => parseChapterMeta('{"chapterName":1}', "s/c")).toThrow(/s\/c/);
    expect(() => parseChapterMeta("nope", "s/c")).toThrow(/s\/c/);
  });
});

describe("V's lists rebuilt from the summaries equal the generators' output, for every chapter", () => {
  const metas = new Map<string, ChapterMeta>();
  for (const c of NOTES_CHAPTERS) {
    const key = `${c.subjectRoute}/${c.chapterSlug}`;
    if (!metas.has(key)) metas.set(key, parseChapterMeta(serializeChapterMeta(buildChapterMeta(c)), key));
  }

  it("covers every registered chapter", () => {
    expect(metas.size).toBe(new Set(NOTES_NAV_INDEX.map((n) => `${n.subjectRoute}/${n.chapterSlug}`)).size);
  });

  it("the concept list (explain_concept)", () => {
    expect(conceptEntriesFromMeta(NOTES_NAV_INDEX, metas)).toEqual(notesConceptIndex(NOTES_CHAPTERS));
  });

  it("the chapter list (chapter_overview)", () => {
    expect(chapterRefsFromMeta(NOTES_NAV_INDEX, metas)).toEqual(notesChapterIndex(NOTES_CHAPTERS));
  });

  it("leaves out a chapter with no summary yet rather than failing the whole list", () => {
    const first = NOTES_NAV_INDEX[0];
    const some = new Map(metas);
    some.delete(`${first.subjectRoute}/${first.chapterSlug}`);
    expect(chapterRefsFromMeta(NOTES_NAV_INDEX, some).some((r) => r.key === `${first.subjectRoute}/${first.chapterSlug}`)).toBe(false);
  });
});
