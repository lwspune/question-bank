import { CHAPTER_MATRIX, SHIFT_PAPERS } from "@/app/guide/mht-cet-maths/_data/matrix.generated";
import { columns, numbers, rightAngle } from "../figures";
import { shape } from "../geometry";
import { graph } from "../graphFigures";
import { bars, split, withAnswer as after } from "../pictures";
import type { LessonSession } from "../types";
import { check, opener, type Asked } from "../write";
import { AFCAT_AREA } from "./afcat-area";
import { AFCAT_AVERAGE } from "./afcat-average";
import { AFCAT_INDICES } from "./afcat-indices";
import { AFCAT_PROBABILITY } from "./afcat-probability";
import { CDS_INEQUALITIES } from "./cds-inequalities";
import { CDS_QUADRATIC } from "./cds-quadratic";
import { CET_MATHS_APPLICATIONS_OF_DEFINITE_INTEGRAL } from "./cet-maths-applications-of-definite-integral";
import { CET_MATHS_BINOMIAL_DISTRIBUTION } from "./cet-maths-binomial-distribution";
import { CET_MATHS_CONIC_SECTIONS } from "./cet-maths-conic-sections";
import { CET_MATHS_DEFINITE_INTEGRATION } from "./cet-maths-definite-integration";
import { CET_MATHS_DIFFERENTIAL_EQUATIONS } from "./cet-maths-differential-equations";
import { CET_MATHS_DIFFERENTIATION } from "./cet-maths-differentiation";
import { CET_MATHS_INDEFINITE_INTEGRATION } from "./cet-maths-indefinite-integration";
import { CET_MATHS_PERMUTATIONS_AND_COMBINATIONS } from "./cet-maths-permutations-and-combinations";
import { CET_MATHS_PROBABILITY_DISTRIBUTION } from "./cet-maths-probability-distribution";
import { CET_MATHS_TRIGONOMETRY_II } from "./cet-maths-trigonometry-ii";
import { cetMatters } from "./cetMatters";
import { NDA_BINOMIAL_THEOREM } from "./nda-binomial-theorem";
import { NDA_FUNCTIONS } from "./nda-functions";
import { NDA_LOGARITHMS } from "./nda-logarithms";
import { NDA_TRIGONOMETRY } from "./nda-trigonometry";

const r = String.raw;
const table = { rows: CHAPTER_MATRIX, papers: SHIFT_PAPERS };
const matters = (sessions: LessonSession[]) => cetMatters(table, sessions, ASKED[sessions[0].chapter]);

