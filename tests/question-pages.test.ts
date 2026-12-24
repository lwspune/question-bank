/**
 * One page per question, the pilot (QUESTION_PAGES_SPEC.md section 6, owner
 * 2026-12-01). Pure core: which questions get a page, the URL, the redirect
 * decision, the head tags and the structured data.
 */
import { describe, it, expect } from "vitest";
import { EXAM_REGISTRY, getExamBySlug } from "@/lib/exam/examContext";
import {
  QUESTION_PAGE_PILOT,
  QUESTION_PAGE_WAVES,
  QUESTION_PAGES_EXCLUDED,
  QUESTION_PAGES_LIVE_WAVE,
  MIN_SOLUTION_CHARS,
  entriesForWave,
  pilotEntryForExam,
  isPilotQuestion,
  questionPageStatus,
  questionPagesFact,
} from "@/lib/questionPages/pilot";
import { parseQuestionSitemapFile, questionSitemapPath, sitemapIndexXml } from "@/lib/questionPages/sitemap";
import {
  plainStem,
  displayStem,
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

describe("the rollout waves (owner, 2026-12-15)", () => {
  const slugs = (wave: number) => entriesForWave(wave).map((p) => p.examSlug);

  it("gives every registry exam a wave or a reason to stay out, exactly once", () => {
    const waved = QUESTION_PAGE_WAVES.map((w) => w.examSlug);
    const excluded = QUESTION_PAGES_EXCLUDED.map((x) => x.examSlug);
    expect(new Set(waved).size).toBe(waved.length);
    expect(waved.filter((s) => excluded.includes(s))).toEqual([]);
    const missing = EXAM_REGISTRY.map((e) => e.slug).filter((s) => !waved.includes(s) && !excluded.includes(s));
    expect(missing, "a new exam needs a wave or an exclusion in lib/questionPages/pilot.ts").toEqual([]);
    for (const s of [...waved, ...excluded]) expect(getExamBySlug(s), s).not.toBeNull();
    for (const x of QUESTION_PAGES_EXCLUDED) expect(x.reason.length, x.examSlug).toBeGreaterThan(10);
  });

  it("keeps ICSE, ISC (copyright hold), IMAT and ENEM (intl site) out", () => {
    for (const s of ["icse-10", "isc-12", "imat", "enem"]) {
      expect(QUESTION_PAGES_EXCLUDED.map((x) => x.examSlug)).toContain(s);
      expect(questionPageStatus(s).kind).toBe("excluded");
    }
  });

  it("wave 0 is the pilot: JEE Mains, MH HSC 12 and SSC CGL 2025", () => {
    expect(slugs(0).sort()).toEqual(["jee-mains", "mh-hsc-12", "ssc-cgl"]);
    expect(entriesForWave(0).find((p) => p.examSlug === "ssc-cgl")?.year).toBe(2025);
  });

  it("puts the boards in wave 1, the entrance exams in wave 2 and the government exams in wave 3", () => {
    for (const s of ["cbse-12", "cbse-10", "mh-ssc-10", "up-board-12", "bihar-12", "kerala-12"]) {
      expect(slugs(1), s).toContain(s);
      expect(slugs(0), s).not.toContain(s);
    }
    for (const s of ["mht-cet", "nda", "cds", "neet", "cuet-ug", "clat"]) {
      expect(slugs(2), s).toContain(s);
      expect(slugs(1), s).not.toContain(s);
    }
    for (const s of ["ssc-cpo", "rrb-ntpc", "upsc-cse", "mpsc-group-b-c", "ctet-paper-2"]) {
      expect(slugs(3), s).toContain(s);
      expect(slugs(2), s).not.toContain(s);
    }
  });

  it("a wave carries every earlier wave", () => {
    for (const w of [1, 2, 3]) for (const s of slugs(w - 1)) expect(slugs(w), `${s} in wave ${w}`).toContain(s);
  });

  it("opens SSC CGL to every year in wave 3, and keeps 2025 alone before it", () => {
    expect(entriesForWave(2).find((p) => p.examSlug === "ssc-cgl")?.year).toBe(2025);
    expect(entriesForWave(3).find((p) => p.examSlug === "ssc-cgl")?.year).toBeNull();
  });

  it("is live at wave 1, and the live list is that wave's", () => {
    expect(QUESTION_PAGES_LIVE_WAVE).toBe(1);
    expect(QUESTION_PAGE_PILOT).toEqual(entriesForWave(QUESTION_PAGES_LIVE_WAVE));
    expect(pilotEntryForExam("CBSE Class 12")?.year).toBeNull();
    expect(pilotEntryForExam("SSC CGL")?.year).toBe(2025);
    expect(pilotEntryForExam("NDA")).toBeNull();
    expect(pilotEntryForExam("ICSE Class 10")).toBeNull();
  });

  it("says where an exam stands, for the ingest touchpoints report", () => {
    expect(questionPageStatus("jee-mains")).toEqual({ kind: "live", wave: 0 });
    expect(questionPageStatus("cbse-12")).toEqual({ kind: "live", wave: 1 });
    expect(questionPageStatus("nda")).toEqual({ kind: "waiting", wave: 2 });
    expect(questionPageStatus("no-such-exam")).toEqual({ kind: "unclassified" });
  });
});

describe("questionPagesFact (V's line, built from the live list)", () => {
  it("lists the live exams while fewer are live than not", () => {
    const fact = questionPagesFact(entriesForWave(1), EXAM_REGISTRY);
    expect(fact).toContain("CBSE Class 12");
    expect(fact).toContain("JEE Mains");
    expect(fact).toContain("SSC CGL (2025 papers only)");
    expect(fact).not.toContain("NDA");
    expect(fact).not.toContain("except");
  });

  it("names the exams left out once most are live", () => {
    const fact = questionPagesFact(entriesForWave(3), EXAM_REGISTRY);
    expect(fact).toContain("except");
    expect(fact).toContain("ICSE Class 10");
    expect(fact).not.toContain("JEE Mains");
    expect(fact).not.toContain("2025 papers only");
    // Exams with no past-year questions are not "left out": they have nothing to page.
    expect(fact).not.toContain("Foundation Course");
  });

  it("says how the page works now: try first, the landing page free, Next question (2026-12-24)", () => {
    const fact = questionPagesFact(entriesForWave(1), EXAM_REGISTRY);
    expect(fact).toContain("tap an option");
    expect(fact).toContain("Show answer");
    expect(fact).toContain("first question page");
    expect(fact).toContain("free answers");
    expect(fact).toContain("Next question");
    expect(fact).not.toContain("answer and full solution open to everyone");
  });
});

describe("the question sitemap files", () => {
  it("names one file per exam and reads it back", () => {
    expect(questionSitemapPath("cbse-12")).toBe("/questions-sitemap/cbse-12.xml");
    expect(parseQuestionSitemapFile("cbse-12.xml")).toBe("cbse-12");
    expect(parseQuestionSitemapFile("cbse-12")).toBeNull();
    expect(parseQuestionSitemapFile("../x.xml")).toBeNull();
    expect(parseQuestionSitemapFile("CBSE-12.xml")).toBeNull();
  });

  it("writes a sitemap index", () => {
    const xml = sitemapIndexXml(["https://www.pyqvault.com/questions-sitemap/a.xml", "https://www.pyqvault.com/questions-sitemap/b&c.xml"]);
    expect(xml).toContain('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml).toContain("<sitemap>\n<loc>https://www.pyqvault.com/questions-sitemap/a.xml</loc>\n</sitemap>");
    expect(xml).toContain("b&amp;c.xml");
    expect(xml).not.toContain("<urlset");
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
    expect(isPilotQuestion({ ...base, examName: "ICSE Class 10" })).toBe(false);
  });

  it("accepts a wave-1 board question", () => {
    expect(isPilotQuestion({ ...base, examName: "CBSE Class 12" })).toBe(true);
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

// Titles, descriptions and structured data read displayStem; the URL reads
// plainStem. The two differ only where plainStem leaves LaTeX words behind,
// and plainStem must not change: it builds every live URL (owner, 2026-12-15).
const MESSY = {
  matrix: "For the matrix \\(A = \\begin{bmatrix} 1 & 5 \\\\ 6 & 7 \\end{bmatrix}\\), verify that \\(A + A' \\) is symmetric.",
  displaystyle: "(i) Find \\(\\displaystyle\\int \\frac{dx}{x^2+4}\\).",
  underline: "Drinking \\(\\underline{\\text{inordinate}}\\) amount of liquor is not good for health.",
  xrightarrow: "\\(\\text{CH}_3\\text{NH}_2 \\xrightarrow{\\text{CH}_3\\text{I}} (\\text{CH}_3)_4\\text{N}^+\\)",
  cases: "Let \\(f(x)=\\begin{cases}2x+1, & x<0\\\\x-1, & x\\geq 0\\end{cases}\\). Which is correct?",
  bareFrac: "\\(\\tan^{-1}\\left(\\dfrac14\\right)+\\tan^{-1}\\left(\\dfrac29\\right)=\\)",
  bareMathrm: "A haloalkane undergoes \\(\\mathrm S_\\mathrm N2\\) reaction",
};

describe("displayStem: the stem as a title reads it", () => {
  it("writes a matrix or determinant as rows in brackets", () => {
    expect(displayStem(MESSY.matrix)).toBe("For the matrix A = [1, 5; 6, 7], verify that A + A' is symmetric.");
    expect(displayStem("\\(\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}\\)")).toBe("|a, b; c, d|");
    expect(displayStem("\\(\\left[\\begin{array}{ll}a & b \\\\ c & d\\end{array}\\right]\\)")).toBe("[a, b; c, d]");
  });

  it("writes a piecewise function as its cases in braces", () => {
    expect(displayStem(MESSY.cases)).toBe("Let f(x)={2x+1, x<0; x-1, x≥ 0}. Which is correct?");
  });

  it("drops style switches and keeps underlined words, a blank as a line", () => {
    expect(displayStem(MESSY.displaystyle)).toBe("(i) Find ∫ dx/(x²+4).");
    expect(displayStem(MESSY.underline)).toBe("Drinking inordinate amount of liquor is not good for health.");
    expect(displayStem("He \\(\\underline{\\quad}\\) to school.")).toBe("He ____ to school.");
  });

  it("puts a reagent over an arrow beside the arrow", () => {
    expect(displayStem(MESSY.xrightarrow)).toBe("CH₃NH₂ →(CH₃I) (CH₃)₄N⁺");
    expect(displayStem("\\(A\\overset{450\\text{ K}}{\\rightarrow}B\\)")).toBe("A→(450 K)B");
    expect(displayStem("\\(\\mathrm{A} \\xrightarrow[[O]]{\\text{KMnO}_4} B\\)")).toBe("A →(KMnO₄, [O]) B");
    expect(displayStem("\\(H_2O_{(s)}\\longrightarrow\\text{H}_2O\\)")).toBe("H₂O(s)→H₂O");
  });

  it("reads a fraction or font command written without braces", () => {
    expect(displayStem(MESSY.bareFrac)).toBe("tan⁻¹(1/4)+tan⁻¹(2/9)=");
    expect(displayStem(MESSY.bareMathrm)).toBe("A haloalkane undergoes SN2 reaction");
  });

  it("leaves no LaTeX word behind on any of them", () => {
    for (const s of Object.values(MESSY)) {
      expect(displayStem(s)).not.toMatch(/[\\&]|begin|end[a-z]|displaystyle|underline|xrightarrow|overset|dfrac|mathrm/);
    }
  });

  it("is plainStem wherever plainStem was already clean", () => {
    for (const s of ["If \\(x^2 = 4\\), find **all** values of \\(x\\).", "Let \\(P_{1}: y^{2} = 4x\\) and \\(P_2\\)", "\\(\\widehat{i} + \\hat{j}\\)"]) {
      expect(displayStem(s)).toBe(plainStem(s));
    }
  });
});

describe("the URL does not move when the title is cleaned", () => {
  // Pinned 2026-12-15 from the live code: a change here moves live URLs.
  it("keeps every slug exactly as it was", () => {
    expect(Object.values(MESSY).map(questionSlug)).toEqual([
      "for-the-matrix-a-beginbmatrix-1-5-6",
      "i-find-displaystyle-dx-x-4",
      "drinking-underlineinordinate-amount-of-liquor-is-not-good",
      "ch-nh-xrightarrowch-i-ch-n",
      "let-f-x-begincases2x-1-x-0x-1",
      "tan-dfrac14-tan-dfrac29",
      "a-haloalkane-undergoes-mathrm-smathrm-n2-reaction",
    ]);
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

  it("titles and describes a matrix question without LaTeX words", () => {
    const t = questionPageTitle({ stem: MESSY.matrix, examDisplay: "CBSE Class 12", year: 2024, sitting: null });
    expect(t).toBe("For the matrix A = [1, 5; 6, 7], verify that A + A' is symmetric. | CBSE Class 12 2024 PYQ");
    expect(questionPageDescription({ stem: MESSY.displaystyle, format: "subjective" })).toBe("(i) Find ∫ dx/(x²+4). Model answer.");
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

  it("writes stem, options and solution without LaTeX words", () => {
    const ld = questionJsonLd({
      ...base,
      stem: MESSY.cases,
      solution: "Use \\(\\displaystyle\\lim\\).",
      format: "mcq",
      options: [
        { label: "A", text: "\\(\\begin{pmatrix}1\\\\0\\end{pmatrix}\\)", isCorrect: true },
        { label: "B", text: "\\(\\underline{\\text{no}}\\)", isCorrect: false },
      ],
      answerText: null,
    }) as Record<string, any>;
    const q = ld.hasPart[0];
    expect(q.text).toBe("Let f(x)={2x+1, x<0; x-1, x≥ 0}. Which is correct?");
    expect(q.acceptedAnswer.text).toBe("(1; 0)");
    expect(q.acceptedAnswer.answerExplanation.text).toBe("Use lim.");
    expect(q.suggestedAnswer[0].text).toBe("no");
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
