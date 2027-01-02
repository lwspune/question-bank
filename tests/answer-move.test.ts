import { describe, expect, it } from "vitest";
import { answerMove } from "../scripts/figures-fix/answer-move";

const opts = ["A", "B", "C", "D"].map((label) => ({ id: label.toLowerCase(), question_id: "q", label, text: label, is_correct: label === "B" }));

describe("answerMove", () => {
  it("clears the old answer first, then sets the new one", () => {
    expect(answerMove(opts, "D").map((o) => [o.label, o.is_correct])).toEqual([["B", false], ["D", true]]);
  });
  it("does nothing when the answer is already there", () => expect(answerMove(opts, "B")).toEqual([]));
  it("refuses a letter the question does not have", () => expect(() => answerMove(opts, "E")).toThrow(/no option E/));
  it("refuses a question without exactly one answer", () => {
    expect(() => answerMove(opts.map((o) => ({ ...o, is_correct: false })), "A")).toThrow(/0 correct/);
  });
});
