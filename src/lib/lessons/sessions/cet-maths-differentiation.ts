import { figure, line, numbers, poly, rightAngle, words, box, columns } from "../figures";
import { graph, type Graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Fn = (x: number) => number;
type Span = [from: number, to: number];
type More = Partial<Omit<Graph, "from" | "to" | "low" | "high">>;

/** One curve on its own pair of axes. */
const plot = (alt: string, f: Fn, [from, to]: Span, [low, high]: Span, more: More = {}) =>
  graph(alt, { from, to, low, high, curves: [{ f }], ...more });

/** Moves a dot's name off the line through it: to one side, and under the dot when `down` is given. */
const beside = (pic: ReturnType<typeof graph>, says: string, side: "start" | "end", down = 0): typeof pic => ({
  ...pic,
  shapes: pic.shapes.map((s) => (s.type === "words" && s.text === says ? { ...s, side, x: s.x + (side === "start" ? 12 : -12), y: s.y + down } : s)),
});

/** The y between lo and hi where F changes from minus to plus, for a curve given only by its relation. */
const root = (F: Fn, lo: number, hi: number) => {
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (F(mid) < 0) lo = mid;
    else hi = mid;
  }
  return lo;
};

/** A curve with the line that touches it at x = at, and a dot there. */
const touch = (alt: string, f: Fn, at: number, x: Span, y: Span, says: string, more: More = {}) => {
  const pic = plot(alt, f, x, y, { tangents: [{ f, at }], dots: [[at, f(at), says]], ...more });
  const slope = (f(at + 1e-5) - f(at - 1e-5)) / 2e-5;
  return Math.abs(slope) < 0.01 ? pic : beside(pic, says, slope > 0 ? "end" : "start");
};

/** Boxes left to right, each fed by the one before, with the rate of each arrow under it. */
function flow(alt: string, boxes: string[], rates: string[], result?: string) {
  const n = boxes.length;
  const wide = n > 3 ? 104 : 128;
  const gap = (540 - n * wide) / (n - 1);
  const shapes: Shape[] = [];
  boxes.forEach((says, i) => {
    const x = 10 + i * (wide + gap);
    shapes.push(box(x, 24, wide, 56, { fill: i === n - 1 ? 1 : 0, step: i }), words(x + wide / 2, 52, says, { bold: true, step: i }));
    if (!i) return;
    shapes.push(
      line([x - gap + 4, 52], [x - 4, 52], { step: i, ink: 0 }),
      line([x - 14, 45], [x - 4, 52], { step: i, ink: 0 }),
      line([x - 14, 59], [x - 4, 52], { step: i, ink: 0 }),
      words(x - gap / 2, 104, rates[i - 1], { step: i })
    );
  });
  if (result) shapes.push(words(280, 148, result, { bold: true, step: n }));
  return figure(alt, result ? 170 : 128, shapes);
}

/** One letter on the left feeding two others, with the rate on each arrow. */
function fork(alt: string, from: string, to: [top: string, bottom: string], rates: [top: string, bottom: string], result: string) {
  const arrow = (end: number, mid: number): Shape[] => {
    const a = Math.atan2(end - mid, 180);
    const tip = (turn: number): [number, number] => [320 - 14 * Math.cos(a + turn), end - 14 * Math.sin(a + turn)];
    return [line([140, mid], [320, end], { step: 1, ink: 0 }), line(tip(0.5), [320, end], { step: 1, ink: 0 }), line(tip(-0.5), [320, end], { step: 1, ink: 0 })];
  };
  return figure(
    alt,
    220,
    box(10, 60, 128, 56, { fill: 0 }),
    words(74, 88, from, { bold: true }),
    box(324, 14, 128, 56, { fill: 1, step: 1 }),
    words(388, 42, to[0], { bold: true, step: 1 }),
    box(324, 110, 128, 56, { fill: 1, step: 1 }),
    words(388, 138, to[1], { bold: true, step: 1 }),
    ...arrow(42, 80),
    ...arrow(138, 96),
    words(210, 30, rates[0], { step: 1 }),
    words(210, 148, rates[1], { step: 1 }),
    words(280, 198, result, { bold: true, step: 2 })
  );
}

/** A right triangle with the angle θ at the left: the side below, the side up and the slant side. */
function tri(alt: string, across: number, up: number, says: [across: string, up: string, slant: string], angle = "θ") {
  const k = Math.min(300 / across, 150 / up);
  const a: [number, number] = [120, 180];
  const b: [number, number] = [120 + across * k, 180];
  const c: [number, number] = [b[0], 180 - up * k];
  return figure(
    alt,
    220,
    poly([a, b, c], { fill: 0 }),
    rightAngle(b, a, c),
    words((a[0] + b[0]) / 2, 202, says[0]),
    words(b[0] + 14, (b[1] + c[1]) / 2, says[1], { side: "start" }),
    words((a[0] + c[0]) / 2 - 16, (a[1] + c[1]) / 2 - 20, says[2], { side: "end", step: 1 }),
    words(a[0] - 10, 174, angle, { side: "end", bold: true })
  );
}

const modX = (x: number) => x / (1 + Math.abs(x));

