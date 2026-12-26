/**
 * Learn course chapters ↔ question-bank chapters: "From your mistakes" turns a student's misses in
 * bank chapters into Learn chapters, so every Learn chapter must name a real bank chapter of its
 * exam. Both lists are snapshots (Learn from the 2026-10-27 import; bank from production the same
 * day); a Learn chapter added or renamed later fails here until it maps.
 */
import { describe, expect, it } from "vitest";
import { bankChapterLinks, bankChapterName, learnChapterFor, missesByCourseChapter } from "@/lib/learn/bankChapters";
import { LEARN_BANK_CHAPTERS } from "@/lib/learn/bankLinks.generated";

const LEARN: Record<string, [string, string][]> = {
  "mh-hsc-12-maths": [
    ["mathematical-logic", "Mathematical Logic"], ["matrices", "Matrices"], ["trigonometric-functions-12", "Trigonometric Functions"],
    ["pair-of-straight-lines", "Pair of Straight Lines"], ["vectors", "Vectors"], ["line-and-plane", "Line and Plane"],
    ["differentiation-12", "Differentiation"], ["application-of-derivatives", "Application of Derivatives"],
    ["indefinite-integration", "Indefinite Integration"], ["definite-integration", "Definite Integration"],
    ["application-of-definite-integration", "Application of Definite Integration"], ["differential-equations", "Differential Equations"],
    ["probability-distributions", "Probability Distributions"], ["binomial-distribution", "Binomial Distribution"], ["linear-programming", "Linear Programming"],
  ],
  "cbse-12-maths": [
    ["relations-and-functions-12", "Relations and Functions"], ["inverse-trigonometric-functions", "Inverse Trigonometric Functions"],
    ["matrices", "Matrices"], ["determinants", "Determinants"], ["continuity-and-differentiability", "Continuity and Differentiability"],
    ["application-of-derivatives", "Application of Derivatives"], ["integrals", "Integrals"], ["application-of-integrals", "Application of Integrals"],
    ["differential-equations", "Differential Equations"], ["vector-algebra", "Vector Algebra"], ["three-dimensional-geometry", "Three Dimensional Geometry"],
    ["linear-programming", "Linear Programming"], ["probability-12", "Probability"],
  ],
  // NDA (2026-11-22 import): Concept Ladder titled every chapter with the bank's own name.
  "nda-maths": [
    ["angle-measurement", "Trigonometric Identities"], ["heights-and-distances", "Height & Distance"], ["straight-line", "Lines"],
    ["circle", "Circles"], ["conic-sections", "Conics"], ["statistics", "Statistics"], ["probability", "Probability"],
    ["quadratic-equations", "Quadratic Equations"], ["complex-numbers", "Complex Numbers"], ["sequences-and-series", "Sequence & Series"],
    ["permutations-and-combinations", "Permutation & Combination"], ["binomial-theorem", "Binomial Theorem"], ["sets-and-relations", "Sets & Relations"],
    ["binary-numbers", "Binary Numbers"], ["logarithms", "Logarithms"], ["functions", "Functions"], ["limits", "Limits & Continuity"],
    ["linear-inequalities", "Linear Inequalities"], ["determinants-and-matrices", "Matrices & Determinants"],
    ["trigonometric-equations", "Trigonometric Equations"], ["properties-of-triangle", "Properties of Triangle"],
    ["inverse-trigonometry", "Inverse Trigonometry"], ["vectors", "Vectors"], ["line-and-plane", "3D Geometry"],
    ["differentiation", "Differentiation"], ["application-of-derivatives", "Application of Derivatives"],
    ["indefinite-integration", "Indefinite Integration"], ["definite-integration", "Definite Integration"],
    ["application-of-definite-integration", "Applications of Integration"], ["differential-equations", "Differential Equations"],
    ["binomial-distribution", "Binomial Distribution"],
  ],
};

