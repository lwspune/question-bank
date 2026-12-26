/**
 * "Ask V about this question" (2026-10-19, study-partner Phase 1): what V is
 * shown of a question, and the rules the server keeps for it. 9 of ~50 real
 * askers wanted a question on their screen explained; V could only say "tap
 * Show solution". The scope agreed with the owner: V explains FROM the stored
 * solution and key, never works out its own answer, and a full explanation is
 * one of the day's free answers.
 */
import { describe, it, expect } from "vitest";
import {
  answerText,
  parseAskedQuestion,
  matchPasted,
  explainView,
  firstStep,
  hintView,
  originLine,
  pickSimilar,
  revealCheck,
  type VQuestion,
} from "@/lib/chat/questionTools";
import { searchWordsOf } from "@/lib/chat/questionToolsServer";
import { stemOfPaste } from "@/lib/chat/questionTools";
import { DAILY_REVEAL_SURFACES } from "@/lib/questions/revealQuota";

function q(over: Partial<VQuestion> = {}): VQuestion {
  return {
    id: "q1",
    text: "If \\(x^2 = 9\\) and \\(x > 0\\), then \\(x\\) is",
    context: null,
    hasFigure: false,
    solution: "Take the square root of both sides: \\(x = \\pm 3\\).\nSince \\(x > 0\\), \\(x = 3\\).",
    format: "mcq",
    numericAnswer: null,
    options: [
      { label: "A", text: "-3", isCorrect: false },
      { label: "B", text: "3", isCorrect: true },
      { label: "C", text: "9", isCorrect: false },
      { label: "D", text: "0", isCorrect: false },
    ],
    exam: "NDA",
    subject: "Mathematics",
    chapter: "Quadratic Equations",
    subtopic: "Nature of Roots",
    subtopicId: "s1",
    origin: null,
    ...over,
  };
}

describe("firstStep", () => {
  it("is the solution's first line", () => {
    expect(firstStep("Take the square root.\nThen pick the positive one.")).toBe("Take the square root.");
  });

  it("cuts a long first line at a sentence end, within 300 characters", () => {
    const long = `${"Expand the bracket. ".repeat(30)}`;
    const s = firstStep(long)!;
    expect(s.length).toBeLessThanOrEqual(300);
    expect(s.endsWith(".")).toBe(true);
  });

  it("is null without a solution", () => {
    expect(firstStep(null)).toBeNull();
    expect(firstStep("   ")).toBeNull();
  });
});

describe("hintView", () => {
  it("shows the question and options and the first step, and never the answer", () => {
    const v = hintView(q());
    expect(v).toContain("If \\(x^2 = 9\\)");
    expect(v).toContain("(B) 3");
    expect(v).toContain("Take the square root of both sides");
    expect(v).not.toMatch(/correct|answer is|key/i);
    expect(v).not.toContain("Since \\(x > 0\\), \\(x = 3\\)");
  });

  it("names the chapter, so V can point at its notes", () => {
    expect(hintView(q())).toContain("NDA, Mathematics, Quadratic Equations (Nature of Roots)");
  });

  it("says when the question has a figure V cannot see", () => {
    expect(hintView(q({ hasFigure: true }))).toMatch(/has a figure you cannot see/);
  });
  // The card's Hint (migration 0370): where a checked hint is stored, V gives that one, so the
  // card and V never disagree; the first step is the fallback for questions with none.
  it("hands V the stored hint in place of the first step", () => {
    const v = hintView(q({ hint: "Square both sides is not the move here: think about which values square to 9." }));
    expect(v).toContain("Hint the student can see on the card: Square both sides is not the move here");
    expect(v).not.toContain("First step of the solution");
    expect(v).not.toContain("Take the square root of both sides");
  });

  it("falls back to the first step when there is no stored hint", () => {
    expect(hintView(q({ hint: null }))).toContain("First step of the solution: Take the square root of both sides");
  });
});

// 2026-10-24: a student asked "Which yrs ques is this" and V said it could not tell, though the bank knew (8 Apr 2023).
describe("originLine", () => {
  const base = { examName: "JEE Mains", questionNumber: null, pyqYear: 2023, pyqMonth: null, pyqNote: "8 Apr 2023" };

  it("names a past-year question's paper with the card's own label", () => {
    expect(originLine({ ...base, kind: "pyq" })).toBe("From the past paper: 8 Apr 2023 · 2023.");
    expect(originLine({ ...base, kind: "pyq", questionNumber: "12" })).toBe("From the past paper: Q12 · 8 Apr 2023 · 2023.");
  });

  it("uses the month for NDA, as the card does", () => {
    expect(originLine({ ...base, examName: "NDA", pyqMonth: "Apr", pyqNote: null, kind: "pyq" })).toBe(
      "From the past paper: Apr · 2023."
    );
  });

  it("says when a past-year question's year is not recorded", () => {
    expect(originLine({ ...base, kind: "pyq", pyqYear: null, pyqNote: null })).toBe(
      "A past-year question; its paper and year are not recorded."
    );
    expect(originLine({ ...base, kind: "pyq", pyqYear: null, questionNumber: "4" })).toBe(
      "From the past paper: Q4 · 8 Apr 2023 (its year is not recorded)."
    );
  });

  it("calls a practice question a practice question, and never prints its source note", () => {
    const line = originLine({ ...base, kind: "practice", pyqNote: "Oswaal sample paper" });
    expect(line).toBe("A practice question, not from a past paper.");
  });

  it("says nothing when the kind is unknown", () => {
    expect(originLine({ ...base, kind: null })).toBeNull();
  });
});

