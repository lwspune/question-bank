import { CHAPTER_MATRIX, PAPERS } from "@/app/guide/cds-maths/_data/matrix.generated";
import { chapterHistory, historyChart, historyPoints } from "../chapterHistory";
import { figure, line, numberLine, poly, rightAngle, tree, words } from "../figures";
import { shape, sides } from "../geometry";
import { sharedPrimes } from "../numberFigures";
import { bars, split, withAnswer as after } from "../pictures";
import type { LessonSession } from "../types";
import { check, idea, opener, type Asked } from "../write";
import { AFCAT_AREA } from "./afcat-area";
import { AFCAT_DECIMALS } from "./afcat-decimals";
import { AFCAT_INDICES } from "./afcat-indices";
import { AFCAT_LCM_HCF } from "./afcat-lcm-hcf";
import { AFCAT_NUMBER_SYSTEM } from "./afcat-number-system";
import { AFCAT_SPEED_1 } from "./afcat-speed-1";
import { AFCAT_SQUARES } from "./afcat-squares";
import { CDS_AVERAGES } from "./cds-averages";
import { CDS_CIRCLES } from "./cds-circles";
import { CDS_DATA_INTERPRETATION } from "./cds-data-interpretation";
import { CDS_HEIGHTS } from "./cds-heights";
import { CDS_IDENTITIES } from "./cds-identities";
import { CDS_INEQUALITIES } from "./cds-inequalities";
import { CDS_INTEREST } from "./cds-interest";
import { CDS_LINEAR_EQUATIONS } from "./cds-linear-equations";
import { CDS_LINES_ANGLES } from "./cds-lines-angles";
import { CDS_LOGARITHMS } from "./cds-logarithms";
import { CDS_MENSURATION_2D } from "./cds-mensuration-2d";
import { CDS_MENSURATION_3D } from "./cds-mensuration-3d";
import { CDS_NUMBER_SYSTEM } from "./cds-number-system";
import { CDS_PERCENTAGE } from "./cds-percentage";
import { CDS_POLYNOMIALS } from "./cds-polynomials";
import { CDS_QUADRATIC } from "./cds-quadratic";
import { CDS_QUADRILATERALS } from "./cds-quadrilaterals";
import { CDS_RATIO } from "./cds-ratio";
import { CDS_SEQUENCES } from "./cds-sequences";
import { CDS_SETS } from "./cds-sets";
import { CDS_SPEED } from "./cds-speed";
import { CDS_STATISTICS } from "./cds-statistics";
import { CDS_SURDS_INDICES } from "./cds-surds-indices";
import { CDS_TIME_WORK } from "./cds-time-work";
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
const matters = (sessions: LessonSession[]) => {
  const asked = CDS_ASKED[sessions[0].chapter];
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
  "Lines, Angles and Polygons": [
    { says: "The angles of a regular polygon", papers: 5, session: 2, label: "Regular polygon: a relation between interior and exterior angles given, find the number of sides or the angle" },
    { says: "Three parallel lines cut by two others", papers: 2, session: 1, label: "Three parallel lines cut by two transversals: intercepts are proportional" },
    { says: "An angle and what completes it to 90° or 180°", papers: 2, session: 1, label: "An angle is a multiple or fraction of its supplement or complement: find the angles" },
  ],
  Triangles: [
    { says: "Height to the longest side of a right triangle", papers: 6, session: 3, label: "Perpendicular from the right angle to the hypotenuse = product of legs / hypotenuse" },
    { says: "A bisector cuts the far side", papers: 5, session: 4, label: "Angle bisector theorem BD/DC = AB/AC: find a side or segment" },
    { says: "The three triangles that height makes", papers: 5, session: 3, label: "Altitude to the hypotenuse: AD^2 = BD x DC and AB^2 = BD x BC" },
    { says: "Areas of same-shape triangles", papers: 4, session: 6, label: "Areas of similar triangles are as the squares of corresponding sides: find a side or height ratio" },
  ],
  "Mensuration 3D": [
    { says: "A cone cut parallel to its base", papers: 5, session: 7, label: "Cone cut by a plane parallel to its base: similar cones, volumes as cubes of heights" },
    { says: "Buckets and glasses", papers: 5, session: 7, label: "Frustum (bucket, glass, tub): volume, slant height or surface area from end radii and height" },
    { says: "One solid melted into another", papers: 5, session: 5, label: "Solid or liquid recast into one solid of another shape: find a missing dimension" },
    { says: "A solid dropped in water", papers: 5, session: 6, label: "Solid immersed in a cylindrical vessel: rise in water level = solid volume / base area" },
  ],
  "Algebraic Identities and Simplification": [
    { says: "From x + 1/x to a higher power", papers: 5, session: 3, label: "Given x +- 1/x (or a power of it), find another power x^n +- 1/x^n" },
    { says: "Three cubes whose bases add to zero", papers: 4, session: 4, label: "Cube identity on (x-y), (y-z), (z-x), whose sum is zero" },
    { says: "Fractions with (a − b)(a − c) below", papers: 4, session: 5, label: "Cyclic sum of fractions with denominators (a-b)(a-c): evaluate" },
    { says: "Adding algebra fractions", papers: 4, session: 5, label: "Add or subtract several algebraic fractions by factorising the denominators" },
  ],
  "Quadratic Equations": [
    { says: "Squares or cubes of the roots", papers: 6, session: 2, label: "Sum of squares, cubes or fourth powers of the roots from sum and product" },
    { says: "Equal roots", papers: 5, session: 4, label: "Equal roots or a perfect square: set the discriminant to zero to find the parameter" },
    { says: "The gap between the roots", papers: 5, session: 3, label: "Difference of the roots given: use (a - b)^2 = (a + b)^2 - 4ab" },
    { says: "Greatest or least value", papers: 4, session: 5, label: "Greatest or least value of a quadratic expression by completing the square" },
  ],
  Polynomials: [
    { says: "HCF by factorising", papers: 9, session: 3, label: "HCF of given polynomials by factorising" },
    { says: "HCF × LCM is the product of the two", papers: 7, session: 4, label: "HCF x LCM = product of the two polynomials" },
    { says: "Which expression is a factor", papers: 7, session: 1, label: "Which linear expression is a factor or zero: test each candidate root" },
    { says: "The HCF is given, find k", papers: 5, session: 3, label: "A linear HCF of two quadratics given: find k or the unknown coefficients" },
  ],
  "Surds, Indices and Simplification": [
    { says: "The square root of a surd", papers: 6, session: 4, label: "Square root of a +- 2 sqrt b written as (sqrt x +- sqrt y)" },
    { says: "Repeating decimals as fractions", papers: 4, session: 1, label: "Recurring decimals converted to fractions and combined" },
    { says: "Long fractions", papers: 4, session: 1, label: "Fraction expanded as a continued fraction to find the unknown integers" },
    { says: "A root inside a root, without end", papers: 4, session: 5, label: "Infinite nested radical: set y equal to the whole and solve" },
  ],
  Logarithms: [
    { says: "How many digits a big power has", papers: 9, session: 2, label: "Count digits or leading decimal zeros of a power using its characteristic" },
    { says: "The log of a number from its primes", papers: 4, session: 1, label: "Log of a number from its prime factors, using given log values (log 2, log 3 or p, q, r)" },
    { says: "The unknown is in the power", papers: 4, session: 2, label: "Exponential equation a^f(x) = b (products of powers): take logs to solve for x" },
  ],
  "Linear Equations": [
    { says: "One, none or endless solutions", papers: 3, session: 1, label: "Pair of linear equations: classify, or find k for unique, no or infinitely many solutions" },
    { says: "Ages at two times", papers: 3, session: 2, label: "Ages related by ratios at two different times: form two equations" },
    { says: "How many whole number answers", papers: 3, session: 2, label: "Count or maximise positive integer solutions of ax + by = c (buying two items)" },
  ],
  Inequalities: [
    { says: "Whether two statements about powers of x are enough", papers: 3, session: 1, label: "Data sufficiency: two statements on powers of x, y or r decide the sign or size of an expression" },
  ],
  "Sequence and Series": [
    { says: "The harmonic mean of two numbers", papers: 3, session: 1, label: "Harmonic mean of two numbers, 2pq/(p+q): write a relation or expression" },
    { says: "Two means are given, find the numbers", papers: 3, session: 1, label: "Two numbers from two of their means (AM, GM, HM; G^2 = AH): find the numbers or the third mean" },
    { says: "A long sum that cancels", papers: 3, session: 1, label: "Telescoping series: split each term and cancel to find the sum" },
  ],
  Sets: [
    { says: "Three groups that overlap", papers: 3, session: 2, label: "Three-set Venn data (percentages or counts): find only one, at least two, or none" },
    { says: "Two groups that overlap", papers: 3, session: 1, label: "Two-set inclusion-exclusion with a total: find only one set, neither, or the unknown count" },
  ],
  Circles: [
    { says: "Two circles that touch", papers: 5, session: 4, label: "Two touching circles: sum of areas and distance between centres give the radii" },
    { says: "Two parallel chords", papers: 5, session: 1, label: "Two parallel chords: distances from the centre by Pythagoras (gap between chords or radius)" },
    { says: "A chord and its distance from the centre", papers: 5, session: 1, label: "Chord, its distance from the centre and the radius: r^2 = d^2 + (c/2)^2" },
    { says: "Lines that cross a circle from one point", papers: 3, session: 3, label: "Intersecting chords and secant-tangent: PA x PB = PC x PD = PT^2" },
  ],
  Quadrilaterals: [
    { says: "Side and area of a rhombus", papers: 5, session: 1, label: "Rhombus: side from the half-diagonals, area = half the product of diagonals" },
    { says: "Four corners on a circle", papers: 3, session: 3, label: "Opposite angles of a cyclic quadrilateral add to 180: find an angle or expression" },
    { says: "Where the diagonals of a trapezium cross", papers: 3, session: 2, label: "Trapezium diagonals divide each other in the ratio of the parallel sides" },
    { says: "Midpoints of the four sides joined", papers: 3, session: 2, label: "Quadrilateral formed by joining the midpoints of the sides: its shape and area" },
  ],
  "Heights and Distances": [
    { says: "Seen from two opposite sides", papers: 5, session: 2, label: "Two points on opposite sides of a tower or below an observer: width = h(cot a + cot b)" },
    { says: "Seen from two points on one side", papers: 5, session: 2, label: "Angle of elevation (or depression) from two points on the same side of a tower: find the height, distance or time" },
    { says: "Two angles that add to 90°", papers: 4, session: 3, label: "Angles of elevation from two points are complementary: height squared = product of the distances" },
    { says: "Top and foot seen from a raised point", papers: 4, session: 1, label: "From a raised point, angles to the top and to the foot of a tower or tree: find its height" },
  ],
  Statistics: [
    { says: "The median of a list", papers: 7, session: 1, label: "Median of a raw list (sort and pick the middle)" },
    { says: "A missing frequency", papers: 5, session: 3, label: "Missing frequencies from a given mean (and total)" },
    { says: "Every value changed the same way", papers: 3, session: 2, label: "New mean after adding a constant to or multiplying every observation" },
    { says: "The mode of grouped data", papers: 3, session: 4, label: "Mode of grouped data by the formula" },
  ],
  "Data Interpretation": [
    { says: "A share and its angle in a pie chart", papers: 4, session: 1, label: "Pie chart: convert a share (percentage, value or ratio) to a sector angle, or an angle back to a share" },
    { says: "Percentage growth from year to year", papers: 3, session: 2, label: "Year-on-year percentage increase from a table or bar chart: count the years above a threshold or find the largest or smallest" },
  ],
  "Ratio, Proportion and Variation": [
    { says: "One quantity varies as another", papers: 7, session: 3, label: "If one variable varies as another, which derived expressions also vary" },
    { says: "A ratio is given, find an expression", papers: 6, session: 1, label: "Given ratio of variables, evaluate an expression in them" },
    { says: "Two mixtures joined", papers: 4, session: 4, label: "Mixtures with known ratios combined in known amounts: ratio of the result" },
    { says: "A chain of ratios", papers: 4, session: 1, label: "Chain of ratios A:B, B:C, ... combined to find a ratio or expression" },
  ],
  "Time, Speed and Distance": [
    { says: "Equal distances at two speeds", papers: 5, session: 1, label: "Equal distances at different speeds: average speed, a missing speed or the distance" },
    { says: "Boats and streams", papers: 5, session: 5, label: "Boats and streams: speed of the stream from downstream and upstream data" },
    { says: "Chasing someone with a start", papers: 5, session: 4, label: "Chase: a faster runner catches a slower one who has a head start in time or distance" },
    { says: "Faster by a little, earlier by a little", papers: 5, session: 2, label: "Speed and time change by fixed amounts over a fixed distance: quadratic for speed, time or distance" },
  ],
  Averages: [
    { says: "How big each group is", papers: 7, session: 2, label: "Subgroup means and the combined mean: find the size, share or ratio of a subgroup" },
    { says: "The mean of the rest", papers: 6, session: 2, label: "Overall mean and the means of some subgroups: find the mean (or value) of the rest" },
    { says: "Consecutive numbers", papers: 6, session: 3, label: "Average of consecutive integers, evens or odds (the middle term)" },
    { says: "A value copied wrongly", papers: 4, session: 1, label: "Observations misread or wrongly copied: find the corrected mean or the change" },
  ],
  "Percentage, Profit and Loss": [
    { says: "Price up, so use less", papers: 4, session: 2, label: "One factor of a fixed product rises by r%: percent reduction needed in the other" },
    { says: "Length and breadth both change", papers: 4, session: 2, label: "Percentage change in a product (area, total collection) when both factors change" },
    { says: "Two articles, one result", papers: 4, session: 3, label: "Two articles at different profit or loss percents with a given overall result: find the missing value" },
    { says: "Marked price, discount and profit", papers: 4, session: 3, label: "Marked price, discount and profit on cost: find the missing one" },
  ],
  "Simple and Compound Interest": [
    { says: "Compound minus simple interest", papers: 5, session: 2, label: "Difference between compound and simple interest on a sum" },
    { says: "How many years to become n times", papers: 4, session: 2, label: "Growth multiple of a sum at annual compound interest: least years or the multiple" },
    { says: "Interest added every quarter", papers: 4, session: 2, label: "Interest compounded quarterly: amount, interest or time" },
    { says: "The rate of simple interest changes", papers: 3, session: 1, label: "Change in the simple interest rate changes the interest by a known amount: find the sum" },
  ],
  "Time and Work": [
    { says: "Men and women turned into one kind", papers: 9, session: 2, label: "Men-and-women equivalence: convert to one kind of worker and find the time or efficiency" },
    { says: "Workers × days × hours", papers: 6, session: 3, label: "Men x days x hours per unit of work is constant: find the missing quantity" },
    { says: "Two people working together", papers: 5, session: 1, label: "Two rates combined: together time from individual times or one time from the others" },
    { says: "Someone joins or leaves", papers: 3, session: 4, label: "One worker or pipe joins or leaves partway: find the time" },
  ],
};