const BANK: Record<string, string[]> = {
  "mh-hsc-12-maths": [
    "Application of Definite Integration", "Application of Derivatives", "Binomial Distribution", "Definite Integration", "Differential Equations",
    "Differentiation", "Indefinite Integration", "Line and Planes", "Linear Programming", "Mathematical Logic", "Matrices", "Pair of Straight Lines",
    "Probability Distributions", "Trigonometric Functions", "Vectors",
  ],
  "cbse-12-maths": [
    "Application of Derivatives", "Application of Integrals", "Continuity and Differentiability", "Determinants", "Differential Equations", "Integrals",
    "Inverse Trigonometric Functions", "Linear Programming", "Matrices", "Probability", "Relations and Functions", "Three Dimensional Geometry", "Vector Algebra",
  ],
  // NDA Mathematics, production 2026-11-22: all 31 chapters.
  "nda-maths": [
    "Matrices & Determinants", "Probability", "Statistics", "Trigonometric Identities", "Functions", "Lines", "Vectors", "3D Geometry",
    "Sequence & Series", "Differentiation", "Limits & Continuity", "Permutation & Combination", "Application of Derivatives", "Complex Numbers",
    "Sets & Relations", "Definite Integration", "Quadratic Equations", "Differential Equations", "Binomial Theorem", "Properties of Triangle",
    "Indefinite Integration", "Conics", "Inverse Trigonometry", "Trigonometric Equations", "Binomial Distribution", "Circles", "Logarithms",
    "Applications of Integration", "Height & Distance", "Binary Numbers", "Linear Inequalities",
  ],
};

describe("bankChapterName", () => {
  it("NDA's course covers every NDA Maths chapter in the bank", () => {
    const names = LEARN["nda-maths"].map(([slug, title]) => bankChapterName("nda-maths", { slug, title }));
    expect(new Set(names)).toEqual(new Set(BANK["nda-maths"]));
  });

  it("maps every Learn chapter of every course to a bank chapter of its exam, one to one", () => {
    for (const [course, chapters] of Object.entries(LEARN)) {
      const names = chapters.map(([slug, title]) => bankChapterName(course, { slug, title }));
      for (const n of names) expect(BANK[course], `${course}: ${n}`).toContain(n);
      expect(new Set(names).size).toBe(names.length);
    }
  });

  it("uses the bank's name where the two differ", () => {
    expect(bankChapterName("mh-hsc-12-maths", { slug: "line-and-plane", title: "Line and Plane" })).toBe("Line and Planes");
    expect(bankChapterName("cbse-12-maths", { slug: "matrices", title: "Matrices" })).toBe("Matrices");
  });
});

describe("missesByCourseChapter", () => {
  const chapters = LEARN["mh-hsc-12-maths"].map(([slug, title]) => ({ slug, title }));

  it("turns bank-chapter misses into Learn chapters, most first, dropping chapters Learn does not teach", () => {
    const out = missesByCourseChapter("mh-hsc-12-maths", chapters, [
      { chapter: "Matrices", misses: 2, last_missed_at: "2026-10-20T00:00:00Z" },
      { chapter: "Line and Planes", misses: 5, last_missed_at: "2026-10-21T00:00:00Z" },
      { chapter: "Some Physics Chapter", misses: 9, last_missed_at: "2026-10-21T00:00:00Z" },
    ]);
    expect(out).toEqual([
      { slug: "line-and-plane", title: "Line and Plane", misses: 5 },
      { slug: "matrices", title: "Matrices", misses: 2 },
    ]);
  });

  it("keeps two subjects' same-named chapters apart when the rows name their subject (0293)", () => {
    const misses = [
      { subject: "Chemistry", chapter: "Thermodynamics", misses: 4, last_missed_at: "2026-11-20T00:00:00Z" },
      { subject: "Physics", chapter: "Thermodynamics", misses: 2, last_missed_at: "2026-11-21T00:00:00Z" },
    ];
    expect(missesByCourseChapter("cbse-11-physics", [{ slug: "thermodynamics", title: "Thermodynamics" }], misses)).toEqual([
      { slug: "thermodynamics", title: "Thermodynamics", misses: 2 },
    ]);
    expect(missesByCourseChapter("cbse-11-chemistry", [{ slug: "chemical-thermodynamics", title: "Chemical Thermodynamics" }], misses)).toEqual([
      { slug: "chemical-thermodynamics", title: "Chemical Thermodynamics", misses: 4 },
    ]);
  });

  it("is empty with no misses", () => {
    expect(missesByCourseChapter("mh-hsc-12-maths", chapters, [])).toEqual([]);
  });
});

