import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { PAPERS, CATALOG, paperCatalogs, questionsJsonPath } from "../scripts/mh-ssc-10/config";
import { MH_PATTERNS, sscPatternFor } from "../scripts/question-papers/mhPatterns";
import { mhManifest, parseRef } from "../src/lib/questionPapers/mhPattern";
import { buildPaperRecords, answerStyleIssues, mergeGateRows, type PaperQuestion } from "../scripts/mh-ssc-10/lib";
import { slugify } from "../src/lib/slug";
import { slugifyName } from "../src/lib/questions/slugs";

// The ENGLISH LANGUAGE paper (first language, code 03, book English Kumarbharati)
// is a subject of its own, like the Marathi first-language paper. It is sat by
// English-medium students; the second-language English paper (code 17) is a
// different paper. March 2024-2026 are scans on disk; the supplementary sittings
// are the board's own PDFs (mahahsscboard.in, downloaded 2026-12-03). Dates and
// codes are read from each cover.
const SUBJECT = "English (First Language)";

describe("mh-ssc-10 English first-language papers", () => {
  const cases: Array<[string, number, string, string, string]> = [
    ["eng1-2024", 2024, "March", "N 580", "MH_SSC_10_English_2024.pdf"],
    ["eng1-2024-jul", 2024, "July", "N 382", "MH_SSC_10_English_2024_July.pdf"],
    ["eng1-2025", 2025, "March", "N 815", "MH_SSC_10_English_2025.pdf"],
    // The board lists it under "July 2025"; its cover prints 2025 VI 30.
    ["eng1-2025-jun", 2025, "June", "N 682", "MH_SSC_10_English_2025_June.pdf"],
    ["eng1-2026", 2026, "March", "N 915", "MH_SSC_10_English_2026.pdf"],
    ["eng1-2026-jun", 2026, "June", "N 382", "MH_SSC_10_English_2026_June.pdf"],
  ];

  it.each(cases)("registers %s as its cover reads", (id, year, month, code, file) => {
    const p = PAPERS[id];
    expect(p).toBeDefined();
    expect(p.subjectName).toBe(SUBJECT);
    expect(p.year).toBe(year);
    expect(p.month).toBe(month);
    expect(p.paperCode).toBe(code);
    expect(p.sourceFile).toBe(file);
    expect(p.pdf.endsWith(file)).toBe(true);
    expect(p.language).toBeUndefined();
    expect(p.answerStyle).toBe("board");
    expect(p.answersLater).toBe(true);
    expect(p.note).not.toContain("—");
  });

  it("registers no other English first-language paper", () => {
    const ids = Object.keys(PAPERS).filter((id) => id.startsWith("eng1-")).sort();
    expect(ids).toEqual(cases.map((c) => c[0]).sort());
  });

  it("marks only the language papers as answered in a second lane", () => {
    for (const p of Object.values(PAPERS)) {
      const language = p.id.startsWith("eng1-") || p.id.startsWith("mar1-");
      expect(p.answersLater === true, p.id).toBe(language);
    }
  });
});

