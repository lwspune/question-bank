import { coords, dot, line, path, ring } from "../coordinateFigures";
import { columns } from "../figures";
import { ball, solids } from "../geometry";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const { PI, sin, cos, tan, atan, exp, log, sqrt } = Math;
type Fn = (x: number) => number;
/** Several members of one family of curves. */
const family = (alt: string, list: Fn[], from: number, to: number, low: number, high: number) =>
  graph(alt, { from, to, low, high, curves: list.map((f) => ({ f })) });
/** The derivatives in an equation as columns: each column is as tall as the power on that derivative. */
const terms = (...list: [name: string, power: number, says: string][]) => columns(...list.map(([name, power, says]): [string, [number, string][]] => [name, [[power, says]]]));
const through = (...slopes: number[]): Fn[] => slopes.map((m) => (x: number) => m * x);

/** MHT-CET Maths, Differential Equations. From /notes/mht-cet-maths/differential-equations and the past questions. */
export const CET_MATHS_DIFFERENTIAL_EQUATIONS = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Differential Equations", slug: "cet-maths-differential-equations" },
  [
    {
      title: "Order and degree",
      goal: "Read order and degree after clearing roots and fractions, and count the true constants.",
      recall: [
        ask("Which is higher?", "Which is the higher derivative: $y''$ or $(y')^5$?", "y″. It is differentiated twice.", undefined, after(terms(["y″", 1, "power 1"], ["y′", 5, "power 5"]))),
        ask("Join the constants", r`How many constants does $y = c_1 e^{x + c_2}$ really have?`, r`One: $y = (c_1e^{c_2})\,e^x$.`, undefined, after(family("Curves y = k times e to the x for three values of k.", [(x) => exp(x), (x) => 2 * exp(x), (x) => 4 * exp(x)], -2, 1.2, 0, 10))),
      ],
      basic: [
        ask("Try first", r`In $(y'')^3 + (y')^4 = 0$, what are the order and degree?`, "Order 2, degree 3.", undefined, after(terms(["y″", 3, "power 3"], ["y′", 4, "power 4"]))),
        idea("Two numbers", undefined, ["Order: the highest derivative present.", "Degree: the power of THAT derivative.", "First clear roots and fraction powers.", "Derivative inside sin, log or e: no degree."], terms(["y‴", 3, "order 3"], ["y″", 2, "order 2"], ["y′", 1, "order 1"])),
        q("7590dfcb-2a7b-4144-9b11-c3ce3edfd879", after(terms(["y‴", 7 / 3, "power 7/3"], ["y′", 5, "power 5"])), { trap: "The power 5 is the biggest number, but it sits on the lower derivative.", faster: "Keep the 7/3 power alone on one side, then cube: degree 7." }),
        q("56099c54-db36-43a9-a6b8-3ab08d292aff", after(terms(["y‴", 2 / 3, "2/3"], ["y″", 1, "power 1"], ["y′", 1, "power 1"])), { trap: "2/3 is not a degree. Keep the 2/3 power alone, then cube: y‴ is squared." }),
        q("1419add9-100a-44cf-90c4-97ced41f9b06", undefined, { trap: "y′ is also inside an exponent, so the degree cannot be read." }),
      ],
      build: [
        idea("Clear first", r`\sqrt{y''} = \sqrt[5]{y'} \Rightarrow (y'')^5 = (y')^2`, ["Raise both sides to the LCM of the roots.", "Multiply out a derivative in the bottom.", "Only then read the degree."], terms(["y″", 5, "power 5"], ["y′", 2, "power 2"])),
        q("838fabe7-9a5e-4c5c-8cea-f57ed6c2b1bb", after(terms(["y″", 5, "power 5"], ["y′−5", 2, "power 2"])), { faster: "Roots 2 and 5: raise to the 10th power in one step." }),
        q("61cf70ca-8da9-43e4-bea2-5c79c2a72b5c", after(terms(["y‴", 2, "power 2"], ["y″", 5, "power 5"])), { trap: "29 is 5² + 2². The 5 sits on y″, which is not the highest." }),
        q("f86a856f-c16f-4d06-b834-db23edb0d58a", after(terms(["y″", 3, "power 3"], ["y′", 2, "power 2"])), { faster: "Square once: y″ is cubed. No other step touches y″." }),
      ],
      exam: [
        idea("Order of a family", r`\text{order} = \text{number of independent constants}`, ["Join constants that only act together.", r`$C_1 + C_2$ is one. $C_3e^{x+C_4}$ is one.`, "For degree, make the equation first."]),
        q("46fa8d47-ff95-468f-b5df-f7dd5672ab1a", after(family("All these constants give only curves y = k e^x.", [(x) => 2 * exp(x), (x) => 5 * exp(x), (x) => -3 * exp(x)], -2, 0.8, -8, 12)), { trap: "Four letters C, but the whole right side is one number times eˣ." }),
        q("419f38fe-65e7-4bb9-9fc9-2e074aa4b240", after(coords("The curves y squared = 2c(x + root c) for c = 1 and 2.", { x: [-2, 5], y: [-3.6, 3.6] }, ...[1, 2].map((c) => path((t) => [(t * t) / (2 * c) - sqrt(c), t], -3.6, 3.6)))), { trap: "One constant, so order 1. The root over c = yy′ must be squared away." }),
        q("2d0000e9-20b8-4e25-8c6a-8941863c7778", after(family("e to the minus x and e to the minus 3x.", [(x) => exp(-x), (x) => exp(-3 * x)], -0.5, 2, 0, 4)), { trap: "−1, −3 are the powers of e. The question writes e to the −mx, so m = 1, 3." }),
        challenge("29ba8c9a-7398-47b5-90f4-c92e081f774a", undefined, { trap: "dx/dy is 1/y′. Clear that fraction too, or y′¹⁸ goes missing." }),
      ],
      close: [
        wrong("Biggest power as degree", r`$(y''')^2 = (y')^5$ has degree 5.`, "Degree 2: the power of the highest derivative.", terms(["y‴", 2, "power 2"], ["y′", 5, "power 5"])),
        recap("Order: highest derivative.", "Degree: its power, after clearing.", "Derivative inside a function: no degree.", "Join constants before counting."),
        ...homework("0919fd6b-4104-4348-9b5c-33a6b961baea", "d4203ec3-ee7c-4fd6-b028-6eb7ac1f7c91", "b85c7fe8-879f-4c45-a58d-3cb611d6f160", "635f9d0f-d604-4e0a-8de0-7eaa7fe65cc5", "752cfa53-f9d5-420c-a23d-0638cd7fe349", "019d7f49-3dd9-48b4-9f68-ec02882c8680"),
      ],
    },
    {
      title: "Making the equation",
      goal: "Remove the constants of a family of curves: lines, circles, parabolas and others.",
      recall: [
        ask("Count them", r`How many arbitrary constants has $y = mx + c$?`, "Two: m and c.", undefined, family("Straight lines with different slopes and intercepts.", [(x) => x + 1, (x) => 2 * x - 1, (x) => -x + 2], -3, 3, -4, 5)),
        ask("Twice", r`If $y = \cos x$, what is $y''$?`, r`$-\cos x = -y$.`, undefined, after(family("cos x and its second derivative, minus cos x.", [cos, (x) => -cos(x)], -PI, PI, -1.4, 1.4))),
      ],
      basic: [
        ask("Try first", "All lines through the origin: y = mx. Write one equation without m.", r`$y = x\,\frac{dy}{dx}$.`, undefined, after(family("Lines through the origin.", through(-2, -0.5, 0.5, 2), -3, 3, -3, 3))),
        idea("Remove the constants", r`n \text{ constants} \Rightarrow \text{differentiate } n \text{ times}`, ["Differentiate once for each constant.", "Then remove the constants.", "A fixed function like eˣ is not a constant."], family("Parabolas y = cx squared.", [(x) => x * x, (x) => 0.5 * x * x, (x) => -x * x], -2, 2, -4, 4)),
        q("38c3b8a2-27d7-4bd2-95aa-d5b488e3c3c8", after(family("Cosine waves of different height and shift.", [(x) => 2 * cos(x), (x) => cos(x + 1), (x) => 1.5 * cos(x - 2)], -PI, PI, -2.4, 2.4)), { faster: "Any cos(x + b) differentiated twice is minus itself." }),
        q("6b423349-ac30-4e8c-8fd3-49a70506e6f7", after(family("Curves y = c1 times e to the c2 x.", [(x) => exp(x), (x) => 2 * exp(-x), (x) => 3 * exp(x / 2)], -1.5, 1.5, 0, 8)), { faster: "Try y = eˣ. Only yy″ = (y′)² is true for it." }),
        q("e0eb39a6-cfb7-4cae-b43e-f4c5ac6da886", after(family("Curves x squared y = 4 e to the x + c.", [(x) => (4 * exp(x)) / (x * x), (x) => (4 * exp(x) + 8) / (x * x)], 0.8, 3.2, 0, 24)), { trap: "Only c is arbitrary. The 4eˣ stays after you differentiate." }),
      ],
      build: [
        idea("Two constants", r`y = e^{px}(a\cos qx + b\sin qx) \Rightarrow m = p \pm qi`, [r`Roots $m_1, m_2$: $(m - m_1)(m - m_2) = 0$.`, r`$m^2$ stands for $y''$, $m$ for $y'$.`, "Lines through a point: one constant, the slope."], family("Growing waves e to the x cos x and e to the x sin x.", [(x) => exp(x) * cos(x), (x) => exp(x) * sin(x)], -2, 2, -4, 7)),
        q("dd183152-945c-4a1e-a1ea-f3428277e54a", after(family("e to the x times (cos x + sin x), and times (cos x − sin x).", [(x) => exp(x) * (cos(x) + sin(x)), (x) => exp(x) * (cos(x) - sin(x))], -2, 1.6, -5, 7)), { faster: "eˣ with cos x, sin x means m = 1 ± i, so m² − 2m + 2 = 0." }),
        q("987bd3c7-e0de-4fc0-913e-43c2b6dc2042", after(coords("A circle and an ellipse, both of the form A x squared + B y squared = 1.", { x: [-3, 3], y: [-1.6, 1.6] }, ring(0, 0, 1), path((u) => [2.4 * cos(u), 1.3 * sin(u)], 0, 2 * PI))), { faster: "Try the circle x² + y² = 1. Only one option is true for it." }),
        q("38078696-900a-45fb-9361-05d169647f5b", after(coords("Lines through the point (1, −1).", { x: [-3, 5], y: [-4, 2] }, [line(3, 1, -2), line(1, 1, 0), line(1, 2, 1)], dot(1, -1, "(1, −1)"))), { trap: "y = (x − 1)y′ goes through (1, 0), not (1, −1)." }),
      ],
      exam: [
        idea("Draw, then write", undefined, ["Draw the family. Write its equation.", "Count the constants left.", "Vertex at origin, axis +Y: x² = 4by, one constant.", "Axis parallel to Y: y = ax² + bx + c, three."], family("Parabolas with vertex at the origin.", [(x) => x * x, (x) => x * x / 3, (x) => 2 * x * x], -2, 2, 0, 5)),
        q("a0a1c851-dec9-4f36-8d52-aa8405fc64d9", after(coords("Circles through the origin with centres on the x axis.", { x: [-4, 5], y: [-2.5, 2.5] }, ring(1, 0, 1), ring(2, 0, 2), ring(-1.5, 0, 1.5), dot(0, 0, "O"))), { trap: "y² differentiates to 2yy′. Drop the 2 and you get option A." }),
        q("a95eb632-a26b-4c55-9d5c-20820d3ade9e", after(family("Parabolas with axis parallel to the y axis, anywhere.", [(x) => x * x, (x) => -(x - 1) * (x - 1) + 2, (x) => (x + 1) * (x + 1) / 2 - 2], -3, 3, -3, 4)), { faster: "y = ax² + bx + c: differentiate three times and all are gone." }),
        q("5d27e10b-f226-4e28-a20d-abbc5d70adc4", after(coords("Circles with centres on the line y = 5 that touch the x axis.", { x: [-6, 18], y: [-0.5, 10.5] }, line(0, 1, -5, { dashed: true }), ring(0, 5, 5), ring(11, 5, 5))), { trap: "Touching the x axis fixes the radius at 5. Only the centre's x is free." }),
        challenge("2f01c289-0f27-42e5-881c-0ec49fcc7902", after(coords("Tangent lines to the circle x squared + y squared = 1.", { x: [-3, 3], y: [-1.8, 1.8] }, ring(0, 0, 1), [line(0, 1, -1), line(0.6, 0.8, -1), line(1, -1, sqrt(2))])), { faster: "A tangent is y = mx ± √(1 + m²). Put m = y′ and square." }),
      ],
      close: [
        wrong("Killing the function", r`$x^2y = 4e^x + c$ gives $(x^2y)' = 0$.`, r`$x^2y' + 2xy = 4e^x$. Only c goes.`, family("Curves x squared y = 4 e to the x + c.", [(x) => (4 * exp(x) - 6) / (x * x), (x) => (4 * exp(x)) / (x * x), (x) => (4 * exp(x) + 10) / (x * x)], 0.8, 3.2, 0, 24)),
        recap("Constants = times you differentiate.", "Draw the family first.", "cos, sin with eᵖˣ: m = p ± qi.", "Test options with one easy member."),
        ...homework("29455c4c-50f6-4de2-b794-f334d3f0e324", "82bbcc59-2fb0-43de-9420-954c015d0686", "86c62b6e-ddc0-4dca-8392-5800179c15bc", "51636ed3-f20c-4932-b760-95eed4f09acc", "816d6479-e981-42ef-b10e-3c6981397d22", "23b53ab6-1509-4f09-8ab3-71cc8e2e6e21"),
      ],
    },
    {
      title: "Separate the variables",
      goal: "Put all y with dy and all x with dx, integrate, then use the given point.",
      recall: [
        ask("Log", r`$\int \frac{dy}{y+3} = ?$`, r`$\log|y+3| + c$.`, undefined, after(family("The curve log of y + 3.", [(x) => log(x + 3)], -2.9, 3, -2.5, 2))),
        ask("Inverse tan", r`$\int \frac{dy}{1+y^2} = ?$`, r`$\tan^{-1}y + c$.`, undefined, after(family("The curve tan inverse.", [(x) => atan(x)], -5, 5, -1.7, 1.7))),
      ],
      basic: [
        ask("Try first", r`Solve $x\,dy = y\,dx$.`, "y = cx.", undefined, after(family("Lines through the origin.", through(-1.5, -0.5, 0.5, 1.5), -3, 3, -3, 3))),
        idea("Separate, then integrate", r`g(y)\,dy = f(x)\,dx`, ["First get every y with dy.", "Integrate both sides.", "One constant is enough.", "Use the given point at the end."], coords("Circles about the origin.", { x: [-4, 4], y: [-2.3, 2.3] }, ring(0, 0, 1), ring(0, 0, 2))),
        q("3c622f70-eddd-482a-b694-d45a50e3af1f", after(family("Solutions of e to the y = e to the x + x cubed over 3 + c.", [(x) => log(exp(x) + x ** 3 / 3 + 2), (x) => log(exp(x) + x ** 3 / 3 + 6)], -1.5, 2.5, 0, 3.5)), { faster: "Take e⁻ʸ common: eʸ dy = (eˣ + x²) dx." }),
        q("61f4b2f2-7b26-44d0-8863-cda8019a760c", after(graph("x squared y = 4 passes through (2, 1).", { from: 0.5, to: 5, low: 0, high: 5, curves: [{ f: (x) => 4 / (x * x) }], dots: [[2, 1, "(2, 1)"]] })), { faster: "Put (2, 1) in the options. Only one is true." }),
        q("e079f937-b313-4148-aa26-682310b623a8", after(family("y = x log x − x + c.", [(x) => x * log(x) - x, (x) => x * log(x) - x + 2], 0.05, 4, -1.5, 4)), { trap: "1/x is the derivative of log x, not its integral." }),
      ],
      build: [
        idea("Value at a point", r`\int \frac{dy}{y+a} = \int f(x)\,dx`, ["Take y + a together: its integral is a log.", "Join the logs into a product.", "Find the constant from the start point.", "Then put in the new x."], family("y = 5 e to the x − 3 and others.", [(x) => 2 * exp(x) - 3, (x) => 5 * exp(x) - 3], -2, 1, -3.5, 10)),
        q("c7e2b622-de93-4f37-a65a-847fe65df785", after(graph("y = 5 e to the x − 3 from (0, 2) to (log 2, 7).", { from: 0, to: 1, low: -1, high: 11, curves: [{ f: (x) => 5 * exp(x) - 3 }], level: [7], up: [[2, "2"], [7, "7"]], across: [[log(2), "log 2"]], dots: [[0, 2, ""], [log(2), 7, ""]] })), { faster: "y + 3 grows like eˣ: 5 becomes 10 at x = log 2." }),
        q("4a357550-5a03-401c-9a11-dfacfc3cb97f", after(graph("y = 4 over (2 + sin x) − 1 from (0, 1).", { from: 0, to: 2, low: 0, high: 1.4, curves: [{ f: (x) => 4 / (2 + sin(x)) - 1 }], up: [[1, "1"]], dots: [[0, 1, ""], [PI / 2, 1 / 3, "1/3"]] })), { faster: "(y + 1)(2 + sin x) never changes. It is 4 at x = 0." }),
        q("bd38ea23-8da9-488e-b1fa-7ebc282e5307", after(family("y with (1 + sin x)(1 + cos y) = 2 and 1.", [(x) => Math.acos(2 / (1 + sin(x)) - 1), (x) => Math.acos(1 / (1 + sin(x)) - 1)], 0.05, 3.1, 0, 3.2)), { trap: "The two logs add, so the insides multiply. Option B adds them." }),
      ],
      exam: [
        idea("First open it up", undefined, ["log(dy/dx) = … : raise e to both sides.", "Split eᵃ⁺ᵇ into eᵃ × eᵇ.", "Sum or difference of sines: make a product.", "Circle or hyperbola? Read it after the constant."], family("Two solutions of log y′ = x − y.", [(x) => log(exp(x) + 1), (x) => log(exp(x) + 4)], -3, 3, 0, 4)),
        q("0476d307-df31-4764-9f65-63f31c70a4c0", after(family("Curves for log y′ = x + y, that is a = b = 1.", [(x) => -log(4 - exp(x)), (x) => -log(8 - exp(x))], -3, 1.2, -3, 1)), { trap: "Taking eᵇʸ to the left makes it e⁻ᵇʸ." }),
        q("b795231f-4d06-4f59-96a6-f3b18407c082", after(coords("x squared − y squared = 1.", { x: [-5, 5], y: [-3, 3] }, path((t) => [Math.cosh(t), Math.sinh(t)], -2.5, 2.5), path((t) => [-Math.cosh(t), Math.sinh(t)], -2.5, 2.5))), { trap: "x² = 1 + y² is x² − y² = 1. The minus rules out the circle." }),
        q("d1c4953c-405c-49f8-8a3f-cf540f87bbc0", after(family("log tan(y/4) = c − 2 sin(x/2).", [(x) => 4 * atan(exp(-2 * sin(x / 2))), (x) => 4 * atan(exp(1 - 2 * sin(x / 2)))], 0, 12, 0, 6.5)), { trap: "∫cosec(y/2) dy = 2 log tan(y/4). The angle halves to y/4." }),
        challenge("29c999f7-484d-44cd-a839-12b074b25e61", after(graph("y + log y = 2 − e to the x cos squared x through (0, 1).", { from: 0, to: 1.5, low: 0, high: 2, curves: [{ f: (x) => { const k = 2 - exp(x) * cos(x) ** 2; let y = 1; for (let i = 0; i < 60; i++) y -= (y + log(y) - k) / (1 + 1 / y); return y; } }], up: [[1, "1"]], dots: [[0, 1, ""]] })), { faster: "eˣ(cos²x − sin 2x) is the derivative of eˣ cos²x." }),
      ],
      close: [
        wrong("Two constants, or none", r`$e^y = e^x$, so $y = x$.`, r`$e^y = e^x + c$. Keep one $c$, then use the point.`, family("e to the y = e to the x + c for several c.", [(x) => x, (x) => log(exp(x) + 2), (x) => log(exp(x) + 5)], -2, 2, -2, 3)),
        recap("y with dy, x with dx.", "Open log or e before separating.", "Integrate, add c, use the point.", "Check the point in the options."),
        ...homework("ac97a151-8d04-4dd2-8deb-ef84547a9366", "c356cdb3-ef87-4f7f-91d6-7b86d42b4a45", "343d4f04-c9b6-4c5d-b5a6-7ad1ed9234d3", "84b45c6e-4606-4add-a524-ed8bbe711d96", "93a3f3f3-0b37-4f0a-9753-796ef092e98f", "417465dd-eccb-42fb-ba06-b6844773aec2"),
      ],
    },
    {
      title: "Substitutions",
      goal: "Use v = x + y when x and y are glued, and y = vx when only y/x appears.",
      recall: [
        ask("New letter", r`If $v = x + y$, what is $\frac{dv}{dx}$?`, r`$1 + \frac{dy}{dx}$.`, undefined, family("The lines x + y = v.", [(x) => 1 - x, (x) => 2 - x, (x) => -1 - x], -3, 3, -3, 3)),
        ask("Product rule", r`If $y = vx$ and v depends on x, what is $\frac{dy}{dx}$?`, r`$v + x\frac{dv}{dx}$.`, undefined, after(family("Lines y = vx for three values of v.", through(0.5, 1, 2), -3, 3, -3, 3))),
      ],
      basic: [
        ask("Try first", r`In $\frac{dy}{dx} = (x+y)^2$, can you separate x and y?`, "Not yet. First put v = x + y.", undefined, after(family("The lines x + y = v, along each the slope is the same.", [(x) => 0.5 - x, (x) => 1 - x, (x) => -0.5 - x], -2, 2, -2, 2))),
        idea("x and y glued", r`v = ax + by + c`, ["x and y appear only together.", r`$\frac{dv}{dx} = a + b\,\frac{dy}{dx}$.`, "Separate in v and x.", "Put x and y back at the end."], family("Solutions of y′ = (x + y) squared.", [(x) => tan(x) - x, (x) => tan(x + 0.7) - x], -0.8, 0.8, -1.2, 1.5)),
        q("98b07cb6-d9cc-4c3f-8e5c-6a035f6041fe", after(family("y = tan(x + c) − x.", [(x) => tan(x) - x, (x) => tan(x - 0.5) - x, (x) => tan(x + 0.5) - x], -0.9, 0.9, -1.6, 1.6)), { trap: "The constant goes inside with x, not after tan x." }),
        q("0524b18a-8d5f-443d-82a3-eaca4b0d2c89", after(family("y = 2 tan inverse (x + c) − x.", [(x) => 2 * atan(x) - x, (x) => 2 * atan(x + 2) - x, (x) => 2 * atan(x - 2) - x], -4, 4, -3, 4)), { faster: "1 + cos v = 2 cos²(v/2), so you integrate half of sec²." }),
        q("9ef526f6-a972-4e21-aa12-ed0f58a2d809", after(family("y = − log(−x − c) − x.", [(x) => -log(-x) - x, (x) => -log(1 - x) - x], -3, -0.05, -1, 5)), { faster: "dy/dx + 1 is already dv/dx. So dv/dx = eᵛ." }),
      ],
      build: [
        ask("Only y/x?", r`Is $\frac{dy}{dx} = \frac{x^2 + y^2}{xy}$ a function of $\frac{y}{x}$ alone?`, r`Yes: $\frac{x}{y} + \frac{y}{x}$.`, undefined, after(family("Rays y = vx, along each the slope is the same.", through(-2, -1, 1, 2), -3, 3, -3, 3))),
        idea("Homogeneous: y = vx", r`v + x\frac{dv}{dx} = g(v) \Rightarrow \frac{dv}{g(v) - v} = \frac{dx}{x}`, ["It can be written using y/x alone.", "y = vx gives dy/dx = v + x dv/dx, not dv/dx.", "Use the point after v = y/x is back."]),
        q("1183e498-fdf0-4acb-82bb-6257e6ed605d", after(family("y = x e to the cx.", [(x) => x * exp(x / 2), (x) => x * exp(x), (x) => x * exp(-x)], 0, 2, 0, 8)), { trap: "log y − log x is log(y/x). Options A and B turn it upside down." }),
        q("ff112dc5-1b92-4c5e-b445-31f4b0295d5d", after(coords("y squared = x squared (c − 2 log x).", { x: [-1, 5], y: [-2.8, 2.8] }, ...[1, 3].map((c) => path((v) => [exp((c - v * v) / 2), v * exp((c - v * v) / 2)], -4, 4)))), { trap: "g(v) − v is −1/v here. Lose the minus and the sign of y² flips." }),
        q("a24724c1-1a27-41d0-963a-930eb94214e8", after(graph("y squared = x to the 4 − x squared through (1, 0).", { from: 1, to: 2, low: -0.4, high: 3.6, curves: [{ f: (x) => sqrt(x ** 4 - x * x) }], across: [[1.5, "1.5"]], dots: [[1, 0, "(1, 0)"]] })), { trap: "Every option passes through (1, 0). The working has to decide." }),
      ],
      exam: [
        q("317f5b2c-1424-4394-97c1-93180d947e56", after(graph("y = x sin inverse (log x + 1/2) through (1, π/6).", { from: 0.7, to: 1.6, low: -0.1, high: 2.4, curves: [{ f: (x) => x * Math.asin(log(x) + 0.5) }], dots: [[1, PI / 6, "(1, π/6)"]] })), { faster: "y/x cancels v on both sides: x dv/dx = sec v at once." }),
        q("9d2515e5-aed9-444b-86c0-79fad608cb3a", after(coords("The spiral r = e to the angle.", { x: [-26, 14], y: [-8, 12] }, path((u) => [exp(u) * cos(u), exp(u) * sin(u)], -3, PI))), { trap: "Keep the root in log √(x² + y²). Without it you get option D." }),
        q("965de613-c3b3-41a2-9cd9-d1c6c58128ba", after(graph("3x + 27y = tan(3x + π/4).", { from: -0.1, to: 0.2, low: -0.1, high: 0.45, curves: [{ f: (x) => (x < 0 ? NaN : (tan(3 * x + PI / 4) - 3 * x) / 27) }], up: [[1 / 27, "1/27"]], dots: [[0, 1 / 27, ""]] })), { trap: "dv/dx = 1 + 9v², so the integral is ⅓ tan⁻¹ 3v." }),
        challenge("9dbca263-f00a-4a0f-9c51-9181865e805a", after(graph("log y − x squared over 2y squared = −1/2, both signs of x.", { from: -5.5, to: 5.5, low: 0, high: 3.4, curves: [{ f: (x) => { let [lo, hi] = [0.5, 4]; for (let i = 0; i < 60; i++) { const y = (lo + hi) / 2; if (2 * y * y * (log(y) + 0.5) > x * x) hi = y; else lo = y; } return lo; } }], level: [exp(1)], dots: [[-sqrt(3) * exp(1), exp(1), "−√3 e"], [sqrt(3) * exp(1), exp(1), "√3 e"]] })), { trap: "x² = 3e², so x can be plus or minus." }),
      ],
      close: [
        wrong("Forgetting the v", r`$y = vx \Rightarrow \frac{dy}{dx} = \frac{dv}{dx}$`, r`$\frac{dy}{dx} = v + x\frac{dv}{dx}$.`, family("Lines y = vx.", through(0.5, 1, 2), -3, 3, -3, 3)),
        recap("Glued x and y: v = ax + by + c.", "Only y/x: put y = vx.", "dv/dx = a + b dy/dx: keep a and b.", "Back to x and y before the point."),
        ...homework("aae254de-c61f-44ab-884e-9d956d95ad87", "ba2aafec-b1dc-4ace-8ec7-468e7354a660", "e3695d57-2e00-45b0-b6b5-7683acaeb4ac", "f35f0838-096a-43f5-af04-6c13ebbccd2e", "346a8a80-5a74-4436-90c0-cd771f1aae8d", "ed692017-90e0-4c40-b8b5-f0c83cc8a069"),
      ],
    },
    {
      title: "Linear equations",
      goal: "Find the integrating factor, also when x is the unknown or y has a power.",
      recall: [
        ask("e and log", r`Simplify $e^{2\log x}$.`, r`$x^2$.`, undefined, after(family("The curve x squared.", [(x) => x * x], 0, 3, 0, 9))),
        ask("Product rule", r`What is $\frac{d}{dx}(xy)$?`, r`$x\frac{dy}{dx} + y$.`, undefined, after(graph("A rectangle x by y under the curve y.", { from: 0, to: 4, low: 0, high: 4, curves: [{ f: (x) => 1 + 2 / (x + 0.5) }], areas: [{ f: () => 1.8, from: 0, to: 2, says: "xy" }] }))),
      ],
      basic: [
        ask("Try first", r`In $x\frac{dy}{dx} + y = x$, is the left side one derivative?`, r`Yes: $(xy)'$. So $xy = \frac{x^2}{2} + c$.`, undefined, after(family("y = x over 2 + c over x.", [(x) => x / 2 + 1 / x, (x) => x / 2, (x) => x / 2 - 1 / x], 0.3, 3, -2, 4))),
        idea("The linear form", r`\frac{dy}{dx} + Py = Q,\qquad \text{IF} = e^{\int P\,dx}`, ["Make the coefficient of dy/dx equal to 1.", "Then read P, with its sign.", "y × IF = ∫ Q × IF dx + c."], family("y = x squared + c over x.", [(x) => x * x + 1 / x, (x) => x * x, (x) => x * x - 1 / x], 0.3, 2.5, -2, 6)),
        q("effa476c-ab5d-4cd6-b83b-d13778cff0c6", after(family("y = x² log x over 4 − x² over 16 + c over x².", [(x) => (x * x * log(x)) / 4 - (x * x) / 16 + 1 / (x * x), (x) => (x * x * log(x)) / 4 - (x * x) / 16], 0.6, 3, -0.5, 3)), { faster: "P = 2/x, and n/x always gives IF = xⁿ." }),
        q("0e4cf7c1-5a73-49e8-af22-da427952baff", after(graph("The integrating factor e to the x over x.", { from: 0, to: 4, low: 0, high: 15, curves: [{ f: (x) => exp(x) / x }] })), { trap: "y/x on the right has y in it. Bring it left first: P = 1 − 1/x." }),
        q("5885e09a-93d2-4a99-8682-00e80577f897", after(family("y(1 + x cubed) = x + c.", [(x) => (x + 1) / (1 + x ** 3), (x) => x / (1 + x ** 3), (x) => (x + 2) / (1 + x ** 3)], 0, 3, 0, 2.4)), { faster: "IF = 1 + x³ cancels the bottom of Q: ∫1 dx = x." }),
      ],
      build: [
        idea("Value at a point", r`y \cdot \text{IF} = \int Q \cdot \text{IF}\,dx + c`, ["Write the general solution.", "Put the given point to get c.", "Only then put the new x."], family("x squared y = x to the 4 over 4 + c.", [(x) => x * x / 4 + 0.75 / (x * x), (x) => x * x / 4], 0.4, 3, 0, 5)),
        q("869a610a-5663-435e-88b5-3cae79f73dd1", after(family("y = (x + 1)(e to the x + c).", [(x) => (x + 1) * exp(x), (x) => (x + 1) * (exp(x) - 1), (x) => (x + 1) * (exp(x) + 1)], -2, 1, -1.5, 6)), { trap: "P is −1/(x + 1), so IF is 1/(x + 1), not x + 1." }),
        q("00785bed-4ace-4d6b-a922-bea6023d2d8d", after(graph("x squared y = x to the 4 over 4 + 3/4 through (1, 1).", { from: -0.35, to: 2.2, low: -0.6, high: 5, curves: [{ f: (x) => (x <= 0 ? NaN : x * x / 4 + 0.75 / (x * x)) }], up: [[1, "1"], [49 / 16, "49/16"]], across: [[0.5, "½"], [1, "1"]], dots: [[1, 1, ""], [0.5, 49 / 16, ""]] })), { trap: "Divide by x first: P = 2/x and Q = x." }),
        q("7433d243-f4df-4df4-a2f1-6b06e2a41c6a", after(graph("y sin x = 2x squared − π squared over 2.", { from: 0.4, to: 2.4, low: -11, high: 11, curves: [{ f: (x) => (2 * x * x - (PI * PI) / 2) / sin(x) }], dots: [[PI / 2, 0, "(π/2, 0)"]] })), { faster: "The left side is already (y sin x)′. No IF needed." }),
      ],
      exam: [
        idea("x as the unknown", r`\frac{dx}{dy} + P(y)\,x = Q(y)`, ["y has powers or sits in a function: flip.", "P and Q now use y only.", "x × IF = ∫ Q × IF dy + c."], family("x = c e to the y − y − 1, drawn with y across.", [(y) => exp(y) - y - 1, (y) => 2 * exp(y) - y - 1], -2, 1.5, -0.5, 5)),
        q("fa44b20a-a320-4264-9d12-9b5bd698a0ed", after(family("x = c e to the y − y − 1, with y across.", [(y) => exp(y) - y - 1, (y) => 2 * exp(y) - y - 1, (y) => -y - 1], -2, 1.5, -3, 5)), { faster: "Differentiate B: 1 + y′ = (x + y + 1)y′, so (x + y)y′ = 1." }),
        q("469720cf-e2f9-4476-92ea-14f1e673242d", after(graph("x = 2y − y squared passes (1, 1) and (−3, 3).", { from: -4, to: 1, low: -0.5, high: 4, curves: [{ f: (x) => 1 + sqrt(1 - x) }], across: [[1, "1"]], dots: [[1, 1, ""], [-3, 3, "(−3, 3)"]] })), { faster: "x/y = 2 − y. At x = −3: y² − 2y − 3 = 0, y > 0." }),
        idea("A power of y", r`\frac{dy}{dx} + Py = Qy^n \Rightarrow v = y^{1-n}`, ["Divide the whole equation by yⁿ.", "Put v = y¹⁻ⁿ.", "Now it is linear in v."], family("y = cos x over (sin x + c).", [(x) => cos(x) / (sin(x) + 2), (x) => cos(x) / (sin(x) + 4)], 0, 1.3, 0, 0.6)),
        challenge("cb5a2632-bcd9-40e5-9c7d-c083a0edeb5d", after(family("sec x = (c + tan x) y.", [(x) => 1 / (sin(x) + cos(x)), (x) => 1 / (sin(x) + 2 * cos(x)), (x) => 1 / (sin(x) + 4 * cos(x))], 0, 1.4, 0, 1.2)), { trap: "The y² makes it not linear. Use v = 1/y first." }),
      ],
      close: [
        wrong("Reading P too early", r`$x\frac{dy}{dx} + 2y = x^2$: IF $= e^{2x}$`, r`Divide by x: $P = \frac{2}{x}$, IF $= x^2$.`, family("x squared and e to the 2x are very different factors.", [(x) => x * x, (x) => exp(2 * x)], 0, 1.5, 0, 12)),
        recap("Coefficient 1 first, then P.", "y × IF = ∫ Q × IF.", "y tangled: solve for x.", "yⁿ on the right: v = y¹⁻ⁿ."),
        ...homework("6cd1db15-58b5-44a7-8582-d7c07ba5147e", "13abce91-be35-44e1-962a-f8aa970d3108", "08d44f12-1501-4f35-9598-340b2aa22a77", "fdf4515a-be98-47bc-b3c5-f10c63ff06a7", "e897cd09-afa2-49ec-8856-919714d7d4ad", "57b57895-d460-4983-b549-abf8f862859b"),
      ],
    },
    {
      title: "Growth, decay and cooling",
      goal: "Use ratios over equal times for populations, money, cooling and other rates.",
      recall: [
        ask("Doubling", "A count doubles every 8 hours. How many times after 24 hours?", "2³ = 8 times.", undefined, after(columns(["0 h", [[1, "N"]]], ["8 h", [[2, "2N"]]], ["16 h", [[4, "4N"]]], ["24 h", [[8, "8N"]]]))),
        ask("Write it", "The rate of change of P is proportional to P. Write it.", r`$\frac{dP}{dt} = kP$.`, undefined, after(family("Growth with k above 0, decay with k below 0.", [(t) => exp(t / 2), (t) => exp(-t / 2)], 0, 4, 0, 8))),
      ],
      basic: [
        ask("Try first", "27 g decays to 18 g in one hour. How much is left after two hours?", "12 g. The same ratio 2/3 again.", undefined, after(columns(["0 h", [[27, "27"]]], ["1 h", [[18, "18"]]], ["2 h", [[12, "12"]]]))),
        idea("Equal times, equal ratio", r`\frac{dP}{dt} = kP \Rightarrow P = P_0e^{kt}`, ["Same time step: same multiplier.", "Count the steps. No need to find k.", "Decay: k is negative."], columns(["t = 0", [[8, "P₀"]]], ["T", [[12, "P₀ r"]]], ["2T", [[18, "P₀ r²"]]])),
        q("43b750b3-824f-4538-9394-4821862c168c", after(columns(["0 y", [[4, "40k"]]], ["20 y", [[8, "80k"]]], ["40 y", [[16, "160k"]]], ["60 y", [[32, "320k"]]])), { trap: "Another 40 years is two more doublings, not one." }),
        q("25e1704e-2c91-4d6d-a7af-db8fd842050b", after(columns(["0 h", [[27, "27"]]], ["1 h", [[18, "18"]]], ["2 h", [[12, "12"]]], ["3 h", [[8, "8"]]], ["4 h", [[16 / 3, "16/3"]]])), { faster: "27 → 8 in 3 h is (2/3)³. One more hour: 8 × 2/3." }),
        q("f7e0c34a-5ff0-4e65-be1d-420ea62ba096", after(graph("A mass halving every h days, with its slope at the start.", { from: 0, to: 3, low: 0, high: 1.15, curves: [{ f: (t) => 0.5 ** t }], tangents: [{ f: (t) => 0.5 ** t, at: 0 }], across: [[1, "h"], [2, "2h"]], dots: [[1, 0.5, "m₀/2"]] })), { trap: "Here the rate means dm/dt. The mass falls, so it is negative." }),
        q("7796a96d-07ba-4d58-b329-d5e314612acd", after(graph("Money doubling every 6 years.", { from: 0, to: 13, low: 0, high: 900, curves: [{ f: (t) => 200 * 2 ** (t / 6) }], dots: [[6, 400, "400"], [12, 800, "800"]] })), { faster: "33 years is 5½ doublings: 200 × 32 × √2." }),
      ],
      build: [
        idea("Cooling", r`\theta - \theta_s = (\theta_0 - \theta_s)e^{-kt}`, ["θₛ is the room temperature.", "Only the excess θ − θₛ falls by ratio.", "Equal times: equal ratio of excesses."], graph("A body cooling from 100 towards 20.", { from: 0, to: 60, low: 0, high: 110, curves: [{ f: (t) => 20 + 80 * 0.5 ** (t / 20) }], level: [20] })),
        q("867e2e48-c05a-4375-8c12-7cecaf6d6341", after(columns(["0 min", [[80, "80"]]], ["20 min", [[40, "40"]]], ["40 min", [[20, "20"]]])), { faster: "Excess 80 → 40 → 20: two halvings, 20 minutes each." }),
        q("d1880113-b3ba-4fce-8469-64c290694716", after(graph("Temperatures 100, 80, 65 towards a room at 20.", { from: -4, to: 30, low: 0, high: 110, curves: [{ f: (t) => (t < 0 ? NaN : 20 + 80 * 0.75 ** (t / 10)) }], level: [20], up: [[100, "100"]], dots: [[0, 100, ""], [10, 80, "80"], [20, 65, "65"]] })), { faster: "Room 20 gives excesses 80, 60, 45: the same ratio ¾." }),
      ],
      exam: [
        idea("Other rates", undefined, [r`$\frac{dx}{dt} = -k\sqrt{x}$: $\sqrt{x}$ falls equally in equal times.`, r`Ball losing volume as its area: $\frac{dr}{dt} = -k$.`, "So the radius falls in a straight line."], graph("x = (5 − 1.25t) squared and its square root, falling.", { from: 0, to: 2, low: 0, high: 27, curves: [{ f: (t) => (5 - 1.25 * t) ** 2, says: "x" }, { f: (t) => 5 - 1.25 * t, says: "√x" }] })),
        q("2f5a173e-4140-447b-aca5-ea5c8c1b00c8", after(columns(["0 y", [[5, "√25 = 5"]]], ["2 y", [[2.5, "2.5"]]], ["4 y", [[0.01, "0"]]])), { faster: "√x goes 5 → 2.5 in 2 years. The other 2.5 takes 2 more." }),
        q("d60d8e50-861c-4613-8e2e-3a67ac827f50", after(solids(ball(3, ["3 mm"], "t = 0"), ball(2, ["2 mm"], "t = 1"), ball(1, ["1 mm"], "t = 2"))), { trap: "The radius loses the same length each second, not the same ratio." }),
        challenge("610e1757-1213-490d-a2a3-1a5d30bd0293", after(columns(["A 84", [[20000, "20000"]]], ["A 89", [[25000, "25000"]]], ["A 94", [[31250, "31250"]]], ["B 94", [[39200, "39200"]]])), { faster: "Each 5 years: A × 5/4, B × 7/5." }),
      ],
      close: [
        wrong("Ratio of temperatures", r`$80 \to 60$: the ratio is $\frac{60}{80}$.`, r`In a 20° room it is $\frac{40}{60}$. Subtract the room first.`, graph("A body cooling from 80 towards a room at 20.", { from: -4, to: 30, low: 0, high: 90, curves: [{ f: (t) => (t < 0 ? NaN : 20 + 60 * (2 / 3) ** (t / 10)) }], level: [20], up: [[80, "80"]], dots: [[0, 80, ""], [10, 60, "60"]] })),
        recap("Equal times, equal ratio.", "Cooling: ratio of excesses.", "√x rate: √x falls in a line.", "Surface rate: radius falls in a line."),
        ...homework("44b76a36-4fba-462b-824e-d0b2f1e2c969", "b5fa0f86-232b-4880-bd63-0b69e1a176cc", "87e8f815-0254-4ffd-b5f2-783e8d5575b3", "648afb1e-4410-4ef7-b520-b1a61a801f29", "c85db3c2-be26-4bdf-95ae-3a391b2d66e0", "c91db3b2-6fa1-437c-94a0-58eae8ea2a39"),
      ],
    },
  ]
);
