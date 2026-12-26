/**
 * V and a chapter's formulas (2026-12-21). On the JEE Laws of Motion notes page
 * a student asked "all formulas in LAWS OF MOTION" and V said, twice, that it had
 * no formula list, while /formula/jee-mains/physics/laws-of-motion was live. V
 * now reads each chapter's formula page from find_chapters and chapter_overview,
 * and on a card it answers an ask beyond "teach me" (formulas, question types,
 * how to study) instead of only pointing at the card.
 */
import { describe, it, expect } from "vitest";
import { FORMULA_PAGE_TAILS } from "@/lib/chat/formulaPages.generated";
import { formulaPathFor } from "@/lib/chat/formulaPages";
import { listFormulaChapterPages, formulaChapterHref } from "@/lib/formula/chapterPages";
import { formatChapterHits, type ChapterSearchRow } from "@/lib/chat/chapterSearch";
import { chapterOverviewTool, type NotesChapterRef, type NotesChapterParts } from "@/lib/chat/chapterOverview";
import { NAV_FACTS } from "@/lib/chat/facts";

const LAWS: ChapterSearchRow = {
  examSlug: "jee-mains",
  examName: "JEE Mains",
  subjectSlug: "physics",
  subjectName: "Physics",
  chapterSlug: "laws-of-motion",
  chapterName: "Laws of Motion",
  questionCount: 300,
  practiceOnly: false,
};

describe("the formula pages V knows", () => {
  it("match the live formula pages (run `npm run chat:notes-data` after shipping a notes chapter)", () => {
    expect([...FORMULA_PAGE_TAILS]).toEqual(listFormulaChapterPages().map((p) => formulaChapterHref(p).replace(/^\/formula\//, "")));
  });

  it("give a chapter's formula page by its /questions address", () => {
    expect(formulaPathFor(LAWS)).toBe("/formula/jee-mains/physics/laws-of-motion");
    expect(formulaPathFor({ ...LAWS, chapterSlug: "no-such-chapter" })).toBeNull();
  });
});

describe("find_chapters", () => {
  it("names a chapter's formula page", () => {
    expect(formatChapterHits([LAWS])).toContain(
      "- Laws of Motion (300 q) /questions/jee-mains/physics/laws-of-motion formulas: /formula/jee-mains/physics/laws-of-motion"
    );
  });
});

describe("chapter_overview", () => {
  const REF: NotesChapterRef = { key: "jee-mains-physics/laws-of-motion", examName: "JEE Mains", chapterName: "Laws of Motion", slugs: ["newtons-laws"] };
  const PARTS: NotesChapterParts = { "newtons-laws": { title: "Newton's Laws", oneLineDefinition: "Force changes motion." } };
  const run = async () => {
    const paths: string[] = [];
    const tool = chapterOverviewTool({
      loadChapters: async () => [LAWS],
      loadNotesChapters: async () => [REF],
      loadNotesChapter: async () => PARTS,
      page: null,
      onPaths: (p) => paths.push(...p),
    });
    return { out: await tool.run({ chapter: "laws of motion", exam: "JEE Mains" }), paths };
  };

  it("gives the formula page and lets V link it", async () => {
    const { out, paths } = await run();
    expect(out).toContain("Formula sheet: /formula/jee-mains/physics/laws-of-motion");
    expect(paths).toContain("/formula/jee-mains/physics/laws-of-motion");
  });

  // 2026-12-09: "what type of questions can be asked..." and "work energy power all eqns with concept"
  // got only "Start with lesson 1, tap the card".
  it("has V answer an ask beyond learning the chapter, after its one line", async () => {
    const { out } = await run();
    expect(out).toMatch(/If their message asks for more than learning the chapter, answer that too/);
    expect(out).toMatch(/its formulas: link the formula sheet \/formula\/jee-mains\/physics\/laws-of-motion/);
    expect(out).toMatch(/the kinds of questions asked or the important ones: link \/questions\/jee-mains\/physics\/laws-of-motion/);
    expect(out).toMatch(/how to study it: the parts on the card in order, then the chapter's questions/);
    expect(out).toMatch(/never say there is no formula list/);
  });
});

describe("V's facts", () => {
  it("say each notes chapter has its own formula page", () => {
    const f = NAV_FACTS.find((x) => x.startsWith("/formula"));
    expect(f).toMatch(/\/formula\/<exam>\/<subject>\/<chapter>/);
    expect(f).toMatch(/find_chapters gives its path/);
  });
});
