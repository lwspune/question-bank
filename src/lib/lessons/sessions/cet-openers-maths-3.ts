import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-maths/_data/matrix.generated";
import { shadedLine } from "../algebraFigures";
import { coords, dot, line, note, seg } from "../coordinateFigures";
import { rightAngle, words } from "../figures";
import { cone, shape, solids, triangle } from "../geometry";
import { written } from "../matrixFigures";
import { bars, split, withAnswer as after } from "../pictures";
import type { LessonSession } from "../types";
import { check, opener, type Asked } from "../write";
import { AFCAT_RATIO } from "./afcat-ratio";
import { CDS_IDENTITIES } from "./cds-identities";
import { CDS_INEQUALITIES } from "./cds-inequalities";
import { CDS_LINEAR_EQUATIONS } from "./cds-linear-equations";
import { CDS_MENSURATION_3D } from "./cds-mensuration-3d";
import { CDS_QUADRATIC } from "./cds-quadratic";
import { CDS_TRIANGLES } from "./cds-triangles";
import { CDS_TRIGONOMETRY } from "./cds-trigonometry";
import { CET_MATHS_APPLICATIONS_OF_DERIVATIVE } from "./cet-maths-applications-of-derivative";
import { CET_MATHS_DETERMINANTS_AND_MATRICES } from "./cet-maths-determinants-and-matrices";
import { CET_MATHS_DIFFERENTIATION } from "./cet-maths-differentiation";
import { CET_MATHS_LINE_AND_PLANE } from "./cet-maths-line-and-plane";
import { CET_MATHS_LINEAR_PROGRAMMING } from "./cet-maths-linear-programming";
import { CET_MATHS_PAIR_OF_STRAIGHT_LINES } from "./cet-maths-pair-of-straight-lines";
import { CET_MATHS_QUADRATIC_EQUATIONS } from "./cet-maths-quadratic-equations";
import { CET_MATHS_STRAIGHT_LINE } from "./cet-maths-straight-line";
import { CET_MATHS_TRIGONOMETRIC_FUNCTIONS } from "./cet-maths-trigonometric-functions";
import { CET_MATHS_TRIGONOMETRY_II } from "./cet-maths-trigonometry-ii";
import { CET_MATHS_VECTORS } from "./cet-maths-vectors";
import { cetMatters } from "./cetMatters";
import { NDA_DIFFERENTIATION } from "./nda-differentiation";
import { NDA_TRIGONOMETRY } from "./nda-trigonometry";

const r = String.raw;
const table = { rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS };

