/**
 * "The basics behind your mistakes" (2026-12-29): which shared step checks a
 * student practises for one chapter, in which order, and which missed question
 * the set ends on. Pure core: src/lib/basics/plan.ts.
 */
import { describe, it, expect } from "vitest";
import type { StepCheck, StepSet } from "@/lib/steps/core";
import { BASICS_MAX, BASICS_MIN, basicsIntro, behindLine, canStopEarly, planBasics, stillBehind, summaryLine } from "@/lib/basics/plan";

const check = (id: string | undefined, question = `Q ${id}`): StepCheck => ({
  kind: "formula",
  concept: `topic/${id}`,
  conceptName: `Concept ${id}`,
  question,
  options: [
    { text: "right", why: null },
    { text: "no", why: "because" },
    { text: "never", why: "because" },
  ],
  right: 0,
  checkId: id,
});
/** A set whose steps carry these checks; null = a plain step, "own" = a question's own check. */
const set = (...ids: (string | null)[]): StepSet => ({
  steps: ids.map((id) => ({ text: "step", check: id === null ? null : id === "own" ? check(undefined) : check(id) })),
});
const missed = (questionId: string, s: StepSet, mcq = true) => ({ questionId, set: s, mcq });
const common = (checkId: string, questionId = `host-${checkId}`) => ({ checkId, questionId, set: set(null, checkId) });
const none: ReadonlySet<string> = new Set();

describe("planBasics", () => {
  it("puts the basic behind the most mistakes first, and records which mistakes", () => {
    const plan = planBasics({
      missed: [missed("q1", set("b", "a")), missed("q2", set("a")), missed("q3", set("c", "a"))],
      common: [],
      known: none,
    })!;
    expect(plan.basics.map((b) => b.checkId)).toEqual(["a", "b", "c"]);
    expect(plan.basics[0].behind).toEqual(["q1", "q2", "q3"]);
    expect(plan.topBehind).toBe(3);
  });

  it("answers each basic at the step it stands before, on a question that carries it", () => {
    const plan = planBasics({ missed: [missed("q1", set(null, "a", "b", "c"))], common: [], known: none })!;
    expect(plan.basics.map((b) => [b.questionId, b.step])).toEqual([["q1", 1], ["q1", 2], ["q1", 3]]);
  });

  it("leaves out a question's own checks: they make no sense away from it", () => {
    const plan = planBasics({ missed: [missed("q1", set("own", "a", "b", "c"))], common: [], known: none })!;
    expect(plan.basics.map((b) => b.checkId)).toEqual(["a", "b", "c"]);
  });

  it("counts a basic used twice in one question once", () => {
    const plan = planBasics({ missed: [missed("q1", set("a", "a", "b", "c"))], common: [], known: none })!;
    expect(plan.basics[0].behind).toEqual(["q1"]);
    expect(plan.basics).toHaveLength(3);
  });

  it("tops up to the maximum with the chapter's common basics, marked as behind no mistake", () => {
    const plan = planBasics({
      missed: [missed("q1", set("a", "b"))],
      common: ["a", "x", "y", "z", "w"].map((id) => common(id)),
      known: none,
    })!;
    expect(plan.basics.map((b) => b.checkId)).toEqual(["a", "b", "x", "y", "z"]);
    expect(plan.basics).toHaveLength(BASICS_MAX);
    expect(plan.basics[2].behind).toEqual([]);
    expect(plan.basics[2]).toMatchObject({ questionId: "host-x", step: 1 });
  });

  it("never asks more than the maximum", () => {
    const plan = planBasics({ missed: [missed("q1", set("a", "b", "c", "d", "e", "f"))], common: [common("x")], known: none })!;
    expect(plan.basics).toHaveLength(BASICS_MAX);
  });

  it("skips basics the student got right lately, own and common alike", () => {
    const plan = planBasics({
      missed: [missed("q1", set("a", "b"))],
      common: [common("x"), common("y"), common("z")],
      known: new Set(["a", "x"]),
    })!;
    expect(plan.basics.map((b) => b.checkId)).toEqual(["b", "y", "z"]);
  });

  it("offers nothing when no basic of their own is left, however many common ones there are", () => {
    const pool = ["x", "y", "z"].map((id) => common(id));
    expect(planBasics({ missed: [missed("q1", set("a"))], common: pool, known: new Set(["a"]) })).toBeNull();
    expect(planBasics({ missed: [missed("q1", set("own"))], common: pool, known: none })).toBeNull();
    expect(planBasics({ missed: [], common: pool, known: none })).toBeNull();
  });

  it("offers nothing below the minimum", () => {
    expect(BASICS_MIN).toBe(3);
    expect(planBasics({ missed: [missed("q1", set("a"))], common: [common("x")], known: none })).toBeNull();
  });

  it("skips a common basic whose host no longer carries it", () => {
    const plan = planBasics({
      missed: [missed("q1", set("a", "b"))],
      common: [{ checkId: "gone", questionId: "h", set: set(null, null) }, common("x")],
      known: none,
    })!;
    expect(plan.basics.map((b) => b.checkId)).toEqual(["a", "b", "x"]);
  });

  describe("the question it ends on", () => {
    it("is the missed one using the most of the basics asked", () => {
      const plan = planBasics({ missed: [missed("q1", set("a")), missed("q2", set("a", "b", "c"))], common: [], known: none })!;
      expect(plan.finalQuestionId).toBe("q2");
    });

    it("prefers one the server can grade over a written one, then the newest miss", () => {
      const written = planBasics({ missed: [missed("w", set("a", "b", "c"), false), missed("m", set("a", "b", "c"))], common: [], known: none })!;
      expect(written.finalQuestionId).toBe("m");
      const newest = planBasics({ missed: [missed("new", set("a", "b", "c")), missed("old", set("a", "b", "c"))], common: [], known: none })!;
      expect(newest.finalQuestionId).toBe("new");
    });

    it("is a written one when that is all there is", () => {
      expect(planBasics({ missed: [missed("w", set("a", "b", "c"), false)], common: [], known: none })!.finalQuestionId).toBe("w");
    });
  });
});

