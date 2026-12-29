/**
 * Answer or skip (2026-12-03): where answering earns marks and where it costs
 * them, from the student's own first sittings. Penalty papers only.
 *
 * Measured before building: students give back 29% of the marks they earn to
 * wrong answers; 217 of 301 are clearly above break-even in some chapter and
 * still leave questions blank there; 40 have a chapter that has lost marks.
 */
import { describe, it, expect } from "vitest";
import {
  MIN_ANSWERS,
  answerOrSkip,
  breakEvenText,
  marksGivenBack,
  resultGivenBack,
  penaltyText,
  wilsonLower,
} from "@/lib/performance/answerOrSkip";
import type { PerfAttempt, PerfFact, StudentPerformancePayload } from "@/lib/performance/types";

const CH = ["Algebra", "Trigonometry", "Probability", "Matrices", "Calculus"];

function attempt(id: string, slug: string, over: Partial<PerfAttempt> = {}): PerfAttempt {
  return {
    attemptId: id,
    mockSlug: slug,
    mockTitle: slug,
    examName: "NDA",
    paperCode: "maths",
    pyqYear: 2024,
    source: "pyq",
    scope: "full",
    sections: [],
    totalQuestions: 20,
    totalMarks: 300,
    durationSecs: 1500, // 75 s a question
    status: "submitted",
    startedAt: "2026-11-01T10:00:00Z",
    submittedAt: "2026-11-01T12:30:00Z",
    score: 100,
    maxScore: 300,
    ...over,
  };
}

let pos = 0;
/** One NDA-style fact: +2.5 / -0.83. `r` "A" is right (key A), "B" wrong, null blank. */
function fact(a: string, chapter: number, r: "A" | "B" | null, over: Partial<PerfFact> = {}): PerfFact {
  pos += 1;
  return {
    a,
    p: pos,
    q: `q${pos}`,
    s: 0,
    c: chapter,
    t: 0,
    d: "MODERATE",
    f: "mcq",
    k: "A",
    kn: null,
    r,
    rn: null,
    g: false,
    m: 2.5,
    nm: -0.83,
    ts: 60,
    rc: true,
    ...over,
  };
}
const many = (n: number, make: () => PerfFact) => Array.from({ length: n }, make);

function payload(facts: PerfFact[], attempts: PerfAttempt[] = [attempt("a1", "nda-1")]): StudentPerformancePayload {
  return {
    userId: "u",
    attempts,
    dims: { subjects: ["Mathematics"], chapters: CH, subtopics: ["x"] },
    facts,
    weightage: [],
  };
}

describe("the words", () => {
  it("states the penalty and the break-even the way a student says them", () => {
    expect(penaltyText(2.5, -0.83)).toBe("a third of a right one");
    expect(penaltyText(4, -1)).toBe("a quarter of a right one");
    expect(penaltyText(2, -1)).toBe("half of a right one");
    expect(breakEvenText(2.5, -0.83)).toBe("1 time in 4");
    expect(breakEvenText(4, -1)).toBe("1 time in 5");
  });

  it("the Wilson bound sits below the plain rate and closes in with more answers", () => {
    expect(wilsonLower(8, 10)).toBeLessThan(0.8);
    expect(wilsonLower(80, 100)).toBeGreaterThan(wilsonLower(8, 10));
    expect(wilsonLower(0, 0)).toBe(0);
  });
});

