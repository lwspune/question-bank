import { areaGrid } from "../algebraFigures";
import { graph, type Graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const { PI, sin, cos, tan, exp, log, sqrt, atan, asin, abs } = Math;
type Fn = (x: number) => number;
/** Curves that stop short of the right edge, so their names fit beside them. */
const named = (alt: string, { from, to, low, high, curves, ...rest }: Graph) =>
  graph(alt, {
    from,
    to: to + (to - from) * 0.2,
    low,
    high,
    ...rest,
    curves: curves.map((c) => ({ ...c, f: (x: number) => (x <= to ? c.f(x) : NaN) })),
  });
/** The function being integrated (solid) and its integral (dashed): the dashed curve climbs as fast as the solid one is high. */
const pair = (f: Fn, F: Fn, from: number, to: number, low: number, high: number, breaks?: number[]) =>
  named("The integrand, solid, and its integral, dashed: the integral rises where the integrand is above the axis.", {
    from,
    to,
    low,
    high,
    curves: [
      { f, breaks },
      { f: F, breaks, dashed: true },
    ],
  });
/** Several curves that differ by a constant. */
const family = (F: Fn, from: number, to: number, low: number, high: number) =>
  graph("Curves that differ only by a constant have the same slope at every x.", {
    from,
    to,
    low,
    high,
    curves: [-2, 0, 2].map((c) => ({ f: (x: number) => F(x) + c })),
    tangents: [-2, 0, 2].map((c) => ({ f: (x: number) => F(x) + c, at: 1 })),
  });
const parts = areaGrid([[3, "v"], [2, "dv"]], [[3, "u"], [2, "du"]], [["uv", "u dv"], ["v du", ""]]);

/** NDA Indefinite Integration. From /notes/nda-maths/indefinite-integration and the past questions. */
export const NDA_INDEFINITE = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Indefinite Integration", slug: "nda-indefinite" },
  [
    {
      title: "Simplify first",
      goal: "Use the standard forms after removing logs, powers and trigonometric disguises.",
      recall: [
        ask("Power rule", r`$\int x^4\,dx = ?$`, r`$\frac{x^5}{5} + c$.`, undefined, after(pair((x) => x ** 4, (x) => x ** 5 / 5, -1.5, 1.5, -1.5, 3))),
        ask("Undo the log", r`Simplify $e^{3\ln x}$.`, r`$x^3$.`, undefined, after(named("e to the 3 ln x and x cubed are the same curve.", { from: 0, to: 2, low: 0, high: 8, curves: [{ f: (x) => (x > 0 ? exp(3 * log(x)) : NaN), says: "x³" }] }))),
      ],
      basic: [
        ask("Try first", r`Which functions have derivative $2x$?`, r`$x^2 + c$ for any constant c.`, undefined, after(family((x) => (x * x) / 2, -2, 3, -3, 7))),
        idea("Standard forms", r`\int x^n dx = \frac{x^{n+1}}{n+1},\quad \int \frac{dx}{x} = \ln|x|,\quad \int a^x dx = \frac{a^x}{\ln a}`, ["Always add + c.", "n = −1 is the log case.", "Split sums, never products.", "Check an answer by differentiating it."], family((x) => (x * x) / 2, -2, 3, -3, 7)),
        q("451c6853-8a5e-430b-a78d-13c0143e26d2", after(pair((x) => x ** 4, (x) => x ** 5 / 5, -1.5, 1.5, -1.5, 4)), { trap: "2 ln x + ln x² is 4 ln x, so the integrand is x⁴, not x³." }),
        q("00b671e0-7904-4cfa-be3d-cf89626c67b9", after(pair((x) => (x + sin(x)) * cos(x), (x) => x * sin(x) + cos(x) + sin(x) ** 2 / 2 - 1, 0, 3, -5, 3)), { faster: "Differentiate the third option: it gives x cos x + sin x cos x." }),
        q("31ae5728-e902-4019-af33-755b61288c7c", { faster: "The only non-rational part is (8 − 4k) ln x, so 8 − 4k = 0." }),
      ],
      build: [
        idea("Exponentials", r`e^{x\ln a} = a^x,\quad (ke)^x\ \text{has base}\ ke`, ["Rewrite to a single base.", "Then divide by the log of the base.", "Do not leave e and another base multiplied."], named("2 to the x and 3 to the x: each grows at a rate set by its own base.", { from: -1.5, to: 2, low: 0, high: 9, curves: [{ f: (x) => 2 ** x, says: "2ˣ" }, { f: (x) => 3 ** x, says: "3ˣ" }] })),
        q("96698925-b52a-4f64-92e1-beb3d189d5b5", after(named("(10e) to the x shoots up far faster than 10 to the x.", { from: -0.5, to: 0.8, low: 0, high: 16, curves: [{ f: (x) => (10 * Math.E) ** x, says: "(10e)ˣ" }, { f: (x) => 10 ** x, says: "10ˣ", dashed: true }] })), { trap: r`$e^{x\ln 10}$ is $10^x$, not $10e^x$.` }),
        q("855c908a-8cf2-4ed3-8504-0fc0cff9773d", { faster: r`Here $a = 16e^2$, so $\ln a = 2 + 4\ln 2$.` }),
        q("fd870dcd-e918-45f3-8801-9be8d27cbd62", after(named("5 to the minus x, solid, falls faster than 2 to the minus x, dashed.", { from: -1, to: 2, low: 0, high: 5, curves: [{ f: (x) => 5 ** -x }, { f: (x) => 2 ** -x, dashed: true }] })), { trap: r`$\frac{2^x}{10^x} = 5^{-x}$ and $\frac{5^x}{10^x} = 2^{-x}$: the bases swap.` }),
      ],
      exam: [
        idea("Trig disguises", r`1 \pm \cos x,\quad 1 \pm \sin 2x,\quad \sin^2 + \cos^2 = 1`, ["1 + cos x = 2cos²(x/2).", "1 − sin 2x = (cos x − sin x)².", "Watch the sign when you take a root."], named("cos x is above sin x before π/4 and below it after.", { from: 0, to: PI / 2, low: 0, high: 1.2, curves: [{ f: cos, says: "cos" }, { f: sin, says: "sin" }], upright: [PI / 4], across: [[PI / 4, "π/4"]] })),
        q("450c847a-0715-48d7-a48d-916d0d94065e", { trap: "For 0 < x < π/4, cos x is bigger, so the root is cos x − sin x." }),
        q("75af1160-c774-4855-bc44-528276c45450", after(named("The integral of sin² x keeps climbing; sin² x itself repeats.", { from: 0, to: 2 * PI, low: 0, high: 3.4, curves: [{ f: (x) => sin(x) ** 2, says: "sin²x" }, { f: (x) => x / 2 - sin(2 * x) / 4, says: "F", dashed: true }], upright: [PI], across: [[PI, "π"]] })), { trap: "A repeating integrand can give a climbing integral: sin²x averages 1/2." }),
        q("0c3b7c54-a1d8-4992-9dd2-f460fbfd264a", after(graph("The integrand is the straight line π/4 + x/2.", { from: 0, to: 1.4, low: 0, high: 1.8, curves: [{ f: (x) => atan(1 / cos(x) + tan(x)) }] })), { faster: r`At $x = \frac\pi4$ the integrand is $\frac{3\pi}{8}$. Only $\frac{\pi x}{4} + \frac{x^2}{4}$ has that slope.` }),
        challenge("f9259cbb-a646-4218-a4fb-dc29de24e029", { trap: r`Split the fraction: the first part is $\frac{\cos x}{\sqrt{\sin x}}$, the second $\frac{\sin x}{\sqrt{\cos x}}$.` }),
      ],
      close: [
        wrong("Splitting a product", r`$\int fg = \int f \cdot \int g$`, "Only sums split. Simplify a product before you integrate.", named("The integral of a product is not the product of integrals.", { from: 0, to: 2, low: 0, high: 5, curves: [{ f: (x) => x ** 3 / 3, says: "∫x·x" }, { f: (x) => x ** 4 / 4, says: "(∫x)²", dashed: true }] })),
        recap(r`Remove $e^{\ln}$ first.`, "Rewrite to one base, divide by its log.", "Use trig identities before integrating.", "Differentiate to check."),
        ...homework("7ab54a84-6d06-411c-b693-0ea809630c2d", "4342701b-554c-47d0-9936-c2579e4eb2ca", "45a3c526-7533-43a6-990a-2341a858c1f7", "feb5042e-22d3-4ea3-ab17-6e038072f2bc", "4db92aeb-f0ba-4eff-a5ee-5ca3890ad4de", "7350d107-2d75-4db4-9aa9-40f3bd0b41da"),
      ],
    },
    {
      title: "Substitution",
      goal: "Spot a function and its derivative, and change the variable.",
      recall: [
        ask("Chain rule backwards", r`$\int 2x\cos(x^2)\,dx = ?$`, r`$\sin(x^2) + c$.`, undefined, after(pair((x) => 2 * x * cos(x * x), (x) => sin(x * x), 0, 2.4, -5, 3))),
        ask("Log derivative", r`What is the derivative of $\ln(\sin x)$?`, r`$\cot x$.`, undefined, after(named("ln of sin x rises to 0 at π/2 then falls; its slope is cot x.", { from: 0.1, to: 3, low: -3, high: 3, curves: [{ f: (x) => log(sin(x)), says: "ln sin x" }, { f: (x) => 1 / tan(x), dashed: true }] }))),
      ],
      basic: [
        ask("Try first", r`$\int \frac{2x}{x^2+1}\,dx = ?$`, r`$\ln(x^2+1) + c$.`, undefined, after(pair((x) => (2 * x) / (x * x + 1), (x) => log(x * x + 1), -3, 3, -1.5, 3))),
        idea("Top is the derivative of the bottom", r`\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + c`, ["Put t = the inner function.", "Change dx into dt too.", "Return to x at the end."], named("x² + 1 and ln of x² + 1.", { from: -3, to: 3, low: 0, high: 10, curves: [{ f: (x) => x * x + 1, says: "f" }, { f: (x) => log(x * x + 1), says: "ln f", dashed: true }] })),
        q("e6a8ce7c-eea8-4ea4-aa57-878efcb6a94e", after(pair((x) => sin(x) ** 3 * cos(x), (x) => sin(x) ** 4 / 4, 0, PI, -0.5, 0.5)), { trap: r`$\frac{(1-\cos^2 x)^2}{4}$ is $\frac{\sin^4 x}{4}$ written another way.` }),
        q("56e103c2-53a7-4969-97fe-3fd2c02b34f2", { faster: "The top is 1/e times the derivative of the bottom." }),
      ],
      build: [
        idea("Powers in the bottom", r`\int \frac{dx}{a^x - 1}:\ \times\, \frac{a^{-x}}{a^{-x}}`, ["Make the top the derivative of the bottom.", "Multiply above and below by a power.", "Keep the log of the base outside."], graph("1 over (2ˣ − 1) is large near 0 and dies away.", { from: 0.2, to: 4, low: 0, high: 6, curves: [{ f: (x) => 1 / (2 ** x - 1) }] })),
        q("62d35f02-7169-4776-95ba-a51db0b6cb69", after(pair((x) => 1 / (2 ** x - 1), (x) => log(1 - 2 ** -x) / log(2), 0.2, 4, -3, 6)), { trap: r`Not $\ln(2^x-1)$: the top does not hold the derivative of the bottom.` }),
        q("a413d1aa-c9ff-4486-9ec3-f363ef2877fa", after(pair((x) => 1 / (10 ** x + 10 ** -x), (x) => atan(10 ** x) / log(10), -2, 2, 0, 0.8)), { trap: r`Divide by $\ln 10$, do not multiply by it.` }),
        idea("x times (xⁿ + 1)", r`\int \frac{dx}{x(x^n+1)} = \frac1n \ln\left|\frac{x^n}{x^n+1}\right| + c`, ["Multiply above and below by xⁿ⁻¹.", "Put t = xⁿ.", "The 1/n comes from dt."], named("x² over x² + 1 climbs towards 1.", { from: 0, to: 6, low: 0, high: 1.3, curves: [{ f: (x) => (x * x) / (x * x + 1), says: "xⁿ/(xⁿ+1)" }], level: [1] })),
        q("4f04640f-c90c-4b75-a8f3-009943028f1e", after(pair((x) => 1 / (x * (x * x + 1)), (x) => 0.5 * log((x * x) / (x * x + 1)), 0.3, 4, -2.5, 3)), { faster: "Use the formula with n = 2: the front number is 1/2." }),
      ],
      exam: [
        idea("Divide by cos²", r`\int F(\tan x)\sec^2 x\,dx,\quad t = \tan x`, ["Powers of sin and cos adding to −2: use t = tan x.", "a²sin² + b²cos²: divide top and bottom by cos²."], named("tan x climbs steeply; its slope is sec² x.", { from: 0, to: 1.4, low: 0, high: 6, curves: [{ f: tan, says: "tan x" }] })),
        q("6ed95dee-7fc5-4d66-8750-f491a000e4a9", after(pair((x) => 1 / sqrt(sin(x) * cos(x) ** 3), (x) => 2 * sqrt(tan(x)), 0.15, 1.2, 0, 6)), { faster: "The powers add to −2, so t = tan x works at once." }),
        q("84d75bd9-9a30-466b-b5e1-1f6fa555068b", { trap: r`With $t = 2x-1$, $dt = 2\,dx$ cancels the 2: no extra half.` }),
        q("c13e6811-e6bf-442e-a695-92dc41d589bf", after(pair((x) => x ** (2 * x) * (1 + log(x)), (x) => x ** (2 * x) / 2, 0.1, 1.4, -1, 3)), { trap: r`Put $t = x^x$, since $dt = x^x(1+\ln x)\,dx$. Then $\int t\,dt$.` }),
        challenge("9d1e2c15-a96c-4f92-bdce-bb48e2ecfe06", { faster: r`At $x = 0$ the integrand is $\frac1{b^2}$. Only the first option has that slope there.` }),
      ],
      close: [
        wrong("Forgetting dt", r`$t = x^2$, so $\int x\cos(x^2)\,dx = \sin(x^2)$`, r`$dt = 2x\,dx$, so it is $\frac12\sin(x^2)$.`, pair((x) => x * cos(x * x), (x) => sin(x * x) / 2, 0, 2.4, -2.5, 1.5)),
        recap("Find a function and its derivative.", "Powers below: multiply by a⁻ˣ.", "x(xⁿ + 1): (1/n) ln of xⁿ/(xⁿ+1).", "Powers adding to −2: t = tan x."),
        ...homework("cac3fdb6-2abf-4adb-be2a-571533694f7f", "ae67c797-20df-466e-99de-0940e7cada03", "2f730d5b-18d0-4ac9-9b72-738892b06c32", "b165a2bb-3e31-4f83-92c9-e4a3393dd5f9", "4ce9c717-6aaa-4ec5-9bc4-4ef285ee842e", "a0a65fcf-e503-4265-ae1b-96d8adc20eed"),
      ],
    },
    {
      title: "By parts and partial fractions",
      goal: "Integrate products, spot eˣ(f + f′) and split fractions.",
      recall: [
        ask("Product rule", r`Differentiate $x e^x$.`, r`$e^x + x e^x$.`, undefined, after(pair((x) => (x + 1) * exp(x), (x) => x * exp(x), -4, 1, -1, 5))),
        ask("Split it", r`Write $\frac{1}{(x-1)(x-2)}$ as two fractions.`, r`$\frac{1}{x-2} - \frac{1}{x-1}$.`, undefined, after(graph("The fraction breaks at x = 1 and x = 2.", { from: -1, to: 4, low: -6, high: 6, curves: [{ f: (x) => 1 / ((x - 1) * (x - 2)), breaks: [1, 2] }], upright: [1, 2], across: [[1, "1"], [2, "2"]] }))),
      ],
      basic: [
        ask("Try first", r`$x e^x$ minus what has derivative $x e^x$?`, r`$e^x$, so $\int xe^x\,dx = xe^x - e^x + c$.`, undefined, after(pair((x) => x * exp(x), (x) => (x - 1) * exp(x), -4, 1.3, -1.5, 5))),
        idea("By parts", r`\int u\,dv = uv - \int v\,du`, ["Choose u: log, inverse, algebra, trig, exponential.", "A lone ln x or sin⁻¹x: take dv = dx.", "For eˣ sin x, use parts twice: the integral comes back."], parts),
        q("510925a1-a0be-45f3-9150-ec5682f25563", after(pair(asin, (x) => x * asin(x) + sqrt(1 - x * x), -1, 1, -1.8, 1.8)), { faster: r`Differentiate: only $x\sin^{-1}x + \sqrt{1-x^2}$ gives back $\sin^{-1}x$.` }),
        idea("The eˣ pattern", r`\int e^x\,[f(x) + f'(x)]\,dx = e^x f(x) + c`, ["Look for a part and its derivative.", "Rewrite the top until you see them.", "It also works as d(x · something)."], pair((x) => exp(x) * (sin(x) + cos(x)), (x) => exp(x) * sin(x), -4, 1.3, -1.5, 6)),
        q("7ef94a4f-9b54-4ea2-9ef9-705039d02274", after(graph("e to the x times root x.", { from: 0, to: 2, low: 0, high: 11, curves: [{ f: (x) => exp(x) * sqrt(x) }] })), { faster: r`$\sqrt x$ and its derivative $\frac1{2\sqrt x}$: the answer is $e^x\sqrt x$.` }),
        q("28579f82-7f39-4619-8899-a67a06ac48bb", after(pair((x) => (x * exp(x)) / (1 + x) ** 2, (x) => exp(x) / (1 + x), -0.6, 2.5, -0.5, 3.5)), { faster: r`Write $x = (1+x) - 1$: then $f = \frac1{1+x}$.` }),
      ],
      build: [
        q("0373d669-a59a-4bba-9115-49c57c0ac893", { faster: r`Differentiate $xe^x\ln x$: three terms, exactly the integrand.` }),
        q("c26d866b-7e2d-48ee-a4c8-7a6cd46b1281", { faster: r`Differentiate $\frac{x}{\ln x}$: you get $\frac1{\ln x} - \frac1{(\ln x)^2}$.` }),
        idea("Partial fractions", r`\frac{p(x)}{(x-a)(x-b)} = \frac{A}{x-a} + \frac{B}{x-b}`, ["Cover one factor, put in its zero.", "Each piece gives a log.", "Top degree must be lower than the bottom."], graph("One fraction is the sum of two simpler ones.", { from: -4, to: 3, low: -4, high: 4, curves: [{ f: (x) => 1 / (3 * (x - 1)), breaks: [1] }, { f: (x) => -1 / (3 * (x + 2)), breaks: [-2], dashed: true }], upright: [-2, 1], across: [[-2, "−2"], [1, "1"]] })),
        q("1feaf21a-50d3-48b1-8854-411f2b16128f", { trap: "The roots are 3 apart, so a 1/3 stands in front." }),
        q("c7562971-4abe-488f-a4d2-42e1731bb973", after(named("1 over (x² + 4) minus 1 over (x² + 9).", { from: -5, to: 5, low: 0, high: 0.3, curves: [{ f: (x) => 1 / (x * x + 4), says: "" }, { f: (x) => 1 / (x * x + 9), dashed: true }] })), { trap: r`B is negative, so $A - B = \frac1{10} + \frac1{15}$.` }),
      ],
      exam: [
        q("74c7793b-f70b-4571-ae25-a15730b0c40a", after(graph("The integral of t² + t + 1 only climbs, so the ends give min and max.", { from: 1.8, to: 3.2, low: 4, high: 20, curves: [{ f: (x) => x ** 3 / 3 + (x * x) / 2 + x }], upright: [2, 3], across: [[2, "2"], [3, "3"]] })), { trap: "f′ = x² + x + 1 is positive: the minimum is at 2, the maximum at 3." }),
        q("97bdd1a2-b449-4507-91c8-2204946c2c67", after(named("f minus g is a straight line through (1, 4) and (2, 6).", { from: 0, to: 2.4, low: 0, high: 8, curves: [{ f: (x) => 2 * x + 2, says: "f − g" }], dots: [[2, 6, "6"], [1.5, 5, "5"]] })), { trap: r`$f'' = g''$ means $f - g$ is a straight line, not zero.` }),
        challenge("f4209175-98c5-4779-80bd-78e603772885", { trap: r`Split it into $x\sec^2 x + \tan x$, the derivative of $x\tan x$.` }),
      ],
      close: [
        wrong("ln x has its own answer", r`$\int \ln x\,dx = \frac1x + c$`, r`$\int \ln x\,dx = x\ln x - x + c$. $\frac1x$ is the derivative.`, pair(log, (x) => x * log(x) - x, 0.1, 5, -3, 4)),
        recap("By parts: uv − ∫v du.", "eˣ(f + f′) gives eˣf.", "Split fractions by cover-up.", "Differentiate the options to check."),
        ...homework("07c2a908-c509-47d7-891a-91ecccf3c9df", "1ad32926-25da-4f62-aae6-6401c58818d0", "2aa1a794-20cd-4b48-b033-bacc75d14edf", "38b6e438-226d-41f0-a110-9068f3fa4d3a", "e403e045-9f8f-409e-8975-69bffd8611e7", "8f0021ff-c3d4-4093-bd3b-980bc84004f8"),
      ],
    },
  ]
);
