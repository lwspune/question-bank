import { parabola } from "../algebraFigures";
import { box, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Fn = (x: number) => number;
const { sin, cos, tan, log, exp, sqrt, atan, PI } = Math;

/** Steps of working in boxes, one under another, each arriving after the arrow that leads to it. */
const flow = (alt: string, ...rows: string[]) =>
  figure(
    alt,
    rows.length * 74 - 14,
    rows.flatMap((text, i): Shape[] => {
      const y = i * 74 + 8;
      const arrow: Shape[] = i
        ? [line([280, y - 30], [280, y - 2], { step: i + 1, ink: 1 }), poly([[272, y - 12], [280, y - 1], [288, y - 12]], { fill: 1, step: i + 1 })]
        : [];
      return [...arrow, box(10, y, 540, 44, { fill: i === rows.length - 1 ? 1 : 0, step: i + 1 }), words(280, y + 22, text, { step: i + 1 })];
    })
  );

/** Two columns under their heads, filled a row at a time. */
const table = (alt: string, heads: [string, string], ...rows: [string, string][]) =>
  figure(
    alt,
    (rows.length + 1) * 48 + 16,
    [words(150, 26, heads[0], { bold: true }), words(410, 26, heads[1], { bold: true }), line([20, 48], [540, 48]), line([280, 10], [280, (rows.length + 1) * 48 + 6])],
    rows.flatMap(([a, b], i): Shape[] => [words(150, i * 48 + 76, a, { step: i + 1 }), words(410, i * 48 + 76, b, { step: i + 1 })])
  );

type Extra = { dashed?: Fn; across?: [number, string][]; up?: [number, string][]; dots?: [number, number, string][]; upright?: number[]; breaks?: number[] };
/** One curve (and a second dashed one) on its own window. */
const plot = (alt: string, f: Fn, [from, to]: [number, number], [low, high]: [number, number], o: Extra = {}) =>
  graph(alt, {
    from,
    to,
    low,
    high,
    curves: [{ f, breaks: o.breaks }, ...(o.dashed ? [{ f: o.dashed, dashed: true, breaks: o.breaks }] : [])],
    across: o.across,
    up: o.up,
    dots: o.dots,
    upright: o.upright,
  });

/** The same curve moved up and down by the constant; one of them goes through the given point. */
const family = (alt: string, F: Fn, shifts: number[], [from, to]: [number, number], [low, high]: [number, number], o: Extra = {}) =>
  graph(alt, { from, to, low, high, curves: [{ f: F }, ...shifts.map((c) => ({ f: (x: number) => F(x) + c, dashed: true }))], across: o.across, up: o.up, dots: o.dots });

export const CET_MATHS_INDEFINITE_INTEGRATION = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Indefinite Integration", slug: "cet-maths-indefinite-integration" },
  [
    {
      title: "Standard forms: tidy first",
      goal: "Use the standard list, find C from one value, and simplify before you integrate.",
      recall: [
        ask("Derivative back", r`What is $\frac{d}{dx}(x^3+5)$? So what is $\int 3x^2\,dx$?`, r`$3x^2$. So $\int 3x^2\,dx = x^3 + C$.`, undefined, family("The cubic x cubed moved up and down", (x) => x ** 3, [-4, 4], [-1.8, 1.8], [-10, 10])),
        ask("A log in the power", r`Simplify $e^{3\log x}$ for $x>0$.`, r`$e^{\log x^3} = x^3$.`, undefined, after(flow("e to the 3 log x becomes x cubed", "e^(3 log x)", "= e^(log x³)", "= x³"))),
      ],
      basic: [
        ask("Try it", r`Find $\int\left(x^2+\frac1x\right)dx$.`, r`$\frac{x^3}{3}+\log|x|+C$.`, undefined, plot("Curve of x squared plus 1 over x", (x) => x * x + 1 / x, [0, 3], [0, 10], { across: [[1, "1"], [2, "2"]] })),
        idea("The list to know cold", r`\int x^n\,dx=\frac{x^{n+1}}{n+1}+C \quad (n\neq -1)`, [r`$\int\frac{dx}{x}=\log|x|$, $\int e^x=e^x$, $\int a^x=\frac{a^x}{\log a}$.`, r`$\int\sin x=-\cos x$ and $\int\cos x=\sin x$.`, r`$\int\sec^2x=\tan x$ and $\int\csc^2x=-\cot x$.`, "Tidy with algebra first, then read the list."], plot("sin x, and dashed its integral minus cos x", sin, [0, 2 * PI], [-1.3, 1.3], { dashed: (x) => -cos(x), dots: [[PI, 0, "π"], [2 * PI, 0, "2π"]] })),
        q("e610bb24-7efb-4224-87d7-3ae221c57c67", after(family("Curves x to the 4 plus 1 over x cubed plus C, one through (2, 0)", (x) => x ** 4 + x ** -3 - 129 / 8, [129 / 8], [0.8, 2.3], [-18, 22], { across: [[1, "1"], [2, "2"]], dots: [[2, 0, ""]] })), { faster: "Put x = 2 in each option. Only one of them gives 0.", trap: r`$+\frac{129}{8}$ comes from a sign slip while solving $16+\frac18+C=0$.` }),
        q("51539a4c-53d3-4118-b93b-ab25b0023ca8", after(plot("f of x through the point (π/2, 19)", (x) => 5 * (cos(x) + sin(x)) + 14, [0, PI], [0, 24], { across: [[PI / 2, "π/2"], [PI, "π"]], dots: [[PI / 2, 19, "19"]] })), { faster: "Two options give f(π/2) = 19. Then f'(0) = 5 keeps only one." }),
        q("1388f02f-0e81-442c-9644-822540c0755f", after(flow("Top and bottom factorised, then cancelled", "Top: x²⁰²⁹ (x − 1)", "Bottom: x²⁰²⁷ (x − 1)", "Top ÷ Bottom = x²")), { trap: "Never integrate the top and bottom one by one. Cancel first." }),
      ],
      build: [
        idea("Tidy before you integrate", undefined, [r`Top degree not smaller than bottom: divide.`, r`$\sin^2x\cos^2x$ below: use $\sin^2x+\cos^2x=1$ on top.`, r`$e^{\log(\ldots)}$: remove the $e$ and the log first.`], flow("Improper fraction is divided into a polynomial and a proper fraction", "Big degree on top", "Divide", "Polynomial + small fraction")),
        q("0abaacb4-ac1a-4abb-bee3-f40d9dad523e", after(flow("Long division of the cubic, then the remainder cancels", "x³ − 7x + 6", "= (x − 3)(x² + 3x) + 2x + 6", "So integrand = x − 3 + 2/x")), { faster: "At x = 1 the integrand is 0. Only one option has derivative 0 there." }),
        q("1431dbc1-f332-4d61-8211-07bedbd82ffa", after(flow("Sum of sixth powers rewritten", "sin⁶x + cos⁶x = 1 − 3 sin²x cos²x", "Integrand = 1/(sin²x cos²x) − 3", "= sec²x + csc²x − 3")), { trap: "The −3 is easy to lose. It integrates to −3x." }),
        idea("Quadratic below: complete the square", r`\int\frac{du}{u^2+a^2}=\frac1a\tan^{-1}\frac ua`, [r`$\int\frac{du}{a^2-u^2}=\frac{1}{2a}\log\left|\frac{a+u}{a-u}\right|$.`, r`$\int\frac{du}{\sqrt{a^2-u^2}}=\sin^{-1}\frac ua$.`, "Take the minus sign out before you complete the square.", r`Top is the derivative of the bottom: $\int\frac{f'(x)}{f(x)}dx=\log|f(x)|$.`], flow("A quadratic becomes a square plus a square", "x² + 6x + 13", "= (x + 3)² + 2²", "u = x + 3 and a = 2")),
        q("ed4c965b-8781-4cd9-8dfe-6fdc9170fbde", plot("Curve of 1 over the root of 2x minus x squared", (x) => 1 / sqrt(2 * x - x * x), [-0.2, 2.2], [0, 3.5], { across: [[0, "0"], [1, "1"], [2, "2"]], upright: [1] }), { trap: r`$2x-x^2 = 1-(x-1)^2$, not $(x-1)^2-1$. That sign decides $\sin^{-1}$.` }),
      ],
      exam: [
        q("9b638de2-ab85-4890-804a-c7cf843a1297", parabola(-1, -6, 7, { from: -8, to: 2 }), { faster: r`It is $\frac{1}{(7+x)(1-x)}$, and $7+x$, $1-x$ add to 8. So the front is $\frac18$.`, trap: r`$a=4$, so the front is $\frac{1}{2a}=\frac18$. Using $\frac1a$ gives $\frac14$.` }),
        q("048de163-d4a0-44fa-ba94-091fa307bcc3", plot("Curve of 1 over x squared minus 5x plus 8", (x) => 1 / (x * x - 5 * x + 8), [-0.5, 5.5], [0, 0.75], { upright: [2.5], across: [[0, "0"], [2.5, "5/2"], [5, "5"]] }), { faster: "The answer must rise, so no minus in front. And x − 5/2 gives 2x − 5." }),
        q("810290aa-044a-4f8e-adcf-060781bffb91", plot("Curve of 1 over the root of 2ax minus x squared", (x) => 1 / sqrt(4 * x - x * x), [-0.4, 4.4], [0, 1.6], { upright: [2], across: [[0, "0"], [2, "a"], [4, "2a"]] }), { faster: r`Put $a=1$: it is $\int\frac{dx}{\sqrt{2x-x^2}}=\sin^{-1}(x-1)$.` }),
        challenge("8ec17b62-e5eb-4239-abde-dbdd52b0e596", after(flow("Divide, then split the remainder", "x + 2, remainder 3x − 1", "3x − 1 = (3/2)(2x − 1) + 1/2", "x²/2 + 2x + log part + tan⁻¹ part")), { faster: "At x = 0 the integrand is 1. Only one option has derivative 1 there.", trap: "The remainder gives two parts: a log and a tan⁻¹. Do both." }),
      ],
      close: [
        wrong("The front number", r`$\int\frac{dx}{7-6x-x^2}=\frac14\log\left|\frac{7+x}{1-x}\right|+C$`, r`It is $\frac1{2a}$ with $a=4$: the front is $\frac18$.`, table("The number in front", ["you have", "front number"], ["du/(u² + a²)", "1/a"], ["du/(a² − u²)", "1/(2a)"])),
        recap("Tidy first: divide, cancel, use identities.", "One given value fixes C.", "Quadratic below: complete the square.", "Always write + C."),
        ...homework("45359ba8-6114-4a8b-bb3d-d9282b102130", "2973219b-3ead-44d0-9b8d-64c1a8ad39fc", "be42979f-5e73-409c-bf58-ab2c834d6634", "c39e62d8-d15e-4070-b838-babcea3a19f0", "6ed7a72e-545b-4c96-8201-f92ea2ce87c4", "ab841f3d-f0c9-43b6-abf5-7803ac137879"),
      ],
    },
    {
      title: "Substitution: the derivative is there",
      goal: "Choose t so that its derivative is already in the integral.",
      recall: [
        ask("Product rule", r`What is $\frac{d}{dx}(x e^x)$?`, r`$(x+1)e^x$. Remember this pair.`, undefined, plot("Curve of x e to the x", (x) => x * exp(x), [-4, 1.3], [-1, 4], { across: [[1, "1"]] })),
        ask("Inverse tan", r`What is $\frac{d}{dx}\tan^{-1}2x$?`, r`$\frac{2}{1+4x^2}$.`, undefined, plot("Curve of inverse tan of 2x", (x) => atan(2 * x), [-4, 4], [-2, 2], { up: [[PI / 2, "π/2"], [-PI / 2, "−π/2"]] })),
      ],
      basic: [
        ask("Try it", r`Find $\int 2x\cos(x^2)\,dx$.`, r`$t=x^2$ gives $\int\cos t\,dt=\sin(x^2)+C$.`, undefined, after(flow("Substitute t equal to x squared", "t = x²", "dt = 2x dx", "∫ cos t dt = sin t"))),
        idea("The substitution rule", r`\int f(g(x))\,g'(x)\,dx=\int f(t)\,dt,\quad t=g(x)`, [r`Look for one part whose derivative is also there.`, r`A missing number is fine: $x\,dx=\frac12\,d(x^2)$.`, "Change dx too. Go back to x at the end."], flow("The three moves of a substitution", "Pick t = inside part", "Find dt", "Rewrite all in t")),
        q("3cc6af1a-ae46-41b5-b187-7c7f7497cfa0", after(flow("Substitute t equal to inverse tan 2x", "t = tan⁻¹ 2x", "dt = 2 dx/(1 + 4x²)", "(1/2) ∫ eᵗ dt")), { trap: r`$dt$ has a 2 in it, so $\frac{dx}{1+4x^2}=\frac{dt}{2}$. Missing it gives a wrong factor.` }),
        q("f2c7b129-eb20-462a-bd82-9401a7a5f1de", after(flow("Substitute t equal to inverse tan of x to the 5", "t = tan⁻¹ x⁵", "dt = 5x⁴ dx/(1 + x¹⁰)", "(1/5) ∫ cos t dt")), { faster: "t' brings a 5, so the answer has 1/5 and sin of tan⁻¹ x⁵." }),
        q("ae23f424-8b17-4e6b-b14c-89c28c315429", after(flow("Substitute t equal to cos x", "t = cos x, dt = − sin x dx", "−∫ dt/(3 + 4t²)", "−(1/(2√3)) tan⁻¹(2t/√3)")), { trap: r`$dt=-\sin x\,dx$. Lose the minus and $A$ changes sign.` }),
      ],
      build: [
        idea("A root: let t be the root", r`t=\sqrt{x}\ \Rightarrow\ x=t^2,\ dx=2t\,dt`, [r`$\sqrt{x-a}$: put $t^2=x-a$.`, r`Powers $x^{1/2}$ and $x^{1/3}$ together: put $x=t^6$.`, r`$\sqrt{e^x-1}$: put $t^2=e^x-1$.`], plot("Curve of root x", sqrt, [0, 9], [0, 3.6], { across: [[1, "1"], [4, "4"], [9, "9"]], up: [[1, "1"], [2, "2"], [3, "3"]], dots: [[1, 1, ""], [4, 2, ""], [9, 3, ""]] })),
        q("ec556b45-06c2-4653-ab2b-d9d4e837e20e", after(flow("Substitute x equal to t squared", "x = t², dx = 2t dt", "∫ 2t dt/(t + t²)", "2 ∫ dt/(1 + t)")), { faster: r`$\sqrt x + x=\sqrt x(1+\sqrt x)$ and $d(\sqrt x)=\frac{dx}{2\sqrt x}$. So $2\log(1+\sqrt x)$.` }),
        q("11b4a255-c7c9-409f-926c-21aa1129fecb", after(flow("Substitute t equal to root x then divide", "t = √x, dx = 2t dt", "2 ∫ t² dt/(t² + 1)", "2 ∫ [1 − 1/(t² + 1)] dt"))),
        q("54197fe7-f815-4033-9869-9a34b99ba5aa", after(flow("Substitute t equal to x minus 1", "t = x − 1, so 2x + 4 = 2t + 6", "∫ (2t^(3/2) + 6t^(1/2)) dt", "(4/5) t^(5/2) + 4 t^(3/2)")), { trap: r`Write $2x+4$ in $t$ too: it is $2t+6$, not $2t+4$.` }),
      ],
      exam: [
        q("c15bbd50-b5e8-4932-874c-ca6f2eb69a32", after(flow("Substitute t equal to x e to the x", "t = x eˣ, dt = (x + 1) eˣ dx", "(x + 1) dx / x = dt / t", "∫ dt / (t (1 + t)²)")), { faster: r`With $t=xe^x$ only $t$ is left, so the answer has no lone $x$ or $e^x$. One option fits.` }),
        q("9d313808-0f52-415c-813d-d3b6fefc7cfe", after(flow("Substitute t equal to 1 plus log tan half x", "t = 1 + log tan(x/2)", "dt = csc x dx", "∫ sec²t dt = tan t")), { trap: r`Keep the whole of $1+\log\tan\frac x2$ inside the answer.` }),
        q("7f479175-0cb5-4f7d-a5eb-30e7f52dc34c", plot("Curve of root of e to the x minus 1", (x) => (x < 0 ? NaN : sqrt(exp(x) - 1)), [0, 2.2], [0, 3], { across: [[0, "0"], [1, "1"], [2, "2"]] }), { trap: r`$dx=\frac{2t\,dt}{t^2+1}$, so you integrate $\frac{2t^2}{t^2+1}$, not $t$.` }),
        challenge("aa02a574-473c-4f62-85dc-198a69796463", after(flow("Substitute x equal to t to the 6", "x = t⁶, dx = 6t⁵ dt", "6 ∫ t³ dt/(t + 1)", "6 ∫ (t² − t + 1 − 1/(t + 1)) dt")), { faster: "Find only A = 2 and D = −6. One option fits." }),
      ],
      close: [
        wrong("Forgetting dx", r`$\int\frac{dx}{\sqrt x+x}$ with $t=\sqrt x$ is $\int\frac{dt}{t+t^2}$`, r`$dx=2t\,dt$. The integral is $\int\frac{2\,dt}{1+t}$.`, table("x and dx both change", ["in x", "in t"], ["√x", "t"], ["x", "t²"], ["dx", "2t dt"])),
        recap("Find the part whose derivative is present.", "Root: let t be the root.", "x eˣ with x + 1: let t = x eˣ.", "Change dx, then return to x."),
        ...homework("3c107834-a222-4409-b9f4-844d2b60a05d", "fe503b0c-1abe-4042-9235-f284b9c4d06a", "aad0cd9d-b318-4571-a8f3-0ff46a2acc76", "5e77c0bf-ce04-4af1-abae-641b6a0ef87f", "fcedc042-3a38-45c6-948a-4c20dca34cc7", "f49e2559-00e8-4620-8f75-141e4af66be6"),
      ],
    },
    {
      title: "Make tan x or 1/x appear",
      goal: "Divide by a power of cos x or of x so that a simple t shows up.",
      recall: [
        ask("Derivative of tan", r`What is $\frac{d}{dx}\tan x$?`, r`$\sec^2x$. So $\sec^2x\,dx$ is $dt$ when $t=\tan x$.`, undefined, plot("Curve of tan x", tan, [-1.4, 1.4], [-5, 5])),
        ask("Derivative of x + 1/x", r`What is $\frac{d}{dx}\left(x+\frac1x\right)$?`, r`$1-\frac1{x^2}$.`, undefined, plot("Curve of x plus 1 over x", (x) => x + 1 / x, [0.15, 4], [0, 6], { across: [[1, "1"]], dots: [[1, 2, "2"]] })),
      ],
      basic: [
        ask("Try it", r`Find $\int\tan^2x\sec^2x\,dx$.`, r`$t=\tan x$: $\frac{\tan^3x}{3}+C$.`, undefined, after(flow("Substitute t equal to tan x", "t = tan x", "dt = sec²x dx", "∫ t² dt = t³/3"))),
        idea("Powers of sin and cos", r`\sin^m x\cos^n x,\quad m+n=-2,\,-4,\ldots`, [r`Divide by a power of $\cos x$ to make $\tan x$.`, r`Keep one $\sec^2x$ for $dt$.`, r`Write what is left in $t=\tan x$.`], table("Powers of sin and cos turned into tan and sec", ["given", "in tan x"], ["1/cos²x", "sec²x"], ["1/(sin x cos x)", "sec²x / t"], ["1/cos⁴x", "(1 + t²) sec²x"])),
        q("a0afa21e-dab0-4270-9940-6b9d7134983a", after(flow("Powers give tan to the minus four thirds", "sec^(2/3) x csc^(4/3) x", "= sec²x / tan^(4/3) x", "∫ t^(−4/3) dt")), { faster: r`$\frac23+\frac43=2$, so it is $\frac{\sec^2x}{\tan^{4/3}x}$ at once.` }),
        q("1433b0eb-fdbc-44af-8d1f-cb5ace95c2af", after(flow("Root tan over sin cos", "√tan x / (sin x cos x)", "= sec²x / √tan x", "∫ dt/√t = 2√t"))),
        q("55b4953f-5f8b-445d-9358-c33cee73b1f0", after(flow("Powers give tan to the minus eleven sevenths", "cos^(−3/7) x sin^(−11/7) x", "= tan^(−11/7) x sec²x", "∫ t^(−11/7) dt")), { trap: r`$\int t^{-11/7}dt=\frac{t^{-4/7}}{-4/7}$. The front is $-\frac74$, not $-\frac47$.` }),
      ],
      build: [
        idea("a + b sin²x, or a + b cos 2x", r`\int\frac{dx}{a+b\sin^2x}\;\to\;\int\frac{dt}{a(1+t^2)+bt^2}`, [r`Divide top and bottom by $\cos^2x$, then $t=\tan x$.`, r`For $\cos 2x$ use $\frac{1-t^2}{1+t^2}$ and $dx=\frac{dt}{1+t^2}$.`, r`Two shifted sines below: use $\sin\big((x-a)-(x-b)\big)=\sin(b-a)$.`], flow("Even powers below are changed into tan", "even powers of sin, cos", "divide by cos²x", "t = tan x: a quadratic in t")),
        q("581102aa-41ee-47ab-ac9a-2a16af2ae814", after(flow("1 plus 3 sin squared turned into tan", "∫ dx/(1 + 3 sin²x)", "= ∫ sec²x dx/(1 + 4 tan²x)", "= (1/2) tan⁻¹(2 tan x)")), { trap: r`$\sec^2x=1+t^2$, so the bottom is $1+4t^2$, not $1+3t^2$.` }),
        q("115c02c5-8f53-4c88-9aac-cf3abdc32ae8", plot("Curve of 1 over 3 cos 2x plus 5", (x) => 1 / (3 * cos(2 * x) + 5), [-0.4, PI], [0, 0.65], { across: [[PI / 2, "π/2"], [PI, "π"]], dots: [[0, 0.125, ""], [PI / 2, 0.5, "1/2"]] }), { faster: "At x = 0 the integrand is 1/8. Only one option has derivative 1/8 there." }),
        q("a53f9bb5-ccec-4933-a734-0f34a46a9694", after(flow("Split one over two sines into a difference of cotangents", "sin((x − a) − (x − b)) = sin(b − a)", "= [cot(x−b) − cot(x−a)] / sin(b−a)", "∫ cot u du = log|sin u|")), { trap: r`The order matters: it is $\frac{\sin(x-b)}{\sin(x-a)}$ with $\sin(b-a)$ in front.` }),
      ],
      exam: [
        idea("Take the highest power of x out", r`(x^4+1)^{3/4}=x^3\left(1+x^{-4}\right)^{3/4}`, [r`Then $t=1+\frac1{x^4}$, so $dt=-\frac{4}{x^5}dx$.`, r`Quartic with $x^2\pm1$ on top: divide by $x^2$.`, r`$1-\frac1{x^2}$ on top: $t=x+\frac1x$. $1+\frac1{x^2}$: $t=x-\frac1x$.`], table("Which t goes with which top", ["top after ÷ x²", "choose t"], ["1 − 1/x²", "x + 1/x"], ["1 + 1/x²", "x − 1/x"])),
        q("533dedcf-ab68-466e-a464-d5c7bd1b3473", after(flow("x to the 4 taken out of the bracket", "x² (x⁴+1)^(3/4) = x⁵ (1+x⁻⁴)^(3/4)", "t = 1 + x⁻⁴, dt = −4x⁻⁵ dx", "−(1/4) ∫ t^(−3/4) dt")), { faster: r`Near $0$ the integrand is about $\frac1{x^2}$, so the answer behaves like $-\frac1x$. Only one option does.` }),
        q("19f70808-e8a0-46eb-9fea-91e4730438f9", after(flow("Divide by x squared then use t = x + 1/x", "÷ x²: top = 1 − 1/x²", "t = x + 1/x, bottom = t² + 1", "∫ dt/((1 + t²) tan⁻¹ t)")), { trap: r`$x^2+3+\frac1{x^2}=t^2+1$, not $t^2+3$: $t^2$ already holds a 2.` }),
        q("ffc22deb-e0a7-4b80-b8eb-d4c11276f44b", after(flow("One over cos cubed root sin 2x in terms of tan", "1/(cos³x √(2 sin x cos x))", "= sec⁴x / (√2 √tan x)", "(1/√2) ∫ (1 + t²)/√t dt")), { trap: r`$\sin 2x$ gives a $\sqrt2$. Keep it in $p$.` }),
        challenge("eedbf7fa-05fd-454e-a9d9-b3f5f5476379", after(flow("Bracket power taken out then t substituted", "bottom = x⁵ (1 + x⁻⁴)^(3/8)", "t = 1 + x⁻⁴", "−(1/4) ∫ t^(−3/8) dt = −(2/5) t^(5/8)"))),
      ],
      close: [
        wrong("Same top, wrong t", r`$\frac{x^2-1}{x^4+3x^2+1}$: put $t=x-\frac1x$`, r`Top $1-\frac1{x^2}$ is the derivative of $x+\frac1x$.`, plot("x plus 1 over x and, dashed, x minus 1 over x", (x) => x + 1 / x, [0.25, 3], [-3, 5], { dashed: (x) => x - 1 / x, across: [[2, "2"]] })),
        recap("Total power −2, −4: make tan x and sec²x.", "sin²x or cos 2x below: divide by cos²x.", "Big root: take the highest power of x out.", "x⁴ form: t = x ± 1/x."),
        ...homework("292a63fe-afb9-4f4c-83f8-4476fc990779", "3abbaf8f-adea-432a-a03a-6341927c06f7", "2e299703-3e8d-40b8-8932-c4991f252ec3", "010e92e1-0dd1-4f1b-82d4-a8b934be7bb2", "a5ea81b2-121b-454d-b503-d0237463f87e", "eab5246a-7989-4fb1-a99f-8e5e82ab2805"),
      ],
    },
    {
      title: "Partial fractions",
      goal: "Break a fraction into small ones that integrate to log or tan⁻¹.",
      recall: [
        ask("Join them", r`Write $\frac{1}{x-2}-\frac{1}{x-1}$ as one fraction.`, r`$\frac{1}{(x-1)(x-2)}$.`, undefined, plot("Curve of 1 over x minus 1 times x minus 2", (x) => 1 / ((x - 1) * (x - 2)), [-1, 4], [-8, 8], { breaks: [1, 2], across: [[1, "1"], [2, "2"]] })),
        ask("A log", r`What is $\int\frac{dx}{x-3}$?`, r`$\log|x-3|+C$.`, undefined, plot("Curve of log of the size of x minus 3", (x) => log(Math.abs(x - 3)), [0, 6], [-3, 2], { breaks: [3], across: [[1, "1"], [3, "3"], [5, "5"]] })),
      ],
      basic: [
        ask("Try it", r`Split $\frac{1}{x(x+1)}$ into two fractions.`, r`$\frac1x-\frac1{x+1}$.`, undefined, after(flow("One over x times x plus 1 splits", "1/(x(x + 1))", "= A/x + B/(x + 1)", "A = 1, B = −1"))),
        idea("Two different linear factors", r`\frac{px+q}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}`, [r`For $A$: hide $(x-a)$, put $x=a$ in the rest.`, r`Do the same for $B$ at $x=b$.`, r`Then $\int=A\log|x-a|+B\log|x-b|+C$.`], table("Cover up method for x over x minus 1 times x minus 3", ["root", "number above"], ["x = 1", "1/(1 − 3) = −1/2"], ["x = 3", "3/(3 − 1) = 3/2"])),
        q("45987d4c-2bf6-43b7-80a5-201886a0cc34", after(flow("Two logs joined into one", "A = −1 at x = 1", "B = 2 at x = 2", "2 log(x − 2) − log(x − 1)")), { faster: "Cover up: −1 and 2. Then join the logs: square on x − 2." }),
        q("56fa6bed-1cd5-4282-bd84-899b1a766046", after(table("Cover up values at the two roots", ["root", "number above"], ["x = 3", "5/(−1) = −5"], ["x = 4", "6/1 = 6"]))),
        q("9d22510e-41b2-4c77-919f-64b9c2d3d9f7", after(table("Cover up with 4 + x and 1 − x", ["factor", "number above"], ["4 + x (x = −4)", "−8/5"], ["1 − x (x = 1)", "+2/5"])), { trap: r`$\int\frac{dx}{1-x}=-\log|1-x|$. That minus turns $+\frac25$ into $-\frac25$.` }),
      ],
      build: [
        idea("Other bottoms", r`\frac{\ldots}{(x-a)^2(x-b)}=\frac{A}{x-a}+\frac{B}{(x-a)^2}+\frac{C}{x-b}`, [r`Repeated factor: one fraction for each power.`, r`Quadratic $x^2+1$ needs $\frac{Bx+C}{x^2+1}$.`, "Top degree not smaller than bottom: divide first."], table("The shape of each small fraction", ["factor", "piece"], ["(x − a)", "A/(x − a)"], ["(x − a)²", "A/(x−a) + B/(x−a)²"], ["x² + 1", "(Bx + C)/(x² + 1)"])),
        q("a7a8d6c1-35e4-446d-92fa-d6b01047eaee", after(flow("Improper fraction divided then split", "(x² + 1)/(x + 1)²", "= 1 − 2x/(x + 1)²", "= 1 − 2/(x+1) + 2/(x+1)²")), { faster: "At x = 0 the integrand is 1. Test the option derivatives at 0.", trap: r`$\int\frac{2}{(x+1)^2}dx=-\frac{2}{x+1}$. It is not a log.` }),
        q("88e3e922-fc91-4867-8d89-96de86595e7e", after(table("Constants for a repeated factor", ["factor", "number above"], ["x − 1", "2/9"], ["(x − 1)²", "1/3"], ["x + 2", "−2/9"])), { faster: r`Cover up gives $\frac{1/3}{(x-1)^2}$ and $\frac{-2/9}{x+2}$. So you need $-\frac13\cdot\frac1{x-1}$ and $-\frac29\log(x+2)$.` }),
        q("252fdaf0-beed-4c83-8064-3dfe9b40f920", after(flow("Linear and quadratic factors split", "1/((x + 2)(x² + 1))", "A = 1/5 at x = −2", "(1/5)/(x+2) + (2 − x)/(5(x² + 1))"))),
      ],
      exam: [
        idea("Only x² inside? Put x² = t", r`\frac{1}{(x^2+1)(x^2+9)}=\frac18\left(\frac{1}{x^2+1}-\frac{1}{x^2+9}\right)`, [r`Split in $t=x^2$, then put $x^2$ back.`, r`$t$ is only for splitting. The integral stays in $x$.`, r`Each piece is $\tan^{-1}$ or a log.`], flow("Use t for x squared only while splitting", "1/((t + 1)(t + 9))", "= (1/8)[1/(t+1) − 1/(t+9)]", "Put x² back and integrate")),
        q("e0a371e0-cc93-4b49-9f59-0a2dfc8322e9", plot("Curve of 1 over x to the 4 plus 5 x squared plus 4", (x) => 1 / (x ** 4 + 5 * x * x + 4), [-3, 3], [0, 0.32], { across: [[-2, "−2"], [0, "0"], [2, "2"]], dots: [[0, 0.25, ""]] }), { trap: r`$\int\frac{dx}{x^2+4}=\frac12\tan^{-1}\frac x2$. That $\frac12$ turns $-\frac13$ into $-\frac16$.` }),
        q("61f01f1c-13d1-46f7-93b0-1c6e7ea5fe37", after(table("Numbers above each factor in t = x squared", ["factor", "number above"], ["x² − 1", "−5/3"], ["x² − 4", "11/3"])), { trap: r`$b$ is the power of $\frac{x+1}{x-1}$. The log of $\frac{x-1}{x+1}$ flips, so its sign flips.` }),
        q("78a9da4e-5916-4cc2-9c91-4623eeca76f8", after(flow("One over x cubed times x plus 1 split", "1/(x³(x + 1))", "1/x³ − 1/x² + 1/x − 1/(x + 1)", "−1/(2x²) + 1/x + log|x/(x + 1)|")), { faster: r`Near $0$ it is about $\frac1{x^3}-\frac1{x^2}$, so the answer has $-\frac{1}{2x^2}+\frac1x$.` }),
        challenge("41cd2f49-6cc3-4e54-b588-9beb49343521", after(flow("Find the three constants", "5/2 above x − 1", "Bx + C: B = −5/2, C = −1/2", "x part: −(5/4) log(x² + 1)"))),
      ],
      close: [
        wrong("Only one piece for a square", r`$\frac{3x-2}{(x+1)(x-2)^2}=\frac{A}{x+1}+\frac{B}{(x-2)^2}$`, r`Also add $\frac{C}{x-2}$.`, table("Every power of the repeated factor", ["wrong", "right"], ["B/(x − 2)²", "B/(x−2)² + C/(x−2)"])),
        recap("Divide first if the top is big.", "Different linear factors: cover up.", "Repeated factor: every power.", "x² + a² below needs Bx + C on top."),
        ...homework("3ff229a5-fd77-4c58-a65d-05f6717b94f5", "90bc5ff1-1928-45a4-b65d-1066fd4b41f4", "08b9b329-0f2f-4636-b604-4f1a5499cbdc", "5857128f-95d2-4c70-a27e-5396ac175996", "6ec5c707-47fe-466d-aed4-3f0f316ed873", "db2e776d-b3a9-46f2-88d5-35596c4c1a29"),
      ],
    },
    {
      title: "Integration by parts",
      goal: "Choose the part to differentiate, and spot the integral that comes back.",
      recall: [
        ask("Product rule", r`What is $\frac{d}{dx}(x\sin x)$?`, r`$\sin x+x\cos x$.`, undefined, plot("Curve of x sin x", (x) => x * sin(x), [0, 2 * PI], [-5.5, 3], { dots: [[PI, 0, "π"], [2 * PI, 0, "2π"]] })),
        ask("Logs", r`What is $\frac{d}{dx}\log x$?`, r`$\frac1x$. A log gets simpler when differentiated.`, undefined, after(plot("log x, and dashed its derivative 1 over x", log, [0.25, 5], [-2, 4], { dashed: (x) => 1 / x, across: [[1, "1"], [4, "4"]] }))),
      ],
      basic: [
        ask("Try it", r`Find $\int x e^x\,dx$.`, r`$xe^x-e^x+C$.`, undefined, after(table("Parts for x e to the x", ["differentiate", "integrate"], ["x", "eˣ"], ["1", "eˣ"]))),
        idea("By parts", r`\int u\,v\,dx = u\int v\,dx-\int\left(u'\int v\,dx\right)dx`, [r`Choose $u$ by LIATE: Log, Inverse, Algebra, Trig, Exponential.`, r`The first in the list is $u$.`, r`A lone $\log x$ or $\tan^{-1}x$: take the other part as 1.`], flow("LIATE order for choosing u", "Log, Inverse trig", "Algebra (x, x²)", "Trig, Exponential")),
        q("5342a52a-91e7-4e20-9dcb-a3d806193e14", plot("Curve of x cubed log x", (x) => x ** 3 * log(x), [0.05, 1.8], [-0.3, 3.5], { dots: [[1, 0, "1"]] })),
        q("911f135e-9e00-48e6-a0c7-ebc9066a7c04", after(flow("Treat 2 plus x as one letter", "log (2+x)^(2+x) = u log u", "u = 2 + x, du = dx", "(u²/2) log u − u²/4")), { trap: r`$\frac{u^2}{4}$ goes inside the log as $\log\sqrt e$, not $\log e$.` }),
        q("8546e914-7807-4b32-8738-247d9d693950", after(table("Table for x squared cos x", ["differentiate", "integrate"], ["+ x²", "sin x"], ["− 2x", "− cos x"], ["+ 2", "− sin x"])), { faster: "Two rounds of parts give the signs +, +, −. Only one option has them." }),
      ],
      build: [
        idea("The table method", r`\int u\,v\,dx = u v_1-u'v_2+u''v_3-\ldots`, [r`$u$ is a polynomial: differentiate it till it is 0.`, r`Integrate $v$ the same number of times.`, r`Multiply across with signs $+,-,+,-$.`], table("Table for x cubed sin x", ["differentiate", "integrate"], ["+ x³", "− cos x"], ["− 3x²", "− sin x"], ["+ 6x", "cos x"], ["− 6", "sin x"])),
        q("56ceea24-d15e-4eb6-bda4-1c4f334c8014", after(flow("The answer for x cubed e to the x", "x³eˣ − 3x²eˣ + 6xeˣ − 6eˣ", "eˣ (x³ − 3x² + 6x − 6)", "p + q + r + s = −2"))),
        q("b146d909-c349-46a5-9769-f875ab922272", after(plot("f of x equals x squared minus 2x plus 2, lowest at (1, 1)", (x) => x * x - 2 * x + 2, [-1, 3], [0, 5], { across: [[1, "1"]], up: [[1, "1"]], dots: [[1, 1, "min"]] })), { trap: "First find f(x), then its minimum. The question does not ask for f(0)." }),
        q("4e4b9c8f-5708-4499-84f0-b3d8bd279756", after(flow("Inverse sine of double angle reduced", "For |x| ≤ 1: sin⁻¹(2x/(1+x²)) = 2 tan⁻¹x", "2 ∫ tan⁻¹x · 1 dx", "2x tan⁻¹x − log(1 + x²)")), { faster: r`For $|x|\le1$ the inside is $2\tan^{-1}x$. Double $\int\tan^{-1}x\,dx=x\tan^{-1}x-\frac12\log(1+x^2)$.` }),
      ],
      exam: [
        idea("The integral that comes back", r`I = \ldots - I \;\Rightarrow\; 2I = \ldots`, [r`Take parts twice and watch for $I$ again.`, r`Move it left and divide by 2.`, r`$\int\sin(\log x)\,dx$ and $\int\cos(\log x)\,dx$ work like this.`], flow("The integral returns after two rounds", "I = ∫ eˣ cos x = eˣ cos x + ∫ eˣ sin x", "∫ eˣ sin x = eˣ sin x − I", "2I = eˣ (cos x + sin x)")),
        q("115dca59-7dc6-48ca-a5fd-8d7495aae59c", plot("Curve of sin of log x", (x) => sin(log(x)), [0.2, 24], [-1.3, 1.3], { across: [[exp(PI / 2), "4.8"], [20, "20"]] }), { faster: "Differentiate: (x/2)(sin − cos) gives back sin(log x). Check the sign." }),
        q("2d9f7c9a-c7b0-45c1-919d-cbf429d667ec", after(flow("The two results subtracted", "∫sin = (x/2)(sin − cos)", "∫cos = (x/2)(sin + cos)", "difference = −x cos(log x)"))),
        q("d1994bbd-cf72-4f59-8d74-d935fc264dfa", after(flow("x to the 5 f of x cubed by parts", "t = x³: (1/3) ∫ t f(t) dt", "(1/3)[t ψ(t) − ∫ ψ(t) dt]", "dt = 3x² dx")), { trap: r`$dt=3x^2\,dx$: the 3 cancels the $\frac13$ in the second term only.` }),
        challenge("9390e32d-dd9d-4d12-adeb-7e07efc816db", after(table("Numbers build up in the pattern", ["term", "coefficient"], ["x⁷", "+1"], ["x⁶", "−7"], ["x⁵", "+7 × 6"])), { faster: r`The $x^6$ term is $-7x^6$, and the next is $+42x^5={}^7P_2x^5$.` }),
      ],
      close: [
        wrong("Wrong u", r`$\int x\log x\,dx$ with $u=x$`, r`Take $u=\log x$: LIATE puts Log before Algebra.`, plot("Curve of x log x", (x) => x * log(x), [0.02, 3], [-0.6, 3.5], { across: [[2, "2"]] })),
        recap("u comes from LIATE.", "Lone log or inverse trig: the other part is 1.", "Polynomial times eˣ or trig: table.", "I comes back: solve for I."),
        ...homework("1e738c46-d617-4045-abad-df3e3f439b5d", "ae46dafc-460b-422e-8774-88e9922eec8c", "535d168d-9ff7-48a8-a145-27887406e430", "debee159-3898-47db-a150-55c7de9b1147", "9a8892e2-5b2b-485a-9495-9a15698c29df", "47433690-5fcd-41f1-9222-5c4abac5c4c0"),
      ],
    },
    {
      title: "eˣ times f plus f dash",
      goal: "Rewrite the bracket as f + f′, then write eˣf at once.",
      recall: [
        ask("Product with eˣ", r`What is $\frac{d}{dx}(e^x\sin x)$?`, r`$e^x(\sin x+\cos x)$.`, undefined, plot("Curve of e to the x sin x", (x) => exp(x) * sin(x), [-2, 2.8], [-2, 8], { across: [[1, "1"], [2, "2"]] })),
        ask("A quotient", r`What is $\frac{d}{dx}\left(\frac1x\right)$?`, r`$-\frac1{x^2}$.`, undefined, after(plot("1 over x, and dashed its derivative", (x) => 1 / x, [0.25, 4], [-4, 4], { dashed: (x) => -1 / (x * x), dots: [[1, 1, "1"], [2, 0.5, "1/2"]] }))),
      ],
      basic: [
        ask("Try it", r`Find $\int e^x(x^2+2x)\,dx$.`, r`$x^2e^x+C$, since $2x$ is the derivative of $x^2$.`, undefined, after(flow("Bracket read as f plus f dash", "f = x²", "f ′ = 2x", "answer = eˣ x²"))),
        idea("The one-line rule", r`\int e^x\,[f(x)+f'(x)]\,dx = e^x f(x)+C`, [r`Find $f$ so that the rest is its derivative.`, r`It comes from $(e^xf)'=e^x(f+f')$.`, "The answer is usually the simpler part times eˣ."], table("Pairs of f and its derivative", ["f", "f ′"], ["1/x", "−1/x²"], ["log x", "1/x"], ["sin x", "cos x"])),
        q("2e2169ca-ad7a-4cf5-8c81-e15b9c149918", after(flow("x plus 5 over x plus 6 squared split", "(x + 6 − 1)/(x + 6)²", "= 1/(x+6) − 1/(x+6)²", "f = 1/(x + 6)")), { faster: r`Write the top as (bottom $-1$). Then $f=\frac{1}{x+6}$.` }),
        q("6df0c31d-ab2d-483d-9a5d-578d18da32ae", after(flow("x minus 3 over x minus 1 cubed split", "(x − 1 − 2)/(x − 1)³", "= 1/(x−1)² − 2/(x−1)³", "f = 1/(x − 1)²")), { trap: r`The derivative of $(x-1)^{-2}$ is $-2(x-1)^{-3}$. So $f$ has the square.` }),
        q("d439355c-1972-4594-a2aa-94805db8a25c", after(plot("e to the x over x plus 1 squared", (x) => exp(x) / (x + 1) ** 2, [-0.6, 2.5], [0, 5], { across: [[0, "0"], [1, "1"], [2, "2"]] })), { faster: "Write x − 1 as (x + 1) − 2. Then f = 1/(x + 1)² shows at once." }),
      ],
      build: [
        idea("Make f + f′ with identities", r`1+\cot^2x=\csc^2x,\quad 1-\cos x=2\sin^2\tfrac x2`, [r`Fraction with $1\pm\cos x$: use half angles, then split.`, r`Look for a function and its derivative.`, r`$\cot x$ has derivative $-\csc^2x$.`], flow("Identities expose the pair", "simplify with identities", "spot f and f ′", "eˣ f + C")),
        q("310497be-2dcc-46b8-9811-392c268f6604", after(flow("Square over square read as f plus f dash", "f = x/(x + 4)", "f ′ = 4/(x + 4)²", "f + f ′ = ((x + 2)/(x + 4))²")), { faster: "Differentiate x/(x+4): it is 4/(x+4)². Add and see the square." }),
        q("3c70c19c-5d18-42a7-9540-6310b6886b0a", after(flow("Identity gives minus cot plus cosec squared", "1 + cot²x = csc²x", "bracket = −cot x + csc²x", "f = −cot x")), { trap: r`Take $f=-\cot x$, not $\cot x$: its derivative is $+\csc^2x$.` }),
        q("13ed1a9b-e184-468c-8efd-d28880579a5f", after(flow("Half angle split", "1 − cos x = 2 sin²(x/2)", "(1/2) csc²(x/2) − cot(x/2)", "f = −cot(x/2)"))),
      ],
      exam: [
        idea("Substitute first, then the rule", r`\int e^{t}\,[f(t)+f'(t)]\,dt=e^{t}f(t)+C`, [r`Put $t$ equal to the thing in the power.`, r`$\int\frac{\ldots}{\log x}$: put $t=\log x$, $dx=e^t\,dt$.`, r`$e^{\sin x}$, $e^{\tan^{-1}x}$: put $t$ equal to that power.`], flow("Substitution brings out e to the t", "t = power of e", "find dx in terms of dt", "eᵗ [f(t) + f ′(t)]")),
        q("0d721e60-657e-4192-8bd7-a1095c34f936", after(flow("Put t equal to log x", "x = eᵗ, dx = eᵗ dt", "eᵗ [1/(1+t) − 1/(1+t)²] dt", "f = 1/(1 + t)")), { faster: "With t = log x, f is 1/(1 + t). So eᵗf = x/(1 + log x): x on top, with a plus." }),
        q("f1d1193b-f578-480f-8866-f07e28c8ffa9", after(flow("Add and subtract 1 over t", "t = sin θ: eᵗ (log t + 1/t²)", "= eᵗ [(log t − 1/t) + (1/t + 1/t²)]", "f = log t − 1/t")), { trap: r`$\log t+\frac1{t^2}$ is not yet $f+f'$. Add and take away $\frac1t$.` }),
        challenge("a0d414c6-6e6a-4c82-a631-c7ff566f8862", after(flow("Both inverse trig terms become tan inverse", "sec⁻¹√(1+x²) = tan⁻¹x = t", "cos⁻¹((1−x²)/(1+x²)) = 2t", "eᵗ (t² + 2t)  →  eᵗ t²")), { faster: "t² + 2t is f + f′ with f = t²." }),
      ],
      close: [
        wrong("f and f′ swapped", r`$\int e^x(-\cot x+\csc^2x)\,dx = e^x\csc^2x+C$`, r`$f$ is the one you differentiate: $f=-\cot x$, so $-e^x\cot x+C$.`, table("Which one is f", ["f", "f ′"], ["− cot x", "csc²x"], ["1/x", "−1/x²"])),
        recap("Bracket = f + f′, answer eˣf.", "Rational: write the top using the bottom.", "Trig: half angles and identities.", "New power of e: substitute first."),
        ...homework("0f506cb5-0374-42c2-b91d-b9100c484968", "f8c6f258-51db-4940-a431-53477f9f9ebf", "b3fc1e9c-d3d7-4210-b36f-89cb037de11a", "1f362aed-883d-4a73-ba7e-6ceacd9e7ccd", "49be9aaf-94b1-448b-ad98-4ffe5f290a4f", "b07ae99c-70af-4d04-9c40-87cbf8a5e9ac"),
      ],
    },
  ]
);
