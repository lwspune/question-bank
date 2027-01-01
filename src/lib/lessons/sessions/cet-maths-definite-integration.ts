import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Fn = (x: number) => number;
type Extra = { low?: number; high?: number; from?: number; to?: number; across?: [number, string][]; breaks?: number[]; g?: Fn; says?: string; moves?: Moves };

/** Moves axis names off the lines that cross them: [across, up] in picture units. "0" always steps left of the upright axis. */
const nudge = (p: ReturnType<typeof graph>, moves: Record<string, [number, number]> = {}) => {
  const by: Record<string, [number, number]> = { "0": [-14, 0], ...moves };
  return { ...p, shapes: p.shapes.map((s) => (s.type === "words" && by[s.text] ? { ...s, x: s.x + by[s.text][0], y: s.y + by[s.text][1] } : s)) };
};
type Moves = Record<string, [number, number]>;

/** The curve a little past a and b, with the area from a to b shaded. A dashed second curve when there is one. */
const under = (alt: string, f: Fn, a: number, b: number, o: Extra = {}) => {
  const values = Array.from({ length: 121 }, (_, i) => a + ((b - a) * i) / 120)
    .flatMap((x) => (o.g ? [f(x), o.g(x)] : [f(x)]))
    .filter(Number.isFinite)
    .concat(0);
  const [lo, hi] = [Math.min(...values), Math.max(...values)];
  const pad = (hi - lo) * 0.16 || 1;
  const gap = (b - a) * 0.12;
  return nudge(graph(alt, {
    from: o.from ?? a - gap,
    to: o.to ?? b + gap,
    low: o.low ?? lo - pad,
    high: o.high ?? hi + pad,
    curves: [{ f, breaks: o.breaks }, ...(o.g ? [{ f: o.g, dashed: true }] : [])],
    areas: [{ f, from: a, to: b, says: o.says }],
    across: o.across,
  }), o.moves);
};
/** One shaded piece between each pair of cuts, for a function that jumps or changes rule there. */
const pieces = (alt: string, f: Fn, cuts: number[], across: [number, string][], moves?: Moves) => {
  const from = cuts[0];
  const to = cuts[cuts.length - 1];
  const inner = (a: number, b: number): Fn => (x) => f(Math.min(Math.max(x, a + 1e-7), b - 1e-7));
  const values = cuts
    .slice(1)
    .flatMap((b, i) => Array.from({ length: 21 }, (_, k) => inner(cuts[i], b)(cuts[i] + ((b - cuts[i]) * k) / 20)))
    .concat(0);
  const [lo, hi] = [Math.min(...values), Math.max(...values)];
  const pad = (hi - lo) * 0.16 || 1;
  const gap = (to - from) * 0.08;
  return nudge(graph(alt, {
    from: from - gap,
    to: to + gap,
    low: lo - pad,
    high: hi + pad,
    curves: [{ f, breaks: cuts }],
    areas: cuts.slice(1).map((b, i) => ({ f: inner(cuts[i], b), from: cuts[i], to: b })),
    across,
  }), moves);
};

const { sin, cos, tan, abs, log, exp, sqrt, floor, acos, atan, PI, E } = Math;
const half = PI / 2;
const quarter: [number, string][] = [[0, "0"], [PI / 4, "π/4"]];
const toHalf: [number, string][] = [[0, "0"], [half, "π/2"]];
const halves: [number, string][] = [[-half, "−π/2"], [0, "0"], [half, "π/2"]];
const sym = (alt: string, f: Fn, a: number, across: [number, string][], moves?: Moves) => under(alt, f, -a, a, { across, moves });

