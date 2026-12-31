/**
 * Institute staff's PDF is laid out like their Word file (owner, 2026-12-31):
 * two columns on A4, options one below the other, the key as "1. (a)" with the
 * solution under it. Everyone else keeps the one-column PDF, which is read on
 * a phone. What a page LOOKS like needs a printed file (`npm run pdf:sample --
 * --two-column`); these pin which layout is asked for and what it holds.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { buildKeyHtml, buildPaperHtml } from "@/lib/export/pdf/paperHtml";
import { pdfLayoutFor } from "@/lib/export/staffFormat";
import type { QuestionRow } from "@/lib/questions/query";

function q(over: Partial<QuestionRow> = {}): QuestionRow {
  return {
    id: "q1",
    text: "What is two plus two?",
    context: null,
    solution: "Add them.",
    difficulty: "EASY",
    imageUrl: null,
    solutionImageUrl: null,
    setId: null,
    exam: { id: "e", name: "JEE Mains" },
    subject: { id: "s", name: "Maths" },
    chapter: { id: "c", name: "Arithmetic" },
    subtopic: { id: "t", name: "Addition" },
    questionNumber: null,
    pyqYear: 2016,
    pyqMonth: null,
    pyqNote: null,
    options: [
      { label: "A", text: "3", isCorrect: false, imageUrl: null },
      { label: "B", text: "4", isCorrect: true, imageUrl: null },
      { label: "C", text: "5", isCorrect: false, imageUrl: null },
      { label: "D", text: "6", isCorrect: false, imageUrl: null },
    ],
    ...over,
  };
}

const base = { title: "Test Paper", head: "", layout: "two-column" as const };
const main = (html: string) => html.slice(html.indexOf("<main>"), html.indexOf("</main>"));
const text = (html: string) => main(html).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

describe("pdfLayoutFor", () => {
  it("gives institute staff the two-column PDF", () => {
    expect(pdfLayoutFor({ isStaff: true, teacherSite: false })).toBe("two-column");
  });
  it("leaves students, and the teacher site, on one column", () => {
    expect(pdfLayoutFor({ isStaff: false, teacherSite: false })).toBe("one-column");
    expect(pdfLayoutFor({ isStaff: false, teacherSite: true })).toBe("one-column");
    expect(pdfLayoutFor({ isStaff: true, teacherSite: true })).toBe("one-column");
  });
  it("is what the route passes to the PDF builders", () => {
    const route = readFileSync(join(process.cwd(), "src/app/api/export/route.ts"), "utf8");
    expect(route).toContain("layout: pdfLayoutFor({ isStaff, teacherSite })");
  });
});

describe("the one-column PDF", () => {
  it("is the default and carries nothing of the two-column layout", () => {
    const { layout: _layout, ...plain } = base;
    for (const [bare, named] of [
      [buildPaperHtml({ ...plain, questions: [q()] }), buildPaperHtml({ ...plain, layout: "one-column", questions: [q()] })],
      [
        buildKeyHtml({ ...plain, questions: [q()], includeSolutions: true }),
        buildKeyHtml({ ...plain, layout: "one-column", questions: [q()], includeSolutions: true }),
      ],
    ]) {
      expect(bare).toBe(named);
      expect(bare).not.toContain("column-count");
      expect(bare).not.toContain("<script>");
      expect(bare).toContain("<body>");
    }
  });
});

describe("the two-column paper", () => {
  it("sets two columns on A4", () => {
    const html = buildPaperHtml({ ...base, questions: [q()] });
    expect(html).toContain("column-count: 2");
    expect(html).toContain("size: A4");
  });

  it("stacks even short options, one to a line", () => {
    const html = buildPaperHtml({ ...base, questions: [q()] });
    expect(html).toContain('class="opts stack"');
    expect(html).not.toContain('class="opts row"');
  });

  it("runs the number into the stem's first line", () => {
    const html = buildPaperHtml({ ...base, questions: [q(), q({ id: "q2" })] });
    expect(html).toMatch(/<div class="p"><span class="qn">1\.<\/span> What is/);
    expect(html).toMatch(/<div class="p"><span class="qn">2\.<\/span> What is/);
  });

  it("still numbers a stem that opens with a table", () => {
    const html = buildPaperHtml({ ...base, questions: [q({ text: "| a | b |\n|---|---|\n| 1 | 2 |" })] });
    expect(main(html).indexOf('<span class="qn">1.</span>')).toBeGreaterThan(-1);
    expect(main(html).indexOf('<span class="qn">1.</span>')).toBeLessThan(main(html).indexOf("<table"));
  });

  it("keeps a board paper's own number, marks and OR", () => {
    const printedOf = new Map([["q1", { number: "18 (b)", marks: 3, orBefore: true }]]);
    expect(text(buildPaperHtml({ ...base, questions: [q()], printedOf }))).toMatch(/^OR18 \(b\)\. What is two plus two\? \[3\]/);
  });

  it("prints a set's passage once, and the institute's name", () => {
    const sib = (id: string) => q({ id, setId: "set", context: "Read this." });
    const html = buildPaperHtml({ ...base, questions: [sib("a"), sib("b")], teacherHeader: { name: "Sunrise Academy", logo: null } });
    expect(main(html).match(/Read this\./g)).toHaveLength(1);
    expect(text(html)).toContain("Common context for questions 1-2:");
    expect(html).toContain("Sunrise Academy");
  });
});

describe("the two-column key", () => {
  const key = (over: Partial<QuestionRow>, includeSolutions = true) =>
    text(buildKeyHtml({ ...base, questions: [q(over)], includeSolutions }));

  it("prints number and letter, then the solution, with no answer table", () => {
    const html = buildKeyHtml({ ...base, questions: [q()], includeSolutions: true });
    expect(html).not.toContain('class="keygrid"');
    expect(text(html)).toBe("1. (b)Solution: Add them.");
    expect(html).toContain("Answer Key");
  });
  it("prints the letters alone without solutions", () => {
    expect(key({}, false)).toBe("1. (b)");
  });
  it("prints a numeric answer, a model answer and a cancelled question as Word does", () => {
    expect(key({ questionFormat: "numeric", numericAnswer: 976, options: [] })).toBe("1. Answer: 976Solution: Add them.");
    expect(key({ questionFormat: "subjective", options: [] }, false)).toBe("1. Model answer: Add them.");
    expect(key({ questionFormat: "subjective", solution: null, options: [] })).toContain("model answer pending");
    expect(key({ cancelledNote: "Dropped by NTA." })).toBe("1. Cancelled. Dropped by NTA.");
  });
  it("prints a solution's figure only with solutions", () => {
    const over = { questions: [q({ solutionImageUrl: "p" })], images: new Map([["p", "data:x"]]) };
    expect(buildKeyHtml({ ...base, ...over, includeSolutions: true })).toContain('src="data:x"');
    expect(buildKeyHtml({ ...base, ...over, includeSolutions: false })).not.toContain('src="data:x"');
  });
});
