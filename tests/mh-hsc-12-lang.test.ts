import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { PAPERS, CATALOG, paperCatalogs, paperMeta, paperSlugs, patternFor, questionsJsonPath } from "../scripts/mh-hsc-12-lang/config";
import { MH_PATTERNS } from "../scripts/question-papers/mhPatterns";
import { mhManifest } from "../src/lib/questionPapers/mhPattern";
import { buildPaperRecords, answerStyleIssues, type PaperQuestion } from "../scripts/mh-ssc-10/lib";
import { slugify } from "../src/lib/slug";
import { slugifyName } from "../src/lib/questions/slugs";

// MH HSC Class 12 language papers (2026-12-18). English is the compulsory
// first paper (code 01) for every stream. The board publishes it: its session
// archives (February/July 2024, February/July 2025) and its Question Paper page
// (2026). Every date and code below is read from the paper's own cover, never
// from the board's label: the board files J-311 under "July 2025", its cover
// prints 2025 VI 24.
const ENGLISH = "English";

describe("mh-hsc-12 English papers", () => {
  const cases: Array<[string, number, string, string, string]> = [
    ["eng-2024-feb", 2024, "February", "J-801", "MH_HSC_12_English_2024_February_J-801.pdf"],
    ["eng-2024-jul", 2024, "July", "J-101", "MH_HSC_12_English_2024_July_J-101.pdf"],
    ["eng-2025-feb", 2025, "February", "J-251", "MH_HSC_12_English_2025_February_J-251.pdf"],
    ["eng-2025-jun", 2025, "June", "J-311", "MH_HSC_12_English_2025_June_J-311.pdf"],
    ["eng-2026-feb", 2026, "February", "J-101", "MH_HSC_12_English_2026_February_J-101.pdf"],
    // No date box on this cover; it prints "DATE : 16/06/2026".
    ["eng-2026-jun", 2026, "June", "J-201", "MH_HSC_12_English_2026_June_J-201.pdf"],
  ];

  it.each(cases)("registers %s as its cover reads", (id, year, month, code, file) => {
    const p = PAPERS[id];
    expect(p).toBeDefined();
    expect(p.subjectName).toBe(ENGLISH);
    expect(p.year).toBe(year);
    expect(p.month).toBe(month);
    expect(p.paperCode).toBe(code);
    expect(p.pdf.endsWith(file)).toBe(true);
    expect(p.sourceFile).toBe(`MH_HSC_12_English_${year}_${month}.pdf`);
    expect(p.answerStyle).toBe("board");
    expect(p.answersLater).toBe(true);
    expect(p.note).toContain(`${month} ${year}`);
    expect(p.note).not.toMatch(/[—–]/);
  });

  it("registers no other English paper", () => {
    const ids = Object.keys(PAPERS).filter((id) => id.startsWith("eng-")).sort();
    expect(ids).toEqual(cases.map((c) => c[0]).sort());
  });

  it("gives every paper its own source file (the dedup and rollback key)", () => {
    const files = Object.values(PAPERS).map((p) => p.sourceFile);
    expect(new Set(files).size).toBe(files.length);
  });

  // The rest of the HSC bank names a paper "<subject>-<year>-<month>" on
  // /question-papers, grouped by "<year>-<month>" (scripts/question-papers/build.ts).
  it("names each paper's page the way the other HSC papers are named", () => {
    expect(paperSlugs(PAPERS["eng-2024-feb"])).toEqual({ slug: "english-2024-february", groupSlug: "2024-february" });
    expect(paperSlugs(PAPERS["eng-2025-jun"])).toEqual({ slug: "english-2025-june", groupSlug: "2025-june" });
  });
});

