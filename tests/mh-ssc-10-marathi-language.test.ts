import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { PAPERS, CATALOG, paperCatalogs, questionsJsonPath } from "../scripts/mh-ssc-10/config";
import { MH_PATTERNS, sscPatternFor } from "../scripts/question-papers/mhPatterns";
import { mhManifest } from "../src/lib/questionPapers/mhPattern";
import { buildPaperRecords, answerStyleIssues, languageIssues, joinAnswers, type PaperQuestion } from "../scripts/mh-ssc-10/lib";
import { slugify } from "../src/lib/slug";
import { slugifyName } from "../src/lib/questions/slugs";

// The MARATHI LANGUAGE paper (first language, code 01, book Kumarbharati) is a
// subject of its own, printed in Marathi only. Unlike the Marathi-medium prints of
// the other subjects (stored as translations of an English row), it has no
// English twin, so its rows are Marathi. The six papers are the board's own PDFs
// (mahahsscboard.in, 2024-2026); dates and codes are read from each cover.
const SUBJECT = "Marathi (First Language)";

describe("mh-ssc-10 Marathi first-language papers", () => {
  const cases: Array<[string, number, string, string, string]> = [
    ["mar1-2024", 2024, "March", "N 501", "MH_SSC_10_Marathi_First_Language_2024.pdf"],
    ["mar1-2024-jul", 2024, "July", "N 301", "MH_SSC_10_Marathi_First_Language_2024_July.pdf"],
    ["mar1-2025", 2025, "March", "N 701", "MH_SSC_10_Marathi_First_Language_2025.pdf"],
    // The board lists it under "July 2025"; its cover prints 2025 VI 24.
    ["mar1-2025-jun", 2025, "June", "N 601", "MH_SSC_10_Marathi_First_Language_2025_June.pdf"],
    ["mar1-2026", 2026, "March", "N 801", "MH_SSC_10_Marathi_First_Language_2026.pdf"],
    ["mar1-2026-jun", 2026, "June", "N 301", "MH_SSC_10_Marathi_First_Language_2026_June.pdf"],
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
    expect(p.language).toBe("mr");
    expect(p.answerStyle).toBe("board");
    expect(p.note).not.toContain("—");
  });

  it("registers no other Marathi first-language paper", () => {
    const ids = Object.keys(PAPERS).filter((id) => id.startsWith("mar1-")).sort();
    expect(ids).toEqual(cases.map((c) => c[0]).sort());
  });

  it("leaves every other paper's language unset", () => {
    for (const p of Object.values(PAPERS)) if (!p.id.startsWith("mar1-")) expect(p.language).toBeUndefined();
  });
});

