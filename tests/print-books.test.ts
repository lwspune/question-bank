import { describe, expect, it } from "vitest";
import {
  aboutPageXml,
  answerKeyText,
  bookTableRows,
  insertAbout,
  linkSharedContexts,
  orderChapters,
  orderSubjects,
  printName,
  richBlock,
  richInline,
  sortChapterQuestions,
  type PrintQuestion,
} from "../scripts/print-books/lib";

function q(over: Partial<PrintQuestion> & { id: string }): PrintQuestion {
  return {
    context: null,
    setId: null,
    questionNumber: null,
    pyqYear: null,
    pyqNote: null,
    subtopic: null,
    questionFormat: "mcq",
    numericAnswer: null,
    numericAnswerMax: null,
    options: [],
    ...over,
  };
}

describe("linkSharedContexts", () => {
  it("links questions that carry the same passage but no set, so it prints once", () => {
    const passage = "Read the passage and answer.";
    const out = linkSharedContexts([
      q({ id: "a", context: passage }),
      q({ id: "b", context: `  ${passage}\n` }),
      q({ id: "c", context: "Another passage" }),
      q({ id: "d" }),
    ]);
    const byId = new Map(out.map((r) => [r.id, r]));
    expect(byId.get("a")!.setId).toBeTruthy();
    expect(byId.get("a")!.setId).toBe(byId.get("b")!.setId);
    // a passage used once is not a set, and a question without one is untouched
    expect(byId.get("c")!.setId).toBeNull();
    expect(byId.get("d")!.setId).toBeNull();
  });

  it("keeps a real set as it is", () => {
    const out = linkSharedContexts([
      q({ id: "a", context: "P", setId: "s1" }),
      q({ id: "b", context: "P", setId: "s1" }),
    ]);
    expect(out.map((r) => r.setId)).toEqual(["s1", "s1"]);
  });

  it("does not mutate its input", () => {
    const input = [q({ id: "a", context: "P" }), q({ id: "b", context: "P" })];
    linkSharedContexts(input);
    expect(input[0].setId).toBeNull();
  });
});

describe("sortChapterQuestions", () => {
  it("keeps the questions of one passage together, in question-number order", () => {
    const sub = { id: "s", name: "RC" };
    const rows = linkSharedContexts([
      q({ id: "p2", context: "P", questionNumber: "12", subtopic: sub }),
      q({ id: "x", questionNumber: "5", subtopic: sub }),
      q({ id: "p1", context: "P", questionNumber: "11", subtopic: sub }),
      q({ id: "y", questionNumber: "13", subtopic: sub }),
    ]);
    const ids = sortChapterQuestions(rows, new Map([["s", 0]])).map((r) => r.id);
    expect(ids.indexOf("p2")).toBe(ids.indexOf("p1") + 1);
  });

  it("puts subtopics in their order, past-year (newest first) before practice", () => {
    const a = { id: "a", name: "A" };
    const b = { id: "b", name: "B" };
    const rows = [
      q({ id: "b-prac", subtopic: b }),
      q({ id: "a-prac", subtopic: a }),
      q({ id: "a-2022", subtopic: a, pyqYear: 2022 }),
      q({ id: "a-2026", subtopic: a, pyqYear: 2026 }),
    ];
    const ids = sortChapterQuestions(rows, new Map([["a", 0], ["b", 1]])).map((r) => r.id);
    expect(ids).toEqual(["a-2026", "a-2022", "a-prac", "b-prac"]);
  });
});

describe("answerKeyText", () => {
  const opt = (label: string, isCorrect: boolean) => ({ label, isCorrect });
  it("numbers from 1, lower-cases letters and keeps number and letter together", () => {
    const text = answerKeyText([
      q({ id: "1", options: [opt("A", false), opt("B", true)] }),
      q({ id: "2", options: [opt("C", true), opt("D", true)] }),
    ]);
    expect(text).toBe("**1**\u00a0(b)\u2003 **2**\u00a0(c,\u00a0d)");
  });

  it("prints a numeric answer, a range, and a dash where there is no key", () => {
    const text = answerKeyText([
      q({ id: "1", questionFormat: "numeric", numericAnswer: 2.5 }),
      q({ id: "2", questionFormat: "numeric", numericAnswer: 1, numericAnswerMax: 2 }),
      q({ id: "3", options: [opt("A", false)] }),
      q({ id: "4", questionFormat: "subjective" }),
    ]);
    expect(text).toBe("**1**\u00a0(2.5)\u2003 **2**\u00a0(1 to 2)\u2003 **3**\u00a0(–)\u2003 **4**\u00a0(written)");
  });
});

describe("orderSubjects", () => {
  it("follows the paper's order, then the rest as given", () => {
    expect(orderSubjects(["English", "Economics", "Mathematics", "Reasoning"], ["Mathematics", "Reasoning", "English"])).toEqual([
      "Mathematics",
      "Reasoning",
      "English",
      "Economics",
    ]);
  });
  it("drops a paper subject the bank does not have", () => {
    expect(orderSubjects(["English"], ["Mathematics", "English"])).toEqual(["English"]);
  });
});

