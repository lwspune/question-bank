import { describe, it, expect } from "vitest";
import { PAPERS, CATALOG, SANSKRIT_DIR } from "../scripts/mh-ssc-10/config";
import { languageIssues, type PaperQuestion } from "../scripts/mh-ssc-10/lib";
import { existsSync, readFileSync } from "node:fs";
import { questionsJsonPath } from "../scripts/mh-ssc-10/config";
import { MH_PATTERNS, sscPatternFor } from "../scripts/question-papers/mhPatterns";
import { mhManifest } from "../src/lib/questionPapers/mhPattern";
import { slugify } from "../src/lib/slug";
import { slugifyName } from "../src/lib/questions/slugs";

// The SANSKRIT papers: the full paper (संस्कृत संपूर्ण, code 27, 80 marks, book
// आमोदः) and the composite paper (संस्कृत संयुक्त, 40 marks, book आनन्दः). The
// board publishes neither, so the sources are third-party scans of the board's
// print; year, month and code are read from each cover.
const FULL = "Sanskrit";
const COMPOSITE = "Sanskrit (Composite)";

describe("mh-ssc-10 Sanskrit papers", () => {
  const cases: Array<[string, string, number, string, string, string]> = [
    ["san-2020", FULL, 2020, "March", "N 327", "MH_SSC_10_Sanskrit_2020_March_N-327.pdf"],
    ["san-2022", FULL, 2022, "March", "N 677", "MH_SSC_10_Sanskrit_2022_March_N-677.pdf"],
    ["san-2023", FULL, 2023, "March", "N 880", "MH_SSC_10_Sanskrit_2023_March_N-880.pdf"],
    ["san-2024", FULL, 2024, "March", "N 586", "MH_SSC_10_Sanskrit_2024_March_N-586.pdf"],
    ["san-2025", FULL, 2025, "February", "N 782", "MH_SSC_10_Sanskrit_2025_February_N-782.pdf"],
    ["san-2026", FULL, 2026, "February", "N 882", "MH_SSC_10_Sanskrit_2026_February_N-882.pdf"],
    // maharashtrastudy.com labels N 340 "2022"; its cover reads March 2020.
    ["sanc-2020", COMPOSITE, 2020, "March", "N 340", "MH_SSC_10_Sanskrit_Composite_2020_March_N-340.pdf"],
    ["sanc-2022", COMPOSITE, 2022, "March", "N 690", "MH_SSC_10_Sanskrit_Composite_2022_March_N-690.pdf"],
    ["sanc-2023", COMPOSITE, 2023, "March", "N 893", "MH_SSC_10_Sanskrit_Composite_2023_March_N-893.pdf"],
    ["sanc-2024", COMPOSITE, 2024, "March", "N 599", "MH_SSC_10_Sanskrit_Composite_2024_March_N-599.pdf"],
    ["sanc-2025", COMPOSITE, 2025, "February", "N 795", "MH_SSC_10_Sanskrit_Composite_2025_February_N-795.pdf"],
    ["sanc-2026", COMPOSITE, 2026, "February", "N 895", "MH_SSC_10_Sanskrit_Composite_2026_February_N-895.pdf"],
  ];

  it.each(cases)("registers %s as its cover reads", (id, subject, year, month, code, file) => {
    const p = PAPERS[id];
    expect(p).toBeDefined();
    expect(p.subjectName).toBe(subject);
    expect(p.year).toBe(year);
    expect(p.month).toBe(month);
    expect(p.paperCode).toBe(code);
    expect(p.pdf.startsWith(SANSKRIT_DIR)).toBe(true);
    expect(p.pdf.endsWith(file)).toBe(true);
    expect(p.language).toBe("sa");
    expect(p.answerStyle).toBe("board");
    expect(p.answersLater).toBeUndefined();
    expect(p.note).toContain(String(year));
    expect(p.note).not.toContain("\u2014");
  });

  it("keeps the dedup key in the lane's canonical form, distinct per paper", () => {
    expect(PAPERS["san-2026"].sourceFile).toBe("MH_SSC_10_Sanskrit_2026.pdf");
    expect(PAPERS["sanc-2026"].sourceFile).toBe("MH_SSC_10_Sanskrit_Composite_2026.pdf");
    const files = cases.map(([id]) => PAPERS[id].sourceFile);
    expect(new Set(files).size).toBe(files.length);
  });

  it("registers no other Sanskrit paper", () => {
    const ids = Object.keys(PAPERS).filter((id) => /^sanc?-/.test(id)).sort();
    expect(ids).toEqual(cases.map((c) => c[0]).sort());
  });
});

