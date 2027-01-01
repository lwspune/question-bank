import { graph, type Graph } from "../graphFigures";
import { words } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Fn = (x: number) => number;
type Span = [from: number, to: number];
type More = Partial<Omit<Graph, "from" | "to" | "low" | "high">>;
const { PI, E, LN2, SQRT2, sin, cos, tan, sqrt, abs, floor, log } = Math;

/** One curve on its own pair of axes. */
const plot = (alt: string, f: Fn, [from, to]: Span, [low, high]: Span, more: More = {}) =>
  graph(alt, { from, to, low, high, curves: [{ f }], ...more });
/** A label placed by hand, where the usual place is on a line. */
const withWords = (drawn: ReturnType<typeof graph>, x: number, y: number, says: string) => ({ ...drawn, shapes: [...drawn.shapes, words(x, y, says, { side: "start", bold: true })] });
/** A curve with an empty dot where it has no value: the limit is the height of the gap. On the y axis the height is named above or below the gap, clear of the curve. */
const gap = (alt: string, f: Fn, a: number, L: number, x: Span, y: Span, says: [string, string]) => {
  const drawn = plot(alt, f, x, y, { holes: [[a, L]], across: a === 0 ? [] : [[a, says[0]]], up: a === 0 ? [] : [[L, says[1]]], curves: [{ f, breaks: [a] }] });
  if (a !== 0) return drawn;
  const near = (x[1] - x[0]) / 12;
  const above = (f(-near) + f(near)) / 2 <= L;
  // The same scales as the plan: 480 wide from 40, 210 tall from 16.
  const at = { x: 40 + ((0 - x[0]) * 480) / (x[1] - x[0]), y: 16 + ((y[1] - L) * 210) / (y[1] - y[0]) + (above ? -28 : 28) };
  return { ...drawn, shapes: [...drawn.shapes, words(at.x + 14, at.y, says[1], { side: "start", bold: true, step: 2 })] };
};

