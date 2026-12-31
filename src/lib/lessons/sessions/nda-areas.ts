import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Fn = (x: number) => number;
type Plan = {
  view: [number, number, number, number];
  g?: Fn;
  breaks?: number[];
  square?: boolean;
  across?: [number, string][];
  up?: [number, string][];
  upright?: number[];
  dots?: [number, number, string][];
};

/** The region between f and g (the axis when there is no g) from a to b. `view` is from, to, low, high. */
const region = (alt: string, f: Fn, a: number, b: number, p: Plan) =>
  graph(alt, {
    from: p.view[0],
    to: p.view[1],
    low: p.view[2],
    high: p.view[3],
    square: p.square,
    curves: [{ f, breaks: p.breaks }, ...(p.g ? [{ f: p.g }] : [])],
    areas: [{ f, g: p.g, from: a, to: b }],
    across: p.across,
    up: p.up,
    upright: p.upright,
    dots: p.dots,
  });
const { sin, sqrt, abs, exp, PI } = Math;
const half = PI / 2;
const up = sqrt;
const circle = (rad: number) => (x: number) => sqrt(Math.max(0, rad * rad - x * x));
const diamond = (x: number) => 1 - abs(x);
const bowtie = (x: number) => x * abs(x);
/** |x| + |y| = 1 as a region. */
const square1 = (alt: string) =>
  region(alt, diamond, -1, 1, { g: (x) => -diamond(x), view: [-1.5, 1.5, -1.3, 1.3], square: true, across: [[-1, "−1"], [1, "1"]], up: [[1, "1"], [-1, "−1"]] });

