import { describe, it, expect } from "vitest";
import {
  remainingSecs,
  clockOffsetMs,
  remainingSecsOnServerClock,
  offsetFromServerRemaining,
  isEarlyExpiredSubmit,
  EXPIRED_SUBMIT_GRACE_SECS,
  paletteState,
  gradeMock,
  type MockGradeQuestion,
} from "@/lib/mocks/attempt";
import type { OptionLabel, SavedResponse } from "@/lib/mocks/answers";

/** An MCQ answer key. */
const key = (label: OptionLabel) => ({ kind: "mcq" as const, label });
/** A JEE Section-B (NAT) answer key. */
const natKey = (value: number) => ({ kind: "numeric" as const, value });
/** A student picking an option. */
const pick = (label: string): SavedResponse => ({
  selectedLabel: label as OptionLabel,
  numericResponse: null,
});
/** A student typing a numeric answer. */
const typed = (numericResponse: number): SavedResponse => ({
  selectedLabel: null,
  numericResponse,
});
/** Visited, nothing entered. */
const blank: SavedResponse = { selectedLabel: null, numericResponse: null };

describe("remainingSecs", () => {
  const expires = "2026-01-01T10:00:00.000Z";
  it("returns whole seconds left until expiry", () => {
    expect(remainingSecs(expires, Date.parse("2026-01-01T09:30:00.000Z"))).toBe(1800);
  });
  it("floors partial seconds", () => {
    expect(remainingSecs(expires, Date.parse("2026-01-01T09:59:59.500Z"))).toBe(0);
  });
  it("never goes negative once expired", () => {
    expect(remainingSecs(expires, Date.parse("2026-01-01T10:05:00.000Z"))).toBe(0);
  });
});

/**
 * A phone whose clock is wrong (2026-12-09: 24 attempts by 7 students "expired"
 * 2 seconds in) must still see the real time left: the runner reads the
 * server's clock through an offset measured once, never the phone's own.
 */
describe("the runner's timer on the server's clock", () => {
  const started = Date.parse("2026-12-09T09:06:30.000Z");
  const expires = new Date(started + 15 * 60_000).toISOString();
  const MIN = 60_000;

  it("a phone 20 minutes fast still shows 15 minutes left at the start", () => {
    const phoneNow = started + 20 * MIN;
    const offset = clockOffsetMs(started, phoneNow);
    expect(remainingSecsOnServerClock(expires, phoneNow, offset)).toBe(900);
  });

  it("a phone 20 minutes slow still ends on time", () => {
    const phoneAtLoad = started - 20 * MIN;
    const offset = clockOffsetMs(started, phoneAtLoad);
    // 15 minutes later on the phone is the server's expiry.
    expect(remainingSecsOnServerClock(expires, phoneAtLoad + 15 * MIN, offset)).toBe(0);
    expect(remainingSecsOnServerClock(expires, phoneAtLoad + 14 * MIN, offset)).toBe(60);
  });

  it("a right clock gives an offset of 0", () => {
    expect(clockOffsetMs(started, started)).toBe(0);
  });

  it("resyncs from the seconds the server says are left", () => {
    const phoneNow = started + 3 * 60 * MIN; // three hours fast
    const offset = offsetFromServerRemaining(expires, 897, phoneNow);
    expect(remainingSecsOnServerClock(expires, phoneNow, offset)).toBe(897);
  });
});

describe("isEarlyExpiredSubmit: a 'time is up' the server's clock does not agree with", () => {
  const expires = "2026-12-09T09:21:30.000Z";
  const at = (iso: string) => Date.parse(iso);

  it("is early with 15 minutes left (the 2-second expiry)", () => {
    expect(isEarlyExpiredSubmit(expires, at("2026-12-09T09:06:32.000Z"))).toBe(true);
  });
  it("is early with one second past the grace left", () => {
    expect(EXPIRED_SUBMIT_GRACE_SECS).toBe(30);
    expect(isEarlyExpiredSubmit(expires, at("2026-12-09T09:20:59.000Z"))).toBe(true);
  });
  it("is not early inside the grace (a slow network or a slightly slow clock)", () => {
    expect(isEarlyExpiredSubmit(expires, at("2026-12-09T09:21:00.000Z"))).toBe(false);
    expect(isEarlyExpiredSubmit(expires, at("2026-12-09T09:21:20.000Z"))).toBe(false);
  });
  it("is not early once the time is up", () => {
    expect(isEarlyExpiredSubmit(expires, at("2026-12-09T09:21:30.000Z"))).toBe(false);
    expect(isEarlyExpiredSubmit(expires, at("2026-12-09T10:00:00.000Z"))).toBe(false);
  });
});