describe("answerOrSkip", () => {
  it("names a chapter to try more in: sure above break-even, with questions left blank", () => {
    pos = 0;
    const facts = [...many(9, () => fact("a1", 0, "A")), fact("a1", 0, "B"), ...many(4, () => fact("a1", 0, null))];
    const out = answerOrSkip(payload(facts), "NDA", "Mathematics")!;
    expect(out.tryMore.map((c) => c.chapter)).toEqual(["Algebra"]);
    expect(out.tryMore[0]).toMatchObject({ right: 9, wrong: 1, blank: 4 });
    expect(out.costing).toEqual([]);
  });

  it("does not ask for more where fewer than 3 were left blank", () => {
    pos = 0;
    const facts = [...many(9, () => fact("a1", 0, "A")), fact("a1", 0, "B"), ...many(2, () => fact("a1", 0, null))];
    expect(answerOrSkip(payload(facts), "NDA", "Mathematics")!.tryMore).toEqual([]);
  });

  it("does not ask for more where the rate is not SURELY above break-even", () => {
    pos = 0;
    // 4 of 8 right: 50% is twice break-even, but 8 answers cannot rule out 40%.
    const facts = [...many(4, () => fact("a1", 0, "A")), ...many(4, () => fact("a1", 0, "B")), ...many(5, () => fact("a1", 0, null))];
    expect(answerOrSkip(payload(facts), "NDA", "Mathematics")!.tryMore).toEqual([]);
  });

  it("names a chapter whose answers have lost marks so far", () => {
    pos = 0;
    // 1 right (+2.5), 9 wrong (-7.47): net -4.97. Slow, so not a quick guess.
    const facts = [fact("a1", 1, "A", { ts: 70 }), ...many(9, () => fact("a1", 1, "B", { ts: 70 }))];
    const out = answerOrSkip(payload(facts), "NDA", "Mathematics")!;
    expect(out.costing.map((c) => c.chapter)).toEqual(["Trigonometry"]);
    expect(out.costing[0].net).toBeCloseTo(-4.97, 2);
  });

  it("calls fast, mostly wrong answers quick guesses, and does not list them twice", () => {
    pos = 0;
    // 3 of 10 right, every answer in 10 s against 75 s allowed.
    const facts = [...many(3, () => fact("a1", 2, "A", { ts: 10 })), ...many(7, () => fact("a1", 2, "B", { ts: 10 }))];
    const out = answerOrSkip(payload(facts), "NDA", "Mathematics")!;
    expect(out.quick.map((c) => c.chapter)).toEqual(["Probability"]);
    expect(out.quick[0].medianSecs).toBe(10);
    expect(out.costing).toEqual([]);
  });

  it("judges nothing under MIN_ANSWERS answers, and counts those chapters", () => {
    pos = 0;
    const facts = [...many(MIN_ANSWERS - 1, () => fact("a1", 1, "B")), ...many(10, () => fact("a1", 0, "A")), ...many(3, () => fact("a1", 0, null))];
    const out = answerOrSkip(payload(facts), "NDA", "Mathematics")!;
    expect(out.costing).toEqual([]);
    expect(out.thin).toBe(1);
  });

  it("totals marks earned and given back, and blanks, across first sittings only", () => {
    pos = 0;
    const facts = [
      ...many(5, () => fact("a1", 0, "A")),
      ...many(3, () => fact("a1", 0, "B")),
      ...many(2, () => fact("a1", 0, null)),
      // a retake of the same paper: left out
      ...many(5, () => fact("a2", 0, "A")),
    ];
    const attempts = [
      attempt("a1", "nda-1", { startedAt: "2026-11-01T10:00:00Z" }),
      attempt("a2", "nda-1", { startedAt: "2026-11-05T10:00:00Z" }),
    ];
    const out = answerOrSkip(payload(facts, attempts), "NDA", "Mathematics")!;
    expect(out.mocks).toBe(1);
    expect(out.earned).toBe(12.5);
    expect(out.givenBack).toBeCloseTo(2.49, 2);
    expect(out.blank).toBe(2);
    expect(out.total).toBe(10);
  });

  it("is null on a paper with no penalty (MHT-CET): there skipping never pays", () => {
    pos = 0;
    const facts = many(20, () => fact("a1", 0, "B", { m: 2, nm: 0 }));
    expect(answerOrSkip(payload(facts), "NDA", "Mathematics")).toBeNull();
  });

  it("leaves out grace questions and other lanes", () => {
    pos = 0;
    const facts = [...many(20, () => fact("a1", 0, "A", { g: true })), ...many(20, () => fact("a1", 0, "B", { s: 1 }))];
    const p = payload(facts);
    p.dims.subjects.push("English");
    expect(answerOrSkip(p, "NDA", "Mathematics")).toBeNull();
  });

  it("is null with fewer than MIN_ANSWERS answers in the whole lane", () => {
    pos = 0;
    expect(answerOrSkip(payload(many(5, () => fact("a1", 0, "A"))), "NDA", "Mathematics")).toBeNull();
  });
});

