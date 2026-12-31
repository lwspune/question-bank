import { EXAM_MATRIX, EXAM_MATRIX_PAPERS } from "@/app/guide/nda-maths/_data/trends";
import { meetingLines, parabola, shadedLine } from "../algebraFigures";
import { chapterHistory, historyChart, historyPoints } from "../chapterHistory";
import { angleAt, columns, line, numberLine, rightAngle, squares, tree, venn, words } from "../figures";
import { shape } from "../geometry";
import { graph } from "../graphFigures";
import { product, written } from "../matrixFigures";
import { bars, split, withAnswer as after } from "../pictures";
import { quarterTurn } from "../trigFigures";
import type { LessonSession } from "../types";
import { check, idea, opener, type Asked } from "../write";
import { AFCAT_DECIMALS } from "./afcat-decimals";
import { AFCAT_INDICES } from "./afcat-indices";
import { CDS_IDENTITIES } from "./cds-identities";
import { CDS_INEQUALITIES } from "./cds-inequalities";
import { CDS_LINEAR_EQUATIONS } from "./cds-linear-equations";
import { CDS_LINES_ANGLES } from "./cds-lines-angles";
import { CDS_MENSURATION_2D } from "./cds-mensuration-2d";
import { CDS_NUMBER_SYSTEM } from "./cds-number-system";
import { CDS_POLYNOMIALS } from "./cds-polynomials";
import { CDS_QUADRATIC } from "./cds-quadratic";
import { CDS_RATIO } from "./cds-ratio";
import { CDS_SURDS_INDICES } from "./cds-surds-indices";
import { CDS_TRIANGLES } from "./cds-triangles";
import { CDS_TRIGONOMETRY } from "./cds-trigonometry";
import { NDA_THREE_D } from "./nda-3d";
import { NDA_AREAS } from "./nda-areas";
import { NDA_BINARY } from "./nda-binary";
import { NDA_BINOMIAL_DIST } from "./nda-binomial-dist";
import { NDA_BINOMIAL_THEOREM } from "./nda-binomial-theorem";
import { NDA_CIRCLES } from "./nda-circles";
import { NDA_COMPLEX } from "./nda-complex";
import { NDA_CONICS } from "./nda-conics";
import { NDA_DEFINITE } from "./nda-definite";
import { NDA_DERIVATIVES } from "./nda-derivatives";
import { NDA_DIFF_EQUATIONS } from "./nda-diff-equations";
import { NDA_DIFFERENTIATION } from "./nda-differentiation";
import { NDA_FUNCTIONS } from "./nda-functions";
import { NDA_HEIGHTS } from "./nda-heights";
import { NDA_INDEFINITE } from "./nda-indefinite";
import { NDA_INEQUALITIES } from "./nda-inequalities";
import { NDA_INVERSE_TRIG } from "./nda-inverse-trig";
import { NDA_LIMITS } from "./nda-limits";
import { NDA_LINES } from "./nda-lines";
import { NDA_LOGARITHMS } from "./nda-logarithms";
import { NDA_MATRICES } from "./nda-matrices";
import { NDA_PERMUTATION } from "./nda-permutation";
import { NDA_PROBABILITY } from "./nda-probability";
import { NDA_QUADRATIC } from "./nda-quadratic";
import { NDA_SEQUENCES } from "./nda-sequences";
import { NDA_SETS } from "./nda-sets";
import { NDA_STATISTICS } from "./nda-statistics";
import { NDA_TRIANGLE } from "./nda-triangle";
import { NDA_TRIG_EQUATIONS } from "./nda-trig-equations";
import { NDA_TRIGONOMETRY } from "./nda-trigonometry";
import { NDA_VECTORS } from "./nda-vectors";

const r = String.raw;
/** An NDA Maths paper has 120 questions. */
const PAPER = 120;
/** A right triangle, true to its sides. */
const right = (across: number, up: number, slant: number) =>
  shape(`A right triangle with short sides ${across} and ${up} and longest side ${slant}.`, [[0, 0], [across, 0], [across, up]], [`${across}`, `${up}`, `${slant}`], (at) => [rightAngle(at(across, 0), at(0, 0), at(across, up))]);
const matters = (sessions: LessonSession[]) => {
  const h = chapterHistory(EXAM_MATRIX, EXAM_MATRIX_PAPERS, sessions[0].chapter);
  return [
    idea("Why this chapter matters", undefined, historyPoints(h, PAPER), historyChart(h)),
    idea("What it keeps asking", undefined, NDA_ASKED[sessions[0].chapter].map((a) => `${a.says}: in ${a.papers} papers. Session ${a.session}.`)),
  ];
};