describe("paletteState", () => {
  it("is not_visited when there is no answer row", () => {
    expect(paletteState(undefined)).toBe("not_visited");
  });
  it("is not_answered when visited with no selection", () => {
    expect(paletteState({ ...blank, isFlagged: false })).toBe("not_answered");
  });
  it("is answered when a selection exists", () => {
    expect(paletteState({ ...pick("B"), isFlagged: false })).toBe("answered");
  });
  it("a marked question with no answer is flagged", () => {
    expect(paletteState({ ...blank, isFlagged: true })).toBe("flagged");
  });
  it("a marked question WITH an answer is its own state, not plain flagged", () => {
    // The student must be able to tell which marked questions still need an answer.
    expect(paletteState({ ...pick("C"), isFlagged: true })).toBe("answered_flagged");
  });
});

describe("gradeMock", () => {
  const marking = { correct: 2.5, wrong: -0.83 };
  const questions: MockGradeQuestion[] = [
    { questionId: "q1", sectionKey: "mathematics", marks: 2.5, negMarks: -0.83, answer: key("A") },
    { questionId: "q2", sectionKey: "mathematics", marks: 2.5, negMarks: -0.83, answer: key("B") },
    { questionId: "q3", sectionKey: "mathematics", marks: 2.5, negMarks: -0.83, answer: key("C") },
    { questionId: "q4", sectionKey: "mathematics", marks: 2.5, negMarks: -0.83, answer: key("D") },
  ];

  it("scores correct / wrong / skipped with negative marking", () => {
    const r = gradeMock(questions, {
      q1: pick("A"), // correct
      q2: pick("A"), // wrong
      q3: blank, // skipped
      // q4 absent → skipped
    });
    expect(r.correct).toBe(1);
    expect(r.wrong).toBe(1);
    expect(r.skipped).toBe(2);
    // 2.5 - 0.83 = 1.67
    expect(r.score).toBeCloseTo(1.67, 2);
    expect(r.maxScore).toBe(10);
  });

  it("is case-insensitive on the chosen letter", () => {
    const r = gradeMock(questions, { q1: pick("a"), q2: pick("b"), q3: pick("c"), q4: pick("d") });
    expect(r.correct).toBe(4);
    expect(r.score).toBe(10);
    expect(r.wrong).toBe(0);
    expect(r.skipped).toBe(0);
  });

  it("breaks the score down per section", () => {
    const mixed: MockGradeQuestion[] = [
      { questionId: "e1", sectionKey: "english", marks: 4, negMarks: -1.33, answer: key("A") },
      { questionId: "g1", sectionKey: "gk", marks: 4, negMarks: -1.33, answer: key("B") },
    ];
    const r = gradeMock(mixed, { e1: pick("A"), g1: pick("X") });
    expect(r.sectionScores.english).toMatchObject({ correct: 1, wrong: 0, skipped: 0, score: 4 });
    expect(r.sectionScores.gk).toMatchObject({ correct: 0, wrong: 1, skipped: 0 });
    expect(r.sectionScores.gk.score).toBeCloseTo(-1.33, 2);
  });

  it("a full-blank paper scores zero, not negative", () => {
    const r = gradeMock(questions, {});
    expect(r.score).toBe(0);
    expect(r.skipped).toBe(4);
  });

  // Officially-dropped / bonus questions (NTA awarded full marks to everyone):
  // a grace question always scores full, never penalizes, regardless of answer.
  it("awards a grace question full marks regardless of the answer", () => {
    const grace: MockGradeQuestion[] = [
      { questionId: "g1", sectionKey: "chemistry", marks: 4, negMarks: -1, answer: key("A"), grace: true },
      { questionId: "g2", sectionKey: "botany", marks: 4, negMarks: -1, answer: key("B"), grace: true },
      { questionId: "g3", sectionKey: "physics", marks: 4, negMarks: -1, answer: key("C"), grace: true },
    ];
    // g1 answered "wrong", g2 skipped, g3 answered "right" — all award +4, none penalize.
    const r = gradeMock(grace, { g1: pick("D"), g3: pick("C") });
    expect(r.score).toBe(12);
    expect(r.correct).toBe(3);
    expect(r.wrong).toBe(0);
    expect(r.skipped).toBe(0);
    expect(r.maxScore).toBe(12);
    expect(r.verdicts).toEqual({ g1: 1, g2: 1, g3: 1 });
    expect(r.sectionScores.chemistry).toMatchObject({ correct: 1, wrong: 0, score: 4 });
  });

  /**
   * CDS marks are fractional (100 marks / 120 questions = 0.8333 each). Summing
   * 0.8333 one hundred and twenty times gives 99.99600000000001 in floating
   * point — maxScore must be rounded like `score` already is, or the results
   * page renders "/ 99.996". Applies to the per-section maxScore too.
   */
  it("rounds maxScore so a fractional-marks paper reports its true total", () => {
    const cds: MockGradeQuestion[] = Array.from({ length: 120 }, (_, i) => ({
      questionId: `c${i + 1}`,
      sectionKey: "english",
      marks: 0.8333,
      negMarks: -0.2778,
      answer: key("A"),
    }));
    const r = gradeMock(cds, {});
    expect(r.maxScore).toBe(100);
    expect(r.sectionScores.english.maxScore).toBe(100);
    expect(r.skipped).toBe(120);
    expect(r.score).toBe(0);
  });

  it("mixes grace and normal questions correctly", () => {
    const mixed: MockGradeQuestion[] = [
      { questionId: "n1", sectionKey: "physics", marks: 4, negMarks: -1, answer: key("A") },
      { questionId: "g1", sectionKey: "physics", marks: 4, negMarks: -1, answer: key("B"), grace: true },
    ];
    const r = gradeMock(mixed, { n1: pick("Z"), g1: pick("Z") }); // both wrong picks
    // n1 penalized (-1), g1 graced (+4) → 3
    expect(r.score).toBe(3);
    expect(r.correct).toBe(1); // the grace one
    expect(r.wrong).toBe(1); // the real one
  });

  /**
   * JEE Mains Section B is a NUMERIC-answer (NAT) question — no options, the key
   * a value. These grade through the same +4/-1 as Section A on a 2025+ paper.
   */
  describe("JEE Section-B (numeric) questions", () => {
    const jee: MockGradeQuestion[] = [
      { questionId: "a1", sectionKey: "physics", marks: 4, negMarks: -1, answer: key("C") },
      { questionId: "b1", sectionKey: "physics", marks: 4, negMarks: -1, answer: natKey(17280) },
      { questionId: "b2", sectionKey: "physics", marks: 4, negMarks: -1, answer: natKey(0) },
      { questionId: "b3", sectionKey: "physics", marks: 4, negMarks: -1, answer: natKey(9) },
    ];

    it("grades a mixed MCQ + NAT section", () => {
      const r = gradeMock(jee, {
        a1: pick("C"), // correct
        b1: typed(17280), // correct
        b2: typed(5), // wrong
        // b3 absent → skipped
      });
      expect(r.correct).toBe(2);
      expect(r.wrong).toBe(1);
      expect(r.skipped).toBe(1);
      expect(r.score).toBe(7); // 4 + 4 - 1
      expect(r.maxScore).toBe(16);
      expect(r.verdicts).toEqual({ a1: 1, b1: 1, b2: -1, b3: 0 });
    });

    /** 0 is a real NAT answer and is falsy — a truthiness check would score a
     *  correct 0 as "skipped" and hand the student a mark they did not lose. */
    it("scores a typed ZERO as answered, not skipped", () => {
      const r = gradeMock(jee, { b2: typed(0) });
      expect(r.correct).toBe(1);
      expect(r.skipped).toBe(3);
      expect(r.verdicts.b2).toBe(1);
    });

    /** A letter cannot answer a NAT question and a number cannot answer an MCQ:
     *  a kind mismatch is wrong, never silently right. */
    it("does not credit a response of the wrong kind", () => {
      const r = gradeMock(jee, { a1: typed(3), b3: pick("A") });
      expect(r.correct).toBe(0);
      expect(r.wrong).toBe(2);
    });
  });

  /**
   * The key cannot be missing at grade time — validatePaperRows refuses to build
   * such a paper — but if it ever were, a student must not be PENALISED for our
   * defect. This is deliberately safer than the old `key ?? "A"` fallback, which
   * silently marked every A-picker correct.
   */
  it("never penalises an attempt when the key is missing", () => {
    const orphan: MockGradeQuestion[] = [
      { questionId: "x1", sectionKey: "physics", marks: 4, negMarks: -1, answer: null },
    ];
    const r = gradeMock(orphan, { x1: pick("A") });
    expect(r.wrong).toBe(0);
    expect(r.score).toBe(0);
    expect(r.verdicts.x1).toBe(0);
  });
});