/** Algebraic limits, surds, powers and infinity. */
const algebra = {
  title: "Algebra limits: 0/0 and infinity",
  goal: "Factorise, rationalise, use the power formula, and compare highest powers.",
  recall: [
    ask("Factorise", r`Factorise $x^4 - 4$ fully.`, r`$(x-\sqrt2)(x+\sqrt2)(x^2+2)$.`, undefined, after(plot("x⁴ − 4 crosses the axis at −√2 and √2", (x) => x ** 4 - 4, [-2, 2], [-4.5, 3], { dots: [[-SQRT2, 0, ""], [SQRT2, 0, ""]], across: [[-SQRT2 - 0.24, "−√2"], [SQRT2 + 0.24, "√2"]] }))),
    ask("Put it in", r`Put $x = 3$ in $\frac{x^2-9}{x-3}$. What do you get?`, r`$\frac00$. It has no value at 3.`, undefined, after(gap("The line y = x + 3 with a gap at x = 3", (x) => x + 3, 3, 6, [-1, 5], [0, 9], ["3", "6"]))),
  ],
  basic: [
    ask("Come close", r`Find $\frac{x^2-9}{x-3}$ at $x = 2.9$ and at $x = 3.1$.`, "5.9 and 6.1. Both are close to 6.", undefined, after(plot("Two points on the line y = x + 3 on either side of x = 3", (x) => x + 3, [0, 6], [0, 10], { dots: [[2.9, 5.9, ""], [3.1, 6.1, ""]], across: [[3, "3"]], up: [[6, "6"]] }))),
    idea("0/0 means a shared factor", r`\lim_{x\to a} \frac{(x-a)\,p(x)}{(x-a)\,q(x)} = \frac{p(a)}{q(a)}`, ["First put x = a. A number is the answer.", "If you get 0/0, then x − a divides both.", "Cancel it, then put x = a again."], graph("The top x² − 9 and the bottom x − 3 are both zero at x = 3", { from: 0, to: 4.5, low: -10, high: 11, curves: [{ f: (x) => x * x - 9, says: "" }, { f: (x) => x - 3 }], dots: [[3, 0, ""]], across: [[3.35, "3"]] })),
    q("84fc1af9-90a7-48e3-b475-0cde784bdaec", after(gap("The curve comes to height 8/5 at the gap x = √2", (x) => (x ** 4 - 4) / (x * x + 3 * SQRT2 * x - 8), SQRT2, 1.6, [-0.5, 2.5], [0, 4], ["√2", "8/5"])), { faster: r`Top slope over bottom slope at $\sqrt2$: $\frac{8\sqrt2}{5\sqrt2} = \frac85$.` }),
    q("687ab536-820c-4b72-af8e-988a0f43862a", after(graph("One term shoots up at x = 2, but the difference of the two stays calm", { from: -0.6, to: 3.5, low: -1, high: 7, curves: [{ f: (x) => (x > 1.3 ? (x + 1) / (x * (x - 1)) : NaN), breaks: [2] }, { f: (x) => (x > 1.3 ? 1 / (x - 2) : NaN), breaks: [2], dashed: true }], holes: [[2, 1.5]], across: [[2, "2"]], up: [[1.5, "3/2"]] })), { trap: r`Each term alone blows up at 2, but $\infty - \infty$ is not 0. Join them first.` }),
  ],
  build: [
    idea("Surds: multiply by the partner", r`(\sqrt A - \sqrt B)(\sqrt A + \sqrt B) = A - B`, ["The surds go and the shared factor shows.", "If top and bottom both have surds, do both.", "Then put x = a."], after(gap("(√(x+1) − 1)/x has a gap at 0 of height one half", (x) => (sqrt(x + 1) - 1) / x, 0, 0.5, [-1, 3], [0, 1], ["0", "1/2"]))),
    q("e7db73f2-e7cc-467a-bfdd-4f9928840f43", after(gap("With a = 1 the curve reaches 2/(3√3) at x = 1", (x) => (x > 0.05 ? (sqrt(1 + 2 * x) - sqrt(3 * x)) / (sqrt(3 + x) - 2 * sqrt(x)) : NaN), 1, 2 / (3 * sqrt(3)), [-0.5, 3], [0, 0.8], ["a = 1", "0.385"])), { trap: "Rationalising only the top still leaves 0/0. Do the bottom too.", faster: r`Take $a = 1$: the slopes give $\frac{-0.289}{-0.75} = 0.385 = \frac{2}{3\sqrt3}$.` }),
    idea("The power formula", r`\lim_{x\to a}\frac{x^n-a^n}{x-a} = n\,a^{n-1}`, [r`Works for any power, also $\frac14$ or $\frac13$.`, "It is the slope of xⁿ at x = a.", "A bracket inside brings its own factor."], graph("The curve y = x³ and its tangent at x = 1, slope 3", { from: -0.5, to: 2, low: -1, high: 6, curves: [{ f: (x) => x ** 3 }], tangents: [{ f: (x) => x ** 3, at: 1, says: "slope 3" }], dots: [[1, 1, ""]], across: [[1, "1"]] })),
    q("963d3bda-7c0a-488e-8203-1fed19a1e4ed", after(graph("The fourth root of 84 − x falls gently; its tangent at x = 3", { from: -30, to: 80, low: 1, high: 4, curves: [{ f: (x) => Math.pow(84 - x, 0.25) }], tangents: [{ f: (x) => Math.pow(84 - x, 0.25), at: 3, says: "" }], dots: [[3, 3, ""]], across: [[3, "3"]] })), { trap: r`$84 - x$ falls as $x$ grows, so there is a minus sign. Do not lose the $\frac14$ either.` }),
    q("935f3027-9a83-491e-87eb-e755d8596860", after(graph("y = x² + 5x − 6 crosses the axis at x = 1 with slope 7", { from: -1, to: 2.5, low: -12, high: 14, curves: [{ f: (x) => x * x + 5 * x - 6 }], tangents: [{ f: (x) => x * x + 5 * x - 6, at: 1, says: "slope 7" }], dots: [[1, 0, ""]], across: [[1, "1"]] })), { faster: r`Top is 0 at 1: $b = a - 1$. Its slope is $2 - a = 7$. So $a = -5$.` }),
  ],
  exam: [
    idea("At infinity: highest power wins", r`\lim_{x\to\infty}\frac{ax^n+\dots}{bx^n+\dots} = \frac ab`, ["Top power smaller: the limit is 0.", "Top power bigger: no finite limit.", r`For sums, use the formula first: $\sum k^3 = \frac{n^2(n+1)^2}{4}$.`], plot("(2x² + 1)/(x² + 3) rises towards the line y = 2", (x) => (2 * x * x + 1) / (x * x + 3), [0, 15], [0, 2.6], { level: [2], up: [[2, "2"]] })),
    q("dee51c0a-a891-40d3-af04-0daa99780c4b", { trap: r`Keep the constants: $2^{19}\cdot 3^{11}$ over $6^{30}$, not over $2^{30}$.` }),
    q("815bcc3b-3e1e-4997-9145-2f91436a7482", after(withWords(graph("For large x the curve stays 3 above the line y = x − 3", { from: 0, to: 8, low: -4, high: 9, curves: [{ f: (x) => (x * x + x + 1) / (x + 1) }, { f: (x) => x - 3 }] }), 405, 142, "y = x − 3")), { trap: r`$b$ is $-3$, not 3. So $a - b = 4$, not $-2$.` }),
    q("eac52f7f-974e-4608-8b89-e8bd8267d582", after(withWords(plot("The sum climbs towards −1/4 as n grows", (n) => ((n * (n + 1)) / 2) ** 2 / (1 - n ** 4), [-1, 20], [-0.7, 0], { curves: [{ f: (n) => (n >= 2 ? ((n * (n + 1)) / 2) ** 2 / (1 - n ** 4) : NaN) }], level: [-0.25], across: [[5, "5"], [10, "10"], [20, "n = 20"]] }), 75, 72, "−1/4")), { faster: r`$\sum k^3 \approx \frac{n^4}{4}$, over $-n^4$.` }),
    challenge("2eed0ca0-c9a5-438f-a421-1a99bf7982ce", { trap: r`A finite limit over $(x-1)^2$ needs $(x-1)^2$ on top too.`, faster: r`Top $= (x-1)^2(x+k)$, so $a = k-2$ and $c = k$. Then $a - c = -2$ for any limit.` }),
  ],
  close: [
    wrong("0/0 is not 0", r`$\frac{x^4-4}{x-\sqrt2} = \frac00 = 0$ at $\sqrt2$.`, r`Cancel first: $(x+\sqrt2)(x^2+2) \to 8\sqrt2$.`, gap("The curve has a gap at √2 of height 8√2", (x) => (x + SQRT2) * (x * x + 2), SQRT2, 8 * SQRT2, [-0.4, 2], [0, 18], ["√2", "8√2"])),
    recap("Put x = a first.", "0/0: factorise or rationalise, then cancel.", "Powers: n times a to the n − 1.", "At infinity: compare the highest powers."),
    ...homework("a3c3899d-3e82-4825-9618-64b1e69b9d70", "955bb94d-9eb2-4086-8a43-882845574c41", "3ead9e95-981c-4792-82ec-38dc5770f831", "427595c5-01f6-451b-b848-62e666df6e71", "70de4e86-d517-4acf-8cb2-3a9d4527fead", "4ef1b450-45d1-4a09-bef2-bd545a04e582", "fdd551d8-2db0-4583-805e-035d3e772ba4"),
  ],
};

