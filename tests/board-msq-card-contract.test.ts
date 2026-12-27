/**
 * The board question card draws multiple-select questions (migration 0214/0387).
 *
 * The card (shared by /board and /question-papers) drew options for `mcq` rows
 * only, so an `msq` row showed a stem and a "Show answer" button with no
 * options at all. The repo has no jsdom, so this is a SOURCE contract, like
 * tests/long-form-field-renderer-contract.test.ts: the card must branch on
 * "msq" and judge ticks with the same helpers /browse uses
 * (lib/questions/msq), so the two surfaces can never mark an answer differently.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const card = readFileSync(join(__dirname, "..", "src", "app", "board", "BoardQuestionItem.tsx"), "utf8");

describe("BoardQuestionItem on a multiple-select question", () => {
  it("draws options for msq rows, not only mcq", () => {
    expect(card).toMatch(/format === "msq"/);
  });

  it("marks ticks and words the result with the shared msq helpers", () => {
    expect(card).toMatch(/from "@\/lib\/questions\/msq"/);
    expect(card).toMatch(/msqOptionMark\(/);
    expect(card).toMatch(/msqVerdictLine\(msqVerdict\(/);
  });

  it("checks with a button that waits for at least one tick", () => {
    expect(card).toMatch(/Check answer/);
    expect(card).toMatch(/disabled=\{ticks\.length === 0\}/);
  });
});
