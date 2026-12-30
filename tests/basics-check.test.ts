/**
 * "Can I check your basics?" in V's chat (owner, 2026-12-30, lib/basics/check):
 * after a wrong answer and "How did you get it?", three quick questions on the
 * ideas behind it, then a plain verdict, then the explanation.
 */
import { describe, expect, it } from "vitest";
import {
  BASICS_CHECK_SIZE,
  BASICS_CHECK_V_FACT,
  BASICS_OFFER_LINE,
  basicsCheckOn,
  basicsNote,
  conceptLabel,
  declinedLately,
  isCareless,
  offerAnswer,
  parseBasicsSet,
  pickThree,
  splitHeld,
  subtopicsOf,
  verdictOf,
  wantsExplanation,
} from "@/lib/basics/check";
import type { Basic } from "@/lib/basics/plan";
import type { StepCheck, StepSet } from "@/lib/steps/core";
import { DEFAULT_CHAT_SETTINGS } from "@/lib/chat/settings";

const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const check = (n: number | null, concept: string, name: string | null = concept): StepCheck => ({
  kind: "formula",
  concept,
  conceptName: name,
  question: `Q${n}`,
  options: [
    { text: "a", why: null },
    { text: "b", why: "no" },
    { text: "c", why: "no" },
  ],
  right: 0,
  ...(n === null ? {} : { checkId: id(n) }),
});
const set = (...checks: (StepCheck | null)[]): StepSet => ({ steps: checks.map((c, i) => ({ text: `s${i}`, check: c })) });
const sibling = (n: number, concept: string) => ({ checkId: id(n), questionId: id(100 + n), set: set(null, check(n, concept)) });
const ids = (b: readonly Basic[] | null) => b?.map((x) => x.checkId);

describe("pickThree", () => {
  const own = { questionId: id(1), set: set(check(10, "det/adjoint"), check(null, "det/own-step"), check(11, "det/power")) };

  it("asks the question's own shared basics first, then the same idea, then the same notes topic", () => {
    const got = pickThree({ own, siblings: [sibling(20, "det/other"), sibling(21, "det/adjoint")], skip: new Set() });
    expect(ids(got)).toEqual([id(10), id(11), id(21)]);
    expect(got![0]).toMatchObject({ questionId: id(1), step: 0, behind: [id(1)] });
    expect(got![2]).toMatchObject({ questionId: id(121), step: 1, behind: [] });
  });

  it("never asks a check that belongs to the question alone, or one already known", () => {
    const got = pickThree({ own, siblings: [sibling(20, "det/other"), sibling(21, "det/more")], skip: new Set([id(10)]) });
    expect(ids(got)).toEqual([id(11), id(20), id(21)]);
  });

  it("offers nothing with fewer than three, and never the same check twice", () => {
    expect(pickThree({ own, siblings: [], skip: new Set() })).toBeNull();
    expect(pickThree({ own, siblings: [sibling(10, "det/adjoint")], skip: new Set() })).toBeNull();
  });

  it("drops a sibling whose question no longer carries the check", () => {
    const stale = { checkId: id(30), questionId: id(130), set: set(null) };
    expect(pickThree({ own, siblings: [stale], skip: new Set() })).toBeNull();
  });

  it("reads the notes topics from every check, the question's own ones too", () => {
    expect(subtopicsOf(set(check(null, "det/own"), check(3, "inv/x"), check(null, "det/y")))).toEqual(["det", "inv"]);
    expect(subtopicsOf(set(null))).toEqual([]);
  });
});