/** 1 − cos ax over x², for a picture. */
const oneMinus = (a: number) => (x: number) => (1 - cos(a * x)) / (x * x);

const trig = {
  title: "Trigonometric limits",
  goal: "Use sin x over x and 1 − cos x, and move x → π/4 or π/2 to an angle that goes to 0.",
  recall: [
    ask("Half angle", r`Write $1 - \cos 2x$ using $\sin x$.`, r`$2\sin^2 x$.`, undefined, after(graph("1 − cos 2x and 2 sin² x are the same curve", { from: -PI, to: PI, low: -0.3, high: 2.5, curves: [{ f: (x) => 1 - cos(2 * x) }], up: [[2, "2"]], across: [[-PI, "−π"], [PI, "π"]] }))),
    ask("Complement", r`Write $\sin(\pi - \theta)$ and $\cos(\tfrac\pi2 - h)$ simply.`, r`$\sin\theta$ and $\sin h$.`),
  ],
  basic: [
    ask("Small angle", r`On a calculator, $\sin 0.1 = 0.0998$. What is $\frac{\sin 0.1}{0.1}$?`, "0.998, very close to 1.", undefined, after(gap("sin x divided by x comes close to 1 near 0", (x) => sin(x) / x, 0, 1, [-6, 6], [-0.4, 1.4], ["0", "1"]))),
    idea("Three angle limits", r`\frac{\sin x}{x}\to1,\quad \frac{\tan x}{x}\to1,\quad \frac{1-\cos x}{x^2}\to\frac12`, ["All need the angle to go to 0, in radians.", "So sin ax ≈ ax and tan ax ≈ ax.", "And 1 − cos ax ≈ a²x²/2."], graph("sin x, x and tan x hug each other near 0", { from: -1, to: 1.35, low: -1.8, high: 1.8, curves: [{ f: (x) => (abs(x) <= 1 ? sin(x) : NaN), says: "sin x" }, { f: (x) => (abs(x) <= 1 ? x : NaN) }, { f: (x) => (abs(x) <= 1 ? tan(x) : NaN), says: "tan x" }] })),
    q("91637338-116f-418a-b0a0-c5a2f355e61d", after(gap("The fraction comes to 10/3 at the gap x = 0", (x) => ((1 - cos(2 * x)) * sin(5 * x)) / (x * x * sin(3 * x)), 0, 10 / 3, [-0.5, 0.5], [0, 4.5], ["0", "10/3"])), { faster: r`Replace: $\frac{2x^2 \cdot 5x}{x^2\cdot 3x}$.`, trap: r`$1 - \cos 2x \approx 2x^2$, not $x^2$.` }),
    q("86b81f60-9ffe-4bb7-9808-1d9a59f7f41b", after(gap("The fraction comes to 2 at the gap x = 0", (x) => ((1 - cos(2 * x)) * (3 + cos(x))) / (x * tan(4 * x)), 0, 2, [-0.35, 0.35], [0, 3], ["0", "2"])), { faster: r`$3 + \cos x \to 4$. So $\frac{2x^2\cdot4}{4x^2}$.` }),
    q("be35bdee-73a2-4e32-a501-19663dbbcf2a", after(gap("With p = 3/2 the curve comes to 9π²/32 at 0", oneMinus(0.75 * PI), 0, (9 * PI * PI) / 32, [-1.2, 1.2], [0, 3.5], ["0", "9π²/32"]))),
  ],
  build: [
    idea("Cosine inside a cosine", r`1-\cos(\theta) \approx \frac{\theta^2}{2}\quad\text{when }\theta\to0`, ["Work from the inside out.", "Find what θ is like, then square it.", "The same idea works twice."], graph("1 − cos x stays very close to x²/2 near 0", { from: -2, to: 2, low: 0, high: 2, curves: [{ f: (x) => 1 - cos(x), says: "" }, { f: (x) => (x * x) / 2, dashed: true }], up: [[1, "1"]], across: [[1, "1"]] })),
    q("7e01bee2-773b-4f63-a0d9-72e7e0ceb401", after(gap("The fraction comes to 18 at the gap x = 0", (x) => (2 * sin(sin(3 * x) ** 2) ** 2) / (x * x * sin(3 * x) ** 2), 0, 18, [-0.4, 0.4], [0, 24], ["0", "18"])), { trap: r`$1-\cos 6x \approx 18x^2$, and $\frac{(18x^2)^2}{2} = 162x^4$. Still divide by $9x^4$.` }),
    idea("Move the angle to 0", r`x\to\tfrac\pi2:\; x = \tfrac\pi2 - h,\; \pi - 2x = 2h`, ["Put h so that h → 0.", "For π/4 you may use the slope: top over bottom.", "Then use the three limits."], graph("cos x near π/2 is almost the straight line π/2 − x", { from: 0, to: 2.4, low: -0.8, high: 1.2, curves: [{ f: cos }, { f: (x) => PI / 2 - x, dashed: true }], dots: [[PI / 2, 0, ""]], across: [[PI / 2 - 0.15, "π/2"]] })),
    q("6ae2f3a3-b4e3-4207-8bda-4a05265eacfd", after(gap("The curve comes to −1/2 at the gap x = π/4", (x) => (1 - tan(x)) / (4 * x - PI), PI / 4, -0.5, [-0.25, 1.3], [-1, 0], ["π/4", "−1/2"]))),
    q("48de7034-0e7e-497b-8f83-37fde492fed6", after(gap("The fraction comes to 4 at the gap x = π/4", (x) => (4 - (cos(x) + sin(x)) ** 4) / (1 - sin(2 * x)), PI / 4, 4, [0, 1.6], [0, 5], ["π/4", "4"])), { faster: r`$(\cos x+\sin x)^2 = 1+s$ with $s=\sin 2x$. So it is $3+s$.` }),
  ],
  exam: [
    q("42e7c410-6655-4760-9083-4b1d8305487a", after(gap("The fraction comes to 1/16 at the gap x = π/2", (x) => (x > 0.9 ? (1 / tan(x) - cos(x)) / (PI - 2 * x) ** 3 : NaN), PI / 2, 1 / 16, [-0.4, 2.1], [0, 0.12], ["π/2", "1/16"])), { trap: r`$(\pi-2x)^3 = 8h^3$, not $2h^3$. Cubing only the $h$ gives $\frac14$.` }),
    q("e593c713-2701-4788-8b7a-6b9da4c6a91f", after(gap("The curve comes to π/3 at the gap x = 0", (x) => sin(PI * cos(x) ** 2) / (3 * x * x), 0, PI / 3, [-1.5, 1.5], [-0.3, 1.5], ["0", "π/3"])), { trap: r`$\pi\cos^2 x \to \pi$, not 0. First write $\sin(\pi\sin^2 x)$.` }),
    q("9104f741-f3f6-4dee-9176-14b2c13f908b", after(gap("The curve comes to π/2 at the gap x = 1", (x) => (1 + cos(PI * x)) / (PI * (1 - x) ** 2), 1, PI / 2, [-0.25, 2], [0, 2.2], ["1", "π/2"])), { faster: r`Put $t = x-1$: the top is $1-\cos\pi t \approx \frac{\pi^2t^2}{2}$.` }),
    challenge("299b02b8-84b0-4643-a0b2-a62e9bba7698", { trap: r`$1-\cos\theta \approx \frac{\theta^2}{2}$, not $\theta^2$. Dropping both halves gives $\frac18$.` }),
  ],
  close: [
    wrong("1 − cos x is second order", r`$\frac{1-\cos x}{x} \to \frac12$`, r`It goes to 0. The $\frac12$ goes with $x^2$ below.`, withWords(graph("(1 − cos x)/x passes through 0, but (1 − cos x)/x² comes to 1/2", { from: -3, to: 3, low: -1, high: 1, curves: [{ f: (x) => (1 - cos(x)) / x, breaks: [0] }, { f: (x) => (1 - cos(x)) / (x * x), breaks: [0] }], dots: [[0, 0.5, ""]] }), 294, 42, "1/2")),
    recap("sin x / x and tan x / x go to 1.", "(1 − cos ax) / x² goes to a²/2.", "Near π/2 or π/4: move the angle to 0.", "A nested cosine: work inside out."),
    ...homework("fc46d09a-e80d-4ca2-b309-dd7e071f31f7", "308a51cf-f9dd-48ac-85df-e0a88315ca81", "1dd13a1f-5691-48ab-9441-bf0444aad4a6", "7d9d56ce-ae03-46b3-a3d6-7e24914241a6", "98dcc91e-abab-4280-907d-dc4fddea42a1", "d5d4a69b-f067-4718-9760-6c24752a0fc0", "dce8c173-b05c-46f6-a6e4-9198a0d5436c"),
  ],
};

