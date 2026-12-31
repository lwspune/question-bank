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
/** A curve with the line that touches it at x = at: the line's slope is the derivative. */
const touch = (alt: string, f: Fn, at: number, x: Span, y: Span, more: More = {}) =>
  plot(alt, f, x, y, { tangents: [{ f, at }], dots: [[at, f(at), ""]], ...more });

const squareSlope = touch("The parabola y = x² and its tangent at x = 1, slope 2", (x) => x * x, 1, [-1, 3], [-1, 6], { across: [[1, "1"]] });
const vee = plot("y = |x| has slope −1 on the left and 1 on the right", Math.abs, [-3, 3], [-0.6, 3], { across: [[-2, "−2"], [2, "2"]], up: [[2, "2"]] });
const logAbs = plot("y = |ln x| comes down to a corner at x = 1 and rises again", (x) => (x > 0 ? Math.abs(Math.log(x)) : NaN), [-0.3, 4], [-0.3, 2.5], { across: [[1, "1"], [2, "2"]], dots: [[1, 0, ""]] });

/** NDA Differentiation. From /notes/nda-maths/differentiation and the past questions. */
export const NDA_DIFFERENTIATION = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Differentiation", slug: "nda-differentiation" },
  [
    {
      title: "Chain, product and quotient",
      goal: "Use the three rules on the standard functions, without leaving out the inner slope.",
      recall: [
        ask("Power rule", r`Differentiate $x^3$, $\sin x$ and $e^x$.`, r`$3x^2$, $\cos x$, $e^x$.`, undefined, plot("The curve y = x³", (x) => x ** 3, [-2, 2], [-5, 5])),
        ask("Slope", r`What is the slope of $y = x^2$ at $x = 1$?`, "2.", undefined, after(squareSlope)),
      ],
      basic: [
        ask("Inside first", r`Differentiate $(2x+1)^2$.`, r`$4(2x+1)$.`, "Outer slope times inner slope.", after(touch("(2x + 1)² and its tangent at x = 0, slope 4", (x) => (2 * x + 1) ** 2, 0, [-2, 1], [-1, 8]))),
        idea("Chain rule", r`\frac{d}{dx}f(g(x)) = f'(g(x))\,g'(x)`, ["Differentiate the outer function, keep the inside.", "Then multiply by the slope of the inside.", "A degree angle brings a factor π/180."], touch("sin 2x climbs twice as fast as sin x", (x) => Math.sin(2 * x), 0, [-3, 3], [-1.6, 1.8], { curves: [{ f: (x) => Math.sin(2 * x) }, { f: Math.sin, dashed: true }] })),
        q("55744f43-1a5e-4704-ac24-14e5dc5de372", { trap: "The minus sign of the inner slope is easy to lose." }),
        q("8fcc084c-68e1-4ed8-915a-6d567acb0056", { trap: r`$\log_{10}$ is $\ln$ divided by $\ln 10$. So $\log_{10}e$ comes on top, not $\log_e 10$.` }),
        q("98c2c87d-b0ca-44de-a9fe-ceb8d9fd3d6b", { trap: r`In degrees the chain rule gives $\frac{\pi}{180}$. The option without it is wrong.` }),
      ],
      build: [
        ask("Two factors", r`Differentiate $x^2 \sin x$.`, r`$2x\sin x + x^2\cos x$.`, undefined, after(touch("x² sin x and its tangent at x = 2", (x) => x * x * Math.sin(x), 2, [0, 3.2], [-1, 5]))),
        idea("Product and quotient", r`(uv)' = u'v+uv', \quad \left(\tfrac uv\right)' = \tfrac{u'v-uv'}{v^2}`, ["Product: one factor at a time, then add.", "Quotient: top's slope first, then subtract.", "Simplify before you differentiate."]),
        q("531cd2cc-b68a-4bb8-bc2f-4504b6678734", after(touch("e to the x² times sin 2x near π rises steeply", (x) => Math.exp((x * x - Math.PI ** 2)) * Math.sin(2 * x), Math.PI, [2.6, 3.4], [-0.2, 2], { across: [[Math.PI, "π"]] })), { faster: r`At $\pi$, $\sin 2x = 0$, so only the slope of $\sin 2x$ stays.` }),
        q("24c5b2fd-2761-47b5-b532-508036e16466", after(touch("The product has slope 1 at x = 0", (x) => (1 + x) * (1 + x ** 2) * (1 + x ** 4), 0, [-0.8, 0.8], [0, 3])), { faster: r`Near 0 the product is $1 + x + \dots$, so the slope is 1.` }),
        q("c1d5ac1b-f445-4db3-a513-1a2dc4013a22", { trap: r`$a$ goes with $x$ and $b$ with $x^3$: $a = 2$, $b = 4$. So $2a = b$, not $a = 2b$.`, faster: r`$x^8+x^4+1 = (x^4+x^2+1)(x^4-x^2+1)$, so only $4x^3+2x$ is left.` }),
      ],
      exam: [
        q("6a5db6a7-0017-4264-8834-7cb3ea907964", { trap: r`Do not forget the $-8\ln$ part. Its slope is $\frac{-8}{\sqrt{x^2-16}}$.` }),
        q("3a3ba43a-883f-4dc1-9812-81795b24c197", { faster: r`Take logs: $\tfrac14\ln y = \ln(x+\sqrt{x^2+4})$, whose slope is $\tfrac{1}{\sqrt{x^2+4}}$.` }),
        q("99384443-1f2c-4a6d-bf02-38dcd3aa032b", { faster: r`It is half the slope of $u^2 + v^2 = e^{2ax}$.` }),
        challenge("d4accbcc-08ed-43fe-93b8-766f3dcb52b6", after(plot("f = sin x and g = cos x: the sum of their squares stays at 1", Math.sin, [0, 6.4], [-1.4, 1.7], { curves: [{ f: Math.sin, says: "f" }, { f: Math.cos, says: "g" }], level: [1], up: [[1, "1"]] })), { faster: r`$h' = 2fg + 2g(-f) = 0$, so $h$ is a constant.` }),
      ],
      close: [
        wrong("The inside is forgotten", r`$\frac{d}{dx}\sin(3x^2) = \cos(3x^2)$`, r`Multiply by $6x$: it is $6x\cos(3x^2)$.`, touch("sin 2x climbs twice as fast as sin x", (x) => Math.sin(2 * x), 0, [-3, 3], [-1.6, 1.8])),
        recap("Chain: outer slope times inner slope.", "Product: u′v + uv′.", "Quotient: top's slope first, then minus.", "Degrees bring π/180."),
        ...homework("bada693a-f687-42a1-ab4f-883a8f7038c2", "74b10a45-4abd-4f54-831f-581721148288", "5b19cc75-688a-41a3-bad5-f01fb5746564", "25bd9e56-b580-4033-bd2e-c34780743518", "735e47e6-6a17-404d-bc85-93279e21c954", "545934bc-9b91-453e-b957-055cd9fc8e9a"),
      ],
    },
    {
      title: "Logs and hidden y",
      goal: "Differentiate a variable power, and an equation where y is not alone.",
      recall: [
        ask("Log laws", r`Write $\ln(x^y)$ and $\ln(xy)$ in a simpler way.`, r`$y\ln x$ and $\ln x + \ln y$.`, undefined, plot("The curve y = ln x", (x) => (x > 0 ? Math.log(x) : NaN), [-0.3, 5], [-2, 2], { across: [[1, "1"]] })),
        ask("Chain on y", r`If $y$ depends on $x$, differentiate $y^2$ and $\ln y$.`, r`$2y\,y'$ and $\frac{y'}{y}$.`),
      ],
      basic: [
        ask("A power of x", r`Which rule works for $x^x$: $x\cdot x^{x-1}$ or $x^x\ln x$?`, "Neither. Take logs first.", r`$\ln y = x\ln x$, so $y' = x^x(1+\ln x)$.`, after(touch("y = x to the x has slope 1 at x = 1", (x) => (x > 0 ? x ** x : NaN), 1, [-0.3, 2], [0, 4], { across: [[1, "1"]] }))),
        idea("Take logs first", r`y = u^v \Rightarrow \frac{y'}{y} = v'\ln u + v\,\frac{u'}{u}`, ["Use it when the power has x in it.", "The log turns the power into a product.", "At the end multiply by y."], touch("y = x to the x has slope 1 at x = 1", (x) => (x > 0 ? x ** x : NaN), 1, [-0.3, 2], [0, 4], { across: [[1, "1"]] })),
        q("620afe44-3512-4131-ad31-cced4ef131d4", after(touch("(x^x)^x passes through (1, 1) with slope 1", (x) => (x > 0 ? x ** (x * x) : NaN), 1, [-0.3, 1.7], [0, 3], { across: [[1, "1"]] })), { trap: r`$(x^x)^x = x^{x^2}$, not $x^{x^x}$.`, faster: r`At $x = 1$, $\ln y = x^2\ln x$ has slope 1, and $y = 1$.` }),
        q("4a5b83d5-e18b-4ad1-9ef9-fa530684a616", { trap: r`The slope of $x^2\ln x$ is $x(1+2\ln x)$, not $2x\ln x$.` }),
        q("11fb93be-50fb-4c3f-bb03-197e1411a527", { trap: r`Power rule alone gives $\tan x(\sin x)^{\tan x-1}\cos x$. The log part is missing.` }),
      ],
      build: [
        ask("y is hidden", r`$x^2 + y^2 = 25$. Find $y'$ at $(3, 4)$.`, r`$-\frac34$.`, r`$2x + 2y\,y' = 0$.`, after(graph("A circle of radius 5 and its tangent at (3, 4)", { from: -7, to: 9, low: -5.5, high: 6, square: true, curves: [{ f: (x) => Math.sqrt(25 - x * x) }, { f: (x) => -Math.sqrt(25 - x * x) }], tangents: [{ f: (x) => Math.sqrt(25 - x * x), at: 3 }], dots: [[3, 4, ""]], across: [[3, "3"]], up: [[4, "4"]] }))),
        idea("Implicit differentiation", r`\frac{d}{dx}(y^n) = n\,y^{n-1}y'`, ["Differentiate both sides as they stand.", "Every y brings a y′ with it.", "Collect y′ on one side, or put the point in."], graph("A curve where y is not alone: xy = 1", { from: 0, to: 4, low: 0, high: 4, curves: [{ f: (x) => (x > 0.2 ? 1 / x : NaN) }], tangents: [{ f: (x) => 1 / x, at: 1 }], dots: [[1, 1, ""]] })),
        q("aea3d997-5e1a-4857-99a6-276a64623a85", { faster: r`Take logs: $y\ln x + x\ln y = 0$. At (1, 1) it says $y' = -1$.` }),
        q("35463eb2-c9f5-451b-aa83-1ed1b617b679", after(graph("The curve x²y = 4 with the tangent at (2, 1)", { from: 0, to: 6, low: 0, high: 5, curves: [{ f: (x) => (x > 0.9 ? 4 / (x * x) : NaN) }], tangents: [{ f: (x) => 4 / (x * x), at: 2 }], dots: [[2, 1, ""]], across: [[2, "2"]], up: [[1, "1"]] })), { faster: r`Logs: $m\ln x + n\ln y = c$, so $\frac mx + \frac{n y'}{y} = 0$.` }),
        q("2e189ade-f344-4e3d-ad7e-23811aff6b32", { faster: r`When the power of $x+y$ is $p+q$, the slope is $\frac yx$: no $p$ or $q$ in it.` }),
      ],
      exam: [
        q("d9a34ae6-f859-41b7-aaf9-42603534ac85", after(touch("y = x/(1 + ln x) is flat at x = 1", (x) => (x > 0.5 ? x / (1 + Math.log(x)) : NaN), 1, [0, 3], [0, 2], { across: [[1, "1"]] })), { faster: r`Solve for $y$ first: $y = \frac{x}{1+\ln x}$.` }),
        q("393016a8-2dbf-47a2-b874-affb9f727620", { trap: r`The slope is 0 at $x = 1$, but the second derivative is not.` }),
        q("485d49d5-430c-4a1d-8a5b-d0e1099672a5", { trap: r`The tower is $(\cos x)^y$. Keep $\ln(\cos x)$, not $\ln(\sin x)$, below.` }),
        challenge("d093efdc-26c8-4e0f-9f9a-fd66fc3f8754", { trap: r`Near $-\frac\pi6$, $|x| = -x$ and $|\sin x| = -\sin x$. Both signs matter.` }),
      ],
      close: [
        wrong("Power rule on a variable power", r`$\frac{d}{dx}x^x = x\cdot x^{x-1}$`, r`$x^x(1+\ln x)$. Take logs first.`, touch("y = x to the x has slope 1 at x = 1", (x) => (x > 0 ? x ** x : NaN), 1, [-0.3, 2], [0, 4])),
        recap("x in the power: take logs.", "Every y brings a y′.", "Put the point in early.", "Solve for y first when you can."),
        ...homework("b1d53395-54e4-4575-a510-6031d7f3d8a2", "080be7aa-54e0-4a01-a692-74408c928e28", "2d6bb4aa-ec21-4bf3-a7d7-86e07e28fb0b", "369fe00e-d243-4901-ad63-66977fec63f4", "628274ee-0624-4938-9d00-70bcce8c6e96"),
      ],
    },
    {
      title: "One function against another",
      goal: "Differentiate u with respect to v, and use a parameter for first and second slopes.",
      recall: [
        ask("Two speeds", r`$x = t^2$ and $y = 2t$. Find $\frac{dx}{dt}$ and $\frac{dy}{dt}$.`, r`$2t$ and 2.`, undefined, plot("The curve x = t², y = 2t, a parabola lying on its side", (x) => 2 * Math.sqrt(x), [-0.5, 5], [-0.5, 5])),
        ask("Divide", r`If $y$ grows 6 per second and $x$ grows 2, what is $\frac{dy}{dx}$?`, "3.", undefined, after(plot("A line of slope 3", (x) => 3 * x, [-0.3, 2.2], [-0.5, 6.5]))),
      ],
      basic: [
        ask("Against x²", r`Find the derivative of $x^4$ with respect to $x^2$.`, r`$2x^2$.`, r`$\frac{4x^3}{2x}$.`, after(touch("x⁴ drawn against u = x² is the parabola u²", (u) => u * u, 1.5, [-0.3, 3], [-0.5, 8]))),
        idea("Divide the two slopes", r`\frac{du}{dv} = \frac{du/dx}{dv/dx}`, ["Differentiate both with respect to x.", "Divide: top is the function asked for.", "Or write one in terms of the other first."], touch("x⁴ drawn against x²", (u) => u * u, 1, [-0.3, 3], [-0.5, 8])),
        q("f740adb9-1300-45dd-a2d9-77f6e0276267", after(plot("sin² x against cos² x is the line y = 1 − x", (x) => 1 - x, [-0.1, 1.3], [-0.1, 1.2], { across: [[1, "1"]], up: [[1, "1"]] })), { faster: r`$\sin^2 x = 1 - \cos^2 x$, so the slope is $-1$.` }),
        q("edb43f9b-7a5e-46f2-955c-ca74018e1d17", after(touch("e to the u against u = e^x", Math.exp, 1, [-0.2, 2], [0, 7])), { faster: r`Let $u = e^x$. You need $\frac{d}{du}e^u$.` }),
      ],
      build: [
        q("b2814f85-12a2-4956-88d7-926c1ffba423", after(touch("2 to the u² against u = sin x", (u) => 2 ** (u * u), 0.8, [-1.2, 1.4], [0, 3])), { faster: r`Let $u = \sin x$. Then differentiate $2^{u^2}$ with respect to $u$.`, trap: r`The base is 2, so $\ln 2$ comes out. It joins the 2 to give $\ln 4$.` }),
        q("a71b980e-f033-43be-81d7-a3d0b77b5ae5", { trap: r`$x^e$ has a fixed power: its slope is $e x^{e-1}$. No log is needed.` }),
        idea("Second derivative with t", r`\frac{d^2y}{dx^2} = \frac{d}{dt}\!\left(\frac{dy}{dx}\right)\Big/\frac{dx}{dt}`, ["First find dy/dx in terms of t.", "Differentiate that in t.", "Divide by dx/dt once more."], plot("y² = 4x bends downwards above the axis", (x) => 2 * Math.sqrt(x), [-0.5, 5], [-0.5, 5])),
        q("4fd12df8-a189-4a15-b525-6fb04c28ba2a", { trap: r`Do not stop at $\frac{d}{dt}\left(\frac1t\right)$. Divide by $\frac{dx}{dt} = 2at$.` }),
        q("5fa78fed-a8dc-42f7-8858-a24eb3097d1b", after(graph("The curve x = cos⁴ θ, y = sin⁴ θ with its tangent of slope −1", { from: -0.1, to: 1.5, low: -0.1, high: 1.1, square: true, curves: [{ f: (x) => (1 - Math.sqrt(x)) ** 2 }], tangents: [{ f: (x) => (1 - Math.sqrt(x)) ** 2, at: 0.25 }], dots: [[0.25, 0.25, ""]] })), { faster: r`$\frac{dy}{dx} = -\tan^2\theta$, and $\tan\frac{3\pi}{4} = -1$.` }),
      ],
      exam: [
        idea("Differential equations from y", undefined, ["Differentiate once and tidy it.", "Differentiate again, and bring y back in.", "Do not leave a surd or a log in the last line."]),
        q("5893dded-ba56-49fd-bc6e-145f24689f23", { faster: r`Put $t = \ln x$. Then $x y' = \cos t$ and $x(xy')' = -y$.` }),
        q("8ab5d633-6712-457f-843d-2175e92b03c5", { faster: r`Take $n = 1$: the left side is $x + \sqrt{1+x^2} = y$. So it is $n^2 y$.` }),
        q("29f6f88f-c4e5-4f45-ad6f-3ceeed988160", { faster: r`Try $y = x^2$ at $x = 1$: $x = \sqrt y$ gives $-\frac14$. Only $-y''(y')^{-3}$ matches.` }),
        challenge("fdcb6867-5ff9-4487-ad63-0442ffb1c219", { trap: r`Use $\frac{dx}{dy} = \frac{1}{1+e^x}$, then differentiate in $y$, not in $x$.` }),
      ],
      close: [
        wrong("Turning a second derivative over", r`$\frac{d^2x}{dy^2} = 1\Big/\frac{d^2y}{dx^2}$`, r`$\frac{d^2x}{dy^2} = -\frac{y''}{(y')^3}$.`, plot("The square root curve is the parabola turned over", Math.sqrt, [-0.3, 4], [-0.3, 4], { curves: [{ f: Math.sqrt }, { f: (x) => x * x, dashed: true }] })),
        recap("du/dv = (du/dx) ÷ (dv/dx).", "Look for a link between u and v first.", "Parametric: divide by dx/dt.", "Second slope: divide by dx/dt again."),
        ...homework("794a1147-1865-4948-9721-2b6b9dc08467", "7106f97e-b079-4fc8-8c5c-07a84fcc721f", "0c8f7cab-cd86-434b-99a4-cc2a791ec0e8", "114fe0c7-8a9e-4cef-b98a-acf46280400d", "16f18243-44f8-4e85-9270-e9a04e0e7f50", "1d527f2b-2acb-481e-a17f-442fb96c3f51"),
      ],
    },
    {
      title: "Simplify first, and unknown f",
      goal: "Collapse an inverse trig expression, and find f from a rule it obeys.",
      recall: [
        ask("Complements", r`What is $\sin^{-1}x + \cos^{-1}x$? And its derivative?`, r`$\frac\pi2$, so the derivative is 0.`, undefined, after(plot("sin⁻¹x and cos⁻¹x add to π/2 everywhere", Math.asin, [-1.3, 1.3], [-1.8, 3.4], { curves: [{ f: Math.asin }, { f: Math.acos }], level: [Math.PI / 2], dots: [[1.15, Math.PI / 2, "π/2"]] }))),
        ask("Double angle", r`Put $x = \tan\theta$ in $\frac{2x}{1+x^2}$.`, r`$\sin 2\theta$.`),
      ],
      basic: [
        ask("Undo it", r`What is $\cos^{-1}(\cos x)$ for $x$ between $-\frac\pi2$ and 0?`, r`$-x$. It is $|x|$.`, undefined, after(plot("cos⁻¹(cos x) is a zigzag, equal to |x| near 0", (x) => Math.acos(Math.cos(x)), [-5, 5], [-0.5, 3.8], { up: [[Math.PI, "π"]] }))),
        idea("Simplify first", r`\sin^{-1}\tfrac{2x}{1+x^2} = 2\tan^{-1}x \quad (|x|\le1)`, ["Look for x = tan θ, sin θ or cos θ.", "tan⁻¹ of (a − b)/(1 + ab) is tan⁻¹a − tan⁻¹b.", "Check which values of x the collapse holds for."], plot("sin⁻¹(2x/(1+x²)) follows 2 tan⁻¹x only between −1 and 1", (x) => Math.asin((2 * x) / (1 + x * x)), [-4, 4], [-2.6, 2.6], { curves: [{ f: (x) => Math.asin((2 * x) / (1 + x * x)) }, { f: (x) => 2 * Math.atan(x), dashed: true }], upright: [-1, 1], across: [[1, "1"], [-1, "−1"]] })),
        q("f58e024f-45ca-4a85-b1a7-aaa0db1b5a48", after(touch("sec²(tan⁻¹x) is the parabola 1 + x²", (x) => 1 + x * x, 1, [-2.2, 2.6], [0, 6])), { faster: r`$\sec^2\theta = 1 + \tan^2\theta = 1 + x^2$.` }),
        q("55c258cc-4a04-488e-b3e3-e278f0b35100", after(touch("cos⁻¹(cos x) near −π/4 is a falling line", (x) => Math.acos(Math.cos(x)), -Math.PI / 4, [-3, 3], [-0.5, 3.4], { across: [[-Math.PI / 4, "−π/4"]] })), { trap: r`$\cos^{-1}(\cos x)$ is not $x$ here. The answer is from 0 to $\pi$.` }),
        q("93829023-a85e-4848-8e19-8d82e61504b1", after(plot("y = tan⁻¹(5/2) − √x falls more and more slowly", (x) => (x >= 0 ? Math.atan(2.5) - Math.sqrt(x) : NaN), [-0.3, 3], [-0.8, 1.6])), { trap: r`Divide top and bottom by 2 first. Then it is $\tan^{-1}\tfrac52 - \sqrt x$.` }),
      ],
      build: [
        q("ebf6073e-30b3-4ca8-bde9-a1512340a99e", after(plot("cos⁻¹(2x/(1+x²)) falls between −1 and 1 and rises outside", (x) => Math.acos((2 * x) / (1 + x * x)), [-4, 4], [-0.5, 3.6], { upright: [-1, 1], across: [[1, "1"], [-1, "−1"]] })), { trap: "The same formula has the opposite sign for |x| > 1." }),
        ask("Adding becomes multiplying", r`$f(x+y) = f(x)f(y)$. Which familiar function does this?`, r`$f(x) = e^{kx}$, and also $a^x$.`, undefined, after(touch("y = e^x: the slope equals the height", Math.exp, 0.6, [-2, 2], [-0.3, 5]))),
        idea("Functional equations", r`f'(x) = f(x)\,f'(0)`, ["Differentiate with respect to y, then put y = 0.", "Or use the limit with f(x + h) = f(x)f(h).", "f(0) = 1 when f is never zero."], touch("y = 2 to the x: every slope is the height times one number", (x) => 2 ** x, 0, [-2, 2.4], [-0.3, 4])),
        q("be6505b9-e14b-4bf6-a179-7a04148ef8a9", { trap: r`$f(5)f'(0)$, not $f(5)f(0)$: the second factor is a slope.` }),
      ],
      exam: [
        idea("Swap x for 1/x", undefined, ["Write the rule again with 1/x in place of x.", "You now have two equations in f(x) and f(1/x).", "Solve for f(x), then differentiate."]),
        q("87db6bc3-1297-4fe5-8b6e-03de01bbc9ad", after(touch("(2x − 1/x + 3)/3 with slope 2 at x = 0.5", (x) => (2 * x - 1 / x + 3) / 3, 0.5, [0.15, 2], [-1.5, 3], { across: [[0.5, "0.5"]] })), { trap: "Do not differentiate the rule as it stands: f(1/x) brings a second unknown." }),
        q("411ee654-903b-4478-abe5-3943f237a3b6", after(plot("f(t) = t³ + 3t", (t) => t ** 3 + 3 * t, [-2, 2], [-8, 8])), { faster: r`$x^3 - \frac1{x^3} = g^3 + 3g$, so $f(t) = t^3+3t$.` }),
        q("ed88f8f2-97b1-4758-ae9a-e181f4860bf7", { trap: r`$2f(0)+2 = 0$, so the outer slope is $f'(0)$.` }),
        challenge("a7415956-8446-49d0-80db-9e78680569f1", { faster: r`$g' = 2hh'$, with $h(0) = f(0) = -1$ and $h'(0) = 2$.` }),
      ],
      close: [
        wrong("Cancelling an inverse blindly", r`$\cos^{-1}(\cos x) = x$, so the slope is 1.`, r`For $-\pi < x < 0$ it is $-x$: the slope is $-1$.`, plot("cos⁻¹(cos x) is a zigzag", (x) => Math.acos(Math.cos(x)), [-6, 6], [-0.5, 3.8], { up: [[Math.PI, "π"]] })),
        recap("Simplify inverse trig first.", "Check the range of the collapse.", "f(x + y) = f(x)f(y): f′ = f′(0) f.", "f(x) with f(1/x): swap and solve."),
        ...homework("e6935894-97e7-4e95-8977-0e9b16181eb9", "064af74e-6389-4b60-bc25-8288d5e964dc", "20e1327c-86e0-46af-8e28-2208fee953f9", "860ebf1a-20f0-4cbb-b82f-105f21ffa579", "5227242f-b1bf-47dd-a32c-4822e5475f27", "967242be-9d19-45c0-b9f0-7e23c18ac5f6"),
      ],
    },
    {
      title: "Corners and modulus",
      goal: "Find where a modulus has no derivative, and differentiate it on each piece.",
      recall: [
        ask("Two slopes", r`What is the slope of $|x|$ at $x = -2$ and at $x = 2$?`, "−1 and 1.", undefined, after(vee)),
        ask("Open it", r`Write $|x - 3|$ without the bars when $x = 5$ and when $x = 1$.`, r`$x - 3$ and $3 - x$.`, undefined, after(plot("|x − 3| has a corner at x = 3", (x) => Math.abs(x - 3), [-1, 7], [-0.5, 4.5], { across: [[3, "3"]] }))),
      ],
      basic: [
        ask("At the point", r`Is there a slope for $|x|$ at $x = 0$?`, "No. The two sides give −1 and 1.", undefined, after(vee)),
        idea("A corner", r`f'(a) \text{ exists} \iff \text{left slope} = \text{right slope}`, ["A modulus can be sharp where the inside is 0.", "Check only those points.", "A constant piece has slope 0."], plot("|sin x| has a sharp corner at every multiple of π", (x) => Math.abs(Math.sin(x)), [-1, 7], [-0.3, 1.5], { across: [[Math.PI, "π"], [2 * Math.PI, "2π"]] })),
        q("6f6a1ee1-869e-4c41-b606-783a12efff57", after(plot("e to the |x| has a corner at 0", (x) => Math.exp(Math.abs(x)), [-2, 2], [0, 6]))),
        q("ba81e2b9-712a-44ab-9053-1f413126cdbd", { faster: r`A corner of size $2p$ must vanish, so $p = 0$.` }),
        q("e29d187d-ada5-4903-8211-b3490efef3cc", after(plot("|sin(π/4 − x)| has a corner at π/4", (x) => Math.abs(Math.sin(Math.PI / 4 - x)), [-1, 2.5], [-0.3, 1.4], { across: [[Math.PI / 4, "π/4"]] })), { trap: "The inside is zero exactly at π/4, so the point is a corner." }),
      ],
      build: [
        ask("Sign of the inside", r`Is $\ln x$ positive or negative for $0 < x < 1$?`, r`Negative. So $|\ln x| = -\ln x$.`, undefined, after(logAbs)),
        idea("Open the modulus", r`|g|' = g' \ (g>0), \qquad |g|' = -g' \ (g<0)`, ["Find the sign of the inside near the point.", "Write the piece without bars.", "Then differentiate as usual."], logAbs),
        q("bd9768b6-3bf8-4d8d-82b1-b7ccc883bca1", after(touch("|ln x| at x = 0.5 falls with slope −2", (x) => (x > 0.05 ? Math.abs(Math.log(x)) : NaN), 0.5, [0, 2], [-0.3, 2.5], { across: [[0.5, "0.5"]] })), { trap: "The inner |x| is just x here. The outer bars change the sign." }),
        q("67102d15-0daf-4dca-aeb4-0381b06b1177", after(plot("|x − 3| + |x − 4| is flat between 3 and 4", (x) => Math.abs(x - 3) + Math.abs(x - 4), [0, 5], [0, 7.5], { across: [[3, "3"], [4, "4"]], up: [[1, "1"]] })), { faster: "Between 3 and 4 the sum is always 1." }),
        q("a25d8095-d2c3-4c2c-8b9f-a039c7c924eb", after(plot("Corners at both 3 and 4", (x) => Math.abs(x - 3) + Math.abs(x - 4), [0, 5], [0, 7.5], { across: [[3, "3"], [4, "4"]] })), { trap: "Flat in the middle does not mean smooth at the ends." }),
      ],
      exam: [
        q("07ea5c3b-d303-4d8c-b2a2-5f73edbaa764", { trap: r`$\sqrt{(\sin x-\cos x)^2} = |\sin x-\cos x|$. On this interval $\sin x > \cos x$.` }),
        q("b7a28456-5898-4761-b1d5-7670634f967a", { trap: r`For $1<x<2$, $\ln x < 1$, so $\ln(\ln x) < 0$ and a minus sign appears.` }),
        q("44c8361c-fff2-4865-a8f8-67cc2f001247", after(plot("sin |x| is unbroken but has a corner at 0", (x) => Math.sin(Math.abs(x)), [-4, 4], [-1.2, 1.4])), { trap: r`Continuous $f$ need not give continuous $f'$. In NDA practice, 38 in 100 chose that option.` }),
        challenge("156bca06-013d-4aa8-a4f6-fc393be77c80", after(plot("x² ln |x| is flat at 0", (x) => (x === 0 ? 0 : x * x * Math.log(Math.abs(x))), [-1.3, 1.3], [-0.4, 0.5], { dots: [[0, 0, ""]] })), { faster: r`$f'(0) = \lim h\ln|h| = 0$.` }),
      ],
      close: [
        wrong("A modulus always has a corner", r`$x|x|$ has a modulus, so it has no slope at 0.`, r`Its slope is $2|x|$, which is 0 at $x = 0$.`, plot("x|x| is smooth at 0", (x) => x * Math.abs(x), [-2, 2], [-3, 3], { dots: [[0, 0, ""]] })),
        recap("Corners can come where the inside is 0.", "Compare the two slopes.", "Open the bars using the sign near the point.", "A factor that is 0 there can smooth it."),
        ...homework("579831fb-6fd1-499d-9462-6a8a592cecd5", "d35f5911-e393-41eb-9442-f3d64565bd69", "8f6b4fac-c7ae-45f4-877f-db81ed3549d7", "9a992bd8-478c-427e-a627-1b745fdb97eb", "c6913446-ee5a-42a3-8d47-0b71faac0131", "aa15f5b4-4e99-4b18-bec1-7b25552c5ebd"),
      ],
    },
  ],
);
