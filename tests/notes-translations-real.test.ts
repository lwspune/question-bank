/**
 * Every notes chapter written in a second language (src/lib/notes/translationIndex.ts): it is
 * listed, loadable and on disk, it matches its English chapter piece for piece, and its words obey
 * the same rules as the English (no maths in plain-text fields, no em dashes).
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { NOTES_LANG_V_FACT, NOTES_TRANSLATIONS, notesHreflang, notesLangPath } from "@/lib/notes/translationIndex";
import { loadAllTranslations, TRANSLATION_LOADER_KEYS } from "@/lib/notes/translationSource";
import { loadNotesChapter } from "@/lib/notes/chapterIndex";
import { buildContentFiles } from "@/lib/notes/contentFilesBuild";
import { chaptersToRefresh, planNotesPublish, publishRowsFromFiles } from "@/lib/notes/publishPlan";
import { contentFileName, parseContentFileName } from "@/lib/notes/contentFiles";

const REPO = path.resolve(__dirname, "..");
const keyOf = (t: { subjectRoute: string; chapterSlug: string; lang: string }) => `${t.subjectRoute}/${t.chapterSlug}/${t.lang}`;
const DEVANAGARI = /[\u0900-\u097F]/;

describe("translated notes chapters", () => {
  it("the list, the loaders and the _data folders agree", () => {
    const listed = NOTES_TRANSLATIONS.map(keyOf).sort();
    expect([...TRANSLATION_LOADER_KEYS].sort()).toEqual(listed);
    const onDisk = NOTES_CHAPTERS.flatMap((c) =>
      fs.existsSync(path.join(REPO, "src/app/notes", c.subjectRoute, c.chapterSlug, "_data/mr/index.ts")) ? [keyOf({ ...c, lang: "mr" })] : [],
    ).sort();
    expect(onDisk).toEqual(listed);
  });

  it("each lays over its English chapter, with the listed name", async () => {
    const all = await loadAllTranslations(NOTES_CHAPTERS);
    expect(all.map(keyOf)).toEqual(NOTES_TRANSLATIONS.map(keyOf));
    all.forEach((c, i) => expect(c.chapter.displayName).toBe(NOTES_TRANSLATIONS[i].name));
  });

  it("no English sentence, em dash or maths where it does not belong", async () => {
    for (const c of await loadAllTranslations(NOTES_CHAPTERS)) {
      const where = keyOf(c);
      const plain: string[] = [c.chapter.displayName!, c.chapter.displaySubject!, c.chapter.title, c.chapter.intro, c.chapter.cardBlurb!];
      for (const n of Object.values(c.notes)) plain.push(n.title, n.oneLineDefinition, n.whyItMatters!, ...n.concepts.map((x) => x.name));
      for (const s of plain) {
        expect(s, where).toMatch(DEVANAGARI);
        expect(s, where).not.toMatch(/\\\(|\*\*/);
      }
      expect(JSON.stringify(c), where).not.toMatch(/[\u2013\u2014]/);
      for (const n of Object.values(c.notes))
        for (const x of n.concepts) for (const s of [x.intuition, x.definition]) expect(s, `${where} ${x.slug}`).toMatch(DEVANAGARI);
    }
  });

  it("what V says stays true: every MPSC Group B & C chapter is in Marathi, and no other one", () => {
    const mpscg = NOTES_CHAPTERS.filter((c) => c.subjectRoute.startsWith("mpsc-group-b-c-")).map((c) => `${c.subjectRoute}/${c.chapterSlug}`);
    expect(NOTES_TRANSLATIONS.map((t) => `${t.subjectRoute}/${t.chapterSlug}`).sort()).toEqual(mpscg.sort());
    expect(NOTES_LANG_V_FACT).toContain("Every chapter of the MPSC Group B & C notes");
    expect(NOTES_LANG_V_FACT).toContain("/notes/mpsc-marathi");
    expect(NOTES_LANG_V_FACT.length).toBeLessThan(700);
  });

  it("loadNotesChapter gives the page the translation, and null for a chapter without one", async () => {
    const t = NOTES_TRANSLATIONS[0];
    const c = await loadNotesChapter(t.subjectRoute, t.chapterSlug, "mr");
    expect(c?.chapter.displayName).toBe(t.name);
    expect(c?.chapter.chapterName).toBe("History of Maharashtra");
    expect(await loadNotesChapter("nda-maths", "statistics", "mr")).toBeNull();
  });
});

describe("addresses and files", () => {
  it("the English address is unchanged and the default", () => {
    expect(notesLangPath("/notes/a/b", "en")).toBe("/notes/a/b");
    expect(notesHreflang("/notes/a/b", "mr")).toEqual({ en: "/notes/a/b", mr: "/notes/a/b/mr", "x-default": "/notes/a/b" });
  });

  it("file names carry the language", () => {
    expect(contentFileName("a", "b", "mr")).toBe("a/b.mr.json");
    expect(parseContentFileName("a/b.mr.json")).toEqual({ subjectRoute: "a", chapterSlug: "b", lang: "mr" });
    expect(parseContentFileName("a/b.json")?.lang).toBe("en");
    expect(parseContentFileName("a/b.xx.json")).toBeNull();
  });

  it("publishes a translation beside its chapter, without a summary, and refreshes the chapter once", async () => {
    const t = NOTES_TRANSLATIONS[0];
    const en = NOTES_CHAPTERS.filter((c) => c.subjectRoute === t.subjectRoute && c.chapterSlug === t.chapterSlug);
    const { files } = buildContentFiles([...en, ...(await loadAllTranslations(en))]);
    expect([...files.keys()]).toEqual([contentFileName(t.subjectRoute, t.chapterSlug), contentFileName(t.subjectRoute, t.chapterSlug, "mr")]);
    const rows = publishRowsFromFiles(files, new Map([[contentFileName(t.subjectRoute, t.chapterSlug), "{}"]]));
    expect(rows.find((r) => r.lang === "mr")?.metaText).toBeUndefined();
    const plan = planNotesPublish(rows, []);
    expect(plan.inserts).toHaveLength(2);
    expect(chaptersToRefresh(plan, { pruned: false })).toEqual([{ subjectRoute: t.subjectRoute, chapterSlug: t.chapterSlug }]);
    // Once stored, nothing changes; a translation dropped from the source is its own removal.
    const remote = rows.map((r) => ({ ...r, metaSha256: r.metaSha256 }));
    expect(planNotesPublish(rows, remote).unchanged).toBe(2);
    expect(planNotesPublish(rows.filter((r) => !r.lang), remote).removals).toEqual([{ subjectRoute: t.subjectRoute, chapterSlug: t.chapterSlug, lang: "mr" }]);
  });
});
