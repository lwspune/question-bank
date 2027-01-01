/** V+ Stage 5 (0407): where in a lesson a student may ask, and whether the answer is still hidden there (lib/plus/point.ts). */
import { describe, expect, it } from "vitest";
import { pointOf } from "@/lib/plus/point";
import type { PlusEvent, PlusLesson } from "@/lib/plus/session";
import { step, teaching } from "@/lib/plus/teach/core";

const lesson = (o: Partial<PlusLesson> = {}): PlusLesson => ({
  id: "l", chapterId: "ch", idea: "t/i", recall: [{ questionId: "r", idea: "t/old" }], checks: [{ checkId: "k1", questionId: "h", step: 0, idea: "t/base" }],
  planned: true, gap: "t/base", questions: ["q1", "q2"], taughtAt: null, startedAt: "2027-01-01T10:00:00Z", finishedAt: null, ...o,
});
const ev = (kind: PlusEvent["kind"], ref: string, o: Partial<PlusEvent> = {}): PlusEvent => ({ kind, ref, label: null, correct: null, reason: null, ...o });
const pick = (ref: string, label: string, correct = false) => ev("pick", ref, { label, correct });
const two = teaching("k", step("a", "ask one?", "yes", [["no", "w"], ["nope", "w"]], "s"), step("b", "ask two?", "yes", [["no", "w"], ["nope", "w"]], "s"));
const right = (i: number): PlusEvent => ev("teach", "l", { step: i, label: ["A", "B", "C"][two.steps[i].right], correct: true });

describe("where they may ask", () => {
  it("on a quick question: hidden until it is answered or skipped", () => {
    const on = { at: "check", ref: "k1" } as const;
    expect(pointOf(lesson({ planned: false }), [], on, null)).toEqual({ moment: "check", ref: "k1", step: null, open: true });
    expect(pointOf(lesson(), [ev("check", "k1", { correct: null })], on, null)).toMatchObject({ moment: "check", open: false });
    expect(pointOf(lesson(), [], { at: "check", ref: "other" }, null)).toBeNull();
  });

  it("on the teaching steps reached so far, never one ahead", () => {
    const at = (s: number, events: PlusEvent[]) => pointOf(lesson(), events, { at: "teach", step: s }, two);
    expect(at(0, [])).toEqual({ moment: "teach", ref: null, step: 0, open: true });
    expect(at(1, [])).toBeNull();
    expect(at(0, [right(0)])).toMatchObject({ step: 0, open: false });
    expect(at(1, [right(0)])).toMatchObject({ step: 1, open: true });
    expect(at(2, [right(0)])).toBeNull();
    expect(at(2, [right(0), right(1)])).toMatchObject({ step: 2, open: false });
  });

  it("on the note of an idea with no steps written, and not once the lesson has gone on", () => {
    expect(pointOf(lesson(), [], { at: "teach", step: 0 }, null)).toMatchObject({ moment: "teach", step: 0, open: false });
    expect(pointOf(lesson({ taughtAt: "2027-01-01T10:05:00Z" }), [], { at: "teach", step: 0 }, null)).toBeNull();
  });

  it("on a question: while it is open, when it has been missed twice, and after", () => {
    const at = (events: PlusEvent[], ref = "q1") => pointOf(lesson(), events, { at: "question", ref }, null);
    expect(at([])).toEqual({ moment: "try", ref: "q1", step: null, open: true });
    expect(at([pick("q1", "B")])).toMatchObject({ moment: "try", open: true });
    expect(at([pick("q1", "B"), pick("q1", "C")])).toMatchObject({ moment: "how", open: true });
    expect(at([pick("q1", "A", true)])).toMatchObject({ moment: "after", open: false });
    expect(at([], "r")).toMatchObject({ moment: "try" });
    expect(at([], "elsewhere")).toBeNull();
  });
});
