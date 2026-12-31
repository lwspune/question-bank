import { numberLine } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
type Fn = (x: number) => number;
const WIDE = { from: -8, to: 8, low: -6, high: 8 };
/** The part of the plane above f, and also above g when there is a second line. */
const above = (alt: string, f: Fn, g: Fn, dots: [number, number, string][] = [], box = WIDE) =>
  graph(alt, {
    ...box,
    curves: [{ f, says: "" }, { f: g, says: "" }],
    areas: [{ f: () => box.high, g: (x) => Math.min(box.high, Math.max(f(x), g(x))), from: box.from, to: box.to }],
    dots,
  });
/** A curve with its roots, to read its sign. */
const sign = (f: Fn, from: number, to: number, low: number, high: number, roots: number[]) =>
  graph("The curve crosses the x axis at its roots and is below the axis between them.", { from, to, low, high, curves: [{ f, says: "" }], dots: roots.map((x): [number, number, string] => [x, 0, `${x}`]) });

/** NDA Linear Inequalities. From /notes/nda-maths/linear-inequalities and the past questions. */
export const NDA_INEQUALITIES = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Linear Inequalities", slug: "nda-inequalities" },
  [
    {
      title: "Regions and signs",
      goal: "Solve inequalities on a line and on a plane, and read the sign of a quadratic.",
      recall: [
        ask("Solve", "Solve 2x + 3 < 11.", "x < 4.", undefined, after(numberLine(0, 8, [4, "x < 4"]))),
        ask("Flip", "Solve −2x > 6.", "x < −3. Dividing by a negative flips the sign.", undefined, after(numberLine(-8, 2, [-3, "x < −3"]))),
      ],
      basic: [
        ask("Which integers?", "Which integers satisfy 3 < 2x ≤ 10?", "2, 3, 4, 5.", undefined, after(numberLine(0, 6, [2, "2"], [5, "5"]))),
        idea("The rules", r`a < b \Rightarrow -a > -b`, ["Add or subtract anything: the sign stays.", "Multiply or divide by a negative: the sign flips.", "Never cross multiply by a term whose sign you do not know."], numberLine(-5, 5, [-3, "−b"], [-1, "−a"], [1, "a"], [3, "b"])),
        q("a1f5280f-846a-4c0d-a39d-572bccb4a70a", { trap: "9 is not included (<) but 19 is (≤), so 5 is in." }, after(numberLine(0, 7, [2.5, "2.5"], [5, "5"]))),
        worked("Distance from 2", "Solve |x − 2| < 3.", ["|x − 2| is the distance of x from 2.", "Less than 3 means within 3 on either side.", "So −3 < x − 2 < 3."], "−1 < x < 5.", after(numberLine(-3, 7, [-1, "−1"], [2, "2"], [5, "5"]))),
      ],
      build: [
        idea("A region", r`y \ge mx + c`, ["Draw the line, then test one point, say (0, 0).", "All the conditions must hold together.", "The region is where the shaded sides overlap."], above("The region above both lines.", (x) => x - 3, (x) => 5 - x)),
        q("54a4ea46-7d0b-4d4a-a29a-89f4a8390cb2", { trap: "Every condition holds at once: y ≥ 0 and y ≤ 0 means y = 0.", faster: "x ≤ 4 adds nothing once x ≤ −4." }),
        q("e0408a8d-f6a6-4cb3-8d13-95cbbcee3236", { faster: "x < 0 and y > 0 keep all four points but (0, 0). Test x + y < 2 next." }, after(graph("The point (-1, 2) is below x + y = 2 and above 5x - 4y + 12 = 0.", { from: -5, to: 3, low: -1, high: 6, curves: [{ f: (x) => 2 - x, says: "" }, { f: (x) => (5 * x + 12) / 4, says: "" }], dots: [[-1, 2, "(−1, 2)"]] }))),
        ask("Which side?", "Is (2, 1) in x + y < 2 ?", "No: 2 + 1 = 3, and 3 is not less than 2.", undefined, after(graph("The point (2, 1) is above the line x + y = 2.", { from: -4, to: 4, low: -2, high: 5, curves: [{ f: (x) => 2 - x, says: "" }], dots: [[2, 1, "(2, 1)"]] }))),
      ],
      exam: [
        idea("Sign of a quadratic", r`a < b:\; (x - a)(x - b) \le 0 \iff a \le x \le b`, ["Between the roots it is negative.", "Outside the roots it is positive.", r`$|q| > q$ holds only when $q < 0$.`], sign((x) => (x - 1) * (x - 4), -1, 6, -3, 8, [1, 4])),
        q("8996bf3c-9193-4def-ab6e-9620ab7f862e", { trap: "|q| > q is true only where q is negative, never where q = 0." }, after(sign((x) => (x - 1) * (x - 2), -1, 4, -1, 5, [1, 2]))),
        challenge("4a21fe34-fd33-40d1-b897-75d71ac8c8ef", { trap: "Do not multiply by x + 5. Bring 2 to the left first.", faster: "x = −6 works, x = 0 fails, x = −5 is not allowed. Only (−12, −5) fits." }),
      ],
      close: [
        wrong("Cross multiplying", r`$\frac{x-2}{x+5} > 2 \Rightarrow x - 2 > 2x + 10$`, r`Bring 2 over: $\frac{-x-12}{x+5} > 0$, so $-12 < x < -5$.`, numberLine(-14, 0, [-12, "−12"], [-5, "−5"])),
        recap("A negative multiplier flips the sign.", "A region: all conditions together.", "Between roots: negative.", "Never cross multiply blindly."),
        ...homework("ee97a24b-dec3-4687-bd52-6b104c52942c", "efd9d820-80c5-46e5-a633-a6f55e409d95", "fb2e4f75-390d-4e8f-8844-03586fa28ec3", "017c88ba-7854-49b1-b03e-05e0705f5b48"),
      ],
    },
  ],
);