/** MHT-CET Definite Integration. */
export const CET_MATHS_DEFINITE_INTEGRATION = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Definite Integration", slug: "cet-maths-definite-integration" },
  [
    {
      title: "Evaluate: limits, substitution, parts",
      goal: "Find the antiderivative by the right method and put in the limits.",
      recall: [
        ask("Put the limits", r`What is $\int_0^1 3x^2\,dx$?`, r`$x^3$ from 0 to 1 gives 1.`, undefined, under("Parabola 3x squared shaded from 0 to 1", (x) => 3 * x * x, 0, 1, { across: [[0, "0"], [1, "1"]] })),
        ask("Which function?", r`Whose derivative is $\frac{1}{1+x^2}$?`, r`$\tan^{-1}x$.`, undefined, under("Bell shaped curve 1 over 1 plus x squared", (x) => 1 / (1 + x * x), 0, 1, { from: -2, to: 2, across: [[0, "0"], [1, "1"]] })),
      ],
      basic: [
        ask("Try it", r`Find $\int_0^{\pi/4}\sec^2x\,dx$.`, r`$\tan x$ from 0 to $\frac{\pi}{4}$ gives 1.`, undefined, under("sec squared x from 0 to π/4", (x) => 1 / cos(x) ** 2, 0, PI / 4, { across: quarter })),
        idea("The main theorem", r`\int_a^b f(x)\,dx = F(b) - F(a)`, ["Find F, then top limit minus bottom limit.", "No + C: it cancels.", r`Swap the limits and the sign changes.`, r`$\int_0^a\frac{dx}{1+k^2x^2} = \frac{1}{k}\tan^{-1}ka$`], under("Curve with area above and below the axis", sin, 0, 2 * PI, { across: [[0, "0"], [PI, "π"], [2 * PI, "2π"]], moves: { "0": [18, 0], π: [-18, 0], "2π": [22, 0] } })),
        q("b6ae2039-d1f4-4e85-b28f-a3e6a5f19939", after(under("1 over 1 plus 4x squared shaded from 0 to one half", (x) => 1 / (1 + 4 * x * x), 0, 0.5, { from: -0.2, to: 1.2, across: [[0, "0"], [0.5, "½"]] })), { faster: r`Put the options in: $a=\frac12$ gives $\frac12\tan^{-1}1 = \frac{\pi}{8}$.` }),
        q("83b98e76-3d94-4843-9739-fc79d53d3eee", after(under("The line 2x plus 1 from 1 to the larger root", (x) => 2 * x + 1, 1, (-1 + sqrt(29)) / 2, { across: [[1, "1"], [(-1 + sqrt(29)) / 2, "a"]] })), { faster: r`$a^2+a-7=0$. The sum of the roots is $-1$. No need to solve.` }),
      ],
      build: [
        idea("Split or substitute", r`\int_a^b f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt`, [r`$\frac{px+q}{x^2+a^2}$: split into a log part and a $\tan^{-1}$ part.`, r`$\frac{1}{(x-p)(x-q)}$: break into two simple fractions.`, "When you put t, change both limits. Do not go back to x."]),
        q("5517ff93-abaa-4ce2-b3dd-62462d8f9b0c", under("3x plus 1 over x squared plus 4 from 0 to 2", (x) => (3 * x + 1) / (x * x + 4), 0, 2, { across: [[0, "0"], [2, "2"]] }), { trap: r`$\frac{d}{dx}(x^2+4) = 2x$, so the log carries $\frac32$, not 3.` }),
        q("e4f9ea6a-4a2d-42e7-9f9a-5d838c564bfe", under("sec squared x over the product from 0 to π/4", (x) => 1 / cos(x) ** 2 / ((1 + tan(x)) * (2 + tan(x))), 0, PI / 4, { across: quarter }), { faster: r`In $t$ the fraction falls from $\frac12$ to $\frac16$ on 0 to 1. So the answer is above $\frac16$: only $\log\frac43$.` }),
        q("98125436-2b2b-4c99-b8bf-d82dd4256cf6", under("1 over x minus 3 times x minus 2 from 10 to 20", (x) => 1 / ((x - 3) * (x - 2)), 10, 20, { across: [[10, "10"], [20, "20"]] })),
      ],
      exam: [
        idea("eˣ [f + f′]", r`\int e^x\left[f(x)+f'(x)\right]dx = e^x f(x)`, [r`Look for one term that is the derivative of the other.`, r`With $\log x$ inside, put $x = e^t$.`, r`$\int\left[\frac{1}{\log x}-\frac{1}{(\log x)^2}\right]dx = \frac{x}{\log x}$`]),
        q("39617141-59fd-4ff3-87c4-b619dab0fb18", under("The integrand from 2 to e", (x) => 1 / log(x) - 1 / log(x) ** 2, 2, E, { from: 1.9, to: 3.2, across: [[2, "2"], [E, "e"]], moves: { "2": [0, -38], e: [12, 0] } })),
        q("a37e4e64-2931-4416-b18c-ab4a84118425", under("e to the x root of e to the x minus 1 over e to the x plus 3", (x) => (exp(x) * sqrt(Math.max(exp(x) - 1, 0))) / (exp(x) + 3), 0, log(5), { from: 0, across: [[0, "0"], [log(5), "log 5"]] }), { trap: r`Put $t^2 = e^x-1$. The limits become 0 and 2, not 0 and $\log 5$.` }),
        q("80598602-bf3b-4fc4-9a9c-2d7ec55933cc", under("1 over 5 plus 4 cos x from 0 to π", (x) => 1 / (5 + 4 * cos(x)), 0, PI, { across: [[0, "0"], [PI, "π"]] }), { trap: r`The bottom is $\sqrt{a^2-b^2} = 3$. Using $a-b = 1$ gives $\pi$, which is option A.`, faster: r`$\int_0^\pi\frac{dx}{a+b\cos x} = \frac{\pi}{\sqrt{a^2-b^2}}$ for $a>|b|$.` }),
        q("b22b0420-f971-4839-aff6-3dd0b670cba2", under("Powers of tan from 0 to π/4: higher powers lie lower", tan, 0, PI / 4, { g: (x) => tan(x) ** 3, moves: { "0": [14, 0] }, across: quarter }), { faster: r`Try $n=1$: $I_3+I_1 = \int_0^{\pi/4}\tan x\sec^2x\,dx = \frac12$. Only $\frac{1}{n+1}$ gives it.` }),
        challenge("33eb3d23-acd0-4816-a31d-4665e594153c", under("Powers of log x from 1 to e", log, 1, E, { g: (x) => log(x) ** 4, moves: { "1": [14, 0] }, across: [[1, "1"], [E, "e"]] })),
      ],
      close: [
        wrong("Old limits on the new letter", r`After $t=\tan x$, putting $x=\frac{\pi}{4}$ into $\log\frac{1+t}{2+t}$`, r`Change the limits with the letter: at $x=\frac{\pi}{4}$, $t=1$.`),
        recap("F(top) − F(bottom).", "Change the limits when you change the letter.", "Spot f + f′ next to eˣ.", r`$\int_0^\pi\frac{dx}{a+b\cos x} = \frac{\pi}{\sqrt{a^2-b^2}}$ when $a>|b|$.`),
        ...homework("93d51fcd-44ae-4426-8c9d-661725318b72", "3f7e835c-5b93-4616-bd14-6a0f4ca0a17b", "017584a5-d9aa-4799-8c56-ab7870a1fec1", "5de88dc8-2920-4e1c-9d63-53659854a514", "80c4a2c3-3022-43fa-bc0b-f1f323676407", "43adde47-2b29-49c1-9b25-d35e9b1a65e1"),
      ],
    },
    {
      title: "Split: modulus and greatest integer",
      goal: "Cut the interval where the rule changes, then add the pieces.",
      recall: [
        ask("Modulus", r`What is $|2x-5|$ at $x=1$ and at $x=4$?`, "3 and 3.", undefined, under("V shape with its point at five halves", (x) => abs(2 * x - 5), 1, 4, { across: [[1, "1"], [2.5, "5/2"], [4, "4"]] })),
        ask("Floor", r`What are $[2.7]$ and $[-0.3]$?`, r`2 and $-1$. The floor always goes down.`, undefined, after(pieces("Floor steps from minus 1 to 3", floor, [-1, 0, 1, 2, 3], [[-1, "−1"], [3, "3"]], { "−1": [0, -38] }))),
      ],
      basic: [
        ask("Try it", r`Find $\int_0^2|x-1|\,dx$.`, "1. Two triangles of area ½ each.", undefined, under("Modulus of x minus 1 from 0 to 2", (x) => abs(x - 1), 0, 2, { across: [[0, "0"], [1, "1"], [2, "2"]] })),
        idea("The method for a modulus", r`\int_a^b|f(x)|\,dx`, [r`Solve $f(x)=0$ inside the limits.`, r`Where $f<0$, write $-f$.`, "Add the pieces. The answer is never negative."], under("A parabola with its middle part turned up", (x) => abs(x * x - 1), -2, 2, { across: [[-1, "−1"], [1, "1"]] })),
        q("c5f6f187-c4f8-4ea1-b73b-c8dd197f191e", under("Modulus of 4x minus 5 from 0 to 2", (x) => abs(4 * x - 5), 0, 2, { across: [[0, "0"], [1.25, "5/4"], [2, "2"]] }), { faster: r`Two triangles: $\frac12\cdot\frac54\cdot5 + \frac12\cdot\frac34\cdot3 = \frac{17}{4}$.` }),
        q("4559bdb2-9cb1-4b15-9915-3652bb83d200", under("x times modulus of x minus one half from 0 to 1", (x) => x * abs(x - 0.5), 0, 1, { moves: { "0": [14, 0] }, across: [[0, "0"], [0.5, "½"], [1, "1"]] }), { trap: r`Without the split you get $\frac13-\frac14 = \frac1{12}$, and it is in the options.` }),
        q("a0639daf-084c-4a90-8ce7-a4a7ce77d924", under("Modulus of x squared minus x minus 2 from minus 2 to 2", (x) => abs(x * x - x - 2), -2, 2, { across: [[-2, "−2"], [-1, "−1"], [2, "2"]] })),
      ],
      build: [
        q("96bfc704-a622-4b96-b830-54fa6e297729", under("Gap between sine and cosine from 0 to π/2", (x) => abs(sin(x) - cos(x)), 0, half, { across: [[0, "0"], [PI / 4, "π/4"], [half, "π/2"]] }), { faster: r`Both halves match: $2\int_0^{\pi/4}(\cos x-\sin x)\,dx$.` }),
        idea("Greatest integer", r`\int_n^{n+1}[x]\,g(x)\,dx = n\int_n^{n+1} g(x)\,dx`, [r`$[x]$ is a constant between two whole numbers.`, r`For $[x^2]$, cut at $\sqrt1,\ \sqrt2,\ \sqrt3,\ \ldots$`, "Write one integral for each piece."], pieces("Floor of x from 0 to 4 as rectangles", floor, [0, 1, 2, 3, 4], [[0, "0"], [4, "4"]])),
        q("a40f0135-696d-4d69-b938-a88a8f0e717e", after(pieces("Floor of x squared from 0 to 2 as steps", (x) => floor(x * x), [0, 1, sqrt(2), sqrt(3), 2], [[1, "1"], [sqrt(2), "√2"], [2, "2"]])), { trap: r`The cuts are at $1,\sqrt2,\sqrt3$. Cutting only at 1 is not enough.` }),
        q("260e8942-f717-4385-91f6-a61cbc54a53c", pieces("x times floor of x from 1 to 4", (x) => x * floor(x), [1, 2, 3, 4], [[1, "1"], [2, "2"], [3, "3"], [4, "4"]]), { faster: r`$\int_n^{n+1}x\,dx = n+\frac12$. So $1(1.5)+2(2.5)+3(3.5) = 17$.` }),
      ],
      exam: [
        q("76e70ddf-bf64-4fd8-a9d2-34aa9187d3fb", under("Sine curve and the line 2x over π from 0 to π", (x) => abs(sin(x) - (2 * x) / PI), 0, PI, { across: [[0, "0"], [half, "π/2"], [PI, "π"]] }), { trap: r`They cross at $x=\frac{\pi}{2}$, not only at 0. Split there.` }),
        q("f64f8856-8ea8-4ab2-bad0-be0229cf693a", under("Modulus of log x over x squared from 1 over e to e", (x) => abs(log(x)) / (x * x), 1 / E, E, { across: [[1 / E, "1/e"], [1, "1"], [E, "e"]] }), { trap: r`$\log x<0$ below 1. Without the flip you get $-\frac2e$, and $\frac2e$ is waiting in the options.` }),
        q("81b42818-e391-48eb-b6a1-9a71da2b9690", after(pieces("x times floor of x squared from 0 to 2", (x) => x * floor(x * x), [0, 1, sqrt(2), sqrt(3), 2], [[1, "1"], [sqrt(2), "√2"], [2, "2"]])), { faster: r`Put $t=x^2$: it is $\frac12\int_0^4[t]\,dt = \frac12(0+1+2+3) = 3$.` }),
        challenge("a17dec30-9556-4c52-8b88-c92914c8580e", after(pieces("Floor of x times sign of x from minus 2 to 1", (x) => floor(x) * Math.sign(x), [-2, -1, 0, 1], [[-2, "−2"], [1, "1"]])), { trap: r`On the left $[x]<0$ and $\frac{|x|}{x}=-1$, so the product is positive.` }),
      ],
      close: [
        wrong("Dropping the modulus", r`$\int_0^2|x-1|\,dx = \left[\frac{x^2}{2}-x\right]_0^2 = 0$`, r`Split at 1: $\frac12+\frac12 = 1$.`, under("Signed area of x minus 1 from 0 to 2", (x) => x - 1, 0, 2, { across: [[1, "1"], [2, "2"]], moves: { "1": [16, 0] } })),
        recap("Find where the rule changes.", "Modulus: flip the negative piece.", "Floor: a constant on each piece.", "For [x²] cut at √1, √2, √3, …"),
        ...homework("d5e5b429-4941-4942-aa38-bf3023f3729c", "9a85dfd0-16e5-4aaa-8363-82832e585f5a", "2ba3bdab-322d-4494-8f4f-7a9a8c78c96c", "bfb825f1-3e97-4738-ad28-9fb059ca6a18", "c69681e2-592d-427f-9610-45d3b689220b", "562346bc-d01e-4b13-97ae-3b6714f02ad5"),
      ],
    },
    {
      title: "Symmetric limits: odd, even, 1 + cˣ",
      goal: "Over −a to a, drop the odd part, double the even part, and fold 1 + cˣ.",
      recall: [
        ask("Odd or even", r`Is $x^3\cos x$ odd or even?`, "Odd: odd times even.", undefined, after(sym("x cubed cos x", (x) => x ** 3 * cos(x), half, halves, { "−π/2": [-26, 0], "π/2": [-26, 0] }))),
        ask("Even one", r`What is $\int_{-1}^{1}x^2\,dx$?`, r`$\frac23$, twice the area from 0 to 1.`, undefined, sym("x squared from minus 1 to 1", (x) => x * x, 1, [[-1, "−1"], [1, "1"]])),
      ],
      basic: [
        ask("Try it", r`What is $\int_{-2}^{2}x^3\,dx$?`, "0. The left area cancels the right.", undefined, after(sym("Cubic with equal areas on two sides", (x) => x ** 3, 2, [[-2, "−2"], [2, "2"]], { "−2": [0, -38] }))),
        idea("Symmetric limits", r`\int_{-a}^{a}f = \begin{cases}0 & f\text{ odd}\\ 2\int_0^a f & f\text{ even}\end{cases}`, ["Odd: f(−x) = −f(x).", "Even: f(−x) = f(x).", "Check the function, one term at a time."], sym("Areas of sine cancel", sin, PI, [[-PI, "−π"], [PI, "π"]], { "−π": [-18, 0], π: [-18, 0] })),
        q("4974816c-e819-41ed-b462-d4ae92255ace", after(sym("sin to the 7 times cos to the 16", (x) => sin(x) ** 7 * cos(x) ** 16, 3, [[-3, "−3"], [3, "3"]], { "−3": [-14, 0], "3": [10, 0] })), { faster: r`$\sin^7$ is odd, $\cos^{16}$ is even. Odd times even is odd, so 0.` }),
        q("8d22e470-0cd7-4878-9270-728dd5df0a6c", after(sym("Modulus of x from minus 2 to 2", abs, 2, [[-2, "−2"], [2, "2"]])), { trap: r`2 is the area on one side only. $|x|$ is even, so double it.` }),
      ],
      build: [
        idea("Mixed integrand", r`\int_{-a}^{a}\left(\text{odd}+\text{even}\right)dx = 2\int_0^a\text{even}\,dx`, [r`$\log\frac{a-x}{a+x}$ and $\tan^{-1}x$ are odd.`, "Cross out the odd terms first.", "Shift first if the centre is not 0."], sym("An odd part and an even part", (x) => x ** 3 + 2, 1.5, [[-1.5, "−a"], [1.5, "a"]], { "−a": [0, -38] })),
        q("ad4b28c5-9caa-4e60-ab46-41c60caa39d8", after(pieces("Floor of x from minus one half to one half", floor, [-0.5, 0, 0.5], [[-0.5, "−½"], [0.5, "½"]], { "−½": [0, -38] })), { trap: r`$[x]$ is not odd: it is $-1$ on the left and 0 on the right.` }),
        q("5ca96acd-9511-410a-ab90-b944a5c12ac4", after(sym("The even part 3x to the 6 plus 3 over x squared plus 3", (x) => 3 * x ** 6 + 3 / (x * x + 3), sqrt(3), [[-sqrt(3), "−√3"], [sqrt(3), "√3"]])), { trap: r`It is $\frac{1}{\sqrt3}\tan^{-1}\frac{x}{\sqrt3}$. With $\frac13$ in front you land on the option with plain $\frac{\pi}{2}$.` }),
        q("7058d315-b881-428f-a8bf-149aeda3c364", under("The integrand from minus 2 to 0, centred at minus 1", (x) => x ** 3 + 3 * x * x + 3 * x + 5 + (x + 1) * cos(x + 1), -2, 0, { across: [[-2, "−2"], [-1, "−1"], [0, "0"]] }), { faster: r`Put $u=x+1$: $\int_{-1}^{1}(u^3+4+u\cos u)\,du$. Only the 4 stays.` }),
        q("c3d521fd-8c0b-4906-b76d-2e18d965e306", after(sym("x squared cos x from minus π/2 to π/2", (x) => x * x * cos(x), half, halves, { "−π/2": [24, 0], "π/2": [-24, 0] })), { faster: r`The log term is odd. Only $2\int_0^{\pi/2}x^2\cos x\,dx$ is left.` }),
      ],
      exam: [
        idea("The 1 + cˣ fold", r`\int_{-a}^{a}\frac{f(x)}{1+c^{x}}\,dx = \int_0^a f(x)\,dx\quad(f\text{ even})`, [r`Put $x\to-x$ and add the two forms.`, r`$\frac{1}{1+c^x}+\frac{1}{1+c^{-x}} = 1$`, "c can be e, 2, 3 or any positive number."], under("Two weights that add to 1", (x) => 1 / (1 + 3 ** x), -3, 3, { g: (x) => 1 - 1 / (1 + 3 ** x), low: -0.1, high: 1.2, across: [[-3, "−3"], [3, "3"]] })),
        q("2e6c7630-5034-4851-9df9-7974bea8a530", sym("sin squared x over 1 plus 2 to the x", (x) => sin(x) ** 2 / (1 + 2 ** x), half, halves), { trap: r`$\frac{\pi}{2}$ forgets that $2I$ came from adding. Halve it.`, faster: r`It is $\int_0^{\pi/2}\sin^2x\,dx = \frac{\pi}{4}$.` }),
        q("c39eda4b-31cd-46d5-b994-1cdc67a8668d", under("1 over 1 plus 2 to the cos x from 0 to π", (x) => 1 / (1 + 2 ** cos(x)), 0, PI, { low: -0.1, high: 1, across: [[0, "0"], [half, "π/2"], [PI, "π"]] }), { faster: r`$\cos(\pi-x) = -\cos x$, so the two forms add to 1. $2I=\pi$.` }),
        q("e75b3135-66ef-4104-8db3-5088aa98715e", sym("x squared cos x over 1 plus e to the x", (x) => (x * x * cos(x)) / (1 + exp(x)), half, halves, { "−π/2": [24, 0], "π/2": [-24, 0] })),
        challenge("e61591e2-7ea8-4301-a492-9d58791246a6", after(under("1 over 1 plus 4 to the x from 0 to three halves", (x) => 1 / (1 + 4 ** x), 0, 1.5, { from: -0.3, to: 2.2, across: [[0, "0"], [1.5, "3/2"]] })), { faster: r`Multiply top and bottom by $4^{-x}$. The integral is $\log_4\frac{2\cdot4^k}{4^k+1}$; try the options.` }),
      ],
      close: [
        wrong("One odd term", "One term is odd, so the whole integral is 0", "Drop only the odd term. Integrate the rest.", sym("Odd part and a constant together", (x) => x ** 3 + 1, 1.5, [[-1.5, "−a"], [1.5, "a"]], { "−a": [0, -38] })),
        recap("Odd gives 0.", "Even gives twice the half.", "Cross out odd terms, keep the rest.", "Even f over 1 + cˣ: integrate f from 0 to a."),
        ...homework("502a48a8-15c8-48d2-89f1-ca012ceee4d9", "a75beb63-a503-4459-8aab-07a60e0fac94", "f4aeec8c-4af1-40c2-93bd-868b9228e8ef", "f52f4bfc-5fbe-4d9c-a2c6-f744db886c1c", "d7f9208b-1fdc-4aa7-9076-a17a548b9444", "fca777a5-d305-48ac-ab12-d75de75daa8e"),
      ],
    },
    {
      title: "King's property: a + b − x",
      goal: "Write the integral again with a + b − x, add the two, and it opens.",
      recall: [
        ask("Mirror", r`As $x$ goes from 0 to 5, what does $5-x$ do?`, "It goes from 5 to 0: the same interval, backwards.", undefined, after(under("A line and its mirror", (x) => x, 0, 5, { g: (x) => 5 - x, across: [[0, "0"], [5, "5"]] }))),
        ask("Add them", r`What is $\frac{2}{2+3}+\frac{3}{3+2}$?`, "1."),
      ],
      basic: [
        ask("Try it", r`$I=\int_0^{\pi/2}\frac{\sin x}{\sin x+\cos x}\,dx$ and $J$ has $\cos x$ on top. What is $I+J$?`, r`$\int_0^{\pi/2}1\,dx = \frac{\pi}{2}$.`, undefined, after(under("Area of height 1 from 0 to π/2", () => 1, 0, half, { low: -0.1, high: 1.3, across: toHalf }))),
        idea("The property", r`\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx`, [r`Replace $x$ by $a+b-x$.`, "Add the two forms of I, then halve.", r`So $\int_a^b\frac{f(x)}{f(x)+f(a+b-x)}\,dx = \frac{b-a}{2}$`], under("A curve and its mirror from a to b", (x) => 0.2 + (x - 1) ** 2 / 6, 1, 3, { g: (x) => 0.2 + (3 - x) ** 2 / 6, low: -0.1, across: [[1, "a"], [3, "b"]] })),
        q("4a08773f-f087-4733-b20d-1c671f87f184", under("Root x over root x plus root 8 minus x from 3 to 5", (x) => sqrt(x) / (sqrt(x) + sqrt(8 - x)), 3, 5, { low: -0.1, high: 1, across: [[3, "3"], [5, "5"]] }), { faster: r`$3+5=8$ matches $8-x$. So half the length: 1.` }),
        q("5ac64a00-1c1f-4b21-89d7-12c477fdbd8f", after(under("1 over 1 plus cot x to the 101", (x) => 1 / (1 + (cos(x) / sin(x)) ** 101), 0.001, half - 0.001, { low: -0.1, high: 1.2, from: -0.15, to: 1.75, across: [[0, "0"], [PI / 4, "π/4"], [half, "π/2"]] })), { faster: "The limits add to π/2, so the power 101 does not matter: half of π/2." }),
        q("6f88c171-2127-4fd2-a231-e395a5370647", under("The log fraction from 2 to 4", (x) => log(x * x) / (log(x * x) + log((6 - x) ** 2)), 2, 4, { low: -0.1, high: 1, across: [[2, "2"], [4, "4"]] }), { trap: r`It looks new until you write $36-12x+x^2 = (6-x)^2$. Then $2+4=6$.` }),
      ],
      build: [
        q("c86b59f0-0356-43a7-9ccf-f4c6004050c6", under("The mixed sine and cosine fraction", (x) => (300 * sin(x) + 100 * cos(x)) / (sin(x) + cos(x)), 0, half, { low: 0, high: 350, across: toHalf }), { trap: r`$200\pi$ adds the two full. Each counts for $\frac{\pi}{4}$.`, faster: r`$\int_0^{\pi/2}\frac{a\sin x+b\cos x}{\sin x+\cos x}\,dx = \frac{\pi}{4}(a+b)$` }),
        q("90b29ede-6858-4a3d-9119-41dbf47b8452", under("The log fraction from 1 to 3", (x) => log(x) / (log(x) + log(4 - x)), 1, 3, { low: -0.1, high: 1.2, moves: { "1": [14, 0] }, across: [[1, "1"], [3, "3"]] }), { trap: r`Factor first: $16x^2-8x^3+x^4 = x^2(4-x)^2$. Then $a+b = 4$ and the family fits.` }),
        idea("The log (1 + tan x) result", r`\int_0^{\pi/4}\log(1+\tan x)\,dx = \frac{\pi}{8}\log 2`, [r`$1+\tan\left(\frac{\pi}{4}-x\right) = \frac{2}{1+\tan x}$`, r`So $2I = \int_0^{\pi/4}\log 2\,dx$.`, "Learn the result: it comes again and again.", r`Learn this too: $\int_0^{\pi}\log(\sin x)\,dx = -\pi\log 2$.`], under("log of 1 plus tan x from 0 to π/4", (x) => log(1 + tan(x)), 0, PI / 4, { g: () => log(2), moves: { "0": [14, 0] }, across: quarter })),
        q("bff9d3c0-c57b-43cb-b955-aa36d530ea91", under("log of sine from 0 to π lies below the axis", (x) => log(sin(x)), 0.02, PI - 0.02, { low: -4, high: 1, from: -0.2, to: 3.35, across: [[0, "0"], [PI, "π"]], moves: { π: [20, 0] } }), { faster: r`$k = -\pi\log 2$, so $\log 2 = -\frac{k}{\pi}$. Put it in $\frac{\pi}{8}\log 2$.` }),
      ],
      exam: [
        idea("x outside", r`\int_0^{\pi}x\,f(\sin x)\,dx = \frac{\pi}{2}\int_0^{\pi}f(\sin x)\,dx`, [r`Works when the rest does not change under $x\to a+b-x$.`, r`Then $x$ comes out as $\frac{a+b}{2}$.`, "First find a + b."]),
        q("4beb0228-5a64-4742-afa2-14c1f500225b", under("x tan x over sec x plus cos x from 0 to π", (x) => (x * sin(x)) / (1 + cos(x) ** 2), 0, PI, { across: [[0, "0"], [half, "π/2"], [PI, "π"]], moves: { π: [-18, 0] } }), { trap: r`$\frac{\tan x}{\sec x+\cos x} = \frac{\sin x}{1+\cos^2x}$. Simplify first, then pull out $\frac{\pi}{2}$.` }),
        q("b33976bb-c494-4042-8e04-8399dc3728d5", under("A function f symmetric about a over 2", (x) => 1 + sin((PI * x) / 2), 0, 2, { across: [[0, "0"], [1, "a/2"], [2, "a"]] }), { faster: r`Try $f=1$, $g=2$: the integral is $2a = 2\int_0^a f$.` }),
        q("894f10d4-f0c0-4578-9f86-c475d67e28f3", under("tan inverse of 1 minus x plus x squared from 0 to 1", (x) => atan(1 - x + x * x), 0, 1, { low: -0.1, high: 1, across: [[0, "0"], [1, "1"]] }), { faster: r`$1-x+x^2$ stays from $\frac34$ to 1, so the angle stays from about 0.64 to 0.79. Only $\log 2\approx0.69$ fits.` }),
        challenge("86c67662-5f24-4727-ac0d-7980b87fb81e", under("The two inverse trig shares", (x) => acos(1 - x) / (acos(x) + acos(1 - x)), 0, 1, { g: (x) => acos(x) / (acos(x) + acos(1 - x)), low: -0.1, high: 1.2, across: [[0, "0"], [1, "1"]] })),
      ],
      close: [
        wrong("Wrong mirror", r`On $\left[\frac{\pi}{5},\frac{3\pi}{10}\right]$ put $x\to\frac{\pi}{5}-x$`, r`Add both limits: $x\to\frac{\pi}{2}-x$.`),
        recap("Find a + b first.", "f over f plus its mirror: (b − a)/2.", "Log (1 + tan x) to π/4: (π/8) log 2.", "x outside a symmetric rest: (a + b)/2."),
        ...homework("fe799e62-089f-4c7d-8792-d67ebc6bd141", "158e25ea-ceeb-4547-9b78-c78d0704d71a", "69bcc9b5-54a7-444c-8ac3-813908252e71", "bfd8197c-03e4-4369-bf09-5197f6496fd8", "52265da0-aeee-4a4c-9916-6c17656b30bc", "f47ecc00-8025-4b9b-a5e0-815e99e42f6e"),
      ],
    },
  ]
);