describe("HSC English catalog", () => {
  const cat = CATALOG[ENGLISH];

  it("has the paper's printed parts as chapters, in paper order", () => {
    expect(Object.keys(cat.chapters)).toEqual([
      "Prose",
      "Language Study",
      "Summary and Mind Mapping",
      "Poetry",
      "Writing Skills",
      "Novel",
    ]);
  });

  it("gives every chapter a non-empty, distinct URL slug", () => {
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

  it("files each of the three textbook novels under Novel", () => {
    expect(cat.chapters["Novel"]).toEqual(
      expect.arrayContaining(["To Sir, With Love", "Around the World in Eighty Days", "The Sign of Four"]),
    );
  });
});

describe("HSC English rows", () => {
  const row: PaperQuestion = {
    ref: "Q1(B)(B1)(1)",
    format: "subjective",
    chapter: "Language Study",
    subtopic: "Direct and Indirect Speech",
    difficulty: "EASY",
    stem: 'Avneesh said, "Sanchit, what are you doing in the garden at this time?"',
    solution: "Avneesh asked Sanchit what he was doing in the garden at that time.",
  };

  it("builds a subjective row against the HSC English catalog", () => {
    const { rows, flags } = buildPaperRecords(paperCatalogs(PAPERS["eng-2024-feb"]), [row]);
    expect(rows).toHaveLength(1);
    expect(rows[0].subjectName).toBe(ENGLISH);
    expect(rows[0].questionFormat).toBe("subjective");
    expect(flags).toEqual([]);
  });

  it("refuses a chapter the catalog does not have", () => {
    expect(() => buildPaperRecords(paperCatalogs(PAPERS["eng-2024-feb"]), [{ ...row, chapter: "Grammar" }])).toThrow(/not in the English catalog/);
  });

  it("passes an English model answer through the board-answer gate", () => {
    expect(answerStyleIssues(row)).toEqual([]);
  });
});

// /question-papers prints each paper with its marks: 80 in five questions
// (Q1 16, Q2 18, Q3 14, Q4 16, Q5 16), the same skeleton on all six papers.
// A transcribed paper that does not fit hscEnglish is refused by papers:build.
describe("HSC English papers on /question-papers", () => {
  const fp = (q: { ref: string }) => q.ref;
  const manifest = (refs: string[]) =>
    mhManifest(
      { slug: "x", groupSlug: "2024-february", title: "x", year: 2024, sitting: "February", paperCode: null, questions: refs.map((ref) => ({ ref, stem: ref })) as never },
      MH_PATTERNS.hscEnglish,
      fp as never,
    );

  // As February 2024 prints it: six activities a passage, the grammar items one
  // row each, every writing task offered three ways, two novel questions a part.
  const feb2024 = [
    ...["A1", "A2", "A3", "A4", "A5", "A6"].map((a) => `Q1(A)(${a})`),
    "Q1(B)(B1)(1)", "Q1(B)(B1)(2)", "Q1(B)(B1)(3)", "Q1(B)(B2)",
    ...["A1", "A2", "A3", "A4", "A5", "A6"].map((a) => `Q2(A)(${a})`),
    "Q2(B)", "Q2(C)",
    ...["A1", "A2", "A3", "A4", "A5"].map((a) => `Q3(A)(${a})`),
    "Q3(B)",
    ...["A", "B", "C", "D"].flatMap((g) => ["i", "ii", "iii"].map((x) => `Q4(${g})(${x})`)),
    ...["A", "B", "C", "D"].flatMap((g) => ["i", "ii"].map((x) => `Q5(${g})(${x})`)),
  ];

  it("scores 80 on a paper built the way February 2024 prints", () => {
    const res = manifest(feb2024);
    expect(res.ok ? "ok" : res.reason).toBe("ok");
  });

  it("refuses a paper with a writing task missing", () => {
    const res = manifest(feb2024.filter((r) => !r.startsWith("Q4(D)")));
    expect(res.ok).toBe(false);
  });

  it("maps every English paper to hscEnglish", () => {
    for (const p of Object.values(PAPERS).filter((x) => x.subjectName === ENGLISH)) expect(patternFor(p)).toBe("hscEnglish");
  });

  for (const paper of Object.values(PAPERS).filter((p) => p.subjectName === ENGLISH)) {
    const path = questionsJsonPath(paper.id);
    it.skipIf(!existsSync(path))(`${paper.id} fits its marks pattern and scores 80`, () => {
      const questions = JSON.parse(readFileSync(path, "utf8")) as Array<{ ref: string; stem: string }>;
      const res = mhManifest(
        { ...paperSlugs(paper), title: paper.id, year: paper.year, sitting: paper.month, paperCode: paper.paperCode ?? null, questions: questions as never },
        MH_PATTERNS[patternFor(paper)],
        fp as never,
      );
      expect(res.ok ? "ok" : res.reason).toBe("ok");
    });
  }
});

describe("paperMeta (what papers:build hands mhManifest)", () => {
  it("titles, slugs and dates a paper the way the other HSC papers are", () => {
    const meta = paperMeta(PAPERS["eng-2025-jun"], []);
    expect(meta).toMatchObject({
      slug: "english-2025-june",
      groupSlug: "2025-june",
      title: "Maharashtra HSC Class 12 English June 2025",
      year: 2025,
      sitting: "June",
      paperCode: "J-311",
      questions: [],
    });
  });
});

// Hindi (code 04), printed in Hindi only. 2024-2025 from the board's session
// archives, February 2026 from AglaSem's re-host of the print (page images).
// June 2026 is not published yet. Dates and codes from each cover.
const HINDI = "Hindi";

describe("mh-hsc-12 Hindi papers", () => {
  const cases: Array<[string, number, string, string, string]> = [
    ["hin-2024-feb", 2024, "February", "J-802", "MH_HSC_12_Hindi_2024_February_J-802.pdf"],
    ["hin-2024-jul", 2024, "July", "J-102", "MH_HSC_12_Hindi_2024_July_J-102.pdf"],
    ["hin-2025-feb", 2025, "February", "J-252", "MH_HSC_12_Hindi_2025_February_J-252.pdf"],
    ["hin-2025-jun", 2025, "June", "J-312", "MH_HSC_12_Hindi_2025_June_J-312.pdf"],
    ["hin-2026-feb", 2026, "February", "J-102", "MH_HSC_12_Hindi_2026_February_J-102_pages"],
  ];

  it.each(cases)("registers %s as its cover reads", (id, year, month, code, file) => {
    const p = PAPERS[id];
    expect(p).toBeDefined();
    expect(p.subjectName).toBe(HINDI);
    expect(p.year).toBe(year);
    expect(p.month).toBe(month);
    expect(p.paperCode).toBe(code);
    expect(p.pdf.endsWith(file)).toBe(true);
    expect(p.sourceFile).toBe(`MH_HSC_12_Hindi_${year}_${month}.pdf`);
    expect(p.language).toBe("hi");
    expect(p.note).toContain("subject code 04");
    expect(p.note).toContain(`${month} ${year}`);
  });

  it("registers no other Hindi paper", () => {
    const ids = Object.keys(PAPERS).filter((id) => id.startsWith("hin-")).sort();
    expect(ids).toEqual(cases.map((c) => c[0]).sort());
  });

  it("maps every Hindi paper to hscHindi", () => {
    for (const p of Object.values(PAPERS).filter((x) => x.subjectName === HINDI)) expect(patternFor(p)).toBe("hscHindi");
  });
});

describe("HSC Hindi catalog", () => {
  const cat = CATALOG[HINDI];

  it("has the paper's printed parts as chapters, bilingual, in paper order", () => {
    expect(Object.keys(cat.chapters)).toEqual([
      "गद्य (Prose)",
      "पद्य (Poetry)",
      "विशेष अध्ययन (Special Study)",
      "व्यावहारिक हिंदी (Applied Hindi)",
      "अपठित गद्यांश (Unseen Passage)",
      "पारिभाषिक शब्दावली (Technical Terms)",
      "व्याकरण (Grammar)",
    ]);
  });

  it("gives every chapter and subtopic a non-empty, distinct URL slug", () => {
    for (const f of [slugify, slugifyName]) {
      const slugs = Object.keys(cat.chapters).map(f);
      expect(slugs.every((s) => s.length > 0)).toBe(true);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
    for (const [chapter, subtopics] of Object.entries(cat.chapters)) {
      const slugs = subtopics.map(slugify);
      expect(slugs.every((s) => s.length > 0), chapter).toBe(true);
      expect(new Set(slugs).size, chapter).toBe(slugs.length);
    }
  });
});

// 80 marks in five कृति (20, 20, 10, 20, 10). A 1-mark "any two of four" group
// is ONE row (the SSC Marathi precedent); a 3- or 4-mark "any" item is its own row.
describe("HSC Hindi papers on /question-papers", () => {
  const fp = (q: { ref: string }) => q.ref;
  const manifest = (refs: string[]) =>
    mhManifest(
      { slug: "x", groupSlug: "2024-february", title: "x", year: 2024, sitting: "February", paperCode: null, questions: refs.map((ref) => ({ ref, stem: ref })) as never },
      MH_PATTERNS.hscHindi,
      fp as never,
    );

  // As February 2024 prints it.
  const feb2024 = [
    "Q1(अ)(1)", "Q1(अ)(2)", "Q1(अ)(3)", "Q1(आ)(1)", "Q1(आ)(2)", "Q1(आ)(3)",
    "Q1(इ)(1)", "Q1(इ)(2)", "Q1(इ)(3)", "Q1(ई)",
    "Q2(अ)(1)", "Q2(अ)(2)", "Q2(अ)(3)", "Q2(आ)(1)", "Q2(आ)(2)", "Q2(आ)(3)",
    "Q2(इ) पर्याय 1", "Q2(इ) पर्याय 2", "Q2(ई)",
    "Q3(अ)(1)", "Q3(अ)(2)", "Q3(अ)(3)", "Q3(आ)(1)", "Q3(आ)(2)",
    "Q4(अ)(1)", "Q4(अ) पर्याय 2", "Q4(आ)(1)", "Q4(आ)(2)", "Q4(आ) पर्याय 2",
    "Q4(इ)(1)", "Q4(इ)(2)", "Q4(इ)(3)", "Q4(ई)",
    "Q5(अ)", "Q5(आ)", "Q5(इ)", "Q5(ई)", "Q5(उ)",
  ];

  it("scores 80 on a paper built the way February 2024 prints", () => {
    const res = manifest(feb2024);
    expect(res.ok ? "ok" : res.reason).toBe("ok");
  });

  it("refuses a paper with the grammar section short", () => {
    expect(manifest(feb2024.filter((r) => r !== "Q5(उ)")).ok).toBe(false);
  });

  for (const paper of Object.values(PAPERS).filter((p) => p.subjectName === HINDI)) {
    const path = questionsJsonPath(paper.id);
    it.skipIf(!existsSync(path))(`${paper.id} fits its marks pattern and scores 80`, () => {
      const questions = JSON.parse(readFileSync(path, "utf8")) as Array<{ ref: string; stem: string }>;
      const res = mhManifest(paperMeta(paper, questions as never), MH_PATTERNS[patternFor(paper)], fp as never);
      expect(res.ok ? "ok" : res.reason).toBe("ok");
    });
  }
});

// A technical-terms task prints its eight terms in English (the student gives
// the Hindi), so that row alone is exempt from the mostly-Devanagari gate.
describe("language gate exemption", () => {
  it("exempts only rows whose print carries English words by design", async () => {
    const { languageGateRows } = await import("../scripts/mh-hsc-12-lang/config");
    const terms = { ref: "Q4(ई)", subtopic: "पारिभाषिक शब्द (Technical Terms)" };
    const other = { ref: "Q4(इ)(1)", subtopic: "आकलन (Comprehension)" };
    expect(languageGateRows([terms, other] as never)).toEqual([other]);
  });
});

// Marathi (code 02), printed in Marathi only. 2024-2025 from the board's
// session archives, February 2026 from AglaSem's re-host of the print (page
// images, cover 2026 II 12). June 2026 is not published yet.
const MARATHI = "Marathi";

describe("mh-hsc-12 Marathi papers", () => {
  const cases: Array<[string, number, string, string, string]> = [
    ["mar-2024-feb", 2024, "February", "J-809", "MH_HSC_12_Marathi_2024_February_J-809.pdf"],
    ["mar-2024-jul", 2024, "July", "J-109", "MH_HSC_12_Marathi_2024_July_J-109.pdf"],
    ["mar-2025-feb", 2025, "February", "J-259", "MH_HSC_12_Marathi_2025_February_J-259.pdf"],
    ["mar-2025-jun", 2025, "June", "J-319", "MH_HSC_12_Marathi_2025_June_J-319.pdf"],
    ["mar-2026-feb", 2026, "February", "J-109", "MH_HSC_12_Marathi_2026_pages"],
  ];

  it.each(cases)("registers %s as its cover reads", (id, year, month, code, file) => {
    const p = PAPERS[id];
    expect(p).toBeDefined();
    expect(p.subjectName).toBe(MARATHI);
    expect(p.year).toBe(year);
    expect(p.month).toBe(month);
    expect(p.paperCode).toBe(code);
    expect(p.pdf.endsWith(file)).toBe(true);
    expect(p.sourceFile).toBe(`MH_HSC_12_Marathi_${year}_${month}.pdf`);
    expect(p.language).toBe("mr");
    expect(p.note).toContain("subject code 02");
    expect(p.note).toContain(`${month} ${year}`);
  });

  it("registers no other Marathi paper", () => {
    const ids = Object.keys(PAPERS).filter((id) => id.startsWith("mar-")).sort();
    expect(ids).toEqual(cases.map((c) => c[0]).sort());
  });

  it("maps every Marathi paper to hscMarathi", () => {
    for (const p of Object.values(PAPERS).filter((x) => x.subjectName === MARATHI)) expect(patternFor(p)).toBe("hscMarathi");
  });
});

describe("HSC Marathi catalog", () => {
  const cat = CATALOG[MARATHI];

  it("has the paper's printed parts as chapters, bilingual, in paper order", () => {
    expect(Object.keys(cat.chapters)).toEqual([
      "गद्य (Prose)",
      "पद्य (Poetry)",
      "साहित्यप्रकार (Literary Forms)",
      "उपयोजित मराठी (Applied Marathi)",
      "व्याकरण (Grammar)",
      "निबंधलेखन (Essay Writing)",
    ]);
  });

  it("gives every chapter and subtopic a non-empty, distinct URL slug", () => {
    for (const f of [slugify, slugifyName]) {
      const slugs = Object.keys(cat.chapters).map(f);
      expect(slugs.every((s) => s.length > 0)).toBe(true);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
    for (const [chapter, subtopics] of Object.entries(cat.chapters)) {
      const slugs = subtopics.map(slugify);
      expect(slugs.every((s) => s.length > 0), chapter).toBe(true);
      expect(new Set(slugs).size, chapter).toBe(slugs.length);
    }
  });
});

// 80 marks in five विभाग (20, 16, 10, 14, 20). A स्वमत task that prints a
// किंवा is two rows, "Q1(अ)(3)" and "Q1(अ)(3) पर्याय 2"; each essay topic is a row.
describe("HSC Marathi papers on /question-papers", () => {
  const fp = (q: { ref: string }) => q.ref;
  const manifest = (refs: string[]) =>
    mhManifest(
      { slug: "x", groupSlug: "2024-february", title: "x", year: 2024, sitting: "February", paperCode: null, questions: refs.map((ref) => ({ ref, stem: ref })) as never },
      MH_PATTERNS.hscMarathi,
      fp as never,
    );

  // As February 2024 prints it.
  const feb2024 = [
    "Q1(अ)(1)", "Q1(अ)(2)", "Q1(अ)(3)", "Q1(अ)(3) पर्याय 2",
    "Q1(आ)(1)", "Q1(आ)(2)", "Q1(आ)(3)", "Q1(आ)(3) पर्याय 2",
    "Q1(इ)(1)", "Q1(इ)(2)",
    "Q2(अ)(1)", "Q2(अ)(2)", "Q2(अ)(3)", "Q2(आ)", "Q2(इ) पर्याय 1", "Q2(इ) पर्याय 2",
    "Q3(अ)(1)", "Q3(अ)(2)", "Q3(आ)(य)", "Q3(आ)(र)", "Q3(आ)(ल)", "Q3(आ)(व)",
    "Q4(अ)(1)", "Q4(अ)(2)", "Q4(अ)(3)", "Q4(अ)(4)", "Q4(आ)(1)", "Q4(आ)(2)", "Q4(आ)(3)", "Q4(आ)(4)",
    "Q5(अ)(1)", "Q5(अ)(2)", "Q5(अ)(3)", "Q5(अ)(4)", "Q5(अ)(5)",
    "Q5(आ)(1)", "Q5(आ)(2)", "Q5(आ)(3)", "Q5(आ)(4)", "Q5(आ)(5)",
  ];

  it("scores 80 on a paper built the way February 2024 prints", () => {
    const res = manifest(feb2024);
    expect(res.ok ? "ok" : res.reason).toBe("ok");
  });

  it("refuses a paper with a grammar item missing", () => {
    expect(manifest(feb2024.filter((r) => r !== "Q5(अ)(5)")).ok).toBe(false);
  });

  for (const paper of Object.values(PAPERS).filter((p) => p.subjectName === MARATHI)) {
    const path = questionsJsonPath(paper.id);
    it.skipIf(!existsSync(path))(`${paper.id} fits its marks pattern and scores 80`, () => {
      const questions = JSON.parse(readFileSync(path, "utf8")) as Array<{ ref: string; stem: string }>;
      const res = mhManifest(paperMeta(paper, questions as never), MH_PATTERNS[patternFor(paper)], fp as never);
      expect(res.ok ? "ok" : res.reason).toBe("ok");
    });
  }
});

// Computer Science (bifocal, subject code D-9): two 50-mark papers each March,
// from AglaSem's page images of the board print. The board's own archives leave
// the bifocal subjects out. Every code below is read from the paper's cover.
const CS = "Computer Science";

describe("mh-hsc-12 Computer Science papers", () => {
  const cases: Array<[string, "I" | "II", number, string, string]> = [
    ["cs1-2023-mar", "I", 2023, "V-554", "MH_HSC_12_CS1_2023_MARCH_pages"],
    ["cs2-2023-mar", "II", 2023, "V-588", "MH_HSC_12_CS2_2023_MARCH_pages"],
    ["cs1-2024-mar", "I", 2024, "V-264", "MH_HSC_12_CS1_2024_MARCH_pages"],
    ["cs2-2024-mar", "II", 2024, "V-298", "MH_HSC_12_CS2_2024_MARCH_pages"],
    ["cs1-2026-mar", "I", 2026, "V-734", "MH_HSC_12_CS1_2026_MARCH_pages"],
    ["cs2-2026-mar", "II", 2026, "V-768", "MH_HSC_12_CS2_2026_MARCH_pages"],
  ];

  it.each(cases)("registers %s as its cover reads", (id, no, year, code, folder) => {
    const p = PAPERS[id];
    expect(p).toBeDefined();
    expect(p.subjectName).toBe(CS);
    expect(p.paperNo).toBe(no);
    expect(p.year).toBe(year);
    expect(p.month).toBe("March");
    expect(p.paperCode).toBe(code);
    expect(p.pdf.endsWith(folder)).toBe(true);
    expect(p.sourceFile).toBe(`MH_HSC_12_Computer_Science_Paper_${no}_${year}_March.pdf`);
    expect(p.language).toBeUndefined();
    expect(p.note).toContain(`Computer Science Paper ${no} (subject code D-9)`);
    expect(p.note).toContain(`March ${year}`);
  });

  it("gives Paper I and Paper II of one March their own page", () => {
    const one = paperSlugs(PAPERS["cs1-2026-mar"]);
    const two = paperSlugs(PAPERS["cs2-2026-mar"]);
    expect(one).toEqual({ slug: "computer-science-paper-1-2026-march", groupSlug: "2026-march" });
    expect(two.slug).toBe("computer-science-paper-2-2026-march");
    expect(paperMeta(PAPERS["cs2-2026-mar"], []).title).toBe("Maharashtra HSC Class 12 Computer Science Paper II March 2026");
  });

  it("maps every Computer Science paper to hscComputerScience", () => {
    for (const p of Object.values(PAPERS).filter((x) => x.subjectName === CS)) expect(patternFor(p)).toBe("hscComputerScience");
  });
});

describe("HSC Computer Science catalog", () => {
  const cat = CATALOG[CS];

  it("holds both papers' units as chapters", () => {
    expect(Object.keys(cat.chapters)).toEqual([
      "Operating System",
      "Data Structures",
      "C++ Programming",
      "HTML",
      "8085 Microprocessor",
      "8085 Instruction Set and Programming",
      "8051 Microcontroller",
      "Intel Microprocessors",
      "Networking",
    ]);
  });

  it("gives every chapter and subtopic a non-empty, distinct URL slug", () => {
    for (const f of [slugify, slugifyName]) {
      const slugs = Object.keys(cat.chapters).map(f);
      expect(slugs.every((s) => s.length > 0)).toBe(true);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
    for (const [chapter, subtopics] of Object.entries(cat.chapters)) {
      const slugs = subtopics.map(slugify);
      expect(slugs.every((s) => s.length > 0), chapter).toBe(true);
      expect(new Set(slugs).size, chapter).toBe(slugs.length);
    }
  });
});

// 50 marks: four 1-mark MCQs, then (A) any two of three at 3 and (B) any one of
// two at 4 in Q.1-Q.4, and Q.5 any two of three at 5, printed twice with OR.
describe("HSC Computer Science papers on /question-papers", () => {
  const fp = (q: { ref: string }) => q.ref;
  const manifest = (refs: string[]) =>
    mhManifest(
      { slug: "x", groupSlug: "2026-march", title: "x", year: 2026, sitting: "March", paperCode: null, questions: refs.map((ref) => ({ ref, stem: ref })) as never },
      MH_PATTERNS.hscComputerScience,
      fp as never,
    );
  const abc = (p: string) => ["a", "b", "c"].map((x) => `${p}(${x})`);
  const march2026 = [
    "Q1(A)(a)", "Q1(A)(b)", "Q1(A)(c)", "Q1(A)(d)", ...abc("Q1(B)"),
    ...abc("Q2(A)"), "Q2(B)(a)", "Q2(B)(b)",
    ...abc("Q3(A)"), "Q3(B)(a)", "Q3(B)(b)",
    ...abc("Q4(A)"), "Q4(B)(a)", "Q4(B)(b)",
    ...abc("Q5"), ...abc("Q5(OR)"),
  ];

  it("scores 50 on a paper built the way March 2026 prints", () => {
    const res = manifest(march2026);
    expect(res.ok ? "ok" : res.reason).toBe("ok");
  });

  it("refuses a paper with an MCQ missing", () => {
    expect(manifest(march2026.filter((r) => r !== "Q1(A)(d)")).ok).toBe(false);
  });

  for (const paper of Object.values(PAPERS).filter((p) => p.subjectName === CS)) {
    const path = questionsJsonPath(paper.id);
    it.skipIf(!existsSync(path))(`${paper.id} fits its marks pattern and scores 50`, () => {
      const questions = JSON.parse(readFileSync(path, "utf8")) as Array<{ ref: string; stem: string }>;
      const res = mhManifest(paperMeta(paper, questions as never), MH_PATTERNS[patternFor(paper)], fp as never);
      expect(res.ok ? "ok" : res.reason).toBe("ok");
    });
  }
});