const expo = {
  title: "Exponential, log and one to the power infinity",
  goal: "Use the limits of a to the x and log, factorise exponential tops, and solve the 1 to the power infinity form.",
  recall: [
    ask("Factorise", r`Factorise $ab - a - b + 1$.`, r`$(a-1)(b-1)$.`),
    ask("Logs", r`Write $\log 16$ using $\log 2$.`, r`$4\log 2$.`, undefined, after(plot("The log curve, with log 2, log 4, log 8 and log 16 rising by equal steps", log, [0.5, 17], [-0.5, 3], { across: [[2, "2"], [4, "4"], [8, "8"], [16, "16"]] }))),
  ],
  basic: [
    ask("Use the limit", r`Given $\frac{e^t-1}{t}\to1$, find $\lim_{x\to0}\frac{e^{3x}-1}{x}$.`, "3.", r`$3 \times \frac{e^{3x}-1}{3x}$.`, after(gap("(e to the 3x − 1) over x comes to 3 at 0", (x) => (Math.exp(3 * x) - 1) / x, 0, 3, [-1, 0.6], [0, 8], ["0", "3"]))),
    idea("Exponential and log limits", r`\frac{a^x-1}{x}\to\log a,\qquad \frac{\log(1+x)}{x}\to1`, [r`For $\frac{e^x-1}{x}$ the value is 1.`, "Here log means the natural log.", "Give every small thing its own x below."], graph("The curve y = 2 to the x and its tangent at 0, slope log 2", { from: -2, to: 2.4, low: 0, high: 4, curves: [{ f: (x) => 2 ** x }], tangents: [{ f: (x) => 2 ** x, at: 0, says: "log 2" }], dots: [[0, 1, ""]] })),
    q("6f92afd5-ef44-450f-9171-ba18adfc23b3", after(gap("With k = 2 the curve comes to height 2 at 0", (x) => (8 ** x - 2 ** x) / (2 ** x - 1), 0, 2, [-1.5, 1], [0, 7], ["0", "2"])), { trap: r`Do not stop at $\log 4$. With $k = 4$ the limit is 1, but $f(0) = 2$.` }),
    q("ddf9c877-1054-4104-b5e0-4babb5a1be84", after(gap("The curve comes to height 5 at the gap x = 0", (x) => log((1 + 3 * x) / (1 - 2 * x)) / x, 0, 5, [-0.3, 0.3], [0, 11], ["0", "5"])), { faster: r`$\log(1+3x) \approx 3x$ and $\log(1-2x) \approx -2x$. So $3+2$.` }),
    q("9d6bfd11-f298-435c-988d-9dd5168576d7", { trap: r`$(\log 4)^3 = 8(\log 2)^3$. Then $12 \times 8 = 96$.` }),
  ],
  build: [
    idea("A top that factorises", r`a^x b^x - a^x - b^x + 1 = (a^x-1)(b^x-1)`, ["Each bracket behaves like x times a log.", "So the top is like x², and needs x² below.", r`Also $a^x + a^{-x} - 2 = \frac{(a^x-1)^2}{a^x}$.`], plot("63 to the x − 9 to the x − 7 to the x + 1 touches 0 flat, like x²", (x) => 63 ** x - 9 ** x - 7 ** x + 1, [-0.5, 0.25], [-0.2, 1.3])),
    q("845ecefc-7515-4738-8076-64e4fa1c3fb1", after(gap("The fraction comes to 4√2 log 7 log 9 at 0", (x) => (63 ** x - 9 ** x - 7 ** x + 1) / (SQRT2 - sqrt(1 + cos(x))), 0, 4 * SQRT2 * log(7) * log(9), [-0.4, 0.4], [0, 55], ["0", "24.2"])), { trap: r`$\log 9 \cdot \log 7$ is not $\log 63$. It is $\log 9 + \log 7$ that makes $\log 63$.` }),
    q("cd23ca84-c229-47c4-b6d9-2eecf3c2c380", after(gap("The fraction comes to (log 3)² at 0", (x) => (3 ** x + 3 ** -x - 2) / (tan(x) * log(1 + x)), 0, log(3) ** 2, [-0.6, 1], [0, 3], ["0", "1.21"]))),
    q("f5f5277a-9020-4e72-b87d-5d11c648668a", after(gap("The fraction comes to 11/4 at 0", (x) => (Math.exp(x * x) - cos(3 * x)) / (sin(x) * log(1 + 2 * x)), 0, 11 / 4, [-0.35, 0.6], [0, 7], ["0", "11/4"])), { trap: r`$e^{x^2}-1$ and $1-\cos 3x$ add: $x^2 + \frac{9x^2}{2}$. Both have order $x^2$.` }),
  ],
  exam: [
    idea("One to the power infinity", r`\lim f^{\,g} = e^{\lim g\,(f-1)}`, ["Use it only when f → 1 and g → ∞.", "Find f − 1, multiply by g, take the limit.", "The answer is e to that number."], plot("(1 + 1/x) to the x rises towards e", (x) => (1 + 1 / x) ** x, [0.2, 30], [0, 3.4], { level: [E], up: [[E, "e"]] })),
    q("e5cc764b-1bf2-4f96-a482-cfebf39e5816", after(plot("The curve falls towards e⁷", (x) => ((x + 8) / (x + 1)) ** (x + 5), [5, 200], [0, 2500], { level: [E ** 7], up: [[E ** 7, "e⁷"]] })), { trap: "The base goes to 1, but the answer is not 1: the power grows too.", faster: r`$f-1 = \frac{7}{x+1}$, times $x+5$, goes to 7.` }),
    q("756bfe73-9d34-4083-95a7-07151dc69888", after(gap("The curve comes to e⁶ at the gap x = 2", (x) => ((5 * x - 8) / (8 - 3 * x)) ** (3 / (2 * x - 4)), 2, E ** 6, [1.85, 2.15], [0, 900], ["2", "e⁶"])), { faster: r`$g(f-1) = \frac{12}{8-3x} \to 6$.` }),
    q("8ad1bab8-3002-4144-ba7b-3520612da34a", after(gap("The curve comes to e² at the gap x = 0", (x) => tan(PI / 4 + x) ** (1 / x), 0, E ** 2, [-0.5, 0.5], [0, 14], ["0", "e²"])), { faster: r`$\tan(\frac\pi4 + x) \approx 1 + 2x$, so the answer is $e^2$.` }),
    challenge("0fcd453f-6413-4885-a795-2a948c98447b", { trap: r`$\frac{(n+1)!+n!}{(n+1)!-n!} = \frac{n+2}{n} \to 1$. The top on the left is $(k^x-5^x)^2$.` }),
  ],
  close: [
    wrong("log a, not a", r`$\frac{3^x - 2^x}{x} \to 3 - 2 = 1$`, r`It goes to $\log 3 - \log 2 = \log\frac32$.`, gap("(3 to the x − 2 to the x)/x comes to log 1.5, not 1", (x) => (3 ** x - 2 ** x) / x, 0, log(1.5), [-2, 1], [0, 1.5], ["0", "0.41"])),
    recap("(aˣ − 1)/x goes to log a.", "Four exponential terms: factorise into two brackets.", "Count the power of x above and below.", "1 to the infinity: e to g(f − 1)."),
    ...homework("7c658630-cbf1-43e7-9b91-c580c901500b", "63f77b53-e2b0-423c-89d1-4d4c3db81251", "31df6a5e-19da-4079-afd3-d6f9dc70d485", "c0db4f15-5e2d-4415-a97d-7e7166f421b1", "b34af94e-32a5-4e7f-9d4e-774327927d34", "d471e2d7-40ea-4690-9a9e-2910e638bc9d", "182d14b1-4a77-4924-b861-4c74bf245c1f"),
  ],
};

