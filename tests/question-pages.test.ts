/**
 * One page per question, the pilot (QUESTION_PAGES_SPEC.md section 6, owner
 * 2026-12-01). Pure core: which questions get a page, the URL, the redirect
 * decision, the head tags and the structured data.
 */
import { describe, it, expect } from "vitest";
import { getExamBySlug } from "@/lib/exam/examContext";
import {
  QUESTION_PAGE_PILOT,
  MIN_SOLUTION_CHARS,
  pilotEntryForExam,
  isPilotQuestion,
} from "@/lib/questionPages/pilot";
import {
  plainStem,
  mathSafePrefix,
  questionSlug,
  idPrefix,
  questionSegment,
  parseQuestionSegment,
  idRange,
  questionPageHref,
} from "@/lib/questionPages/slug";
import { resolveQuestionRequest } from "@/lib/questionPages/resolve";
import {
  questionPageTitle,
  questionPageDescription,
  questionPageRobots,
} from "@/lib/questionPages/meta";
import { questionJsonLd } from "@/lib/questionPages/jsonLd";
import { paperNeighbours } from "@/lib/questionPages/neighbours";

const ID = "8b5c6cd8-1234-4abc-9def-0123456789ab";
const LONG = "x".repeat(MIN_SOLUTION_CHARS);

describe("the pilot list", () => {
  it("names exams that exist in the registry, past-year questions only", () => {
    expect(QUESTION_PAGE_PILOT.map((p) => p.examSlug).sort()).toEqual(["jee-mains", "mh-hsc-12", "ssc-cgl"]);
    for (const p of QUESTION_PAGE_PILOT) {
      expect(getExamBySlug(p.examSlug), p.examSlug).not.toBeNull();
      expect(p.examName).toBe(getExamBySlug(p.examSlug)!.examName);
    }
  });

  it("takes one year of SSC CGL (2025) and every year of the others", () => {
    expect(pilotEntryForExam("SSC CGL")?.year).toBe(2025);
    expect(pilotEntryForExam("JEE Mains")?.year).toBeNull();
    expect(pilotEntryForExam("Maharashtra HSC Class 12")?.year).toBeNull();
    expect(pilotEntryForExam("NDA")).toBeNull();
  });
});

describe("isPilotQuestion", () => {
  const base = {
    examName: "JEE Mains",
    questionKind: "pyq" as const,
    pyqYear: 2024,
    solution: LONG,
    cancelledNote: null,
  };

  it("accepts a past-year question of a pilot exam with a worked solution", () => {
    expect(isPilotQuestion(base)).toBe(true);
  });

  it("refuses a short solution, a missing one, practice, a cancelled question and other exams", () => {
    expect(isPilotQuestion({ ...base, solution: "x".repeat(MIN_SOLUTION_CHARS - 1) })).toBe(false);
    expect(isPilotQuestion({ ...base, solution: null })).toBe(false);
    expect(isPilotQuestion({ ...base, questionKind: "practice" })).toBe(false);
    expect(isPilotQuestion({ ...base, cancelledNote: "Dropped by NTA" })).toBe(false);
    expect(isPilotQuestion({ ...base, examName: "NDA" })).toBe(false);
  });

  it("takes SSC CGL 2025 only", () => {
    expect(isPilotQuestion({ ...base, examName: "SSC CGL", pyqYear: 2025 })).toBe(true);
    expect(isPilotQuestion({ ...base, examName: "SSC CGL", pyqYear: 2024 })).toBe(false);
    expect(isPilotQuestion({ ...base, examName: "SSC CGL", pyqYear: null })).toBe(false);
  });

  it("treats a missing kind as a past-year question (the view model's default)", () => {
    expect(isPilotQuestion({ ...base, questionKind: undefined })).toBe(true);
  });
});

describe("plainStem", () => {
  it("drops math delimiters, markdown bold, tables and images", () => {
    expect(plainStem("If \\(x^2 = 4\\), find **all** values of \\(x\\).")).toBe("If x² = 4, find all values of x.");
    expect(plainStem("Study the table.\n| a | b |\n|---|---|\n| 1 | 2 |\nWhich is larger?")).toBe(
      "Study the table. Which is larger?"
    );
    expect(plainStem("![figure](q/123.png) Identify the circuit.")).toBe("Identify the circuit.");
  });
});

