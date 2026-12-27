import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { PAPERS, CATALOG, HINDI_DIR, questionsJsonPath } from "../scripts/mh-ssc-10/config";
import { languageIssues, type PaperQuestion } from "../scripts/mh-ssc-10/lib";
import { MH_PATTERNS, sscPatternFor } from "../scripts/question-papers/mhPatterns";
import { mhManifest } from "../src/lib/questionPapers/mhPattern";
import { slugify } from "../src/lib/slug";
import { slugifyName } from "../src/lib/questions/slugs";

// The HINDI papers: the full paper (हिंदी, code 15, 80 marks, book लोकभारती) and
// the composite paper (हिंदी संयुक्त, paper B, 40 marks, book लोकवाणी). The board
// publishes neither, so the sources are third-party scans of its print; year,
// month and code are read from each cover. Every sitting found was in March.
const FULL = "Hindi";
const COMPOSITE = "Hindi (Composite)";

describe("mh-ssc-10 Hindi papers", () => {
  const cases: Array<[string, string, number, string, string]> = [
    ["hin-2022", FULL, 2022, "N 673", "MH_SSC_10_Hindi_2022_March_N-673.pdf"],
    ["hin-2023", FULL, 2023, "N 876", "MH_SSC_10_Hindi_2023_March_N-876.pdf"],
    ["hin-2024", FULL, 2024, "N 582", "MH_SSC_10_Hindi_2024_March_N-582.pdf"],
    ["hin-2025", FULL, 2025, "N 817", "MH_SSC_10_Hindi_2025_March_N-817.pdf"],
    ["hin-2026", FULL, 2026, "N 917", "MH_SSC_10_Hindi_2026_March_N-917.pdf"],
    ["hinc-2020", COMPOSITE, 2020, "N 324", "MH_SSC_10_Hindi_Composite_2020_March_N-324.pdf"],
    ["hinc-2022", COMPOSITE, 2022, "N 674", "MH_SSC_10_Hindi_Composite_2022_March_N-674.pdf"],
    ["hinc-2024", COMPOSITE, 2024, "N 583", "MH_SSC_10_Hindi_Composite_2024_March_N-583.pdf"],
    ["hinc-2026", COMPOSITE, 2026, "N 918", "MH_SSC_10_Hindi_Composite_2026_March_N-918.pdf"],
  ];

  it.each(cases)("registers %s as its cover reads", (id, subject, year, code, file) => {
    const p = PAPERS[id];
    expect(p).toBeDefined();
    expect(p.subjectName).toBe(subject);
    expect(p.year).toBe(year);
    expect(p.month).toBe("March");
    expect(p.paperCode).toBe(code);
    expect(p.pdf.startsWith(HINDI_DIR)).toBe(true);
    expect(p.pdf.endsWith(file)).toBe(true);
    expect(p.language).toBe("hi");
    expect(p.answerStyle).toBe("board");
    expect(p.answersLater).toBeUndefined();
    expect(p.note).toContain(String(year));
    expect(p.note).not.toContain("\u2014");
  });

  it("keeps the dedup key in the lane's canonical form, distinct per paper", () => {
    expect(PAPERS["hin-2026"].sourceFile).toBe("MH_SSC_10_Hindi_2026.pdf");
    expect(PAPERS["hinc-2026"].sourceFile).toBe("MH_SSC_10_Hindi_Composite_2026.pdf");
    const files = cases.map(([id]) => PAPERS[id].sourceFile);
    expect(new Set(files).size).toBe(files.length);
  });

  it("registers no other Hindi paper", () => {
    const ids = Object.keys(PAPERS).filter((id) => /^hinc?-/.test(id)).sort();
    expect(ids).toEqual(cases.map((c) => c[0]).sort());
  });

  // A composite stem word for word a full paper's is stored once, in the FULL
  // subject (the hash is per exam), so each composite paper looks there too.
  it("lets every composite paper take a repeat from the full subject, and only that", () => {
    for (const [id] of cases) {
      expect(PAPERS[id].repeatsFrom).toEqual(id.startsWith("hinc-") ? [FULL] : undefined);
    }
  });
});

