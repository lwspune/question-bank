import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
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
  });

  it("does not promise a hint on a question's own page (owner 2026-12-23: a hint only on a tap)", () => {
    expect(CARD_HINT_V_FACT).not.toMatch(/own page/);
  });
});

describe("the question page", () => {
  // Owner (2026-12-23): a hint appears only when Hint is tapped, and an answer returns the
  // card to its usual flow. The question page has no picking (its answer is open), so it
  // shows no hint at all. A source scan: the page is a server component (no jsdom here).
  it("renders no hint", () => {
    const src = readFileSync(join(process.cwd(), "src/app/questions/[examSlug]/[subjectSlug]/[chapterSlug]/[questionSlug]/page.tsx"), "utf8");
    expect(src).not.toMatch(/\bq\.hint\b/);
  });
});