/** `label` is the homework plan's own name for the type: the daily live test compares the count with it. */
export const ASKED: Record<string, Asked[]> = {
  "Trigonometric Functions": [
    { says: "Several inverse tan values added into one angle", papers: 14, session: 4, label: "Add several inverse-trig values of numbers into one angle (tan^-1 addition formula)" },
    { says: "sin or cos of two inverse values, added or subtracted", papers: 12, session: 4, label: "Trig ratio of a sum or difference of two inverse-trig values" },
    { says: "Angles in A.P.: find a side, angle or area", papers: 9, session: 6, label: "Angles in A.P. (B = 60 degrees): find a side, angle or area" },
    { says: "Three sides given: area or half angle", papers: 8, session: 7, label: "Sides given: find the area or a half-angle ratio using s and Heron's formula" },
  ],
  "Pair of Straight Lines": [
    { says: "Slopes of the two lines in a given ratio", papers: 10, session: 1, label: "Slopes of a homogeneous pair in a given ratio (use the sum and product of slopes)" },
    { says: "Two lines at a given angle to a line", papers: 5, session: 2, label: "Joint equation of the lines through the origin making a given angle with a given line" },
    { says: "Where the two lines meet", papers: 5, session: 3, label: "Point of intersection of the lines represented by a second-degree equation" },
    { says: "The acute angle between the two lines", papers: 5, session: 2, label: "Acute angle between the lines represented by a second-degree equation" },
  ],
  "Vectors": [
    { says: "A vector in a plane and at 90° to another", papers: 15, session: 7, label: "Vector coplanar with two given vectors and perpendicular to (or with a given projection on) a third" },
    { says: "An angle from a vector triple product", papers: 12, session: 6, label: "Angle between vectors from an equation in a vector triple product such as a x (b x c) = k(b + c)" },
    { says: "Box product of mixtures of a, b, c", papers: 11, session: 7, label: "Scalar triple product of combinations of a, b, c as a multiple of [a b c]" },
    { says: "Find c from its dot, distance and angle", papers: 10, session: 6, label: "Vector c with conditions on a.c, |c - a| and the angle between c and a x b" },
  ],
  "Line and Plane": [
    { says: "Two lines meet: find the unknown", papers: 13, session: 4, label: "Two lines intersect: find the unknown" },
    { says: "A line lies in a plane: find the unknowns", papers: 10, session: 6, label: "Line lies in a plane: find the unknowns in the line or the plane" },
    { says: "A plane through where two planes meet", papers: 9, session: 6, label: "Plane through the line of intersection of two planes satisfying one more condition" },
    { says: "Shortest distance between two skew lines", papers: 8, session: 3, label: "Shortest distance between two skew lines" },
  ],
  "Linear Programming": [
    { says: "Which inequations give the shaded region", papers: 12, session: 1, label: "Which system of inequations a shaded region represents" },
    { says: "The largest value of Z", papers: 10, session: 2, label: "Maximum value of an objective function under given constraints (corner-point method)" },
    { says: "One best point, many or none", papers: 9, session: 2, label: "Does the LPP have a unique optimum, infinitely many optima or none" },
    { says: "Which graph shows the solution", papers: 8, session: 1, label: "Which graph or region shows the solution set of given inequations" },
  ],
  "Applications of Derivative": [
    { says: "Constants when Rolle's theorem holds", papers: 9, session: 4, label: "Find the constants in a function given that Rolle's theorem holds" },
    { says: "The value of c in Lagrange's theorem", papers: 9, session: 4, label: "Value of c in Lagrange's mean value theorem for a given function on an interval" },
    { says: "A sphere or balloon growing: rates", papers: 8, session: 3, label: "Sphere or balloon: link the rates of its radius, surface area and volume" },
    { says: "The value of c in Rolle's theorem", papers: 8, session: 4, label: "Value of c in Rolle's theorem for a given function" },
  ],
};

const matters = (sessions: LessonSession[]) => cetMatters(table, sessions, ASKED[sessions[0].chapter]);