describe("when V does not offer", () => {
  it("careless slips the student typed get the explanation at once", () => {
    for (const t of ["misclick", "silly mistake it was", "By mistake it's 12", "galti se ho gaya", "I clicked the wrong option"]) expect(isCareless(t), t).toBe(true);
    for (const t of [
      "I did 4 to the power 3 because the order is 3",
      "I took r instead of h by mistake because the formula for the cone has the slant height in it I think",
      "I don't know",
    ])
      expect(isCareless(t), t).toBe(false);
  });

  it("a plain ask for the explanation is not working", () => {
    for (const t of ["explain", "please explain", "just explain it", "solution batao", "full solution"]) expect(wantsExplanation(t), t).toBe(true);
    for (const t of ["I used the solution formula for x", "explain why my way of cancelling the squares is wrong here"]) expect(wantsExplanation(t), t).toBe(false);
  });

  it("two Not now in a row stop the offer for a week", () => {
    const now = new Date("2026-12-30T10:00:00Z");
    const at = (d: string) => `2026-12-${d}T10:00:00Z`;
    expect(declinedLately([{ action: "no", at: at("29") }, { action: "no", at: at("28") }], now)).toBe(true);
    expect(declinedLately([{ action: "no", at: at("29") }], now)).toBe(false);
    expect(declinedLately([{ action: "no", at: at("29") }, { action: "yes", at: at("28") }], now)).toBe(false);
    expect(declinedLately([{ action: "yes", at: at("29") }, { action: "no", at: at("28") }, { action: "no", at: at("27") }], now)).toBe(false);
    expect(declinedLately([{ action: "no", at: at("22") }, { action: "no", at: at("21") }], now)).toBe(false);
    // Any order in, newest first is what counts.
    expect(declinedLately([{ action: "no", at: at("27") }, { action: "no", at: at("28") }, { action: "yes", at: at("20") }], now)).toBe(true);
  });

  it("needs its own switch and the ones it stands on", () => {
    const all = { ...DEFAULT_CHAT_SETTINGS, aiEnabled: true, explainEnabled: true, askFirst: true, stepByStep: true, basicsCheck: true };
    expect(basicsCheckOn(all)).toBe(true);
    for (const k of ["aiEnabled", "explainEnabled", "askFirst", "stepByStep", "basicsCheck"] as const) expect(basicsCheckOn({ ...all, [k]: false })).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.basicsCheck).toBe(false);
  });
});

describe("the offer answered by typing", () => {
  it("reads a short yes or no, and nothing else", () => {
    for (const t of ["yes", "Yes, check", "ok", "haan", "sure"]) expect(offerAnswer(t), t).toBe("yes");
    for (const t of ["no", "not now", "nahi", "No thanks"]) expect(offerAnswer(t), t).toBe("no");
    for (const t of ["why is it 16", "no idea how the adjoint works", "ok but what is the adjoint of A"]) expect(offerAnswer(t), t).toBeNull();
  });
});

describe("splitHeld", () => {
  it("keeps the steps back and shows the opening line", () => {
    const reply = "You used the order, 3, as the power.\n\n1. Start from the adjoint.\n2. Take determinants.\n3. So 16.\n\nAnswer: (B)";
    expect(splitHeld(reply)).toEqual({ head: "You used the order, 3, as the power.", rest: "1. Start from the adjoint.\n2. Take determinants.\n3. So 16.\n\nAnswer: (B)" });
  });
  it("with no steps, holds everything after the first paragraph", () => {
    expect(splitHeld("You mixed up two rules.\n\nThe rule is this.")).toEqual({ head: "You mixed up two rules.", rest: "The rule is this." });
  });
  it("with nothing to show first, holds it all rather than give it away", () => {
    expect(splitHeld("1. One.\n2. Two.")).toEqual({ head: "", rest: "1. One.\n2. Two." });
    expect(splitHeld("It is 16.")).toEqual({ head: "", rest: "It is 16." });
  });
});