/** MHT-CET Differentiation. From /notes/mht-cet-maths/differentiation and the past questions. */
export const CET_MATHS_DIFFERENTIATION = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Differentiation", slug: "cet-maths-differentiation" },
  [
    {
      title: "Layers, and one function against another",
      goal: "Use the chain rule through every layer, with given values, and differentiate by another function.",
      recall: [
        ask("Quick four", r`Differentiate $\sin x$, $\log x$, $e^x$ and $\sqrt x$.`, r`$\cos x$, $\frac1x$, $e^x$, $\frac{1}{2\sqrt x}$.`),
        ask("One inside", r`Differentiate $\sin(x^2)$.`, r`$2x\cos(x^2)$.`, undefined, after(flow("x goes to x squared, then to its sine", ["x", "x²", "sin x²"], ["2x", "cos x²"], "2x · cos x²"))),
      ],
      basic: [
        ask("Two layers", r`Differentiate $(3x+1)^5$.`, r`$15(3x+1)^4$.`, r`Outside: $5(\ )^4$. Inside: 3.`, after(flow("x goes to 3x + 1, then to its fifth power", ["x", "3x+1", "(3x+1)⁵"], ["3", "5( )⁴"], "15(3x + 1)⁴"))),
        idea("The chain rule", r`\frac{d}{dx}f(g(x)) = f'(g(x))\,g'(x)`, ["Work from the outside to the inside.", "Each layer gives one factor.", "Multiply all the factors."], flow("Three layers: every arrow gives one factor", ["x", "g(x)", "f(g(x))"], ["g′(x)", "f′(g)"], "f′(g(x)) · g′(x)")),
        q("c9019483-9b70-4eaa-8592-3748498788a1", after(flow("x, then (x + 3)/x, then its log, then the sine", ["x", "1+3/x", "log u", "sin v"], ["−3/x²", "1/u", "cos v"])), { faster: r`Write $\log(x+3) - \log x$ inside. Its slope is $\frac{1}{x+3} - \frac1x$.`, trap: r`$1 + \frac3x$ is falling, so the answer carries a minus.` }),
        q("b910d4c0-3fd8-4005-9154-f08af17e825c", after(touch("The curve √(1 + cos²(x²)) is falling at x = √π/2", (x) => Math.sqrt(1 + Math.cos(x * x) ** 2), Math.sqrt(Math.PI) / 2, [0, 1.6], [0.8, 1.6], "falling", { up: [[1, "1"]], across: [[1, "1"]] })), { faster: "The curve is falling here. Only one option is negative." }),
      ],
      build: [
        idea("Only values of f are given", r`\frac{d}{dx}f(f(x)) = f'(f(x))\cdot f'(x)`, ["You never need a formula for f.", "Find the inside value at the point first.", "Then read f and f′ at that value."], flow("With f(1) = 1 every inside value stays 1", ["x = 1", "f = 1", "f = 1", "f = 1"], ["f′(1)", "f′(1)", "f′(1)"])),
        q("35267741-c186-46bc-996a-51c364af49b7", after(flow("Three layers of f, each with rate 3", ["x = 1", "f = 1", "f = 1", "f = 1"], ["3", "3", "3"], "27 + 2 · 1 · 3 = 33")), { trap: "9 counts f′(1) once in the first part. Each layer gives its own 3." }),
        q("0667e95b-2c10-46cb-aff3-1cba24a0e718", after(flow("x = 0 gives the inside value 2f(0) + 2 = 0", ["x = 0", "f = −1", "2f+2 = 0", "f = −1"], ["1", "× 2", "1"], "g′ = 2(−1)(1)(2) = −4")), { trap: "4 loses the sign of f(0) = −1 in the square." }),
        q("768c0c96-7147-445f-bf5d-ba4bb814a46f", after(touch("The inside (2x + 3)/(3 − 2x) has value 5 and slope 12 at x = 1", (x) => (2 * x + 3) / (3 - 2 * x), 1, [0, 1.3], [0, 14], "slope 12", { across: [[1, "1"]], up: [[5, "5"]] })), { trap: "f′ is read at u(1) = 5, and u′(1) = 12 still has to multiply." }),
      ],
      exam: [
        idea("One function against another", r`\frac{du}{dv} = \frac{du/dx}{dv/dx}`, ["Differentiate both by x.", "Divide: the one after “with respect to” goes below.", "Put the point in at the end."], fork("u and v both come from x", "x", ["u", "v"], ["du/dx", "dv/dx"], "du/dv = (du/dx) ÷ (dv/dx)")),
        q("2c6229fa-368f-4565-93c4-da3e597e4872", after(touch("v = x/(x − 1) is falling at x = 5", (x) => x / (x - 1), 5, [2, 8], [0.8, 2.2], "slope −1/16", { across: [[5, "5"]] })), { trap: "x/(x − 1) is falling, so the answer is negative. 80/√41 drops that sign." }),
        q("7e1fbec1-9b00-4094-9a9b-ca4e98dde3eb", after(flow("At π/4, tan x is 1 and sec x is √2", ["x = π/4", "tan x = 1", "f"], ["sec² = 2", "f′(1) = 2"], "top 4, bottom 4√2")), { trap: r`Read $f'$ at $\tan\frac\pi4 = 1$ and $g'$ at $\sec\frac\pi4 = \sqrt2$.` }),
        q("1d53fca6-cf6d-44d6-8adb-29020af23b0c", after(plot("1/L against L: the curve falls", (x) => 1 / x, [0.3, 4], [0, 3.5], { across: [[1, "1"], [2, "2"]], up: [[1, "1"]] })), { faster: r`Put $L = \log_{10}x$. Then $\log_x 10 = \frac1L$, and $\frac{dL}{d(1/L)} = -L^2$.` }),
        challenge("abfb8c43-34f2-45cf-8d95-4ba9c2831713", after(touch("x/(1 + |x|) is smooth at 0, with slope 1 from both sides", modX, 0, [-4, 4], [-1.1, 1.1], "slope 1", { level: [1, -1] })), { trap: "A modulus does not always make a corner. Check the slope from both sides." }),
      ],
      close: [
        wrong("A lost layer", r`$\frac{d}{dx}\sin(3x^2+1) = \cos(3x^2+1)$`, r`The inside gives $6x$: $6x\cos(3x^2+1)$.`, flow("The middle arrow gives 6x", ["x", "3x²+1", "sin u"], ["6x", "cos u"])),
        recap("Outside first, then every inside.", "Given values: find the inside number first.", "du/dv means du/dx divided by dv/dx.", "At a modulus, compare both slopes."),
        ...homework("050afe24-c258-4211-835c-d1741a411831", "5a8e5bce-81b5-4c75-8079-845860e48280", "796aa459-1825-47b6-8a22-4af4597f380f", "25f7b759-f5bb-49c4-be09-2ac59bb2d99d", "96cd64e8-26e5-4919-bedc-218ff5ed648b", "1a30e3f5-ac69-4894-958d-a12a0ae8d7c5"),
      ],
    },
    {
      title: "Take logs first",
      goal: "Differentiate variable powers, long products and logs to any base.",
      recall: [
        ask("Two different rules", r`Differentiate $x^5$ and $5^x$.`, r`$5x^4$ and $5^x\log 5$.`, undefined, after(plot("x to the 5 and 5 to the x are different curves", (x) => x ** 5, [0, 1.6], [0, 14], { curves: [{ f: (x) => x ** 5, says: "x⁵" }, { f: (x) => 5 ** x, says: "5ˣ" }] }))),
        ask("Split the log", r`Expand $\log\dfrac{a^2 b}{c^3}$.`, r`$2\log a + \log b - 3\log c$.`),
      ],
      basic: [
        ask("Which rule?", r`Can you use $nx^{n-1}$ for $x^x$?`, "No. The power is not a constant. Take logs first.", undefined, after(touch("The curve x to the x has slope 1 at x = 1", (x) => x ** x, 1, [0.1, 2], [0, 4], "slope 1", { across: [[1, "1"]] }))),
        idea("Logarithmic differentiation", r`y = u^v \;\Rightarrow\; \frac{y'}{y} = v'\log u + v\,\frac{u'}{u}`, ["Take log on both sides.", "Differentiate: the left side is y′/y.", "Multiply back by y."], flow("y, then log y, then differentiate", ["y = uᵛ", "v log u", "y′/y"], ["log", "d/dx"])),
        q("c5b55559-5a7f-4195-a59e-0c69dfc1c28d", after(touch("x to the root x has slope 1 at x = 1", (x) => x ** Math.sqrt(x), 1, [0.1, 2.5], [0, 5], "slope 1", { across: [[1, "1"]] })), { faster: r`$\log y = \sqrt x\log x$. One product rule finishes it.` }),
        q("32990241-fcd9-4192-9f41-6bc0672b713c", after(flow("Take logs, then the product rule", ["y", "log y", "y′/y"], ["log", "d/dx"], "y′/y = sec²x · log sin x + 1")), { trap: "One option keeps only the exponent part. The base part adds tan x · cot x = 1." }),
      ],
      build: [
        q("86e540ff-87ce-4397-b444-caa23ef244fa", after(fork("Each term of the sum is done on its own", "y", ["2ˣ", "(sin x)ˣ"], ["2ˣ log 2", "take logs"], "then add the two rates")), { trap: "log(a + b) does not split. Take the log of the second term only." }),
        q("3a534103-fe39-4e99-8fbb-41da321c57db", after(touch("With u = log x the curve is u to the u", (u) => u ** u, 1, [0.1, 2], [0, 4], "u = 1", { across: [[1, "1"]] })), { faster: r`Put $u = \log x$: $y = u^u$, so $\frac{dy}{du} = y(1 + \log u)$.` }),
        q("0a7fdfff-933c-4f41-b7db-ddd594f0f261", after(touch("The curve x^y + y^x = 3 falls steeply at (1, 2)", (x) => root((y) => x ** y + y ** x - 3, 0.01, 6), 1, [0.7, 1.3], [0, 4], "(1, 2)")), { trap: "2(1 + log 2) loses the minus when the terms move across." }),
        q("c60002bf-cbed-4433-b414-5d458330fc40", after(flow("The tower above the first x is y again", ["x, x, x, …", "y = xʸ", "log y"], ["same y", "log"], "log y = y log x")), { trap: "y·x^(y−1) treats the power as a constant, but the power is y." }),
      ],
      exam: [
        idea("A long product at x = 0", r`y = \big[(1+a_1x)(1+a_2x)\cdots\big]^p,\quad y'(0) = p\,(a_1+a_2+\dots)`, ["Take logs: the product becomes a sum.", "At x = 0, y is 1 and each bottom is 1.", "Add the x numbers, then times the power."], columns(["1", [[1, "1"]]], ["2", [[2, "2"]]], ["3", [[3, "3"]]], ["4", [[4, "4"]]])),
        q("4a368943-2e9d-4c0a-9147-caf3c1124b5f", after(columns(["k = 1", [[2, "2"]]], ["k = 2", [[4, "4"]]], ["k = 3", [[6, "6"]]], ["k = 4", [[8, "8"]]])), { faster: "Power 2 times (1 + 2 + … + n) gives n(n + 1)." }),
        q("480c19a7-70f8-4f95-a39b-c4c85c4d1b11", after(columns(["1", [[2, "2"]]], ["4", [[8, "8"]]], ["9", [[18, "18"]]], ["16", [[32, "32"]]])), { trap: "The x numbers are 1, 4, 9: add squares. Keep the power 2 in front.", faster: "Take n = 1: y = (x + 1)², slope 2. Only the option over 3 gives 2." }),
        q("f2e27584-4537-42a5-a355-3aa7ce445697", after(touch("log tan x over log sin x falls steeply at π/4", (x) => Math.log(Math.tan(x)) / Math.log(Math.sin(x)), Math.PI / 4, [0.35, 1.1], [-4, 4], "y = 0", { across: [[Math.PI / 4, "π/4"]] })), { faster: r`Write $\frac{\log\tan x}{\log\sin x}$. At $\frac\pi4$ the top is 0, so only its derivative stays.`, trap: r`$\log\sin\frac\pi4 = -\frac12\log 2$ is negative.` }),
        challenge("108e8981-3caf-4cfd-80e5-0fbf2a438b0a", after(numbers(["4", "3", "2", "1", "✗", "−1", "−2", "…", "−95"], (v) => v === "✗", 9)), { trap: "95 factors are negative, so λ is negative.", faster: "Only the term that removes (x − 5) is not zero." }),
      ],
      close: [
        wrong("Half an answer", r`$\frac{d}{dx}x^x = x\cdot x^{x-1}$`, r`Both parts count: $x^x(1+\log x)$.`, touch("x to the x is flat where log x = −1", (x) => x ** x, 1 / Math.E, [0.05, 1.8], [0, 3], "slope 0", { across: [[1, "1"]] })),
        recap("Power has x in it: take logs.", "A sum: log each term alone.", "Long product at 0: add the x numbers.", "Other base: write it as log over log."),
        ...homework("339d9abf-d1b9-4799-afd4-9f3e14908916", "960e6e7f-7e48-4271-8ebd-0d3722f30ad0", "70dcd587-f662-46f1-89ea-8d9a9f133f9b", "19f40e50-c2cd-470d-a49d-48845661c143", "1cec7424-e390-4242-9595-bc85484e9611", "a212a04c-22cf-4345-93be-642195b1492e"),
      ],
    },
    {
      title: "Implicit relations and endless forms",
      goal: "Find dy/dx when y is not alone, including endless roots and second derivatives.",
      recall: [
        ask("y is a function", r`Differentiate $y^2$ with respect to $x$.`, r`$2y\,\frac{dy}{dx}$.`, undefined, flow("x gives y, y gives y squared", ["x", "y", "y²"], ["dy/dx", "2y"])),
        ask("A product", r`Differentiate $xy$ with respect to $x$.`, r`$y + x\,\frac{dy}{dx}$.`),
      ],
      basic: [
        ask("Slope on a circle", r`On $x^2 + y^2 = 25$, differentiate both sides by $x$. What is $\frac{dy}{dx}$?`, r`$-\frac xy$.`, r`$2x + 2y\,\frac{dy}{dx} = 0$`, after(beside(graph("The circle x² + y² = 25 with its tangent at (3, 4)", { from: -6, to: 9, low: 0, high: 7, square: true, curves: [{ f: (x) => Math.sqrt(25 - x * x) }], tangents: [{ f: (x) => Math.sqrt(25 - x * x), at: 3 }], dots: [[3, 4, "(3, 4)"]] }), "(3, 4)", "start"))),
        idea("Implicit differentiation", r`\frac{d}{dx}\,g(y) = g'(y)\,\frac{dy}{dx}`, ["Differentiate both sides as they stand.", "Every y term brings a dy/dx.", "Collect dy/dx, then put the point in."], flow("Differentiate, collect, then put the point in", ["F(x, y)", "d/dx", "dy/dx"], ["both sides", "collect"])),
        q("3c2028fd-7b65-40bf-938e-56579b6d321d", after(touch("The curve 3y² − 2xy − x = 0 at the point (12/5, 2)", (x) => (x + Math.sqrt(x * x + 3 * x)) / 3, 2.4, [0, 5], [0, 4], "y = 2", { across: [[2.4, "12/5"]] })), { trap: "36/25 is dx/dy, the fraction upside down.", faster: "Solve for x = 3y²/(2y + 1), find dx/dy, then turn it over." }),
        q("9a060609-070b-44b5-8a40-05f86268bb57", after(touch("The curve log(x + y) = 2xy rises with slope 1 at (0, 1)", (x) => root((y) => Math.log(x + y) - 2 * x * y, Math.max(0, -x) + 1e-9, x > 0 ? 1 / (2 * x) - x : 6), 0, [-0.35, 0.18], [0, 2], "(0, 1)")), { trap: "Find y first: at x = 0, log y = 0, so y = 1 and not 0." }),
      ],
      build: [
        q("74580851-3cb2-4046-893b-d6e28a4df2ae", after(touch("The curve y = −x/(x − 2) has slope 2 at (1, 1)", (x) => -x / (x - 2), 1, [0, 1.8], [0, 5], "(1, 1)", { across: [[1, "1"]] })), { trap: "The point lies on the curve: that is a second equation, 1 + a + b = 0." }),
        idea("Every term of one degree", r`x^2 - 34xy + y^2 = 0 \;\Rightarrow\; y = kx \;\Rightarrow\; \frac{dy}{dx} = \frac yx`, ["Every term has the same degree.", "Then the graph is lines through the origin.", "So the slope is y/x."], beside(plot("On a line through the origin the slope is y/x", (x) => x / 3, [0, 6], [0, 6], { curves: [{ f: (x) => x / 3 }, { f: (x) => 2 * x }], dots: [[3, 1, "y = k₁x"], [2, 4, "y = k₂x"]] }), "y = k₂x", "end")),
        q("2e889b58-c23c-4820-a622-30962a638b9e", after(flow("Put y = kx: the x² drops out and k is a fixed number", ["x, y", "y = kx", "y′ = k"], ["same degree", "d/dx"], "k² − 34k + 1 = 0")), { faster: "The slope is y/x. Set each option equal to y/x: only the right one gives back x² + y² = 34xy." }),
        q("91447c3d-e4f4-4a66-baaf-2e8baaead002", after(plot("The curve xy = 1 has slope −y/x", (x) => 1 / x, [0.3, 3], [0, 3.5], { tangents: [{ f: (x) => 1 / x, at: 1 }], dots: [[1, 1, "(1, 1)"]] })), { faster: "Square the first, take away the second: 2x²y² = 2, so x²y² = 1." }),
        idea("Endless roots", r`y = \sqrt{f + \sqrt{f + \dots}} \;\Rightarrow\; y^2 = f + y`, ["Under the first root, the rest is y again.", "Square first, then differentiate.", "You get dy/dx = f′ over (2y − 1)."], flow("The endless tail is the whole of y again", ["√(f+√…)", "√(f+y)", "y² = f+y"], ["tail = y", "square"])),
        q("043b6886-7511-4b2e-a6a0-c50eb9887eb5", { faster: "Every such root gives f′ over (2y − 1). Here f′ = 1 − cos x." }),
        q("ceed9d26-95e6-4d69-a015-161f3449b588", after(touch("At π/4 the endless root of tan x is about 1.62", (x) => (1 + Math.sqrt(1 + 4 * Math.tan(x))) / 2, Math.PI / 4, [0.1, 1.2], [0, 3], "y = 1.62", { across: [[Math.PI / 4, "π/4"]] })), { trap: "They ask the square of the slope. 5/4 is upside down." }),
      ],
      exam: [
        q("80efd6f2-4569-457a-9abf-570e57b2c50a", after(touch("The curve e^y + xy = e passes through (0, 1), falling", (x) => { let y = 1; for (let i = 0; i < 40; i++) y -= (Math.exp(y) + x * y - Math.E) / (Math.exp(y) + x); return y; }, 0, [-1, 2], [0, 2], "(0, 1)", { across: [[1, "1"]] })), { trap: "Differentiating e^y·y′ again needs the product rule: e^y(y′)² + e^y·y″." }),
        q("95a20268-67b2-4f23-8aaf-3ea772ede2fc", { trap: "It asks dx/dy. (a − b)/(a + b) is dy/dx." }),
        challenge("51ede64f-73ec-4c7f-a5ea-b48384aa3265", after(flow("Put x³ = sin A and y³ = sin B", ["x³ = sin A", "y³ = sin B", "A − B"], ["and", "so"], "dA = dB")), { trap: "In MHT-CET practice, 48 in 100 chose y²/x² in front. Solving for y′ puts y² below.", faster: "Put x³ = sin A, y³ = sin B. Then A − B is constant." }),
      ],
      close: [
        wrong("The missing dy/dx", r`$\frac{d}{dx}(x^2+y^2) = 2x+2y$`, r`$2x + 2y\,\frac{dy}{dx}$`, beside(graph("Circle x² + y² = 25 and its tangent at (4, 3)", { from: -6, to: 9, low: 0, high: 7, square: true, curves: [{ f: (x) => Math.sqrt(25 - x * x) }], tangents: [{ f: (x) => Math.sqrt(25 - x * x), at: 4 }], dots: [[4, 3, "(4, 3)"]] }), "(4, 3)", "start")),
        recap("Every y term brings dy/dx.", "Find the point before you put it in.", "Same degree everywhere: slope is y/x.", "Endless form: call the tail y."),
        ...homework("feaa4077-94ec-43e6-9199-1d1e950d9ba3", "74482009-2947-4099-aafe-4be72ae85f07", "60350d46-f156-45b4-94cd-f7c397d609a1", "865eddd7-0449-490d-b915-ab78777e6a0b", "3b434363-9610-4942-81c2-d1936d474619", "7b8518ce-c1e2-4d0f-9eb6-1ddc3c934748"),
      ],
    },
    {
      title: "Inverse functions and inverse trig",
      goal: "Use 1 over f′ for an inverse, and clear the inverse trig before you differentiate.",
      recall: [
        ask("The two tables", r`Differentiate $\sin^{-1}x$ and $\tan^{-1}x$.`, r`$\frac{1}{\sqrt{1-x^2}}$ and $\frac{1}{1+x^2}$.`),
        ask("Go back", r`If $f(2) = 5$, what is $f^{-1}(5)$?`, "2.", undefined, flow("f takes 2 to 5, the inverse takes 5 back to 2", ["2", "5", "2"], ["f", "f⁻¹"])),
      ],
      basic: [
        ask("A slope turned over", r`$f(x) = 3x + 2$. What is the slope of $f^{-1}$?`, r`$\frac13$.`, r`$f^{-1}(x) = \frac{x-2}{3}$`, after(plot("The line 3x + 2 and its inverse", (x) => 3 * x + 2, [-2, 5], [-2, 5], { square: true, curves: [{ f: (x) => 3 * x + 2, says: "f" }, { f: (x) => (x - 2) / 3, says: "f⁻¹" }, { f: (x) => x, dashed: true }] }))),
        idea("The inverse rule", r`g = f^{-1} \;\Rightarrow\; g'(x) = \frac{1}{f'(g(x))}`, ["First find the input that gives x.", "Find f′ at that input.", "Turn it over."], plot("A curve, its mirror in y = x, and their slopes", (x) => Math.exp(x) - 1, [-1, 3], [-1, 3], { square: true, curves: [{ f: (x) => Math.exp(x) - 1, says: "f" }, { f: (x) => (x > -1 ? Math.log(x + 1) : NaN), says: "f⁻¹" }, { f: (x) => x, dashed: true }] })),
        q("f307c3c9-0719-455a-9384-f0a0e80b1dba", after(touch("x³ + e^(x/2) passes 1 at x = 0 with slope one half", (x) => x ** 3 + Math.exp(x / 2), 0, [-0.8, 1.2], [0, 4], "slope 1/2", { across: [[1, "1"]] })), { trap: "Do not put 1 into f′. Find x with f(x) = 1: it is x = 0." }),
        q("8e3bc30a-0439-408a-9531-3a0edb9add8a", after(flow("g undoes f", ["x", "g(x)", "x"], ["g", "f"], "f′(g) · g′ = 1")), { trap: "f′ is read at g(x), so the answer has e to the g(x)." }),
      ],
      build: [
        ask("Draw the angle", r`If $\theta = \tan^{-1}x$, what is $\sec\theta$?`, r`$\sqrt{1+x^2}$.`, "Draw a right triangle with sides 1 and x.", after(tri("A right triangle with base 1 and height x", 1, 0.75, ["1", "x", "√(1+x²)"]))),
        q("06bd6abe-5be2-4e50-936e-e493bf7d41b1", after(touch("y = √(1 + x²) has slope 1/√2 at x = 1", (x) => Math.sqrt(1 + x * x), 1, [-2, 3], [0, 4], "x = 1", { across: [[1, "1"]] })), { faster: r`$\sec(\tan^{-1}x) = \sqrt{1+x^2}$. No inverse trig is left.` }),
        q("53569821-4597-4d0a-b828-37d76a602c80", after(tri("A right triangle with slant 1 and height x", 0.8, 0.6, ["√(1−x²)", "x", "1"])), { faster: r`With $\theta = \sin^{-1}x$: $y = 2\sin\theta\cos\theta = 2x\sqrt{1-x^2}$.` }),
        q("81b68d16-6891-4b44-9163-9370d3f098df", after(plot("e to the cos⁻¹ x falls across its domain", (x) => Math.exp(Math.acos(x)), [-1, 1], [0, 24], { across: [[-1, "−1"], [1, "1"]] })), { trap: "h′/h is only the slope of the power. The exponential cancels." }),
        idea("Put x = cos θ", r`\frac{1-\cos\theta}{1+\cos\theta} = \tan^2\frac\theta2,\quad \frac{1+\cos\theta}{1-\cos\theta} = \cot^2\frac\theta2`, ["A root of (1 − x)/(1 + x) asks for x = cos θ.", "It becomes tan of half the angle.", "Then y is a plain function of x."], tri("A right triangle with slant 1 and base x", 0.6, 0.8, ["x = cos θ", "√(1−x²)", "1"])),
        q("8d06d242-6044-445c-8c71-5c3d1e8140b2", after(plot("y = (1 − x)/2, a straight line", (x) => (1 - x) / 2, [-1, 1], [0, 1.2], { across: [[-1, "−1"], [1, "1"]], up: [[1, "1  "]] })), { faster: r`With $x = \cos\theta$, the $\cot^{-1}$ is $\frac\theta2$, so $y = \sin^2\frac\theta2 = \frac{1-x}{2}$.` }),
        q("73db73e0-b0ca-4270-8578-97461442aaf1", after(plot("y = √(1 − x²), a half circle", (x) => Math.sqrt(1 - x * x), [-1.2, 1.2], [0, 1.2], { square: true, across: [[-1, "−1"], [1, "1"]] })), { faster: r`With $x = \cos\theta$ the whole thing is $\sin\theta = \sqrt{1-x^2}$.` }),
      ],
      exam: [
        q("9a9114bf-0b97-46d1-831b-db31703a7f68", after(touch("y = x + π/4 near π/6: slope 1", (x) => Math.atan(Math.sqrt((1 + Math.sin(2 * x)) / (1 - Math.sin(2 * x)))), Math.PI / 6, [0, 0.75], [0, 1.8], "slope 1", { across: [[Math.PI / 6, "π/6"]] })), { trap: r`The angle is $2x$, so the root is $\tan(\frac\pi4 + x)$, not $\tan(\frac\pi4 + \frac x2)$. The slope is 1, not $\frac12$.` }),
        q("e7400c30-cef1-46cc-bba1-cb85866a17fc", after(touch("y = π/4 − 5x/2 near 0: a falling line", (x) => Math.PI / 4 - (5 * x) / 2, 0, [-0.2, 0.25], [0, 1.4], "slope −5/2", {})), { faster: r`$\frac{1+\sin\theta}{\cos\theta} = \tan(\frac\pi4 + \frac\theta2)$, and $\cot^{-1}$ of it is $\frac\pi4 - \frac\theta2$.` }),
        challenge("12a0250a-4db5-468e-8c80-7479e68bc43c", after(tri("The opposite side is sin θ, the base √cos 2θ, the slant cos θ", 0.8, 0.55, ["√cos 2θ", "sin θ", "cos θ"], "A")), { trap: "It is d/d(tan θ), so there is no sec² θ in the answer." }),
      ],
      close: [
        wrong("f′ at the wrong place", r`$f(x) = x^3 + x$: $(f^{-1})'(2) = \dfrac{1}{f'(2)}$`, r`$f(1) = 2$, so take $\dfrac{1}{f'(1)} = \dfrac14$.`, touch("x³ + x passes 2 at x = 1", (x) => x ** 3 + x, 1, [0, 1.6], [0, 6], "(1, 2)", { across: [[1, "1"]] })),
        recap("Inverse: find the input, then turn f′ over.", "Draw the triangle before you differentiate.", "Root of (1 − x)/(1 + x): put x = cos θ.", "h′/h of e to the g is just g′."),
        ...homework("24de5e9b-fbbf-4769-9581-faba06eb1bc6", "a3df3f09-3fdb-43f3-974b-26acbd5a086b", "ff28ea6f-99a9-4597-8c8d-e236a5b33208", "80491bc7-12ac-4f0b-9e0d-a4c0024aab22", "37c30d0c-07dd-42ee-94a9-6b9a803d7559", "08277cbe-0558-4556-b97d-6757a5dda10f"),
      ],
    },
    {
      title: "Substitutions and sums of arctans",
      goal: "Collapse the inverse trig with a substitution, and split a tan inverse into two.",
      recall: [
        ask("Double angle", r`Put $t = \tan\theta$ in $\frac{2t}{1+t^2}$. What is it?`, r`$\sin 2\theta$.`),
        ask("Tan of a sum", r`Write $\tan(A+B)$.`, r`$\dfrac{\tan A + \tan B}{1 - \tan A\tan B}$.`),
      ],
      basic: [
        ask("Name x", r`Put $x = \tan\theta$ in $\tan^{-1}\frac{2x}{1-x^2}$, with $|x| < 1$. What is left?`, r`$2\theta = 2\tan^{-1}x$.`, undefined, after(plot("The curve is 2 tan⁻¹ x between −1 and 1", (x) => 2 * Math.atan(x), [-1, 1], [-1.8, 1.8], { across: [[-1, "−1"], [1, "1"]] }))),
        idea("Put x = tan θ", r`\sin^{-1}\tfrac{2x}{1+x^2} = \cos^{-1}\tfrac{1-x^2}{1+x^2} = \tan^{-1}\tfrac{2x}{1-x^2} = 2\tan^{-1}x`, ["Read the shape, then name x.", "3x − x³ over 1 − 3x² gives 3 tan⁻¹ x.", "All three agree for 0 ≤ x < 1. Outside, check the angle."], tri("A right triangle with base 1 and height x", 1, 0.6, ["1", "x = tan θ", "√(1+x²)"])),
        q("ecdf64fa-31a9-4455-bb37-9cd0d679f7e7", after(touch("3 tan⁻¹ 4x has slope 12 at 0", (x) => 3 * Math.atan(4 * x), 0, [-0.5, 0.5], [-4, 4], "slope 12", {})), { faster: "At x = 0 the slope is 12. Only one option gives 12 there." }),
        q("4c735fe7-6d34-444c-bf2f-9245bfd444ab", after(touch("2 tan⁻¹ of 2 to the x rises at x = 1", (x) => 2 * Math.atan(2 ** x), 1, [-3, 4], [0, 3.6], "x = 1", { across: [[1, "1"]] })), { faster: "4ˣ is (2ˣ)², so y = 2 tan⁻¹(2ˣ)." }),
        q("0cfbfe98-4174-4749-901f-036de0ca7419", after(touch("2 tan⁻¹(log x) has slope 2 at x = 1", (x) => 2 * Math.atan(Math.log(x)), 1, [0.4, 2.4], [-2, 2], "slope 2", { across: [[1, "1"]] })), { faster: "Near x = 1, y is about 2 log x, so the slope is 2." }),
      ],
      build: [
        q("f484425a-4f27-4c04-8fcf-e519dbde932c", after(flow("y is 2 tan⁻¹ t with t = 3x to the power 3/2", ["x", "t = 3x√x", "2 tan⁻¹ t"], ["9√x / 2", "2/(1 + t²)"], "9√x / (1 + 9x³)")), { faster: r`$6x\sqrt x = 2t$ and $9x^3 = t^2$ with $t = 3x^{3/2}$, so $y = 2\tan^{-1}t$.`, trap: r`$\frac{3}{1+9x^3}$ forgets the 2 in front and the $\frac32$ from $x^{3/2}$ together.` }),
        idea("Split a tan inverse", r`\tan^{-1}\frac{a+b}{1-ab} = \tan^{-1}a + \tan^{-1}b`, ["Make the bottom start with 1.", "A minus on top goes with a plus below.", "The constant part has slope 0.", "Past ab = 1 the angles differ by π: same slope."]),
        q("fc32abdc-b92e-45fc-9a6f-b802f3cff670", after(plot("The sum is tan⁻¹(3/2) + tan⁻¹ 4x", (x) => Math.atan(1.5) + Math.atan(4 * x), [-1, 0.6], [-1, 2.6], { level: [Math.atan(1.5)] })), { trap: "3x/(1 + 4x²) is tan⁻¹ 4x − tan⁻¹ x. That − tan⁻¹ x cancels the other." }),
        q("30724f2d-c21a-438e-a4e7-d41027150910", after(plot("The sum stays at one height near x = 1", () => Math.PI / 4 + Math.atan(4), [0.75, 1.1], [0, 3], { across: [[1, "1"]] })), { faster: "One part is π/4 − tan⁻¹(2 log x), the other tan⁻¹ 4 + tan⁻¹(2 log x)." }),
      ],
      exam: [
        idea("Inverse trig against inverse trig", r`u = a\theta,\; v = b\theta \;\Rightarrow\; \frac{du}{dv} = \frac ab`, ["One substitution for both.", "Write each as a number times θ.", "Divide the two numbers."], plot("u = aθ and v = bθ are straight lines against θ", (x) => x, [0, 1.2], [0, 2.6], { curves: [{ f: (x) => x, says: "u" }, { f: (x) => 2 * x, says: "v" }] })),
        q("4ac2f79b-101f-4f10-ba93-fa60fa9827e7", after(beside(plot("u against v is a straight line of slope one quarter", (v) => v / 4, [0, 1.5], [0, 0.5], { tangents: [{ f: (v) => v / 4, at: 0.8 }], dots: [[0.8, 0.2, "slope 1/4"]] }), "slope 1/4", "end")), { faster: "x = tan θ gives u = θ/2 and v = 2θ.", trap: "1/2 comes from taking v = θ. It is 2θ." }),
        q("5806c262-44a1-4748-831e-ba4b9b382478", after(plot("u = π/4 − v/2 falls as v grows", (v) => Math.PI / 4 - v / 2, [0, 1.5], [0, 1], { across: [[1.5, "v"]] })), { faster: "Put x² = cos 2θ. Then u = π/4 − θ and v = 2θ.", trap: "u falls while θ grows, so the sign is minus." }),
        challenge("a676ee2a-9396-4404-b5fa-6603bb66f419", after(flow("The middle angles cancel in pairs", ["first", "second", "… nth"], ["+", "+"], "tan⁻¹(x+n) − tan⁻¹x")), { faster: "n = 1 gives y′(0) = −1/2. Only one option matches." }),
      ],
      close: [
        wrong("Out of the range", r`$\sin^{-1}\dfrac{2x}{1+x^2} = 2\tan^{-1}x$ for every $x$`, r`For $x > 1$ it is $\pi - 2\tan^{-1}x$.`, plot("The curve rises up to x = 1 and then falls", (x) => Math.asin((2 * x) / (1 + x * x)), [-0.2, 4], [-0.4, 1.9], { across: [[1, "1"]] })),
        recap("2x/(1 + x²) family: put x = tan θ.", "Check that the angle stays in range.", "Split a tan inverse, then differentiate.", "Two inverses: one θ for both."),
        ...homework("01088a51-9756-45f4-a4ab-ff35c3f72bbd", "23ff2157-797c-4711-9176-ebb5480a36bc", "ad13852e-9e8c-4494-acb1-9416090063f4", "51956de4-cc3d-4747-b8af-d96c6f40e925", "68e5b837-4bf2-45ac-af6d-99aa0cb466eb", "bf160cee-637a-487f-b11b-b4c0dd477ee7"),
      ],
    },
    {
      title: "Parametric and higher derivatives",
      goal: "Find slopes and second derivatives through a parameter, and use relations between derivatives.",
      recall: [
        ask("Twice", r`Find the second derivative of $x^4$.`, r`$12x^2$.`),
        ask("A falling power", r`Differentiate $\frac1x$ twice.`, r`$-\frac{1}{x^2}$, then $\frac{2}{x^3}$.`, undefined, plot("The curve 1/x bends upwards", (x) => 1 / x, [0.3, 4], [0, 3.5])),
      ],
      basic: [
        ask("Both move with t", r`$x = t^2$ and $y = t^3$. Guess $\frac{dy}{dx}$.`, r`$\frac{3t}{2}$.`, r`$\frac{dy/dt}{dx/dt} = \frac{3t^2}{2t}$`, after(plot("The curve y² = x³ with its tangent at t = 1", (x) => x ** 1.5, [0, 2.2], [0, 3.2], { tangents: [{ f: (x) => x ** 1.5, at: 1 }], dots: [[1, 1, "t = 1"]] }))),
        idea("Through a parameter", r`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`, ["Differentiate x and y by t.", "y goes on top.", "The answer may stay in t."], fork("t gives both x and y", "t", ["x", "y"], ["dx/dt", "dy/dt"], "dy/dx = (dy/dt) ÷ (dx/dt)")),
        q("31acf395-cafe-4d69-b52e-ce59825638f2", after(fork("Both rates carry the same bracket", "t", ["x", "y"], ["B/t³", "B/t²"], "B = −1 − 2 log t")), { faster: "Both derivatives carry −(1 + 2 log t). It cancels and leaves t." }),
        q("cdd58a5c-8489-4075-a920-af452b7ac766", after(plot("2 log x + 3 log y is fixed, so y falls as x grows", (x) => 2 ** (Math.PI / 6) * x ** (-2 / 3), [0.5, 3], [0, 3], { tangents: [{ f: (x) => 2 ** (Math.PI / 6) * x ** (-2 / 3), at: 1.5 }] })), { faster: "tan⁻¹ t + cot⁻¹ t is fixed, so 2 log x + 3 log y is fixed." }),
      ],
      build: [
        idea("Second derivative with a parameter", r`\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}`, ["Find dy/dx first.", "Differentiate that by t.", "Divide by dx/dt once more."], flow("Two steps, each divided by dx/dt", ["y", "dy/dx", "d²y/dx²"], ["d/dt ÷ dx/dt", "d/dt ÷ dx/dt"])),
        q("8823e881-aa6d-4d50-b7fa-69b672da19ae", after(touch("The astroid x = sin³t, y = cos³t near t = π/3", (x) => (1 - x ** (2 / 3)) ** 1.5, Math.sin(Math.PI / 3) ** 3, [0, 1.1], [0, 1.1], "t = π/3", { square: true, across: [[1, "a"]], up: [[1, "a"]] })), { trap: "Never divide y″ in t by x″ in t. Differentiate dy/dx, then divide by dx/dt." }),
        q("1b0a3d18-cba6-4907-8724-0f078dcbce00", after(plot("xy is constant, so the path is y = c/x", (x) => 4.8 / x, [1, 5], [0, 5.5], {})), { faster: "xy = e^(π/2), so y = c/x and y″ = 2c/x³ = 2y/x²." }),
        idea("x differentiated by y", r`\frac{d^2x}{dy^2} = -\,\frac{d^2y/dx^2}{(dy/dx)^3}`, ["dx/dy is 1 over dy/dx.", "Differentiating again is by y.", "That brings one more 1 over dy/dx."], plot("y = x² and its mirror x = √y", (x) => x * x, [0, 3], [0, 3], { square: true, curves: [{ f: (x) => x * x, says: "y = x²" }, { f: (x) => Math.sqrt(x), says: "x = √y" }, { f: (x) => x, dashed: true }] })),
        q("10080c48-1297-496d-a8fa-373db8eff50f", { trap: r`Stopping at $\frac{-e^x}{(1+e^x)^2}$ misses one more $\frac{dx}{dy}$.` }),
      ],
      exam: [
        q("520d8a50-149d-4349-b761-f4afbb10f22d", after(flow("Differentiate 1/t by t, then divide by dy/dt", ["dx/dy = 1/t", "−1/t²", "−1/(12t⁵)"], ["d/dt", "÷ 12t³"])), { faster: "Count powers of t only. dx/dy is t⁻¹. Differentiate it (t⁻²), divide by t³: t⁻⁵. So n = 5." }),
        q("9419b7ce-4313-4465-b6ca-c515306a1c42", after(plot("h is a level line: it never changes", () => 1, [0, 12], [0, 2], { dots: [[5, 1, "h(5)"], [10, 1, "h(10)"]] })), { faster: "h′ = 2ff′ + 2gg′ = 2fg − 2gf = 0. So h is constant." }),
        q("c037a704-a178-4688-9fbf-f92d0bec4902", after(beside(plot("f(x) = x³ − 5x² + 2x + 6", (x) => x ** 3 - 5 * x * x + 2 * x + 6, [-1, 3], [-8, 8], { dots: [[2, -2, "f(2)"]] }), "f(2)", "end", 52)), { trap: "f′(1) and f″(2) are only numbers. Call them a and b." }),
        q("f7cb22bb-32c2-4d6b-9a2f-6ab6d88788f1", after(beside(plot("The fourth derivative of 1/(3x − 5) equals 1944 at x = 2", (x) => 1944 / (3 * x - 5) ** 5, [1.9, 2.6], [0, 5000], { dots: [[2, 1944, "x = 2"]] }), "x = 2", "start")), { faster: "Try x = 2: 3x − 5 = 1, and 4! × 3⁴ = 1944." }),
        challenge("a75b3915-2d65-4b86-949c-4b2d695e38a0", after(plot("With p = 1, y = cos t is the half circle", (x) => Math.sqrt(1 - x * x), [-1.2, 1.2], [0, 1.3], { square: true, across: [[-1, "−1"], [1, "1"]] })), { faster: "Take p = 1: y = √(1 − x²), and the expression comes to −y." }),
      ],
      close: [
        wrong("Dividing the second derivatives", r`$\dfrac{d^2y}{dx^2} = \dfrac{d^2y/dt^2}{d^2x/dt^2}$`, r`Differentiate $\dfrac{dy}{dx}$ by $t$, then divide by $\dfrac{dx}{dt}$.`, flow("Differentiate the slope, not y twice", ["dy/dx", "d/dt", "d²y/dx²"], ["by t", "÷ dx/dt"])),
        recap("Parametric: y rate over x rate.", "Second derivative: divide by dx/dt again.", "d²x/dy² is −y″ over (y′)³.", "If h′ = 0, h never changes."),
        ...homework("da343b44-ab01-4cca-bdbe-bf8d69f2e2d5", "41320c2c-7cb3-4116-8cf6-1d22992f5feb", "ec4aa980-63af-428e-a0ed-98698200f8fc", "13475bec-5ae1-4b50-b865-a053efbfad47", "1d9b17e9-8bdf-482b-aa96-30f33d7aac1f", "63ee2a05-8236-44fc-86eb-3fe163e142b6"),
      ],
    },
  ]
);
