/**
 * Exam-twin plans (scripts/cross-exam/pairs/*.json) and how one run's passes
 * are sorted into accepted pairs and pairs a person reads.
 *
 * Board subjects: a plan's board entry is "<class key>|<chapter>". Maths and
 * the Class 11/12 books share the exam's subject name, but Class 10 physics
 * sits under "Science and Technology I", so a class key may name its own
 * subject (boardSubjects).
 *
 * Passes: the calibrated method reads two independent passes (README,
 * "Calibration"); a run done by the main session alone (no agents) is one
 * pass, whose firm pairs are its verdicts and whose unsure pairs are listed
 * for a second look.
 */
import { describe, it, expect } from "vitest";
import { planRefs, type Plan } from "@/lib/crossExam/plan";
import { sortPasses, type PassPair } from "@/lib/crossExam/passes";

const plan: Plan = {
  exam: "NDA",
  subject: "Physics",
  boardExams: { X1: "Maharashtra State Board Class 10", XI: "Maharashtra State Board Class 11" },
  boardSubjects: { X1: "Science and Technology I" },
  runs: [{ slug: "r", targets: ["Light and Optics"], board: ["XI|Optics", "X1|Lenses"] }],
};

describe("planRefs", () => {
  it("a class key with its own subject uses it; others use the exam's", () => {
    expect(planRefs(plan, plan.runs[0])).toEqual({
      targets: [{ exam: "NDA", subject: "Physics", chapter: "Light and Optics" }],
      board: [
        { exam: "Maharashtra State Board Class 11", subject: "Physics", chapter: "Optics" },
        { exam: "Maharashtra State Board Class 10", subject: "Science and Technology I", chapter: "Lenses" },
      ],
    });
  });

  it("a plan without boardSubjects is unchanged (the Maths plans)", () => {
    const { boardSubjects: _, ...maths } = plan;
    expect(planRefs({ ...maths, subject: "Mathematics" }, { slug: "r", targets: ["T"], board: ["XI|Optics"] }).board).toEqual([
      { exam: "Maharashtra State Board Class 11", subject: "Mathematics", chapter: "Optics" },
    ]);
  });

  it("an unknown class key is an error", () => {
    expect(() => planRefs(plan, { slug: "r", targets: ["T"], board: ["IX|Motion"] })).toThrow(/no boardExams entry for "IX"/);
  });
});

const p = (board: string, target: string, kind: PassPair["kind"], why = "w"): PassPair => ({ board, target, kind, why });

describe("sortPasses", () => {
  it("two passes: same kind accepted; different kinds and one-pass pairs read; unsure dropped", () => {
    const A = { matches: [p("b1", "t1", "numbers"), p("b2", "t1", "exact"), p("b3", "t2", "similar")], unsure: [p("b9", "t9", "similar")] };
    const B = { matches: [p("b1", "t1", "numbers"), p("b2", "t1", "numbers")], unsure: [] };
    const { accepted, review } = sortPasses(A, B);
    expect(accepted).toEqual([{ source: "b1", target: "t1", kind: "numbers", why: "w" }]);
    expect(review.map((r) => [r.source, r.target, r.a, r.b])).toEqual([
      ["b2", "t1", "exact", "numbers"],
      ["b3", "t2", "similar", undefined],
    ]);
  });

  it("one pass: its firm pairs are accepted, its unsure pairs are read", () => {
    const A = { matches: [p("b1", "t1", "exact")], unsure: [p("b2", "t1", "similar", "maybe")] };
    const { accepted, review } = sortPasses(A, null);
    expect(accepted).toEqual([{ source: "b1", target: "t1", kind: "exact", why: "w" }]);
    expect(review).toEqual([{ source: "b2", target: "t1", a: undefined, b: undefined, why: "maybe" }]);
  });

  it("review is grouped by exam question", () => {
    const A = { matches: [], unsure: [p("b1", "t2", "similar"), p("b2", "t1", "similar"), p("b0", "t2", "similar")] };
    expect(sortPasses(A, null).review.map((r) => `${r.target}>${r.source}`)).toEqual(["t1>b2", "t2>b0", "t2>b1"]);
  });
});