describe("plainStem reads maths as a student would", () => {
  it("turns the common LaTeX commands into symbols, never leaving command names or braces", () => {
    expect(plainStem("Let \\(\\overrightarrow{c}\\) and \\(\\vec{d}\\) be vectors")).toBe("Let c⃗ and d⃗ be vectors");
    expect(plainStem("the points \\(A(-\\sqrt{3}a, 0)\\) and \\(B(0, \\sqrt{2x+1})\\)")).toBe("the points A(-√3a, 0) and B(0, √(2x+1))");
    expect(plainStem("Let \\(P_{1}: y^{2} = 4x\\) and \\(P_2\\)")).toBe("Let P₁: y² = 4x and P₂");
    expect(plainStem("\\(\\alpha + \\beta \\le \\pi\\), \\(x \\in \\mathbb{R}\\), \\(\\theta \\to \\infty\\)")).toBe("α + β ≤ π, x ∈ R, θ → ∞");
    expect(plainStem("\\(\\widehat{i} + \\hat{j}\\)")).toBe("î + ĵ");
    expect(plainStem("expands by \\(3\\text{ L}\\) at \\(\\mathrm{CH_3COONa}\\)")).toBe("expands by 3 L at CH₃COONa");
    expect(plainStem("Let \\(\\left[ x \\right]\\) denote \\(\\lbrack x \\rbrack\\) and \\(\\{1,2\\}\\)")).toBe("Let [ x ] denote [ x ] and {1,2}");
  });

  it("leaves no backslash, brace or command word behind", () => {
    const out = plainStem("If \\(\\left| \\frac{z-1}{z+1} \\right| = 1\\) and \\(\\cos^{-1}x \\ne \\dfrac{\\pi}{2}\\)");
    expect(out).not.toMatch(/[\\{}]|\b(left|right|frac|dfrac|ne)\b/);
  });
});

describe("mathSafePrefix", () => {
  it("drops a maths zone the cut left open, so a renderer never shows raw code", () => {
    expect(mathSafePrefix("Find \\(x^2\\) when \\(y = \\frac{1}{")).toBe("Find \\(x^2\\) when");
    expect(mathSafePrefix("Find \\(x^2\\) and \\(y\\)")).toBe("Find \\(x^2\\) and \\(y\\)");
    expect(mathSafePrefix("A \\[ \\int_0^1")).toBe("A");
  });
});

describe("the URL", () => {
  it("slugs the first eight words of the stem", () => {
    expect(questionSlug("Identify the logic operation performed by the given circuit shown below.")).toBe(
      "identify-the-logic-operation-performed-by-the-given"
    );
  });

  it("keeps a slug at 60 characters or fewer, cut at a word", () => {
    const slug = questionSlug("Supercalifragilisticexpialidocious antidisestablishmentarianism floccinaucinihilipilification extraordinarily");
    expect(slug.length).toBeLessThanOrEqual(60);
    expect(slug.endsWith("-")).toBe(false);
  });

  it("falls back to 'question' for a stem with no letters", () => {
    expect(questionSlug("\\(\\int_0^1 \\)")).toMatch(/^[a-z0-9-]+$/);
    expect(questionSlug("   ")).toBe("question");
  });

  it("ends every segment with the id's first 8 characters", () => {
    expect(idPrefix(ID)).toBe("8b5c6cd8");
    expect(idPrefix(ID.toUpperCase())).toBe("8b5c6cd8");
    expect(questionSegment("Identify the circuit", ID)).toBe("identify-the-circuit-8b5c6cd8");
    expect(questionPageHref("/questions/jee-mains/physics/semiconductors", "Identify the circuit", ID)).toBe(
      "/questions/jee-mains/physics/semiconductors/identify-the-circuit-8b5c6cd8"
    );
  });

  it("reads the id prefix back from a segment, and nothing else", () => {
    expect(parseQuestionSegment("identify-the-circuit-8b5c6cd8")).toBe("8b5c6cd8");
    expect(parseQuestionSegment("8b5c6cd8")).toBe("8b5c6cd8");
    expect(parseQuestionSegment("IDENTIFY-8B5C6CD8")).toBe("8b5c6cd8");
    expect(parseQuestionSegment("identify-the-circuit")).toBeNull();
    expect(parseQuestionSegment("identify-8b5c6cd")).toBeNull();
    expect(parseQuestionSegment("identify-zz5c6cd8")).toBeNull();
  });

  it("turns a prefix into the uuid range that holds it", () => {
    expect(idRange("8b5c6cd8")).toEqual({
      lo: "8b5c6cd8-0000-0000-0000-000000000000",
      hi: "8b5c6cd8-ffff-ffff-ffff-ffffffffffff",
    });
  });
});

