/** The notes pages' own words in each language, and the addresses the Marathi pages link to. */
import { describe, it, expect } from "vitest";
import { mockCopyMr, notesText } from "@/lib/notes/notesText";
import { chapterStart, nextChapter, topicNav } from "@/lib/notes/keepGoing";
import { notesBreadcrumbs } from "@/lib/notes/breadcrumbs";
import { notesChapterDescription, notesChapterTitle, notesSubtopicTitle } from "@/lib/notes/titles";
import { loadNotesChapter } from "@/lib/notes/chapterIndex";
import { notesTranslatedChapterRoute, notesTranslatedSubtopicRoute } from "@/app/notes/_components/notesRoutes";

const BASE = "/notes/mpsc-group-b-c-history/history-of-maharashtra";
const DEVANAGARI = /[ऀ-ॿ]/;

/** Every string a language's words can produce, with sample arguments. */
function samples(lang: "en" | "mr"): [string, string][] {
  return Object.entries(notesText(lang)).flatMap(([key, v]): [string, string][] => {
    if (typeof v === "string") return [[key, v]];
    if (typeof v === "function") return [[key, String((v as (...a: unknown[]) => string)(3, "4", 5))]];
    return v ? Object.values(v).map((x) => [key, String(x)]) : [];
  });
}

describe("the notes pages' words", () => {
  it("every Marathi word is in Marathi, with no em dash", () => {
    // PYQs stay "PYQs", a foundation concept's count is 0, and `count` joins what it is given.
    const own = new Set(["noun", "none", "count"]);
    for (const [key, text] of samples("mr")) {
      if (!own.has(key)) expect(text, key).toMatch(DEVANAGARI);
      expect(text, key).not.toMatch(/[—–]|undefined|NaN/);
    }
  });

  it("no English word leaks Marathi", () => {
    for (const [key, text] of samples("en")) expect(text, key).not.toMatch(DEVANAGARI);
  });

  it("the test card names the chapter in Marathi", () => {
    const copy = mockCopyMr({ kind: "chapter", href: "/mock/x", examDisplay: "MPSC", chapterName: "History", questions: 20, minutes: 15 }, "इतिहास");
    expect(copy.title).toContain("इतिहास");
    expect(copy.body).toContain("20");
  });
});

describe("a Marathi chapter's links stay in Marathi", () => {
  it("topics, next chapter, breadcrumbs and titles", async () => {
    const c = (await loadNotesChapter("mpsc-group-b-c-history", "history-of-maharashtra", "mr"))!;
    const order = c.chapter.subtopicOrder;
    expect(chapterStart(c, "mr").href).toBe(`${BASE}/${order[0]}/mr`);
    expect(chapterStart(c, "mr").label).toMatch(DEVANAGARI);
    const nav = topicNav(c, order[1], undefined, "mr");
    expect(nav.prev?.href).toBe(`${BASE}/${order[0]}/mr`);
    expect(nav.next?.href).toBe(`${BASE}/${order[2]}/mr`);
    // A next chapter with no Marathi leads to its English page.
    const other = { subjectRoute: c.subjectRoute, chapterSlug: "not-translated", chapterName: "Other" };
    const next = nextChapter(c, [{ subjectRoute: c.subjectRoute, chapterSlug: c.chapterSlug, chapterName: "x" }, other], "mr");
    expect(next).toMatchObject({ href: `/notes/${c.subjectRoute}/not-translated`, label: "Other" });

    const trail = notesBreadcrumbs(c, c.notes[order[0]].title, "mr");
    expect(trail.at(-2)).toEqual({ href: `${BASE}/mr`, label: "महाराष्ट्राचा इतिहास" });

    for (const title of [notesChapterTitle(c), notesSubtopicTitle(c, order[0])!]) expect(title).toMatch(DEVANAGARI);
    expect(notesChapterDescription(c)).toMatch(/^महाराष्ट्राचा इतिहास/);
    const titles = order.map((s) => notesSubtopicTitle(c, s));
    expect(new Set(titles).size).toBe(order.length);
  });

  it("the English chapter's links are unchanged", async () => {
    const c = (await loadNotesChapter("mpsc-group-b-c-history", "history-of-maharashtra"))!;
    expect(chapterStart(c)).toMatchObject({ href: `${BASE}/${c.chapter.subtopicOrder[0]}`, kicker: "Start with topic 1" });
    expect(notesBreadcrumbs(c).at(-1)).toEqual({ label: "History of Maharashtra" });
  });
});

describe("the Marathi routes", () => {
  it("exist only for a translated chapter", async () => {
    const chapter = notesTranslatedChapterRoute("mr");
    expect(chapter.generateStaticParams({ params: {} })).toContainEqual({
      slug: "mpsc-group-b-c-history",
      chapterSlug: "history-of-maharashtra",
    });
    expect(chapter.generateStaticParams({ params: { slug: "nda-maths", chapterSlug: "statistics" } })).toEqual([]);
    const meta = await chapter.generateMetadata({
      params: Promise.resolve({ slug: "mpsc-group-b-c-history", chapterSlug: "history-of-maharashtra" }),
    });
    expect(meta.alternates?.languages).toEqual({ en: BASE, mr: `${BASE}/mr`, "x-default": BASE });
    expect(String(meta.alternates?.canonical)).toContain(`${BASE}/mr`);
    expect(notesTranslatedSubtopicRoute("mr").generateStaticParams({ params: {} }).length).toBeGreaterThan(0);
  });
});