/** Ten minutes before session 1. The checks are skills from other chapters; each names the session that teaches it. */
export const OPENERS: LessonSession[] = [
  opener(CET_MATHS_TRIGONOMETRIC_FUNCTIONS, matters(CET_MATHS_TRIGONOMETRIC_FUNCTIONS), [
    check("Degrees to radians", r`Write $150^\circ$ in radians.`, r`$\frac{5\pi}{6}$.`, r`$180^\circ$ is $\pi$. So multiply the degrees by $\frac{\pi}{180}$.`, CDS_TRIGONOMETRY[0]),
    check("Signs in the quarters", r`$\sin\theta < 0$ and $\tan\theta > 0$. Which quarter is θ in?`, "The third.", "First quarter all plus, then only sin, then only tan, then only cos.", NDA_TRIGONOMETRY[0], after(coords("A spoke in the third quarter, down and to the left.", { x: [-4, 4], y: [-3, 3] }, seg([0, 0], [-2.4, -1.8]), dot(-2.4, -1.8, "θ")))),
    check("Values to know", r`What is $\tan 60^\circ \times \cos 30^\circ$?`, r`$\frac32$.`, r`$\sqrt3 \times \frac{\sqrt3}{2}$. Learn the values at 30°, 45° and 60°.`, CDS_TRIGONOMETRY[1], after(triangle(60, ["1", "√3", "2"]))),
    check("Double angle", r`What is $2\sin 15^\circ\cos 15^\circ$?`, r`$\frac12$.`, r`$2\sin A\cos A = \sin 2A$. Here that is $\sin 30^\circ$.`, CET_MATHS_TRIGONOMETRY_II[1]),
    check("Share in a ratio", r`$a : b : c = 2 : 3 : 4$ and $a + b + c = 18$. Find c.`, "8.", "There are 9 equal parts, so one part is 2. Take 4 parts.", AFCAT_RATIO[3], after(bars(split("18", [4, "a"], [6, "b"], [8, "c = 8"])))),
  ]),
  opener(CET_MATHS_PAIR_OF_STRAIGHT_LINES, matters(CET_MATHS_PAIR_OF_STRAIGHT_LINES), [
    check("Slope from the angle", r`A line makes $60^\circ$ with the positive x-axis. What is its slope?`, r`$\sqrt3$.`, r`The slope is $\tan\theta$, the angle taken anticlockwise from the x-axis.`, CET_MATHS_STRAIGHT_LINE[0]),
    check("Sum and product of roots", r`The roots of $3t^2 - 12t + k = 0$ multiply to 2. Find k, and their sum.`, "k = 6, sum 4.", r`For $at^2 + bt + c = 0$ the sum is $-\frac ba$ and the product is $\frac ca$.`, CET_MATHS_QUADRATIC_EQUATIONS[0]),
    check("A line at right angles", r`What is the slope of a line at right angles to $3x - 4y = 1$?`, r`$-\frac43$.`, r`The line has slope $\frac34$. Turn it over and change the sign.`, CET_MATHS_STRAIGHT_LINE[0]),
    check("Where two lines meet", r`Where do $x + 2y = 8$ and $x - y = 2$ meet?`, "(4, 2).", "Take one equation from the other: 3y = 6.", CET_MATHS_STRAIGHT_LINE[1], after(coords("The two lines meeting at (4, 2).", { x: [-1, 8], y: [-1, 6] }, line(1, 2, -8), line(1, -1, -2), dot(4, 2), note(5.6, 2, "(4, 2)")))),
    check("A perfect square", r`Write $4x^2 + 12xy + 9y^2$ as one square.`, r`$(2x + 3y)^2$.`, r`Look for two squares and twice their product: $a^2 + 2ab + b^2$.`, CDS_IDENTITIES[0]),
  ]),
  opener(CET_MATHS_VECTORS, matters(CET_MATHS_VECTORS), [
    check("A 3 by 3 determinant", r`Find $\begin{vmatrix}1&0&2\\0&3&0\\4&0&5\end{vmatrix}$.`, "−9.", "Open along row 2. Signs there go − + −, so the 3 gets a plus: 3 × (5 − 8).", CET_MATHS_DETERMINANTS_AND_MATRICES[0], written("a 3 by 3 determinant", { m: [[1, 0, 2], [0, 3, 0], [4, 0, 5]], bars: true })),
    check("An angle from its cosine", r`$\cos\theta = -\frac{\sqrt3}{2}$ and $0^\circ \le \theta \le 180^\circ$. Find θ.`, r`$150^\circ$.`, r`A minus cosine means more than $90^\circ$: take $180^\circ - 30^\circ$.`, CET_MATHS_TRIGONOMETRIC_FUNCTIONS[2]),
    check("Two unknowns", r`$x + y = 7$ and $2x - y = 2$. Find x and y.`, "x = 3, y = 4.", "Add the two equations to lose y: 3x = 9.", CDS_LINEAR_EQUATIONS[0]),
    check("Area from two sides", r`Two sides of a triangle are 8 and 3, with $30^\circ$ between them. Find the area.`, "6.", r`Area $= \frac12 ab\sin C$, and $\sin 30^\circ = \frac12$.`, CET_MATHS_TRIGONOMETRIC_FUNCTIONS[6], shape("A triangle with sides 8 and 3 and 30 degrees between them.", [[0, 0], [8, 0], [2.6, 1.5]], ["8", "", "3"], (at) => [words(...at(1.7, 0.3), "30°")])),
    check("Sine from cosine", r`$\cos\theta = -\frac45$ and $0^\circ \le \theta \le 180^\circ$. Find $\sin\theta$.`, r`$\frac35$.`, r`$\sin^2\theta = 1 - \cos^2\theta$. From $0^\circ$ to $180^\circ$ the sine is never minus.`, NDA_TRIGONOMETRY[0]),
  ]),
  opener(CET_MATHS_LINE_AND_PLANE, matters(CET_MATHS_LINE_AND_PLANE), [
    check("A cross product", r`Find $(\hat i + \hat j + \hat k)\times(\hat i - \hat j)$.`, r`$\hat i + \hat j - 2\hat k$.`, r`Write a 3 by 3 determinant: $\hat i, \hat j, \hat k$ on top, then the two vectors.`, CET_MATHS_VECTORS[3]),
    check("A determinant that is zero", r`Find k: $\begin{vmatrix}1&2&3\\0&1&4\\1&3&k\end{vmatrix} = 0$.`, "k = 7.", "Open along the first column: (k − 12) + (8 − 3) = 0.", CET_MATHS_DETERMINANTS_AND_MATRICES[0]),
    check("Midpoint in space", "Find the midpoint of (1, 3, 5) and (5, 1, −1).", "(3, 2, 2).", "Take the average of each coordinate.", CET_MATHS_VECTORS[0]),
    check("Two unknowns", r`$2a - b = 4$ and $a + b = 5$. Find a and b.`, "a = 3, b = 2.", "Add the two equations to lose b: 3a = 9.", CDS_LINEAR_EQUATIONS[0]),
    check("One ratio to another", r`$\sin\theta = \frac{5}{13}$ and θ is acute. Find $\cos\theta$.`, r`$\frac{12}{13}$.`, "Draw the right triangle. 5, 12, 13 fit together.", CDS_TRIGONOMETRY[0], after(triangle(22.6, ["12", "5", "13"], "θ"))),
  ]),
  opener(CET_MATHS_LINEAR_PROGRAMMING, matters(CET_MATHS_LINEAR_PROGRAMMING), [
    check("Where two lines meet", r`Solve $2x + y = 10$ and $x + 3y = 15$.`, "x = 3, y = 4.", "Double the second: 2x + 6y = 30. Take away the first: 5y = 20.", CET_MATHS_STRAIGHT_LINE[1], after(coords("The two lines meeting at (3, 4).", { x: [-1, 8], y: [-1, 8] }, line(2, 1, -10), line(1, 3, -15), dot(3, 4, "(3, 4)")))),
    check("Divide by a minus", r`Solve $-3x \ge 12$.`, r`$x \le -4$.`, "Dividing by a negative number turns the sign round.", CDS_INEQUALITIES[0], after(shadedLine(-8, 2, [[-Infinity, -4, "open", "closed"]], [[-4, "−4"], [0, "0"]]))),
    check("Parallel or not", r`Which line is parallel to $2x + 3y = 7$: $4x + 6y = 1$ or $3x + 2y = 7$?`, r`$4x + 6y = 1$.`, r`Parallel lines have the same slope. Here both have slope $-\frac23$.`, CET_MATHS_STRAIGHT_LINE[0]),
    check("Words to a rule", "Pens cost ₹5 and books ₹20. You can spend at most ₹100 on x pens and y books. Write this.", r`$5x + 20y \le 100$.`, r`"At most" means $\le$. "At least" means $\ge$. The cost is price times number, added up.`),
  ]),
  opener(CET_MATHS_APPLICATIONS_OF_DERIVATIVE, matters(CET_MATHS_APPLICATIONS_OF_DERIVATIVE), [
    check("Product rule", r`Differentiate $x\,e^x$.`, r`$e^x(x + 1)$.`, r`$(uv)' = u'v + uv'$: one factor at a time, then add.`, NDA_DIFFERENTIATION[0]),
    check("Chain rule", r`$y = \sqrt{x^2 + 9}$. Find $\frac{dy}{dx}$ at $x = 4$.`, r`$\frac45$.`, r`Outside first, then inside: $\frac{1}{2\sqrt{x^2+9}} \times 2x$.`, CET_MATHS_DIFFERENTIATION[0]),
    check("Volume of a cone", "A cone has radius 3 and height 4. Find its volume.", r`$12\pi$.`, r`$V = \frac13\pi r^2 h$. Here $\frac13 \times \pi \times 9 \times 4$.`, CDS_MENSURATION_3D[2], solids(cone(3, 4, ["r = 3", "4"]))),
    check("The third side", "A 13 m ladder has its foot 5 m from a wall. How high up does it reach?", "12 m.", r`Pythagoras: $13^2 - 5^2 = 144$. The ladder is the longest side.`, CDS_TRIANGLES[1], shape("A ladder of 13 against a wall, its foot 5 from the wall.", [[0, 0], [5, 0], [0, 12]], ["5", "13", "?"], (at) => [rightAngle(at(0, 0), at(5, 0), at(0, 12))])),
    check("Roots of a quadratic", r`Solve $x^2 - x - 12 = 0$.`, r`$x = 4$ or $x = -3$.`, "Find two numbers that multiply to −12 and add to −1.", CDS_QUADRATIC[0]),
  ]),
];