describe("gradeMock with per-option marks (MPSC CSAT Decision Making)", () => {
  // MPSC's grid for a decision-making question: every option earns its own
  // marks, the best one full marks, and no option is ever penalised.
  const dm: MockGradeQuestion = {
    questionId: "dm",
    sectionKey: "csat",
    marks: 2.5,
    negMarks: 0,
    answer: key("C"),
    optionMarks: { A: 1, B: 1.5, C: 2.5, D: 0 },
  };
  const plain: MockGradeQuestion = { questionId: "p", sectionKey: "csat", marks: 2.5, negMarks: -0.8333, answer: key("A") };

  it("scores the picked option's own marks, and counts only the best option as correct", () => {
    const r = gradeMock([dm], { dm: pick("B") });
    expect(r.score).toBe(1.5);
    expect(r.maxScore).toBe(2.5);
    expect(r.correct).toBe(0);
    expect(r.wrong).toBe(1);
    expect(r.verdicts.dm).toBe(-1);
    expect(r.sectionScores.csat.score).toBe(1.5);
  });

  it("gives full marks for the best option", () => {
    const r = gradeMock([dm], { dm: pick("c") });
    expect(r.score).toBe(2.5);
    expect(r.correct).toBe(1);
    expect(r.verdicts.dm).toBe(1);
  });

  it("never goes negative: the zero-mark option scores 0", () => {
    const r = gradeMock([dm], { dm: pick("D") });
    expect(r.score).toBe(0);
    expect(r.wrong).toBe(1);
  });

  it("scores a blank as skipped, and grace as full marks whatever was picked", () => {
    expect(gradeMock([dm], { dm: blank }).skipped).toBe(1);
    const g = gradeMock([{ ...dm, grace: true }], { dm: pick("D") });
    expect(g.score).toBe(2.5);
    expect(g.correct).toBe(1);
  });

  it("leaves the other questions on the paper's marking", () => {
    const r = gradeMock([dm, plain], { dm: pick("A"), p: pick("B") });
    // 1 (DM option A) - 0.8333 (plain wrong) = 0.1667
    expect(r.score).toBe(0.17);
    expect(r.maxScore).toBe(5);
  });
});

