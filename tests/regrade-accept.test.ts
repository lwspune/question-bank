import { describe, expect, it } from "vitest";
import { keysForAttempt, parseAccept } from "../scripts/reviews/regradeAccept";
import type { MockGradeQuestion } from "../src/lib/mocks/attempt";

const Q1 = "11111111-1111-4111-8111-111111111111";
const Q2 = "22222222-2222-4222-8222-222222222222";

const base: MockGradeQuestion[] = [
  { questionId: Q1, sectionKey: "s", marks: 2.5, negMarks: 0.83, answer: { kind: "mcq", label: "C" } },
  { questionId: Q2, sectionKey: "s", marks: 2.5, negMarks: 0.83, answer: { kind: "mcq", label: "B" } },
];

describe("parseAccept", () => {
  it("reads id:label pairs", () => {
    expect(parseAccept(`${Q1}:A,${Q2}:D`)).toEqual([
      { questionId: Q1, label: "A" },
      { questionId: Q2, label: "D" },
    ]);
  });

  it("is empty when the flag is absent", () => {
    expect(parseAccept(undefined)).toEqual([]);
  });

  it("refuses a malformed pair or a label no option carries", () => {
    expect(() => parseAccept(`${Q1}`)).toThrow();
    expect(() => parseAccept(`${Q1}:Z`)).toThrow();
    expect(() => parseAccept(`not-a-uuid:A`)).toThrow();
  });
});

describe("keysForAttempt", () => {
  const accept = [{ questionId: Q1, label: "A" as const }];

  it("credits the accepted old answer for the attempt that picked it", () => {
    const qs = keysForAttempt(base, accept, { [Q1]: { selectedLabel: "A", numericResponse: null } });
    expect(qs[0].answer).toEqual({ kind: "mcq", label: "A" });
    expect(qs[1].answer).toEqual({ kind: "mcq", label: "B" });
  });

  it("keeps the live key for an attempt that picked anything else", () => {
    for (const pick of ["C", "D", null] as const) {
      const qs = keysForAttempt(base, accept, { [Q1]: { selectedLabel: pick, numericResponse: null } });
      expect(qs[0].answer).toEqual({ kind: "mcq", label: "C" });
    }
  });

  it("does not touch the shared question list", () => {
    keysForAttempt(base, accept, { [Q1]: { selectedLabel: "A", numericResponse: null } });
    expect(base[0].answer).toEqual({ kind: "mcq", label: "C" });
  });

  it("refuses an accept rule for a question the mock does not hold", () => {
    expect(() => keysForAttempt(base, [{ questionId: "33333333-3333-4333-8333-333333333333", label: "A" }], {})).toThrow();
  });
});
