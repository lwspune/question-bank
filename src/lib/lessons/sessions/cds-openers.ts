import { CHAPTER_MATRIX, PAPERS } from "@/app/guide/cds-maths/_data/matrix.generated";
import { chapterHistory, historyChart, historyPoints } from "../chapterHistory";
import { figure, line, poly, rightAngle, tree, words } from "../figures";
import { shape, sides } from "../geometry";
import { sharedPrimes } from "../numberFigures";
import { bars, withAnswer as after } from "../pictures";
import type { LessonSession } from "../types";
import { check, idea, opener, type Asked } from "../write";
import { AFCAT_AREA } from "./afcat-area";
import { AFCAT_INDICES } from "./afcat-indices";
import { AFCAT_LCM_HCF } from "./afcat-lcm-hcf";
import { AFCAT_NUMBER_SYSTEM } from "./afcat-number-system";
import { CDS_IDENTITIES } from "./cds-identities";
import { CDS_MENSURATION_2D } from "./cds-mensuration-2d";
import { CDS_NUMBER_SYSTEM } from "./cds-number-system";
import { CDS_QUADRATIC } from "./cds-quadratic";
import { CDS_TRIANGLES } from "./cds-triangles";
import { CDS_TRIGONOMETRY } from "./cds-trigonometry";

const r = String.raw;
/** A right triangle, true to its sides. */
const right = (across: number, up: number, slant: number) =>
  shape(`A right triangle with short sides ${across} and ${up} and longest side ${slant}.`, [[0, 0], [across, 0], [across, up]], [`${across}`, `${up}`, `${slant}`], (at) => [rightAngle(at(across, 0), at(0, 0), at(across, up))]);
/** Sides 3, 4, 5, and the same shape three times as big. */
const threeTimes = () => {
  const at = (x: number, k: number): [number, number][] => [[x, 190], [x + 4 * k, 190], [x + 4 * k, 190 - 3 * k]];
  const [small, big] = [at(60, 17), at(250, 51)];
  return figure(
    "Two right triangles of the same shape. One has sides 3, 4 and 5. The other has sides 9, 12 and 15.",
    230,
    poly(small, { fill: 0 }), sides(small, ["4", "3", "5"]),
    poly(big, { fill: 1, step: 1 }), sides(big, ["12", "9", "15"], 2),
  );
};
const matters = (sessions: LessonSession[], asked: Asked[]) => {
  const h = chapterHistory(CHAPTER_MATRIX, PAPERS, sessions[0].chapter);
  return [
    idea("Why this chapter matters", undefined, historyPoints(h), historyChart(h)),
    idea("What it keeps asking", undefined, asked.map((a) => `${a.says}: in ${a.papers} papers. Session ${a.session}.`)),
  ];
};

/** `label` is the homework plan's own name for the type: the daily live test compares the count with it. */
export const CDS_ASKED: Record<string, Asked[]> = {
  "Number System": [
    { says: "A number and its reverse", papers: 9, session: 1, label: "Two-digit number and its reverse (10a + b, 10b + a): find the number or its digits" },
    { says: "How many divisors, or their sum", papers: 8, session: 4, label: "Number (or sum) of divisors from the prime factorisation" },
    { says: "The last digit of a big power", papers: 8, session: 8, label: "Unit digit of a power, or of a sum, difference or product of powers (cycles of 4)" },
    { says: "The remainder of a big power", papers: 8, session: 9, label: "Remainder when a large power (or sum of powers) is divided by a small number: cycle or a = +-1" },
  ],
  "Trigonometric Ratios and Identities": [
    { says: "One ratio is given, find an expression", papers: 8, session: 1, label: "One trig ratio (or the sides of a right triangle) given: evaluate an expression in the others" },
    { says: "sin θ + cos θ is given", papers: 7, session: 7, label: "sin t + cos t (or tan t + cot t) given: square to get sin t cos t, then evaluate" },
    { says: "Angles that add to 90°", papers: 6, session: 3, label: "Complementary angles: evaluate an expression in ratios of angles adding to 90 degrees" },
    { says: "A quadratic in one ratio", papers: 6, session: 6, label: "Equation quadratic in one trig ratio: solve, then evaluate" },
  ],
  "Mensuration 2D": [
    { says: "Area of a triangle from its three sides", papers: 8, session: 1, label: "Area of a triangle from its three sides by Heron's formula" },
    { says: "Arc length, angle or radius", papers: 6, session: 5, label: "Arc length = radius x angle: find the radius, angle or arc length" },
    { says: "One wire bent into a new shape", papers: 6, session: 7, label: "Wire re-bent from one shape into another: find the new side, radius or area" },
    { says: "The part of a circle cut off by a chord", papers: 5, session: 6, label: "Area of the minor or major segment cut off by a chord subtending a central angle" },
  ],
};