describe("resolveQuestionRequest", () => {
  const chapterHref = "/questions/jee-mains/physics/semiconductors";
  const cand = (id: string, stem: string, href = chapterHref, eligible = true) => ({ id, stem, chapterHref: href, eligible });

  it("serves the page when the segment and chapter match", () => {
    const c = cand(ID, "Identify the circuit");
    expect(resolveQuestionRequest({ segment: "identify-the-circuit-8b5c6cd8", chapterHref, candidates: [c] })).toEqual({
      kind: "ok",
      id: ID,
    });
  });

  it("redirects a stale slug or a moved chapter to the canonical URL", () => {
    const c = cand(ID, "Identify the circuit");
    expect(resolveQuestionRequest({ segment: "old-words-8b5c6cd8", chapterHref, candidates: [c] })).toEqual({
      kind: "redirect",
      href: `${chapterHref}/identify-the-circuit-8b5c6cd8`,
    });
    expect(
      resolveQuestionRequest({ segment: "identify-the-circuit-8b5c6cd8", chapterHref: "/questions/jee-mains/physics/old", candidates: [c] })
    ).toEqual({ kind: "redirect", href: `${chapterHref}/identify-the-circuit-8b5c6cd8` });
  });

  it("is not found for a bad segment, no candidate, or a question outside the pilot", () => {
    expect(resolveQuestionRequest({ segment: "no-id-here", chapterHref, candidates: [cand(ID, "x")] }).kind).toBe("notfound");
    expect(resolveQuestionRequest({ segment: "x-8b5c6cd8", chapterHref, candidates: [] }).kind).toBe("notfound");
    expect(
      resolveQuestionRequest({ segment: "identify-the-circuit-8b5c6cd8", chapterHref, candidates: [cand(ID, "Identify the circuit", chapterHref, false)] })
        .kind
    ).toBe("notfound");
    // A question whose chapter has no landing page has no page either.
    expect(
      resolveQuestionRequest({ segment: "x-8b5c6cd8", chapterHref, candidates: [{ id: ID, stem: "x", chapterHref: null, eligible: true }] }).kind
    ).toBe("notfound");
  });

  it("never serves a candidate whose id does not start with the prefix", () => {
    const other = cand("8b5c6cd9-0000-4000-8000-000000000000", "Identify the circuit");
    expect(resolveQuestionRequest({ segment: "identify-the-circuit-8b5c6cd8", chapterHref, candidates: [other] }).kind).toBe("notfound");
  });

  it("settles two questions sharing a prefix by their slug, else by the lower id", () => {
    const a = cand("8b5c6cd8-0000-4000-8000-000000000001", "Alpha question");
    const b = cand("8b5c6cd8-0000-4000-8000-000000000002", "Beta question");
    expect(resolveQuestionRequest({ segment: "beta-question-8b5c6cd8", chapterHref, candidates: [a, b] })).toEqual({ kind: "ok", id: b.id });
    expect(resolveQuestionRequest({ segment: "gamma-8b5c6cd8", chapterHref, candidates: [b, a] })).toEqual({
      kind: "redirect",
      href: `${chapterHref}/alpha-question-8b5c6cd8`,
    });
  });
});