/** `label` is the homework plan's own name for the type: the daily live test compares the count with it. */
export const NDA_ASKED: Record<string, Asked[]> = {
  "Matrices & Determinants": [
    { says: "Which products exist, and their order", papers: 8, session: 1, label: "Order of a matrix product and when AB, BA exist" },
    { says: "Determinant of a product, a power or a multiple", papers: 6, session: 6, label: "Determinant of a product, power, transpose or scalar multiple from given determinants" },
    { says: "Determinant of the adjoint", papers: 5, session: 8, label: "Determinant of the adjoint (|adj A| = |A|^(n-1)) with scalar multiples" },
    { says: "A determinant after row or column moves", papers: 5, session: 5, label: "Transformed determinant in terms of the original (row and column operations)" },
  ],
  "Probability": [
    { says: "The cause, when the result is known", papers: 7, session: 9, label: "Bayes theorem: probability of a cause (machine, coin, design, manager, knowing) given the observed outcome" },
    { says: "“Or”, “not” and “only” from given chances", papers: 7, session: 5, label: "Given P(A), P(B), P(A and B): probability of an event built from complements" },
    { says: "At least one of them solves it", papers: 6, session: 8, label: "Independent solvers or candidates: probability at least one succeeds (or find a missing probability)" },
    { says: "Two dice and their sum", papers: 6, session: 2, label: "Two dice: probability the sum satisfies a condition" },
  ],
  "Statistics": [
    { says: "Spread after every value is changed the same way", papers: 6, session: 7, label: "New variance or SD after every observation is shifted and/or scaled (Y = aX + b)" },
    { says: "Variance from a sum and a sum of squares", papers: 5, session: 6, label: "Variance, SD or CV from the sum and sum of squares" },
    { says: "Mean deviation of a list", papers: 4, session: 6, label: "Mean deviation about the mean of an ungrouped list" },
    { says: "The angle of a pie chart sector", papers: 4, session: 5, label: "Central angle of a sector in a pie chart" },
  ],
  "Trigonometric Identities": [
    { says: "Angles in a ratio, find the sides", papers: 4, session: 7, label: "Angles of a triangle in a given ratio: find the ratio of the sides (sine rule)" },
    { says: "tan and cot added", papers: 4, session: 5, label: "Sums of tan and cot of an angle using tan x + cot x = 2 cosec 2x" },
    { says: "One ratio and its quadrant given", papers: 4, session: 1, label: "One ratio and the quadrant given: evaluate an expression in the other ratios" },
    { says: "Sums of sines over sums of cosines", papers: 4, session: 7, label: "(sin A +- sin B)/(cos A + cos B) by sum-to-product" },
  ],
  "Functions": [
    { says: "Odd, even or neither", papers: 5, session: 5, label: "Is the function odd, even or neither" },
    { says: "fog = gof for two straight lines", papers: 4, session: 3, label: "Commuting linear functions: fog = gof gives a condition or the unknown coefficient" },
    { says: "Is this rule a function?", papers: 4, session: 1, label: "Decide whether a given relation or rule is a function" },
    { says: "An equation with f(x) and f(1/x)", papers: 4, session: 6, label: "Solve a f(x) + b f(1/x) = g(x) (or f(1-x)) for f" },
  ],
  "Lines": [
    { says: "Angle between two lines", papers: 8, session: 3, label: "Angle between two given lines (tan formula)" },
    { says: "Distance between two parallel lines", papers: 4, session: 4, label: "Distance between two parallel lines" },
    { says: "A line through the meeting point of two others", papers: 4, session: 5, label: "Line through intersection of two lines satisfying one more condition" },
    { says: "Fourth corner of a parallelogram", papers: 3, session: 1, label: "Three consecutive vertices of a parallelogram given: find the fourth vertex" },
  ],
  "Vectors": [
    { says: "Three vectors in one plane", papers: 3, session: 6, label: "Value of a parameter making three vectors coplanar (scalar triple product zero)" },
    { says: "Moment of a force", papers: 3, session: 5, label: "Moment of a force about a point: r x F" },
    { says: "A vector at right angles to two others", papers: 3, session: 5, label: "Vector perpendicular to two given vectors via their cross product" },
    { says: "Projection of one vector on another", papers: 3, session: 4, label: "Scalar projection of a on b = a.b/|b|" },
  ],
  "3D Geometry": [
    { says: "Centre and radius of a sphere", papers: 6, session: 6, label: "Read the centre and radius from a sphere's general equation (or the reverse)" },
    { says: "Direction cosines of a line or a normal", papers: 5, session: 2, label: "Direction cosines from a line's equation or a plane's normal, then evaluate an expression" },
    { says: "Angle between two lines", papers: 4, session: 3, label: "Angle between two lines from their direction ratios or symmetric equations (or an unknown ratio from the angle)" },
    { says: "Distance of a point from a plane", papers: 4, session: 4, label: "Perpendicular distance of a point from a plane" },
  ],
  "Sequence & Series": [
    { says: "A term from the formula for the sum", papers: 7, session: 1, label: "A term or the common difference from the formula for S_n (T_n = S_n - S_(n-1))" },
    { says: "Sums of different numbers of terms", papers: 6, session: 2, label: "Relation between sums of an AP for different numbers of terms" },
    { says: "Turn an HP into an AP", papers: 5, session: 4, label: "Show expressions are in HP via reciprocals in AP" },
    { says: "Logs of a GP make an AP", papers: 5, session: 5, label: "Logarithms (or exponents) of a GP are in AP" },
  ],
  "Differentiation": [
    { says: "One function with respect to another", papers: 5, session: 3, label: "Derivative of one function with respect to another function" },
    { says: "Simplify an inverse ratio, then differentiate", papers: 4, session: 4, label: "Simplify an inverse-trig expression, then differentiate" },
    { says: "A power with x in it: take logs", papers: 3, session: 2, label: "Logarithmic differentiation of a variable power like (x^x)^x" },
    { says: "Is there a derivative at the corner?", papers: 3, session: 5, label: "Does the derivative of an absolute-value function exist at its corner" },
  ],
  "Limits & Continuity": [
    { says: "Find the constants that join the pieces", papers: 5, session: 5, label: "Constants in a piecewise function found by matching left and right limits at the joins" },
    { says: "A modulus function at its corner", papers: 5, session: 6, label: "Continuity and differentiability of a modulus function at its corner" },
    { says: "Limits of powers over powers", papers: 4, session: 1, label: "Power-ratio limit (x^m - a^m)/(x^n - a^n) as x -> a" },
    { says: "Left and right limits with [x] and |x|", papers: 4, session: 4, label: "One-sided limits at a point of a function built from [x] and |x|" },
  ],
  "Permutation & Combination": [
    { says: "Two equal combinations: find n", papers: 4, session: 4, label: "C(n, a) = C(n, b) so a + b = n: solve for the unknown" },
    { says: "Numbers from digits, divisible by 4, 6 or 10", papers: 4, session: 2, label: "Count numbers from given digits (no repetition) divisible by 4, 6 or 10" },
    { says: "Numbers from digits, above or below a limit", papers: 4, session: 1, label: "Count numbers from given digits (no repetition) lying above or below a given bound" },
    { says: "Words with the vowels in fixed places", papers: 4, session: 3, label: "Arrange letters of a word with vowels restricted to given positions" },
  ],
  "Application of Derivatives": [
    { says: "Rising or falling on an interval?", papers: 7, session: 1, label: "Is a given function increasing or decreasing on a given interval" },
    { says: "Where does it rise, where does it fall?", papers: 5, session: 1, label: "Intervals where a given function is increasing or decreasing (sign of f')" },
    { says: "Greatest value of a sin x + b cos x", papers: 3, session: 3, label: "Maximum of a sin x + b cos x (+ c)" },
    { says: "Greatest area from a fixed perimeter", papers: 3, session: 4, label: "Maximum product (area) when the sum (perimeter) is fixed" },
  ],
  "Complex Numbers": [
    { says: "Modulus of an expression", papers: 5, session: 2, label: "Modulus of a given complex expression" },
    { says: "Powers of the cube root of 1", papers: 4, session: 4, label: "Sum of equal powers of omega and omega^2 (or of the roots of x^2 +- x + 1 = 0)" },
    { says: "Argument or polar form", papers: 4, session: 3, label: "Principal argument or polar form of a given complex number or quotient" },
    { says: "Powers of i in a row", papers: 4, session: 1, label: "Sum of consecutive powers of i" },
  ],
  "Sets & Relations": [
    { says: "Set expressions from their parts", papers: 6, session: 2, label: "Simplify set expressions using the parts A-B, B-A and A intersect B" },
    { says: "Test a relation given by an equation", papers: 4, session: 4, label: "Reflexive, symmetric, transitive for a relation on N given by an equation in x and y" },
    { says: "Empty, finite, infinite or equal sets", papers: 4, session: 1, label: "Classify a set as empty, finite, infinite, equal or equivalent" },
    { says: "Number of subsets", papers: 3, session: 1, label: "Number of subsets or proper subsets of a set: 2^n" },
  ],
  "Definite Integration": [
    { says: "Odd functions from −a to a", papers: 6, session: 4, label: "Symmetric interval: odd part integrates to 0 (int from -a to a of f = int from 0 to a of f(x)+f(-x))" },
    { says: "Greatest integer: split at the jumps", papers: 5, session: 3, label: "Integral of a greatest-integer function: split at the jumps" },
    { says: "Swap x with a − x and add", papers: 4, session: 5, label: "King's property: f(x)/(f(x)+f(a-x)) type integrals equal half the interval" },
    { says: "Modulus: split where the sign changes", papers: 4, session: 2, label: "Integral of an absolute value: split where the inside changes sign" },
  ],
  "Differential Equations": [
    { says: "Order and degree", papers: 6, session: 1, label: "Order and degree of an ODE that is a polynomial in its derivatives" },
    { says: "Remove two constants", papers: 5, session: 2, label: "Two-constant sine, cosine or exponential family: form the second-order ODE" },
    { says: "Degree when there is a root or a fraction power", papers: 5, session: 1, label: "Degree when a derivative carries a fractional power, a root or an integral: clear it first" },
    { says: "A log or cos of dy/dx", papers: 5, session: 3, label: "ln (or cos) of dy/dx given: invert, then separate" },
  ],
  "Quadratic Equations": [
    { says: "Equations with a modulus", papers: 4, session: 4, label: "Solve or count the real roots of an equation with a modulus (|x| or |f(x)|)" },
    { says: "The roots differ by a given number", papers: 4, session: 2, label: "Roots differ by a given amount: use (a-b)^2 = (a+b)^2 - 4ab to find the parameter" },
    { says: "Coefficients add to zero, so 1 is a root", papers: 4, session: 3, label: "Coefficients add to zero so 1 is a root: other root or equal-roots condition (AP, GP, HP)" },
    { says: "When are the roots real?", papers: 3, session: 1, label: "Range of a parameter for which a quadratic has real roots" },
  ],
  "Binomial Theorem": [
    { says: "How many terms after simplifying", papers: 6, session: 1, label: "Number of terms after simplifying a product or power to a single binomial" },
    { says: "One term is given, find the unknown", papers: 3, session: 2, label: "Given the value of a specific term, find the unknown" },
    { says: "The greatest coefficient", papers: 3, session: 2, label: "Which term has the greatest binomial coefficient" },
    { says: "The whole part of (a + √b)ⁿ", papers: 3, session: 3, label: "Integer and fractional part of (a + root b)^n using the conjugate" },
  ],
  "Properties of Triangle": [
    { says: "Angles in a ratio, find the sides", papers: 4, session: 1, label: "Angles of a triangle in a given ratio: find the ratio of the sides (sine rule)" },
    { says: "cos 2A + cos 2B + cos 2C in a triangle", papers: 3, session: 3, label: "Condition on cos 2A + cos 2B + cos 2C (or cos^2 sum) in a triangle and a right angle" },
    { says: "Three sides given, find the largest angle", papers: 2, session: 2, label: "Sides give a 120 degree angle by the cosine rule: largest angle and sum of the acute angles" },
    { says: "tan of half an angle from the sides", papers: 2, session: 2, label: "Half-angle tangents in terms of s, the sides and the area" },
  ],
  "Indefinite Integration": [
    { says: "Powers with x in the exponent", papers: 3, session: 1, label: "Integral of a^x after rewriting e^(x ln a) (or (ke)^x) as a power" },
    { says: "e to the power of a log", papers: 3, session: 1, label: "Simplify e^(ln f(x)) to f(x) before integrating" },
    { says: "1 over an expression in aˣ", papers: 3, session: 2, label: "dx over an expression in a^x: multiply by a^(-x) and substitute" },
    { says: "1 over x(xⁿ + 1)", papers: 3, session: 2, label: "Integral of dx / (x(x^n + 1)): multiply by x^(n-1) and substitute" },
  ],
  "Conics": [
    { says: "The two focal distances add to 2a", papers: 4, session: 2, label: "Sum of focal distances of a point on an ellipse equals the major axis 2a" },
    { says: "Distance between the foci", papers: 3, session: 4, label: "Distance between the foci of a given ellipse or hyperbola" },
    { says: "Build the ellipse from its facts", papers: 3, session: 3, label: "Equation of an ellipse from given foci, vertices, eccentricity or latus rectum" },
    { says: "Name the conic from its equation", papers: 3, session: 4, label: "Identify which conic a given second-degree equation represents" },
  ],
  "Inverse Trigonometry": [
    { says: "sin⁻¹x + cos⁻¹x is 90°", papers: 4, session: 3, label: "Equation in sin^-1 x and cos^-1 x: use sin^-1 x + cos^-1 x = pi/2" },
    { says: "Two inverse values added", papers: 4, session: 2, label: "Evaluate a sum of two inverse-trig values as a standard angle" },
    { says: "tan⁻¹a + tan⁻¹b = 45°", papers: 3, session: 2, label: "Solve tan^-1 a + tan^-1 b = pi/4 for an unknown" },
    { says: "Turn an inverse value into a right triangle", papers: 3, session: 1, label: "Trig function of an inverse-trig value via a right triangle" },
  ],
  "Trigonometric Equations": [
    { says: "How many answers in an interval", papers: 5, session: 1, label: "Reduce to one basic trig equation, then count its solutions in an interval" },
    { says: "The roots of a quadratic are ratios", papers: 4, session: 2, label: "Roots of a quadratic are trig values: use sum and product of roots" },
    { says: "sin 2θ = cos 3θ", papers: 2, session: 1, label: "sin 2theta = cos 3theta with theta acute: find sin theta (theta = 18 degrees)" },
    { says: "A log with sin x or cos x as its base", papers: 2, session: 2, label: "Logarithm with base sin x or cos x: solve the equation" },
  ],
  "Binomial Distribution": [
    { says: "Mean and variance given, find a chance", papers: 6, session: 2, label: "Find a binomial probability from a given mean and variance" },
    { says: "At least or at most so many", papers: 5, session: 1, label: "Probability of at least or at most r successes in n trials" },
    { says: "Exactly so many", papers: 4, session: 1, label: "Probability of exactly r successes in n trials" },
    { says: "Find p from two equal or linked chances", papers: 3, session: 2, label: "Find p from a relation between P(X = r) values" },
  ],
  "Circles": [
    { says: "The ends of a diameter are given", papers: 3, session: 1, label: "Diameter form of a circle: (x-x1)(x-x2)+(y-y1)(y-y2)=0 and its centre or diameter ends" },
    { says: "A circle that touches both axes", papers: 3, session: 2, label: "Circle touching both coordinate axes: centre (k,k), radius k" },
    { says: "A circle through three points", papers: 3, session: 1, label: "Circle through three given points: its equation, centre or radius" },
    { says: "Centre and radius from the equation", papers: 2, session: 1, label: "Centre and radius from the general equation of a circle" },
  ],
  "Applications of Integration": [
    { says: "Area between two curves", papers: 5, session: 2, label: "Area between two curves: find where they meet, integrate top minus bottom" },
    { says: "Area shut in by straight lines or |x|", papers: 5, session: 1, label: "Area of a region bounded by straight lines or absolute-value conditions (a polygon)" },
    { says: "Area with part of a circle", papers: 3, session: 2, label: "Area involving part of a circle (semicircle, sector, segment)" },
    { says: "A parabola cut by a vertical line", papers: 2, session: 2, label: "Area between a parabola and a vertical line (latus rectum) or the parameter from that area" },
  ],
  "Logarithms": [
    { says: "Work out an expression with logs", papers: 3, session: 1, label: "Evaluate a numeric expression of logarithms using the power and base rules" },
    { says: "1 over logs added up, with n = k!", papers: 2, session: 1, label: "If n = k!, find 1/log_2 n + 1/log_3 n + ... + 1/log_k n" },
    { says: "An equation with x and a log of it", papers: 2, session: 2, label: "Solve x + log_b(1 + a^x) = x log_b 5 + log_b c for x" },
    { says: "Least value of a log", papers: 2, session: 2, label: "Minimum value of log10(x^2 + 2x + 11)" },
  ],
  "Height & Distance": [
    { says: "One angle, one right triangle", papers: 4, session: 1, label: "One right triangle: a height or distance from a single angle of elevation, depression or a shadow" },
    { says: "Seen from the top and from the foot", papers: 3, session: 2, label: "Elevations or depressions seen from the top and the foot of a second object: find a height" },
    { says: "The shadow grows as the sun goes down", papers: 2, session: 1, label: "Shadow grows by x as the sun's elevation falls from 60 degrees" },
    { says: "A flag on top of a tower", papers: 2, session: 1, label: "Flagstaff on a tower or pillar: angles to its bottom and top from a point on the ground" },
  ],
  "Binary Numbers": [
    { says: "Find the missing digits", papers: 2, session: 1, label: "Find missing binary digits so that a binary sum is correct" },
    { says: "Divide in binary", papers: 2, session: 1, label: "Divide one binary number by another (quotient, remainder)" },
    { says: "Add in binary", papers: 2, session: 1, label: "Add binary numbers and give the sum" },
    { says: "Decimal to binary", papers: 2, session: 1, label: "Convert a decimal number to binary" },
  ],
  "Linear Inequalities": [
    { says: "The common region of several lines", papers: 3, session: 1, label: "Common region of a system of linear inequalities in two variables" },
    { says: "Where a quadratic is plus or minus", papers: 2, session: 1, label: "Sign of a quadratic between or outside its roots" },
  ],
};