describe("gradeMock with multiple-select questions (UCEED, migration 0215)", () => {
  const ticks = (...selectedLabels: OptionLabel[]): SavedResponse => ({ selectedLabel: null, numericResponse: null, selectedLabels });
  const msqQ = (questionId: string, msqScheme: "exact" | "partial", negMarks: number) => ({
    questionId,
    sectionKey: "msq",
    marks: 4,
    negMarks,
    answer: { kind: "msq" as const, labels: ["A", "B", "C"] as OptionLabel[] },
    msqScheme,
  });

  it("under partial credit: exact +4, partly right +1 per tick and its own count, a wrong tick -1, blank 0", () => {
    const qs = ["q1", "q2", "q3", "q4"].map((id) => msqQ(id, "partial", -1));
    const r = gradeMock(qs, { q1: ticks("A", "B", "C"), q2: ticks("A", "C"), q3: ticks("A", "D"), q4: ticks() });
    expect(r).toMatchObject({ correct: 1, partial: 1, wrong: 1, skipped: 1, score: 4 + 2 - 1, maxScore: 16 });
    expect(r.sectionScores.msq).toMatchObject({ correct: 1, partial: 1, wrong: 1, skipped: 1, score: 5 });
  });

  it("all-or-nothing: a partly right answer is wrong and takes the penalty", () => {
    const r = gradeMock([msqQ("q1", "exact", -0.19)], { q1: ticks("A", "C") });
    expect(r).toMatchObject({ correct: 0, partial: 0, wrong: 1, score: -0.19 });
  });

  it("a grace MSQ earns full marks whatever was ticked", () => {
    const r = gradeMock([{ ...msqQ("q1", "partial", -1), grace: true }], { q1: ticks("D") });
    expect(r).toMatchObject({ correct: 1, score: 4 });
  });

  it("proportional (WBJEE Category 3): exact +2, partly right 2 x ticked / correct, a wrong tick 0, blank 0", () => {
    const wb = (questionId: string) => ({ ...msqQ(questionId, "partial", 0), marks: 2, msqScheme: "proportional" as const });
    const qs = ["q1", "q2", "q3", "q4"].map(wb);
    const r = gradeMock(qs, { q1: ticks("A", "B", "C"), q2: ticks("A", "C"), q3: ticks("A", "D"), q4: ticks() });
    expect(r).toMatchObject({ correct: 1, partial: 1, wrong: 1, skipped: 1, score: 3.33, maxScore: 8 });
    expect(r.sectionScores.msq).toMatchObject({ correct: 1, partial: 1, wrong: 1, skipped: 1, score: 3.33 });
  });

  it("a paper with no MSQ reports partial 0", () => {
    const r = gradeMock([{ questionId: "q1", sectionKey: "s", marks: 3, negMarks: -1, answer: key("A") }], { q1: pick("A") });
    expect(r.partial).toBe(0);
  });
});

