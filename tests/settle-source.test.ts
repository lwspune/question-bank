import { describe, expect, it } from "vitest";
import { sourceProblem } from "../scripts/lib/settleSource";

const source = { file: "Chem_2016.pdf", at: "page 2, Q.4(i)", prints: "H2S2O2", slip: "our source file" as const };

describe("sourceProblem", () => {
  it.each([
    ["stem", { stem: [{ from: "a", to: "b" }] }],
    ["text", { text: "b" }],
    ["options", { options: { A: "b" } }],
    ["optionFix", { optionFix: { label: "A", from: "a", to: "b" } }],
    ["newKey", { newKey: "B" }],
    ["newNumeric", { newNumeric: 0 }],
    ["newNumericMax", { newNumericMax: 3 }],
    ["format", { format: "numeric" }],
    ["figure", { figure: null }],
    ["optionFigures", { optionFigures: { A: "a.png" } }],
    ["questionNumber", { questionNumber: { from: "Q.1", to: "Q.2" } }],
    ["hindiStem", { hindiStem: [{ from: "a", to: "b" }] }],
  ])("refuses a %s change that does not say what the original prints", (_name, change) => {
    expect(sourceProblem(change)).toMatch(/original/);
    expect(sourceProblem({ ...change, source })).toBeNull();
  });

  it.each(["file", "at", "prints"] as const)("refuses an empty %s", (field) => {
    expect(sourceProblem({ text: "b", source: { ...source, [field]: " " } })).toMatch(field);
  });

  it("refuses a slip it does not know", () => {
    expect(sourceProblem({ text: "b", source: { ...source, slip: "maybe" } as never })).toMatch(/slip/);
  });

  it("lets a solution, hint or step change through without one", () => {
    expect(sourceProblem({ solution: "x" } as never)).toBeNull();
  });
});