/** The greatest integer of x as steps. */
const stairs = plot("The graph of [x]: a jump at every integer", floor, [-2, 4], [-2.4, 3.6], {
  curves: [{ f: floor, breaks: [-1, 0, 1, 2, 3] }],
  dots: [-2, -1, 0, 1, 2, 3].map((n): [number, number, string] => [n, n, ""]),
  holes: [-1, 0, 1, 2, 3, 4].map((n): [number, number] => [n, n - 1]),
  across: [[1, "1"], [2, "2"], [3, "3"]],
  up: [[1, "1"], [2, "2"], [3, "3"]],
});
/** [x²] from 0 to 2: it jumps where x² is an integer. */
const squareSteps = plot("[x²] jumps at 1, √2, √3 and 2, where x² is an integer", (x) => floor(x * x), [0, 2.15], [-0.6, 4.6], {
  curves: [{ f: (x) => floor(x * x), breaks: [1, SQRT2, sqrt(3), 2] }],
  holes: [[1, 0], [SQRT2, 1], [sqrt(3), 2], [2, 3]],
  dots: [[1, 1, ""], [SQRT2, 2, ""], [sqrt(3), 3, ""], [2, 4, ""]],
  across: [[1, "1"], [SQRT2, "√2"], [sqrt(3), "√3"], [2, "2"]],
  up: [[1, "1"], [2, "2"], [3, "3"]],
});
const tail = (x: number) => (x < PI / 4 ? x + (PI / 6) * SQRT2 * sin(x) : x <= PI / 2 ? (2 * x) / tan(x) - PI / 12 : (PI / 6) * cos(2 * x) + (PI / 12) * sin(x));