describe("Sanskrit catalogs", () => {
  // One chapter per textbook lesson, the book's grammar units as chapters, and
  // a chapter for unseen passages; in book order (chapters.order_index follows).
  it("lists the full paper's chapters in आमोदः order", () => {
    const chapters = Object.keys(CATALOG[FULL].chapters);
    expect(chapters[0]).toBe("सुगमसंस्कृतम् (Easy Sanskrit)");
    expect(chapters).toContain("आद्यकृषकः पृथुवैन्यः (The First Farmer, Prithu Vainya)");
    expect(chapters).toContain("अमूल्यं कमलम् (The Priceless Lotus)");
    expect(chapters).toContain("प्रतिपदं संस्कृतम् (Sanskrit at Every Step)");
    expect(chapters.at(-1)).toBe("अपठितम् (Unseen Passages)");
  });

  it("leaves out the full book's lessons that the composite book does not have", () => {
    const chapters = Object.keys(CATALOG[COMPOSITE].chapters);
    expect(chapters).not.toContain("अमूल्यं कमलम् (The Priceless Lotus)");
    expect(chapters).not.toContain("प्रतिपदं संस्कृतम् (Sanskrit at Every Step)");
    expect(chapters).toContain("संस्कृतनाट्ययुग्मम् (A Pair of Sanskrit Plays)");
  });

  // The composite paper sorts words into kinds and asks for the right form, task
  // kinds the full paper never sets (N 895 Q4(अ), Q4(आ)(4)).
  it("carries the composite paper's sorting and choose-the-form tasks", () => {
    const c = CATALOG[COMPOSITE].chapters;
    expect(c["शब्दरूपाणि (Noun and Pronoun Forms)"]).toContain("नाम-सर्वनाम-पृथक्करणम् (Sorting Nouns and Pronouns)");
    expect(c["धातुसाधित-विशेषणानि (Participles)"]).toContain("क्रियापद-धातुसाधित-पृथक्करणम् (Sorting Verbs and Participles)");
    expect(c["लकारजगत् (Tenses, Moods and Voice)"]).toContain("योग्यः पर्यायः (Choose the Right Form)");
  });

  // A Devanagari-only name slugifies to "" and would break /board and /questions URLs.
  it.each([FULL, COMPOSITE])("gives %s and every chapter and subtopic a non-empty, distinct slug", (subject) => {
    const cat = CATALOG[subject];
    expect(slugify(subject).length).toBeGreaterThan(0);
    const chapters = Object.keys(cat.chapters);
    for (const f of [slugify, slugifyName]) {
      const slugs = chapters.map(f);
      expect(slugs.every((s) => s.length > 0)).toBe(true);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
    for (const [chapter, subtopics] of Object.entries(cat.chapters)) {
      expect(subtopics.length, chapter).toBeGreaterThan(0);
      const slugs = subtopics.map(slugify);
      expect(slugs.every((s) => s.length > 0), chapter).toBe(true);
      expect(new Set(slugs).size, chapter).toBe(slugs.length);
    }
  });

  it("gives the two subjects distinct slugs", () => {
    expect(slugify(FULL)).not.toBe(slugify(COMPOSITE));
  });
});

// The paper is printed in Sanskrit, so a stem or passage that is mostly Latin
// letters is a slip. The answers are not held to it: each carries an English
// line, and a माध्यमभाषया task is answered in the medium language.
describe("languageIssues on a Sanskrit paper", () => {
  const row: PaperQuestion = {
    ref: "Q2(अ)(1)(ग)", format: "subjective", chapter: "x", subtopic: "y", difficulty: "EASY",
    stem: "पूर्णवाक्येन उत्तरं लिखत। कैः आनन्देन तालिकावादनम् आरब्धम् ?",
  };

  it("refuses an English stem or passage", () => {
    const english = "Answer the question in a full sentence from the passage.";
    expect(languageIssues({ ...row, stem: english }, "sa").map((f) => f.field)).toEqual(["stem"]);
    expect(languageIssues({ ...row, context: english }, "sa").map((f) => f.field)).toEqual(["context"]);
  });

  it("lets an English answer through", () => {
    const solution = "The spectators, excited, began to clap with joy when the shared meal began.";
    expect(languageIssues({ ...row, solution }, "sa")).toEqual([]);
  });

  it("still holds a Marathi paper's answer to Marathi", () => {
    const solution = "The spectators, excited, began to clap with joy when the shared meal began.";
    expect(languageIssues({ ...row, solution }, "mr").map((f) => f.field)).toEqual(["solution"]);
    expect(languageIssues({ ...row, solution }).map((f) => f.field)).toEqual(["solution"]);
  });
});

// /question-papers prints each paper with its marks: the full paper 80 (विभाग
// 8, 20, 18, 9, 17, 8), the composite 40 (6, 14, 10, 10). Every paper must fit
// its pattern exactly, or papers:build refuses it. The one exception: the only
// scan of the 2020 full paper lacks printed page 6, so Q2(आ) is short and the
// builder must REFUSE it rather than print a paper that does not add up.
// A composite stem word for word a full paper's is stored once, in the FULL
// subject (the hash is per exam). The composite paper page still needs it, so
// each composite paper names the full subject as where its repeats live.
describe("mh-ssc-10 Sanskrit composite repeats", () => {
  it("lets every composite paper take a repeat from the full subject, and only that", () => {
    for (const p of Object.values(PAPERS).filter((x) => /^sanc?-/.test(x.id))) {
      expect(p.repeatsFrom).toEqual(p.id.startsWith("sanc-") ? [FULL] : undefined);
    }
  });
});

describe("mh-ssc-10 Sanskrit papers on /question-papers", () => {
  const fp = (q: { ref: string }) => q.ref;
  for (const paper of Object.values(PAPERS).filter((p) => /^sanc?-/.test(p.id))) {
    const path = questionsJsonPath(paper.id);
    const full = paper.id.startsWith("san-");
    it.skipIf(!existsSync(path))(`${paper.id} ${paper.id === "san-2020" ? "is refused (page 6 missing)" : `fits its pattern and scores ${full ? 80 : 40}`}`, () => {
      const name = sscPatternFor(paper.id);
      expect(name).toBe(full ? "sscSanskrit" : "sscSanskritComposite");
      const questions = JSON.parse(readFileSync(path, "utf8")) as Array<{ ref: string; stem: string }>;
      const res = mhManifest(
        { slug: paper.id, groupSlug: String(paper.year), title: paper.id, year: paper.year, sitting: paper.month, paperCode: paper.paperCode ?? null, questions: questions as never },
        MH_PATTERNS[name!],
        fp as never,
      );
      if (paper.id === "san-2020") {
        expect(res.ok).toBe(false);
        return;
      }
      expect(res.ok ? "ok" : res.reason).toBe("ok");
      if (res.ok) expect(res.manifest.totalMarks).toBe(full ? 80 : 40);
    });
  }
});
