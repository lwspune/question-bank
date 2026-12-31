/**
 * Thin step sets (2026-12-31). JEE Mains groups drifted into steps that say nothing ("Viscosity.",
 * "The answer is (C).") and passed every rule. thinProblem refuses them before the blind pass.
 */
import { describe, expect, it } from "vitest";
import { thinProblem } from "../scripts/steps/lib";
import type { StoredStepSet } from "@/lib/steps/core";

const set = (...texts: string[]) => ({ steps: texts.map((text) => ({ text, check: null })) }) as unknown as StoredStepSet;
const FULL = ["Escape velocity is \\(v = \\sqrt{\\frac{2GM}{R}}\\).", "\\(M_E = 9M_P\\), \\(R_E = 2R_P\\)."];

describe("thinProblem", () => {
  it("passes steps that carry the working and an end that states the result", () => {
    expect(thinProblem(set(...FULL, "So \\(x = 2\\). The answer is (D) 2."), "short")).toBeNull();
    expect(thinProblem(set(...FULL, "The answer is (D) 2."), "short")).toBeNull();
  });
  it("refuses an end that only names the letter or the value", () => {
    for (const end of ["The answer is (C).", "So the answer is (C)", "Option (C).", "The value is 5", "The answer is 12."]) {
      expect(thinProblem(set(...FULL, end), "short"), end).toMatch(/last step/);
    }
  });
  it("refuses a step that only names a topic or an instruction", () => {
    for (const stub of ["Viscosity.", "Escape velocity:", "G.", "Take the square root."]) {
      expect(thinProblem(set(FULL[0], stub, "The answer is (D) 2."), "short"), stub).toMatch(/step 2/);
    }
  });
  it("keeps a short step that states a result", () => {
    for (const ok of ["\\(x = 3\\).", "\\(a \\propto b\\).", "\\(r \\leq 4\\)."]) {
      expect(thinProblem(set(FULL[0], ok, "The answer is (D) 2."), "short"), ok).toBeNull();
    }
  });
  it("refuses steps that drop most of the solution's working", () => {
    expect(thinProblem(set(...FULL, "The answer is (D) 2."), "x".repeat(600))).toMatch(/working/);
  });
});