describe("Hindi catalogs", () => {
  // One chapter per textbook lesson, in book order (both units), then grammar,
  // writing and (full paper only) the unseen passage.
  it("lists the full paper's chapters in लोकभारती order", () => {
    const chapters = Object.keys(CATALOG[FULL].chapters);
    expect(chapters).toHaveLength(25);
    expect(chapters[0]).toBe("भारत महिमा (The Glory of India)");
    expect(chapters[10]).toBe("कृषक का गान (The Farmer's Song)");
    expect(chapters[11]).toBe("बरषहिं जलद (The Clouds Pour Down)");
    expect(chapters[21]).toBe("समता की ओर (Towards Equality)");
    expect(chapters.slice(22)).toEqual([
      "भाषा अध्ययन (Grammar)",
      "रचना विभाग (Writing)",
      "अपठित गद्यांश (Unseen Passage)",
    ]);
  });

  it("lists the composite paper's chapters in लोकवाणी order, with no unseen passage", () => {
    const chapters = Object.keys(CATALOG[COMPOSITE].chapters);
    expect(chapters).toHaveLength(18);
    expect(chapters[0]).toBe("सोंधी सुगंध (The Smell of Wet Earth)");
    expect(chapters[4]).toBe("अनोखे राष्ट्रपति (A Unique President)");
    expect(chapters[15]).toBe("ऐसा वसंत कब आएगा ? (When Will Such a Spring Come?)");
    expect(chapters.slice(16)).toEqual(["भाषा अध्ययन (Grammar)", "रचना विभाग (Writing)"]);
  });

  it("gives a poem chapter its simple-meaning task and a prose chapter its personal response", () => {
    expect(CATALOG[COMPOSITE].chapters["कर्मवीर (The Man of Action)"]).toContain("सरल अर्थ (Simple Meaning)");
    expect(CATALOG[COMPOSITE].chapters["प्रकृति संवाद (A Dialogue with Nature)"]).toContain(
      "अभिव्यक्ति (Personal Expression)",
    );
  });

  it("carries the grammar tasks both papers print", () => {
    const g = CATALOG[COMPOSITE].chapters["भाषा अध्ययन (Grammar)"];
    for (const t of [
      "मानक वर्तनी (Standard Spelling)",
      "अव्यय (Indeclinables)",
      "संधि (Sandhi)",
      "मुहावरे (Idioms)",
      "काल (Tenses)",
      "वाक्य भेद (Sentence Types)",
    ]) {
      expect(g).toContain(t);
    }
    const full = CATALOG[FULL].chapters["भाषा अध्ययन (Grammar)"];
    for (const t of ["सहायक क्रिया (Auxiliary Verbs)", "प्रेरणार्थक क्रिया (Causative Verbs)", "कारक (Case)", "विरामचिह्न (Punctuation)", "वाक्य शुद्धि (Correcting Sentences)"]) {
      expect(full).toContain(t);
    }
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

// The paper is printed in Hindi and its answers are written in Hindi (as the HSC
// Hindi paper's are), so a mostly-Latin stem, passage or answer is a slip.
describe("languageIssues on a Hindi paper", () => {
  const row: PaperQuestion = {
    ref: "Q1(अ)(1)", format: "subjective", chapter: "x", subtopic: "y", difficulty: "EASY",
    stem: "कारण लिखिए : राजेंद्र बाबू के पैरों में मोजे-जूते थे–",
  };
  const english = "Rajendra Babu wore socks and shoes because it was winter.";

  it("refuses an English stem, passage or answer", () => {
    expect(languageIssues({ ...row, stem: english }, "hi").map((f) => f.field)).toEqual(["stem"]);
    expect(languageIssues({ ...row, context: english }, "hi").map((f) => f.field)).toEqual(["context"]);
    expect(languageIssues({ ...row, solution: english }, "hi").map((f) => f.field)).toEqual(["solution"]);
  });

  it("lets a Hindi answer through", () => {
    expect(languageIssues({ ...row, solution: "सर्दी के दिन थे, इसलिए उनके पैरों में मोजे-जूते थे।" }, "hi")).toEqual([]);
  });
});

describe("mh-ssc-10 Hindi papers on /question-papers", () => {
  it("gives the full and composite papers their own patterns", () => {
    expect(sscPatternFor("hin-2026")).toBe("sscHindi");
    expect(sscPatternFor("hinc-2020")).toBe("sscHindiComposite");
    expect(MH_PATTERNS.sscHindi.maxMarks).toBe(80);
    expect(MH_PATTERNS.sscHindiComposite.maxMarks).toBe(40);
  });

  const fp = (q: { ref: string }) => q.ref;
  for (const paper of Object.values(PAPERS).filter((p) => /^hinc?-/.test(p.id))) {
    const path = questionsJsonPath(paper.id);
    const full = paper.id.startsWith("hin-");
    it.skipIf(!existsSync(path))(`${paper.id} fits its pattern and scores ${full ? 80 : 40}`, () => {
      const name = sscPatternFor(paper.id)!;
      const questions = JSON.parse(readFileSync(path, "utf8")) as Array<{ ref: string; stem: string }>;
      const res = mhManifest(
        { slug: paper.id, groupSlug: String(paper.year), title: paper.id, year: paper.year, sitting: paper.month, paperCode: paper.paperCode ?? null, questions: questions as never },
        MH_PATTERNS[name],
        fp as never,
      );
      expect(res.ok ? "ok" : res.reason).toBe("ok");
      if (res.ok) expect(res.manifest.totalMarks).toBe(full ? 80 : 40);
    });
  }
});
