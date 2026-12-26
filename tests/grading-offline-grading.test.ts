import { describe, expect, it } from "vitest";
import { gradeSheet, type ModelGrade } from "../scripts/grading/offline/grading";
import { sampleScheme } from "./helpers/offlineScheme";

/** What Claude returns for one sheet: Q2.3 answered as a third extra, so not counted. */
function good(): ModelGrade {
  return {
    wentWell: "Clear working in 2.1.",
    nextSteps: "Learn the full definition of a mole.",
    grades: [
      { number: "1.1", outcome: "scored", awarded: 1, earned: "Correct option (b).", missing: "", cause: "", topic: "" },
      { number: "1.2", outcome: "scored", awarded: 0, earned: "", missing: "Wrote 98 instead of 9.8 m/s².", cause: "careless", topic: "" },
      { number: "2.1", outcome: "scored", awarded: 2, earned: "Formula, substitution and 300 J.", missing: "", cause: "", topic: "" },
      { number: "2.2", outcome: "scored", awarded: 1, earned: "Amount of substance.", missing: "The number 6.022 × 10²³ is missing.", cause: "incomplete", topic: "Definition of a mole" },
      { number: "2.3", outcome: "not_counted", awarded: null, earned: "", missing: "Only the first two answers in Q2 count; answer only two.", cause: "", topic: "" },
    ],
    marks: [
      { page: 1, number: "1.1", kind: "score", x: 85, y: 10, w: null, h: null, text: null, to: null },
      { page: 1, number: "1.2", kind: "cross", x: 40, y: 15, w: null, h: null, text: null, to: null },
      { page: 1, number: "1.2", kind: "score", x: 85, y: 15, w: null, h: null, text: null, to: null },
      { page: 2, number: "2.1", kind: "tick", x: 50, y: 20, w: null, h: null, text: null, to: null },
      { page: 2, number: "2.1", kind: "score", x: 85, y: 20, w: null, h: null, text: null, to: null },
      { page: 2, number: "2.2", kind: "circle", x: 50, y: 40, w: 20, h: 5, text: null, to: null },
      { page: 2, number: "2.2", kind: "note", x: 55, y: 48, w: null, h: null, text: "Add 6.022 × 10²³", to: { x: 50, y: 41 } },
      { page: 2, number: "2.2", kind: "score", x: 85, y: 40, w: null, h: null, text: null, to: null },
      { page: 3, number: "2.3", kind: "note", x: 60, y: 10, w: null, h: null, text: "Extra answer: not counted", to: null },
    ],
    checkThese: [{ number: "1.2", why: "The 9 may be a 4." }],
  };
}

const sent = [1, 2, 3];

describe("gradeSheet", () => {
  it("turns a sound answer into a checked grade, with the questions to look at", () => {
    const r = gradeSheet({ scheme: sampleScheme(), output: good(), pageCount: 3, sentPages: sent });
    if (!r.ok) throw new Error(r.errors.join("\n"));
    expect(r.check.grade.totalAwarded).toBe(4);
    expect(r.check.grade.rows.map((x) => [x.printedNumber, x.maxMarks, x.outcome])).toEqual([
      ["1.1", 1, "scored"],
      ["1.2", 1, "scored"],
      ["2.1", 2, "scored"],
      ["2.2", 2, "scored"],
      ["2.3", 2, "not_counted"],
    ]);
    expect(r.check.marks.find((m) => m.kind === "circle")).toMatchObject({ w: 20, h: 5 });
    expect(r.checkThese).toEqual(["Q.1.2: The 9 may be a 4."]);
  });

  it("uses the scheme's marks, never the model's", () => {
    const r = gradeSheet({ scheme: sampleScheme(), output: good(), pageCount: 3, sentPages: sent });
    expect(r.ok && r.check.grade.rows[2].maxMarks).toBe(2);
  });

  it("names a question number that is not in the scheme", () => {
    const out = good();
    out.grades[0].number = "1.9";
    const r = gradeSheet({ scheme: sampleScheme(), output: out, pageCount: 3, sentPages: sent });
    expect(r.ok).toBe(false);
    expect(!r.ok && r.errors).toContain("Grade for Q.1.9: that number is not in the scheme.");
  });

  it("refuses more answers counted than the paper's attempt-any rule allows", () => {
    const out = good();
    out.grades[4] = { number: "2.3", outcome: "scored", awarded: 0, earned: "", missing: "Wrong uses.", cause: "concept", topic: "Uses of wood" };
    out.marks[8] = { page: 3, number: "2.3", kind: "cross", x: 50, y: 10, w: null, h: null, text: null, to: null };
    out.marks.push({ page: 3, number: "2.3", kind: "score", x: 85, y: 10, w: null, h: null, text: null, to: null });
    const r = gradeSheet({ scheme: sampleScheme(), output: out, pageCount: 3, sentPages: sent });
    expect(!r.ok && r.errors).toContain(
      "Q2: 3 answers are scored but the paper says attempt any 2. Score the first 2 written and mark the rest not_counted.",
    );
  });

  it("refuses an answer left uncounted while the choice still has room", () => {
    const out = good();
    out.grades[3] = { number: "2.2", outcome: "not_attempted", awarded: null, earned: "", missing: "", cause: "", topic: "" };
    out.marks = out.marks.filter((m) => m.number !== "2.2");
    const r = gradeSheet({ scheme: sampleScheme(), output: out, pageCount: 3, sentPages: sent });
    expect(!r.ok && r.errors).toContain(
      "Q2: Q.2.3 is not_counted, but only 1 of the 2 answers allowed is scored. Score it instead.",
    );
  });

  it("refuses a mark on a page that was not sent (an empty page skipped)", () => {
    const r = gradeSheet({ scheme: sampleScheme(), output: good(), pageCount: 3, sentPages: [1, 2] });
    expect(!r.ok && r.errors).toContain("Mark 9 is on page 3, which was not sent (it was blank).");
  });

  it("passes the shared checker's errors through", () => {
    const out = good();
    out.grades[2].awarded = 2.5;
    const r = gradeSheet({ scheme: sampleScheme(), output: out, pageCount: 3, sentPages: sent });
    expect(!r.ok && r.errors).toContain("Q.2.1: 2.5 is more than its 2 marks.");
  });

  it("refuses a sheet with nothing scored, so it is looked at by hand", () => {
    const out = good();
    out.grades = out.grades.map((g) => ({ ...g, outcome: "not_attempted" as const, awarded: null, earned: "", missing: "", cause: "", topic: "" }));
    out.marks = [];
    const r = gradeSheet({ scheme: sampleScheme(), output: out, pageCount: 3, sentPages: sent });
    expect(r.ok).toBe(false);
  });
});
