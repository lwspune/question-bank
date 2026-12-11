import { describe, expect, it } from "vitest";
import {
  dollarMathToParens,
  escapeBareDollars,
  hasBareDollar,
} from "../scripts/lib/textProbes";

// Real rows, 2026-12-11. A money or puzzle-symbol `$` that is not escaped is
// read by the renderer as the start of a maths zone: where two sit on one
// line, everything between them is drawn as maths (CLAT, IMAT, SSC, MPSC).
const BARE: [string, string, string][] = [
  [
    "investors valued FTX at $40 billion. [1] transferred $10 billion",
    "investors valued FTX at \\$40 billion. [1] transferred \\$10 billion",
    "two money amounts on one line (CLAT)",
  ],
  ["If A $ B means A is the brother of B", "If A \\$ B means A is the brother of B", "puzzle symbol (MPSC)"],
  ["a formula =B$1 + C$3 + 5 in cell D9", "a formula =B\\$1 + C\\$3 + 5 in cell D9", "Excel references (UGC NET)"],
  ["Nominal GDP is $ 1100", "Nominal GDP is \\$ 1100", "a lone dollar"],
  ["$5 at the start", "\\$5 at the start", "dollar at the very start"],
  ["costs 5$", "costs 5\\$", "dollar at the very end"],
];

const UNCHANGED: [string, string][] = [
  ["valued at \\$40 billion and \\$10 billion", "already escaped"],
  ["\\(\\$5 + \\$3\\)", "escaped inside maths"],
  ["no dollar here \\(x^2\\)", "no dollar"],
  ["\\[ a $ b \\]", "a bare dollar inside display maths is left for a person"],
  ["\\( a $ b \\)", "a bare dollar inside inline maths is left for a person"],
];

describe("escapeBareDollars", () => {
  it.each(BARE)("escapes %s", (input, expected) => {
    expect(escapeBareDollars(input)).toBe(expected);
    expect(hasBareDollar(input)).toBe(true);
  });

  it.each(UNCHANGED)("leaves %s (%s)", (input) => {
    expect(escapeBareDollars(input)).toBe(input);
    expect(hasBareDollar(input)).toBe(false);
  });

  it("escapes outside maths and leaves the maths zone alone", () => {
    const input = "an additional A$2 billion ( $1.4 billion; \\(\\pounds\\)1 billion)";
    expect(escapeBareDollars(input)).toBe(
      "an additional A\\$2 billion ( \\$1.4 billion; \\(\\pounds\\)1 billion)"
    );
  });

  it("is idempotent", () => {
    const once = escapeBareDollars("at $40 and $10, also \\(x\\) and $3");
    expect(escapeBareDollars(once)).toBe(once);
  });

  it("keeps line breaks and tables intact", () => {
    const input = "| type | cost ($) |\n|---|---|\n| car | $2.74 |";
    expect(escapeBareDollars(input)).toBe("| type | cost (\\$) |\n|---|---|\n| car | \\$2.74 |");
  });
});

describe("dollarMathToParens", () => {
  it("turns $...$ maths into \\(...\\)", () => {
    expect(
      dollarMathToParens("Let $A$ and $B$ be matrices of order $3\\times 3$. If $|A| = \\dfrac{1}{2}$ then")
    ).toBe(
      "Let \\(A\\) and \\(B\\) be matrices of order \\(3\\times 3\\). If \\(|A| = \\dfrac{1}{2}\\) then"
    );
  });

  it("turns $$...$$ into \\[...\\]", () => {
    expect(dollarMathToParens("so $$x^2 = 4$$ gives")).toBe("so \\[x^2 = 4\\] gives");
  });

  it("leaves escaped dollars and existing maths alone", () => {
    const input = "costs \\$5 and \\(x\\)";
    expect(dollarMathToParens(input)).toBe(input);
  });

  it("refuses an unpaired dollar rather than guess", () => {
    expect(() => dollarMathToParens("Let $A be")).toThrow(/unpaired/);
  });
});
