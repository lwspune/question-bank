import { parabola, shadedLine } from "../algebraFigures";
import { numbers } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const boxes = (...list: string[]) => numbers(list, () => false, list.length);
const outside = (low: number, high: number, from: number, to: number) =>
  shadedLine(from, to, [[-Infinity, low, "open", "open"], [high, Infinity, "open", "open"]]);
const between = (low: number, high: number, from: number, to: number) => shadedLine(from, to, [[low, high, "open", "open"]]);

/** CDS Inequalities. From /notes/cds-maths/inequalities and the past questions. */
export const CDS_INEQUALITIES = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Inequalities", slug: "cds-inequalities" },
  [
    {
      title: "Signs, lines and ranges",
      goal: "Solve inequalities and test what two statements decide.",
      recall: [
        ask("Turn the sign", "If $-2x < 6$, what is x?", r`$x > -3$.`, undefined, after(shadedLine(-6, 3, [[-3, Infinity, "open", "open"]]))),
        ask("Square or cube", "x is negative. What are the signs of $x^2$ and $x^3$?", "Square positive, cube negative.", undefined, after(boxes("x = −2", "x² = 4", "x³ = −8"))),
      ],
      basic: [
        ask("Which values?", "Which x fit $x > 4$ and $x < 6$ together?", r`$4 < x < 6$.`, undefined, after(between(4, 6, 0, 9))),
        idea("Two at once", r`ax > b,\ a < 0 \Rightarrow x < \frac{b}{a}`, ["A negative factor turns the sign.", "Two conditions: keep the values that fit both."], between(4, 6, 0, 9)),
        q("66fb3061-bf61-4178-bbb3-76e5de3c67d3", after(between(4, 6, 0, 9)), { faster: "Try 5: 28 < 31 and 30 > 27. Only the first option holds 5." }),
        ask("Product sign", "For which x is $(x - 1)(x - 3) < 0$?", r`$1 < x < 3$.`, undefined, after(parabola(1, -4, 3, { from: -1, to: 5 }))),
        idea("Quadratic", r`(x - \alpha)(x - \beta) > 0 \iff x < \alpha \text{ or } x > \beta`, [r`With $\alpha < \beta$.`, "Above zero: outside the roots.", "Below zero: between them."], parabola(1, -4, 3, { from: -1, to: 5 })),
        q("85c82bb5-5599-430c-8803-1ac9abc9dad4", after(outside(-3, 9, -8, 14)), { trap: "'x < 9 or x > −3' covers every number." }),
      ],
      build: [
        ask("Test cases", "Is $x > 0$, if $x^2 = 4$?", "No answer: x is 2 or −2.", undefined, after(boxes("2² = 4", "(−2)² = 4"))),
        idea("Two statements", undefined, ["An even power hides the sign. An odd power keeps it.", "Not enough: find two cases with different answers.", "Test each statement alone first."], boxes("x² ≥ 0", "x³: sign of x")),
        q("8d9f8ae8-618d-406f-9790-b1013bc14efd", after(boxes("x⁸y⁹ < 0 → y < 0", "x⁹y¹⁰ < 0 → x < 0")), { faster: "Drop the even powers: they are positive. Statement 1 gives only y < 0, Statement 2 only x < 0." }),
        q("6042fccc-2a63-412a-98d2-2e3be46beec6", { trap: r`$y^3 = 3x$ gives y the sign of x.` }),
        q("e5cb6391-4002-472b-9ed8-c360f5bbe575", after(boxes("r = 0.5: yes", "r = 1.2: no")), { faster: "I gives r between −1 and 1, so yes. II allows r = 1.2, as its cube is below 2, so no answer." }),
      ],
      exam: [
        q("cbb74815-6bd7-43c1-a16b-a6a4bd1bc869", after(boxes("is c > b?", "b < 0, c < 0")), { trap: "Two negative numbers can still be in either order." }),
        q("31b53528-d195-4a2e-ab62-b440c2f44392", after(boxes("3 > 1: yes", "−3 < −2: no")), { trap: "Multiplying m/n > 1 by a negative n turns the sign." }),
        q("3a7b73a0-70a2-4f1f-95f8-3df0f2e3bacb", { faster: r`$x + \frac1x \ge 2$ for $x > 0$, so all three hold.` }),
        q("ec2b2534-f7aa-45d4-a85c-163a55e5561a", after(boxes("x + y ≥ 5", "x − y ≤ 3", "y ≥ 1")), { trap: "Add the two forms: 2y ≥ 2, so y is never negative." }),
        challenge("72e4409b-229c-4766-acb2-a644f732d7ef", { trap: "'Only when' is false here: line 2 also holds when b > a > 0." }),
      ],
      close: [
        wrong("Dividing by an unknown", r`$\frac mn > 1$ so $m > n$`, "Only when n is positive. m = −3, n = −2 gives m < n.", boxes("(−3)/(−2) = 1.5", "−3 < −2")),
        recap("Negative factor: turn the sign.", "Outside the roots means 'or'.", "Even powers are never negative.", r`$x + \frac1x \ge 2$ for positive x.`),
        ...homework("4dc86b4b-2ee7-40d3-96a5-708bfd1b6435", "c378503f-429e-41f7-a376-7d356bef0263"),
      ],
    },
  ],
);
