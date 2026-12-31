import { graph, type Graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Fn = (x: number) => number;
type Span = [from: number, to: number];
type More = Partial<Omit<Graph, "from" | "to" | "low" | "high">>;

/** One curve on its own pair of axes. */
const plot = (alt: string, f: Fn, [from, to]: Span, [low, high]: Span, more: More = {}) =>
  graph(alt, { from, to, low, high, curves: [{ f }], ...more });
/** Keeps a value's name clear of the empty dot when the gap is on the y axis. */
const beside = (a: number, says: string) => (a === 0 && says ? `${says}\u00a0\u00a0` : says);
/** A curve with an empty dot where it has no value: the limit is the height of the gap. */
const gap = (alt: string, f: Fn, a: number, L: number, x: Span, y: Span, says: [string, string]) =>
  plot(alt, f, x, y, { holes: [[a, L]], across: [[a, says[0]]], up: [[L, beside(a, says[1])]], curves: [{ f, breaks: [a] }] });
/** A jump at x = a: the height reached from each side, and the value at a when it has one. */
const jump = (alt: string, f: Fn, a: number, ends: number[], x: Span, y: Span, at: string, value?: number) =>
  plot(alt, f, x, y, {
    curves: [{ f, breaks: [a] }],
    holes: ends.filter((e) => e !== value).map((e): [number, number] => [a, e]),
    dots: value === undefined ? [] : [[a, value, ""]],
    across: [[a, at]],
    up: [...new Set(ends)].map((e): [number, string] => [e, beside(a, `${+e.toFixed(2)}`)]),
  });
/** The greatest integer of x: flat steps, full at the left end and empty at the right. */
const stairs = plot("The graph of the greatest integer function: a step at every integer", Math.floor, [-2, 4], [-2.4, 3.6], {
  curves: [{ f: Math.floor, breaks: [-1, 0, 1, 2, 3] }],
  dots: [-2, -1, 0, 1, 2, 3].map((n): [number, number, string] => [n, n, ""]),
  holes: [-1, 0, 1, 2, 3, 4].map((n): [number, number] => [n, n - 1]),
  across: [[1, "1"], [2, "2"], [3, "3"]],
  up: [[1, "1"], [2, "2"], [3, "3"]],
});
const modulus = plot("The V shape of |x|: slope −1 on the left and 1 on the right", Math.abs, [-3, 3], [-0.6, 3], {
  across: [[-2, "−2"], [2, "2"]],
  up: [[2, "2"]],
});
const wiggle = plot("sin(1/x) swings between −1 and 1 faster and faster near 0", (x) => Math.sin(1 / x), [-0.7, 0.7], [-1.3, 1.3], {
  curves: [{ f: (x) => Math.sin(1 / x), breaks: [0] }],
  level: [1, -1],
  up: [[1, "1"], [-1, "−1"]],
});
const squeezed = plot("x sin(1/x) is held between the two lines y = x and y = −x", (x) => x * Math.sin(1 / x), [-0.7, 0.7], [-0.7, 0.7], {
  curves: [{ f: (x) => x * Math.sin(1 / x), breaks: [0] }, { f: (x) => x, dashed: true }, { f: (x) => -x, dashed: true }],
});
const sinc = gap("sin x divided by x comes close to 1 near 0", (x) => Math.sin(x) / x, 0, 1, [-6, 6], [-0.4, 1.4], ["0", "1"]);

/** NDA Limits & Continuity. From /notes/nda-maths/limits and the past questions. */
export const NDA_LIMITS = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Limits & Continuity", slug: "nda-limits" },
  [
    {
      title: "Cancel the common factor",
      goal: "Find a 0/0 limit by factorising, and use the power formula.",
      recall: [
        ask("Factorise", r`Factorise $x^2 - 9$ and $x^3 - 8$.`, r`$(x-3)(x+3)$ and $(x-2)(x^2+2x+4)$.`),
        ask("Put it in", r`Put $x = 2$ in $\frac{x^2-4}{x-2}$. What do you get?`, r`$\frac00$. It has no value at 2.`, undefined, after(gap("The line y = x + 2 with a gap at x = 2", (x) => x + 2, 2, 4, [-1, 4], [0, 6], ["2", "4"]))),
      ],
      basic: [
        ask("Come close", r`Find $\frac{x^2-1}{x-1}$ at $x = 0.9$ and $x = 1.1$.`, "1.9 and 2.1. Both are close to 2.", undefined, after(gap("The line y = x + 1 with a gap at x = 1, height 2", (x) => x + 1, 1, 2, [-1, 3], [0, 4], ["1", "2"]))),
        idea("0/0 means a shared factor", r`\lim_{x\to a} \frac{(x-a)\,p(x)}{(x-a)\,q(x)} = \frac{p(a)}{q(a)}`, ["First put x = a. A number is the answer.", "If you get 0/0, then x − a divides both.", "Cancel it, and put x = a again."], gap("x² + x + 1 with a gap at x = 1, height 3", (x) => x * x + x + 1, 1, 3, [-1.5, 2], [0, 7], ["1", "3"])),
        q("f87d5315-529b-465a-a65e-2f464cb99434", after(gap("The curve comes to height 6 at the gap x = 1", (x) => x * x + 2 * x + 3, 1, 6, [-1, 2], [0, 12], ["1", "6"])), { faster: r`Each term $\frac{x^n-1}{x-1}$ gives $n$: so $1 + 2 + 3$.`, trap: "Putting x = 1 gives 0/0. That is not the answer 0." }),
        q("0f10e789-7f80-4f47-bf55-85c3acdbac7e", after(gap("The curve comes to height 1 at the gap x = −1", (x) => (x * x) / (x + 2), -1, 1, [-1.8, 2], [0, 2], ["−1", "1"])), { trap: r`Not 0: top and bottom both vanish at $-1$. Cancel $x + 1$ first.` }),
      ],
      build: [
        ask("Cube minus cube", r`Find $\lim_{x\to2} \frac{x^3-8}{x-2}$.`, "12.", r`$x^2 + 2x + 4$ at 2 is 12.`, after(gap("The parabola x² + 2x + 4 with a gap at x = 2, height 12", (x) => x * x + 2 * x + 4, 2, 12, [-1, 3], [0, 20], ["2", "12"]))),
        idea("The power formula", r`\lim_{x\to a}\frac{x^n-a^n}{x-a} = n\,a^{n-1}`, [r`Two powers: divide top and bottom by $x - a$.`, r`So $\frac{x^m-a^m}{x^n-a^n} \to \frac mn a^{m-n}$.`, r`A surd is a power too: $\sqrt x = x^{1/2}$.`]),
        q("1909fbfe-3e4f-4cc1-b54d-d167f681a59f", after(gap("x⁶ + x³ + 1 has a gap at x = 1, height 3", (x) => x ** 6 + x ** 3 + 1, 1, 3, [-1, 1.3], [0, 8], ["1", "3"])), { faster: r`Power over power: $\frac93$.` }),
        q("2907d6f4-77fa-446b-a2b1-3f56a9c61fa6", after(gap("The curve comes to height 6 at the gap x = 1", (x) => (x * x * x - 1) / (Math.sqrt(x) - 1), 1, 6, [0, 1.6], [0, 12], ["1", "6"])), { trap: r`3 is only the power on top. The bottom has power $\frac12$, so divide by it too.`, faster: r`Power over power: $3 \div \frac12 = 6$.` }),
        q("296fc09e-b94c-4af1-a963-69e2e90b05b3", { trap: r`$x^{n^2-1}$ has power $(n-1)(n+1)$. Cancel $n+1$, not $n-1$. In NDA practice, 33 in 100 chose $n+1$.`, faster: r`Take $n = 3$: $8 \div 4 = 2$. Only $n - 1$ gives 2.` }),
      ],
      exam: [
        q("86e2a9c0-d620-44bd-827b-9f6a95f0a301", after(gap("The fraction comes to −3 at the gap x = π/6", (x) => (Math.sin(x) + 1) / (Math.sin(x) - 1), Math.PI / 6, -3, [0, 1.2], [-8, 1], ["π/6", "−3"])), { faster: r`Put $s = \sin x$. Cancel $2s - 1$.` }),
        q("eed89073-b403-48c3-bf98-13df403c83a3", after(plot("The line y = 3k/2 reaches 4 at k = 8/3", (x) => 1.5 * x, [0, 4], [0, 6], { level: [4], dots: [[8 / 3, 4, ""]], across: [[8 / 3, "8/3"]], up: [[4, "4"]] })), { trap: r`Cutting powers to leave just $x$ gives $k = 4$. Cancel $x - k$: the right side is $\frac32 k$.` }),
        challenge("0cf99d3f-9906-4e95-9a90-4cfdcae204a3", after(plot("2(x − 1)² touches the axis at x = 1", (x) => 2 * (x - 1) ** 2, [-0.5, 2.5], [-0.5, 5], { dots: [[1, 0, ""]], across: [[1, "1"]] })), { faster: r`The limit is finite, so the top must be $2(x-1)^2$. Just expand it.` }),
      ],
      close: [
        wrong("0/0 is not 0", r`$\frac{x^2-1}{x-1}$ at 1 is $\frac00 = 0$.`, r`Cancel first: $x + 1$ goes to 2.`, gap("The line y = x + 1 with a gap at x = 1", (x) => x + 1, 1, 2, [-1, 3], [0, 4], ["1", "2"])),
        recap("Put x = a first.", "0/0: factorise and cancel x − a.", "Powers: n times a to the n − 1.", "Two powers: divide each by x − a."),
        ...homework("4b48118c-996e-43c9-891d-aaaca5041b64", "358beb2b-c9d4-4c84-98bd-12620729748f", "30dbcadf-295c-4aa1-8fff-bb9e6166c5da", "41d51cb6-d85e-423d-a89b-36e5dd69f265", "53476027-a535-4e82-879d-c5d7df7683da"),
      ],
    },
    {
      title: "Surds, infinity and first principles",
      goal: "Rationalise a surd, compare highest powers, and spot a derivative hiding in a limit.",
      recall: [
        ask("Conjugate", r`Multiply $(\sqrt5 - 2)(\sqrt5 + 2)$.`, "5 − 4 = 1."),
        ask("A very big x", r`About how much is $\frac{x}{2x+1}$ when $x = 1000000$?`, r`Very close to $\frac12$.`, undefined, after(plot("x/(2x + 1) rises towards the line one half", (x) => (x < 0 ? NaN : x / (2 * x + 1)), [-2.5, 20], [0, 0.7], { level: [0.5], up: [[0.5, "1/2"]] }))),
      ],
      basic: [
        ask("A surd at 0/0", r`Find $\lim_{x\to4} \frac{\sqrt x - 2}{x - 4}$.`, r`$\frac14$.`, r`$x - 4 = (\sqrt x - 2)(\sqrt x + 2)$.`, after(gap("The curve comes to height one quarter at the gap x = 4", (x) => 1 / (Math.sqrt(x) + 2), 4, 0.25, [-1.5, 9], [0, 0.6], ["4", "1/4"]))),
        idea("Rationalise", r`(\sqrt A - \sqrt B)(\sqrt A + \sqrt B) = A - B`, ["Multiply top and bottom by the other sign.", "The surds go, and the shared factor shows.", "Cancel it, then put x in."], after(gap("The curve comes to height one quarter at the gap x = 4", (x) => 1 / (Math.sqrt(x) + 2), 4, 0.25, [-1.5, 9], [0, 0.6], ["4", "1/4"]))),
        q("62a8d1f7-f8a7-42a8-981e-c5721b5fc1ab", after(gap("With a = 4 the curve reaches one half at x = 0", (x) => (Math.sqrt(4 + x) - Math.sqrt(4 - x)) / x, 0, 0.5, [-4, 4], [0, 1], ["0", "1/√a"])), { faster: r`Take $a = 4$ and a tiny $x$: the value is 0.5. Only $\frac1{\sqrt a}$ gives it.` }),
        q("4cc026fa-40aa-4a38-a010-2551f2f14f34", after(gap("The curve comes to 1 over root 2 at x = 3", (x) => (Math.sqrt(3 * x) - 3) / (Math.sqrt(2 * x - 4) - Math.sqrt(2)), 3, Math.SQRT1_2, [-0.8, 5], [0.3, 1.1], ["3", "0.707"])), { trap: "Rationalise both the top and the bottom, each with its own partner." }),
      ],
      build: [
        ask("Far away", r`Find $\lim_{x\to\infty}\frac{3x^2+1}{x^2+5}$.`, "3.", r`Divide by $x^2$: $\frac{3 + 1/x^2}{1 + 5/x^2}$.`, after(plot("The curve rises towards the line y = 3", (x) => (3 * x * x + 1) / (x * x + 5), [0, 20], [0, 4], { level: [3], up: [[3, "3"]] }))),
        idea("Highest power wins", r`\lim_{x\to\infty}\frac{ax^n+\dots}{bx^n+\dots} = \frac ab`, ["Divide by the highest power.", r`$\frac1x$ and $r^n$ with $|r| < 1$ go to 0.`, "Big minus big: join or rationalise first."]),
        q("af8f8526-467c-4745-93fc-d9de307d96e8", after(plot("With a = 3 and b = 2 the value falls towards 1", (x) => (3 ** x + 2 ** x) / (3 ** x - 2 ** x), [1, 12], [0, 6], { level: [1], up: [[1, "1"]] })), { faster: r`Take $a = 3$, $b = 2$, $n = 10$: the value is about 1.` }),
        q("c26a7896-65ae-428c-9c25-cda60bf465f3", after(plot("The difference of the two roots rises towards one half", (x) => Math.sqrt(x + Math.sqrt(x)) - Math.sqrt(x), [-4, 30], [0, 0.7], { level: [0.5], up: [[0.5, "1/2"]] })), { trap: r`$\infty - \infty$ is not 0. Rationalise first.` }),
        q("153b9d1d-ebf5-4a9b-94fb-a55e01afcb48", { trap: r`Each part grows like $\frac x3$. Join the fractions before the limit.` }),
      ],
      exam: [
        idea("A limit that is a slope", r`f'(x) = \lim_{h\to0}\frac{f(x+h)-f(x)}{h}`, ["Spot f(x + h) − f(x) over h.", "Then differentiate f and you are done.", "A number on h comes out as a factor."], graph("A curve and its tangent at one point", { from: 0, to: 4, low: 0, high: 3, curves: [{ f: Math.sqrt, says: "f" }], tangents: [{ f: Math.sqrt, at: 1, says: "slope" }], dots: [[1, 1, ""]] })),
        q("52cf60e3-7c62-4715-9897-38e64d4e7385", { trap: r`The top has $3h$ and the bottom $2h$. The factor $\frac32$ stays.`, faster: r`It is $\frac32$ times the slope of $\sqrt{t}$ at $t = 2x$.` }),
        q("dd415063-c498-44d1-b81a-b4fc6c0e1dcc", after(graph("The upper half circle of radius 3 and its tangent at x = 1", { from: -3.2, to: 4, low: 0, high: 4, square: true, curves: [{ f: (x) => Math.sqrt(9 - x * x) }], tangents: [{ f: (x) => Math.sqrt(9 - x * x), at: 1, says: "slope" }], dots: [[1, Math.sqrt(8), ""]], across: [[1, "1"], [3, "3"]] })), { faster: r`It is $F'(1) = \frac{-x}{\sqrt{9-x^2}}$ at 1.`, trap: "The circle is falling at x = 1, so the answer is negative." }),
        q("9c189216-ecb3-4dd7-b117-9b27df8cebc7", { faster: r`At $x = \frac\pi4$ the slope of $\sin^2 x$ is 1. Only $\sin 2x$ gives 1.` }),
        challenge("34269472-1cfb-4d34-8eeb-2c8dcf669ea4", { trap: r`$f(x^2)$ needs the chain rule: $2x$ comes out, and the sign is minus.`, faster: r`Take $f(t) = 5t$: $\frac{20 - 5x^2}{x-2} \to -20$.` }),
      ],
      close: [
        wrong("Infinity minus infinity", r`$\sqrt{x+\sqrt x} - \sqrt x \to \infty - \infty = 0$`, r`Rationalise: it goes to $\frac12$.`, plot("The difference rises towards one half, not 0", (x) => Math.sqrt(x + Math.sqrt(x)) - Math.sqrt(x), [-4, 30], [0, 0.7], { level: [0.5], up: [[0.5, "1/2"]] })),
        recap("Surds: multiply by the partner.", "At infinity: divide by the highest power.", "As h → 0, (f(x + h) − f(x))/h is f′(x).", "Big minus big: rewrite it first."),
        ...homework("37786c04-ac4c-47e9-90c8-255b35aac678", "1cd55b09-b207-4c2b-937a-9b81cf80778d", "4d76d080-4f5d-4cef-baa7-05f57fc5f4be", "4d8543e1-e720-4397-a01c-568ed51c2ad4", "5bf4c4a6-a5bf-4c4a-a91e-4ce5c474b468"),
      ],
    },
    {
      title: "The standard limits",
      goal: "Use the limits of sin, tan, cos, e to the x and log, and the form 1 to the power infinity.",
      recall: [
        ask("Radians", "Write 180° and 1° in radians.", r`$\pi$ and $\frac{\pi}{180}$.`),
        ask("Small angle", r`On a calculator, $\sin 0.1 = 0.0998$. What is $\frac{\sin 0.1}{0.1}$?`, "0.998, very close to 1.", undefined, after(sinc)),
      ],
      basic: [
        ask("Three times", r`Find $\lim_{x\to0}\frac{\sin 3x}{x}$.`, "3.", r`$3 \times \frac{\sin 3x}{3x}$.`, after(gap("sin 3x over x comes to 3 at the gap", (x) => Math.sin(3 * x) / x, 0, 3, [-2, 2], [-1, 4], ["0", "3"]))),
        idea("Angle limits", r`\frac{\sin x}{x}\to1,\quad \frac{\tan x}{x}\to1,\quad \frac{1-\cos x}{x^2}\to\frac12`, ["All three need x → 0 in radians.", "sin ax over bx goes to a/b.", "1 − cos ax over x² goes to a²/2."], sinc),
        q("970a67b3-1f0f-4b22-8218-fe9cfe2fa84d", after(gap("tan x over sin 2x comes to one half at the gap", (x) => Math.tan(x) / Math.sin(2 * x), 0, 0.5, [-1, 1], [0, 2], ["0", "1/2"])), { faster: r`Near 0, $\tan x \approx x$ and $\sin 2x \approx 2x$.` }),
        q("70d968cf-af4a-46aa-9996-dea479ecb493", { trap: r`Degrees: both sides get $\frac{\pi}{180}$, so it cancels. The answer is still $\frac13$.` }),
        q("7ba00655-0c78-4225-a6f2-2730b2bae0d0", after(gap("The fraction comes to 24 at the gap", (x) => (1 - Math.cos(4 * x) ** 3) / (x * x), 0, 24, [-0.5, 0.5], [0, 30], ["0", "24"])), { trap: r`Do not forget $1 + c + c^2 = 3$ after you split $1 - c^3$.` }),
      ],
      build: [
        ask("Exponential", r`Given $\frac{e^t-1}{t}\to1$, find $\lim_{x\to0}\frac{e^{2x}-1}{x}$.`, "2.", r`$2 \times \frac{e^{2x}-1}{2x}$.`, after(gap("The curve comes to 2 at the gap x = 0", (x) => (Math.exp(2 * x) - 1) / x, 0, 2, [-1.5, 1], [0, 5], ["0", "2"]))),
        idea("Exponential and log limits", r`\frac{a^x-1}{x}\to\ln a,\qquad \frac{\ln(1+x)}{x}\to1`, [r`For $\frac{e^x - 1}{x}$ the value is 1.`, "Put the same small thing above and below.", "ln(1 − x) over x goes to −1."], graph("The curve y = 2 to the x and its tangent at 0, slope ln 2", { from: -2, to: 2.4, low: 0, high: 4, curves: [{ f: (x) => 2 ** x }], tangents: [{ f: (x) => 2 ** x, at: 0, says: "ln 2" }], dots: [[0, 1, ""]] })),
        q("3571c999-e231-43b5-af03-e7dd2dc1619c", after(gap("The fraction comes to ln 10 at the gap", (x) => (10 ** Math.sin(x) - 1) / Math.tan(x), 0, Math.LN10, [-1, 1], [0, 7], ["0", "ln 10"])), { trap: r`$\log_{10} e$ is $\frac{1}{\ln 10}$. The base 10 gives $\ln 10$ on top.` }),
        q("985919d9-3c61-47f5-9256-099c7894d1b0", after(gap("The fraction passes through 0 at x = 0", (x) => (3 ** x + 3 ** -x - 2) / x, 0, 0, [-2, 2], [-3, 3], ["0", ""])), { faster: r`The top is $(3^{x/2} - 3^{-x/2})^2$, as small as $x^2$. Over $x$ it goes to 0.` }),
      ],
      exam: [
        idea("One to the power infinity", r`\lim f^{\,g} = e^{\lim g\,(f-1)}`, ["Use it when f → 1 and g → ∞.", "Find f − 1, multiply by g, then take the limit.", "The answer is e to that number."], plot("(1 + 1/x) to the x rises towards e", (x) => (1 + 1 / x) ** x, [0.2, 30], [0, 3.4], { level: [Math.E], up: [[Math.E, "e"]] })),
        q("3bc1f7e6-ab4f-4e0e-9b5e-dd79f912c852", { trap: r`$f \to 1$ does not make the answer 1. The power is growing too.`, faster: r`$g(f-1) = \frac{5(x+4)}{x+1} \to 5$.` }),
        q("501f2272-7de0-4da3-afe0-c8334efd233a", { faster: r`$f - 1 \approx \frac{4}{x}$, so $x(f-1) \to 4$.` }),
        q("5c1713d7-2b00-4b87-b310-1d34a8cf26a9", { faster: r`$x^2 - px + q = (x-m)(x-n)$. So it is $\frac{e^t-1}{t}$ with $t \to 0$.` }),
        challenge("ff8ebc4e-fc76-41b9-8afc-4c745962a879", { faster: r`$f'$ is what you integrate. Use $1 - \cos x \approx \frac{x^2}{2}$ on the top, squared.` }),
      ],
      close: [
        wrong("The number inside", r`$\frac{\sin 5x}{x}\to1$`, r`$\frac{\sin 5x}{x} = 5\cdot\frac{\sin 5x}{5x}\to5$.`, gap("sin 5x over x comes to 5, not 1", (x) => Math.sin(5 * x) / x, 0, 5, [-1.5, 1.5], [-2, 6], ["0", "5"])),
        recap("As x → 0, sin x / x and tan x / x go to 1.", "(1 − cos x) / x² goes to 1/2.", "(a to the x − 1) / x goes to ln a.", "1 to the infinity: e to g(f − 1)."),
        ...homework("be34bf17-b686-45dd-962b-b64dfe82e8dd", "43b67140-41a5-48d9-bb3b-f670e9c64bf9", "679f10b5-1469-4ce4-b2a4-e3cbf2f8a341", "37b2be5a-ec12-43f0-b6d5-b91f5248b9f3", "3ff1f370-7d46-4658-b27e-caa8892a9b14", "9071c519-7748-4d01-a9df-d9a53c9b8003"),
      ],
    },
    {
      title: "Left and right: modulus and [x]",
      goal: "Check both sides for |x| and the greatest integer function.",
      recall: [
        ask("Modulus", r`Find $|x - 3|$ at $x = 2$ and at $x = 4$.`, "1 and 1.", undefined, after(plot("The V shape of |x − 3|", (x) => Math.abs(x - 3), [0, 6], [-0.5, 3], { across: [[2, "2"], [3, "3"], [4, "4"]], up: [[1, "1"]], level: [1] }))),
        ask("Greatest integer", r`Find $[2.7]$, $[3]$ and $[-2.7]$.`, "2, 3 and −3.", undefined, after(stairs)),
      ],
      basic: [
        ask("Two sides", r`Find $\frac{x}{|x|}$ at $x = -0.1$ and at $x = 0.1$.`, "−1 and 1.", undefined, after(jump("x over |x| jumps from −1 to 1 at 0", (x) => Math.sign(x), 0, [-1, 1], [-3, 3], [-1.6, 1.6], "0"))),
        idea("Both sides must agree", r`\lim_{x\to a} f \text{ exists} \iff \text{LHL} = \text{RHL}`, ["Left side: take x a little less than a.", "|x − a| is −(x − a) there, and x − a on the right.", "Two different values: no limit."], jump("x over |x| has two different heights at 0", (x) => Math.sign(x), 0, [-1, 1], [-3, 3], [-1.6, 1.6], "0")),
        q("59be1069-725d-4bd3-9cd3-35ed74a627a1", after(jump("|x − 3| over (x − 3) jumps from −1 to 1 at x = 3", (x) => Math.sign(x - 3), 3, [-1, 1], [0, 6], [-1.6, 1.6], "3"))),
        q("eda7b7cb-8460-45bb-b7c1-65852afd70db", after(jump("The line jumps at x = 0 from 0 up to 2", (x) => x + 1 + Math.sign(x), 0, [0, 2], [-2, 2], [-1.5, 4], "0")), { trap: "Putting x = 0 in x + 1 gives 1, but |x|/x is −1 on one side and +1 on the other." }),
        q("6f471d86-ee68-4be9-956b-d708af003211", after(jump("The curve jumps from −1 to 1 at 0", (x) => (Math.sin(x) / x) ** 2 * Math.sign(x), 0, [-1, 1], [-3, 3], [-1.6, 1.6], "0")), { faster: r`Split it: $\left(\frac{\sin x}{x}\right)^2 \cdot \frac{x}{|x|}$, so only the sign is left.` }),
      ],
      build: [
        idea("The greatest integer", r`x\to n^-: [x] = n-1,\qquad x\to n^+: [x] = n`, ["Between two integers [x] stays fixed.", "At every integer it jumps by 1.", "For [3x], watch when 3x is an integer."], stairs),
        q("0f2d5dfc-ddbb-46b5-9d49-4b3bd4a715f2", after(plot("[x] over |x| is 1 over x just right of 1", (x) => Math.floor(x) / Math.abs(x), [0.2, 2.6], [-0.3, 1.3], { curves: [{ f: (x) => Math.floor(x) / Math.abs(x), breaks: [1, 2] }], dots: [[1, 1, ""]], across: [[1, "1"], [2, "2"]], up: [[1, "1"]] })), { trap: "Only the right side is asked, so the jump at 1 does not matter." }),
        q("13579642-a081-446d-a30d-234c0bc227d9", after(jump("h jumps at 0 from −1/2 to −1", (x) => (Math.abs(x) + 1) / (Math.floor(x) - 1), 0, [-0.5, -1], [-0.9, 0.9], [-1.8, 0.3], "0", -1)), { trap: "[x] is −1 just left of 0, not 0." }),
        q("56c6b248-231e-4857-a032-b8b093b6eea7", after(plot("The steps of [3x] with a jump at one third", (x) => Math.floor(3 * x), [0, 1], [-0.4, 2.6], { curves: [{ f: (x) => Math.floor(3 * x), breaks: [1 / 3, 2 / 3] }], dots: [[1 / 3, 1, ""], [2 / 3, 2, ""]], holes: [[1 / 3, 0], [2 / 3, 1]], upright: [1 / 4], across: [[1 / 4, "1/4"], [1 / 2, "1/2"]], up: [[1, "1"], [2, "2"]] }))),
      ],
      exam: [
        q("391dfe40-96bc-4e6c-91c7-5ec088c26c25", after(plot("|x| + |1 − x| is one unbroken line with two corners", (x) => Math.abs(x) + Math.abs(1 - x), [-2, 3], [0, 6], { across: [[-2, "−2"], [1, "1"], [3, "3"]], up: [[1, "1"], [5, "5"]] })), { trap: "A corner is not a break. In NDA practice, 35 in 100 chose the set {0, 1, 2, 3}." }),
        q("fb68b32b-6f4e-492e-924b-4945897f4fd6", { trap: "At x = 1 both sides and the value are 0, so it is continuous there." }),
        q("8595742b-2269-49aa-a5a9-6e615a2b8261", after(jump("x over root (1 − cos 4x) jumps at 0", (x) => x / Math.sqrt(1 - Math.cos(4 * x)), 0, [-1 / (2 * Math.SQRT2), 1 / (2 * Math.SQRT2)], [-1, 1], [-0.8, 0.8], "0")), { trap: r`$\sqrt{\sin^2 2x} = |\sin 2x|$, not $\sin 2x$.` }),
        challenge("df5bbe2a-50b6-4a4b-8192-5dae24d84715", { faster: r`Just left of $k$, $[x] = k-1$. So it is $(k-1)$ times the slope of $\sin\pi x$ at $k$.` }),
      ],
      close: [
        wrong("Dropping the modulus", r`$\sqrt{\sin^2 2x} = \sin 2x$`, r`It is $|\sin 2x|$. The two sides can differ.`, plot("The graph of |sin 2x| never goes below the axis", (x) => Math.abs(Math.sin(2 * x)), [-3, 3], [-0.3, 1.4], { up: [[1, "1"]] })),
        recap("A limit needs both sides equal.", "Open |x − a| with a sign on each side.", "[x] jumps at every integer.", "A square root of a square is a modulus."),
        ...homework("2c705cb2-aa60-4819-9419-545295fcbd9a", "59914bb4-66e1-4832-a6e2-029a6d18721e", "f9090d89-5c3c-480b-bf4a-d83aaed36f4f", "b2a3a292-0fad-4954-b0a9-f7c723c75b9e", "2ee910b7-7659-4b15-ba60-fde05a103a72"),
      ],
    },
    {
      title: "Make it continuous",
      goal: "Find the value or the constants that leave no break.",
      recall: [
        ask("Fill the gap", r`Which value at $x = 1$ fills the gap in $\frac{x^2-1}{x-1}$?`, "2.", undefined, after(gap("The line y = x + 1 with a gap at x = 1, height 2", (x) => x + 1, 1, 2, [-1, 3], [0, 4], ["1", "2"]))),
        ask("Join two lines", r`$2x + 1$ for $x < 1$ and $x + k$ after. Which $k$ joins them?`, "k = 2.", "Both must be 3 at x = 1.", after(plot("Two lines meet at (1, 3)", (x) => (x < 1 ? 2 * x + 1 : x + 2), [-1, 3], [-1, 6], { dots: [[1, 3, ""]], across: [[1, "1"]], up: [[3, "3"]] }))),
      ],
      basic: [
        ask("Three numbers", r`At $x = 1$: LHL $= 2$, RHL $= 2$, $f(1) = 5$. Is $f$ continuous?`, "No. f(1) is not 2.", undefined, after(jump("A gap at x = 1 with the value placed somewhere else", (x) => x + 1, 1, [2], [-1, 3], [0, 6], "1", 5))),
        idea("No break at a", r`\text{LHL} = \text{RHL} = f(a)`, ["A limit alone is not enough.", "f(a) must be the same number.", "To fill a gap, take f(a) as the limit."], jump("A gap at x = 1 with the value placed somewhere else", (x) => x + 1, 1, [2], [-1, 3], [0, 4.5], "1", 3.5)),
        q("e83db430-6b41-4737-861c-5241637785a2", after(gap("The curve has a gap at x = 3 of height 1.5", (x) => (x + 3) / (x + 1), 3, 1.5, [-1, 6], [0, 3], ["3", "1.5"]))),
        q("da85dda1-5f93-493d-8bf1-3068ce2758ab", after(gap("The fraction comes to one third at 0", (x) => (2 * x - Math.asin(x)) / (2 * x + Math.atan(x)), 0, 1 / 3, [-1, 1], [0, 0.6], ["0", "1/3"])), { faster: r`Near 0 both inverse functions are about $x$: $\frac{2x-x}{2x+x}$.` }),
        q("86ccb8a5-043d-4cbd-8438-41f4aec28e6b", after(jump("The limit is 0.4 but the value is 2/15", (x) => Math.sin(2 * x) / (5 * x), 0, [0.4], [-4, 4], [-0.2, 0.55], "0", 2 / 15)), { trap: r`The limit is $\frac25$, not the value $\frac{2}{15}$, so it breaks at 0.` }),
      ],
      build: [
        idea("One equation at each join", r`\lim_{x\to c^-}f = \lim_{x\to c^+}f = f(c)`, ["Use the left rule, then the right rule, at x = c.", "Two joins give two equations.", "Solve them together."], plot("Two pieces that meet at one point", (x) => (x < 1 ? 2 * x + 1 : x + 2), [-1, 3], [-1, 6], { dots: [[1, 3, ""]], across: [[1, "c"]] })),
        q("1264ec7b-6334-4a87-8f08-1c5678a0c360", after(plot("Both pieces reach one quarter at x = 0", (x) => (x < 0 ? 2 * x + 0.25 : (x + 0.5) ** 2), [-1, 1], [-1.5, 2.3], { dots: [[0, 0.25, ""]], up: [[0.25, "1/4"]] })), { trap: "The square of 1/2 is 1/4, not 1/2." }),
        q("a5fd82d4-4138-46bb-a55b-a47bb798e713", after(plot("With k = 1 the two pieces meet at (2, 2)", (x) => (x < 2 ? 1 + x / 2 : x), [0, 4], [0, 5], { dots: [[2, 2, ""]], across: [[2, "2"], [4, "4"]], up: [[2, "2"]] })), { faster: "Try the options at x = 2: only k = 1 gives the same value on both sides.", trap: "k = −1/2 also solves the equation, but it is not an option." }),
        q("d4c835b2-072c-4451-9efa-0b6a5d7ee46d", after(plot("With a = 0 and b = 5 the graph is the flat line 5", () => 5, [-1, 3], [0, 7], { dots: [[1, 5, ""]], across: [[1, "1"]], up: [[5, "5"]] })), { faster: "The left side at 1 is a + b, and it must be f(1) = 5." }),
      ],
      exam: [
        idea("Wild near 0", r`\sin\tfrac1x \text{ has no limit},\quad x\sin\tfrac1x \to 0`, ["sin(1/x) and cos(1/x) keep swinging.", "A factor going to 0 squeezes them.", "Away from 0 they are continuous."], squeezed),
        q("5e407b3b-b52f-43be-af79-2c2b4fbff81a", after(wiggle), { trap: "f(0) = 0 does not help: the limit itself does not exist." }),
        q("53071075-d332-4eea-95f8-553a9261ce04", after(plot("sin(1/x²) keeps swinging between −1 and 1 near 0", (x) => Math.sin(1 / (x * x)), [-1.2, 1.2], [-1.3, 1.3], { curves: [{ f: (x) => Math.sin(1 / (x * x)), breaks: [0] }], level: [1, -1], up: [[1, "1"], [-1, "−1"]] }))),
        q("2ba0f0cf-ca81-4086-9b44-79088b539f79", after(plot("x + cos(1/x) keeps swinging near 0", (x) => x + Math.cos(1 / x), [-0.7, 0.7], [-1.9, 1.9], { curves: [{ f: (x) => x + Math.cos(1 / x), breaks: [0] }] })), { faster: "Continuous plus not continuous is not continuous. That decides 2 and 3." }),
        challenge("6b2f9cda-1176-426c-92d7-e47e72f77f4e", { faster: "Put x = π/2 first: A + B = 0. Then −π/2 gives B − A = 2." }),
      ],
      close: [
        wrong("Limit without the value", "The limit exists, so f is continuous.", "The limit must also equal f(a).", jump("A gap with the value placed elsewhere", (x) => x + 1, 1, [2], [-1, 3], [0, 4.5], "1", 3.5)),
        recap("Continuous: LHL = RHL = f(a).", "A filled gap takes the limit as value.", "Each join gives one equation.", "sin(1/x) alone has no limit at 0."),
        ...homework("c4c5ae5a-3a6b-4787-bea4-2d5e17da4c22", "dbee5d61-268a-4d18-937d-a8d177f3d6a1", "9153c49d-dd83-4a08-bc8b-9944cee7b054", "88f1ebb1-1faa-47f8-bd59-b6d0d468892b", "722b3fd6-c28d-4412-aeb5-57ec4e88503c"),
      ],
    },
    {
      title: "Continuity and differentiability",
      goal: "Tell a corner from a break, and test each at a point.",
      recall: [
        ask("Slopes of |x|", r`What is the slope of $y = |x|$ for $x < 0$ and for $x > 0$?`, "−1 and 1.", undefined, after(modulus)),
        ask("A break?", r`Can you draw $y = |x - 2| + 1$ without lifting the pen?`, "Yes. So it is continuous.", undefined, after(plot("|x − 2| + 1 is one unbroken line", (x) => Math.abs(x - 2) + 1, [-1, 5], [0, 4], { across: [[2, "2"]], up: [[1, "1"]] }))),
      ],
      basic: [
        ask("Sharp point", r`Is there one tangent to $y = |x|$ at $x = 0$?`, "No. The two sides have different slopes.", undefined, after(modulus)),
        idea("One way only", r`\text{differentiable} \Rightarrow \text{continuous}`, ["A sharp corner: continuous, not differentiable.", "A break: neither.", "So continuity does not prove a slope."], modulus),
        q("6f4eb4a1-ec23-4550-9701-2ae0e01fec8e"),
        q("b9120137-4bbf-4294-96e8-ad42aff914f7", after(plot("|x| − 1 has its corner at x = 0", (x) => Math.abs(x) - 1, [-3, 3], [-1.6, 2], { across: [[1, "1"]], dots: [[1, 0, ""]] }))),
        q("be3d95ae-b433-4205-9bdc-492230f0d991", after(plot("|x − 3| has one corner, at x = 3", (x) => Math.abs(x - 3), [-4, 7], [-0.8, 8], { across: [[-3, "−3"], [3, "3"]] })), { trap: "The word is NOT correct. A modulus is continuous everywhere." }),
        q("2956ed82-7c1c-4563-9a16-b6fe5000f062", after(plot("e to the minus |x| has a sharp peak at 0", (x) => Math.exp(-Math.abs(x)), [-3, 3], [0, 1.3], { up: [[1, "1"]] })), { trap: "The smooth look of e to the x hides the corner that |x| makes at 0." }),
      ],
      build: [
        idea("Test a corner", r`\lim_{h\to0^-}\tfrac{f(a+h)-f(a)}{h} \ne \lim_{h\to0^+}\tfrac{f(a+h)-f(a)}{h}`, ["Find the slope from each side.", "Equal slopes: differentiable.", "|g(x)| can be sharp where g = 0."], plot("|x² − 1| has sharp corners at −1 and 1", (x) => Math.abs(x * x - 1), [-2, 2], [-0.4, 3], { across: [[-1, "−1"], [1, "1"]], up: [[1, "1"]] })),
        q("f955c47c-6906-463a-b198-6f555eb79273", after(plot("|x| + |x − 1| is unbroken, with corners at 0 and 1", (x) => Math.abs(x) + Math.abs(x - 1), [-1.5, 2.5], [0, 4], { across: [[1, "1"]], up: [[1, "1"]] }))),
        q("1b23becc-6183-4ea3-818e-2a373fe05f30", after(plot("x|x| is smooth at 0 with slope 0", (x) => x * Math.abs(x), [-2, 2], [-3, 3], { dots: [[0, 0, ""]] })), { faster: r`$\frac{x^3}{|x|} = x|x|$, and its slope is $2|x|$.` }),
        q("727df8b1-862a-43d2-98df-005e403c3c8f", after(jump("−x over |x| jumps from 1 to −1", (x) => -Math.sign(x), 0, [1, -1], [-3, 3], [-1.6, 1.6], "0", 0))),
      ],
      exam: [
        q("877e377c-b374-4039-b897-4acc6eeb12f3", after(graph("Three pieces that break only at x = 0", { from: -3, to: 1.2, low: -6, high: 4, curves: [{ f: (x) => (x < -2 ? 2 * x + 1 : x < 0 ? x - 1 : x < 1 ? x + 2 : NaN), breaks: [-2, 0] }], holes: [[0, -1]], dots: [[0, 2, ""]], across: [[-2, "−2"], [1, "1"]] })), { trap: "A change of rule is not always a break. Check each join." }),
        q("3e28f616-d165-477a-8199-11306d44bf88", after(plot("x² sin(1/x) is held between x² and −x²", (x) => x * x * Math.sin(1 / x), [-0.6, 0.6], [-0.36, 0.36], { curves: [{ f: (x) => x * x * Math.sin(1 / x), breaks: [0] }, { f: (x) => x * x, dashed: true }, { f: (x) => -x * x, dashed: true }] })), { faster: r`The slope at 0 is $\lim h\sin\frac1h = 0$.` }),
        q("66822744-98c4-43ef-8a7a-2e64ca2bd235", { trap: "It can be continuous only where the two rules meet. In NDA practice, 43 in 100 chose everywhere." }),
        challenge("4798ad12-7c4b-4918-981f-58c32fd32eb8", { trap: r`$f'(5)$ is not 0: $f(5)$ is a number, but the slope there is $f(5)f'(0)$. In NDA practice, 48 in 100 chose 0.`, faster: r`This rule always gives $f'(x) = f'(0)\,f(x)$: so $3 \times 2$.` }),
      ],
      close: [
        wrong("Continuous, so differentiable", r`$|x|$ is continuous at 0, so it has a slope there.`, "Slopes are −1 and 1, so there is no derivative.", modulus),
        recap("Differentiable means continuous, not the reverse.", "A corner has two slopes.", "A modulus can be smooth: x|x|.", "A break kills both."),
        ...homework("3014a318-af29-465b-ba08-15fa08d400a9", "c435f1c1-b5f6-4f11-9bd3-eaac96cde05f", "00acef89-0219-4e2a-8a84-4e12bd2862aa", "5a331348-6c54-4576-8c9f-f01545d78ec9", "fce02130-8dda-4c0b-a183-1701d6ead3a3"),
      ],
    },
  ],
);
