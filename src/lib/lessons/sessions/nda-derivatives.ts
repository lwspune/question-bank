import { circle, line, poly, rightAngle, sector, words } from "../figures";
import { plan } from "../geometry";
import { graph, type Graph } from "../graphFigures";
import { shadedLine } from "../algebraFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const { PI, sin, cos, exp, log, abs, cbrt, sqrt } = Math;
/** One curve on a plan: the window, then dots, tangents and names. */
const plot = (alt: string, f: (x: number) => number, from: number, to: number, low: number, high: number, extra: Partial<Graph> = {}) =>
  graph(alt, { from, to, low, high, curves: [{ f }], ...extra });
/** A square of diagonal d sitting in its circle. */
const squareInCircle = plan("A square inside a circle of radius 2; its diagonal is the diameter.", 4, 4, (at, k) => [
  circle(...at(2, 2), 2 * k),
  poly([at(0.59, 0.59), at(3.41, 0.59), at(3.41, 3.41), at(0.59, 3.41)], { fill: 0, step: 1 }),
  line(at(0.59, 0.59), at(3.41, 3.41), { dashed: true, step: 2 }),
  words(at(2, 2)[0] + 12, at(2, 2)[1] + 10, "4", { side: "start", bold: true, step: 2 }),
]);
/** A sector: two radii and an arc made from 40 m of wire; the angle is 2 radians. */
const bed = plan("A flower bed shaped as a sector: two radii of length r and an arc of length l.", 10, 15, (at, k) => [
  sector(...at(0, 5), 10 * k, 0, 2 / (2 * PI), { fill: 0 }),
  words(at(0, 10)[0] - 10, at(0, 10)[1], "r", { side: "end", bold: true }),
  words(at(4, 2.6)[0], at(4, 2.6)[1] + 16, "r", { bold: true }),
  words(at(9.5, 11)[0] + 8, at(9.5, 11)[1], "l = 40 − 2r", { side: "start", bold: true, step: 1 }),
]);
/** A 5 m ladder with its foot 4 m from the wall. */
const ladder = plan("A 5 m ladder against a wall: foot 4 m out, top 3 m up.", 4.6, 3.6, (at) => [
  line(at(0, 0), at(0, 3.6)),
  line(at(0, 0), at(4.6, 0)),
  line(at(4, 0), at(0, 3), { step: 1 }),
  rightAngle(at(0, 0), at(4, 0), at(0, 3)),
  words(at(0, 1.5)[0] - 10, at(0, 1.5)[1], "y = 3", { side: "end", bold: true, step: 1 }),
  words(at(2, 0)[0], at(2, 0)[1] + 18, "x = 4", { bold: true, step: 1 }),
  words(at(2, 1.5)[0] + 12, at(2, 1.5)[1] - 12, "5", { side: "start", bold: true, step: 1 }),
]);
/** A right triangle standing on the hypotenuse 8, inside a half circle. */
const onHypotenuse = plan("A right triangle with hypotenuse 8; the right angle moves on a half circle and is highest in the middle.", 8, 4.2, (at) => [
  line(at(0, 0), at(8, 0)),
  { type: "line", at: Array.from({ length: 41 }, (_, i) => at(4 - 4 * cos((PI * i) / 40), 4 * sin((PI * i) / 40))), dashed: true },
  poly([at(0, 0), at(8, 0), at(4, 4)], { fill: 0, step: 1 }),
  line(at(4, 0), at(4, 4), { dashed: true, step: 2 }),
  words(at(4, 2)[0] + 10, at(4, 2)[1], "4", { side: "start", bold: true, step: 2 }),
  words(at(2, 0)[0], at(2, 0)[1] + 18, "8", { bold: true }),
]);