describe("bankChapterLinks", () => {
  it("links a Learn chapter to its textbook chapter and its past questions, by the bank chapter's name", () => {
    expect(bankChapterLinks("mh-hsc-12", "mh-hsc-12-maths", { slug: "line-and-plane", title: "Line and Plane" })).toEqual({
      board: "/board/mh-hsc-12/mathematics/line-and-planes",
      questions: "/questions/mh-hsc-12/mathematics/line-and-planes",
    });
    expect(bankChapterLinks("cbse-12", "cbse-12-maths", { slug: "probability-12", title: "Probability" })).toEqual({
      board: "/board/cbse-12/mathematics/probability",
      questions: "/questions/cbse-12/mathematics/probability",
    });
  });

  it("gives an exam with no board reader (NDA) no textbook link, only its past questions", () => {
    expect(bankChapterLinks("nda", "nda-maths", { slug: "determinants-and-matrices", title: "Matrices & Determinants" })).toEqual({
      board: null,
      questions: "/questions/nda/mathematics/matrices-determinants",
    });
  });

  it("links each chapter under its own bank subject, from the generated file (2026-11-27)", () => {
    expect(bankChapterLinks("jee-mains", "jee-mains-physics", { slug: "atoms", title: "Atoms" })).toEqual({
      board: null,
      questions: "/questions/jee-mains/physics/atoms",
    });
    // SSC 10's two Maths papers are two bank subjects.
    expect(bankChapterLinks("mh-ssc-10", "mh-ssc-10-maths", { slug: "circle-10", title: "Circle" }).questions).toBe("/questions/mh-ssc-10/geometry/circle");
    expect(bankChapterLinks("mh-ssc-10", "mh-ssc-10-maths", { slug: "arithmetic-progression", title: "Arithmetic Progression" }).questions).toBe(
      "/questions/mh-ssc-10/algebra/arithmetic-progression",
    );
    expect(bankChapterLinks("mht-cet", "mht-cet-chemistry", { slug: "halogen-derivatives", title: "Halogen Derivatives" }).questions).toBe(
      "/questions/mht-cet/chemistry/halogen-derivatives-of-alkanes",
    );
  });

  it("falls back to the course's own subject, also for a two-word subject (2026-12-26)", () => {
    // Not in the generated file: the subject comes from the course slug, "computer-science", not "science".
    expect(bankChapterLinks("mh-hsc-12", "mh-hsc-12-computer-science", { slug: "no-such-chapter", title: "Some Chapter" }).questions).toBe(
      "/questions/mh-hsc-12/computer-science/some-chapter",
    );
    expect(bankChapterLinks("nda", "nda-polity", { slug: "no-such-chapter", title: "Some Chapter" }).questions).toBe("/questions/nda/polity/some-chapter");
  });

  it("gives no textbook link where the generated file says the chapter has no textbook rows (HSC Computer Science)", () => {
    expect(LEARN_BANK_CHAPTERS["mh-hsc-12-computer-science/networking"]).toMatchObject({ textbook: false });
    expect(bankChapterLinks("mh-hsc-12", "mh-hsc-12-computer-science", { slug: "networking", title: "Networking" })).toEqual({
      board: null,
      questions: "/questions/mh-hsc-12/computer-science/networking",
    });
  });

  it("names the bank chapter of every course chapter in the generated file", () => {
    expect(Object.keys(LEARN_BANK_CHAPTERS).length).toBeGreaterThanOrEqual(480);
    for (const [key, link] of Object.entries(LEARN_BANK_CHAPTERS)) {
      const [course, slug] = key.split("/");
      expect(bankChapterName(course, { slug, title: "ignored" }), key).toBe(link.chapter);
    }
  });

  it("gives every chapter of both board courses a board and a questions link", () => {
    for (const [course, chapters] of Object.entries(LEARN)) {
      if (course === "nda-maths") continue;
      const exam = course.replace(/-maths$/, "");
      for (const [slug, title] of chapters) {
        const l = bankChapterLinks(exam, course, { slug, title });
        expect(l.board).toMatch(new RegExp(`^/board/${exam}/mathematics/[a-z0-9-]+$`));
        expect(l.questions).toMatch(new RegExp(`^/questions/${exam}/mathematics/[a-z0-9-]+$`));
      }
    }
  });
});

describe("learnChapterFor (the board reader's link back to Learn)", () => {
  it("finds the Learn chapter for every bank chapter of both courses, and nothing for others", () => {
    for (const [course, chapters] of Object.entries(LEARN)) {
      const list = chapters.map(([slug, title]) => ({ slug, title }));
      for (const name of BANK[course]) expect(learnChapterFor(course, list, name), `${course}: ${name}`).not.toBeNull();
      expect(learnChapterFor(course, list, "Not A Chapter")).toBeNull();
    }
    const mh = LEARN["mh-hsc-12-maths"].map(([slug, title]) => ({ slug, title }));
    expect(learnChapterFor("mh-hsc-12-maths", mh, "Line and Planes")).toEqual({ slug: "line-and-plane", title: "Line and Plane" });
  });
});