describe("the words", () => {
  it("names a shared cause only when one basic is behind two or more mistakes", () => {
    expect(basicsIntro(3, 4)).toBe("One basic idea is behind 3 of these 4 mistakes. Practise the basics first, then try a question you missed.");
    expect(basicsIntro(2, 2)).toBe("One basic idea is behind both of these mistakes. Practise the basics first, then try a question you missed.");
    expect(basicsIntro(3, 3)).toBe("One basic idea is behind all 3 of these mistakes. Practise the basics first, then try a question you missed.");
    expect(basicsIntro(1, 4)).toBe("Practise the basics behind these mistakes first, then try a question you missed.");
    expect(basicsIntro(1, 1)).toBe("Practise the basics behind this mistake first, then try the question again.");
  });

  it("says on each basic whether it is behind their mistakes or common in the chapter", () => {
    expect(behindLine(3)).toBe("Behind 3 of your mistakes");
    expect(behindLine(1)).toBe("Behind 1 of your mistakes");
    expect(behindLine(0)).toBe("Common in this chapter");
  });

  it("sums up what was answered, skips aside", () => {
    expect(summaryLine(["right", "wrong", "right", "skip"])).toBe("You got 2 of 3 basics right.");
    expect(summaryLine(["right"])).toBe("You got 1 of 1 basic right.");
    expect(summaryLine(["skip", "skip"])).toBeNull();
  });
});

describe("canStopEarly", () => {
  it("lets a student who got the first three right go to the question", () => {
    expect(canStopEarly(["right", "right", "right"], 5)).toBe(true);
  });
  it("keeps going after a wrong pick or a skip, and has nothing to skip at the end", () => {
    expect(canStopEarly(["right", "wrong", "right"], 5)).toBe(false);
    expect(canStopEarly(["right", "skip", "right"], 5)).toBe(false);
    expect(canStopEarly(["right", "right"], 5)).toBe(false);
    expect(canStopEarly(["right", "right", "right"], 3)).toBe(false);
  });
  it("asks once, at the third, not again at the fourth", () => {
    expect(canStopEarly(["right", "right", "right", "right"], 5)).toBe(false);
  });
});

describe("stillBehind", () => {
  it("leaves out the question just fixed", () => {
    expect(stillBehind(["q1", "q2", "q3"], "q2")).toBe(2);
    expect(stillBehind(["q1", "q2"], null)).toBe(2);
    expect(stillBehind([], null)).toBe(0);
  });
});
