import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-maths/_data/matrix.generated";
import { meetingLines } from "../algebraFigures";
import { coords, dot, line, note, seg, shape } from "../coordinateFigures";
import { box, circle, figure, numberLine, squares, tree, words } from "../figures";
import { triangle } from "../geometry";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { quarterTurn } from "../trigFigures";
import type { LessonSession } from "../types";
import { check, opener, type Asked } from "../write";
import { AFCAT_INDICES } from "./afcat-indices";
import { CDS_IDENTITIES } from "./cds-identities";
import { CDS_LINEAR_EQUATIONS } from "./cds-linear-equations";
import { CDS_NUMBER_SYSTEM } from "./cds-number-system";
import { CDS_QUADRATIC } from "./cds-quadratic";
import { CDS_TRIGONOMETRY } from "./cds-trigonometry";
import { CET_MATHS_CIRCLE } from "./cet-maths-circle";
import { CET_MATHS_COMPLEX_NUMBERS } from "./cet-maths-complex-numbers";
import { CET_MATHS_CONIC_SECTIONS } from "./cet-maths-conic-sections";
import { CET_MATHS_DETERMINANTS_AND_MATRICES } from "./cet-maths-determinants-and-matrices";
import { CET_MATHS_DIFFERENTIATION } from "./cet-maths-differentiation";
import { CET_MATHS_LIMITS } from "./cet-maths-limits";
import { CET_MATHS_MATHEMATICAL_LOGIC } from "./cet-maths-mathematical-logic";
import { CET_MATHS_PERMUTATIONS_AND_COMBINATIONS } from "./cet-maths-permutations-and-combinations";
import { CET_MATHS_SETS_RELATIONS_AND_FUNCTIONS } from "./cet-maths-sets-relations-and-functions";
import { CET_MATHS_STRAIGHT_LINE } from "./cet-maths-straight-line";
import { CET_MATHS_TRIGONOMETRY_II } from "./cet-maths-trigonometry-ii";
import { cetMatters } from "./cetMatters";
import { NDA_DIFFERENTIATION } from "./nda-differentiation";
import { NDA_INVERSE_TRIG } from "./nda-inverse-trig";
import { NDA_LINES } from "./nda-lines";
import { NDA_LOGARITHMS } from "./nda-logarithms";
import { NDA_SEQUENCES } from "./nda-sequences";
import { NDA_SETS } from "./nda-sets";
import { NDA_TRIGONOMETRY } from "./nda-trigonometry";

const r = String.raw;

/** Circles A and B with what sits in each part written inside, not counts. */
const parts = (alt: string, onlyA: string, both: string, onlyB: string, outside?: string) =>
  figure(alt, 222, box(3, 3, 554, 216), circle(222, 128, 84, { fill: 0, step: 1 }), circle(318, 128, 84, { fill: 1, step: 1 }), words(180, 24, "A", { bold: true }), words(360, 24, "B", { bold: true }), words(180, 128, onlyA, { step: 2 }), words(270, 128, both, { step: 2 }), words(360, 128, onlyB, { step: 2 }), outside ? words(490, 196, outside, { bold: true, step: 2 }) : []);