describe("verdictOf", () => {
  const b = (n: number, concept: string, name: string): Basic => ({ ...check(n, concept, name), checkId: id(n), questionId: id(1), step: 0, behind: [] });
  const three = [b(1, "det/adjoint", "The adjoint"), b(2, "det/product", "Determinant of products"), b(3, "det/power", "Adjoint power formulas")];

  it("names the one weak topic and says where it went", () => {
    const v = verdictOf(three, [1, 0, 0], true)!;
    expect(v.line).toBe("I think you need to learn one topic: The adjoint.");
    expect(v.added).toBe("one");
    expect(v.rows).toEqual([
      { concept: "det/adjoint", name: "The adjoint", result: "wrong" },
      { concept: "det/product", name: "Determinant of products", result: "right" },
      { concept: "det/power", name: "Adjoint power formulas", result: "right" },
    ]);
    expect(v.learn).toBe("det/adjoint");
  });
  it("counts topics, not questions, and a miss beats a right pick on the same topic", () => {
    const same = [b(1, "det/adjoint", "The adjoint"), b(2, "det/adjoint", "The adjoint"), b(3, "det/power", "Adjoint power formulas")];
    const v = verdictOf(same, [0, 2, 0], true)!;
    expect(v.line).toBe("I think you need to learn one topic: The adjoint.");
    expect(v.rows.map((r) => r.result)).toEqual(["wrong", "right"]);
    expect(verdictOf(three, [1, 1, 0], true)!.line).toBe("I think you need to learn 2 topics: The adjoint and Determinant of products.");
    expect(verdictOf(three, [1, 1, 1], true)!.line).toBe("I think you need to learn 3 topics: The adjoint, Determinant of products and Adjoint power formulas.");
  });
  it("does not say it was added when saving failed", () => {
    expect(verdictOf(three, [1, 0, 0], false)!.added).toBeNull();
  });
  it("all right: the gap is in using them", () => {
    const v = verdictOf(three, [0, 0, 0], true)!;
    expect(v.line).toBe("You know the basics behind this one. The gap is in using them here, so watch the steps.");
    expect(v.added).toBeNull();
    expect(v.learn).toBeNull();
  });
  it("never claims they know what they skipped or did not reach", () => {
    expect(verdictOf(three, [0, -1, 0], true)!.line).toBe("You got 2 of 2 right.");
    expect(verdictOf(three, [0], true)!.line).toBe("You got 1 of 1 right.");
    expect(verdictOf(three, [], true)).toBeNull();
    expect(verdictOf(three, [-1, -1, -1], true)).toBeNull();
  });
  it("has a name for a check without one", () => {
    expect(conceptLabel("det/two-by-two", null)).toBe("Two by two");
  });
});

describe("what V is told", () => {
  it("the results, so the explanation can lean on them without repeating them", () => {
    const note = basicsNote([
      { name: "The adjoint", correct: false },
      { name: "Adjoint power formulas", correct: true },
      { name: "Skipped one", correct: null },
    ])!;
    expect(note).toContain("Missed: The adjoint");
    expect(note).toContain("Right: Adjoint power formulas");
    expect(note).not.toContain("Skipped one");
    expect(basicsNote([{ name: "x", correct: null }])).toBeNull();
    expect(basicsNote([])).toBeNull();
  });
  it("the copy is plain, with no dashes", () => {
    for (const s of [BASICS_OFFER_LINE, BASICS_CHECK_V_FACT]) expect(s).not.toMatch(/—| -- | – /);
    expect(BASICS_OFFER_LINE).toBe("Can I check your basics? 3 quick questions, then I'll explain.");
    expect(BASICS_CHECK_SIZE).toBe(3);
  });
});

describe("parseBasicsSet", () => {
  it("takes the server's set back and refuses anything else", () => {
    const good = [1, 2, 3].map((n) => ({ ...check(n, "det/a"), checkId: id(n), questionId: id(9), step: 2, behind: [] }));
    expect(parseBasicsSet(JSON.parse(JSON.stringify(good)))).toEqual(good);
    expect(parseBasicsSet(good.slice(0, 2))).toBeNull();
    expect(parseBasicsSet([{ ...good[0], right: 7 }, good[1], good[2]])).toBeNull();
    expect(parseBasicsSet(null)).toBeNull();
  });
});
