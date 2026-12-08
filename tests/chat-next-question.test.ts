/**
 * "Next question" under V's explanation (owner, 2026-12-08), replacing the
 * grey "One more like this" pill. The old button was answered after 24 of
 * 1,686 Ask V explanations (1.4%, 11 Nov to 8 Dec) against its 10% bar, while
 * 68% of explanations were followed by another answer anyway. Same behaviour
 * (a same-subtopic question as a try card, the first one free, linked in
 * v_followups), new label, filled blue as a nudge.
 *
 * On a written board question it stays grey while "Write it for the board"
 * is shown: that button is blue and its own trial (v-board-answer) runs to
 * ~22 Dec, so two blue buttons would blur both readouts (owner, 2026-12-08).
 *
 * Partly a source scan, because this repo renders no components in tests.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { NEXT_QUESTION_LABEL, nextQuestionIsPrimary } from "@/lib/chat/followUp";

const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");
/** The file with comments removed, so a history note does not count as visible text. */
const code = (...p: string[]) =>
  read(...p)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/(^|[^:])\/\/.*$/gm, "$1");

describe("Next question", () => {
  it("is the button's label", () => {
    expect(NEXT_QUESTION_LABEL).toBe("Next question");
  });

  it("is blue unless the board-answer button is shown beside it", () => {
    expect(nextQuestionIsPrimary({ boardButtonShown: false })).toBe(true);
    expect(nextQuestionIsPrimary({ boardButtonShown: true })).toBe(false);
  });

  it("replaces One more like this under the explanation and on the try card", () => {
    for (const file of ["ChatWidget.tsx", "VQuestionCard.tsx"]) {
      const src = code("src", "components", "chat", file);
      expect(src, file).not.toMatch(/One more like this/);
      expect(src, file).toMatch(/NEXT_QUESTION_LABEL/);
    }
  });

  it("asks the rule which colour to use under the explanation", () => {
    const src = code("src", "components", "chat", "ChatWidget.tsx");
    expect(src).toMatch(/nextQuestionIsPrimary\(\{\s*boardButtonShown:/);
  });

  it("is a filled blue button on the try card, where it shows only after a right answer", () => {
    const src = code("src", "components", "chat", "VQuestionCard.tsx");
    expect(src).toMatch(/const NEXT\s*=\s*\n?\s*"[^"]*\bbg-brand\b[^"]*text-brand-foreground/);
  });
});