/** `label` is the homework plan's own name for the type: the daily live test compares the count with it. */
export const ASKED: Record<string, Asked[]> = {
  "Indefinite Integration": [
    { says: "Powers of sin and cos: put t = tan x", papers: 10, session: 3, label: "sin^m x cos^n x with m + n a negative even number: divide by a power of cos x and substitute t = tan x" },
    { says: "eˣ times f plus f dash, with f a fraction", papers: 7, session: 6, label: "Integral of e^x [f(x) + f'(x)] where f is a rational function" },
    { says: "Take the highest power of x out first", papers: 7, session: 3, label: "Take the highest power of x out of the bracket or root, then substitute t = 1 + 1/x^n" },
    { says: "A polynomial times a power: name the bracket t", papers: 7, session: 2, label: "Polynomial times a power of a linear expression (or of 1 + x^2): substitute t for it and match coefficients" },
  ],
  "Definite Integration": [
    { says: "Odd and even functions from −a to a", papers: 13, session: 3, label: "Odd and even functions over symmetric limits" },
    { says: "A modulus: split where the sign changes", papers: 9, session: 2, label: "Integral of a modulus |f(x)|: split where f(x) changes sign" },
    { says: "f over f plus its partner: half the length", papers: 8, session: 4, label: "Integral of f(x)/(f(x) + f(a + b - x)) equals (b - a)/2" },
    { says: "Greatest integer: split at the jumps", papers: 8, session: 2, label: "Integral involving the greatest integer or fractional part function: split where it jumps" },
  ],
  "Applications of Definite Integral": [
    { says: "Area between a parabola and a line", papers: 10, session: 2, label: "Area enclosed between a parabola and a straight line" },
    { says: "A quarter circle or a semicircle", papers: 5, session: 3, label: "Area of a quarter circle or semicircle from y = sqrt(a^2 - x^2)" },
    { says: "Area shared by two parabolas", papers: 5, session: 2, label: "Area common to two parabolas y^2 = 4ax and x^2 = 4by" },
    { says: "Area between a curve and the Y axis", papers: 4, session: 1, label: "Area between a curve and the Y-axis between two horizontal lines" },
  ],
  "Differential Equations": [
    { says: "Separate x and y, then integrate", papers: 15, session: 3, label: "Solve a variable-separable equation (general or particular solution)" },
    { says: "Order and degree", papers: 14, session: 1, label: "Order and degree of a given differential equation" },
    { says: "Growth or decay from two readings", papers: 11, session: 6, label: "Growth or decay proportional to the amount present: value or time from two readings" },
    { says: "Remove the constants to make the equation", papers: 11, session: 2, label: "Form the DE by eliminating arbitrary constants from a given equation" },
  ],
  "Probability Distribution": [
    { says: "Mean or variance from a probability table", papers: 9, session: 4, label: "Mean, variance or standard deviation from a given probability table" },
    { says: "Bayes: which cause gave this result?", papers: 8, session: 2, label: "Bayes' theorem: probability of the cause given the observed result" },
    { says: "Independent events: exactly one happens", papers: 7, session: 1, label: "Independent events: probability exactly one or a given combination happens" },
    { says: "A table with k and k²: find k first", papers: 6, session: 3, label: "Probability distribution with k and k^2 terms: find k, then a probability" },
  ],
  "Binomial Distribution": [
    { says: "At least or at most so many successes", papers: 14, session: 1, label: "Probability of at least or at most r successes in n binomial trials" },
    { says: "Two chances are linked: find p", papers: 12, session: 2, label: "Relation between P(X = a) and P(X = b) in a binomial: find p, then what is asked" },
    { says: "Exactly so many successes", papers: 10, session: 1, label: "Probability of exactly r successes in n binomial trials" },
    { says: "Mean np and variance npq", papers: 9, session: 2, label: "Mean or variance of the number of successes using np and npq" },
  ],
};

