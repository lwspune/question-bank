import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-maths/_data/matrix.generated";
import { parabola, shadedLine } from "../algebraFigures";
import { coords, dot, note, ring, seg } from "../coordinateFigures";
import { areas, columns, cuboid, numberLine, squareCut } from "../figures";
import { triangle } from "../geometry";
import { graph } from "../graphFigures";
import { withAnswer } from "../pictures";
import type { LessonSession } from "../types";
import { check, opener, type Asked } from "../write";
import { AFCAT_NUMBER_SYSTEM } from "./afcat-number-system";
import { CDS_AVERAGES } from "./cds-averages";
import { CDS_IDENTITIES } from "./cds-identities";
import { CDS_INEQUALITIES } from "./cds-inequalities";
import { CDS_LOGARITHMS } from "./cds-logarithms";
import { CDS_POLYNOMIALS } from "./cds-polynomials";
import { CDS_QUADRATIC } from "./cds-quadratic";
import { CDS_SURDS_INDICES } from "./cds-surds-indices";
import { CDS_TRIGONOMETRY } from "./cds-trigonometry";
import { CET_MATHS_COMPLEX_NUMBERS } from "./cet-maths-complex-numbers";
import { CET_MATHS_MEASURES_OF_DISPERSION } from "./cet-maths-measures-of-dispersion";
import { CET_MATHS_PERMUTATIONS_AND_COMBINATIONS } from "./cet-maths-permutations-and-combinations";
import { CET_MATHS_QUADRATIC_EQUATIONS } from "./cet-maths-quadratic-equations";
import { CET_MATHS_SEQUENCES_AND_SERIES } from "./cet-maths-sequences-and-series";
import { CET_MATHS_SETS_RELATIONS_AND_FUNCTIONS } from "./cet-maths-sets-relations-and-functions";
import { CET_MATHS_TRIGONOMETRY_II } from "./cet-maths-trigonometry-ii";
import { cetMatters } from "./cetMatters";
import { NDA_CIRCLES } from "./nda-circles";
import { NDA_LINES } from "./nda-lines";
import { NDA_TRIGONOMETRY } from "./nda-trigonometry";

const r = String.raw;
const matters = (sessions: LessonSession[]) => cetMatters({ rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS }, sessions, ASKED[sessions[0].chapter]);
/** The point of the circle of radius 1 at an angle, with its arm from the centre. */
const turned = (deg: number) => {
  const p: [number, number] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
  return coords(`A circle of radius 1 with an arm turned ${deg} degrees from the positive x axis.`, { x: [-1.3, 1.3], y: [-1.2, 1.2] }, ring(0, 0, 1), [seg([0, 0], p), dot(p[0], p[1], `${deg}°`)], seg(p, [p[0], 0], { dashed: true }));
};

/** `label` is the homework plan's own name for the type: the daily live test compares the count with it. */
export const ASKED: Record<string, Asked[]> = {
  "Trigonometry - II": [
    { says: "Ratios of 18°, 36° and angles near them", papers: 4, session: 3, label: "Values of trigonometric ratios of 18, 36 and related angles" },
    { says: "Squares of two cosines when A + B is fixed", papers: 3, session: 3, label: "cos^2 A + cos^2 B +/- cos A cos B when A + B is fixed" },
  ],
  "Sets, Relations and Functions": [
    { says: "Domain of a function with square roots", papers: 6, session: 1, label: "Domain of a function made of square roots" },
    { says: "Domain when two powers add to a fixed number", papers: 5, session: 1, label: "Domain of the function defined by 2^x + 2^y = 2 (or e^x + e^y = e)" },
    { says: "Equations with the greatest integer [x]", papers: 5, session: 2, label: "Equations in the greatest integer function" },
    { says: "A function of a function at one point", papers: 4, session: 3, label: "Value of a composite function at a given point" },
  ],
  "Complex Numbers": [
    { says: "High powers of the cube root of unity ω", papers: 6, session: 3, label: "Reduce high powers of omega (cube root of unity) using omega^3 = 1" },
    { says: "Points equally far from two given points", papers: 4, session: 2, label: "Locus |z - z1| = |z - z2| is a straight line (perpendicular bisector)" },
    { says: "The angle (argument) of a complex number", papers: 4, session: 3, label: "Argument of a complex number (often a quotient)" },
    { says: "Powers of i and sums of them", papers: 4, session: 1, label: "Simplify powers and sums of powers of i" },
  ],
  "Sequences and Series": [
    { says: "Money that doubles at a steady rate", papers: 3, session: 1, label: "Money compounded continuously doubles in 6 years: amount after 33 years" },
  ],
  "Permutations and Combinations": [
    { says: "Teams with at least or at most so many", papers: 6, session: 3, label: "Selections with at least or at most conditions (split into cases)" },
    { says: "Letters or people kept to certain places", papers: 4, session: 1, label: "Arrangements with some letters or people restricted to particular places" },
    { says: "Diagonals and triangles of a polygon", papers: 4, session: 3, label: "Polygon: number of diagonals or triangles formed by its vertices" },
    { says: "Numbers from digits, inside a given range", papers: 4, session: 1, label: "Counting numbers in a given range formed from given digits" },
  ],
  "Measures of Dispersion": [
    { says: "Every value multiplied by or increased by a number", papers: 6, session: 1, label: "New mean or variance when every observation is multiplied by, or increased by, a constant" },
    { says: "Find the missing values from mean and variance", papers: 5, session: 1, label: "Find the missing observations from the given mean and variance" },
    { says: "Variance of the first n natural or even numbers", papers: 4, session: 1, label: "Variance of the first n natural numbers or the first n even numbers" },
  ],
};