/** Ten minutes before session 1. The checks are skills from other chapters; each names the session that teaches it. */
export const CDS_OPENERS: LessonSession[] = [
  opener(CDS_NUMBER_SYSTEM, matters(CDS_NUMBER_SYSTEM, CDS_ASKED["Number System"]), [
    check("Division with a remainder", "Divide 47 by 6. What is left over?", "5.", r`$47 = 6 \times 7 + 5$. The left over part is always smaller than 6.`, AFCAT_NUMBER_SYSTEM[4], after(bars(["47", [[6, "6"], [6, "6"], [6, "6"], [6, "6"], [6, "6"], [6, "6"], [6, "6"], [5, "5"]]]))),
    check("Prime factors", "Write 60 as a product of primes.", r`$2^2 \times 3 \times 5$.`, "Divide by 2 as long as you can, then by 3, then by 5.", AFCAT_NUMBER_SYSTEM[2], after(tree(60))),
    check("HCF and LCM", "Find the HCF and the LCM of 12 and 18.", "6 and 36.", "HCF: the primes they share. LCM: every prime, at its highest power.", AFCAT_LCM_HCF[0], after(sharedPrimes(12, 18))),
    check("Laws of powers", r`Write $2^3 \times 2^4$ as one power of 2.`, r`$2^7$.`, "Same base: add the powers to multiply, subtract them to divide.", AFCAT_INDICES[0], after(bars(["3 twos, then 4 twos", Array.from({ length: 7 }, (): [number, string] => [1, "2"])]))),
    check("Difference of two squares", r`Find $51^2 - 49^2$ without squaring.`, "200.", r`$a^2 - b^2 = (a-b)(a+b)$. Here $2 \times 100$.`, CDS_IDENTITIES[0]),
  ]),
  opener(CDS_TRIGONOMETRY, matters(CDS_TRIGONOMETRY, CDS_ASKED["Trigonometric Ratios and Identities"]), [
    check("Right triangles", "The short sides are 6 and 8. How long is the longest side?", "10.", r`$6^2 + 8^2 = 100 = 10^2$. The longest side faces the right angle.`, CDS_TRIANGLES[1], after(right(8, 6, 10))),
    check("Same shape, new size", "A triangle has sides 3, 4 and 5. A bigger one of the same shape has shortest side 9. Its longest side?", "15.", "Same shape: every side grows by the same number of times. Here 3 times.", CDS_TRIANGLES[4], after(threeTimes())),
    check("Clear the root from the bottom", r`Write $\frac{6}{\sqrt3}$ with no root at the bottom.`, r`$2\sqrt3$.`, r`Multiply top and bottom by $\sqrt3$: $\frac{6\sqrt3}{3}$.`, AFCAT_INDICES[3]),
    check("Square of a sum", r`$a + b = 5$ and $ab = 6$. Find $a^2 + b^2$.`, "13.", r`$(a+b)^2 = a^2 + b^2 + 2ab$, so $25 - 12$.`, CDS_IDENTITIES[0]),
    check("Small quadratics", r`Solve $x^2 - 5x + 6 = 0$.`, r`$x = 2$ or $x = 3$.`, "Find two numbers that multiply to 6 and add to 5.", CDS_QUADRATIC[0]),
  ]),
  opener(CDS_MENSURATION_2D, matters(CDS_MENSURATION_2D, CDS_ASKED["Mensuration 2D"]), [
    check("Right triangles", "The longest side is 13 and one short side is 5. The other short side?", "12.", r`$13^2 - 5^2 = 144 = 12^2$. Subtract when the longest side is known.`, CDS_TRIANGLES[1], after(right(12, 5, 13))),
    check("Area of a triangle", "The base is 12 and the height is 5. Find the area.", "30.", "Half of base × height. The height stands at a right angle to the base.", AFCAT_AREA[1], shape("A triangle with base 12 and height 5.", [[0, 0], [12, 0], [4, 5]], ["12", "", ""], (at) => [line(at(4, 5), at(4, 0), { dashed: true }), words(at(4, 0)[0] + 10, at(4, 2)[1], "5", { side: "start", bold: true })])),
    check("Circle: rim and area", r`A circle has radius 10. Find its rim and its area in terms of $\pi$.`, r`$20\pi$ and $100\pi$.`, r`Rim: $2\pi r$. Area: $\pi r^2$. The square goes with the area.`, AFCAT_AREA[3]),
    check("Simplify a root", r`Write $\sqrt{48}$ with the smallest number under the root.`, r`$4\sqrt3$.`, r`Take out the biggest square: $48 = 16 \times 3$.`, AFCAT_INDICES[2]),
    check("Units of area", "How many cm² are there in 1 m²?", "10,000.", "1 m is 100 cm, so 1 m² is 100 × 100 cm².", AFCAT_AREA[0]),
  ]),
];