/** Ten minutes before session 1. The checks are skills from other chapters; each names the session that teaches it. */
export const NDA_OPENERS: LessonSession[] = [
  opener(NDA_SETS, matters(NDA_SETS), [
    check("Powers of 2", r`What is $2^5$?`, "32.", "2, 4, 8, 16, 32. A list of on-or-off choices doubles each time.", CDS_SURDS_INDICES[1]),
    check("Multiples of two numbers", "Which numbers up to 40 are multiples of both 4 and 6?", "12, 24 and 36.", "A multiple of both is a multiple of the LCM, which is 12.", CDS_NUMBER_SYSTEM[5], after(numberLine(0, 40, [12, "12"], [24, "24"], [36, "36"]))),
    check("Solve by factors", r`Solve $x^2 - 7x + 12 = 0$.`, r`$x = 3$ or $x = 4$.`, "Find two numbers that multiply to 12 and add to 7.", CDS_QUADRATIC[0]),
    check("Kinds of numbers", r`Which of these is not a natural number: 1, 7, 0, 20?`, "0.", "Natural numbers start from 1. Whole numbers start from 0."),
  ]),
  opener(NDA_FUNCTIONS, matters(NDA_FUNCTIONS), [
    check("Put in a value", r`$y = x^2 - 3x$. Find y when $x = -2$.`, "10.", r`Put the value in brackets: $(-2)^2 - 3(-2) = 4 + 6$.`),
    check("Make x the subject", r`$y = 2x - 5$. Write x in terms of y.`, r`$x = \frac{y + 5}{2}$.`, "Undo the last step first: add 5, then divide by 2.", CDS_LINEAR_EQUATIONS[0]),
    check("Which x are allowed?", r`For which x is $x - 3 \ge 0$?`, r`$x \ge 3$.`, "A square root needs zero or more inside it.", CDS_INEQUALITIES[0], after(shadedLine(0, 8, [[3, Infinity, "closed", "open"]], [[3, "3"]]))),
    check("Pairs", "A = {1, 2, 3} and B = {a, b}. How many pairs (one from A, one from B)?", "6.", r`Each of the 3 goes with each of the 2: $3 \times 2$.`, NDA_SETS[3], after(squares({ across: ["1", "2", "3"], down: ["a", "b"] }))),
  ]),
  opener(NDA_QUADRATIC, matters(NDA_QUADRATIC), [
    check("Factors", r`Factorise $x^2 + 2x - 15$.`, r`$(x+5)(x-3)$.`, "Two numbers that multiply to −15 and add to 2.", CDS_POLYNOMIALS[0]),
    check("Square of a sum", r`$a + b = 7$ and $ab = 10$. Find $a^2 + b^2$.`, "29.", r`$(a+b)^2 - 2ab = 49 - 20$.`, CDS_IDENTITIES[0]),
    check("Modulus", r`Which x satisfy $|x| = 4$?`, "4 and −4.", "|x| is the distance from 0, so there are two such places.", NDA_FUNCTIONS[1], after(numberLine(-6, 6, [-4, "−4"], [0, "0"], [4, "4"]))),
    check("Roots of negatives", r`Is there a real number whose square is $-9$?`, "No.", "The square of a real number is never negative."),
  ]),
  opener(NDA_INEQUALITIES, matters(NDA_INEQUALITIES), [
    check("Divide by a minus", r`Solve $-2x < 6$.`, r`$x > -3$.`, "Dividing by a negative number turns the sign round.", CDS_INEQUALITIES[0], after(shadedLine(-6, 4, [[-3, Infinity, "open", "open"]], [[-3, "−3"], [0, "0"]]))),
    check("Draw a line", r`Where does $x + 2y = 6$ meet the two axes?`, "At (6, 0) and (0, 3).", "Put y = 0 for one point and x = 0 for the other.", undefined, after(graph("The line x + 2y = 6 through (6, 0) and (0, 3).", { from: -1, to: 7, low: -1, high: 4, curves: [{ f: (x) => (6 - x) / 2 }], dots: [[6, 0, "(6, 0)"], [0, 3, "(0, 3)"]] }))),
    check("Roots first", r`Solve $x^2 - x - 6 = 0$.`, r`$x = 3$ or $x = -2$.`, "Two numbers that multiply to −6 and add to −1.", CDS_QUADRATIC[0]),
    check("Test a point", r`Is the point (1, 1) on the side $2x + 3y > 6$?`, "No.", r`$2 + 3 = 5$, and 5 is not more than 6.`),
  ]),
  opener(NDA_LOGARITHMS, matters(NDA_LOGARITHMS), [
    check("Powers", r`$3^n = 81$. What is n?`, "4.", "3, 9, 27, 81: count the steps.", CDS_SURDS_INDICES[1]),
    check("Minus and fraction powers", r`What are $2^{-3}$ and $16^{1/2}$?`, r`$\frac18$ and 4.`, "A minus power turns the number over. Power half is the square root.", AFCAT_INDICES[1]),
    check("Factorial", r`What is $5!$?`, "120.", r`$5 \times 4 \times 3 \times 2 \times 1$.`, undefined),
    check("Least value of a quadratic", r`What is the least value of $x^2 + 2x + 11$?`, "10.", r`It is $(x+1)^2 + 10$, and a square is never less than 0.`, NDA_QUADRATIC[3], after(graph("The curve y = x² + 2x + 11 with its lowest point at (−1, 10).", { from: -5, to: 3, low: 0, high: 24, curves: [{ f: (x) => x * x + 2 * x + 11 }], dots: [[-1, 10, "10"]] }))),
  ]),
  opener(NDA_BINARY, matters(NDA_BINARY), [
    check("Powers of 2", r`Write $2^0$, $2^3$ and $2^6$.`, "1, 8 and 64.", r`Each step doubles. $2^0$ is 1, not 0.`, CDS_SURDS_INDICES[1]),
    check("Place value", "In 507, what is the 5 worth?", "500.", r`$507 = 5 \times 10^2 + 0 \times 10 + 7$. The place gives the value.`, CDS_NUMBER_SYSTEM[0], after(bars(split("507", [500, "500"], [7, ""])))),
    check("Divide with remainder", "Divide 45 by 2 again and again. What are the first two remainders?", "1, then 0.", "45 = 2 × 22 + 1, then 22 = 2 × 11 + 0.", CDS_NUMBER_SYSTEM[8]),
    check("Halves", "What is 0.625 as a fraction?", r`$\frac58$.`, r`$0.5 + 0.125 = \frac12 + \frac18$.`, AFCAT_DECIMALS[0], after(bars(split("1", [5, "5 parts"], [3, "3 parts"])))),
  ]),
  opener(NDA_COMPLEX, matters(NDA_COMPLEX), [
    check("Clear the root from the bottom", r`Write $\frac{1}{2 - \sqrt3}$ with no root at the bottom.`, r`$2 + \sqrt3$.`, r`Multiply top and bottom by $2 + \sqrt3$. The bottom is $4 - 3$.`, CDS_SURDS_INDICES[2]),
    check("Length from two sides", "How far is the point (3, 4) from (0, 0)?", "5.", r`$\sqrt{3^2 + 4^2}$.`, CDS_TRIANGLES[1], after(right(3, 4, 5))),
    check("Known angles", r`$\cos\theta = \frac12$ and $\sin\theta = \frac{\sqrt3}{2}$. What is $\theta$?`, "60°.", "Both are positive, so the angle is between 0° and 90°.", CDS_TRIGONOMETRY[1], after(quarterTurn(60, ["√3/2", "1/2", "60°"]))),
    check("Remainder by 4", "What is left when 2026 is divided by 4?", "2.", "Only the last two digits matter: 26 = 4 × 6 + 2.", CDS_NUMBER_SYSTEM[1]),
    check("No real roots", r`Does $x^2 + x + 1 = 0$ have real roots?`, "No.", r`$b^2 - 4ac = 1 - 4 = -3$, which is negative.`, NDA_QUADRATIC[0], after(graph("The curve y = x² + x + 1 stays above the x-axis.", { from: -3, to: 2, low: -1, high: 6, curves: [{ f: (x) => x * x + x + 1 }] }))),
  ]),
  opener(NDA_SEQUENCES, matters(NDA_SEQUENCES), [
    check("Follow a rule", r`$T_n = 3n + 2$. Find the first three terms.`, "5, 8 and 11.", "Put n = 1, 2 and 3.", undefined, after(columns(["n = 1", [[5, "5"]]], ["n = 2", [[8, "8"]]], ["n = 3", [[11, "11"]]]))),
    check("Two equations", r`$a + 2d = 11$ and $a + 5d = 20$. Find d and a.`, r`$d = 3$, $a = 5$.`, "Subtract the first from the second: 3d = 9.", CDS_LINEAR_EQUATIONS[0]),
    check("Laws of powers", r`Simplify $\frac{2^7}{2^4}$.`, r`$2^3 = 8$.`, "Same base: subtract the powers to divide.", CDS_SURDS_INDICES[1]),
    check("Laws of logs", r`Write $\log 4 + \log 5$ as one log.`, r`$\log 20$.`, "Adding logs multiplies the numbers.", NDA_LOGARITHMS[0]),
    check("Turn it over", r`What is 1 divided by $\frac{3}{7}$?`, r`$\frac73$.`, "Turn the fraction upside down.", AFCAT_DECIMALS[3]),
  ]),
  opener(NDA_PERMUTATION, matters(NDA_PERMUTATION), [
    check("Choices multiply", "You have 3 shirts and 2 pairs of trousers. How many ways to dress?", "6.", r`Every shirt goes with every pair: $3 \times 2$.`, undefined, after(squares({ across: ["1", "2", "3"], down: ["A", "B"] }))),
    check("Divisible by 4", "Is 5,732 divisible by 4?", "Yes.", "Look at the last two digits only: 32 is a multiple of 4.", CDS_NUMBER_SYSTEM[1]),
    check("Cancel first", r`Work out $\frac{10 \times 9 \times 8}{3 \times 2 \times 1}$.`, "120.", "Cancel before you multiply: 9 with 3, and 8 with 2.", AFCAT_DECIMALS[4]),
    check("Small quadratics", r`$n(n - 1) = 56$. Find the positive n.`, "8.", "Two whole numbers in a row that multiply to 56: 8 and 7.", CDS_QUADRATIC[0]),
  ]),
  opener(NDA_BINOMIAL_THEOREM, matters(NDA_BINOMIAL_THEOREM), [
    check("Choose", "In how many ways can 2 be chosen from 6?", "15.", r`$\frac{6 \times 5}{2 \times 1}$.`, NDA_PERMUTATION[3]),
    check("Power of a product", r`What is $(2x)^3$?`, r`$8x^3$.`, "The power goes on the 2 as well.", CDS_SURDS_INDICES[1]),
    check("Powers of x together", r`Simplify $x^6 \times \frac{1}{x^2}$.`, r`$x^4$.`, "Dividing by a power subtracts it.", AFCAT_INDICES[0]),
    check("Sum times difference", r`$(\sqrt2 + 1)(\sqrt2 - 1)$?`, "1.", r`$(a+b)(a-b) = a^2 - b^2 = 2 - 1$.`, CDS_IDENTITIES[0]),
  ]),
  opener(NDA_MATRICES, matters(NDA_MATRICES), [
    check("Two equations", r`Solve $x + y = 5$ and $x - y = 1$.`, r`$x = 3$, $y = 2$.`, "Add them to lose y: 2x = 6.", CDS_LINEAR_EQUATIONS[0], after(meetingLines([1, 1, 5], [1, -1, 1], { from: -1, to: 6 }))),
    check("Minus times minus", r`Work out $3 \times (-2) - (-4) \times 5$.`, "14.", r`$-6 - (-20) = -6 + 20$. Two minus signs side by side make a plus.`, undefined, after(numberLine(-10, 20, [-6, "−6"], [0, "0"], [14, "14"]))),
    check("Cube roots of 1", r`$\omega$ is a cube root of 1, but not 1. What is $1 + \omega + \omega^2$?`, "0.", r`Also $\omega^3 = 1$, so high powers come back.`, NDA_COMPLEX[3]),
    check("Terms of an AP", "a, b, c are in AP. How are they linked?", r`$2b = a + c$.`, "The middle one is the average of the other two.", NDA_SEQUENCES[0]),
    check("Factors", r`Factorise $a^2 - b^2$.`, r`$(a-b)(a+b)$.`, "This takes a common factor out of a whole row.", CDS_IDENTITIES[0]),
  ]),
  opener(NDA_TRIGONOMETRY, matters(NDA_TRIGONOMETRY), [
    check("Right triangles", "A right triangle has short sides 5 and 12. Its longest side?", "13.", r`$5^2 + 12^2 = 169 = 13^2$.`, CDS_TRIANGLES[1], after(right(12, 5, 13))),
    check("Ratios", "In that triangle, what is sin of the smallest angle?", r`$\frac{5}{13}$.`, "sin is the side facing the angle over the longest side.", CDS_TRIGONOMETRY[0], after(right(12, 5, 13))),
    check("Known angles", r`What are $\sin 30^\circ$ and $\tan 45^\circ$?`, r`$\frac12$ and 1.`, "Learn the row for sin: 0, ½, 1/√2, √3/2, 1.", CDS_TRIGONOMETRY[1], after(quarterTurn(30, ["1/2", "√3/2", "30°"]))),
    check("Clear the root from the bottom", r`Write $\frac{\sqrt3 - 1}{\sqrt3 + 1}$ with no root at the bottom.`, r`$2 - \sqrt3$.`, r`Multiply top and bottom by $\sqrt3 - 1$: $\frac{4 - 2\sqrt3}{2}$.`, CDS_SURDS_INDICES[2]),
    check("Squares", r`Expand $(a - b)^2$.`, r`$a^2 - 2ab + b^2$.`, "The middle term is easy to lose.", CDS_IDENTITIES[0]),
  ]),
  opener(NDA_TRIG_EQUATIONS, matters(NDA_TRIG_EQUATIONS), [
    check("Signs in the quarters", r`Between $0^\circ$ and $360^\circ$, where is $\sin\theta$ positive?`, r`Between $0^\circ$ and $180^\circ$.`, "sin is the height, so it is plus above the line.", NDA_TRIGONOMETRY[0], after(graph("The curve y = sin x from 0 to 360 degrees, above the axis for the first half.", { from: 0, to: 360, low: -1.2, high: 1.2, curves: [{ f: (x) => Math.sin((x * Math.PI) / 180) }], dots: [[180, 0, "180°"]] }))),
    check("Degrees and radians", r`Write $\frac{\pi}{6}$ in degrees.`, "30°.", r`$\pi$ is $180^\circ$, so divide 180 by 6.`, CDS_TRIGONOMETRY[0]),
    check("Quadratics", r`Solve $2y^2 - 3y + 1 = 0$.`, r`$y = 1$ or $y = \frac12$.`, "The coefficients add to 0, so 1 is a root.", NDA_QUADRATIC[2]),
    check("Double angle", r`Write $\cos 2\theta$ with $\sin\theta$ only.`, r`$1 - 2\sin^2\theta$.`, "This turns two kinds of ratio into one.", NDA_TRIGONOMETRY[4]),
  ]),
  opener(NDA_INVERSE_TRIG, matters(NDA_INVERSE_TRIG), [
    check("Known angles", r`Which angle between $0^\circ$ and $90^\circ$ has $\tan\theta = \sqrt3$?`, "60°.", "tan grows from 0, through 1 at 45°.", CDS_TRIGONOMETRY[1]),
    check("Undo a function", r`$f(x) = 3x + 1$. Which x gives 10?`, "3.", "An inverse runs backwards: take 1 away, then divide by 3.", NDA_FUNCTIONS[3]),
    check("Third side", r`$\sin\theta = \frac35$ in a right triangle. What is $\cos\theta$?`, r`$\frac45$.`, "The sides are 3, 4 and 5.", CDS_TRIANGLES[1], after(right(4, 3, 5))),
    check("tan of a sum", r`$\tan A = \frac12$, $\tan B = \frac13$. Find $\tan(A + B)$.`, "1.", r`$\frac{\tan A + \tan B}{1 - \tan A \tan B} = \frac{5/6}{5/6}$.`, NDA_TRIGONOMETRY[3]),
  ]),
  opener(NDA_TRIANGLE, matters(NDA_TRIANGLE), [
    check("Angles of a triangle", "The angles are in the ratio 1 : 2 : 3. What are they?", "30°, 60° and 90°.", "6 parts make 180°, so one part is 30°.", CDS_RATIO[0], after(bars(split("180°", [30, "30°"], [60, "60°"], [90, "90°"])))),
    check("Known values", r`What is $\cos 120^\circ$?`, r`$-\frac12$.`, r`$\cos(180^\circ - \theta) = -\cos\theta$.`, NDA_TRIGONOMETRY[0]),
    check("Area from three sides", "The sides are 3, 4 and 5. Find the area.", "6.", "It has a right angle, so half of 3 × 4. Heron's formula gives the same.", CDS_MENSURATION_2D[0], after(right(4, 3, 5))),
    check("Sums into products", r`Write $\sin A + \sin B$ as a product.`, r`$2\sin\frac{A+B}{2}\cos\frac{A-B}{2}$.`, "Half the sum, half the difference.", NDA_TRIGONOMETRY[6]),
    check("Halves", r`$A + B + C = 180^\circ$. What is $\frac{A + B}{2}$?`, r`$90^\circ - \frac{C}{2}$.`, r`So $\sin\frac{A+B}{2} = \cos\frac{C}{2}$.`, NDA_TRIGONOMETRY[0]),
  ]),
  opener(NDA_HEIGHTS, matters(NDA_HEIGHTS), [
    check("Which ratio?", "You know the side beside the angle and want the side facing it. Which ratio?", "tan.", "tan is the facing side over the side beside it.", CDS_TRIGONOMETRY[0]),
    check("Known values", r`What are $\tan 30^\circ$ and $\tan 60^\circ$?`, r`$\frac{1}{\sqrt3}$ and $\sqrt3$.`, "They multiply to 1.", CDS_TRIGONOMETRY[1]),
    check("Parallel lines", "You look down at 40° from a tower. What angle does the ground see, looking up?", "40°.", "Your level line and the ground are parallel, so the angles match.", CDS_LINES_ANGLES[0]),
    check("Clear the root", r`Write $\frac{60}{\sqrt3}$ with no root at the bottom.`, r`$20\sqrt3$.`, r`Multiply top and bottom by $\sqrt3$.`, CDS_SURDS_INDICES[2]),
    check("Take out a common letter", r`$h\sqrt3 - h = 20$. Write h.`, r`$h = \frac{20}{\sqrt3 - 1}$.`, "Take h out of both terms, then divide."),
  ]),
  opener(NDA_LINES, matters(NDA_LINES), [
    check("Place a point", "In which quarter is (−2, 3)?", "The second: left and up.", "The first number goes across, the second goes up.", undefined, after(graph("The point (−2, 3), to the left and up.", { from: -4, to: 4, low: -1, high: 4, curves: [], dots: [[-2, 3, "(−2, 3)"]] }))),
    check("Right triangles", "The short sides are 6 and 8. The longest side?", "10.", r`$6^2 + 8^2 = 10^2$. Distances between points use this.`, CDS_TRIANGLES[1], after(right(8, 6, 10))),
    check("Two equations", r`Where do $x + y = 4$ and $y = x$ meet?`, "At (2, 2).", "Put y = x in the first: 2x = 4.", CDS_LINEAR_EQUATIONS[0], after(meetingLines([1, 1, 4], [1, -1, 0], { from: -1, to: 5 }))),
    check("tan of an angle", r`Which angle has $\tan\theta = 1$?`, "45°.", "The slope of a line is tan of its angle with the x-axis.", CDS_TRIGONOMETRY[1]),
    check("Share in a ratio", "A rod of 15 is cut in the ratio 2 : 3. How long is each part?", "6 and 9.", "5 parts make 15, so one part is 3.", CDS_RATIO[0], after(bars(split("15", [6, "6"], [9, "9"])))),
  ]),
  opener(NDA_CIRCLES, matters(NDA_CIRCLES), [
    check("Distance", "How far apart are (1, 2) and (4, 6)?", "5.", "3 across and 4 up.", NDA_LINES[0], after(right(3, 4, 5))),
    check("Middle point", "What is the middle of (2, 8) and (6, 4)?", "(4, 6).", "Average the x values, then the y values.", NDA_LINES[0]),
    check("Complete the square", r`$x^2 - 6x$ is $(x - 3)^2$ minus what?`, "9.", "Half of 6 is 3, and its square is 9.", NDA_QUADRATIC[3]),
    check("Distance from a line", r`How far is (0, 0) from $3x + 4y = 10$?`, "2.", r`$\frac{10}{\sqrt{3^2 + 4^2}} = \frac{10}{5}$.`, NDA_LINES[3]),
  ]),
  opener(NDA_CONICS, matters(NDA_CONICS), [
    check("Circle", r`What are the centre and radius of $x^2 + y^2 = 25$?`, "(0, 0) and 5.", "The right side is the radius squared.", NDA_CIRCLES[0]),
    check("Complete the square", r`Write $y^2 + 4y$ as a square minus a number.`, r`$(y + 2)^2 - 4$.`, "Half of 4 is 2, and its square is 4.", NDA_QUADRATIC[3]),
    check("Divide to make 1", r`Divide $9x^2 + 4y^2 = 36$ by 36.`, r`$\frac{x^2}{4} + \frac{y^2}{9} = 1$.`, "Cancel each fraction: 9/36 is 1/4."),
    check("Roots", r`$\sqrt{25 - 16}$?`, "3.", "Subtract first. It is not 5 − 4.", AFCAT_INDICES[2]),
  ]),
  opener(NDA_THREE_D, matters(NDA_THREE_D), [
    check("Distance in a plane", "How far apart are (0, 0) and (5, 12)?", "13.", "In space there is one more square to add.", NDA_LINES[0], after(right(5, 12, 13))),
    check("Dot product", r`$(1, 2, 2) \cdot (2, 1, -2)$?`, "0.", "2 + 2 − 4. A zero means a right angle.", NDA_VECTORS[2]),
    check("Length of a vector", "What is the length of (2, 3, 6)?", "7.", r`$\sqrt{4 + 9 + 36} = \sqrt{49}$.`, NDA_VECTORS[1]),
    check("Cross product", r`What does $\vec a \times \vec b$ point along?`, "At right angles to both.", "It finds a normal from two directions.", NDA_VECTORS[4]),
    check("Complete the square", r`$x^2 - 4x$ is $(x - 2)^2$ minus what?`, "4.", "Half of 4 is 2, and its square is 4.", NDA_CIRCLES[0]),
  ]),
  opener(NDA_VECTORS, matters(NDA_VECTORS), [
    check("Right triangles", "Walk 8 east, then 6 north. How far are you from the start?", "10.", r`$8^2 + 6^2 = 100$.`, CDS_TRIANGLES[1], after(right(8, 6, 10))),
    check("Known values", r`What are $\cos 60^\circ$ and $\cos 90^\circ$?`, r`$\frac12$ and 0.`, "cos falls from 1 to 0 as the angle opens to 90°.", CDS_TRIGONOMETRY[1], after(quarterTurn(60, ["√3/2", "1/2", "60°"]))),
    check("A 2 by 2 determinant", r`$\begin{vmatrix} 3 & 1 \\ 2 & 4 \end{vmatrix}$?`, "10.", "Down product minus up product: 12 − 2.", NDA_MATRICES[3], after(written("the determinant 3, 1, 2, 4 equals 10", { m: [[3, 1], [2, 4]], bars: true }, "= 10"))),
    check("Two equations", r`$2p + q = 7$ and $p - q = 2$. Find p.`, "3.", "Add them: 3p = 9.", CDS_LINEAR_EQUATIONS[0]),
    check("Squares of lengths", r`$|a| = 2$, $|b| = 3$. What is $|a|^2 + |b|^2$?`, "13.", "4 + 9. Square first, then add.", CDS_IDENTITIES[0]),
  ]),
  opener(NDA_LIMITS, matters(NDA_LIMITS), [
    check("Cancel a factor", r`Simplify $\frac{x^2 - 9}{x - 3}$ for $x \ne 3$.`, r`$x + 3$.`, r`$x^2 - 9 = (x-3)(x+3)$.`, CDS_IDENTITIES[4], after(graph("The line y = x + 3 with a hole at x = 3.", { from: -1, to: 6, low: -1, high: 9, curves: [{ f: (x) => x + 3 }], holes: [[3, 6]] }))),
    check("Greatest integer", r`What is $[2.7]$, and what is $[-1.2]$?`, "2 and −2.", "Go down to the whole number on the left.", NDA_FUNCTIONS[5], after(numberLine(-3, 4, [-2, "−2"], [-1.2, ""], [2, "2"], [2.7, ""]))),
    check("Modulus with signs", r`For $x < 0$, what is $\frac{|x|}{x}$?`, "−1.", "Left of 0, |x| = −x.", NDA_FUNCTIONS[1]),
    check("Double angle", r`Write $1 - \cos 2x$ in terms of $\sin x$.`, r`$2\sin^2 x$.`, "This turns up in many limits.", NDA_TRIGONOMETRY[4]),
    check("Clear a root", r`$(\sqrt{x+1} - 1)(\sqrt{x+1} + 1)$?`, r`$x$.`, r`$a^2 - b^2 = (x + 1) - 1$.`, CDS_SURDS_INDICES[2]),
  ]),
  opener(NDA_DIFFERENTIATION, matters(NDA_DIFFERENTIATION), [
    check("Roots as powers", r`Write $\sqrt{x}$ and $\frac{1}{x^2}$ as powers of x.`, r`$x^{1/2}$ and $x^{-2}$.`, "Then one rule differentiates them all.", AFCAT_INDICES[1]),
    check("Laws of logs", r`Write $\log x^5$ without the power.`, r`$5\log x$.`, "The power comes down in front.", NDA_LOGARITHMS[0]),
    check("A function inside another", r`$f(x) = x^3$, $g(x) = 2x + 1$. What is $f(g(x))$?`, r`$(2x + 1)^3$.`, "g goes in first. f works on the result.", NDA_FUNCTIONS[2]),
    check("Slope", "A line goes through (0, 1) and (2, 7). Its slope?", "3.", "Up 6 for 2 across. A derivative is the slope of a curve.", NDA_LINES[1], after(graph("The line through (0, 1) and (2, 7).", { from: -1, to: 4, low: -1, high: 9, curves: [{ f: (x) => 3 * x + 1 }], dots: [[0, 1, "(0, 1)"], [2, 7, "(2, 7)"]] }))),
    check("Half angles", r`Write $\frac{2\tan\theta}{1 - \tan^2\theta}$ as one ratio.`, r`$\tan 2\theta$.`, "It removes the hard inverse forms.", NDA_TRIGONOMETRY[4]),
  ]),
  opener(NDA_DERIVATIVES, matters(NDA_DERIVATIVES), [
    check("Differentiate", r`$y = x^3 - 12x$. Find $\frac{dy}{dx}$.`, r`$3x^2 - 12$.`, "Bring the power down, then take 1 from it.", NDA_DIFFERENTIATION[0]),
    check("Where it is zero", r`Solve $3x^2 - 12 = 0$.`, r`$x = 2$ or $x = -2$.`, "There are two roots. Do not lose the minus one.", CDS_QUADRATIC[0]),
    check("Sign of a product", r`Is $(x - 1)(x - 4)$ plus or minus at $x = 2$?`, "Minus.", "1 × (−2). Between the roots the sign is minus.", NDA_INEQUALITIES[0], after(parabola(1, -5, 4, { from: 0, to: 5 }))),
    check("Slope of a line", r`What is the slope of $y = 4x - 7$?`, "4.", "A line at right angles to it has slope −1/4.", NDA_LINES[2]),
    check("Greatest value", r`What is the greatest value of $3\sin x + 4\cos x$?`, "5.", r`$\sqrt{3^2 + 4^2}$.`, NDA_TRIGONOMETRY[7]),
  ]),
  opener(NDA_INDEFINITE, matters(NDA_INDEFINITE), [
    check("Differentiate, then go back", r`What is the derivative of $x^4$?`, r`$4x^3$.`, r`So a function with derivative $4x^3$ is $x^4$, plus any constant.`, NDA_DIFFERENTIATION[0]),
    check("e and log undo each other", r`Simplify $e^{\ln x}$.`, r`$x$, for $x > 0$.`, "One undoes the other.", NDA_LOGARITHMS[0]),
    check("Split a fraction", r`Write $\frac{x^2 + 1}{x}$ as two terms.`, r`$x + \frac1x$.`, "Divide each term on top by x."),
    check("Double angle", r`Write $\sin^2 x$ using $\cos 2x$.`, r`$\frac{1 - \cos 2x}{2}$.`, "Squares are hard to integrate. This form is easy.", NDA_TRIGONOMETRY[4]),
    check("Derivative of tan", r`What is the derivative of $\tan x$?`, r`$\sec^2 x$.`, "Seeing it beside tan x tells you to substitute.", NDA_DIFFERENTIATION[0]),
  ]),
  opener(NDA_DEFINITE, matters(NDA_DEFINITE), [
    check("Integrate", r`$\int 3x^2\,dx$?`, r`$x^3 + C$.`, "Add 1 to the power, then divide by it.", NDA_INDEFINITE[0]),
    check("Odd or even", r`Is $x^3$ odd or even?`, "Odd.", r`$(-x)^3 = -x^3$: the left side is the right side upside down.`, NDA_FUNCTIONS[4], after(graph("The curve y = x³, down on the left and up on the right.", { from: -2, to: 2, low: -4, high: 4, curves: [{ f: (x) => x ** 3 }] }))),
    check("Where the sign changes", r`Where does $|x - 2|$ have its corner?`, r`At $x = 2$.`, r`Left of 2 it is $2 - x$, right of 2 it is $x - 2$.`, NDA_LIMITS[3], after(graph("The curve y = |x − 2| with its corner at x = 2.", { from: -1, to: 5, low: -1, high: 4, curves: [{ f: (x) => Math.abs(x - 2) }], dots: [[2, 0, "2"]] }))),
    check("Angles that add to 90°", r`Write $\sin(90^\circ - x)$ in another way.`, r`$\cos x$.`, "This swap makes many hard integrals easy.", CDS_TRIGONOMETRY[2]),
  ]),
  opener(NDA_AREAS, matters(NDA_AREAS), [
    check("Definite integral", r`$\int_0^3 x^2\,dx$?`, "9.", r`$\frac{x^3}{3}$ from 0 to 3 is $\frac{27}{3}$.`, NDA_DEFINITE[0], after(graph("The area under y = x² from 0 to 3.", { from: -1, to: 4, low: -1, high: 10, curves: [{ f: (x) => x * x }], areas: [{ f: (x) => x * x, from: 0, to: 3 }] }))),
    check("Where curves meet", r`Where do $y = x^2$ and $y = 2x$ meet?`, "At x = 0 and x = 2.", r`$x^2 - 2x = 0$. Do not divide by x: you lose x = 0.`, CDS_QUADRATIC[0]),
    check("Name the curve", r`What curve is $y^2 = 4x$?`, "A parabola that opens to the right.", "The letter without the square gives the direction.", NDA_CONICS[0]),
    check("Quarter of a circle", "A circle has radius 2. The area of a quarter of it?", r`$\pi$.`, r`$\pi r^2$ is $4\pi$, and a quarter of that is $\pi$.`, CDS_MENSURATION_2D[3]),
  ]),
  opener(NDA_DIFF_EQUATIONS, matters(NDA_DIFF_EQUATIONS), [
    check("Differentiate twice", r`$y = \sin 2x$. Find the second derivative.`, r`$-4\sin 2x$.`, "Each turn brings out a 2, and sin comes back with a minus.", NDA_DIFFERENTIATION[0]),
    check("Clear a fraction power", r`$a^{1/2} = b$. Write it with no root.`, r`$a = b^2$.`, "Square both sides.", CDS_SURDS_INDICES[4]),
    check("Integrate", r`$\int \frac{dy}{y}$?`, r`$\ln|y| + C$.`, "The power rule fails here, because n = −1.", NDA_INDEFINITE[0]),
    check("Undo a log", r`$\ln y = x + c$. Write y.`, r`$y = Ae^x$, where $A = e^c$.`, "A constant added in the power multiplies outside.", NDA_LOGARITHMS[1]),
  ]),
  opener(NDA_STATISTICS, matters(NDA_STATISTICS), [
    check("Sum of 1 to n", "What is 1 + 2 + 3 + … + 20?", "210.", r`$\frac{n(n+1)}{2} = \frac{20 \times 21}{2}$.`, NDA_SEQUENCES[0]),
    check("Share of a circle", "A quarter of a class likes tea. What angle does tea get in a pie chart?", "90°.", "The whole is 360°.", CDS_RATIO[0]),
    check("Square root", r`The square of a number is 0.25. What is the positive number?`, "0.5.", "0.5 × 0.5 = 0.25. The root of a small number is bigger than it.", AFCAT_DECIMALS[5]),
    check("Three means", "What are the AM and the GM of 4 and 9?", "6.5 and 6.", r`Half the sum, and $\sqrt{4 \times 9}$.`, NDA_SEQUENCES[3]),
    check("Slope", r`Write $2y = 3x + 8$ with y alone. What is the slope?`, r`$\frac32$.`, "Divide every term by 2.", NDA_LINES[1]),
  ]),
  opener(NDA_PROBABILITY, matters(NDA_PROBABILITY), [
    check("Choose", "In how many ways can 3 be chosen from 10?", "120.", r`$\frac{10 \times 9 \times 8}{3 \times 2 \times 1}$.`, NDA_PERMUTATION[3]),
    check("Arrange", "In how many ways can 4 people stand in a row?", "24.", r`$4 \times 3 \times 2 \times 1$.`, NDA_PERMUTATION[0]),
    check("Two groups", "20 play cricket, 15 play football, 5 play both. How many play at least one?", "30.", "20 + 15 − 5. Those who play both were counted twice.", NDA_SETS[2], after(venn(["cricket", 15], 5, ["football", 10]))),
    check("Multiply fractions", r`$\frac23 \times \frac34$?`, r`$\frac12$.`, "Cancel the 3s, then 2 over 4.", AFCAT_DECIMALS[3]),
    check("What is left", r`$\frac{5}{36}$ is taken from 1. What is left?`, r`$\frac{31}{36}$.`, "“Not” means take it from 1.", undefined, after(bars(split("36 parts", [5, "5"], [31, "31"])))),
  ]),
  opener(NDA_BINOMIAL_DIST, matters(NDA_BINOMIAL_DIST), [
    check("Choose", "In how many ways can 2 be chosen from 5?", "10.", r`$\frac{5 \times 4}{2 \times 1}$.`, NDA_PERMUTATION[3]),
    check("A term of an expansion", r`In $(q + p)^4$, what is the term with $p^2$?`, r`$6q^2p^2$.`, r`$C(4, 2) = 6$, and the powers add to 4.`, NDA_BINOMIAL_THEOREM[0]),
    check("Tries that do not affect each other", "A coin is tossed 3 times. The chance of three heads?", r`$\frac18$.`, r`Multiply: $\frac12 \times \frac12 \times \frac12$.`, NDA_PROBABILITY[7]),
    check("At least one", r`The chance of no win is $\frac{1}{16}$. The chance of at least one win?`, r`$\frac{15}{16}$.`, "“At least one” is 1 minus “none”.", NDA_PROBABILITY[4], after(bars(split("16 parts", [1, ""], [15, "at least one"])))),
    check("Power of a fraction", r`$\left(\frac23\right)^3$?`, r`$\frac{8}{27}$.`, "The power goes on the top and on the bottom.", AFCAT_INDICES[0]),
  ]),
];