describe("questionOutcome: one question's verdict and marks, shared by the score and the review", () => {
  it("reports partial credit with its marks, and the verdict as not fully right", async () => {
    const { questionOutcome } = await import("@/lib/mocks/attempt");
    const q = { questionId: "q", sectionKey: "s", marks: 4, negMarks: -1, answer: { kind: "msq" as const, labels: ["A", "B", "C"] as OptionLabel[] }, msqScheme: "partial" as const };
    expect(questionOutcome(q, { selectedLabel: null, numericResponse: null, selectedLabels: ["A", "B"] })).toEqual({ verdict: -1, partial: true, marks: 2 });
    expect(questionOutcome(q, { selectedLabel: null, numericResponse: null, selectedLabels: ["C", "B", "A"] })).toEqual({ verdict: 1, partial: false, marks: 4 });
    expect(questionOutcome(q, undefined)).toEqual({ verdict: 0, partial: false, marks: 0 });
  });

  it("reports proportional credit as partial, with its fraction of the marks", async () => {
    const { questionOutcome } = await import("@/lib/mocks/attempt");
    const q = { questionId: "q", sectionKey: "s", marks: 2, negMarks: 0, answer: { kind: "msq" as const, labels: ["A", "B", "C"] as OptionLabel[] }, msqScheme: "proportional" as const };
    const out = questionOutcome(q, { selectedLabel: null, numericResponse: null, selectedLabels: ["B"] });
    expect(out.verdict).toBe(-1);
    expect(out.partial).toBe(true);
    expect(out.marks).toBeCloseTo(2 / 3, 10);
    expect(questionOutcome(q, { selectedLabel: null, numericResponse: null, selectedLabels: ["B", "D"] })).toEqual({ verdict: -1, partial: false, marks: 0 });
  });

  it("scores an MCQ as before", async () => {
    const { questionOutcome } = await import("@/lib/mocks/attempt");
    const q = { questionId: "q", sectionKey: "s", marks: 3, negMarks: -0.71, answer: key("B") };
    expect(questionOutcome(q, pick("C"))).toEqual({ verdict: -1, partial: false, marks: -0.71 });
  });
});