describe("what V is shown of a question's paper", () => {
  it("is in the hint and the explanation, so 'which year?' needs no free answer", () => {
    const origin = "From the past paper: 8 Apr 2023 · 2023.";
    expect(hintView(q({ origin }))).toContain(origin);
    expect(explainView(q({ origin }), null)).toContain(origin);
  });

  it("adds no line when there is none", () => {
    expect(hintView(q())).not.toMatch(/past paper|practice question/i);
  });

  // Owner, 2026-11-16: "how many marks is this?" and "any other year?" had no answer though the site knows both.
  it("carries the marks and the other papers in the hint and the explanation", () => {
    const marks = "Marks: Q. 27 in Maharashtra HSC Biology June 2026 carries 4 marks.";
    const repeats = "Repeats: this same question was asked in 2 papers: Feb 2024, June 2026.";
    for (const v of [hintView(q({ marks, repeats })), explainView(q({ marks, repeats }), null)]) {
      expect(v).toContain(marks);
      expect(v).toContain(repeats);
    }
  });

  it("adds neither line when the question has no marks or repeats on record", () => {
    expect(explainView(q(), null)).not.toMatch(/^Marks:|^Repeats:/m);
  });
});

describe("explainView", () => {
  it("gives the key and the whole solution, labelled in the student's words", () => {
    const v = explainView(q(), null);
    expect(v).toContain("Correct answer: (B) 3");
    // The student hears what V reads: "Solution", not our word "stored" (2026-10-23).
    expect(v).toContain("Solution:");
    expect(v).not.toMatch(/stored/i);
    expect(v).toContain("Since \\(x > 0\\), \\(x = 3\\).");
  });

  it("names the student's wrong pick, so V can start from it", () => {
    expect(explainView(q(), "A")).toContain("The student chose (A) -3, which is wrong.");
    expect(explainView(q(), "B")).toContain("The student chose (B) 3, which is right.");
  });

  it("names a numeric answer the student entered, right or wrong, within the mock's tolerance", () => {
    const nat = q({ format: "numeric", options: [], numericAnswer: 20 });
    expect(explainView(nat, null, 18)).toContain("The student entered 18, which is wrong.");
    expect(explainView(nat, null, 20)).toContain("The student entered 20, which is right.");
    expect(explainView(nat, null, 20.001)).toContain("which is right.");
    // 0 is a real answer, not "nothing entered".
    expect(explainView(q({ format: "numeric", options: [], numericAnswer: 0 }), null, 0)).toContain("The student entered 0, which is right.");
    expect(explainView(nat, null, null)).not.toContain("entered");
  });

  it("says plainly when no worked solution is stored", () => {
    const v = explainView(q({ solution: null }), null);
    expect(v).toContain("No worked solution for this question");
    expect(v).not.toMatch(/stored/i);
    expect(v).toContain("Correct answer: (B) 3");
  });

  it("carries the passage of a set question", () => {
    expect(explainView(q({ context: "Read the passage. Rivers flood." }), null)).toContain("Passage: Read the passage. Rivers flood.");
  });
});

describe("answerText", () => {
  it("names the key of an MCQ, a numeric answer, and a written one", () => {
    expect(answerText(q())).toBe("(B) 3");
    expect(answerText(q({ format: "numeric", options: [], numericAnswer: 12.5 }))).toBe("12.5");
    expect(answerText(q({ format: "subjective", options: [] }))).toBe("the model answer in the solution");
  });

  it("names every correct option of a multiple-select question and says so", () => {
    const opts = q().options.map((o) => ({ ...o, isCorrect: o.label === "A" || o.label === "B" }));
    expect(answerText(q({ format: "msq", options: opts }))).toBe("(A) -3 and (B) 3 (more than one option is correct)");
    const one = q().options.map((o) => ({ ...o, isCorrect: o.label === "C" }));
    expect(answerText(q({ format: "msq", options: one }))).toBe("(C) 9 (the only correct option in this multiple-select question)");
  });

  it("does not invent a key when an MCQ has none marked", () => {
    expect(answerText(q({ options: q().options.map((o) => ({ ...o, isCorrect: false })) }))).toBe("not recorded");
  });
});