/** `label` is the homework plan's own name for the type: the daily live test compares the count with it. */
export const ASKED: Record<string, Asked[]> = {
  "Straight Line": [
    { says: "Distance between two parallel lines", papers: 5, session: 3, label: "Distance between two parallel lines" },
    { says: "A line through the meeting point of two others", papers: 4, session: 2, label: "Line through the intersection of two lines with a given intercept condition" },
    { says: "A point divides the piece between the axes", papers: 4, session: 2, label: "Line through a point that divides its intercepted segment in a given ratio (or is its midpoint)" },
    { says: "Line from its distance and direction", papers: 4, session: 3, label: "Equation of a line from the perpendicular distance from the origin and its direction (normal form)" },
  ],
  "Circle": [
    { says: "Two tangents from a point: the area", papers: 5, session: 3, label: "Tangents from an external point: area of quadrilateral PAOB or the region they enclose" },
    { says: "A circle with the same centre as another", papers: 5, session: 1, label: "Circle concentric with a given circle satisfying one more condition" },
    { says: "How two circles lie, and common tangents", papers: 4, session: 3, label: "Relative position of two circles and the number of common tangents" },
    { says: "A point on a circle from its angle", papers: 4, session: 1, label: "Parametric form of a circle and the point for a given parameter" },
  ],
  "Conic Sections": [
    { says: "A tangent of given slope: ellipse, hyperbola", papers: 4, session: 2, label: "Tangent of a given slope to an ellipse or a hyperbola: its equation, its intercepts or the triangle it cuts off with the axes" },
    { says: "Triangle on the latus rectum of a parabola", papers: 4, session: 1, label: "Area of the triangle formed by the vertex and the ends of the latus rectum of the parabola x^2 = 4ay" },
    { says: "The value that makes a line touch", papers: 3, session: 2, label: "Value of the constant for which a given line touches an ellipse or a hyperbola (condition c^2 = a^2m^2 +/- b^2)" },
    { says: "A tangent to a parabola from its slope", papers: 3, session: 2, label: "Tangent to a parabola with a given slope (y = mx + a/m)" },
  ],
  "Limits": [
    { says: "Standard limits with powers, logs, sin, tan", papers: 10, session: 3, label: "Product or quotient of standard limits (a^x - 1)/x, log(1 + x)/x, sin x/x, tan x/x" },
    { says: "Limits built from 1 − cos", papers: 10, session: 2, label: "Limits at 0 built from 1 - cos ax, including nested cosines" },
    { says: "Join three pieces: find a and b", papers: 10, session: 4, label: "Find a and b making a function with three pieces (two joining points) continuous" },
    { says: "A top with powers that factorises", papers: 10, session: 3, label: "Exponential numerator that factorises as (a^x - 1)(b^x - 1) or a square" },
  ],
  "Differentiation": [
    { says: "One inverse trig expression against another", papers: 10, session: 5, label: "Derivative of one inverse-trig expression with respect to another, simplified by a substitution" },
    { says: "A trig ratio of an inverse trig value", papers: 10, session: 4, label: "Derivative of a trig function of an inverse-trig function (convert to algebra first)" },
    { says: "dy/dx at a point when y is mixed with x", papers: 9, session: 3, label: "Value of dy/dx at a given point of an implicitly defined curve" },
    { says: "A power with x in it: take logs", papers: 9, session: 2, label: "Derivative of a variable power f(x)^g(x) by taking logarithms" },
  ],
  "Mathematical Logic": [
    { says: "Simplify a statement by the laws", papers: 19, session: 3, label: "Simplify a statement pattern to an equivalent one using the laws of logic" },
    { says: "The whole is false: find p, q, r", papers: 14, session: 1, label: "Truth values of p, q, r when a given compound statement is false" },
    { says: "One truth value known: find the others", papers: 14, session: 1, label: "Given that a compound statement is false or true, find the truth value of other statements" },
    { says: "Statements made of maths facts", papers: 9, session: 1, label: "Truth value of compound statements made of mathematical facts" },
  ],
  "Determinants and Matrices": [
    { says: "The inverse from an equation in A", papers: 11, session: 4, label: "Express A^-1 in terms of A using a quadratic equation A^2 + pA + qI = O" },
    { says: "Solve AX = B", papers: 8, session: 3, label: "Solve AX = B by the matrix method" },
    { says: "Missing entries of A or its inverse", papers: 8, session: 3, label: "Find unknown entries of A or A^-1 when both are given, using A A^-1 = I" },
    { says: "Inverse of a 2 by 2 matrix", papers: 6, session: 2, label: "Inverse of a 2x2 matrix" },
  ],
};

const matters = (sessions: LessonSession[]) => cetMatters({ rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS }, sessions, ASKED[sessions[0].chapter]);

