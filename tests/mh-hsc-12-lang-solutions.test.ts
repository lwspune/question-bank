import { describe, it, expect } from "vitest";
import { solutionUpdates } from "../scripts/mh-hsc-12-lang/solutions";

// A solution edited in data/<id>.questions.json (say, settled against the
// textbook) reaches the bank by question_number. The content hash is stem +
// context, so a solution edit keeps the row id.
describe("mh-hsc-12-lang solutionUpdates", () => {
  const db = [
    { id: "a", question_number: "Q1", solution: "old one" },
    { id: "b", question_number: "Q2", solution: "same" },
    { id: "c", question_number: "Q3", solution: null },
  ];

  it("returns only the rows whose solution changed, by question number", () => {
    const res = solutionUpdates(
      [
        { ref: "Q1", solution: "new one" },
        { ref: "Q2", solution: "same" },
        { ref: "Q3", solution: "now answered" },
      ],
      db,
    );
    expect(res.updates).toEqual([
      { id: "a", ref: "Q1", solution: "new one" },
      { id: "c", ref: "Q3", solution: "now answered" },
    ]);
    expect(res.notInBank).toEqual([]);
  });

  it("ignores whitespace-only differences and rows with no solution in the file", () => {
    const res = solutionUpdates([{ ref: "Q2", solution: "  same\n" }, { ref: "Q1" }], db);
    expect(res.updates).toEqual([]);
  });

  it("never blanks a stored answer from an unanswered file row", () => {
    const res = solutionUpdates([{ ref: "Q1", solution: "   " }], db);
    expect(res.updates).toEqual([]);
  });

  it("names file rows the bank does not hold under this paper (a repeat stored under an earlier paper)", () => {
    const res = solutionUpdates([{ ref: "Q9", solution: "x" }], db);
    expect(res.updates).toEqual([]);
    expect(res.notInBank).toEqual(["Q9"]);
  });
});