/** NDA Application of Derivatives. From /notes/nda-maths/application-of-derivatives and the past questions. */
export const NDA_DERIVATIVES = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Application of Derivatives", slug: "nda-derivatives" },
  [
    {
      title: "Rising and falling",
      goal: "Use the sign of f′ to say where a function increases or decreases.",
      recall: [
        ask("Slope", "What is $f'(x)$ for $f(x) = x^2 - 4x$, and where is it 0?", "2x − 4, zero at x = 2.", undefined, plot("The curve x² − 4x, lowest at x = 2.", (x) => x * x - 4 * x, -1, 5, -5, 5, { dots: [[2, -4, "x = 2"]] })),
        ask("Sign of a product", "Is $(x-2)(x-3)$ positive or negative at $x = 2.5$? And at $x = 5$?", "Negative at 2.5, positive at 5.", undefined, after(shadedLine(0, 5, [[2, 3, "open", "open"]]))),
      ],
      basic: [
        ask("Try first", "Where does $f(x) = x^2 - 4x$ go up as $x$ goes right?", "For x > 2.", undefined, after(plot("The curve x² − 4x falls up to x = 2 and rises after it.", (x) => x * x - 4 * x, -1, 5, -5, 5, { upright: [2], across: [[2, "2"]] }))),
        idea("The sign of f′", r`f'(x) > 0 \Rightarrow \text{rising},\quad f'(x) < 0 \Rightarrow \text{falling}`, ["Solve f′(x) = 0 first.", "Cut the line at those points.", "Test one value of f′ in each piece."], plot("A curve with its tangent going up on the left and down on the right.", (x) => (x <= 5 ? 4 - (x - 2) ** 2 : NaN), -1, 6.5, -6, 8, { tangents: [{ f: (x) => 4 - (x - 2) ** 2, at: 0.5, says: "f′ > 0" }, { f: (x) => 4 - (x - 2) ** 2, at: 3.5, says: "f′ < 0" }] })),
        q("f54dbc01-8240-4582-a556-1fdf6be418b7", after(plot("The parabola x² − 5x + 6, falling up to x = 2.5.", (x) => x * x - 5 * x + 6, -0.5, 5.5, -1, 8, { upright: [2.5], across: [[2.5, "5/2"]] })), { trap: "It turns at x = 5/2, not at the roots 2 and 3. (−∞, 2] lies inside the falling side." }),
        q("0ef63ae6-e18d-45e1-84ac-f2909b277b42", after(plot("A cubic that rises, falls between 2 and 3, then rises.", (x) => x ** 3 / 3 - 2.5 * x * x + 6 * x + 7, 0.5, 4.5, 8, 14, { upright: [2, 3], across: [[2, "2"], [3, "3"]] })), { faster: r`$f'(0) = 6 > 0$ and $f'(2.5) < 0$. Only the first option has 0 in T and 2.5 in S.` }),
      ],
      build: [
        ask("Never turns", "Can $f'(x) = 1 - \\sin x$ ever be negative?", "No. sin x is at most 1.", undefined, after(plot("The curve x + cos x keeps rising, only flat for a moment.", (x) => x + cos(x), -2, 9, -3, 10))),
        q("45481b26-cb41-4152-a540-e0878cac2853", after(plot("The curve x + cos x rises everywhere.", (x) => x + cos(x), -4, 9, -6, 10)), { trap: "In NDA practice, 61 in 100 chose “increasing for certain range”. But f′ is never negative." }),
        q("2e8e32db-33d3-4c5b-9ef3-a5e8f6738535", after(plot("The curve x + 1/x falling from 0 to 1.", (x) => x + 1 / x, 0.05, 2, 0, 8, { upright: [1], across: [[1, "1"]] })), { faster: r`On (0, 1), $x^2 < 1$, so $1 - \frac1{x^2}$ is always below 0.` }),
        q("3870c9b4-22fd-4ad2-a447-c0ee949e3ae0", after(plot("e to the x plus e to the 1 over x: falls, then rises.", (x) => exp(x) + exp(1 / x), 0.4, 3, 0, 25)), { trap: "One part of the sum falls, but the other soon grows faster. Check a large x." }),
        q("4f4c8eb1-1b24-41b0-981e-112f9a332a5d", after(plot("The curve sin x from 0 to 3π: up then down on (0, π), down on (5π/2, 3π).", sin, 0, 3 * PI, -1.4, 1.4, { upright: [PI / 2, (5 * PI) / 2], across: [[PI, "π"], [3 * PI, "3π"]] })), { trap: "On (0, π) sine rises only up to π/2, then falls." }),
        q("9753d558-75fe-4677-bd63-13baf32e35cf", after(plot("The function rises slowly from 1.5 at 0 to 1.57 at π/2.", (x) => x * sin(x) + cos(x) + 0.5 * cos(x) ** 2, 0, PI / 2, 1.48, 1.6, { across: [[PI / 4, "π/4"]] })), { faster: "f(0) = 1.50, f(π/4) = 1.51, f(π/2) = 1.57. Only rising on (0, π/2) fits." }),
      ],
      exam: [
        idea("Proving one side is bigger", r`g(x) = x - \sin x,\quad g(0)=0,\ g'(x) = 1-\cos x \ge 0`, ["g starts at 0 and never falls.", "So g(x) > 0 for every x > 0.", "That means x > sin x."], graph("y = x stays above y = sin x for x above 0.", { from: 0, to: 7, low: -1.5, high: 6, curves: [{ f: (x) => (x <= 6 ? x : NaN), says: "x" }, { f: (x) => (x <= 6 ? sin(x) : NaN), says: "sin x" }] })),
        q("e62592b8-cfb0-480d-83d8-7532741eed1d", after(plot("The curve x − sin x starts at 0 and only goes up.", (x) => x - sin(x), 0, 8, -0.5, 8, { dots: [[0, 0, ""]] })), { trap: "Flat at x = 2π is fine: f′ is 0 only at single points, so f still increases." }),
        q("a062ee1d-870d-477d-888b-7bbb598037cd", after(plot("1 over (x − 5): falls on both sides of x = 5.", (x) => 1 / (x - 5), 1, 9, -3, 3, { upright: [5], across: [[5, "5"]] })), { trap: r`$f'(x) = -\frac{1}{(x-5)^2}$ is negative. Statement II has the wrong sign.` }),
        challenge("07f7c2f3-3c84-478e-827e-32aaf1eb3b2a", after(plot("x over ln x: falls up to e, then rises.", (x) => x / log(x), 1.3, 10, 0, 7, { upright: [Math.E], across: [[Math.E, "e"], [7, "7"], [9, "9"]] })), { faster: r`$9\ln 7 > 7\ln 9$ means $\frac{9}{\ln 9} > \frac{7}{\ln 7}$, that is $f(9) > f(7)$.` }),
      ],
      close: [
        wrong("Reading f instead of f′", "f(x) is positive, so f is increasing.", "Only the sign of f′ tells whether f goes up or down.", plot("A curve that is above the axis but falling.", (x) => 1 / x, 0.2, 5, 0, 5)),
        recap("f′ > 0 rising, f′ < 0 falling.", "Cut the line where f′ = 0 and test each piece.", "f′ = 0 at single points does not stop a rise.", "Compare two numbers with one function."),
        ...homework("f05660ef-5e74-4628-8455-d3d7f4bd9a4f", "7f74455c-4a99-4aee-bb47-b67e56c8dbf1", "7cdada01-fc22-49cb-a045-c8587607eb71", "eaf06933-0fbd-4503-b4d3-f1473c46005a", "13255e9d-88aa-45bd-bfd8-ab50b6f5ee76", "52e031cf-16a0-4749-9909-86d68f2d5cb1"),
      ],
    },
    {
      title: "Local maximum and minimum",
      goal: "Find turning points and decide which are maxima and which are minima.",
      recall: [
        ask("Flat points", "Where is $f'(x) = 0$ for $f(x) = x^3 - 3x$?", "x = 1 and x = −1.", undefined, after(plot("The cubic x³ − 3x with its two turning points.", (x) => x ** 3 - 3 * x, -2.2, 2.2, -4, 4, { dots: [[-1, 2, "−1"], [1, -2, "1"]] }))),
        ask("Change of sign", "$f'$ is positive before $x = 2$ and negative after it. What is at $x = 2$?", "A maximum: up, then down.", undefined, after(plot("A hill with its top at x = 2.", (x) => 5 - (x - 2) ** 2, -0.5, 4.5, 0, 7, { dots: [[2, 5, "top"]] }))),
      ],
      basic: [
        ask("Try first", "Name the highest and lowest points on the hills of $y = x^3 - 3x$.", "Top (−1, 2), bottom (1, −2).", undefined, plot("The cubic x³ − 3x.", (x) => x ** 3 - 3 * x, -2.2, 2.2, -4, 4)),
        idea("Two tests", r`f'(c) = 0,\quad f''(c) < 0:\ \text{max},\quad f''(c) > 0:\ \text{min}`, ["f′ changes + to −: local maximum.", "f′ changes − to +: local minimum.", "f″ = 0 decides nothing: check the signs of f′."], plot("A maximum where the tangent is flat and the curve bends down, then a minimum where it bends up.", (x) => x ** 3 - 3 * x, -2.2, 2.2, -4, 4, { tangents: [{ f: (x) => x ** 3 - 3 * x, at: -1 }, { f: (x) => x ** 3 - 3 * x, at: 1 }] })),
        q("d1ec953c-c5d5-4c9c-9ed2-0cc159f5771b", after(plot("The cubic x(x−1)(x+1): local maximum above the axis, local minimum below.", (x) => x ** 3 - x, -1.5, 1.5, -0.9, 0.9, { dots: [[-0.577, 0.385, "max"], [0.577, -0.385, "min"]] })), { faster: "x³ − x is odd: the hill on the left is +0.38, the valley on the right is −0.38." }),
        q("61249d42-a525-40fe-98ce-ea3bfeb8c12f", after(graph("x + 1/x: maximum −2 at x = −1, minimum 2 at x = 1.", { from: -4, to: 4, low: -6, high: 6, curves: [{ f: (x) => x + 1 / x, breaks: [0] }], dots: [[-1, -2, "max"], [1, 2, "min"]] })), { trap: "A local maximum can be LOWER than a local minimum: here −2 and 2." }),
      ],
      build: [
        idea("A cubic with no turning", r`f'(x) = 0 \ \text{has}\ D \le 0`, ["f′ of a cubic is a quadratic.", "No real root: f′ keeps one sign.", "A repeated root also gives no extremum."], graph("x³ + x has no turning point; x³ − x has two.", { from: -1.8, to: 1.8, low: -3, high: 3, curves: [{ f: (x) => x ** 3 + x, says: "x³ + x" }, { f: (x) => x ** 3 - x, dashed: true }] })),
        ask("Any turning?", "For which $k$ does $f(x) = x^3 + kx$ have no extremum?", r`$k \ge 0$: then $3x^2 + k$ never changes sign.`, undefined, after(plot("With k = 3 the cubic keeps rising.", (x) => x ** 3 + 3 * x, -1.6, 1.6, -9, 9))),
        q("65a59ee3-18f7-484a-81de-6a09ac2a1d90", after(plot("2 sin x + one third of sin 3x has its maximum at π/3.", (x) => 2 * sin(x) + sin(3 * x) / 3, 0, PI, 0, 2.6, { dots: [[PI / 3, sqrt(3), "π/3"]] })), { faster: "f′ = k cos x + cos 3x. At π/3 that is k/2 − 1 = 0." }),
        q("1ae142a5-88c8-49fb-9138-f48c3da99fc3", after(plot("Minus x to the fourth: a maximum at 0 where the curve is very flat.", (x) => -(x ** 4), -1.3, 1.3, -2, 0.6, { dots: [[0, 0, "max"]] })), { trap: "−x⁴ has a maximum at 0 but its second derivative there is 0." }),
        q("c15fe5ad-89c7-4ccf-810a-8e16ac3888b1", after(plot("A hill at x = 0; adding b only moves it up or down.", (x) => 2 - x * x, -2, 2, -2.5, 3.2, { dots: [[0, 2, "x = 0"]] })), { faster: "y′(0) = 2f′(0) + a = a, so a = 0. The number b only lifts or lowers the graph." }),
        q("c4d7675e-cf04-4f68-8400-bec7b4056565", after(graph("|x| + 1 with the single value 1 at 0: highest at both ends.", { from: -3.6, to: 3.6, low: 0, high: 5, curves: [{ f: (x) => (abs(x) <= 3 ? abs(x) + 1 : NaN) }], dots: [[-3, 4, "4"], [3, 4, "4"], [0, 1, ""]] })), { trap: "The greatest value 4 is reached twice, at x = 3 and at x = −3." }),
        q("89a5bf9d-4892-40ed-816f-4faf035cb505", after(plot("x² + 128/x with its minimum 48 at x = 4.", (x) => x * x + 128 / x, 1, 8, 30, 130, { dots: [[4, 48, "48"]] })), { trap: "At a minimum f′ goes from minus to plus, not plus to minus." }),
      ],
      exam: [
        q("a86d65e9-d83c-478d-a89b-e0c8ba4326fa", after(plot("sin 4x + 2x has one hill and one valley between 0 and π/2.", (x) => sin(4 * x) + 2 * x, 0, PI / 2, 0, 3.5, { upright: [PI / 6, PI / 3], across: [[PI / 6, "π/6"], [PI / 3, "π/3"]] })), { faster: r`$4\cos 4x + 2 = 0$. In one full turn $\cos 4x = -\frac12$ happens twice.` }),
        q("7e1ee1cc-fe76-489c-9871-7f92bf5b13e2", after(plot("2 sin x + cos 2x rises to 1.5 at π/6 and falls to 1.", (x) => 2 * sin(x) + cos(2 * x), 0, PI / 2, 0.8, 1.8, { dots: [[PI / 6, 1.5, "π/6"]] })), { faster: "f(0) = 1, f(π/6) = 1.5, f(π/2) = 1. The middle one wins." }),
        challenge("ccf22b7b-3055-4537-b400-b783232e81d7", after(plot("The cubic with a = 2: maximum at 2, minimum at 4.", (x) => 2 * x ** 3 - 18 * x * x + 48 * x + 1, 0.8, 5.2, 26, 48, { dots: [[2, 41, "p = 2"], [4, 33, "q = 4"]] })), { trap: "f′ = 6(x − a)(x − 2a). Since a > 0, the maximum is at a, the minimum at 2a." }),
      ],
      close: [
        wrong("f′ = 0 is enough", r`$f'(0) = 0$ for $x^3$, so there is an extremum at 0.`, "f′ must change sign. x³ is rising on both sides of 0.", plot("x³ is flat at 0 and still rising.", (x) => x ** 3, -1.5, 1.5, -3, 3, { dots: [[0, 0, ""]] })),
        recap("Solve f′ = 0, then check the change of sign.", "f″ < 0 maximum, f″ > 0 minimum.", "Cubic with no extremum: D of f′ is not positive.", "A local maximum may be below a local minimum."),
        ...homework("c756ea07-0130-48c6-8e21-bf67e3779caa", "7f939b54-c3bd-4389-bc0c-0308356b9b8a", "95f5ce42-5862-4c25-a93b-c960cb04653c", "4ee8a63e-4c65-4453-aa71-712e79dfa60c", "b66499bc-ceac-4a26-bc2e-341fc4b5b547"),
      ],
    },
    {
      title: "Greatest and least value",
      goal: "Find the largest and smallest value on an interval, also without calculus.",
      recall: [
        ask("Ends matter", r`What are the greatest and least values of $x^2$ on $[-1, 2]$?`, "Greatest 4, least 0.", undefined, after(plot("x² from −1 to 2: lowest at 0, highest at the right end.", (x) => (x >= -1 && x <= 2 ? x * x : NaN), -1.6, 2.6, -0.8, 5, { dots: [[0, 0, "0"], [2, 4, "4"]] }))),
        ask("Range of sine", r`What is the largest value of $5 - 3\sin x$?`, "8, when sin x = −1.", undefined, after(plot("5 − 3 sin x swings between 2 and 8.", (x) => 5 - 3 * sin(x), 0, 2 * PI, 0, 10, { level: [2, 8], up: [[2, "2"], [8, "8"]] }))),
      ],
      basic: [
        ask("Try first", r`On $[0, 4]$, where is $(x-1.5)^2$ greatest?`, "At x = 4, an end, not at the turning point.", undefined, after(plot("(x − 1.5)² on 0 to 4, highest at the right end.", (x) => (x >= 0 && x <= 4 ? (x - 1.5) ** 2 : NaN), -0.5, 4.5, -1, 8, { dots: [[4, 6.25, "greatest"]] }))),
        idea("Closed interval", r`\max / \min \ \text{among}\ f(\text{turning points}),\ f(a),\ f(b)`, ["Always test both ends.", "Open ends are never reached.", "A function rising all the way has no extreme on an open interval."], graph("A curve on a closed interval: the highest value is at an end.", { from: -0.5, to: 4.5, low: -1, high: 8, curves: [{ f: (x) => (x >= 0 && x <= 4 ? (x - 1.5) ** 2 : NaN) }], dots: [[0, 2.25, "end"], [1.5, 0, "turn"], [4, 6.25, "end"]] })),
        q("54db4bf1-437e-41c6-88a4-b8e2462277f5", after(graph("y = x between −1 and 1 with both ends open.", { from: -1.8, to: 1.8, low: -1.6, high: 1.6, curves: [{ f: (x) => (abs(x) < 1 ? x : NaN) }], holes: [[-1, -1], [1, 1]] })), { trap: "Near 1 the values get close to 1 but never reach it." }),
        q("e53504c7-acdf-4cd4-9677-a632cb3edc32", after(plot("x/8 + 2/x on 1 to 6: highest at the left end.", (x) => (x >= 1 && x <= 6 ? x / 8 + 2 / x : NaN), 0.4, 6.6, 0.5, 2.6, { dots: [[1, 17 / 8, "17/8"], [4, 1, "1"]] })), { trap: "The turning point x = 4 is a minimum. The maximum sits at the end x = 1." }),
        q("7f926d70-fd64-4e38-bfd5-a3fdec924553", after(plot("A quartic on 0 to 3, lowest at x = 2.", (x) => (x >= 0 && x <= 3 ? 3 * x ** 4 - 8 * x ** 3 + 12 * x * x - 48 * x + 25 : NaN), -0.4, 3.4, -50, 35, { dots: [[2, -39, "−39"]] })), { trap: "f(3) = 16 is not the least. The turning point x = 2 gives −39." }),
        q("077bab37-13d4-403a-8085-1433813dc0c0", after(plot("The cube root of x² − x + 1 on 0 to 1, lowest in the middle.", (x) => cbrt(x * x - x + 1), 0, 1, 0.85, 1.05, { dots: [[0.5, cbrt(0.75), "x = 1/2"]] })), { faster: r`x(x − 1) is least, $-\frac14$, at $x = \frac12$. The cube root keeps the order.` }),
      ],
      build: [
        idea("a sin x + b cos x", r`c - \sqrt{a^2+b^2} \le a\sin x + b\cos x + c \le c + \sqrt{a^2+b^2}`, [r`Product: $\sin x\cos x = \frac12\sin 2x$, at most $\frac12$.`, r`In $\sin^2 x$ only: put $t = \sin x$ and check $-1 \le t \le 1$.`], plot("3 sin x + 4 cos x swings between −5 and 5.", (x) => 3 * sin(x) + 4 * cos(x), 0, 2 * PI, -6.5, 6.5, { level: [-5, 5], up: [[-5, "−5"], [5, "5"]] })),
        q("cc15c869-5b0c-4875-b7a7-18bfb47c6d2d", after(graph("The four waves have heights root 2, 5, root 5 and root 10.", { from: 0, to: 2 * PI, low: -6, high: 6, curves: [{ f: (x) => sin(x) + cos(x) }, { f: (x) => 3 * sin(x) + 4 * cos(x), dashed: true }], level: [5], up: [[5, "5"]] })), { faster: r`Maximum of $p\sin x + q\cos x$ is $\sqrt{p^2+q^2}$: √2, 5, √5, √10.` }),
        q("c187e04f-ef3e-44fd-8a5d-f01c89e28428", after(plot("sin(x + π/5) + cos(x + π/5) peaks at π/20.", (x) => sin(x + PI / 5) + cos(x + PI / 5), 0, PI / 2, 0, 1.8, { dots: [[PI / 20, sqrt(2), "π/20"]] })), { faster: r`$\sin t + \cos t$ peaks at $t = \frac\pi4$, so $x = \frac\pi4 - \frac\pi5$.` }),
        q("9cc536dc-e340-4b69-9f75-07395c77982b", after(plot("Half of sin 4x: it never goes above 1/2.", (x) => sin(2 * x) * cos(2 * x), 0, PI, -0.8, 0.8, { level: [0.5], up: [[0.5, "½"]] })), { trap: "sin 2x and cos 2x cannot both be 1 at the same x.", faster: r`$\sin 2x\cos 2x = \frac12\sin 4x$.` }),
        q("46ca6b4f-c330-45b1-a0df-af6a43be2d27", after(plot("1 over (tan x + cot x), at most 1/2, at π/4.", (x) => sin(x) * cos(x), 0, PI / 2, 0, 0.75, { dots: [[PI / 4, 0.5, "1/2"]] })), { trap: "tan x + cot x is at least 2, so f is at most 1/2, not 2." }),
      ],
      exam: [
        q("785b2391-d070-4eaa-bff4-bc332a540c15", after(plot("16t − 12t² for t from −1 to 1, highest at t = 2/3.", (t) => 16 * t - 12 * t * t, -0.2, 1.2, -4, 7.5, { dots: [[2 / 3, 16 / 3, "16/3"]] })), { trap: "4 is the value at sin θ = 1. The top is at sin θ = 2/3." }),
        q("e3ef5ee4-52a7-41af-bb55-533b1487260c", after(plot("sin 3x rises from −π/6 to π/6.", (x) => sin(3 * x), -PI / 2, PI / 2, -1.4, 1.4, { upright: [-PI / 6, PI / 6], across: [[-PI / 6, "−π/6"], [PI / 6, "π/6"]] })), { faster: r`It is $\sin 3x$, rising for half of its period $\frac{2\pi}{3}$.` }),
        challenge("75ef26d5-de91-4395-88cc-8c98718c86d7", after(plot("1 over (sin x + cos x) is lowest at π/4.", (x) => 1 / (sin(x) + cos(x)), 0, PI / 2, 0.5, 1.2, { dots: [[PI / 4, sqrt(2) / 2, "π/4"]] })), { trap: "The fraction is least when the bottom is largest, and that is √2." }),
      ],
      close: [
        wrong("Forgetting the ends", "Only the turning points are compared.", "Compare the turning points AND both ends of a closed interval.", plot("The greatest value sits at the end.", (x) => (x >= 0 && x <= 4 ? (x - 1.5) ** 2 : NaN), -0.5, 4.5, -1, 8, { dots: [[4, 6.25, "greatest"]] })),
        recap("Closed interval: turning points and ends.", "Open interval: an end value is never reached.", "a sin x + b cos x: ± √(a² + b²).", "Collapse to one sine before you differentiate."),
        ...homework("a9be1593-28c0-4e63-a6bc-09e08729b9d4", "e795d9d8-1c35-4ef4-a6b6-026f86055f0d", "ab7739e6-761b-44fa-b892-865edbc88d63", "f08232fd-0f12-4bbe-9199-4a8fb8a5ca4e", "c2958c86-6c60-4784-a7bb-b3a9337c1a29"),
      ],
    },
    {
      title: "Best shapes: optimisation",
      goal: "Turn a word problem into one function and find its greatest or least value.",
      recall: [
        ask("Same sum", "Two numbers add to 10. When is their product largest?", "5 and 5: product 25.", undefined, after(plot("x(10 − x), highest at x = 5.", (x) => x * (10 - x), -1, 11, -5, 33, { dots: [[5, 25, "25"]] }))),
        ask("Same product", "Two positive numbers have product 16. When is their sum least?", "4 and 4: sum 8.", undefined, after(plot("x + 16/x, lowest at x = 4.", (x) => x + 16 / x, 1, 12, 4, 18, { dots: [[4, 8, "8"]] }))),
      ],
      basic: [
        ask("Try first", "A 20 m fence makes a rectangle of side x. Write its area.", "x(10 − x).", undefined, plot("The area x(10 − x) rises and then falls.", (x) => x * (10 - x), -1, 11, -5, 33)),
        idea("The recipe", r`Q(x) \ \to\ Q'(x) = 0`, ["Write what must be largest or least.", "Use the given condition to keep one letter.", "Differentiate, set to 0, and check it."], plot("A hill: the best value is where the tangent is flat.", (x) => x * (10 - x), -1, 11, -5, 33, { tangents: [{ f: (x) => x * (10 - x), at: 5, says: "Q′ = 0" }] })),
        q("054161a4-f51b-404d-87f5-1c3bbc547eb6", after(plot("Area l(k − l) is largest at l = k/2.", (x) => x * (4 - x), -0.5, 4.5, -0.5, 5.2, { dots: [[2, 4, "l = k/2"]] })), { faster: "Take k = 2: a square of side 1, area 1. Only k²/4 gives 1." }),
        q("125bcb87-d1b4-439a-a3af-a266a11f1396", after(plot("x(20 − x), top 100 at x = 10.", (x) => x * (20 - x), -2, 22, -10, 130, { dots: [[10, 100, "100"]] })), { trap: "96 comes from 12 and 8. The top value is at 10 and 10." }),
        q("75ad47c6-11f5-4c9e-995c-4d3b8f8a9659", after(plot("Area of a rectangle of perimeter 20 never passes 25.", (x) => x * (10 - x), 0, 10, 0, 32, { level: [27], up: [[27, "27"]], dots: [[5, 25, "25"]] })), { trap: "The largest area is 25 cm², so 27 cm² can never be made." }),
      ],
      build: [
        idea("Equal parts win", r`\frac{u+v}{2} \ge \sqrt{uv},\quad \text{equality at } u = v`, ["Fixed product: the sum is least when u = v.", "Fixed sum: the product is largest when u = v."], graph("Half of x + 16/x stays above 4, the square root of 16.", { from: 0.3, to: 11, low: 0, high: 8, curves: [{ f: (x) => (x <= 9 ? (x + 16 / x) / 2 : NaN), says: "AM" }], level: [4], up: [[4, "4"]], dots: [[4, 4, "u = v"]] })),
        q("8c800fb8-a2e3-453b-95a4-44e54284e63a", after(plot("x + 4225/x, lowest at x = 65.", (x) => x + 4225 / x, 20, 180, 100, 240, { dots: [[65, 130, "130"]] })), { trap: "4226 comes from 1 and 4225: the largest sum, not the least.", faster: "Equal parts: √4225 = 65, so the least sum is 65 + 65." }),
        q("0f2ce6a6-71c1-45fb-82c3-81255ed845fd", after(plot("a²x + b²y with xy = c², one lowest point.", (x) => x + 1 / x, 0.2, 5, 1, 6, { dots: [[1, 2, "least"]] })), { faster: "Put a = b = c = 1: xy = 1, and the least x + y is 2. Only 2abc gives 2." }),
        q("afb038d3-9f2d-4561-9cdd-ddf30b175eb0", after(plot("The sum of seven squared distances is least at x = 4.", (x) => [1, 2, 3, 4, 5, 6, 7].reduce((s, j) => s + (x - j) ** 2, 0), 1, 7, 0, 110, { dots: [[4, 28, "x = 4"]] })), { faster: "A sum of squared distances is least at the average of 1 to 7, which is 4." }),
        q("97ba57c1-7bc8-44c3-b2cc-882f57139489", after(squareInCircle), { faster: r`The best rectangle is a square with diagonal 4: area $\frac{4^2}{2} = 8$.` }),
      ],
      exam: [
        q("be0cda5e-6ec3-43a6-beff-6c69f6b911bd", bed, { faster: "For a sector made from a wire of length p, the best radius is p/4." }),
        q("4fcc809d-bd05-4956-98b6-71fedbfa3a4a", after(graph("The point (4, 2), the parabola y² = 8x and the shortest join, to (2, 4).", { from: -1, to: 8, low: -1, high: 6, square: true, curves: [{ f: (x) => (x >= 0 ? sqrt(8 * x) : NaN) }, { f: (x) => (x >= 2 && x <= 4 ? 6 - x : NaN), dashed: true }], dots: [[4, 2, "(4, 2)"], [2, 4, ""]] })), { faster: "At (2, 4) the join to (4, 2) is a normal. Its length is √8 = 2√2." }),
        q("a4b82e61-403b-4fd2-9f99-5624b2a89044", after(plot("sin θ + sin θ cos θ is highest at π/3.", (t) => sin(t) + sin(t) * cos(t), 0, PI / 2, 0, 1.6, { dots: [[PI / 3, 1.299, "π/3"]] })), { faster: "Try them: π/6 gives 0.93, π/4 gives 1.21, π/3 gives 1.30, π/2 gives 1." }),
        challenge("a628c288-8728-4de4-a38d-3ccc3b1d4188", after(plan("An equilateral triangle of side 8 with its height.", 8, 7, (at) => [
          poly([at(0, 0), at(8, 0), at(4, 6.93)], { fill: 0, step: 1 }),
          line(at(4, 0), at(4, 6.93), { dashed: true, step: 2 }),
          words(at(2, 3.5)[0] - 12, at(2, 3.5)[1], "8", { side: "end", bold: true, step: 1 }),
          words(at(4, 3)[0] + 10, at(4, 3)[1], "4√3", { side: "start", bold: true, step: 2 }),
        ])), { faster: "Fixed perimeter with a 60° angle: the largest triangle is equilateral, side 8." }),
      ],
      close: [
        wrong("Stopping at x", r`The best $x$ is $\frac{p}{4}$, so the answer is $\frac p4$.`, "Read the question: it may ask the area, the height or the ratio, not x.", plot("The place x and the value at the top are different numbers.", (x) => x * (10 - x), -1, 11, -5, 33, { dots: [[5, 25, "value 25"]], across: [[5, "x = 5"]] })),
        recap("One letter, then Q′ = 0.", "Equal parts: fixed sum or fixed product.", "Best rectangle in a circle is a square.", "Answer what is asked: x or Q."),
        ...homework("9ba6592c-b5cb-4466-a50f-002a91e32597", "2cc3ef12-f638-48da-a431-6903af86ccdb", "e3bc09c2-7e0b-4d65-bbc3-c0595dbbcba7", "c6b1f4d6-e553-4525-8a60-b7f8e1c6a682", "bc4c663d-e933-4c94-afc3-e55e7ad65f11", "5e0f758f-26a0-4df0-9f8b-b96e59c09eb4"),
      ],
    },
    {
      title: "Tangents, normals and rates",
      goal: "Write tangent and normal lines, and link two rates with the chain rule.",
      recall: [
        ask("Slope at a point", "What is the slope of $y = x^2$ at $x = 3$?", "6.", undefined, plot("x² with its tangent at x = 3.", (x) => x * x, -1, 5, -4, 18, { tangents: [{ f: (x) => x * x, at: 3, says: "6" }] })),
        ask("At right angles", "A line has slope 2. What is the slope of a line at right angles to it?", "−1/2.", undefined, graph("Two lines at right angles.", { from: -4, to: 4, low: -3, high: 3, square: true, curves: [{ f: (x) => 2 * x }, { f: (x) => -x / 2 }] })),
      ],
      basic: [
        ask("Try first", "A line of slope 2 passes through (1, 1). What is its equation?", "y = 2x − 1.", undefined, after(graph("The line y = 2x − 1 through (1, 1).", { from: -2, to: 4, low: -3, high: 4, curves: [{ f: (x) => 2 * x - 1 }], dots: [[1, 1, "(1, 1)"]] }))),
        idea("Tangent and normal", r`m = f'(x_1),\quad y - y_1 = m(x - x_1)`, [r`Normal slope $= -\frac1m$ when $m \ne 0$.`, "Tangent parallel to the x-axis: f′ = 0.", "Angle with the x-axis: tan θ = m."], graph("A curve with its tangent and normal at one point.", { from: -1, to: 5, low: -0.5, high: 3.5, square: true, curves: [{ f: (x) => (x * x) / 4, says: "" }, { f: (x) => x - 1, dashed: true }, { f: (x) => 3 - x }], dots: [[2, 1, ""]] })),
        q("aacf8520-a5b0-4a43-bedf-7ac41e10024f", after(plot("The tangent to e to the x at (0, 1) meets the x-axis at −1.", exp, -2.5, 1.5, -0.8, 4, { tangents: [{ f: exp, at: 0 }], dots: [[-1, 0, "−1"]] })), { faster: "The tangent of eˣ at x = 0 is y = x + 1." }),
        q("a8c9317f-15ed-4d88-aedd-75cbe3143163", after(plot("The tangent to x² at (1, 1) is steeper than 60 degrees.", (x) => x * x, -0.5, 2.5, -1, 5, { tangents: [{ f: (x) => x * x, at: 1, says: "slope 2" }], dots: [[1, 1, ""]] })), { trap: "tan θ = 2 is more than √3 ≈ 1.73, so θ is above 60°." }),
        q("79163f45-67d2-4908-8421-0d19f1161bb2", after(plot("The slope of the cubic, −3x² + 6x + 2, is highest at x = 1.", (x) => -3 * x * x + 6 * x + 2, -1, 3, -7, 7, { dots: [[1, 5, "slope 5"]] })), { faster: r`Greatest slope of a cubic is at $x = -\frac{b}{3a} = 1$.` }),
      ],
      build: [
        idea("Related rates", r`\frac{dQ}{dt} = \frac{dQ}{dr}\cdot\frac{dr}{dt}`, ["Write the link between the quantities.", "Differentiate with respect to time.", "Put the values in only after that."], plot("The circle's area grows faster as the radius grows.", (x) => PI * x * x, 0, 4, 0, 50, { tangents: [{ f: (x) => PI * x * x, at: 1 }, { f: (x) => PI * x * x, at: 3 }] })),
        q("dfd0f189-dc08-43a6-9a76-a4c21461e276", after(plot("Circumference against radius is a straight line of slope 2π.", (x) => 2 * PI * x, 0, 5, 0, 34)), { faster: "C = 2πr, so its rate is 2π × 0.7 = 4.4. No radius is needed." }),
        q("b1d730b7-c111-4681-8c7c-e15a6f6b6384", after(plot("Volume of a balloon against radius.", (x) => (4 / 3) * PI * x ** 3, 0, 18, 0, 26000, { tangents: [{ f: (x) => (4 / 3) * PI * x ** 3, at: 15 }] })), { faster: "dV/dt = surface area × dr/dt: 10 = 900π × dr/dt." }),
        q("829b3369-f9b0-43be-a584-0c9f72481b8d", ladder, { trap: "dy/dt comes out negative. The question asks how fast it decreases, so give 8/3." }),
        q("aeda64a9-0342-4709-ae49-5d44a8c821e2", after(plot("Height 75/r² for a fixed volume falls as the radius grows.", (x) => 75 / (x * x), 3, 9, 0, 9, { tangents: [{ f: (x) => 75 / (x * x), at: 5 }], dots: [[5, 3, "(5, 3)"]] })), { faster: "h shrinks in percent twice as fast as r grows. r grows 100% a minute, so h loses 2 × 3." }),
        q("9599d94c-b455-4a48-8faf-58399afcf4a3", after(plot("3x² + 2 near 10.", (x) => 3 * x * x + 2, 9, 11, 240, 370, { dots: [[10, 302, "10"], [10.1, 308.03, ""]] })), { trap: "6 is f′(10) × 0.1, only an estimate. Total change is f(10.1) − f(10)." }),
      ],
      exam: [
        q("82342601-4f99-4ee2-8029-f36b684bca90", after(graph("xy = 25 with its tangent at (5, 5) cutting both axes at 10.", { from: -1, to: 14, low: -1, high: 12, square: true, curves: [{ f: (x) => (x > 0 ? 25 / x : NaN) }, { f: (x) => 10 - x }], areas: [{ f: (x) => 10 - x, from: 0, to: 10 }], dots: [[5, 5, "(5, 5)"]] })), { faster: "Take the point (5, 5): the tangent is x + y = 10, area 50." }),
        q("28bae3f8-07ef-4123-8274-0eaa57af0ed3", { faster: "The slopes come out as m and −1/m, so the product is −1." }),
        challenge("f1adefa5-395d-42dc-bc83-1926eed6cd73", after(plot("All the normals of this curve stay the same distance from the origin.", (x) => (abs(x) <= 1 ? sqrt(1 - x * x) : NaN), -2.4, 2.4, -0.3, 1.8, { tangents: [{ f: (x) => sqrt(1 - x * x), at: 0.6 }, { f: (x) => sqrt(1 - x * x), at: -0.6 }] })), { trap: "The normal is x cos θ + y sin θ = a. Its distance from (0, 0) is a for every θ." }),
      ],
      close: [
        wrong("Normal slope", r`Tangent slope $m$, so normal slope $\frac1m$.`, r`Normal slope is $-\frac1m$: flip it AND change the sign.`, graph("The tangent and the normal meet at a right angle.", { from: -3, to: 3, low: -2.5, high: 2.5, square: true, curves: [{ f: (x) => 2 * x }, { f: (x) => -x / 2 }] })),
        recap("Tangent slope f′, normal slope −1/f′.", "Put values in after differentiating.", "Total change is exact, f′ Δx is only near.", "A falling quantity has a negative rate."),
        ...homework("03bcdb5d-0295-4155-b844-798b70fb233c", "917f904a-c7b4-4862-a3f8-ece349d82261", "df0e8d0a-0dd7-465b-85d2-f4ccc3cc6753", "226b091b-5460-401c-bef9-7a274959eed5", "1e108072-b112-4ad6-a5b3-10d5a0299650", "10a8f810-1e03-4c3d-a706-b6f087c4ebe6"),
      ],
    },
  ]
);