describe("Marathi (First Language) catalog", () => {
  const cat = CATALOG[SUBJECT];

  it("has the paper's five printed sections as chapters", () => {
    expect(Object.keys(cat.chapters)).toEqual([
      "गद्य (Prose)",
      "पद्य (Poetry)",
      "स्थूलवाचन (Supplementary Reading)",
      "भाषाभ्यास (Language Study)",
      "उपयोजित लेखन (Applied Writing)",
    ]);
  });

  // A Devanagari-only name slugifies to "" and would break /board and /questions URLs.
  it("gives the subject and every chapter a non-empty, distinct URL slug", () => {
    expect(slugify(SUBJECT)).toBe("marathi-first-language");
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

describe("Marathi language rows", () => {
  const row: PaperQuestion = {
    ref: "Q4(अ)(3)",
    format: "subjective",
    chapter: "भाषाभ्यास (Language Study)",
    subtopic: "वाक्प्रचार (Idioms)",
    difficulty: "EASY",
    stem: "पुढील वाक्प्रचाराचा अर्थ सांगून तो वाक्यात उपयोग करा : कान देऊन ऐकणे",
    solution: "**अर्थ:** लक्षपूर्वक ऐकणे.\n\n**वाक्य:** गुरुजींचे बोलणे सर्व विद्यार्थी कान देऊन ऐकत होते.",
  };

  it("builds a Marathi subjective row against the Marathi catalog", () => {
    const { rows } = buildPaperRecords(paperCatalogs(PAPERS["mar1-2026"]), [row]);
    expect(rows).toHaveLength(1);
    expect(rows[0].subjectName).toBe(SUBJECT);
    expect(rows[0].questionFormat).toBe("subjective");
  });

  it("passes a Marathi model answer through the board-answer gate", () => {
    expect(answerStyleIssues(row)).toEqual([]);
  });

  it("accepts a row that is Marathi in stem, passage and answer", () => {
    expect(languageIssues({ ...row, context: "भाषेमध्ये अनेक शब्द सतत येत असतात, कारण ती नदीसारखी प्रवाही असते." })).toEqual([]);
  });

  it("refuses an English stem, passage or answer on a Marathi paper", () => {
    const english = "Explain the meaning of the idiom and use it in a sentence of your own.";
    expect(languageIssues({ ...row, stem: english }).map((f) => f.field)).toEqual(["stem"]);
    expect(languageIssues({ ...row, context: english }).map((f) => f.field)).toEqual(["context"]);
    expect(languageIssues({ ...row, solution: english }).map((f) => f.field)).toEqual(["solution"]);
  });

  it("lets the printed English words of a technical-terms item through", () => {
    // Q4(आ)(4) prints English words to render in Marathi; the stem stays Marathi-led.
    const terms = { ...row, stem: "खालील शब्दांना प्रचलित मराठी भाषेतील शब्द लिहा :\n(i) Bio-data\n(ii) Mobile", solution: "(i) स्वपरिचयपत्र\n(ii) भ्रमणध्वनी" };
    expect(languageIssues(terms)).toEqual([]);
  });
});

// Answers are written by a second lane into <id>.a<N>.solutions.json and folded
// into the questions file by ref. A stray or repeated ref is a mistake to stop on;
// a question left without an answer is reported, never silently shipped empty.
describe("joinAnswers", () => {
  const q = (ref: string, solution?: string): PaperQuestion => ({
    ref, format: "subjective", chapter: "गद्य (Prose)", subtopic: "स्वमत (Personal Opinion)",
    difficulty: "EASY", stem: "स्वमत लिहा.", ...(solution ? { solution } : {}),
  });

  it("sets each question's solution from its ref, keeping the questions' order", () => {
    const { questions, missing } = joinAnswers([q("Q1"), q("Q2")], [{ ref: "Q2", solution: "दुसरे" }, { ref: "Q1", solution: "पहिले" }]);
    expect(questions.map((x) => [x.ref, x.solution])).toEqual([["Q1", "पहिले"], ["Q2", "दुसरे"]]);
    expect(missing).toEqual([]);
  });

  it("reports questions with no answer and leaves their solution unset", () => {
    const { questions, missing } = joinAnswers([q("Q1"), q("Q2")], [{ ref: "Q1", solution: "पहिले" }]);
    expect(missing).toEqual(["Q2"]);
    expect(questions[1].solution).toBeUndefined();
  });

  it("replaces an older solution rather than keeping it", () => {
    expect(joinAnswers([q("Q1", "जुने")], [{ ref: "Q1", solution: "नवे" }]).questions[0].solution).toBe("नवे");
  });

  it("refuses an answer whose ref is not a question", () => {
    expect(() => joinAnswers([q("Q1")], [{ ref: "Q9", solution: "x" }])).toThrow(/Q9/);
  });

  it("refuses two answers for one ref", () => {
    expect(() => joinAnswers([q("Q1")], [{ ref: "Q1", solution: "a" }, { ref: "Q1", solution: "b" }])).toThrow(/Q1/);
  });

  it("refuses an empty answer", () => {
    expect(() => joinAnswers([q("Q1")], [{ ref: "Q1", solution: "  " }])).toThrow(/Q1/);
  });
});

// /question-papers prints each paper with its marks. The Marathi paper prints 80:
// प्रश्न 1 [18], 2 [16], 3 any two [6], 4 [16], 5 [24]. Every transcribed paper of
// this family must fit sscMarathiFirst exactly, or papers:build refuses it.
describe("mh-ssc-10 Marathi first-language papers on /question-papers", () => {
  const fp = (q: { ref: string }) => q.ref;
  for (const paper of Object.values(PAPERS).filter((p) => p.id.startsWith("mar1-"))) {
    const path = questionsJsonPath(paper.id);
    it.skipIf(!existsSync(path))(`${paper.id} fits its marks pattern and scores 80`, () => {
      const name = sscPatternFor(paper.id);
      expect(name).toBe("sscMarathiFirst");
      const questions = JSON.parse(readFileSync(path, "utf8")) as Array<{ ref: string; stem: string }>;
      const res = mhManifest(
        {
          slug: `marathi-first-language-${paper.year}`,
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
});
