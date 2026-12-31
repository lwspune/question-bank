import { graph, strips } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Fn = (x: number) => number;
type Extra = { from?: number; to?: number; low?: number; high?: number; across?: [number, string][]; breaks?: number[]; says?: string; g?: Fn };

/** The curve from a little before a to a little after b, with the area between a and b shaded. */
const under = (alt: string, f: Fn, a: number, b: number, o: Extra = {}) => {
  const g = o.g;
  const values = Array.from({ length: 121 }, (_, i) => a + ((b - a) * i) / 120)
    .flatMap((x) => (g ? [f(x), g(x)] : [f(x)]))
    .filter(Number.isFinite)
    .concat(0);
  const [lo, hi] = [Math.min(...values), Math.max(...values)];
  const pad = (hi - lo) * 0.16 || 1;
  const gap = (b - a) * 0.14;
  return graph(alt, {
    from: o.from ?? a - gap,
    to: o.to ?? b + gap,
    low: o.low ?? lo - pad,
    high: o.high ?? hi + pad,
    curves: [{ f, breaks: o.breaks }, ...(g ? [{ f: g, dashed: true }] : [])],
    areas: [{ f, g, from: a, to: b, says: o.says }],
    across: o.across,
  });
};
/** A function that jumps: one shaded step between each pair of the cuts. */
const stairs = (alt: string, f: Fn, cuts: number[], across: [number, string][]) => {
  const from = cuts[0];
  const to = cuts[cuts.length - 1];
  const mids = cuts.slice(1).map((b, i) => (cuts[i] + b) / 2);
  const values = mids.map(f).concat(0);
  const [lo, hi] = [Math.min(...values), Math.max(...values)];
  const pad = (hi - lo) * 0.18 || 1;
  const gap = (to - from) * 0.1;
  return graph(alt, {
    from: from - gap,
    to: to + gap,
    low: lo - pad,
    high: hi + pad,
    curves: [{ f, breaks: cuts }],
    areas: mids.map((m, i) => ({ f: () => f(m), from: cuts[i], to: cuts[i + 1] })),
    across,
  });
};
const { sin, cos, tan, abs, log, exp, sqrt, floor, PI } = Math;
const half = PI / 2;
const piMarks: [number, string][] = [[0, "0"], [half, "π/2"], [PI, "π"]];
const bothPi: [number, string][] = [[-PI, "−π"], [0, "0"], [PI, "π"]];
const sym = (alt: string, f: Fn, a: number, across: [number, string][]) => under(alt, f, -a, a, { across });
const frac = (x: number) => x - floor(x);
const kings = (x: number) => sin(x) / (sin(x) + cos(x));
const kingPair = (alt: string) =>
  under(alt, kings, 0, half, { across: [[0, "0"], [half, "π/2"]], g: (x) => 1 - kings(x), low: -0.1, high: 1.15 });