describe("orderChapters", () => {
  const ch = (subject: string, name: string, orderIndex = 0, notesPos: number | null = null) => ({ subject, name, orderIndex, notesPos });
  it("uses an override list when the exam has one", () => {
    const out = orderChapters([ch("Maths", "B"), ch("Maths", "A"), ch("English", "Z")], ["Maths", "English"], {
      Maths: ["A", "B"],
    });
    expect(out.map((c) => c.name)).toEqual(["A", "B", "Z"]);
  });
  it("refuses an override that misses a chapter, so nothing prints out of place", () => {
    expect(() => orderChapters([ch("Maths", "B"), ch("Maths", "C")], ["Maths"], { Maths: ["B"] })).toThrow(/Maths \/ C/);
  });
  it("otherwise uses the notes order, then the bank order, then the name", () => {
    const out = orderChapters(
      [ch("M", "Late", 0, null), ch("M", "Second", 5, 1), ch("M", "First", 9, 0), ch("M", "Bank1", 1, null)],
      ["M"]
    );
    expect(out.map((c) => c.name)).toEqual(["First", "Second", "Late", "Bank1"]);
  });
});

describe("printName", () => {
  it("puts a colon where the taxonomy has an em dash", () => {
    expect(printName("Indian Geography — Physical Features")).toBe("Indian Geography: Physical Features");
  });
});

describe("richInline / richBlock (notes to HTML for pandoc)", () => {
  it("keeps bold that wraps maths as one bold run", () => {
    expect(richInline("x is **rational if \\(n\\) is a square** here")).toBe(
      "x is <strong>rational if \\(n\\) is a square</strong> here"
    );
  });
  it("escapes HTML outside and inside maths", () => {
    expect(richInline("a < b and \\(x<y\\) & c")).toBe("a &lt; b and \\(x&lt;y\\) &amp; c");
  });
  it("leaves a star inside maths alone and makes *word* italic", () => {
    expect(richInline("the *mean* is \\(a*b\\)")).toBe("the <em>mean</em> is \\(a*b\\)");
  });
  it("turns `- ` lines into a list and blank lines into paragraphs", () => {
    expect(richBlock("Intro line\n- one\n- **two**\n\nLast")).toBe(
      "<p>Intro line</p><ul><li>one</li><li><strong>two</strong></li></ul><p>Last</p>"
    );
  });
});

describe("bookTableRows", () => {
  it("counts chapters and items per subject in the book's order, with a total row", () => {
    const rows = bookTableRows(
      [
        { subject: "English", chapter: "Vocabulary", n: 30 },
        { subject: "Mathematics", chapter: "Number System", n: 50 },
        { subject: "Mathematics", chapter: "Algebra", n: 20 },
        { subject: "English", chapter: "Vocabulary", n: 5 },
      ],
      ["Mathematics", "English"]
    );
    expect(rows).toEqual([
      ["Mathematics", "2", "70"],
      ["English", "1", "35"],
      ["Total", "3", "105"],
    ]);
  });
  it("throws on a subject missing from the order", () => {
    expect(() => bookTableRows([{ subject: "Art", chapter: "X", n: 1 }], ["Mathematics"])).toThrow(/Art/);
  });
});

describe("aboutPageXml", () => {
  const page = {
    heading: "About the A & B exam",
    blocks: [
      { kind: "para" as const, text: "Run by **the board**." },
      { kind: "table" as const, header: ["Part", "Questions"], rows: [["Part 1", "Q1-75"]] },
      { kind: "bullets" as const, items: ["One", "Two"] },
    ],
  };
  const xml = aboutPageXml(page, { title: "In this book", header: ["Subject", "Chapters", "Questions"], rows: [["Total", "3", "105"]], lines: ["Answer key after each chapter."] });
  it("escapes text and renders bold, tables and bullets", () => {
    expect(xml).toContain("About the A &amp; B exam");
    expect(xml).toMatch(/<w:b\/>[\s\S]*?the board/);
    expect(xml.match(/<w:tbl>/g)).toHaveLength(2);
    expect(xml).toContain("Q1-75");
    expect(xml).toContain("In this book");
    expect(xml).toContain("Answer key after each chapter.");
    expect(xml).not.toContain("**");
  });
  it("stays out of the index (no outline levels) and ends its own one-column A4 section", () => {
    expect(xml).not.toContain("outlineLvl");
    expect(xml).not.toContain("pStyle");
    const tail = xml.slice(xml.lastIndexOf("<w:p>"));
    expect(tail).toMatch(/<w:sectPr>[\s\S]*w:w="11906"[\s\S]*<w:cols w:num="1"/);
  });
});

describe("insertAbout", () => {
  it("puts the page just before the index mark", () => {
    const doc = `<w:body><w:p>title</w:p><w:p><w:r><w:t>[[INDEX]]</w:t></w:r></w:p><w:p>rest</w:p></w:body>`;
    const out = insertAbout(doc, "<w:p>ABOUT</w:p>");
    expect(out).toBe(`<w:body><w:p>title</w:p><w:p>ABOUT</w:p><w:p><w:r><w:t>[[INDEX]]</w:t></w:r></w:p><w:p>rest</w:p></w:body>`);
  });
  it("throws without an index mark", () => {
    expect(() => insertAbout("<w:body></w:body>", "<w:p/>")).toThrow(/index/i);
  });
});