describe("English (First Language) catalog", () => {
  const cat = CATALOG[SUBJECT];

  it("has the paper's six printed sections as chapters", () => {
    expect(Object.keys(cat.chapters)).toEqual([
      "Language Study",
      "Textual Passages",
      "Poetry",
      "Non-textual Passage",
      "Writing Skills",
      "Creative Writing",
    ]);
  });

  it("gives the subject and every chapter a non-empty, distinct URL slug", () => {
    expect(slugify(SUBJECT)).toBe("english-first-language");
    const chapters = Object.keys(cat.chapters);
    for (const f of [slugify, slugifyName]) {
      const slugs = chapters.map(f);
      expect(slugs.every((s) => s.length > 0)).toBe(true);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it("gives every subtopic a non-empty slug, distinct within its chapter", () => {
    for (const [chapter, subtopics] of Object.entries(cat.chapters)) {
      expect(subtopics.length, chapter).toBeGreaterThan(0);
      const slugs = subtopics.map(slugify);
      expect(slugs.every((s) => s.length > 0), chapter).toBe(true);
      expect(new Set(slugs).size, chapter).toBe(slugs.length);
    }
  });
});

describe("English language rows", () => {
  const row: PaperQuestion = {
    ref: "Q1(A)(A1)(1)",
    format: "subjective",
    chapter: "Language Study",
    subtopic: "Verbs and Verb Forms",
    difficulty: "EASY",
    stem: "Pick out the infinitive from the given sentence :\nEvery child is free to grow.",
    solution: "The infinitive is **to grow**.",
  };

  it("builds an English subjective row against the English catalog", () => {
    const { rows } = buildPaperRecords(paperCatalogs(PAPERS["eng1-2026"]), [row]);
    expect(rows).toHaveLength(1);
    expect(rows[0].subjectName).toBe(SUBJECT);
    expect(rows[0].questionFormat).toBe("subjective");
  });

  it("passes an English model answer through the board-answer gate", () => {
    expect(answerStyleIssues(row)).toEqual([]);
  });

  it("reads the printed activity numbers as levels of the reference", () => {
    expect(parseRef("Q1(A)(A1)(1)")).toEqual(["1", "A", "A1", "1"]);
    expect(parseRef("Q5(A)(A2)")).toEqual(["5", "A", "A2"]);
  });
});

// A language paper is merged before its answers exist (a second lane writes them
// and join-answers.ts folds them in), so merge.ts checks only the rows that carry
// one. Every other paper is merged with its answers and checks every row.
describe("mergeGateRows", () => {
  const q = (ref: string, solution?: string): PaperQuestion => ({
    ref, format: "subjective", chapter: "Language Study", subtopic: "Verbs and Verb Forms",
    difficulty: "EASY", stem: "Do as directed.", ...(solution ? { solution } : {}),
  });

  it("checks only answered rows on a paper answered later", () => {
    expect(mergeGateRows(PAPERS["eng1-2026"], [q("Q1"), q("Q2", "x")]).map((r) => r.ref)).toEqual(["Q2"]);
    expect(mergeGateRows(PAPERS["mar1-2026"], [q("Q1"), q("Q2", "x")]).map((r) => r.ref)).toEqual(["Q2"]);
  });

  it("checks every row on any other paper", () => {
    expect(mergeGateRows(PAPERS["alg-2024-jul"], [q("Q1"), q("Q2", "x")]).map((r) => r.ref)).toEqual(["Q1", "Q2"]);
  });
});

// /question-papers prints each paper with its marks: 80, in seven questions
// (Q1 10, Q2 20, Q3 10, Q4 15, Q5 5, Q6 10, Q7 10). Every transcribed paper of
// this family must fit sscEnglishFirst exactly, or papers:build refuses it.
describe("mh-ssc-10 English first-language papers on /question-papers", () => {
  const fp = (q: { ref: string }) => q.ref;
  for (const paper of Object.values(PAPERS).filter((p) => p.id.startsWith("eng1-"))) {
    const path = questionsJsonPath(paper.id);
    it.skipIf(!existsSync(path))(`${paper.id} fits its marks pattern and scores 80`, () => {
      const name = sscPatternFor(paper.id);
      expect(name).toBe("sscEnglishFirst");
      const questions = JSON.parse(readFileSync(path, "utf8")) as Array<{ ref: string; stem: string }>;
      const res = mhManifest(
        {
          slug: `english-first-language-${paper.year}`,
          groupSlug: String(paper.year),
          title: paper.id,
          year: paper.year,
          sitting: paper.month,
          paperCode: paper.paperCode ?? null,
          questions: questions as never,
        },
        MH_PATTERNS[name!],
        fp as never,
      );
      expect(res.ok ? "ok" : res.reason).toBe("ok");
    });
  }

  it("maps every English first-language id to its pattern", () => {
    for (const id of ["eng1-2024", "eng1-2025-jun", "eng1-2026-jun"]) expect(sscPatternFor(id)).toBe("sscEnglishFirst");
  });

  it("scores 80 on a paper built the way the March 2026 paper prints", () => {
    const refs = [
      ...[1, 2, 3, 4, 5].map((n) => `Q1(A)(A1)(${n})`),
      ...[1, 2, 3].map((n) => `Q1(A)(A2)(${n})`),
      "Q1(B)(1)", "Q1(B)(2)",
      ...["A1", "A2", "A3", "A4", "A5"].map((a) => `Q2(A)(${a})`),
      ...["B1", "B2", "B3", "B4", "B5"].map((a) => `Q2(B)(${a})`),
      "Q3(A)(A1)", "Q3(A)(A2)", "Q3(A)(A3)", "Q3(B)",
      ...["A1", "A2", "A3", "A4", "A5"].map((a) => `Q4(A)(${a})`), "Q4(B)",
      "Q5(A)(A1)", "Q5(A)(A2)",
      "Q6(A)(A1)", "Q6(A)(A2)", "Q6(B)(B1)", "Q6(B)(B2)",
      "Q7(A)(A1)", "Q7(A)(A2)", "Q7(B)(B1)", "Q7(B)(B2)",
    ];
    const res = mhManifest(
      { slug: "x", groupSlug: "2026", title: "x", year: 2026, sitting: "March", paperCode: null, questions: refs.map((ref) => ({ ref, stem: ref })) as never },
      MH_PATTERNS.sscEnglishFirst,
      fp as never,
    );
    expect(res.ok ? "ok" : res.reason).toBe("ok");
  });
});
