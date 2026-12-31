import { columns } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const { PI, sin, cos, tan, exp, log, sqrt, abs } = Math;
type Fn = (x: number) => number;
/** Several members of one family of curves. */
const family = (alt: string, list: Fn[], from: number, to: number, low: number, high: number, square = false) =>
  graph(alt, { from, to, low, high, square, curves: list.map((f) => ({ f })) });
/** The terms of an equation as columns: how many times y is differentiated, with the power on top. */
const terms = (...list: [name: string, order: number, says: string][]) => columns(...list.map(([name, order, says]): [string, [number, string][]] => [name, [[order, says]]]));
/** Circles about (0, 0) as their two halves. */
const circles = (...radii: number[]): Fn[] => radii.flatMap((R) => [(x: number) => sqrt(R * R - x * x), (x: number) => -sqrt(R * R - x * x)]);
const through = (...slopes: number[]): Fn[] => slopes.map((m) => (x: number) => m * x);

/** NDA Differential Equations. From /notes/nda-maths/differential-equations and the past questions. */
export const NDA_DIFF_EQUATIONS = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Differential Equations", slug: "nda-diff-equations" },
  [
    {
      title: "Order and degree",
      goal: "Read the order and degree of a differential equation, after clearing roots and fractions.",
      recall: [
        ask("Derivatives", "Which is higher: $y''$ or $(y')^5$?", "y″: it is differentiated twice.", undefined, after(terms(["y″", 2, "power 1"], ["y′", 1, "power 5"]))),
        ask("Clear a power", r`Write $a^{3/2} = b$ without the fraction.`, r`$a^3 = b^2$.`, undefined, after(family("The curves x to the 3 halves and x cubed to the half.", [(x) => (x >= 0 ? x ** 1.5 : NaN)], 0, 3, 0, 6))),
      ],
      basic: [
        ask("Try first", r`In $\left(\frac{d^2y}{dx^2}\right)^3 + \left(\frac{dy}{dx}\right)^4 = 0$, which derivative is highest?`, "The second derivative, with power 3.", undefined, after(terms(["y″", 2, "power 3"], ["y′", 1, "power 4"]))),
        idea("Two numbers", undefined, ["Order: the highest derivative present.", "Degree: the power of THAT derivative.", "Read the degree after clearing roots and fractions.", "A derivative left inside cos or ln: no degree."], terms(["y‴", 3, "order 3"], ["y″", 2, "2"], ["y′", 1, "1"])),
        q("46d62026-2e72-4d7b-b220-07486607bb1d", after(terms(["y⁗", 4, "power 1"], ["y‴", 3, "power 1"], ["y′", 1, "power 2"])), { trap: "The highest is the fourth derivative, and its power is 1." }),
        q("14595dea-789a-443a-9c94-2f2e3b576453", after(terms(["y‴", 3, "power 2"], ["y′", 1, "power 4"])), { trap: "The power 4 belongs to the lower derivative, so the degree is 2.", faster: "Find the highest derivative first, y‴. Only its power, 2, is the degree." }),
      ],
      build: [
        idea("Clear first", r`(y'')^{3/2} = (y')^{5/2} \Rightarrow (y'')^3 = (y')^5`, ["Raise both sides to remove fractions.", "Square away roots.", "Differentiate to remove an integral.", "Multiply out a derivative below."], terms(["y″", 2, "power 3"], ["y′", 1, "power 5"])),
        q("a2746e71-66be-47e2-9f76-94c206385817", after(terms(["y″", 2, "power 3"], ["y′", 1, "power 5"])), { trap: "Square both sides first: the degree is 3, not 3/2 and not 5." }),
        q("7d404b08-fa56-4107-9348-10029c46b77b", after(terms(["y″", 2, "power 5"], ["y′", 1, "power 6"])), { faster: "0.6 = 3/5. Raise to the fifth power: y″ gets power 5." }),
        q("d7d9c2f2-0c90-4086-9dca-d7813911f798", after(terms(["y″", 2, "power 1"])), { trap: "Squaring gives x² = 1 + y″: the power of y″ is 1, not 2." }),
        q("6456711f-3fed-4d27-b545-56f2c77b8de9", after(terms(["y″", 2, "power 3"], ["y′", 1, "power 4"])), { trap: "In NDA practice, 36 in 100 chose 2. Cube first: m = 3, n = 2, so the value is 5." }),
      ],
      exam: [
        q("0ceaba86-b8a4-4380-ac6f-9a92702bd0bb", { trap: "In NDA practice, 57 in 100 chose degree 1. Multiply by y‴ first: y‴ is squared." }),
        q("7ad3b7b6-582a-4242-9f8f-d394ea665873", after(terms(["y″", 2, "power 2"], ["y′", 1, "power 6"])), { trap: "The outer power 3 sits on y′, not on y″." }),
        q("86f037ab-da5c-470e-a864-7b515000227c", after(terms(["y′", 1, "power 4"])), { trap: "dx/dy is 1/y′, so clear it. Note the question asks degree FIRST." }),
        q("922dcff2-dd55-4efd-8029-5a756695ca9d", after(terms(["y″", 2, "order 2"], ["y′", 1, "inside cos"])), { trap: "cos(y′) kills the degree, but the order can still be read." }),
        challenge("ea9e8dd1-1fb9-44dd-b78b-a853f0318cab", after(terms(["y″", 2, "power 3"], ["y′", 1, "power 4"])), { trap: "Differentiate to remove the integral, then cube both sides." }),
      ],
      close: [
        wrong("Highest power as degree", r`$(y''')^2 = (y')^5$ has degree 5.`, "Degree is 2: the power of the highest derivative.", terms(["y‴", 3, "power 2"], ["y′", 1, "power 5"])),
        recap("Order: highest derivative.", "Degree: its power, after clearing.", "A derivative left inside cos or ln: no degree.", "Read whether order or degree comes first."),
        ...homework("48eed135-6a92-4550-a62d-c4de082b7fbe", "00da80f7-36cd-48be-a8a8-067f079d43e4", "04b0baa7-29d5-4e8f-9639-dad0d092100f", "06e96572-8bf5-4a77-9a03-2bfa706dacd5", "102b3747-d11a-4c78-b9ca-a935bc1cab69", "6c5c5be0-fc08-4b05-874f-c8526bcc2a26"),
      ],
    },
    {
      title: "Making the equation",
      goal: "Remove the arbitrary constants of a family and get its differential equation.",
      recall: [
        ask("Count them", r`How many arbitrary constants has $y = mx + c$?`, "Two: m and c.", undefined, family("Several straight lines with different slopes and intercepts.", [(x) => x + 1, (x) => 2 * x - 1, (x) => -x + 2], -3, 3, -4, 5)),
        ask("Twice", r`If $y = Ae^x$, what is $y'$?`, r`$Ae^x$, the same as y.`, undefined, after(family("y equals A times e to the x for three values of A.", [(x) => exp(x), (x) => 2 * exp(x), (x) => -exp(x)], -2, 1.5, -5, 8))),
      ],
      basic: [
        ask("Try first", "All lines through the origin: y = mx. Can you write one equation without m?", "y = x·dy/dx.", undefined, after(family("Lines through the origin.", through(-2, -0.5, 0.5, 2), -3, 3, -3, 3))),
        idea("Remove the constants", r`n \ \text{constants} \Rightarrow \text{differentiate } n \text{ times} \Rightarrow \text{order } n`, ["Differentiate once per constant.", "Then remove the constants.", "The order equals the number of constants."], family("A family of parabolas y = cx².", [(x) => x * x, (x) => 0.5 * x * x, (x) => -x * x], -2, 2, -4, 4)),
        q("69524d79-3944-4e67-bc92-1c88bdeedd78", after(family("Lines through the origin.", through(-2, -0.5, 1, 3), -3, 3, -3, 3)), { faster: "y = mx gives m = y/x, and y′ = m." }),
        q("f85c99f8-8966-4fc4-b472-ff64b6a5a3e1", { faster: "x² = 4ay gives y = cx²: then y′ = 2y/x." }),
      ],
      build: [
        idea("Two constants", r`y = a e^{m_1 x} + b e^{m_2 x} \Rightarrow (m - m_1)(m - m_2) = 0`, [r`$e^{x}, e^{-x}$: $y'' - y = 0$.`, r`$\cos kx, \sin kx$: $y'' + k^2 y = 0$.`, r`$e^{px}(\cos qx, \sin qx)$: $m = p \pm qi$.`], family("Waves and growth curves.", [cos, sin, (x) => exp(x / 2) * cos(x)], -3, 3.5, -4, 4)),
        q("3aa4f925-8457-4d21-b6fc-ceee7915c77e", after(family("y = e to the x plus e to the minus x, and their difference.", [(x) => exp(x) + exp(-x), (x) => exp(x) - exp(-x)], -2, 2, -6, 8)), { faster: "eˣ and e⁻ˣ mean m = ±1, so m² − 1 = 0." }),
        q("25138cf3-2a85-402d-8b17-b4a548767155", after(family("Growing waves e to the x times cos x and sin x.", [(x) => exp(x) * cos(x), (x) => exp(x) * sin(x)], -2, 2, -4, 7)), { faster: "eˣ(cos x, sin x) means m = 1 ± i, so m² − 2m + 2 = 0." }),
        q("7626dcb9-785e-4322-9fa9-d092ffa7ab65", after(family("The sum sin plus cos is one shifted sine.", [(x) => sin(x) + cos(x), (x) => 2 * (sin(x + 1) + cos(x + 1))], 0, 2 * PI, -3, 3)), { trap: "It is √2·A sin(x + C + π/4): two constants, so order 2." }),
        q("3ad5e441-2dc5-4fd7-9b2e-5ae82e3b9493", after(family("Sideways parabolas y² = 4a(x − b).", [(x) => sqrt(x), (x) => -sqrt(x), (x) => sqrt(3 * (x - 1)), (x) => -sqrt(3 * (x - 1))], -0.5, 5, -4, 4)), { faster: "y² = 4a(x − b), so (y²)″ = 0: yy″ + (y′)² = 0." }),
      ],
      exam: [
        q("54a4d934-8474-40b4-ab90-9245e4339c14", after(terms(["a", 1, "1"], ["b", 1, "2"], ["c", 1, "3"], ["d", 1, "4"])), { trap: "d is a constant too: four in all." }),
        q("06ea7125-c115-4a0e-93e7-dc4f6077dbda", after(family("Ellipses with the axes as their own.", [(x) => sqrt(4 - (x * x) / 4), (x) => -sqrt(4 - (x * x) / 4), (x) => 2.5 * sqrt(1 - (x * x) / 4), (x) => -2.5 * sqrt(1 - (x * x) / 4)], -4.5, 4.5, -3, 3, true)), { trap: "x²/a² + y²/b² = 1 has two constants, a and b." }),
        q("02da631a-6ba2-4d7d-8990-be845952a326", after(family("y² = 4a(x − a) for two values of a.", [(x) => sqrt(4 * (x - 1)), (x) => -sqrt(4 * (x - 1)), (x) => sqrt(8 * (x - 2)), (x) => -sqrt(8 * (x - 2))], 0, 6, -6, 6)), { trap: "After removing a, y′ comes out squared: order 1, degree 2." }),
        q("187c8db4-c2ae-481b-bfe8-466987da7b61", after(family("Circles touching the y-axis at the origin.", [1, 2, -1.5].flatMap((a): Fn[] => [(x) => sqrt(a * a - (x - a) ** 2), (x) => -sqrt(a * a - (x - a) ** 2)]), -4, 5, -2.5, 2.5, true)), { faster: "(x − a)² + y² = a² gives x² + y² = 2ax. Differentiate once." }),
        challenge("47ef5963-a5c0-4fae-8e5d-4a4031abee0a", after(family("Circles touching both axes in the first quadrant.", [1, 2].flatMap((a): Fn[] => [(x) => a + sqrt(a * a - (x - a) ** 2), (x) => a - sqrt(a * a - (x - a) ** 2)]), 0, 6, 0, 4.4, true)), { trap: "Only one constant a, yet after removing it y′ is squared." }),
      ],
      close: [
        wrong("One constant short", r`$y = a\cos x + b\sin x + d$ gives order 2.`, "Count d too: three constants, order 3.", family("Waves moved up and down.", [cos, (x) => cos(x) + 1.5, (x) => sin(x) - 1.5], 0, 2 * PI, -3, 3)),
        recap("Order = number of constants.", "Differentiate, then remove the constants.", "cos kx, sin kx: y″ + k²y = 0.", "Merge constants that act as one."),
        ...homework("c191fc49-2ca3-4820-a385-bff078a1c820", "6ece8824-0c48-40fb-93a9-170cda53b3a9", "2701e19b-19ce-4e5a-a472-5c2323dbce95", "6f7c17e7-c9d9-43c6-9284-2417aad31ad7", "9b2b412e-3a51-41bf-b3e9-46c09a887cda", "d5169e43-96e6-4f26-8ab3-55e2ac7cfbe5"),
      ],
    },
    {
      title: "Separate the variables",
      goal: "Put all y with dy and all x with dx, then integrate both sides.",
      recall: [
        ask("Direct", r`Solve $\frac{dy}{dx} = 2x$.`, r`$y = x^2 + c$.`, undefined, after(family("The curves y = x² + c.", [(x) => x * x, (x) => x * x + 2, (x) => x * x - 2], -2.5, 2.5, -3, 6))),
        ask("Log", r`$\int \frac{dy}{y} = ?$`, r`$\ln|y| + c$.`, undefined, after(family("The curve ln x.", [(x) => log(x)], 0.1, 5, -3, 2))),
      ],
      basic: [
        ask("Try first", r`Solve $x\,dy = y\,dx$.`, "y = cx.", undefined, after(family("Lines through the origin.", through(-1.5, -0.5, 0.5, 1.5), -3, 3, -3, 3))),
        idea("Separate, then integrate", r`g(y)\,dy = f(x)\,dx`, ["Move every y to the side with dy.", "Integrate both sides.", "One constant in all is enough.", "Use the given point last."], family("Circles x² + y² = c.", circles(1, 2, 3), -4.5, 4.5, -3.2, 3.2, true)),
        q("8bc5dcfa-36d1-4fbe-a6fa-c2dc00eb773e", after(family("Circles about the origin.", circles(1, 2, 3), -4.5, 4.5, -3.2, 3.2, true)), { trap: "y dy = −x dx: the minus gives circles, not hyperbolas." }),
        q("15cace7b-7f55-4287-ae56-b1a6326a9da5", { trap: "The constant goes with x: tan(x + c), not tan x + c." }),
        q("ac9fa23b-8d82-4d62-8a2f-3b873d953db7", after(family("The curves e^(−2x)/4 + cx + d.", [(x) => exp(-2 * x) / 4, (x) => exp(-2 * x) / 4 + x, (x) => exp(-2 * x) / 4 - 1], -1, 3, -2, 3)), { trap: "In NDA practice, 38 in 100 chose cx² + d. Two integrations give cx + d." }),
        q("a787f5c3-0aee-46e3-8617-8e316987aef7", after(family("The solution rises through y = 0.5 at x = 0.", [(x) => 1 / sqrt(8 - 4 * exp(x))], -2, 0.6, 0, 1.6)), { trap: "∫y⁻³ dy = −1/(2y²): keep both the minus and the 2." }),
      ],
      build: [
        ask("Open the log", r`If $\ln\left(\frac{dy}{dx}\right) = x$, what is $\frac{dy}{dx}$?`, r`$e^x$.`, undefined, after(family("y = e^x + c.", [(x) => exp(x), (x) => exp(x) - 2, (x) => exp(x) + 2], -3, 2, -2, 8))),
        idea("Log or cos of dy/dx", r`\ln y' = ax + by \Rightarrow y' = e^{ax}e^{by}`, ["First get dy/dx by itself.", "Split a power of a sum into a product.", "Then separate."], family("A curve and its shift: the solutions of ln y′ = x − y.", [(x) => log(exp(x) + 1), (x) => log(exp(x) + 4)], -3, 3, 0, 4)),
        q("45947f47-99ae-4239-b0a3-7bfb8b7e3ec4", after(family("Parallel lines of slope e to the a.", [(x) => 2 * x, (x) => 2 * x + 2, (x) => 2 * x - 2], -2, 2, -5, 5)), { faster: "dy/dx = eᵃ is a plain number, so y is a line." }),
        q("11c2e7b7-1139-40ae-91c7-d47e83dd9029", after(family("Solutions of ln y′ = x − y.", [(x) => log(exp(x) + 1), (x) => log(exp(x) + 4)], -3, 3, 0, 4)), { trap: "ln y′ = x − y gives $y' = e^{x-y}$. So $e^y dy = e^x dx$." }),
        q("65c5e7f8-e572-4b1f-a9ab-c1339b188f48", after(family("Solutions of ln y′ = x + y.", [(x) => -log(4 - exp(x)), (x) => -log(8 - exp(x))], -3, 1.2, -3, 1)), { trap: r`$\int e^{-by}dy = -\frac{e^{-by}}{b}$: the sign flips when you move it.` }),
      ],
      exam: [
        q("24a98db5-bbeb-4e53-ac67-0b1a9b840dd7", after(family("y = 2 tan(x/2) − x.", [(x) => 2 * tan(x / 2) - x, (x) => 2 * tan(x / 2) - x + 2], -2.6, 2.6, -6, 8)), { faster: "dy = tan²(x/2) dx, and tan² = sec² − 1." }),
        q("4ca08ebe-44d1-43ed-a873-4f1821bdf138", after(family("The solution curve through (−1, −2).", [(x) => -(x ** 3) / 3 + 1 / (2 * x * x) - 17 / 6], -3, -0.5, -5, 6)), { faster: "Put (−1, −2) into the options: only one is true." }),
        challenge("a1d2ae2c-bfcd-469c-9c32-d16666dec7e6", after(family("The curves x e^(2x) and x ln x.", [(x) => x * exp(2 * x), (x) => x * log(x)], 0.05, 1.2, -1, 8)), { trap: "Differentiate each and compare; do not solve from scratch." }),
      ],
      close: [
        wrong("Constant in the wrong place", r`$\int \frac{dy}{1+y^2} = \int dx \Rightarrow y = \tan x + c$`, r`$\tan^{-1}y = x + c$, so $y = \tan(x+c)$.`, family("tan x shifted sideways and shifted up are different curves.", [(x) => tan(x + 0.8), (x) => tan(x) + 0.8], -1.4, 0.65, -5, 5)),
        recap("y with dy, x with dx.", "Undo ln or cos before separating.", "Integrate, then use the point.", "Add the constant before solving for y."),
        ...homework("0a9bc3f8-848d-40df-b6ec-c750e0d16c49", "0d31554e-8fba-4118-a908-45c2cd709a3f", "0cf1668f-6c00-455f-aab7-e3fc0f9cb243", "32b565fa-9e82-4628-a6fd-15ae9539907c", "aed9c5be-7b7b-43bd-8374-d1034d2c13c4", "fcbec045-f075-4407-b37c-95df58635e10"),
      ],
    },
    {
      title: "Substitution, exact forms and growth",
      goal: "Use v = x + y, d(x/y) and the equation dy/dt = ky.",
      recall: [
        ask("New letter", r`If $v = x + y$, what is $\frac{dv}{dx}$?`, r`$1 + \frac{dy}{dx}$.`, undefined, family("The lines x + y = v.", [(x) => 1 - x, (x) => 2 - x, (x) => -1 - x], -3, 3, -3, 3)),
        ask("Quotient", r`Differentiate $\frac{x}{y}$.`, r`$\frac{y\,dx - x\,dy}{y^2}$.`, undefined, after(family("Lines with x/y constant.", through(0.5, 1, 2), -3, 3, -3, 3))),
      ],
      basic: [
        ask("Try first", r`In $\frac{dy}{dx} = (x+y)^2$, can you separate x and y?`, "Not directly. Put v = x + y.", undefined, after(family("Solutions of y′ = (x + y)²: y = tan(x + c) − x.", [(x) => tan(x) - x, (x) => tan(x + 0.7) - x], -0.8, 0.8, -1.2, 1.5))),
        idea("Substitute the glued part", r`v = y - x \ \text{or}\ x + y`, ["x and y appear only together.", "dv/dx = dy/dx ± 1.", "Separate in v and x, then go back."], family("Solutions of y′ = cos(y − x) + 1.", [(x) => x + 2 * Math.atan(Math.tanh(x / 2)), (x) => x + 2 * Math.atan(Math.tanh((x - 2) / 2))], -3, 3, -5, 5)),
        q("7a0c2752-4dfd-4c2c-b662-e7af36e4fbd2", { faster: "v = x + y gives dv/dy = 2v/(v − 1)." }),
        q("c8ff6708-7257-4c1e-b72c-ff334e6ad3ea", after(family("Solutions of y′ = 1 + x cot(y − x).", [(x) => x + Math.acos(exp((-x * x) / 2) / 2), (x) => x - Math.acos(exp((-x * x) / 2) / 2)], -3, 3, -5, 5)), { trap: "∫tan v dv is ln|sec v|, not ln|cos v|." }),
      ],
      build: [
        idea("Exact forms", r`d\!\left(\frac{x}{y}\right) = \frac{y\,dx - x\,dy}{y^2},\qquad d(xy) = x\,dy + y\,dx`, ["Divide by y² to meet the first one.", "Then both sides integrate at once.", "Mind the order: top and sign."], family("Lines with x/y constant.", through(0.5, 1, 2), -3, 3, -3, 3)),
        q("562774a7-9017-4f9e-96d4-c5ccd74ed00c", after(family("y = x/(c + sin x).", [(x) => x / (2 + sin(x)), (x) => x / (4 + sin(x))], 0, 8, 0, 6)), { trap: "(y dx − x dy)/y² is d(x/y), x on top." }),
        q("a4bf272d-ee19-475f-9620-2e2526590225", after(graph("x/y = 2 − y: the point with x = −3 has y = 3.", { from: -4, to: 2, low: 0, high: 4, curves: [{ f: (x) => 1 + sqrt(1 - x) }], dots: [[1, 1, "(1, 1)"], [-3, 3, "(−3, 3)"]] })), { faster: "x/y = 2 − y. At x = −3: y² − 2y − 3 = 0 with y > 0." }),
        q("d2927f9e-c11c-400e-ac09-4bfb9b639997", after(family("y = φ/(x + c) with φ = 1.", [(x) => 1 / x, (x) => 1 / (x + 1)], 0.2, 4, 0, 4)), { faster: "Try φ = 1: y′ = −y², so y = 1/(x + c). Only the fourth fits." }),
        idea("Linear equation", r`\frac{dy}{dx} + Py = Q,\qquad \text{IF} = e^{\int P\,dx}`, ["Make the coefficient of dy/dx equal to 1.", "Multiply by the factor.", "Then the left side is (y × IF)′.", "Sometimes x is the unknown: write dx/dy + Px = Q."], family("y = x² + c/x for several c.", [(x) => x * x + 1 / x, (x) => x * x, (x) => x * x - 1 / x], 0.3, 2.5, -2, 6)),
        q("0a9f9702-6f91-4b3a-8827-85e0a9aa524e", after(family("y = x² + c/x for several c.", [(x) => x * x + 1 / x, (x) => x * x, (x) => x * x - 1 / x], 0.3, 2.5, -2, 6)), { faster: "Factor x: (xy)′ = 3x², so xy = x³ + c." }),
      ],
      exam: [
        idea("Growth and decay", r`\frac{dy}{dt} = ky \Rightarrow y = y_0 e^{kt}`, ["k > 0 grows, k < 0 decays.", "Half-life: k = ln 2 ÷ half-life.", "Put the start value in first."], graph("A substance halves every 100 years.", { from: 0, to: 300, low: 0, high: 1.15, curves: [{ f: (t) => 0.5 ** (t / 100) }], dots: [[100, 0.5, "½"], [200, 0.25, "¼"]] })),
        q("4c257cc9-f291-4203-a763-523b89be5698", after(graph("ln 5 times 5ˣ.", { from: -0.5, to: 1.2, low: 0, high: 12, curves: [{ f: (x) => log(5) * 5 ** x }], dots: [[0, log(5), "ln 5"], [1, 5 * log(5), "5 ln 5"]] })), { trap: "y(0) is ln 5, so y = ln 5 · 5ˣ, not 5ˣ." }),
        q("adba6a5d-d147-4fa7-ae84-97eff1bceea8", after(graph("x = e^t − 1 reaches 24.", { from: 0, to: 3.6, low: 0, high: 34, curves: [{ f: (t) => exp(t) - 1 }], dots: [[log(25), 24, "24 m"]] })), { faster: "x + 1 = eᵗ, so at x = 24, eᵗ = 25." }),
        challenge("0f2ab26d-85cd-4ef0-b4fe-8e9bf801a877", { faster: "The factor is sec x, so (y sec x)′ = sec²x." }),
      ],
      close: [
        wrong("Sign in d(x/y)", r`$d\left(\frac xy\right) = \frac{x\,dy - y\,dx}{y^2}$`, r`It is $\frac{y\,dx - x\,dy}{y^2}$: the minus is on $x\,dy$.`, family("Lines with x/y constant.", through(0.5, 1, 2), -3, 3, -3, 3)),
        recap("Glued x and y: substitute v.", "y dx − x dy over y² is d(x/y).", "Linear in x: solve dx/dy.", "dy/dt = ky gives $y = y_0e^{kt}$."),
        ...homework("38c9ec71-cb06-4e17-b468-93f24866e8c2", "0ae7d923-924c-4579-ae85-7ff69a196b78", "1a5c006a-55c4-4bd7-9cde-fdc5504a2843", "2c52bbdc-c685-4567-b8d8-77dff79f30e8", "444958ce-bf70-40d3-b48b-a005ea1268a7", "cfb8bb0e-8a47-4bce-93c9-ec95b0a424a0"),
      ],
    },
  ]
);