describe("revealCheck", () => {
  it("lets a pass holder or a day with no limit through without counting", () => {
    expect(revealCheck({ limit: null, todayIds: [], questionId: "q1" })).toEqual({ kind: "ok", counts: false });
  });

  it("does not count a question already opened today again", () => {
    expect(revealCheck({ limit: 30, todayIds: ["q1"], questionId: "q1" })).toEqual({ kind: "ok", counts: false });
  });

  it("counts a new question while answers are left", () => {
    expect(revealCheck({ limit: 30, todayIds: ["a", "b"], questionId: "q1" })).toEqual({ kind: "ok", counts: true });
  });

  it("stops at the limit", () => {
    const ids = Array.from({ length: 30 }, (_, i) => `x${i}`);
    expect(revealCheck({ limit: 30, todayIds: ids, questionId: "q1" })).toEqual({ kind: "limit", limit: 30 });
  });
});

describe("pickSimilar", () => {
  it("never picks the same question or one already opened today", () => {
    expect(pickSimilar(["q1", "q2", "q3"], new Set(["q1", "q2"]), () => 0)).toBe("q3");
  });

  it("is null when nothing is left", () => {
    expect(pickSimilar(["q1"], new Set(["q1"]), () => 0)).toBeNull();
  });

  it("varies the pick, so a second ask is a different question", () => {
    expect(pickSimilar(["a", "b", "c"], new Set(), () => 0)).toBe("a");
    expect(pickSimilar(["a", "b", "c"], new Set(), () => 0.99)).toBe("c");
  });
});

// A V explanation is one of the day's free answers (owner, 2026-10-19): the count must include it.
describe("the day's free answers", () => {
  it("count V's explanations with the bank, board and guide reveals", () => {
    expect(DAILY_REVEAL_SURFACES).toContain("v");
    for (const s of ["bank", "board", "guide"]) expect(DAILY_REVEAL_SURFACES).toContain(s);
  });
});

// Text pasted from a rendered page: "8 · Integration by Substitution Find : ∫ cot ⁡ x sin ⁡ x cos ⁡ x d x ... give me pure ans".
describe("searchWordsOf", () => {
  it("keeps the longest real words and drops the maths debris", () => {
    const words = searchWordsOf("Find the combined equation of pair of lines passing through (2, 3) and perpendicular to 3x+2y−1=0", 4);
    expect(words).toEqual(["perpendicular", "combined", "equation", "passing"]);
  });

  it("ignores short tokens such as cot, sin and d x", () => {
    expect(searchWordsOf("∫ cot ⁡ x sin ⁡ x cos ⁡ x d x integration substitution", 6)).toEqual(["substitution", "integration"]);
  });

  // 2026-12-21 (photo questions, Step 0): a paste's longest words were often its OPTIONS' words, so a stem in the
  // bank went unfound. The words now come from the stem alone (stemOfPaste); the whole paste is still compared.
  it("takes its words from the stem, not the options", () => {
    const paste = "How is carbon black obtained? (a) By heating wood charcoal strongly (b) Incomplete combustion of hydrocarbons (c) Electrolysis (d) Distillation";
    expect(searchWordsOf(paste, 4)).toEqual(["obtained", "carbon", "black"]);
  });
});

describe("stemOfPaste", () => {
  it("cuts at the first of two option labels: (a) (b), (1) (2), A) B), A. B.", () => {
    expect(stemOfPaste("Which gas is used in balloons? (a) Helium (b) Oxygen (c) Neon (d) Argon")).toBe("Which gas is used in balloons?");
    expect(stemOfPaste("Which gas is used in balloons?\n(1) Helium\n(2) Oxygen")).toBe("Which gas is used in balloons?");
    expect(stemOfPaste("Which gas is used in balloons? A) Helium B) Oxygen")).toBe("Which gas is used in balloons?");
    expect(stemOfPaste("Which gas is used in balloons?\nA. Helium\nB. Oxygen")).toBe("Which gas is used in balloons?");
  });

  it("keeps a paste with no option list whole, and a lone (a) inside the stem", () => {
    expect(stemOfPaste("Find the combined equation of pair of lines")).toBe("Find the combined equation of pair of lines");
    expect(stemOfPaste("In part (a) of the figure, find the current")).toBe("In part (a) of the figure, find the current");
  });

  it("keeps the whole paste when the cut would leave almost nothing", () => {
    const paste = "Consider: (1) Statement one is about rivers (2) Statement two is about mountains";
    expect(stemOfPaste(paste)).toBe(paste);
  });
});