/** NDA Definite Integration. From /notes/nda-maths/definite-integration and the past questions. */
export const NDA_DEFINITE = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Definite Integration", slug: "nda-definite" },
  [
    {
      title: "Limits and antiderivatives",
      goal: "Find F, put in the two limits, and spot when the integrand is a derivative.",
      recall: [
        ask("Area of a triangle", r`What is $\int_0^2 x\,dx$?`, "2. It is a triangle with base 2 and height 2.", undefined, under("Line y = x from 0 to 2", (x) => x, 0, 2, { across: [[0, "0"], [2, "2"]] })),
        ask("Derivative first", r`What is $\frac{d}{dx}(x^2+1)^3$?`, r`$6x(x^2+1)^2$.`, undefined, under("Curve rising from 0", (x) => (x * x + 1) ** 3 / 8, 0, 1, { across: [[0, "0"], [1, "1"]] })),
      ],
      basic: [
        ask("Try it", r`Find $\int_1^3 2x\,dx$.`, r`$x^2$ from 1 to 3 is $9 - 1 = 8$.`, undefined, under("Line 2x shaded from 1 to 3", (x) => 2 * x, 1, 3, { across: [[1, "1"], [3, "3"]] })),
        idea("The main theorem", r`\int_a^b f(x)\,dx = F(b) - F(a), \quad F' = f`, ["Find F, then subtract: top limit first.", "No + C is needed: it cancels.", "Signed area: below the axis counts as minus."], under("Curve with area above and below the axis", (x) => sin(x), 0, 2 * PI, { across: [[0, "0"], [PI, "π"], [2 * PI, "2π"]] })),
        q("47b699c3-b790-4bb3-a8a5-4bd4ed8154d2", after(under("A curve with the same height at 1 and 4", (x) => (x - 1) * (x - 4) * 0.4 + 2, 1, 4, { across: [[1, "1"], [4, "4"]] })), { faster: "Try f = 5, a constant. Then f' = 0 and the integral is 0. Only 0 survives." }),
        q("c495a270-e92d-4c20-a77e-6113898e8717", under("Cosine from 0 to π/2", cos, 0, half, { across: [[0, "0"], [half, "π/2"]] }), { trap: r`$e^{\ln(\cos x)}$ is just $\cos x$. Simplify before you integrate.` }),
        q("18b9d352-2bc4-4ff8-a939-17eb2e790ea5", under("Area under tan cubed x plus tan x", (x) => tan(x) ** 3 + tan(x), 0, PI / 4, { across: [[0, "0"], [PI / 4, "π/4"]] }), { faster: r`It is $\tan x\sec^2x$. Put $u = \tan x$: $\int_0^1 u\,du = \tfrac12$.` }),
      ],
      build: [
        ask("Spot the derivative", r`Find $\int_0^1 \frac{2x}{x^2+1}\,dx$.`, r`$\ln(x^2+1)$ gives $\ln 2$.`, undefined, under("Area under 2x over x squared plus 1", (x) => (2 * x) / (x * x + 1), 0, 1, { across: [[0, "0"], [1, "1"]] })),
        idea("Look for a derivative", r`\int_a^b \frac{f'(x)}{f(x)}\,dx = \ln|f(b)| - \ln|f(a)|`, [r`$\int_a^b f'(x)\,dx = f(b) - f(a)$.`, "Top is the derivative of bottom: take ln of the bottom.", "Ask this before trying any method."]),
        q("1d64b92b-8171-4307-b674-b687018b3a4b", after(under("x to the x times 1 plus ln x from 1 to 2", (x) => x ** x * (1 + log(x)), 1, 2, { across: [[1, "1"], [2, "2"]] })), { faster: r`$x^x(1+\ln x)$ is the derivative of $x^x$: $2^2 - 1^1$.` }),
        q("a28639c2-c95c-4eae-8626-3b1b93077af2", under("Constant ln 2 from 2 to 10", () => log(2), 2, 10, { across: [[2, "2"], [10, "10"]], low: -0.2, high: 1 }), { faster: r`$\frac{f'}{f} = \ln 2$, a constant. So it is $(10-2)\ln 2$.` }),
        q("2cca5e2f-3f9a-4404-a71b-69cfe74999b4", under("Area under 1 over x plus 1 squared", (x) => 1 / (x + 1) ** 2, 0, 1, { across: [[0, "0"], [1, "1"]] }), { faster: r`Put $a = b = 0$: the integral is $\frac1{c^2}$. Only $\frac{1}{c(a+b+c)}$ gives it.` }),
      ],
      exam: [
        q("b7a8c8c8-df47-45fe-9b46-194833d360e2", under("Area under 1 over sin x plus cos x squared", (x) => 1 / (sin(x) + cos(x)) ** 2, 0, PI / 4, { across: [[0, "0"], [PI / 4, "π/4"]] }), { trap: r`Divide top and bottom by $\cos^2x$ first: $\frac{\sec^2x}{(1+\tan x)^2}$.` }),
        q("85e0b0d6-df31-4bcb-a493-23b077d6144c", under("Area under 1 over ln x from e to e squared", (x) => 1 / log(x), Math.E, Math.E ** 2, { across: [[Math.E, "e"], [Math.E ** 2, "e²"]] }), { faster: r`Do not integrate. Put $x = e^t$ in $I_1$ and it turns into $I_2$.` }),
        challenge("57bd8fb3-7f7d-490b-8e50-8f2d4611163a", after(graph("Arctan of 1 over x jumping at 0", { from: -1.3, to: 1.3, low: -1.9, high: 1.9, curves: [{ f: (x) => Math.atan(1 / x), breaks: [0] }], holes: [[0, half], [0, -half]], across: [[-1, "−1"], [1, "1"]] })), { trap: r`$\tan^{-1}\frac1x$ jumps at 0, so $F(1)-F(-1)$ is wrong. Integrate $\frac{-1}{1+x^2}$ instead.` }),
      ],
      close: [
        wrong("Limits without the simplifying", r`$\int_{-1}^{1}\frac{d}{dx}\tan^{-1}\frac1x\,dx = \tan^{-1}1 - \tan^{-1}(-1) = \frac{\pi}{2}$`, r`The function jumps at 0. Differentiate first: the answer is $-\frac{\pi}{2}$.`),
        recap("F(b) − F(a), top limit first.", "Simplify the integrand before integrating.", "Derivative over function gives ln.", "A jump inside the limits breaks F(b) − F(a)."),
        ...homework("e8ec2159-34f8-4930-b8b5-2247faebd00a", "9224dca9-c75b-417b-8224-0a52a419394f", "bbd3adc5-2bd2-4833-b96b-8ea6a8488af0", "0534c2bd-b918-4db8-b601-781d95f7f290", "d0d302d1-47ff-4188-8aff-16210348de81", "c343dcf1-0736-4476-852c-38509e505a27"),
      ],
    },
    {
      title: "Modulus: split at the kinks",
      goal: "Find where the inside changes sign, split there, and add positive pieces.",
      recall: [
        ask("Modulus", r`What is $|x-3|$ at $x = 1$ and at $x = 5$?`, "2 and 2.", undefined, under("V shape centred at 3", (x) => abs(x - 3), 1, 5, { across: [[1, "1"], [3, "3"], [5, "5"]] })),
        ask("Sign change", r`Where does $x^2 - 4$ change sign?`, r`At $x = -2$ and $x = 2$.`, undefined, under("Parabola x squared minus 4", (x) => x * x - 4, -3, 3, { across: [[-2, "−2"], [2, "2"]] })),
      ],
      basic: [
        ask("Try it", r`Find $\int_0^2 |x-1|\,dx$.`, "1. Two small triangles of area ½ each.", undefined, under("Modulus of x minus 1 from 0 to 2", (x) => abs(x - 1), 0, 2, { across: [[0, "0"], [1, "1"], [2, "2"]] })),
        idea("The method", r`\int_a^b |f(x)|\,dx`, [r`Solve $f(x) = 0$ inside the limits.`, r`Where $f<0$, write $-f$.`, "Integrate each piece and add. The total is never negative."], under("Signed area folded up", (x) => abs(x * x - 1), -2, 2, { across: [[-1, "−1"], [1, "1"]] })),
        q("7c8458a8-7859-4d58-9fcc-01a6829b7396", under("Modulus of x minus 5 from 2 to 8", (x) => abs(x - 5), 2, 8, { across: [[2, "2"], [5, "5"], [8, "8"]] }), { faster: r`Two right triangles, sides 3 and 3: $\tfrac92 + \tfrac92 = 9$.` }),
        q("8134c210-202a-443c-ad9b-03e7b0fce2dc", after(under("Modulus of x minus 1 from 0 to 4", (x) => abs(x - 1), 0, 4, { across: [[0, "0"], [1, "1"], [4, "4"]] })), { trap: "In NDA practice, 77 in 100 chose 4. That is the integral of x − 1 with no modulus." }),
      ],
      build: [
        ask("Sign function", r`What is $\frac{x}{|x|}$ for $x>0$ and for $x<0$?`, r`$1$ and $-1$.`, undefined, stairs("Step from minus 1 to 1 at 0", (x) => (x < 0 ? -1 : 1), [-2, 0, 2], [[-2, "−2"], [2, "2"]])),
        q("d7b55c6d-4088-4680-b078-338012445a94", stairs("Sign function, a below 0 and b above", (x) => (x < 0 ? -1 : 1), [-1, 0, 2], [[-1, "a"], [2, "b"]]), { faster: r`Try $a=-1$, $b=2$: $I = 1$. Only $a+b$ gives 1.` }),
        q("6cebf36d-9024-4e80-bd9d-139d8067dbe7", stairs("Sign function, both ends below 0", () => -1, [-2, -1], [[-2, "a"], [-1, "b"]]), { faster: r`Try $a=-2$, $b=-1$: $I=-1$. Only $a-b$ gives $-1$.` }),
        q("20f71371-a048-4443-8624-8bd2e9bd2765", after(under("ln x over x with the part below turned up", (x) => abs(log(x) / x), exp(-1), exp(2), { across: [[exp(-1), "1/e"], [1, "1"], [exp(2), "e²"]], high: 3 })), { trap: r`$\ln x$ is negative from $\frac1e$ to 1. Split there.` }),
      ],
      exam: [
        q("79f247bd-0a1d-4db7-abf2-c1813d55aed7", under("Gap between sine and cosine from 0 to π/2", sin, 0, half, { g: cos, across: [[0, "0"], [PI / 4, "π/4"], [half, "π/2"]] }), { faster: r`Both halves match: $2\int_0^{\pi/4}(\cos x - \sin x)\,dx$.` }),
        q("6d4da0c7-8540-4959-a0c4-9789dd4aa633", after(under("Modulus of x squared minus x minus 2 from 0 to 2", (x) => abs(x * x - x - 2), 0, 2, { across: [[0, "0"], [2, "2"]] })), { trap: r`The roots are $-1$ and $2$. Inside $[0,2]$ it stays negative, so change the sign throughout.` }),
        q("e831c807-dfa7-4a3d-a23e-494b4ddc61d5", under("Modulus of x squared minus x minus 2 from 1 to 3", (x) => abs(x * x - x - 2), 1, 3, { across: [[1, "1"], [2, "2"], [3, "3"]] }), { trap: "The kink at 2 is inside the limits. Split there." }),
        challenge("5b4154cb-cab1-437b-8147-7dd977f03802", under("Two kinks between 2 and 4", (x) => abs(x - 2) + abs(x - 3), 2, 4, { across: [[2, "2"], [3, "3"], [4, "4"]] }), { faster: "Two easy areas: |x − 2| gives 2, and |x − 3| gives 1." }),
      ],
      close: [
        wrong("Dropping the modulus", r`$\int_0^4 |x-1|\,dx = \left[\frac{x^2}{2}-x\right]_0^4 = 4$`, r`Split at 1: $\frac12 + \frac92 = 5$.`, under("Modulus of x minus 1 from 0 to 4", (x) => abs(x - 1), 0, 4, { across: [[0, "0"], [1, "1"], [4, "4"]] })),
        recap("Find the zeros first.", "Change the sign on negative pieces.", "Add the pieces.", "A kink inside the limits needs a split."),
        ...homework("2a68bd88-44b7-4b0f-9f19-e6da66ef9ea0", "b32097eb-82aa-45e5-a949-28243d37682a", "fc71540f-46cf-46b9-a827-eccb415dab04", "9d274ee8-21c7-4e66-813d-a4b2e512c8d6", "54482d75-8df8-4e16-9655-d9f13ca00f10"),
      ],
    },
    {
      title: "Greatest integer and periodic",
      goal: "Split a step function at its jumps, and count whole periods.",
      recall: [
        ask("Floor", r`What are $[2.7]$ and $[-0.3]$?`, r`$2$ and $-1$. The floor goes down.`, undefined, stairs("Floor steps", floor, [-1, 0, 1, 2, 3], [[-1, "−1"], [3, "3"]])),
        ask("Period", r`What is the period of $|\sin x|$?`, r`$\pi$.`, undefined, under("Modulus of sine", (x) => abs(sin(x)), 0, 2 * PI, { across: [[0, "0"], [PI, "π"], [2 * PI, "2π"]] })),
      ],
      basic: [
        ask("Try it", r`What is $\int_0^2 [x]\,dx$?`, "1. The steps have heights 0 and 1.", undefined, stairs("Two steps of the floor", floor, [0, 1, 2], [[0, "0"], [2, "2"]])),
        idea("Split at the jumps", r`\int_0^{n}[x]\,dx = 0+1+\dots+(n-1) = \frac{n(n-1)}{2}`, [r`$[x]$ is constant on $[n, n+1)$.`, r`For $[x^2]$, cut where $x^2$ is a whole number.`, "Add rectangle areas."], stairs("Floor from 0 to 4 as rectangles", floor, [0, 1, 2, 3, 4], [[0, "0"], [4, "4"]])),
        q("33c569a9-a9b1-4fbb-962d-74086fda3858", stairs("Floor of x squared from 0 to root 2", (x) => floor(x * x), [0, 1, sqrt(2)], [[0, "0"], [1, "1"], [sqrt(2), "√2"]]), { trap: "In NDA practice, 61 in 100 chose 2(√2 − 1). The height on [1, √2) is 1, not 2." }),
        q("d80c28cc-0531-49fe-942d-34a1afe00fec", undefined, { faster: r`Rectangles: $2(\sqrt3-\sqrt2) + 3(2-\sqrt3)$.` }),
        q("30d02af7-d3fb-4c39-827a-fde62770d669", strips("Thin strips under the fraction part", frac, { from: 2, to: 2.999, n: 12 }), { faster: "From n to n + 1 the graph is a triangle with base 1 and height 1." }),
        q("200347f3-138a-4b3c-83cc-8308a3eae1ac", after(stairs("Floor of x plus floor of minus x", (x) => floor(x) + floor(-x), [0, 1, 2], [[0, "a"], [2, "b"]])), { trap: r`In NDA practice, 30 in 100 chose 0. But $[x]+[-x] = -1$ when x is not whole.` }),
      ],
      build: [
        ask("Humps", r`Find $\int_0^{\pi} |\sin x|\,dx$.`, "2.", undefined, under("One hump of sine", (x) => abs(sin(x)), 0, PI, { across: piMarks })),
        idea("Whole periods", r`\int_0^{nT} f = n\int_0^{T} f, \qquad \int_a^{a+nT} f = n\int_0^T f`, [r`$|\sin x|$ has $T = \pi$.`, r`$\sin^4x+\cos^4x$ has $T = \frac{\pi}{2}$.`, "Use the period of the whole integrand."], under("Three equal humps", (x) => abs(sin(x)), 0, 3 * PI, { across: [[0, "0"], [PI, "π"], [2 * PI, "2π"], [3 * PI, "3π"]] })),
        q("b85aa14f-4bc8-4828-bd7f-e1f001dee3f4", under("Eight humps of sine", (x) => abs(sin(x)), 0, 8 * PI, { across: [[0, "0"], [8 * PI, "8π"]] }), { faster: "8 humps, each of area 2." }),
        q("e8dc70ea-37fe-4a09-901a-3a3c5ea4296b", under("Sine fourth plus cosine fourth over two periods", (x) => sin(x) ** 4 + cos(x) ** 4, 0, PI, { across: piMarks }), { trap: r`The period is $\frac{\pi}{2}$, so $20\pi$ holds 40 periods, not 10.` }),
        q("3cd8832a-6dd4-4d95-8390-0b3f424ea44c", under("A window of one period sliding", (x) => abs(sin(x)), 1, 1 + 3 * PI, { from: 0, to: 4 * PI, across: [[1, "a"], [1 + 3 * PI, "a + period"]] }), { trap: "In NDA practice, 31 in 100 chose 100. The window area does not change as a moves, so φ'(a) = 0." }),
      ],
      exam: [
        q("2fc35f4f-4623-4a87-bb2f-4331cbb79485", under("Humps of sine inside a window", (x) => abs(sin(x)), 1, 1 + 4 * PI, { from: 0, to: 5.5 * PI, across: [[1, "a"]] }), { faster: "100 periods, each of area 2." }),
        q("05c32038-2f77-417d-8486-63ae75565501", stairs("Floor of x squared from root 2 to root 3", (x) => floor(x * x), [sqrt(2), sqrt(3)], [[sqrt(2), "√2"], [sqrt(3), "√3"]]), { trap: r`Between $\sqrt2$ and $\sqrt3$, $x^2$ is between 2 and 3, so $[x^2] = 2$.` }),
        q("a74bbaf8-8220-46c8-90d5-d610acdf8fa5", under("Product of modulus and floor from 0 to 2", (x) => abs(x - 1) * floor(Math.min(x, 1.999999)), 0, 2, { to: 2, breaks: [1], across: [[0, "0"], [1, "1"], [2, "2"]] })),
        q("46c2cf34-6160-4ad3-a775-c8180d7bfb03", under("Product of modulus and floor from minus 1 to 0", (x) => abs(x - 1) * floor(Math.min(x, -0.000001)), -1, 0, { breaks: [0], across: [[-1, "−1"], [0, "0"]] }), { trap: r`On $[-1,0)$, $[x] = -1$, not 0.` }),
        challenge("0804083e-11c2-4e6e-a57d-016288ff5893", after(under("e to the fraction part, repeating", (x) => exp(frac(x)), 0, 3, { breaks: [1, 2], across: [[0, "0"], [1, "1"], [2, "2"], [3, "3"]] })), { faster: "Period 1: one piece is e − 1. There are 1000 of them." }),
      ],
      close: [
        wrong("Floor of a negative", r`On $(-1,0)$, $[x] = 0$`, r`$[x] = -1$ there. The floor always goes down.`, stairs("Floor steps below zero", floor, [-2, -1, 0, 1], [[-2, "−2"], [1, "1"]])),
        recap("Cut at every jump.", "For [x²], cut at √1, √2, √3.", "Whole periods: n times one period.", "Find the period of the whole integrand."),
        ...homework("17c8169a-65a5-4af6-9fce-76d99a5b050d", "d6106f02-57bf-4729-b438-f128857440a2", "e3100243-e08c-46d5-b557-3f17671f1010", "3ae7ff4d-0086-466c-8db1-5da09c6aa31f", "2b49c27f-9c48-4942-b9ce-4efe7fe41166"),
      ],
    },
    {
      title: "Odd, even and symmetric limits",
      goal: "Over −a to a, drop the odd part and double the even part.",
      recall: [
        ask("Odd or even", r`Which is odd: $x^3$, $\cos x$, $x^2$?`, r`$x^3$. It changes sign with x.`, undefined, sym("Cubic through the origin", (x) => x ** 3, 1.5, [[-1.5, "−a"], [1.5, "a"]])),
        ask("A product", r`Is $x\cos x$ odd or even?`, "Odd: odd times even.", undefined, sym("x cos x", (x) => x * cos(x), PI, bothPi)),
      ],
      basic: [
        ask("Try it", r`What is $\int_{-2}^{2} x^3\,dx$?`, "0. The left area cancels the right.", undefined, after(sym("Cubic with areas on both sides", (x) => x ** 3, 2, [[-2, "−2"], [2, "2"]]))),
        idea("Symmetric limits", r`\int_{-a}^{a}f = \begin{cases}0 & f \text{ odd}\\ 2\int_0^a f & f \text{ even}\end{cases}`, ["Odd: the two sides cancel.", "Even: the two sides are equal.", "Check the whole integrand, one term at a time."], sym("Areas of an odd function cancel", sin, PI, bothPi)),
        q("5e4d45a3-95d5-460e-bc97-945b8759f5b7", after(sym("A straight line through the origin", (x) => x, 1, [[-1, "−1"], [1, "1"]])), { faster: r`Try $f(x) = x$: the integral is 0. Only 0 survives.` }),
        q("55cdc03f-3be6-4b3b-909d-4e93c1e85778", after(sym("Odd integrand between minus 1 and 1", (x) => (3 * sin(x) - sin(3 * x)) * cos(x) ** 2, 1, [[-1, "−1"], [1, "1"]])), { faster: "Every term is odd times even. Odd over −1 to 1 gives 0." }),
        q("f827e3e2-f5f7-46ff-b45d-911facb012c6", sym("sin x minus tan x", (x) => sin(x) - tan(x), PI / 4, [[-PI / 4, "−π/4"], [PI / 4, "π/4"]]), { faster: r`Both $\sin x$ and $\tan x$ are odd.` }),
        q("e286ffc6-5962-44ba-a2ce-5a664752ffa0", sym("A lopsided curve and its mirror", (x) => exp(x / 2), 2, [[-2, "−a"], [2, "a"]])),
      ],
      build: [
        idea("Fold the interval", r`\int_{-a}^{a} h(x)\,dx = \int_0^a [h(x)+h(-x)]\,dx`, ["Use it when h is neither odd nor even.", "The odd part of h goes away.", r`Even $f(\cos x)$ over $0$ to $\pi$ folds at $\frac{\pi}{2}$.`], sym("e to the x over symmetric limits", exp, 1, [[-1, "−1"], [1, "1"]])),
        q("0886bac8-80a0-4464-ad51-5f0b1382d20b", sym("e to cos x sin x plus e to sin x cos x", (x) => exp(cos(x)) * sin(x) + exp(sin(x)) * cos(x), half, [[-half, "−π/2"], [half, "π/2"]]), { trap: r`Only the first term is odd. $e^{\sin x}\cos x$ is not: it integrates to $e^{\sin x}$.` }),
        q("e2dd781f-83ed-46cf-bf2c-10d03ecc0810", sym("ln of 1 plus x minus ln of 1 minus x", (x) => log(1 + x) - log(1 - x), 0.5, [[-0.5, "−½"], [0.5, "½"]]), { faster: "f(−x) = −f(x), so it is odd." }),
        q("07947a63-239c-453e-ab86-5884783d685b", sym("A cubic with a constant", (x) => x ** 3 - x + 1, 2, [[-2, "−2"], [2, "2"]]), { faster: "ax³ and bx are odd, so only c stays: the value is 4c." }),
      ],
      exam: [
        idea("The 1 + aˣ trick", r`\int_{-a}^{a}\frac{f(x)}{1+c^{x}}\,dx = \int_0^a f(x)\,dx \quad (f \text{ even})`, ["Add the integrand at x and at −x.", "The two bottoms add to give 1.", "Works for any c > 0."], under("Two weights that add to 1", (x) => 1 / (1 + 3 ** x), -3, 3, { g: (x) => 1 - 1 / (1 + 3 ** x), low: -0.1, high: 1.2, across: [[-3, "−3"], [3, "3"]] })),
        q("9864ba6e-3bb5-4ee6-9ca8-b3a0ff1c9214", sym("Sine and cosine fourth powers split by 3 to the x", (x) => (sin(x) ** 4 + cos(x) ** 4) / (1 + 3 ** x), 2 * PI, [[-2 * PI, "−2π"], [2 * PI, "2π"]]), { faster: r`It is $\int_0^{2\pi}(\sin^4x+\cos^4x)\,dx$: four periods.` }),
        q("262c4e2c-86c6-4a61-a8ce-9547db1af01c", sym("sin squared over 1 plus 7 to the x", (x) => sin(x) ** 2 / (1 + 7 ** x), PI, bothPi), { trap: r`The integrand is not even. Dropping $7^x$ over $-\pi$ to $\pi$ gives $\pi$, which is wrong.`, faster: r`It is $\int_0^{\pi}\sin^2x\,dx = \frac{\pi}{2}$.` }),
        challenge("1fbeb833-3a95-4645-a19f-286216a9d945", sym("cos squared over 1 plus 2 to the x", (x) => cos(x) ** 2 / (1 + 2 ** x), PI, bothPi), { faster: r`Put $a = 1$: half of $\int_{-\pi}^{\pi}\cos^2x\,dx$, which is $\frac{\pi}{2}$.` }),
      ],
      close: [
        wrong("One odd term", r`One term is odd, so the whole integral is 0`, "Drop only the odd term. Integrate the rest.", sym("Odd part and even part together", (x) => x ** 3 + 1, 1.5, [[-1.5, "−a"], [1.5, "a"]])),
        recap("Odd gives 0.", "Even gives twice the half.", "Otherwise add h(x) and h(−x).", "1/(1 + cˣ) with even f: integrate f from 0 to a."),
        ...homework("90b821c5-3e82-4507-abed-61ca4539c8ab", "4e475b16-88d0-4839-b3e7-85883b70905d", "66a5fd16-ed4d-4938-9a0e-93a5b77a2f3f", "7379136d-b8a4-4062-86c5-5b2bc48b0da3", "f91ddace-e2e8-4e84-b621-c056b3088681"),
      ],
    },
    {
      title: "King's property",
      goal: "Replace x by a + b − x, add the two forms, and the integral opens.",
      recall: [
        ask("Mirror", r`If x runs from 0 to 5, what does $5-x$ do?`, "It runs from 5 down to 0: the same interval, backwards.", undefined, under("Straight line and its mirror", (x) => x, 0, 5, { g: (x) => 5 - x, across: [[0, "0"], [5, "5"]] })),
        ask("Add them", r`$\frac{2}{2+3} + \frac{3}{3+2} = ?$`, "1.", undefined, kingPair("Two shares that add to 1")),
      ],
      basic: [
        ask("Try it", r`Let $I=\int_0^4 \frac{x}{x+(4-x)}\,dx$. Find $I$.`, "The bottom is 4, so I = 2.", undefined, under("x over 4 from 0 to 4", (x) => x / 4, 0, 4, { across: [[0, "0"], [4, "4"]], low: -0.2, high: 1.2 })),
        idea("King's property", r`\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx`, [r`Use $a+b-x$: the limits stay the same.`, "Write I twice and add.", "Often the sum is a constant."], kingPair("sin over sin plus cos and its mirror")),
        q("31cc7adc-00ca-437e-8724-bf8ae44695d8", after(under("f of a minus x share, and its mirror", (x) => 0.5 + 0.3 * (x - 1), 0, 2, { g: (x) => 0.5 - 0.3 * (x - 1), low: -0.1, high: 1.1, across: [[0, "0"], [2, "a"]] })), { faster: r`Try $f$ = a constant: the integrand is $\frac12$, so it is $\frac a2$.` }),
        q("339a949c-0aa6-4f11-831a-d3e063ee99af", kingPair("sin over sin plus cos with its mirror"), { faster: r`Form $\frac{f(x)}{f(x)+f(a-x)}$ gives half the interval: $\frac{\pi}{4}$.` }),
        q("129f159c-ce6e-4950-8e88-07f686176af5", under("ln x share from 2 to 4", (x) => log(x) / (log(x) + log(6 - x)), 2, 4, { g: (x) => 1 - log(x) / (log(x) + log(6 - x)), low: -0.1, high: 1.1, across: [[2, "2"], [4, "4"]] }), { faster: r`$\log(36-12x+x^2) = 2\log(6-x)$. So it is half of $4-2$.` }),
      ],
      build: [
        q("c8509c74-fbf1-4366-9500-a27f560e3deb", under("a plus sin over 2a plus sin plus cos, a = 1", (x) => (1 + sin(x)) / (2 + sin(x) + cos(x)), 0, half, { low: -0.1, high: 1, across: [[0, "0"], [half, "π/2"]] }), { faster: r`Put $a = 0$: it is half the interval, $\frac{\pi}{4}$. Only that option fits.` }),
        q("cf92ae9a-e1b1-436c-a439-bba9c6beea25", under("f symmetric about the middle", (x) => 1 + sin((PI * x) / 2), 0, 2, { across: [[0, "0"], [2, "a"]] }), { faster: r`Try $f = 2$, $g = 1$: integral is $2a$. Only $\int f$ gives $2a$.` }),
        q("2bde6635-d03d-4cc3-b428-0290da24f156", under("A share from 2016 to 2017 and its mirror", (x) => Math.sqrt(x) / (Math.sqrt(x) + Math.sqrt(4033 - x)), 2016, 2017, { g: (x) => Math.sqrt(4033 - x) / (Math.sqrt(x) + Math.sqrt(4033 - x)), low: 0, high: 1, across: [[2016, "2016"], [2017, "2017"]] }), { faster: r`It is $\frac{f(x)}{f(x)+f(4033-x)}$: half the length of the interval.` }),
        q("2868aee9-60d2-4005-9263-17aab9561b03", under("1 over 1 plus tan x to the 101", (x) => 1 / (1 + Math.tan(x) ** 101), 0, half, { low: -0.1, high: 1.2, across: [[0, "0"], [half, "π/2"]] }), { faster: r`The power 101 does not matter: half of $\frac{\pi}{2}$.` }),
      ],
      exam: [
        idea("Two names for f", r`3f(x) + f\left(\tfrac1x\right) = g(x)`, [r`Replace x by $\frac1x$ to get a second equation.`, r`Solve the two equations for $f(x)$.`, "Then integrate f."]),
        q("b7044159-69e7-4035-85f0-46f6372bc1c9", under("f(x) = 3 over x minus x plus 2, over 8", (x) => (3 / x - x + 2) / 8, 1, 2, { across: [[1, "1"], [2, "2"]] }), { trap: "Solve for f(x) first. Do not integrate the given equation." }),
        q("19db8d19-d66c-4db0-877e-86c184393783", after(under("ln of 1 over x minus 1", (x) => log(1 / x - 1), 0.03, 0.97, { from: 0, to: 1, across: [[0, "0"], [1, "1"]] })), { faster: r`With $x \to 1-x$ the integrand changes sign. So $I = -I = 0$.` }),
        q("44987a14-280b-48dd-af6d-221d24f6c314", under("A hump that matches itself from both ends", sin, 0, PI, { across: [[0, "0"], [PI, "a"]] }), { trap: r`Pulling x out as $\frac{a^2}{2}$ is wrong: x sits inside a product.`, faster: r`Try $f = 1$: the value is $\frac{a^2}{2}$. Only $\frac a2\int_0^a f$ gives it.` }),
        challenge("e9c0fc07-e185-4b8e-a10b-b33e49bf0a97", under("x over 1 plus cos squared from 0 to π", (x) => x / (1 + cos(x) ** 2), 0, PI, { across: piMarks }), { trap: r`The x is removed by $x \to \pi - x$: $I_1 = \frac{\pi}{2}\int_0^{\pi}\frac{dx}{1+\cos^2x}$.` }),
      ],
      close: [
        wrong("Wrong mirror", r`On $\int_2^5$ put $x \to 2 - x$`, r`Use $x \to a+b-x = 7-x$, so the limits stay the same.`, under("Line and mirror from 2 to 5", (x) => x, 2, 5, { g: (x) => 7 - x, low: 0, across: [[2, "2"], [5, "5"]] })),
        recap("King: x → a + b − x.", "Add the two forms: 2I = ∫ of the sum.", "f/(f + f mirrored) gives half the length.", "For x times f(sin x), put π − x."),
        ...homework("dd8633f5-372b-4aff-8c1e-07581a5d573d", "1488d4f1-a80c-4351-bdc3-545e9cfb41fd", "87e8b875-c24d-43c4-904f-e696dd5ec29f", "f6c98ccb-0ba2-4daa-aab3-9e7f6276b494", "540a9b94-9a22-4aa9-ac2a-a53afe1543fe"),
      ],
    },
  ],
);
