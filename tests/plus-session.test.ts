/** V+ (0402): one lesson, worked out from its stored answers (lib/plus/session.ts). */
import { describe, expect, it } from "vitest";
import { gapOf, lessonEnd, nextStep, questionStep, type PlusEvent, type PlusLesson } from "@/lib/plus/session";

const lesson = (o: Partial<PlusLesson> = {}): PlusLesson => ({
  id: "l",
  chapterId: "ch",
  idea: "t/i",
  recall: [],
  checks: [
    { checkId: "k1", questionId: "h", step: 0, idea: "t/base" },
    { checkId: "k2", questionId: "h", step: 1, idea: "t/i" },
  ],
  planned: false,
  gap: null,
  questions: [],
  taughtAt: null,
  startedAt: "2027-01-01T10:00:00Z",
  finishedAt: null,
  ...o,
});
const planned = (o: Partial<PlusLesson> = {}) => lesson({ planned: true, questions: ["q1", "q2", "q3"], checks: [], ...o });
const pick = (ref: string, label: string, correct: boolean): PlusEvent => ({ kind: "pick", ref, label, correct, reason: null });
const how = (ref: string, reason: PlusEvent["reason"] = "slip"): PlusEvent => ({ kind: "how", ref, label: null, correct: null, reason });
const check = (ref: string, correct: boolean | null): PlusEvent => ({ kind: "check", ref, label: null, correct, reason: null });

describe("one question", () => {
  it("is open until answered", () => {
    expect(questionStep("q", [])).toEqual({ status: "open", struck: [] });
  });
  it("is right first time", () => {
    expect(questionStep("q", [pick("q", "A", true)])).toEqual({ status: "closed", firstTry: true });
  });
  it("gives a second try after one wrong, that option struck out", () => {
    expect(questionStep("q", [pick("q", "B", false)])).toEqual({ status: "open", struck: ["B"] });
    expect(questionStep("q", [pick("q", "B", false), pick("q", "A", true)])).toEqual({ status: "closed", firstTry: false });
  });
  it("stops after the second wrong and asks how", () => {
    const two = [pick("q", "B", false), pick("q", "C", false)];
    expect(questionStep("q", two)).toEqual({ status: "how", struck: ["B", "C"] });
    expect(questionStep("q", [...two, how("q")])).toEqual({ status: "closed", firstTry: false });
  });
  it("is not right first time when V+ helped before the first answer, and is no miss either (0407)", () => {
    const ask = (ref: string): PlusEvent => ({ kind: "ask", ref, label: null, correct: null, reason: null });
    expect(questionStep("q", [ask("q"), pick("q", "A", true)])).toEqual({ status: "closed", firstTry: false, helped: true });
    expect(questionStep("q", [pick("q", "A", true), ask("q")])).toEqual({ status: "closed", firstTry: true });
    expect(questionStep("q", [ask("q"), pick("q", "B", false), pick("q", "A", true)])).toEqual({ status: "closed", firstTry: false });
    // One from an earlier day: not counted as kept, and not taught again for asking.
    const l = lesson({ recall: [{ questionId: "r1", idea: "t/old" }] });
    const e = [ask("r1"), pick("r1", "A", true)];
    expect(gapOf(l, e)).toBeNull();
    expect(lessonEnd(l, e)).toMatchObject({ stayed: [], slipped: [] });
  });
  it("reads only its own answers", () => {
    expect(questionStep("q", [pick("other", "B", false)])).toEqual({ status: "open", struck: [] });
  });
});

describe("the order of a lesson", () => {
  it("asks what is due back first", () => {
    const l = lesson({ recall: [{ questionId: "r1", idea: "t/old" }] });
    expect(nextStep(l, [])).toEqual({ step: "recall", questionId: "r1", idea: "t/old" });
    expect(nextStep(l, [pick("r1", "A", true)])).toEqual({ step: "check", at: 0 });
  });

  it("finds the gap: quick questions until one is not right", () => {
    expect(nextStep(lesson(), [])).toEqual({ step: "check", at: 0 });
    expect(nextStep(lesson(), [check("k1", true)])).toEqual({ step: "check", at: 1 });
    expect(nextStep(lesson(), [check("k1", false)])).toEqual({ step: "plan" });
    expect(gapOf(lesson(), [check("k1", false)])).toBe("t/base");
    expect(gapOf(lesson(), [check("k1", null)])).toBe("t/base");
    expect(gapOf(lesson(), [check("k1", true), check("k2", true)])).toBeNull();
    expect(nextStep(lesson(), [check("k1", true), check("k2", true)])).toEqual({ step: "plan" });
  });

  it("an idea that did not stay is today's gap, with no quick questions", () => {
    const l = lesson({ recall: [{ questionId: "r1", idea: "t/old" }] });
    const e = [pick("r1", "B", false), pick("r1", "A", true)];
    expect(gapOf(l, e)).toBe("t/old");
    expect(nextStep(l, e)).toEqual({ step: "plan" });
  });

  it("asks the other due question before planning on a slip", () => {
    const l = lesson({ recall: [{ questionId: "r1", idea: "t/old" }, { questionId: "r2", idea: "t/old2" }] });
    expect(nextStep(l, [pick("r1", "B", false), pick("r1", "A", true)])).toEqual({ step: "recall", questionId: "r2", idea: "t/old2" });
  });

  it("teaches the gap once, then tries it", () => {
    expect(nextStep(planned({ gap: "t/base" }), [])).toEqual({ step: "teach", idea: "t/base" });
    expect(nextStep(planned({ gap: "t/base", taughtAt: "x" }), [])).toEqual({ step: "try", questionId: "q1", at: 0 });
  });

  it("teaches nothing when nothing was missing", () => {
    expect(nextStep(planned(), [])).toEqual({ step: "try", questionId: "q1", at: 0 });
  });

  it("ends after two in a row right first time", () => {
    expect(nextStep(planned(), [pick("q1", "A", true)])).toEqual({ step: "try", questionId: "q2", at: 1 });
    expect(nextStep(planned(), [pick("q1", "A", true), pick("q2", "A", true)])).toEqual({ step: "end" });
  });

  it("goes on to the third when one of them needed help", () => {
    const e = [pick("q1", "B", false), pick("q1", "A", true), pick("q2", "A", true)];
    expect(nextStep(planned(), e)).toEqual({ step: "try", questionId: "q3", at: 2 });
    expect(nextStep(planned(), [...e, pick("q3", "A", true)])).toEqual({ step: "end" });
  });

  it("stays on a question stopped at its second wrong try", () => {
    const e = [pick("q1", "B", false), pick("q1", "C", false)];
    expect(nextStep(planned(), e)).toEqual({ step: "try", questionId: "q1", at: 0 });
  });

  it("ends when there was no question to give", () => {
    expect(nextStep(planned({ questions: [] }), [])).toEqual({ step: "end" });
  });
});

describe("the end", () => {
  it("counts first tries only, and names what came back", () => {
    const l = planned({ gap: "t/base", taughtAt: "x", recall: [{ questionId: "r1", idea: "t/old" }] });
    const e = [pick("r1", "A", true), pick("q1", "B", false), pick("q1", "A", true), pick("q2", "A", true), pick("q3", "A", true)];
    expect(lessonEnd(l, e)).toEqual({ right: 2, total: 3, stayed: ["t/old"], slipped: [], gap: "t/base" });
  });
});
