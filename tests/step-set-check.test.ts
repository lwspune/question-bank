import { describe, expect, it } from "vitest";
import { stepSetProblems } from "../scripts/lib/stepSetCheck";
import type { SharedCheck, StoredStepSet } from "../src/lib/steps/core";

const bank = new Map<string, SharedCheck>([
  ["65257593-8099-4fbf-8536-2f2f8d550284", {
    id: "65257593-8099-4fbf-8536-2f2f8d550284", kind: "property", concept: "s/c", conceptName: "C", question: "Reversing an equation does what?",
    options: [{ text: "Flips the sign", why: null }, { text: "Nothing at all", why: "The heat flows the other way." }, { text: "Doubles it", why: "Only the direction changes." }], right: 0,
  }],
]);
const set = (last = "So the answer is (B) \\(7\\)."): StoredStepSet => ({
  steps: [
    { text: "Start with \\(3 + 4\\).", check: { use: "65257593-8099-4fbf-8536-2f2f8d550284" } },
    { text: "Add them: \\(3 + 4 = 7\\).", check: {
      kind: "calculation", concept: "s/c", conceptName: "C", question: "What is \\(30 + 4\\)?",
      options: [{ text: "35", why: "That adds 5." }, { text: "34", why: null }, { text: "70", why: "That adds 40." }], right: 1,
    } },
    { text: last, check: null },
  ],
});
const ctx = { stem: "Find \\(3 + 4\\).", context: null, correctLabel: "B", correctOptionText: "\\(7\\)", concepts: new Map([["s/c", "C"]]), bank };

describe("stepSetProblems", () => {
  it("passes a stored set that keeps the step rules, and leaves it as it is", () => {
    const s = set();
    const before = JSON.stringify(s);
    expect(stepSetProblems(s, ctx)).toEqual([]);
    expect(JSON.stringify(s)).toBe(before);
  });

  it("says when the last step no longer names the key", () => {
    expect(stepSetProblems(set(), { ...ctx, correctLabel: "A" }).join()).toMatch(/option \(A\)/);
  });

  it("refuses a shared check from another chapter, a wrong concept title and bad text", () => {
    expect(stepSetProblems(set(), { ...ctx, bank: new Map() }).join()).toMatch(/outside the chapter's bank/);
    expect(stepSetProblems(set(), { ...ctx, concepts: new Map([["s/c", "Renamed"]]) }).join()).toMatch(/concept title/);
    expect(stepSetProblems(set("So \\times gives (B)."), ctx).join()).toMatch(/outside maths/);
  });

  it("refuses what the card could not read", () => {
    expect(stepSetProblems({ steps: [] } as unknown as StoredStepSet, ctx)).toEqual(["not a stored step set"]);
  });
});
