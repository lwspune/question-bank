import { describe, expect, it } from "vitest";
import { planSharedContextSets, type ContextRow } from "../scripts/sets/lib";

function r(over: Partial<ContextRow> & { id: string }): ContextRow {
  return {
    examId: "e1",
    chapterId: "c1",
    context: "Read the passage. The river rose.",
    sourceFile: "paper-a.docx",
    pyqYear: 2024,
    pyqNote: "Shift 1",
    questionNumber: null,
    setId: null,
    ...over,
  };
}

describe("planSharedContextSets", () => {
  it("links rows of one paper and chapter that share a context", () => {
    const plan = planSharedContextSets([r({ id: "a", questionNumber: "1" }), r({ id: "b", questionNumber: "2" }), r({ id: "c", questionNumber: "3", context: "Other." })]);
    expect(plan.sets).toHaveLength(1);
    expect(plan.sets[0].ids).toEqual(["a", "b"]);
    expect(plan.sets[0].setId).toMatch(/^ctx:[0-9a-f]{24}$/);
  });

  it("gives the same set id on a re-run (stable)", () => {
    const rows = [r({ id: "a" }), r({ id: "b" })];
    expect(planSharedContextSets(rows).sets[0].setId).toBe(planSharedContextSets([...rows].reverse()).sets[0].setId);
  });

  it("ignores surrounding whitespace in the context", () => {
    const plan = planSharedContextSets([r({ id: "a" }), r({ id: "b", context: "  Read the passage. The river rose.\n" })]);
    expect(plan.sets[0].ids).toEqual(["a", "b"]);
  });

  it("keeps different papers, chapters and exams apart", () => {
    const plan = planSharedContextSets([
      r({ id: "a" }),
      r({ id: "b", pyqNote: "Shift 2" }),
      r({ id: "c", chapterId: "c2" }),
      r({ id: "d", examId: "e2" }),
      r({ id: "e", sourceFile: "paper-b.docx" }),
      r({ id: "f", pyqYear: 2025 }),
    ]);
    expect(plan.sets).toHaveLength(0);
  });

  it("skips rows that already carry a set id, blank contexts and lone rows", () => {
    const plan = planSharedContextSets([
      r({ id: "a", setId: "job:S1" }),
      r({ id: "b" }),
      r({ id: "c", context: "  " }),
      r({ id: "d", context: "  " }),
      r({ id: "e", context: null }),
      r({ id: "f", context: null }),
    ]);
    expect(plan.sets).toHaveLength(0);
  });

  it("holds back a group whose context also sits on a set row of the same paper and chapter", () => {
    const plan = planSharedContextSets([r({ id: "a", setId: "job:S1" }), r({ id: "b" }), r({ id: "c" })]);
    expect(plan.sets).toHaveLength(0);
    expect(plan.held).toEqual([{ ids: ["b", "c"], reason: "the same context already sits on a set (job:S1)" }]);
  });

  it("holds back a group that prints the same question number twice (two papers under one name)", () => {
    const plan = planSharedContextSets([r({ id: "a", questionNumber: "5" }), r({ id: "b", questionNumber: "5" }), r({ id: "c", questionNumber: "6" })]);
    expect(plan.sets).toHaveLength(0);
    expect(plan.held[0].reason).toMatch(/question number 5 twice/);
  });

  it("orders each set's ids by printed question number", () => {
    const plan = planSharedContextSets([r({ id: "x", questionNumber: "10" }), r({ id: "y", questionNumber: "9" }), r({ id: "z", questionNumber: "11" })]);
    expect(plan.sets[0].ids).toEqual(["y", "x", "z"]);
  });
});