describe("marksGivenBack (one mock's result)", () => {
  it("sums what wrong answers cost against what right ones earned", () => {
    pos = 0;
    const facts = [...many(6, () => fact("a1", 0, "A")), ...many(3, () => fact("a1", 0, "B")), fact("a1", 0, null)];
    const out = marksGivenBack(payload(facts), "a1", [])!;
    expect(out.earned).toBe(15);
    expect(out.givenBack).toBeCloseTo(2.49, 2);
    expect(out.flagged).toBeNull();
  });

  it("reports flagged answers from 5 up, with their net marks", () => {
    pos = 0;
    const facts = [...many(4, () => fact("a1", 0, "A")), ...many(2, () => fact("a1", 0, "B")), fact("a1", 0, null)];
    const flagged = facts.map((f) => f.q); // the blank one is flagged but not answered
    const out = marksGivenBack(payload(facts), "a1", flagged)!;
    expect(out.flagged).toMatchObject({ right: 4, answered: 6 });
    expect(out.flagged!.net).toBeCloseTo(8.34, 2);
  });

  it("says nothing about flags below 5 flagged answers", () => {
    pos = 0;
    const facts = [...many(3, () => fact("a1", 0, "A")), fact("a1", 0, "B")];
    expect(marksGivenBack(payload(facts), "a1", facts.map((f) => f.q))!.flagged).toBeNull();
  });

  it("is null when nothing was given back, or the paper has no penalty", () => {
    pos = 0;
    expect(marksGivenBack(payload(many(5, () => fact("a1", 0, "A"))), "a1", [])).toBeNull();
    pos = 0;
    expect(marksGivenBack(payload(many(5, () => fact("a1", 0, "B", { nm: 0 }))), "a1", [])).toBeNull();
  });
});

describe("resultGivenBack (the result page card)", () => {
  it("adds the pooled chapter to try more in, from this paper's subjects", () => {
    pos = 0;
    const facts = [...many(9, () => fact("a1", 0, "A")), fact("a1", 0, "B"), ...many(4, () => fact("a1", 0, null))];
    const out = resultGivenBack(payload(facts), "a1", [])!;
    expect(out.givenBack).toBeCloseTo(0.83, 2);
    expect(out.tryMore).toMatchObject({ exam: "NDA", subject: "Mathematics", chapter: "Algebra", right: 9, wrong: 1, blank: 4 });
  });

  it("names no chapter when none qualifies, and is null when nothing was given back", () => {
    pos = 0;
    const facts = [...many(6, () => fact("a1", 0, "A")), ...many(3, () => fact("a1", 0, "B"))];
    expect(resultGivenBack(payload(facts), "a1", [])!.tryMore).toBeNull();
    pos = 0;
    expect(resultGivenBack(payload(many(9, () => fact("a1", 0, "A"))), "a1", [])).toBeNull();
  });
});

describe("V is told about Answer or skip", () => {
  it("V's /performance line carries the sentence", async () => {
    const { ANSWER_OR_SKIP_V_FACT } = await import("@/lib/performance/answerOrSkip");
    const { NAV_FACTS } = await import("@/lib/chat/facts");
    expect(ANSWER_OR_SKIP_V_FACT).toMatch(/Answer or skip/);
    expect(NAV_FACTS.some((f) => f.startsWith("/performance:") && f.includes(ANSWER_OR_SKIP_V_FACT))).toBe(true);
  });
});

describe("homework a teacher set (0396)", () => {
  it("is left out: it has no negative marks and no clock", () => {
    const hw = attempt("h1", "homework-1", { scope: "homework", totalQuestions: 40, durationSecs: 2592000 });
    const paper = [...many(20, () => fact("a1", 0, "A")), ...many(20, () => fact("a1", 1, "B"))];
    const set = many(40, () => fact("h1", 0, "B", { m: 1, nm: 0 }));
    const both = answerOrSkip(payload([...paper, ...set], [attempt("a1", "nda-1"), hw]), "NDA", "Mathematics");
    expect(both).not.toBeNull();
    expect(both).toEqual(answerOrSkip(payload(paper), "NDA", "Mathematics"));
  });
});