/** NDA Applications of Integration. From /notes/nda-maths/applications-of-integration and the past questions. */
export const NDA_AREAS = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Applications of Integration", slug: "nda-areas" },
  [
    {
      title: "Area under curves and between lines",
      goal: "Draw the region, then add the pieces as positive areas.",
      recall: [
        ask("Triangle", r`What is the area of a triangle with base 4 and height 2?`, "4.", undefined, region("Triangle under y = x over 2 from 0 to 4", (x) => x / 2, 0, 4, { view: [-0.5, 4.5, -0.5, 2.5], across: [[0, "0"], [4, "4"]], up: [[2, "2"]] })),
        ask("Where is it zero?", r`Where does $y = x^2 - 4$ cross the x-axis?`, r`At $x = -2$ and $2$.`, undefined, region("Parabola x squared minus 4", (x) => x * x - 4, -2, 2, { view: [-3, 3, -5, 4], across: [[-2, "−2"], [2, "2"]] })),
      ],
      basic: [
        ask("Try it", r`Find the area under $y = x$ from 0 to 3.`, r`$\frac12\cdot 3\cdot 3 = \frac92$.`, undefined, region("Line y = x from 0 to 3", (x) => x, 0, 3, { view: [-0.5, 3.5, -0.5, 3.5], across: [[0, "0"], [3, "3"]] })),
        idea("Area is never negative", r`A = \int_a^b |f(x)|\,dx`, ["Below the axis: take the size, not the minus.", "Cut where f changes sign.", "Symmetric figure: find one half and double."], region("Curve above and below the axis", sin, 0, 2 * PI, { view: [-0.3, 6.6, -1.5, 1.5], across: [[PI, "π"], [2 * PI, "2π"]] })),
        q("ed0fa5b5-0d6a-4c30-abdd-f1e8ef634246", region("sin squared from 0 to π/2", (x) => sin(x) ** 2, 0, half, { view: [-0.1, 1.8, -0.2, 1.25], across: [[0, "0"], [half, "π/2"]] }), { trap: "In NDA practice, 42 in 100 chose π/2. Use sin²x = (1 − cos 2x)/2." }),
        q("0fc65763-0a7e-42a2-9918-d1288538d535", region("e to the modulus x from minus 1 to 1", (x) => exp(abs(x)), -1, 1, { view: [-1.6, 1.6, -0.3, 3.2], across: [[-1, "−1"], [1, "1"]] }), { faster: r`The graph is even: $2\int_0^1 e^x\,dx$.` }),
        q("33199c28-b9ff-4864-8a51-136d8695fee7", region("x times modulus x from minus 1 to 1", bowtie, -1, 1, { view: [-1.4, 1.4, -1.3, 1.3], across: [[-1, "−1"], [1, "1"]] }), { trap: "One half alone gives 1/3. The area counts both halves." }),
      ],
      build: [
        idea("Regions made of lines", undefined, ["Draw the lines first.", "Mark the corner points.", "A square, rectangle or triangle needs no integral.", "Use base × height."], square1("The square with corners on both axes")),
        q("4b7514c9-2625-4c9e-b18f-28f611678308", region("Rectangle from minus 5 to 5 up to 8", () => 8, -5, 5, { view: [-7, 7, -1.5, 10], upright: [-5, 5], across: [[-5, "−5"], [5, "5"]], up: [[8, "8"]] }), { faster: "Width 10 times height 8." }),
        q("ac86c5c3-edae-4635-b108-df74b538fa3a", square1("Region inside modulus x plus modulus y equals 1"), { trap: "In NDA practice, 38 in 100 chose 2√2. The diagonals are 2 and 2, so the area is 2." }),
        q("895c1a5c-2a5d-4a4a-8323-b98d34774b7c", region("Triangle cut off by x = 2", (x) => x, 0, 2, { g: (x) => -x, view: [-0.5, 3, -2.6, 2.6], square: true, upright: [2], across: [[2, "2"]] }), { faster: "Base 4 (from y = −2 to 2), height 2." }),
      ],
      exam: [
        q("b3f4be3a-3a9b-40d6-8fc0-a8576ece9ee8", region("Rectangle of width 4k and height 2k", () => 1, -2, 2, { g: () => -1, view: [-3, 3, -1.8, 1.8], square: true, upright: [-2, 2], across: [[-2, "−2k"], [2, "2k"]], up: [[1, "k"], [-1, "−k"]] }), { trap: "Both sides are doubled: width 4k, height 2k." }),
        q("c9594818-6041-4973-b0fa-4faaab8f24b4", after(region("Region between y = x and y = mx up to x = 2", (x) => x, 0, 2, { g: (x) => -x / 2, view: [-0.5, 3, -1.6, 2.4], upright: [2], across: [[2, "2"]] })), { faster: r`It is a triangle: base $2(1-m)$ on $x = 2$, height 2. So $2(1-m) = 3$.` }),
        q("404ff658-c976-454e-9964-ba636c3de6a7", region("x times modulus x from minus 2 to 1", bowtie, -2, 1, { view: [-2.4, 1.5, -4.6, 1.8], across: [[-2, "−2"], [1, "1"]] })),
        challenge("6813121f-1e9b-4e18-819d-8fca9c08d4ab", after(region("The diamond 2 modulus x plus 3 modulus y at most 6", (x) => (6 - 2 * abs(x)) / 3, -3, 3, { g: (x) => -(6 - 2 * abs(x)) / 3, view: [-3.8, 3.8, -2.6, 2.6], square: true, across: [[-3, "−3"], [3, "3"]], up: [[2, "2"], [-2, "−2"]] })), { faster: "Diagonals 6 and 4: half their product." }),
      ],
      close: [
        wrong("Signed area", r`$\int_{-1}^{1} x|x|\,dx = 0$, so the area is 0`, r`Area adds both sizes: $\frac13 + \frac13 = \frac23$.`, region("Two equal loops", bowtie, -1, 1, { view: [-1.4, 1.4, -1.3, 1.3], across: [[-1, "−1"], [1, "1"]] })),
        recap("Draw first.", "Area is never negative.", "Cut at sign changes.", "Straight lines: use shapes."),
        ...homework("376041d8-7f83-4c45-8a51-e86f22ff1181", "68be1569-08ae-4225-8869-790cb5f0bc13", "367eedd0-930a-4a2a-9ebd-72ab289ed974", "94e27c7e-518e-430b-bc4c-da4a807d6e8c", "fdad3910-c0c2-4619-95b7-f8b744c21877", "1d1258dd-f0ee-4f63-8ec3-6aa39df5a7f9"),
      ],
    },
    {
      title: "Between two curves and circles",
      goal: "Find the meeting points, then integrate top minus bottom.",
      recall: [
        ask("Meet", r`Where do $y = x^2$ and $y = x$ meet?`, r`At $x = 0$ and $x = 1$.`, undefined, region("Line and parabola between 0 and 1", (x) => x, 0, 1, { g: (x) => x * x, view: [-0.3, 1.5, -0.2, 1.7], across: [[0, "0"], [1, "1"]] })),
        ask("Circle", r`What is the radius of $x^2 + y^2 = 16$?`, "4.", undefined, region("Half circle of radius 4", circle(4), -4, 4, { view: [-5, 5, -0.8, 5], square: true, across: [[-4, "−4"], [4, "4"]] })),
      ],
      basic: [
        ask("Try it", r`Which is bigger on $(0,1)$: $x$ or $x^2$?`, "x, so x is on top.", undefined, region("Line above parabola from 0 to 1", (x) => x, 0, 1, { g: (x) => x * x, view: [-0.3, 1.5, -0.2, 1.7], across: [[1, "1"]] })),
        idea("Top minus bottom", r`A = \int_a^b \big(y_{top} - y_{bottom}\big)\,dx`, ["Solve the two equations together.", "Those x values are the limits.", "Test one point to see which is on top."], region("Line above parabola", (x) => x, 0, 1, { g: (x) => x * x, view: [-0.3, 1.5, -0.2, 1.7], across: [[1, "1"]] })),
        q("5e4fbc15-7213-4f58-9c33-bef0c971c8ec", region("Between y = x and x cubed in the first quadrant", (x) => x, 0, 1, { g: (x) => x ** 3, view: [-0.3, 1.5, -0.2, 1.7], across: [[1, "1"]] })),
        q("52117f1f-4fd7-4c42-a534-8eb316a097db", after(graph("Parabola y = x squared and the V of 2 modulus x", { from: -3, to: 3, low: -0.5, high: 6, curves: [{ f: (x) => x * x }, { f: (x) => 2 * abs(x) }], dots: [[0, 0, ""], [2, 4, ""], [-2, 4, ""]] })), { trap: "Solve for x < 0 too. There is a meeting point on each side." }),
        q("8b7cd06e-9003-4a67-b80a-3e4b603a2ca5", region("Between y = 2x and x squared from 0 to 1", (x) => 2 * x, 0, 1, { g: (x) => x * x, view: [-0.3, 1.5, -0.3, 2.6], upright: [1], across: [[1, "1"]] })),
        q("8e8c7b25-264e-4009-beef-feebe47e3028", region("Between the upper parabola y = root 2x and the line y = x", (x) => up(2 * x), 0, 2, { g: (x) => x, view: [-0.3, 2.8, -0.3, 2.8], square: true, across: [[2, "2"]] }), { faster: r`Parabola against a line: take $\int_0^2\big(y - \frac{y^2}{2}\big)\,dy$.` }),
      ],
      build: [
        idea("Circle parts", r`\text{Sector} = \tfrac12 r^2\theta`, ["Use the circle formula, not integration.", "A segment is sector minus triangle.", r`Full circle $\pi r^2$, half circle $\frac{\pi r^2}{2}$.`], region("Quarter circle", circle(1), 0, 1, { view: [-0.2, 1.4, -0.2, 1.3], square: true, across: [[1, "1"]] })),
        q("96aa0ad6-66d5-482d-b97d-cfdc2940090a", region("Upper half circle of radius 4", circle(4), -4, 4, { view: [-5, 5, -0.8, 5], square: true, across: [[-4, "−4"], [4, "4"]] }), { trap: "y ≥ 0 keeps only the upper half." }),
        q("86569f6a-94a8-4ffb-bacd-3bdb35658119", region("Sector between y = x and the axis", (x) => (x < Math.SQRT1_2 ? x : circle(1)(x)), 0, 1, { view: [-0.2, 1.4, -0.2, 1.3], square: true, across: [[1, "1"]] }), { faster: r`The sector angle is $\frac{\pi}{4}$: $\frac12\cdot 1\cdot\frac{\pi}{4}$.` }),
        q("79f8aa7c-c843-4980-84a1-65e021ae91a9", region("Between the circle of radius π and sine", circle(PI), 0, PI, { g: sin, view: [-0.3, 3.8, -0.3, 3.4], square: true, across: [[PI, "π"]] }), { faster: r`Quarter circle $\frac{\pi^3}{4}$ minus the area under $\sin x$, which is 2.` }),
        q("e7be1834-ca37-49d0-a582-a88f07602b52", graph("The big piece of the circle below the line y = x", { from: -0.3, to: 2.6, low: -1.3, high: 1.3, square: true, curves: [{ f: (x) => circle(1)(x - 1) }, { f: (x) => -circle(1)(x - 1) }, { f: (x) => x }], areas: [{ f: (x) => Math.min(x, circle(1)(x - 1)), g: (x) => -circle(1)(x - 1), from: 0, to: 2 }], across: [[2, "2"]] }), { faster: r`Small piece $= \frac{\pi}{4} - \frac12$. Take it from $\pi$.` }),
      ],
      exam: [
        q("f80c2460-5c4e-4d39-a471-e3fef10a95e7", graph("The whole region between the two parabolas, above and below the axis", { from: -0.3, to: 2.9, low: -3, high: 3, curves: [{ f: (x) => up(3 * x) }, { f: (x) => -up(3 * x) }, { f: (x) => up(6 * (x - 1)) }, { f: (x) => -up(6 * (x - 1)) }], areas: [{ f: (x) => up(3 * x), g: (x) => up(Math.max(0, 6 * (x - 1))), from: 0, to: 2 }, { f: (x) => -up(3 * x), g: (x) => -up(Math.max(0, 6 * (x - 1))), from: 0, to: 2 }], across: [[1, "1"], [2, "2"]] }), { faster: r`Use $y$: $2\int_0^{\sqrt6}\big(1 - \frac{y^2}{6}\big)\,dy$.` }),
        q("34ad4a9c-54e8-470f-9505-56aea04ce5c0", region("Parabola y squared = k x cut by the line x = k", up, 0, 1, { g: (x) => -up(x), view: [-0.3, 1.8, -1.4, 1.4], upright: [1], across: [[1, "k"]] }), { faster: r`Area $= \frac43 k^2$, so $k^2 = 1$.` }),
        q("72c0c0cf-6ffd-4a8e-8c86-814d89c3ef58", region("Parabola cut at its latus rectum", (x) => up(12 * x), 0, 3, { g: (x) => -up(12 * x), view: [-0.6, 4.4, -7.5, 7.5], upright: [3], across: [[3, "k"]] }), { faster: r`Latus rectum area of $y^2 = 4kx$ is $\frac{8k^2}{3}$.` }),
        challenge("55a4f9e9-411b-45d7-bac2-09421a358138", region("Half disc joined to a parabola cap", (x) => (x < 0 ? circle(1)(x) : up(1 - x)), -1, 1, { g: (x) => -(x < 0 ? circle(1)(x) : up(1 - x)), view: [-1.5, 1.5, -1.3, 1.3], square: true, across: [[-1, "−1"], [1, "1"]] }), { faster: r`Left half disc $\frac{\pi}{2}$, plus $2\int_0^1\sqrt{1-x}\,dx = \frac43$.` }),
      ],
      close: [
        wrong("Order of curves", r`$\int_0^1 (x^3 - x)\,dx$ for the area`, r`On $(0,1)$, $x$ is on top: $\int_0^1 (x - x^3)\,dx = \frac14$.`, region("y = x above x cubed", (x) => x, 0, 1, { g: (x) => x ** 3, view: [-0.3, 1.5, -0.2, 1.7], across: [[1, "1"]] })),
        recap("Meeting points give the limits.", "Top minus bottom.", "For parabolas, integrating along y is often shorter.", "Circle parts come from formulas."),
        ...homework("3588a3ab-dd93-4d97-aa5a-a76952fffa68", "2ee0919a-4e3e-4771-b799-95f6679ba37b", "27919f19-0554-46c8-ba89-84eb6a1bfa06", "e9794157-ad02-475d-b49b-9e4c47f47b7e", "845c626f-4471-4e7e-abc8-d2e590dbaadf", "7867d137-64ff-49e2-a238-b559e2c427a5"),
      ],
    },
  ],
);