describe("parseAskedQuestion", () => {
  const ID = "11111111-1111-4111-8111-111111111111";
  it("reads the tapped question and the student's pick", () => {
    expect(parseAskedQuestion({ id: ID, chose: "b" })).toEqual({ id: ID, chose: "B", entered: null, skipped: false });
    expect(parseAskedQuestion({ id: ID })).toEqual({ id: ID, chose: null, entered: null, skipped: false });
  });

  // 2026-10-24: on a mock result, V asked a student who had skipped the question "which option did you pick?".
  it("reads a numeric answer the student entered, and a question they skipped in a test", () => {
    expect(parseAskedQuestion({ id: ID, chose: null, entered: 12.5 })).toEqual({ id: ID, chose: null, entered: 12.5, skipped: false });
    expect(parseAskedQuestion({ id: ID, chose: null, entered: 0 })).toEqual({ id: ID, chose: null, entered: 0, skipped: false });
    expect(parseAskedQuestion({ id: ID, chose: null, skipped: true })).toEqual({ id: ID, chose: null, entered: null, skipped: true });
  });

  it("drops an entered value that is not a finite number, and a skip that contradicts an answer", () => {
    expect(parseAskedQuestion({ id: ID, entered: "12" })?.entered).toBeNull();
    expect(parseAskedQuestion({ id: ID, entered: Number.NaN })?.entered).toBeNull();
    expect(parseAskedQuestion({ id: ID, entered: 1e12 })?.entered).toBeNull();
    expect(parseAskedQuestion({ id: ID, chose: "B", skipped: true })?.skipped).toBe(false);
    expect(parseAskedQuestion({ id: ID, entered: 3, skipped: true })?.skipped).toBe(false);
    expect(parseAskedQuestion({ id: ID, skipped: "yes" })?.skipped).toBe(false);
  });

  it("drops anything that is not a question id, and a pick that is not an option letter", () => {
    expect(parseAskedQuestion({ id: "x" })).toBeNull();
    expect(parseAskedQuestion(null)).toBeNull();
    expect(parseAskedQuestion("q1")).toBeNull();
    expect(parseAskedQuestion({ id: ID, chose: "F" })?.chose).toBeNull();
    // IMAT prints five options, so E is a real pick.
    expect(parseAskedQuestion({ id: ID, chose: "e" })?.chose).toBe("E");
  });

  // 2026-12-26: the card's "How did you get it?" box sends the working with onCard, so V adds no check
  // its card cannot show (lib/questions/askBox).
  it("reads working sent from the card, and only with a pick and working", () => {
    expect(parseAskedQuestion({ id: ID, chose: "C", working: true, onCard: true })).toEqual({
      id: ID,
      chose: "C",
      entered: null,
      skipped: false,
      working: true,
      onCard: true,
    });
    expect(parseAskedQuestion({ id: ID, chose: "C", onCard: true })?.onCard).toBeUndefined();
    expect(parseAskedQuestion({ id: ID, working: true, onCard: true })?.onCard).toBeUndefined();
    expect(parseAskedQuestion({ id: ID, chose: "C", working: true, onCard: "yes" })?.onCard).toBeUndefined();
  });
});

// 2026-10-19 check: a pasted, maths-heavy stem found nothing, and word search attached a DIFFERENT question.
describe("matchPasted", () => {
  const stems = [
    { id: "a", text: "The value of \\(\\int x^{x}(1+\\log x)\\,dx\\) is equal to" },
    { id: "b", text: "\\(\\int \\cos^{-\\frac{3}{7}}x\\,\\sin^{-\\frac{11}{7}}x\\,dx =\\)" },
    { id: "c", text: "Find \\(\\int \\frac{\\cot x}{\\sin x \\cos x}\\,dx\\)" },
    { id: "d", text: "Evaluate \\(\\int e^{x}(\\sin x + \\cos x)\\,dx\\)" },
  ];

  it("finds a stem pasted from the rendered page, maths debris and all", () => {
    expect(matchPasted("The value of ( int x x (1 + logx)dx ) is equal to . give me pure ans", stems)[0]).toBe("a");
    expect(matchPasted("8 · Integration by Substitution Find : ∫ cot ⁡ x sin ⁡ x cos ⁡ x d x give me pure ans", stems)[0]).toBe("c");
  });

  it("returns nothing for text that is no stem in the chapter", () => {
    expect(matchPasted("how do I study for the board exam in less time", stems)).toEqual([]);
  });

  // A copy of a rendered fraction can come out denominator first (3/7 as "73"), and a short stem
  // such as \int\cos^7 x\,dx is "mostly contained" in any long paste: the bigger overlap wins.
  it("ranks by how much is shared, so a short stem inside a long paste does not win, and reads digits in any order", () => {
    const withDecoy = [...stems, { id: "short", text: "\\(\\int \\cos^7 x\\, dx\\)" }];
    expect(matchPasted("∫cos−73​xsin−711​xdx give answer", withDecoy)[0]).toBe("b");
  });
});
