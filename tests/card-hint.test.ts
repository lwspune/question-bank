import { describe, expect, it } from "vitest";
import { CARD_HINT_V_FACT, hintOutcome, showHintButton } from "@/lib/questions/cardHint";

const base = { hint: "Start from the relation between n, c and v.", answered: false, cancelled: false, staffOnly: false, surface: "bank" as const };

describe("showHintButton", () => {
  it("shows on a bank card with a hint that has not been answered", () => {
    expect(showHintButton(base)).toBe(true);
  });

  it("never shows without a hint", () => {
    expect(showHintButton({ ...base, hint: null })).toBe(false);
    expect(showHintButton({ ...base, hint: "   " })).toBe(false);
  });

  it("goes once the question is answered (or its answer opened)", () => {
    expect(showHintButton({ ...base, answered: true })).toBe(false);
  });

  it("never shows on a cancelled question, the paper editor or the teacher site", () => {
    expect(showHintButton({ ...base, cancelled: true })).toBe(false);
    expect(showHintButton({ ...base, staffOnly: true })).toBe(false);
  });

  it("shows on the bank lists and notes practice only, not the question of the day, a mock or a board reader", () => {
    expect(showHintButton({ ...base, surface: "notes" })).toBe(true);
    for (const surface of ["daily", "board", "mock", "drill"]) expect(showHintButton({ ...base, surface })).toBe(false);
  });
});

describe("hintOutcome", () => {
  it("is what came after a hint: a right or wrong pick, else the answer opened", () => {
    expect(hintOutcome({ picked: true, correct: true })).toBe("right");
    expect(hintOutcome({ picked: true, correct: false })).toBe("wrong");
    expect(hintOutcome({ picked: false, correct: null })).toBe("solution");
  });

  it("calls an ungradable pick nothing (no verdict to record)", () => {
    expect(hintOutcome({ picked: true, correct: null })).toBeNull();
  });
});

describe("CARD_HINT_V_FACT", () => {
  it("tells V the button, that it never gives the answer and costs no free answer, with no dash", () => {
    expect(CARD_HINT_V_FACT).toContain("Hint button");
    expect(CARD_HINT_V_FACT).toMatch(/never the answer/);
    expect(CARD_HINT_V_FACT).toMatch(/none of the free answers/);
    expect(CARD_HINT_V_FACT).not.toMatch(/—|–/);
    // 0372: a question printed in Hindi or Marathi has its hint in that language too.
    expect(CARD_HINT_V_FACT).toMatch(/Hindi or Marathi/);
  });
});