/** Ten minutes before session 1. The checks are skills from other chapters; each names the session that teaches it. */
export const CDS_OPENERS: LessonSession[] = [
  opener(CDS_NUMBER_SYSTEM, matters(CDS_NUMBER_SYSTEM), [
    check("Division with a remainder", "Divide 47 by 6. What is left over?", "5.", r`$47 = 6 \times 7 + 5$. The left over part is always smaller than 6.`, AFCAT_NUMBER_SYSTEM[4], after(bars(["47", [[6, "6"], [6, "6"], [6, "6"], [6, "6"], [6, "6"], [6, "6"], [6, "6"], [5, "5"]]]))),
    check("Prime factors", "Write 60 as a product of primes.", r`$2^2 \times 3 \times 5$.`, "Divide by 2 as long as you can, then by 3, then by 5.", AFCAT_NUMBER_SYSTEM[2], after(tree(60))),
    check("HCF and LCM", "Find the HCF and the LCM of 12 and 18.", "6 and 36.", "HCF: the primes they share. LCM: every prime, at its highest power.", AFCAT_LCM_HCF[0], after(sharedPrimes(12, 18))),
    check("Laws of powers", r`Write $2^3 \times 2^4$ as one power of 2.`, r`$2^7$.`, "Same base: add the powers to multiply, subtract them to divide.", AFCAT_INDICES[0], after(bars(["3 twos, then 4 twos", Array.from({ length: 7 }, (): [number, string] => [1, "2"])]))),
    check("Difference of two squares", r`Find $51^2 - 49^2$ without squaring.`, "200.", r`$a^2 - b^2 = (a-b)(a+b)$. Here $2 \times 100$.`, CDS_IDENTITIES[0]),
  ]),
  opener(CDS_TRIGONOMETRY, matters(CDS_TRIGONOMETRY), [
    check("Right triangles", "A right triangle has short sides 6 and 8. Its longest side?", "10.", r`$6^2 + 8^2 = 100 = 10^2$. The longest side faces the right angle.`, CDS_TRIANGLES[1], after(right(8, 6, 10))),
    check("Same shape, new size", "A triangle has sides 3, 4 and 5. A bigger one of the same shape has shortest side 9. Its longest side?", "15.", "Same shape: every side grows by the same number of times. Here 3 times.", CDS_TRIANGLES[4], after(threeTimes())),
    check("Clear the root from the bottom", r`Write $\frac{6}{\sqrt3}$ with no root at the bottom.`, r`$2\sqrt3$.`, r`Multiply top and bottom by $\sqrt3$: $\frac{6\sqrt3}{3}$.`, AFCAT_INDICES[3]),
    check("Square of a sum", r`$a + b = 5$ and $ab = 6$. Find $a^2 + b^2$.`, "13.", r`$(a+b)^2 = a^2 + b^2 + 2ab$, so $25 - 12$.`, CDS_IDENTITIES[0]),
    check("Small quadratics", r`Solve $x^2 - 5x + 6 = 0$.`, r`$x = 2$ or $x = 3$.`, "Find two numbers that multiply to 6 and add to 5.", CDS_QUADRATIC[0]),
  ]),
  opener(CDS_MENSURATION_2D, matters(CDS_MENSURATION_2D), [
    check("Right triangles", "A right triangle has longest side 13 and one short side 5. The other short side?", "12.", r`$13^2 - 5^2 = 144 = 12^2$. Subtract when the longest side is known.`, CDS_TRIANGLES[1], after(right(12, 5, 13))),
    check("Area of a triangle", "The base is 12 and the height is 5. Find the area.", "30.", "Half of base × height. The height stands at a right angle to the base.", AFCAT_AREA[1], shape("A triangle with base 12 and height 5.", [[0, 0], [12, 0], [4, 5]], ["12", "", ""], (at) => [line(at(4, 5), at(4, 0), { dashed: true }), words(at(4, 0)[0] + 10, at(4, 2)[1], "5", { side: "start", bold: true })])),
    check("Circle: rim and area", r`A circle has radius 10. Find its rim and its area in terms of $\pi$.`, r`$20\pi$ and $100\pi$.`, r`Rim: $2\pi r$. Area: $\pi r^2$. The square goes with the area.`, AFCAT_AREA[3]),
    check("Simplify a root", r`Write $\sqrt{48}$ with the smallest number under the root.`, r`$4\sqrt3$.`, r`Take out the biggest square: $48 = 16 \times 3$.`, AFCAT_INDICES[2]),
    check("Units of area", "How many cm² are there in 1 m²?", "10,000.", "1 m is 100 cm, so 1 m² is 100 × 100 cm².", AFCAT_AREA[0]),
  ]),
  opener(CDS_LINES_ANGLES, matters(CDS_LINES_ANGLES), [
    check("Share in a ratio", "Share 180 in the ratio 2 : 3 : 4.", "40, 60 and 80.", r`9 parts make 180, so one part is $180 \div 9 = 20$.`, CDS_RATIO[0], after(bars(split("180", [40, "40"], [60, "60"], [80, "80"])))),
    check("One unknown", r`Solve $3x + 30 = 180$.`, r`$x = 50$.`, "Take 30 from both sides. Then divide by 3."),
    check("Part of an amount", r`What is $\frac23$ of 90?`, "60.", "“Of” means multiply. Divide by 3, then take 2 parts.", AFCAT_DECIMALS[3], after(bars(split("90", [30, "30"], [30, "30"], [30, "30"])))),
    check("Quick division", r`$360 \div 24$?`, "15.", r`Ten 24s are 240. The other 120 is five 24s.`),
  ]),
  opener(CDS_TRIANGLES, matters(CDS_TRIANGLES), [
    check("Angles at parallel lines", "A line crosses two parallel lines. One angle is 70°. What sizes are the others?", "70° or 110°.", "At each crossing: opposite angles are equal, angles side by side add to 180°.", CDS_LINES_ANGLES[0]),
    check("Equal ratios", "x : 12 = 3 : 4. Find x.", "9.", r`Cross multiply: $4x = 36$.`, CDS_RATIO[1]),
    check("Ratio of squares", "Two sides are in the ratio 3 : 5. What is the ratio of their squares?", "9 : 25.", "Square both parts of the ratio."),
    check("Simplify a root", r`Write $\sqrt{72}$ with the smallest number under the root.`, r`$6\sqrt2$.`, r`Take out the biggest square: $72 = 36 \times 2$.`, AFCAT_INDICES[2]),
  ]),
  opener(CDS_MENSURATION_3D, matters(CDS_MENSURATION_3D), [
    check("Area of a circle", r`Radius 14. The area, with $\pi = \frac{22}{7}$?`, "616.", r`$\pi r^2 = \frac{22}{7} \times 14 \times 14$. Cancel the 7 first.`, CDS_MENSURATION_2D[3]),
    check("Right triangles", "A right triangle has short sides 9 and 12. Its longest side?", "15.", r`$9^2 + 12^2 = 225 = 15^2$. It is 3, 4, 5 three times as big.`, CDS_TRIANGLES[1], after(right(12, 9, 15))),
    check("Same shape inside", "A triangle has base 10 and height 6. A line parallel to the base is drawn 3 below the top. How long is it?", "5.", "The small triangle has the same shape at half the size.", CDS_TRIANGLES[4], after(shape("A triangle with base 10 and height 6, and a line of 5 across it half way up.", [[0, 0], [10, 0], [5, 6]], ["10", "", ""], (at) => [line(at(2.5, 3), at(7.5, 3), { step: 1 }), words(at(5, 3)[0], at(5, 3)[1] + 18, "5", { bold: true, step: 1 })]))),
    check("Cubes", "What are 5³ and 6³?", "125 and 216.", r`$5 \times 5 \times 5$ and $6 \times 6 \times 6$. Know them up to 12.`, AFCAT_SQUARES[2]),
    check("Units of volume", "How many cm³ are there in 1 m³?", "10,00,000 (ten lakh).", "1 m is 100 cm, so 1 m³ is 100 × 100 × 100 cm³."),
  ]),
  opener(CDS_IDENTITIES, matters(CDS_IDENTITIES), [
    check("Minus before a bracket", r`Simplify $5x - (2x - 3)$.`, r`$3x + 3$.`, "The minus changes every sign inside the bracket."),
    check("Power of a power", r`What is $(x^2)^3$?`, r`$x^6$.`, "Multiply the powers. Add them only when you multiply the terms.", CDS_SURDS_INDICES[1]),
    check("Adding fractions", r`$\frac14 + \frac16$?`, r`$\frac{5}{12}$.`, r`Same bottom first: $\frac{3}{12} + \frac{2}{12}$.`, undefined, after(bars(split("12 parts", [3, "3"], [2, "2"], [7, ""])))),
    check("Square of a minus number", r`$a = 2$ and $b = -3$. Find $a^2 + b^2$.`, "13.", r`$(-3)^2 = 9$. A square is never negative.`, CDS_INEQUALITIES[0]),
  ]),
  opener(CDS_QUADRATIC, matters(CDS_QUADRATIC), [
    check("Open a square", r`Open $(x - 4)^2$.`, r`$x^2 - 8x + 16$.`, r`$(a-b)^2 = a^2 - 2ab + b^2$. Do not forget the middle term.`, CDS_IDENTITIES[0]),
    check("Factorise", r`Factorise $x^2 + x - 12$.`, r`$(x + 4)(x - 3)$.`, "Find two numbers that multiply to −12 and add to 1."),
    check("Cubes from sum and product", r`$a + b = 3$ and $ab = 2$. Find $a^3 + b^3$.`, "9.", r`$(a+b)^3 - 3ab(a+b) = 27 - 18$.`, CDS_IDENTITIES[1]),
    check("Root of a difference", r`$\sqrt{49 - 24}$?`, "5.", "Finish the work inside the root first. Never root each part alone.", AFCAT_SQUARES[1]),
  ]),
  opener(CDS_POLYNOMIALS, matters(CDS_POLYNOMIALS), [
    check("Difference of squares", r`Factorise $x^2 - 16$.`, r`$(x - 4)(x + 4)$.`, r`$a^2 - b^2 = (a-b)(a+b)$.`, CDS_IDENTITIES[0]),
    check("Factorise a quadratic", r`Factorise $x^2 + 7x + 10$.`, r`$(x + 2)(x + 5)$.`, "Find two numbers that multiply to 10 and add to 7."),
    check("Difference of cubes", r`Factorise $x^3 - 8$.`, r`$(x - 2)(x^2 + 2x + 4)$.`, r`$a^3 - b^3 = (a-b)(a^2 + ab + b^2)$.`, CDS_IDENTITIES[1]),
    check("HCF from primes", r`Find the HCF of $2^3 \times 3$ and $2^2 \times 3^2$.`, r`$2^2 \times 3 = 12$.`, "Take each shared prime at its lowest power.", AFCAT_LCM_HCF[0], after(sharedPrimes(24, 36))),
  ]),
  opener(CDS_SURDS_INDICES, matters(CDS_SURDS_INDICES), [
    check("Prime factors", "Write 72 as powers of primes.", r`$2^3 \times 3^2$.`, "Divide by 2 as long as you can, then by 3.", AFCAT_NUMBER_SYSTEM[2], after(tree(72))),
    check("Open a square", r`Open $(a - b)^2$.`, r`$a^2 - 2ab + b^2$.`, "The middle term is twice the product.", CDS_IDENTITIES[0]),
    check("Adding fractions", r`$\frac23 + \frac14$?`, r`$\frac{11}{12}$.`, r`Same bottom first: $\frac{8}{12} + \frac{3}{12}$.`, undefined, after(bars(split("12 parts", [8, "8"], [3, "3"], [1, ""])))),
    check("Small quadratics", r`Solve $x^2 - x - 6 = 0$.`, r`$x = 3$ or $x = -2$.`, "Find two numbers that multiply to −6 and add to −1. Then change the signs.", CDS_QUADRATIC[0]),
  ]),
  opener(CDS_LOGARITHMS, matters(CDS_LOGARITHMS), [
    check("Multiply powers", r`Write $10^3 \times 10^{-1}$ as a number.`, "100.", r`Add the powers: $3 - 1 = 2$.`, CDS_SURDS_INDICES[1]),
    check("Zero and minus powers", r`What are $5^0$ and $2^{-1}$?`, r`1 and $\frac12$.`, "Power 0 gives 1. A minus power turns the number over.", AFCAT_INDICES[0]),
    check("Prime factors", "Write 24 as powers of primes.", r`$2^3 \times 3$.`, "Divide by 2 as long as you can, then by 3.", AFCAT_NUMBER_SYSTEM[2], after(tree(24))),
    check("Small quadratics", r`Solve $x^2 - 3x - 10 = 0$.`, r`$x = 5$ or $x = -2$.`, "Find two numbers that multiply to −10 and add to −3. Then change the signs.", CDS_QUADRATIC[0]),
    check("Times a decimal", r`$0.301 \times 20$?`, "6.02.", "Multiply by 2, then by 10.", AFCAT_DECIMALS[2]),
  ]),
  opener(CDS_LINEAR_EQUATIONS, matters(CDS_LINEAR_EQUATIONS), [
    check("One unknown", r`Solve $3x - 7 = 11$.`, r`$x = 6$.`, "Add 7 to both sides. Then divide by 3."),
    check("Clear the fractions", r`Solve $\frac x2 + \frac x3 = 10$.`, r`$x = 12$.`, r`Multiply every term by 6: $3x + 2x = 60$.`),
    check("Ratio into parts", "Two numbers are in the ratio 3 : 5. They add to 40. Find them.", "15 and 25.", "8 parts make 40, so one part is 5.", CDS_RATIO[0], after(bars(split("40", [15, "15"], [25, "25"])))),
    check("LCM", "What is the LCM of 4 and 6?", "12.", "The first number in both tables. It is not always the product.", CDS_NUMBER_SYSTEM[5], after(sharedPrimes(4, 6))),
  ]),
  opener(CDS_INEQUALITIES, matters(CDS_INEQUALITIES), [
    check("Which is bigger?", "Which is bigger: −5 or −2?", "−2.", "On the number line, the one further right is bigger.", undefined, after(numberLine(-6, 1, [-5, "−5"], [-2, "−2"], [0, "0"]))),
    check("Powers of a minus number", r`What are $(-3)^2$ and $(-3)^3$?`, "9 and −27.", "An even power gives plus. An odd power keeps the minus.", AFCAT_SQUARES[2]),
    check("Square of a fraction", r`Which is bigger: $\frac12$ or its square?`, r`$\frac12$.`, r`Its square is $\frac14$. Between 0 and 1, squaring makes a number smaller.`, undefined, after(numberLine(-0.2, 1.2, [0, "0"], [0.25, "¼"], [0.5, "½"], [1, "1"]))),
    check("Two roots", r`Solve $x^2 - 9 = 0$.`, r`$x = 3$ or $x = -3$.`, "A square has two roots, one plus and one minus.", CDS_QUADRATIC[0]),
  ]),
  opener(CDS_SEQUENCES, matters(CDS_SEQUENCES), [
    check("The mean of two", "What is the mean of 4 and 10?", "7.", "Add and halve. It sits half way between them.", CDS_AVERAGES[0], after(numberLine(2, 12, [4, "4"], [7, "7"], [10, "10"]))),
    check("Powers first", r`What is $3 \times 2^4$?`, "48.", "Do the power first: 16. Then times 3.", CDS_SURDS_INDICES[1]),
    check("Subtract fractions", r`$\frac12 - \frac13$?`, r`$\frac16$.`, r`Same bottom first: $\frac36 - \frac26$.`),
    check("Sum and product", "Two numbers add to 10 and multiply to 24. Which?", "4 and 6.", "List the pairs that multiply to 24. Pick the one that adds to 10.", CDS_QUADRATIC[0]),
  ]),
  opener(CDS_SETS, matters(CDS_SETS), [
    check("Percent of an amount", "What is 40% of 250?", "100.", r`10% is 25, so 40% is $4 \times 25$.`, CDS_PERCENTAGE[0]),
    check("Count the multiples", "How many numbers from 1 to 100 are in the table of 6?", "16.", r`$100 \div 6$ is 16 and a bit. Keep the whole part.`, AFCAT_NUMBER_SYSTEM[1]),
    check("In both tables", "Which numbers are in the table of 4 and also of 6?", "The table of 12.", "Numbers in both tables are the multiples of the LCM.", AFCAT_LCM_HCF[0], after(sharedPrimes(4, 6))),
    check("Powers of 2", r`What is $2^5$?`, "32.", "2, 4, 8, 16, 32: double each time."),
  ]),
  opener(CDS_CIRCLES, matters(CDS_CIRCLES), [
    check("Right triangles", "A right triangle has longest side 17 and one short side 8. The other short side?", "15.", r`$17^2 - 8^2 = 225 = 15^2$.`, CDS_TRIANGLES[1], after(right(15, 8, 17))),
    check("Two equal sides", "A triangle has two equal sides, with 40° between them. The other two angles?", "70° each.", r`The angles facing equal sides are equal: $140 \div 2$.`, CDS_TRIANGLES[0]),
    check("Radius from the area", r`A circle has area $49\pi$. What is its radius?`, "7.", r`$\pi r^2 = 49\pi$, so $r^2 = 49$.`, CDS_MENSURATION_2D[3]),
    check("Equal products", r`$3 \times x = 4 \times 9$. Find x.`, "12.", r`$36 \div 3$. Or cancel the 3 into the 9 first.`),
  ]),
  opener(CDS_QUADRILATERALS, matters(CDS_QUADRILATERALS), [
    check("Between parallel lines", "Two parallel lines are cut by a third. Two angles are between the lines, on one side of it. One is 65°. The other?", "115°.", "Between the lines and on the same side: they add to 180°.", CDS_LINES_ANGLES[0]),
    check("Right triangles", "A right triangle has short sides 8 and 15. Its longest side?", "17.", r`$8^2 + 15^2 = 289 = 17^2$.`, CDS_TRIANGLES[1], after(right(15, 8, 17))),
    check("Area of a triangle", "A triangle has base 14 and height 6. Find its area.", "42.", "Half of base × height.", CDS_TRIANGLES[5], shape("A triangle with base 14 and height 6.", [[0, 0], [14, 0], [5, 6]], ["14", "", ""], (at) => [line(at(5, 6), at(5, 0), { dashed: true }), words(at(5, 0)[0] + 10, at(5, 2.5)[1], "6", { side: "start", bold: true })])),
    check("Angle in a circle", "An arc makes 100° at the centre. What does it make at the far rim?", "50°.", "The centre gets double the rim.", CDS_CIRCLES[1]),
  ]),
  opener(CDS_HEIGHTS, matters(CDS_HEIGHTS), [
    check("Which ratio?", "You know an angle and the side across. You want the side up. Which ratio joins them?", "tan.", r`$\tan\theta = \text{up} \div \text{across}$. The slant is not used.`, CDS_TRIGONOMETRY[0]),
    check("Angle from a value", r`$\tan\theta = \frac{1}{\sqrt3}$ and $\theta$ is acute. What is $\theta$?`, "30°.", r`tan goes $\frac{1}{\sqrt3}$, 1, $\sqrt3$ at 30°, 45°, 60°.`, CDS_TRIGONOMETRY[1]),
    check("Clear the root", r`Write $\frac{30}{\sqrt3}$ with no root at the bottom.`, r`$10\sqrt3$.`, r`Multiply top and bottom by $\sqrt3$: $\frac{30\sqrt3}{3}$.`, CDS_SURDS_INDICES[2]),
    check("Angles that add to 90°", "tan 20° is the cot of which angle?", "70°.", "tan and cot change places when two angles add to 90°.", CDS_TRIGONOMETRY[2]),
    check("Distance from speed", "A car goes at 5 m/s for one minute. How far?", "300 m.", "Distance is speed × time. Change the minute to 60 seconds first.", CDS_SPEED[0]),
  ]),
  opener(CDS_STATISTICS, matters(CDS_STATISTICS), [
    check("Order decimals", "Put in order, smallest first: 0.5, 0.05, 0.55.", "0.05, 0.5, 0.55.", "Give all the same number of places: 0.50, 0.05, 0.55.", AFCAT_DECIMALS[2]),
    check("Total from a mean", "The mean of 4 numbers is 9. What do they add to?", "36.", "Total is the mean times how many.", CDS_AVERAGES[0], after(bars(split("36", [9, "9"], [9, "9"], [9, "9"], [9, "9"])))),
    check("One unknown", r`Solve $\frac{60 + 5x}{10} = 8$.`, r`$x = 4$.`, r`Multiply by 10 first: $60 + 5x = 80$.`),
    check("Share of a circle", r`What angle is $\frac16$ of a full circle?`, "60°.", r`$360 \div 6$.`, CDS_DATA_INTERPRETATION[0]),
  ]),
  opener(CDS_DATA_INTERPRETATION, matters(CDS_DATA_INTERPRETATION), [
    check("Percent of an amount", "What is 35% of 200?", "70.", "35 for each 100, and there are two hundreds.", CDS_PERCENTAGE[0]),
    check("Fraction to percent", "3 out of 20 is what percent?", "15%.", r`Make the bottom 100: $\frac{3}{20} = \frac{15}{100}$.`, AFCAT_DECIMALS[0]),
    check("Lowest terms", "Write 120 : 180 in lowest terms.", "2 : 3.", "Divide both by 60, their HCF.", CDS_RATIO[0], after(bars(split("120 : 180", [120, "2 parts"], [180, "3 parts"])))),
    check("Mean", "What is the mean of 20, 30 and 70?", "40.", r`Add, then divide by how many: $120 \div 3$.`, CDS_AVERAGES[0]),
  ]),
  opener(CDS_RATIO, matters(CDS_RATIO), [
    check("HCF", "What is the HCF of 24 and 36?", "12.", "The biggest number that divides both. It brings a ratio to lowest terms.", CDS_NUMBER_SYSTEM[5], after(sharedPrimes(24, 36))),
    check("Part of an amount", r`What is $\frac35$ of 40?`, "24.", "One fifth is 8. Take three of them.", AFCAT_DECIMALS[3], after(bars(split("40", [24, "24"], [16, "16"])))),
    check("Square a term", r`What is $(3k)^2$?`, r`$9k^2$.`, "Square the number and the letter."),
    check("One unknown", r`$4x = 3 \times 12$. Find x.`, "9.", r`$36 \div 4$. Or cancel the 4 into the 12 first.`),
  ]),
  opener(CDS_SPEED, matters(CDS_SPEED), [
    check("Minutes to hours", "Write 45 minutes as part of an hour.", r`$\frac34$.`, r`Divide by 60: $\frac{45}{60}$. It is not 0.45.`, AFCAT_SPEED_1),
    check("One goes up, one goes down", r`$x \times y$ stays the same. x becomes 3 times. What happens to y?`, "It becomes one third.", "When a product is fixed, the two change upside down.", CDS_RATIO[2]),
    check("LCM", "What is the LCM of 40 and 60?", "120.", "It is the easy distance to pick when two speeds are given.", CDS_NUMBER_SYSTEM[5], after(sharedPrimes(40, 60))),
    check("Percent as a multiplier", "A speed goes up by 25%. By what do you multiply it?", r`$\frac54$.`, r`100% becomes 125%, and $\frac{125}{100} = \frac54.$`, CDS_PERCENTAGE[1]),
    check("Small quadratics", r`Solve $x^2 + 5x - 50 = 0$. Which root can be a speed?`, "5. The other is −10.", "Find two numbers that multiply to −50 and add to 5. Then change the signs.", CDS_QUADRATIC[0]),
  ]),
  opener(CDS_AVERAGES, matters(CDS_AVERAGES), [
    check("Ratio into parts", "40 students are boys and girls in the ratio 3 : 5. How many of each?", "15 boys and 25 girls.", "8 parts make 40, so one part is 5.", CDS_RATIO[0], after(bars(split("40", [15, "15"], [25, "25"])))),
    check("Plus and minus", r`$-3 + 5 - 7$?`, "−5.", "Add the minus numbers first: −10. Then add 5.", undefined, after(numberLine(-8, 3, [-5, "−5"], [-3, "−3"], [2, "2"]))),
    check("One unknown", r`Solve $5x + 60 = 80$.`, r`$x = 4$.`, "Take 60 from both sides. Then divide by 5."),
    check("Part of an amount", r`What is $\frac38$ of 40?`, "15.", "One eighth is 5. Take three of them.", AFCAT_DECIMALS[3]),
  ]),
  opener(CDS_PERCENTAGE, matters(CDS_PERCENTAGE), [
    check("Fraction to decimal", r`Write $\frac18$ as a decimal.`, "0.125.", r`Half of $\frac14$, which is 0.25.`, AFCAT_DECIMALS[0]),
    check("Equal ratios", "Cost : price = 4 : 5. The cost is ₹80. The price?", "₹100.", "4 parts are 80, so one part is 20.", CDS_RATIO[0], after(bars(split("cost", [4, "₹80"]), split("price", [5, "₹100"])))),
    check("Multiply decimals", r`$1.2 \times 0.9$?`, "1.08.", r`$12 \times 9 = 108$. Two places in all.`, AFCAT_DECIMALS[2]),
    check("Keep the product", r`A length becomes $\frac54$ of itself. The area must stay the same. The breadth?`, r`$\frac45$ of itself.`, "When a product is fixed, the two change upside down.", CDS_RATIO[2]),
  ]),
  opener(CDS_INTEREST, matters(CDS_INTEREST), [
    check("Percent of an amount", "What is 8% of 500?", "40.", "8 for each 100, and there are five hundreds.", CDS_PERCENTAGE[0]),
    check("Two rises", "A number goes up 10%, then 10% again. By what is it multiplied in all?", "1.21.", r`$1.1 \times 1.1$. It is not 1.2.`, CDS_PERCENTAGE[1]),
    check("Which power?", r`$2^n = 32$. What is n?`, "5.", "2, 4, 8, 16, 32: count the steps.", CDS_SURDS_INDICES[1]),
    check("Months to years", "Write 9 months as part of a year.", r`$\frac34$.`, r`Divide by 12: $\frac{9}{12}$.`),
  ]),
  opener(CDS_TIME_WORK, matters(CDS_TIME_WORK), [
    check("Adding fractions", r`$\frac14 + \frac{1}{12}$?`, r`$\frac13$.`, r`Same bottom first: $\frac{3}{12} + \frac{1}{12} = \frac{4}{12}$.`, undefined, after(bars(split("12 parts", [3, "3"], [1, "1"], [8, ""])))),
    check("LCM", "What is the LCM of 6 and 8?", "24.", "It is the easy size of job to pick when two times are given.", CDS_NUMBER_SYSTEM[5], after(sharedPrimes(6, 8))),
    check("Faster means less time", "A and B work at speeds in the ratio 3 : 2. What is the ratio of their times for one job?", "2 : 3.", "The job is fixed, so the ratio turns upside down.", CDS_RATIO[2]),
    check("What is left", r`$\frac25$ of a job is done. How much is left?`, r`$\frac35$.`, r`The whole job is 1, and $1 - \frac25 = \frac35.$`, undefined, after(bars(split("the job", [2, "done"], [3, "left"])))),
  ]),
];