/** Ten minutes before session 1. The checks are skills from other chapters; each names the session that teaches it. */
export const OPENERS: LessonSession[] = [
  opener(CET_MATHS_TRIGONOMETRY_II, matters(CET_MATHS_TRIGONOMETRY_II), [
    check("Angles past 90°", r`What is $\cos 120^\circ$?`, r`$-\dfrac12$.`, "120° is 180° − 60°. In the second quarter cos is negative, so cos 120° = − cos 60°.", NDA_TRIGONOMETRY[0], withAnswer(turned(120))),
    check("tan and sec", r`$\tan\theta = 3$. What is $\sec^2\theta$?`, "10.", r`$\sec^2\theta = 1 + \tan^2\theta$, so $1 + 9 = 10$.`, NDA_TRIGONOMETRY[1], triangle((Math.atan(3) * 180) / Math.PI, ["1", "3", ""], "θ")),
    check("Angles that add to 90°", r`$\sin 25^\circ$ is the cosine of which angle?`, r`$65^\circ$.`, r`$\sin\theta = \cos(90^\circ - \theta)$. The two angles add to 90°.`, CDS_TRIGONOMETRY[2], triangle(25, ["", "", "1"])),
    check("Radians to degrees", r`How many degrees is $\dfrac{3\pi}{5}$ radians?`, r`$108^\circ$.`, r`$\pi$ radians is 180°. So $\dfrac{3\pi}{5}$ is $3 \times 36^\circ$.`, CDS_TRIGONOMETRY[0]),
    check("Square of a sum", r`$a + b = 7$ and $ab = 10$. Find $a^2 + b^2$.`, "29.", r`$a^2 + b^2 = (a+b)^2 - 2ab = 49 - 20$.`, CDS_IDENTITIES[0], withAnswer(squareCut(5, 2, "sum"))),
  ]),
  opener(CET_MATHS_SETS_RELATIONS_AND_FUNCTIONS, matters(CET_MATHS_SETS_RELATIONS_AND_FUNCTIONS), [
    check("Two inequalities at once", r`Which $x$ fit $-3 \le 2x - 1 \le 5$?`, r`$-1 \le x \le 3$.`, "Do the same to all three parts: add 1, then halve. A negative multiplier turns the signs.", CDS_INEQUALITIES[0], withAnswer(shadedLine(-4, 6, [[-1, 3, "closed", "closed"]]))),
    check("Factorise a quadratic", r`Factorise $x^2 - x - 12$.`, r`$(x - 4)(x + 3)$.`, "Find two numbers that multiply to −12 and add to −1: −4 and 3.", CDS_QUADRATIC[0]),
    check("Equal roots", r`For which $k$ does $x^2 + kx + 9 = 0$ have equal roots?`, r`$k = 6$ or $k = -6$.`, r`Equal roots need $b^2 - 4ac = 0$. Here $k^2 = 36$.`, CDS_QUADRATIC[3], withAnswer(parabola(1, 6, 9, { from: -6, to: 0 }))),
    check("Powers of 2 are positive", r`Can $2^x$ ever be 0 or negative?`, "No. It is positive for every x.", r`$2^{-3} = \dfrac18$: small, but still above 0.`, CDS_SURDS_INDICES[4], withAnswer(graph("The curve y = 2 to the power x, always above the x axis.", { from: -3, to: 3, low: -1, high: 8, curves: [{ f: (x) => 2 ** x }], across: [[-2, "−2"], [2, "2"]], up: [[4, "4"]] }))),
  ]),
  opener(CET_MATHS_COMPLEX_NUMBERS, matters(CET_MATHS_COMPLEX_NUMBERS), [
    check("A root in the bottom", r`Remove the root from the bottom of $\dfrac{1}{\sqrt3 - 1}$.`, r`$\dfrac{\sqrt3 + 1}{2}$.`, r`Multiply top and bottom by $\sqrt3 + 1$. The bottom becomes $3 - 1 = 2$.`, CDS_SURDS_INDICES[2]),
    check("Distance between two points", r`How far is $(1, 2)$ from $(4, 6)$?`, "5.", "Across 3 and up 4. Square both, add, then take the root.", NDA_LINES[0], coords("The points (1, 2) and (4, 6) joined by a line.", { x: [0, 6], y: [0, 7] }, [dot(1, 2, "(1, 2)"), dot(4, 6, "(4, 6)")], seg([1, 2], [4, 6]))),
    check("An angle from its tan", r`$\theta$ is acute and $\tan\theta = \sqrt3$. What is $\theta$?`, r`$60^\circ$, or $\dfrac{\pi}{3}$.`, r`$\tan 30^\circ = \dfrac{1}{\sqrt3}$, $\tan 45^\circ = 1$, $\tan 60^\circ = \sqrt3$.`, CDS_TRIGONOMETRY[1], triangle(60, ["1", "√3", ""], "θ")),
    check("Circle from its equation", r`Centre and radius of $(x-1)^2 + (y+2)^2 = 16$?`, r`Centre $(1, -2)$, radius 4.`, r`$(x-a)^2 + (y-b)^2 = r^2$ has centre $(a, b)$. Watch the signs.`, NDA_CIRCLES[0], withAnswer(coords("A circle with centre (1, −2) and radius 4.", { x: [-4, 6], y: [-7, 3] }, ring(1, -2, 4), dot(1, -2), note(3, -3, "(1, −2)")))),
    check("Signs past 90°", r`What is $\sin 210^\circ$?`, r`$-\dfrac12$.`, "210° is 180° + 30°. In the third quarter sin is negative.", NDA_TRIGONOMETRY[0], withAnswer(turned(210))),
  ]),
  opener(CET_MATHS_QUADRATIC_EQUATIONS, matters(CET_MATHS_QUADRATIC_EQUATIONS), [
    check("A pair of surds", r`What is $(3 + \sqrt2)(3 - \sqrt2)$?`, "7.", r`$(a+b)(a-b) = a^2 - b^2$, so $9 - 2$. The root goes.`, CDS_SURDS_INDICES[2]),
    check("Value of a polynomial", r`$f(x) = x^3 - 2x + 3$. Find $f(-1)$.`, "4.", "Put −1 in place of x: −1 + 2 + 3. An odd power of −1 stays negative.", CDS_POLYNOMIALS[1]),
    check("Multiply a conjugate pair", r`What is $(1 + 2i)(1 - 2i)$?`, "5.", r`$(a+ib)(a-ib) = a^2 + b^2$, because $i^2 = -1$.`, CET_MATHS_COMPLEX_NUMBERS[0], coords("The points 1 + 2i and 1 − 2i, mirror images in the real axis.", { x: [-1, 3], y: [-3, 3] }, [dot(1, 2, "1 + 2i"), dot(1, -2, "1 − 2i")], seg([1, 2], [1, -2], { dashed: true }))),
    check("Square of a difference", r`Expand $(x - 4)^2$.`, r`$x^2 - 8x + 16$.`, r`$(a-b)^2 = a^2 - 2ab + b^2$. Do not lose the middle term.`, CDS_IDENTITIES[0]),
    check("Differentiate a power", r`Differentiate $x^3 + 5x$.`, r`$3x^2 + 5$.`, "Bring the power down and take one off. So x³ gives 3x², and 5x gives 5.", undefined, withAnswer(graph("The curve y = x³ + 5x, climbing all the way.", { from: -2, to: 2, low: -18, high: 18, curves: [{ f: (x) => x ** 3 + 5 * x }], across: [[-1, "−1"], [1, "1"]], up: [[12, "12"]] }))),
  ]),
  opener(CET_MATHS_SEQUENCES_AND_SERIES, matters(CET_MATHS_SEQUENCES_AND_SERIES), [
    check("Adding logs", r`What is $\log_{10} 2 + \log_{10} 50$?`, "2.", r`$\log a + \log b = \log ab$, and $\log_{10} 100 = 2$.`, CDS_LOGARITHMS[0]),
    check("A fraction as a power", r`What is $8^{2/3}$?`, "4.", "Take the cube root first, then square: 2² = 4.", CDS_SURDS_INDICES[1], withAnswer(cuboid(2, 2, 2, ["2", "2", "2"]))),
    check("One minus cos squared", r`Simplify $\dfrac{\sin^2 x}{1 - \cos x}$, where $\cos x \ne 1$.`, r`$1 + \cos x$.`, r`$\sin^2 x = 1 - \cos^2 x = (1 - \cos x)(1 + \cos x)$. Then cancel.`, NDA_TRIGONOMETRY[1]),
    check("Add two sine formulas", r`Add $\sin(A+B)$ and $\sin(A-B)$.`, r`$2\sin A\cos B$.`, r`The two $\cos A\sin B$ terms cancel.`, CET_MATHS_TRIGONOMETRY_II[2]),
    check("Adding two reciprocals", r`Write $\dfrac1a + \dfrac1c$ as one fraction.`, r`$\dfrac{a+c}{ac}$.`, r`Use $ac$ as the common bottom: $\dfrac{c}{ac} + \dfrac{a}{ac}$.`, CDS_IDENTITIES[4]),
  ]),
  opener(CET_MATHS_PERMUTATIONS_AND_COMBINATIONS, matters(CET_MATHS_PERMUTATIONS_AND_COMBINATIONS), [
    check("Count the multiples", "How many multiples of 5 are there from 20 to 60, both counted?", "9.", r`$20 = 5 \times 4$ and $60 = 5 \times 12$. So there are $12 - 4 + 1$.`, AFCAT_NUMBER_SYSTEM[1], numberLine(15, 65, [20, "20"], [60, "60"])),
    check("Find n from a product", r`$n(n-1) = 42$ and $n$ is positive. Find $n$.`, r`$n = 7$.`, "Look for two numbers next to each other with product 42: 7 × 6.", CDS_QUADRATIC[0]),
    check("At least", "A team of 5 has at least 3 girls. How many girls can it have?", "3, 4 or 5.", "At least 3 means 3 or more. At most 3 means 3 or fewer.", undefined, withAnswer(numberLine(0, 5, [3, "3"], [4, "4"], [5, "5"]))),
    check("Cancel a long product", r`What is $\dfrac{10 \times 9 \times 8 \times 7}{8 \times 7}$?`, "90.", "Cancel the matching numbers at top and bottom first. Then multiply what is left."),
  ]),
  opener(CET_MATHS_MEASURES_OF_DISPERSION, matters(CET_MATHS_MEASURES_OF_DISPERSION), [
    check("Total from the mean", "Six numbers have mean 9. A seventh number, 16, joins them. What is the new mean?", "10.", "Total = mean × count. Here 54 + 16 = 70, shared among 7.", CDS_AVERAGES[0], columns(["six numbers", [[54, "6 × 9"]]], ["seventh", [[16, "16"]]])),
    check("Sum of squares", r`What is $1^2 + 2^2 + \cdots + 10^2$?`, "385.", r`$\dfrac{n(n+1)(2n+1)}{6}$ with $n = 10$.`, CET_MATHS_SEQUENCES_AND_SERIES[0]),
    check("Two numbers from sum and product", "Two numbers have sum 9 and product 20. Which are they?", "4 and 5.", r`They are the roots of $x^2 - 9x + 20 = 0$.`, CET_MATHS_QUADRATIC_EQUATIONS[0], withAnswer(areas([["product 20", 5, 4, "5", "4"]], "true shape"))),
    check("Open a square", r`Expand $(x - 5)^2$.`, r`$x^2 - 10x + 25$.`, "Square the first, take twice the product, add the square of the last.", CDS_IDENTITIES[0]),
    check("Two square roots", r`$p^2 = \dfrac14$. What can $p$ be?`, r`$\dfrac12$ or $-\dfrac12$.`, "A square loses the sign, so take both. A length or a spread takes the positive one."),
  ]),
];