describe("head tags", () => {
  it("titles the page with the stem and the sitting", () => {
    expect(
      questionPageTitle({ stem: "Identify the logic operation performed by the given circuit", examDisplay: "JEE Main", year: 2022, sitting: "25 Jun Shift 2" })
    ).toBe("Identify the logic operation performed by the given circuit | JEE Main 2022 (25 Jun Shift 2) PYQ");
    expect(questionPageTitle({ stem: "Define a matrix.", examDisplay: "MH HSC 12", year: 2025, sitting: null })).toBe(
      "Define a matrix. | MH HSC 12 2025 PYQ"
    );
  });

  it("never prints the year twice when the sitting names it", () => {
    expect(questionPageTitle({ stem: "Find x.", examDisplay: "JEE Mains", year: 2023, sitting: "6 April 2023" })).toBe(
      "Find x. | JEE Mains 2023 (6 April) PYQ"
    );
    expect(questionPageTitle({ stem: "Find x.", examDisplay: "SSC CGL", year: 2025, sitting: "2025" })).toBe("Find x. | SSC CGL 2025 PYQ");
  });

  it("cuts a long stem at a word with an ellipsis", () => {
    const t = questionPageTitle({ stem: "word ".repeat(40), examDisplay: "SSC CGL", year: 2025, sitting: null });
    const stemPart = t.split(" | ")[0];
    expect(stemPart.length).toBeLessThanOrEqual(71);
    expect(stemPart.endsWith("…")).toBe(true);
  });

  it("describes the answer by format", () => {
    expect(questionPageDescription({ stem: "Find x.", format: "mcq" })).toBe("Find x. Answer and full worked solution.");
    expect(questionPageDescription({ stem: "Explain osmosis.", format: "subjective" })).toBe("Explain osmosis. Model answer.");
    expect(questionPageDescription({ stem: "Find n.", format: "numeric" })).toBe("Find n. Answer and full worked solution.");
  });

  it("keeps Google out while the pilot is Bing-first, and lets every other engine in", () => {
    const r = questionPageRobots(null, false);
    expect(r).toEqual({ index: true, follow: true, googleBot: { index: false, follow: true } });
    expect(questionPageRobots(null, true)).toEqual({ index: true, follow: true });
  });

  it("keeps an exam's no-image-index rule", () => {
    const r = questionPageRobots({ index: true, follow: true, noimageindex: true }, false);
    expect(r).toEqual({ index: true, follow: true, noimageindex: true, googleBot: { index: false, follow: true, noimageindex: true } });
  });
});

describe("questionJsonLd", () => {
  const base = {
    url: "https://www.pyqvault.com/questions/jee-mains/physics/semiconductors/identify-8b5c6cd8",
    stem: "Identify \\(x\\)",
    chapter: "Semiconductors",
    solution: "Because \\(y\\).",
  };

  it("is a Quiz with one multiple-choice Question, the key accepted and the rest suggested", () => {
    const ld = questionJsonLd({
      ...base,
      format: "mcq",
      options: [
        { label: "A", text: "AND", isCorrect: false },
        { label: "B", text: "OR", isCorrect: true },
        { label: "C", text: "NOT", isCorrect: false },
      ],
      answerText: null,
    }) as Record<string, any>;
    expect(ld["@type"]).toBe("Quiz");
    expect(ld.about).toEqual({ "@type": "Thing", name: "Semiconductors" });
    const q = ld.hasPart[0];
    expect(q["@type"]).toBe("Question");
    expect(q.eduQuestionType).toBe("Multiple choice");
    expect(q.text).toBe("Identify x");
    expect(q.acceptedAnswer).toMatchObject({ "@type": "Answer", position: 1, text: "OR", answerExplanation: { "@type": "Comment", text: "Because y." } });
    expect(q.suggestedAnswer.map((a: any) => [a.position, a.text])).toEqual([
      [0, "AND"],
      [2, "NOT"],
    ]);
  });

  it("uses Checkbox for several right options, and a flashcard for an answer with no options", () => {
    const msq = questionJsonLd({
      ...base,
      format: "msq",
      options: [
        { label: "A", text: "p", isCorrect: true },
        { label: "B", text: "q", isCorrect: true },
      ],
      answerText: null,
    }) as Record<string, any>;
    expect(msq.hasPart[0].eduQuestionType).toBe("Checkbox");
    expect(msq.hasPart[0].acceptedAnswer).toHaveLength(2);

    const numeric = questionJsonLd({ ...base, format: "numeric", options: [], answerText: "12" }) as Record<string, any>;
    expect(numeric.hasPart[0].eduQuestionType).toBe("Flashcard");
    expect(numeric.hasPart[0].acceptedAnswer.text).toBe("12");
    expect(numeric.hasPart[0].suggestedAnswer).toBeUndefined();
  });
});

describe("paperNeighbours", () => {
  const list = [
    { id: "c", questionNumber: "10" },
    { id: "a", questionNumber: "2" },
    { id: "b", questionNumber: "Q9" },
    { id: "d", questionNumber: null },
  ];

  it("orders the paper by question number, numerically", () => {
    expect(paperNeighbours(list, "b")).toEqual({ prev: "a", next: "c" });
    expect(paperNeighbours(list, "a")).toEqual({ prev: null, next: "b" });
  });

  it("leaves out unnumbered questions and gives nothing for a question not in the list", () => {
    expect(paperNeighbours(list, "c")).toEqual({ prev: "b", next: null });
    expect(paperNeighbours(list, "d")).toEqual({ prev: null, next: null });
    expect(paperNeighbours(list, "zz")).toEqual({ prev: null, next: null });
  });
});
