import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getExamBySlug } from "../src/lib/exam/examContext";
import type { Bilingual } from "../src/lib/i18n/bilingual";
import { chapterLangSwitch } from "../src/lib/pyqs/langSwitch";

type Row = Pick<Bilingual, "translations">;
const english: Row = {};
const tr = (lang: "hi" | "mr" | "te"): Row => ({
  translations: { [lang]: { text: "translated", context: null, options: {} } },
});

describe("chapterLangSwitch (the PYQs chapter page's language switch, 2026-12-11)", () => {
  it("opens UP Board in Hindi, its registry default", () => {
    expect(chapterLangSwitch({ exam: getExamBySlug("up-board-12"), rows: [english, tr("hi")] })).toEqual({
      alt: "hi",
      defaultLang: "hi",
      opensIn: "hi",
    });
  });

  it("opens a Marathi exam in Both, as /browse does", () => {
    expect(chapterLangSwitch({ exam: getExamBySlug("mpsc-group-b-c"), rows: [tr("mr")] })).toEqual({
      alt: "mr",
      defaultLang: null,
      opensIn: "both",
    });
  });

  it("opens a Hindi exam with no registry default in English", () => {
    expect(chapterLangSwitch({ exam: getExamBySlug("ssc-cgl"), rows: [tr("hi")] })?.opensIn).toBe("en");
  });

  it("offers no switch on an English-only exam", () => {
    expect(chapterLangSwitch({ exam: getExamBySlug("karnataka-12"), rows: [english, english] })).toBeNull();
  });

  it("offers no switch where no question on the page is translated, even on a bilingual exam", () => {
    expect(chapterLangSwitch({ exam: getExamBySlug("mh-ssc-10"), rows: [english] })).toBeNull();
    expect(chapterLangSwitch({ exam: getExamBySlug("up-board-12"), rows: [] })).toBeNull();
  });
});

describe("the chapter page wires the switch", () => {
  const page = readFileSync("src/app/questions/[examSlug]/[subjectSlug]/[chapterSlug]/page.tsx", "utf8");
  const questions = readFileSync("src/app/questions/_components/ChapterQuestions.tsx", "utf8");

  it("decides it on the server and passes the exam's default language down", () => {
    expect(page).toContain("chapterLangSwitch(");
    expect(page).toContain("<QuestionLangDefaultProvider");
  });

  // Owner, 2027-01-02: beside "About this chapter", not in a row of its own.
  it("renders the switch once, on the About this chapter line, with the exam's default", () => {
    expect(questions).not.toContain("QuestionLangSwitch");
    expect(page.match(/<QuestionLangSwitch\b/g)).toHaveLength(1);
    const at = page.indexOf("<QuestionLangSwitch");
    expect(at).toBeLessThan(page.indexOf('summary="About this chapter"'));
    expect(page.indexOf("<QuestionLangDefaultProvider")).toBeLessThan(at);
  });
});