const continuity = {
  title: "Continuity and one-sided limits",
  goal: "Check both sides, find constants that join the pieces, and count the breaks of |x| and [x].",
  recall: [
    ask("Modulus", r`What is $\frac{x-3}{|x-3|}$ at $x = 2$ and at $x = 4$?`, "−1 and 1.", undefined, after(plot("(x − 3)/|x − 3| jumps from −1 to 1", (x) => Math.sign(x - 3), [0, 6], [-1.6, 1.6], { curves: [{ f: (x) => Math.sign(x - 3), breaks: [3] }], holes: [[3, 1], [3, -1]], across: [[3, "3"]], up: [[1, "1"], [-1, "−1"]] }))),
    ask("Greatest integer", r`Find $[2.7]$, $[3]$ and $[-0.001]$.`, "2, 3 and −1.", undefined, after(stairs)),
  ],
  basic: [
    ask("Two sides", r`$f(x) = x + 1$ for $x < 2$ and $f(x) = 2x - 1$ for $x \ge 2$. What does each side come to at 2?`, "Both come to 3.", undefined, after(plot("Two straight pieces that meet at (2, 3)", (x) => (x < 2 ? x + 1 : 2 * x - 1), [-1, 4], [-1, 7], { dots: [[2, 3, ""]], across: [[2, "2"]], up: [[3, "3"]] }))),
    idea("No break at a", r`\lim_{x\to a^-} f = \lim_{x\to a^+} f = f(a)`, ["A limit exists only if both sides agree.", "Continuity also needs f(a) to be that number.", "Use the piece that owns each side."], plot("Both sides reach height 2 but the value at 1 sits at 3.5", (x) => x + 1, [-1, 3], [0, 4.5], { curves: [{ f: (x) => x + 1, breaks: [1] }], holes: [[1, 2]], dots: [[1, 3.5, ""]], across: [[1, "a"]] })),
    q("c732779d-c9e0-4c1a-8882-59bd8d06c415", after(plot("([x] − 3)/(x − 3) is 0 on the right of 3 and shoots up on the left", (x) => (floor(x) - 3) / (x - 3), [2.05, 3.9], [-0.5, 8], { curves: [{ f: (x) => (floor(x) - 3) / (x - 3), breaks: [3] }], holes: [[3, 0]], across: [[3, "3"]] })), { trap: "The right side is 0, so 0 looks right. The left side blows up." }),
    q("b8a4e21a-eaaf-439b-ab05-217db95f50d6", after(gap("|x|/(|x| + x²) comes to 1 from both sides", (x) => 1 / (1 + abs(x)), 0, 1, [-3, 3], [0, 1.5], ["0", "1"])), { trap: r`Not every modulus breaks a limit: here $|x|$ is above and below, so both sides give 1.` }),
    q("6e932312-b82a-4010-916e-ca45cc25a367", after(gap("Both pieces come to height 8 at x = 0", (x) => (x < 0 ? oneMinus(4)(x) : sqrt(16 + sqrt(x)) + 4), 0, 8, [-1, 1], [0, 10], ["0", "8"])), { faster: r`Left side: $\frac{4^2}{2} = 8$. One side is enough when $a$ must equal both.` }),
  ],
  build: [
    idea("One equation at each join", r`\text{left piece at } c = \text{right piece at } c`, ["Use the limits from both sides of c.", "Two unknowns need two equations.", "Three pieces give two joins."], plot("Two straight pieces that meet at one point", (x) => (x < 1 ? 2 * x + 1 : x + 2), [-1, 3], [-1, 6], { dots: [[1, 3, ""]], across: [[1, "c"]] })),
    q("dfa64738-9e71-4195-9668-df5b368c32bc", after(gap("With a = 16 and b = 32 both sides come to 2/log 2", (x) => (x < 0 ? (3 * sin(x) + 5 * tan(x)) / (16 ** x - 1) : (8 * x + 2 * x * cos(x)) / (32 ** x - 1)), 0, 2 / LN2, [-0.8, 0.8], [0, 6], ["0", "2/log 2"])), { faster: r`Both sides are equal, so $\frac{\log b}{\log a} = \frac{10}{8}$. Only $16 = 2^4$, $32 = 2^5$ fits.` }),
    q("d9f8ecc0-23c7-48f4-a95c-0274a2f38dd9", after(plot("With A = −1 and B = 1 the three pieces join without a break", (x) => (x <= -PI / 2 ? -2 * sin(x) : x < PI / 2 ? 1 - sin(x) : cos(x)), [-PI, PI], [-1.5, 2.6], { dots: [[-PI / 2, 2, ""], [PI / 2, 0, ""]], across: [[-PI / 2, "−π/2"], [PI / 2 - 0.32, "π/2"]], up: [[2, "2"]] }))),
    q("88cb6ceb-3d9f-4eef-ad8e-bf2c0ba21648", after(plot("With a = π/6 and b = −π/12 the three pieces meet", tail, [0, PI], [-1, 2], { across: [[PI / 4, "π/4"], [PI / 2 - 0.16, "π/2"], [PI, "π"]] })), { trap: r`The second join needs $\cot\frac\pi2 = 0$, so the left value there is just $b$.`, faster: r`$\frac\pi4$ join: $a - b = \frac\pi4$. Only $\frac\pi6, -\frac\pi{12}$ fits.` }),
  ],
  exam: [
    idea("Where |x| and [x] can break", r`[x] \text{ jumps at every integer}`, ["|x| alone never breaks. |x|/x breaks at 0.", "A fraction breaks where the bottom is 0.", "[g(x)] can break where g(x) is an integer."], squareSteps),
    q("33a41771-4efb-4ee4-af66-bcbd3aa9f853", after(plot("The curve jumps at x = 1 and at x = 2", (x) => ((x + 1) * (x + 2) * (x - 1) * (x - 2)) / abs((x - 1) * (x - 2)), [0, 3], [-16, 24], { curves: [{ f: (x) => (x + 1) * (x + 2) * Math.sign((x - 1) * (x - 2)), breaks: [1, 2] }], across: [[1, "1"], [2, "2"]] })), { trap: r`The given values 6 and 12 match one side only. The other side is $-6$ or $-12$.` }),
    q("c8bfe7ee-b73b-4f86-b691-2978e93bcbfd", after(plot("1/(x² − 5|x| + 6) breaks at −3, −2, 2 and 3", (x) => 1 / (x * x - 5 * abs(x) + 6), [-5, 5], [-6, 6], { curves: [{ f: (x) => 1 / (x * x - 5 * abs(x) + 6), breaks: [-3, -2, 2, 3] }], across: [[-3, "−3"], [-2, "−2"], [2, "2"], [3, "3"]] })), { trap: r`$x^2-5x+6 = 0$ gives only two points, 2 and 3. With $|x|$, $-2$ and $-3$ count too.` }),
    q("9aae2667-aef5-4ffa-81ca-4fd23f357ee5", after(plot("x times [x/2]: a jump at every even number except 0", (x) => x * floor(x / 2), [-9.99, 9.99], [-2, 52], { curves: [{ f: (x) => x * floor(x / 2), breaks: [-8, -6, -4, -2, 0, 2, 4, 6, 8] }], across: [[-8, "−8"], [-4, "−4"], [4, "4"], [8, "8"]] })), { trap: "At x = 0 the factor x makes both sides 0, so there is no break there. 9 becomes 8." }),
    challenge("a30ef464-26b1-45bb-9f7e-ce543977e479", after(gap("Just left of 0 the function comes down to −sin 1", (x) => (x < 0 ? -(1 + x) * sin(1) : NaN), 0, -sin(1), [-0.95, 0.5], [-1.2, 0.2], ["0", "−sin 1"])), { trap: "[x] is −1 just left of 0, not 0." }),
  ],
  close: [
    wrong("A limit is not continuity", r`$\lim_{x\to a} f$ exists, so $f$ is continuous at $a$.`, r`Also check $f(a)$. It must equal the limit.`, plot("The limit at 2 is 5 but the value is placed at 2", (x) => 2 * x + 1, [0, 4], [0, 10], { curves: [{ f: (x) => 2 * x + 1, breaks: [2] }], holes: [[2, 5]], dots: [[2, 2, ""]], across: [[2, "2"]], up: [[5, "5"]] })),
    recap("Both sides, then the value.", "One join, one equation.", "[x] is n − 1 just left of the integer n.", "Check zero of every bottom, with |x| on both signs."),
    ...homework("cdb2f4e5-881a-4916-9ed8-7326ecbd0f90", "8d62e6a0-0763-452f-b2b0-c2b709aaca95", "1150c855-776d-4a82-bc9c-1d71adeaf534", "5311480e-1a33-425a-80c5-b7dfebe098cf", "8a0e54dd-adec-4bdf-a86b-ccb11c01f1f0", "c3d52e8a-072b-4387-8988-88da49c47b89", "02d9b586-e5e5-4ccc-b7a9-15ba4271e87d", "37b04a6a-30e2-459c-9a73-451a541ab7d8"),
  ],
};

/** MHT-CET Maths, Limits. From /notes/mht-cet-maths/limits and the past questions. */
export const CET_MATHS_LIMITS = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Limits", slug: "cet-maths-limits" },
  [algebra, trig, expo, continuity]
);