/** Ten minutes before session 1. The checks are skills from other chapters. */
export const OPENERS: LessonSession[] = [
  opener(CET_MATHS_STRAIGHT_LINE, matters(CET_MATHS_STRAIGHT_LINE), [
    check("Values at 60°", r`What are $\sin 60^\circ$ and $\cos 60^\circ$?`, r`$\frac{\sqrt3}{2}$ and $\frac12$.`, r`Half an equal triangle of side 2 has sides 1, $\sqrt3$ and 2.`, CDS_TRIGONOMETRY[1], after(quarterTurn(60, ["√3/2", "1/2", "60°"]))),
    check("Cut a segment in a ratio", "A is (0, 0) and B is (10, 5). Which point P has AP : PB = 2 : 3?", "(4, 2).", "P is 2 parts out of 5 of the way from A: take two fifths of each number.", NDA_LINES[0], after(coords("A segment from (0, 0) to (10, 5) with the point (4, 2) two fifths of the way.", { x: [-1, 12], y: [-1, 7] }, seg([0, 0], [10, 5]), [dot(0, 0, "A"), dot(10, 5, "B")], dot(4, 2, "P (4, 2)")))),
    check("Two answers from a modulus", r`Solve $|k - 2| = 7$.`, r`$k = 9$ or $k = -5$.`, "The inside can be 7 or −7, so there are two answers.", undefined, after(numberLine(-8, 12, [-5, "−5"], [2, "2"], [9, "9"]))),
    check("Tan of a sum", r`$\tan A = 2$. What is $\tan(A + 45^\circ)$?`, r`$-3$.`, r`$\tan(A+B) = \frac{\tan A + \tan B}{1 - \tan A \tan B}$, and $\tan 45^\circ = 1$.`, CET_MATHS_TRIGONOMETRY_II[0]),
  ]),
  opener(CET_MATHS_CIRCLE, matters(CET_MATHS_CIRCLE), [
    check("Middle of a segment", "What is the mid-point of (2, 1) and (8, 5)?", "(5, 3).", "Average the x numbers, then average the y numbers.", NDA_LINES[0], after(coords("A segment from (2, 1) to (8, 5) with its mid-point (5, 3).", { x: [-1, 10], y: [-1, 7] }, seg([2, 1], [8, 5]), [dot(2, 1, "(2, 1)"), dot(8, 5, "(8, 5)")], dot(5, 3, "(5, 3)")))),
    check("Where two lines meet", r`Solve $x + y = 7$ and $2x - y = 2$.`, r`$x = 3$, $y = 4$.`, "Add the two equations: y drops out and 3x = 9.", CDS_LINEAR_EQUATIONS[0], after(meetingLines([1, 1, 7], [2, -1, 2], { from: -1, to: 8 }))),
    check("A line from slope and point", "Write the line with slope 3 through (1, 2).", r`$y = 3x - 1$.`, r`$y - y_1 = m(x - x_1)$, here $y - 2 = 3(x - 1)$.`, NDA_LINES[1]),
    check("An angle past 90°", r`What are $\cos 120^\circ$ and $\sin 120^\circ$?`, r`$-\frac12$ and $\frac{\sqrt3}{2}$.`, "Use 180° − 120° = 60°. In the second quarter cos is minus and sin is plus.", NDA_TRIGONOMETRY[0], after(coords("A radius at 120 degrees: it points left and up.", { x: [-3, 3], y: [-1, 3] }, seg([0, 0], [-1.25, 2.165]), dot(-1.25, 2.165, "120°")))),
  ]),
  opener(CET_MATHS_CONIC_SECTIONS, matters(CET_MATHS_CONIC_SECTIONS), [
    check("Root of a fraction", r`What is $\sqrt{1 - \frac{16}{25}}$?`, r`$\frac35$.`, r`Take away first: $\frac{9}{25}$. Then take the root of the top and the bottom.`),
    check("Read slope and cut", r`Write $2x + 3y = 12$ as $y = mx + c$. What are m and c?`, r`$m = -\frac23$, $c = 4$.`, "Leave y alone on one side. m sits with x, and c is where the line cuts the y-axis.", NDA_LINES[1], after(graph("The line 2x + 3y = 12 cutting the y-axis at 4 and the x-axis at 6.", { from: -1, to: 8, low: -1, high: 6, curves: [{ f: (x) => (12 - 2 * x) / 3 }], dots: [[0, 4, "(0, 4)"], [6, 0, "(6, 0)"]] }))),
    check("Area of a triangle", "Find the area of the triangle with corners (1, 2), (9, 2) and (4, 6).", "16.", "The first two points give a level base, 8 long. The height is 6 − 2 = 4. Half of 8 × 4.", NDA_LINES[5], coords("A triangle with a level base from (1, 2) to (9, 2) and its top corner at (4, 6).", { x: [-1, 12], y: [-1, 8] }, shape([[1, 2], [9, 2], [4, 6]]), [note(1, 1, "(1, 2)"), note(9, 1, "(9, 2)"), note(4, 7, "(4, 6)")])),
    check("Slope of a curve with y²", r`$y^2 = 8x$. Find $\frac{dy}{dx}$.`, r`$\frac4y$.`, r`Differentiate both sides by x: $2y\,\frac{dy}{dx} = 8$.`, NDA_DIFFERENTIATION[1]),
  ]),
  opener(CET_MATHS_LIMITS, matters(CET_MATHS_LIMITS), [
    check("Difference of cubes", r`Factorise $x^3 - 27$.`, r`$(x - 3)(x^2 + 3x + 9)$.`, r`$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.`, CDS_IDENTITIES[1]),
    check("Sum of 1 to n", "What is 1 + 2 + 3 + … + 40?", "820.", r`The sum of 1 to n is $\frac{n(n+1)}{2}$. Here it is $\frac{40 \times 41}{2}$.`, NDA_SEQUENCES[4]),
    check("A sum in the power", r`Write $2^{x+3}$ as a number times $2^x$.`, r`$8 \cdot 2^x$.`, "Powers of the same base: adding powers means multiplying.", AFCAT_INDICES[0]),
    check("Radians to degrees", r`How many degrees is $\frac{\pi}{4}$, and what is $\tan$ of it?`, "45°, and tan 45° = 1.", r`$\pi$ radians is $180^\circ$, so divide 180 by 4. In a 45° triangle the two short sides are equal.`, CDS_TRIGONOMETRY[0], after(quarterTurn(45, ["1/√2", "1/√2", "45°"]))),
  ]),
  opener(CET_MATHS_DIFFERENTIATION, matters(CET_MATHS_DIFFERENTIATION), [
    check("One function inside another", r`$f(x) = 2x + 1$ and $g(x) = x^2$. Find $f(g(3))$.`, "19.", r`Work from the inside: $g(3) = 9$, then $f(9) = 19$.`, CET_MATHS_SETS_RELATIONS_AND_FUNCTIONS[2]),
    check("A root as a power", r`Write $\frac{1}{\sqrt x}$ as a power of x.`, r`$x^{-\frac12}$.`, "A square root is the power half. Moving it to the top turns the sign of the power.", AFCAT_INDICES[1]),
    check("Undo a log", r`Write $e^{\log 5x}$ in a simpler way. Here log means the natural log.`, r`$5x$.`, r`$\log a$ is the power of e that gives a. So e to the power $\log a$ is a again.`, NDA_LOGARITHMS[0]),
    check("An angle from its tan", r`What is $\tan^{-1} 1$, in radians?`, r`$\frac{\pi}{4}$.`, r`It is the angle between $-\frac{\pi}{2}$ and $\frac{\pi}{2}$ whose tan is 1.`, NDA_INVERSE_TRIG[0], after(triangle(45, ["1", "1", "√2"], "π/4"))),
    check("Half angle form", r`Write $1 + \cos\theta$ using $\frac{\theta}{2}$.`, r`$2\cos^2\frac{\theta}{2}$.`, r`It is $\cos 2A = 2\cos^2 A - 1$ with $A = \frac{\theta}{2}$.`, CET_MATHS_TRIGONOMETRY_II[1]),
  ]),
  opener(CET_MATHS_MATHEMATICAL_LOGIC, matters(CET_MATHS_MATHEMATICAL_LOGIC), [
    check("In both, or in either", "A = {2, 4, 6} and B = {3, 6}. Which numbers are in A and B? In A or B?", "Both: 6. Either: 2, 3, 4, 6.", "“And” means in both sets. “Or” means in at least one set.", NDA_SETS[1], after(parts("Circles A and B: 2 and 4 only in A, 6 in both, 3 only in B.", "2, 4", "6", "3"))),
    check("Outside a union", "x is not in A ∪ B. What do we know about x?", "It is outside A and also outside B.", "Taking the complement swaps union and intersection.", NDA_SETS[1], after(parts("Circles A and B with x outside both of them.", "", "", "", "x"))),
    check("Count the answer sheets", "3 questions, each answered yes or no. How many different answer sheets are possible?", "8.", r`Two choices each, multiplied: $2 \times 2 \times 2$.`, CET_MATHS_PERMUTATIONS_AND_COMBINATIONS[0], after(squares({ across: ["Yes", "No"], down: ["YY", "YN", "NY", "NN"] }))),
    check("Is it prime?", "Is 51 a prime number?", "No: 51 = 3 × 17.", "Try 2, 3, 5 and 7. The digits of 51 add to 6, so 3 divides it.", CDS_NUMBER_SYSTEM[2], after(tree(51))),
  ]),
  opener(CET_MATHS_DETERMINANTS_AND_MATRICES, matters(CET_MATHS_DETERMINANTS_AND_MATRICES), [
    check("Signs in a take away", r`Work out $3 \times (-4) - 2 \times (-5)$.`, r`$-2$.`, r`$-12 - (-10) = -12 + 10$. Two minus signs side by side make a plus.`, undefined, after(numberLine(-16, 4, [-12, "−12"], [-2, "−2"], [0, "0"]))),
    check("Two equations", r`Solve $2x + y = 7$ and $x - y = 2$.`, r`$x = 3$, $y = 1$.`, "Add them to lose y: 3x = 9. Then put x back.", CDS_LINEAR_EQUATIONS[0], after(meetingLines([2, 1, 7], [1, -1, 2], { from: -1, to: 6 }))),
    check("A quadratic by factors", r`Solve $x^2 - 4x - 5 = 0$.`, r`$x = 5$ or $x = -1$.`, "Find two numbers that multiply to −5 and add to −4.", CDS_QUADRATIC[0], after(numberLine(-4, 8, [-1, "−1"], [5, "5"]))),
    check("sec and tan", r`What is $1 + \tan^2\theta$?`, r`$\sec^2\theta$.`, r`Divide $\sin^2\theta + \cos^2\theta = 1$ by $\cos^2\theta$.`, CDS_TRIGONOMETRY[3]),
    check("Powers of i", r`What are $i^2$ and $i^4$?`, r`$-1$ and 1.`, r`$i^2 = -1$, so $i^4 = (-1)^2$. The values repeat every four powers.`, CET_MATHS_COMPLEX_NUMBERS[0]),
  ]),
];