/** Ten minutes before session 1. The checks are skills from other chapters; each names the session that teaches it. */
export const OPENERS: LessonSession[] = [
  opener(CET_MATHS_INDEFINITE_INTEGRATION, matters(CET_MATHS_INDEFINITE_INTEGRATION), [
    check("Chain rule", r`Differentiate $\sin 5x$.`, r`$5\cos 5x$.`, "Differentiate the outside, then multiply by the derivative of the inside.", CET_MATHS_DIFFERENTIATION[0]),
    check("sec and tan", r`What is $\sec^2 x - \tan^2 x$?`, "1.", r`$\sec^2 x = 1 + \tan^2 x$, for every x where they exist.`, NDA_TRIGONOMETRY[1],
      after(shape("A right triangle with short sides 1 and tan x and longest side sec x.", [[0, 0], [4, 0], [4, 3]], ["1", "tan x", "sec x"], (at) => [rightAngle(at(4, 0), at(0, 0), at(4, 3))]))),
    check("Complete the square", r`Write $x^2 + 6x + 10$ as a square plus a number.`, r`$(x+3)^2 + 1$.`, r`Halve the 6 to get 3. $(x+3)^2$ has 9, and 1 more makes 10.`, CDS_QUADRATIC[4],
      after(graph("The curve y = x² + 6x + 10 with its lowest point at (−3, 1).", { from: -7, to: 1, low: 0, high: 10, curves: [{ f: (x) => x * x + 6 * x + 10 }], dots: [[-3, 1, "(−3, 1)"]] }))),
    check("Half angle", r`Write $1 - \cos 2x$ using $\sin x$.`, r`$2\sin^2 x$.`, r`$\cos 2x = 1 - 2\sin^2 x$. Move the terms round.`, CET_MATHS_TRIGONOMETRY_II[1]),
    check("One power of x", r`Write $\frac{x^2}{\sqrt x}$ as one power of x.`, r`$x^{3/2}$.`, r`$\sqrt x$ is $x^{1/2}$. When you divide, take the powers away: $2 - \frac12$.`, AFCAT_INDICES[1]),
  ]),
  opener(CET_MATHS_DEFINITE_INTEGRATION, matters(CET_MATHS_DEFINITE_INTEGRATION), [
    check("Angle from 90°", r`What is $\sin(90^\circ - x)$?`, r`$\cos x$.`, "Taking an angle from 90° swaps sin with cos.", NDA_TRIGONOMETRY[0],
      after(shape("A right triangle with angles x and 90° − x.", [[0, 0], [4, 0], [4, 3]], ["cos x", "sin x", "1"], (at) => [rightAngle(at(4, 0), at(0, 0), at(4, 3))]))),
    check("Sign between roots", r`At $x = 2$, is $(x-1)(x-5)$ positive or negative?`, r`Negative: $1 \times (-3) = -3$.`, "Between its two roots the product is negative. Outside them it is positive.", CDS_INEQUALITIES[0],
      after(graph("The curve y = (x − 1)(x − 5), below the x axis between 1 and 5.", { from: 0, to: 6, low: -5, high: 5, curves: [{ f: (x) => (x - 1) * (x - 5) }], dots: [[1, 0, "1"], [5, 0, "5"]] }))),
    check("Integrate cos 3x", r`What is $\int \cos 3x\,dx$?`, r`$\frac{\sin 3x}{3} + C$.`, "cos integrates to sin. Then divide by the number in front of x.", CET_MATHS_INDEFINITE_INTEGRATION[1]),
    check("Take logs away", r`Write $\log 6 - \log 2$ as one log.`, r`$\log 3$.`, "Taking one log from another divides the numbers.", NDA_LOGARITHMS[0]),
  ]),
  opener(CET_MATHS_APPLICATIONS_OF_DEFINITE_INTEGRAL, matters(CET_MATHS_APPLICATIONS_OF_DEFINITE_INTEGRAL), [
    check("Which way it opens", r`Which way does the parabola $y^2 = 8x$ open?`, "To the right.", r`$y^2$ is never negative, so x cannot be negative.`, CET_MATHS_CONIC_SECTIONS[0],
      after(graph("The parabola y² = 8x opening to the right.", { from: -2, to: 5, low: -7, high: 7, curves: [{ f: (x) => (x < 0 ? NaN : Math.sqrt(8 * x)) }, { f: (x) => (x < 0 ? NaN : -Math.sqrt(8 * x)) }] }))),
    check("x in terms of y", r`$y = x^2$ and $x > 0$. Write x in terms of y.`, r`$x = \sqrt y$.`, "Get x alone: undo the square with a root. Keep the sign that fits x.", NDA_FUNCTIONS[3],
      graph("The curve y = x² for positive x with a level line across to it.", { from: -0.5, to: 3, low: -0.5, high: 6, curves: [{ f: (x) => (x < 0 ? NaN : x * x), says: "y = x²" }], level: [4] })),
    check("Area of a triangle", "A triangle has base 4 and height 3. What is its area?", "6.", "Half of base times height. Straight edges give simple shapes.", AFCAT_AREA[1],
      shape("A right triangle with base 4 and height 3.", [[0, 0], [4, 0], [4, 3]], ["4", "3", ""], (at) => [rightAngle(at(4, 0), at(0, 0), at(4, 3))])),
    check("A power of three halves", r`What is $4^{3/2}$?`, "8.", r`Take the root first, then the power: $\sqrt4 = 2$ and $2^3 = 8$.`, AFCAT_INDICES[1]),
  ]),
  opener(CET_MATHS_DIFFERENTIAL_EQUATIONS, matters(CET_MATHS_DIFFERENTIAL_EQUATIONS), [
    check("Derivative of a power of e", r`$y = e^{3x}$. Write $\frac{dy}{dx}$ using y.`, r`$3y$.`, r`$\frac{d}{dx}e^{3x} = 3e^{3x}$, and $e^{3x}$ is y.`, CET_MATHS_DIFFERENTIATION[0]),
    check("Undo a log", r`$\log y = 2x$, with natural log. Write y.`, r`$y = e^{2x}$.`, "A log is a power: log y = 2x says that e to the power 2x is y.", NDA_LOGARITHMS[0],
      after(graph("The curve y = e to the power 2x rising through (0, 1).", { from: -2, to: 1, low: 0, high: 5, curves: [{ f: (x) => Math.exp(2 * x) }], dots: [[0, 1, ""]], up: [[1, "1"]] }))),
    check("Top is the slope of the bottom", r`What is $\int \frac{2x}{x^2+1}\,dx$?`, r`$\log(x^2+1) + C$.`, r`Put $t = x^2 + 1$. Then $dt = 2x\,dx$.`, CET_MATHS_INDEFINITE_INTEGRATION[1]),
    check("Power of a power", r`$e^{k} = 2$. What is $e^{3k}$?`, "8.", r`$e^{3k} = (e^k)^3$. You never need k itself.`, AFCAT_INDICES[0],
      after(columns(["e to the k", [[2, "2"]]], ["e to the 2k", [[4, "4"]]], ["e to the 3k", [[8, "8"]]]))),
  ]),
  opener(CET_MATHS_PROBABILITY_DISTRIBUTION, matters(CET_MATHS_PROBABILITY_DISTRIBUTION), [
    check("A pack of cards", "One card is drawn from 52. What is the chance of a king?", r`$\frac1{13}$.`, "4 kings in 52 cards. Chance is what you want over all there is.", AFCAT_PROBABILITY[3]),
    check("Average with counts", "Three students score 4 each and one scores 8. Find the average.", "5.", "Multiply each score by how many got it, add, then divide by 4.", AFCAT_AVERAGE[5],
      columns(["4", [[4, ""]]], ["4", [[4, ""]]], ["4", [[4, ""]]], ["8", [[8, ""]]])),
    check("Integrate a power", r`What is $\int_1^2 4x^3\,dx$?`, "15.", r`$4x^3$ is the derivative of $x^4$. Top value minus bottom value: $16 - 1$.`, CET_MATHS_DEFINITE_INTEGRATION[0]),
    check("One of each colour", "A bag has 3 red and 2 blue balls. In how many ways can you pick one of each?", "6.", r`Pick the red, then the blue, and multiply: $3 \times 2$.`, CET_MATHS_PERMUTATIONS_AND_COMBINATIONS[2],
      after(numbers(["R1 B1", "R1 B2", "R2 B1", "R2 B2", "R3 B1", "R3 B2"]))),
  ]),
  opener(CET_MATHS_BINOMIAL_DISTRIBUTION, matters(CET_MATHS_BINOMIAL_DISTRIBUTION), [
    check("Power of a fraction", r`What is $\left(\frac23\right)^3$?`, r`$\frac{8}{27}$.`, "The power goes on the top and on the bottom.", AFCAT_INDICES[0]),
    check("Orders with repeats", "In how many orders can you write the letters H, H, T?", "3.", r`$\frac{3!}{2!} = 3$. The two H are alike.`, CET_MATHS_PERMUTATIONS_AND_COMBINATIONS[1],
      after(numbers(["HHT", "HTH", "THH"]))),
    check("One term of an expansion", r`In $(q + p)^3$, which term has $p^2$?`, r`$3qp^2$.`, r`$(q+p)^3 = q^3 + 3q^2p + 3qp^2 + p^3$.`, NDA_BINOMIAL_THEOREM[0]),
    check("Odds to chance", "The odds in favour of a team are 1 : 2. What is its chance of winning?", r`$\frac13$.`, "1 way to win and 2 to lose make 3 in all.", CET_MATHS_PROBABILITY_DISTRIBUTION[0],
      after(bars(split("3", [1, "win"], [2, "lose"])))),
  ]),
];
