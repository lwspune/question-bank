import { coords, dot, line, note, path, ring, seg, shape, slid } from "../coordinateFigures";
import { circle, figure, line as stroke, poly, words } from "../figures";
import { ball, cylinder, frustum, solids } from "../geometry";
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
const { sin, cos, sqrt, exp, log, PI } = Math;

/** A wall, the floor and a ladder with its foot `x` from the wall. */
const ladder = (alt: string, x: number, y: number, says: [floor: string, wall: string, long: string]) =>
  coords(alt, { x: [-x * 0.4, x * 1.4], y: [-y * 0.2, y * 1.2] },
    [seg([0, 0], [0, y * 1.12], { dashed: true }), seg([0, 0], [x * 1.35, 0], { dashed: true })],
    seg([x, 0], [0, y], { says: says[2] }),
    [note(x / 2, -y * 0.11, says[0]), note(-x * 0.2, y / 2, says[1])],
    note(x * 1.2, y * 0.08, "→"));

/** A wire cut in two: one piece becomes a square, the other a circle. */
const wire = (long: string, other: string) => figure("A wire cut into two pieces: one bent into a square, the other into a circle", 190,
  stroke([60, 30], [300, 30], { ink: 0 }),
  stroke([300, 30], [500, 30], { ink: 1 }),
  circle(300, 30, 7, { fill: 1 }),
  words(180, 58, long, { bold: true }),
  words(400, 58, other, { bold: true }),
  poly([[130, 85], [230, 85], [230, 185], [130, 185]], { fill: 0, step: 1 }),
  words(250, 135, "side x/4", { side: "start", step: 1 }),
  circle(420, 135, 48, { step: 2 }),
  stroke([420, 135], [468, 135], { dashed: true, step: 2 }),
  words(444, 118, "r", { bold: true, step: 2 }));

/** A sheet of paper with its printed part inside the margins. */
const poster = (alt: string, b: number, h: number, side: number, top: number, says: [across: string, up: string]) =>
  coords(alt, { x: [-2.2, b + 2.2], y: [-1.2, h + 0.4] },
    shape([[0, 0], [b, 0], [b, h], [0, h]], [says[0], says[1]], { bare: true }),
    shape([[side, top], [b - side, top], [b - side, h - top], [side, h - top]]),
    note(b / 2, h / 2, "print"));

/** An open square tank: no lid, so the inside corner shows. Not drawn to the answer's shape. */
const openTank = figure("An open tank with a square base, side x and height h, with no lid", 220,
  poly([[190, 70], [340, 70], [340, 190], [190, 190]], { fill: 0 }),
  poly([[340, 190], [405, 145], [405, 25], [340, 70]], { fill: 2 }),
  poly([[190, 70], [340, 70], [405, 25], [255, 25]]),
  stroke([255, 25], [255, 70]),
  words(265, 206, "x", { bold: true }),
  words(170, 130, "h", { bold: true }));

/** A can with no top: the rim is an empty oval. Not drawn to the answer's shape. */
const openCan = (() => {
  const oval = (y: number, from: number, to: number): [number, number][] =>
    Array.from({ length: 33 }, (_, i) => {
      const t = from + ((to - from) * i) / 32;
      return [280 + 80 * cos(t), y + 22 * sin(t)];
    });
  return figure("An open cylinder, radius r and height h, with no lid", 230,
    poly([...oval(40, PI, 0), ...oval(180, 0, PI)], { fill: 0 }),
    poly(oval(40, 0, 2 * PI)),
    stroke([280, 40], [360, 40], { dashed: true }),
    words(376, 40, "r", { bold: true }),
    words(178, 115, "h", { bold: true }));
})();

/** MHT-CET Maths, Applications of Derivative. From the notes chapter and the past questions. */
export const CET_MATHS_APPLICATIONS_OF_DERIVATIVE = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Applications of Derivative", slug: "cet-maths-applications-of-derivative" },
  [
    {
      title: "Tangents and normals",
      goal: "Find the slope at a point and write the tangent or the normal.",
      recall: [
        ask("Slope at a point", r`$y = x^2$. What is $\frac{dy}{dx}$ at $x = 3$?`, "6.", undefined, after(plot("The parabola y = x² with its tangent at x = 3", (x) => x * x, [-1, 5], [-2, 20], { tangents: [{ f: (x) => x * x, at: 3 }], dots: [[3, 9, ""]] }))),
        ask("A line", r`Write the line through $(1, 2)$ with slope 3.`, r`$y - 2 = 3(x - 1)$, so $y = 3x - 1$.`, undefined, after(coords("The line y = 3x − 1 through the point (1, 2)", { x: [-2, 4], y: [-2, 6] }, line(3, -1, -1), dot(1, 2, "(1, 2)")))),
      ],
      basic: [
        ask("Flat or steep", r`On $y = x^2$, where is the tangent flat?`, r`At $x = 0$, where $\frac{dy}{dx} = 2x = 0$.`, undefined, after(plot("The parabola y = x² with a flat tangent at 0", (x) => x * x, [-2, 2], [-1, 4], { tangents: [{ f: (x) => x * x, at: 0 }], dots: [[0, 0, ""]] }))),
        idea("Two lines at one point", r`y - y_1 = m(x - x_1),\qquad m = \frac{dy}{dx}\Big|_{(x_1,\,y_1)}`, ["Put the point in the derivative: that is m.", "The tangent has slope m.", "The normal is at right angles: slope −1/m."], graph("A curve with its tangent and normal at one point", { from: -1, to: 4, low: -1, high: 3.5, square: true, curves: [{ f: (x) => x * x / 2 }, { f: (x) => 1.5 - x, says: "normal" }], tangents: [{ f: (x) => x * x / 2, at: 1, says: "tangent" }], dots: [[1, 0.5, ""]] })),
        q("b57f5e52-5de8-4c7d-8ca8-17a8fc388118", after(plot("The cubic and its tangent at x = 1", (x) => 3 * x ** 3 - 3 * x * x + x, [-0.4, 1.8], [-1.5, 5], { tangents: [{ f: (x) => 3 * x ** 3 - 3 * x * x + x, at: 1 }], dots: [[1, 1, "(1, 1)"]] })), { faster: r`The line must pass through $(1, 1)$ with slope 4. Only $4x - y - 3 = 0$ does.` }),
        q("3b77fa37-1165-4621-af11-d4343be2ef45", after(plot("The parabola 3x² − 9x + 8 with a flat tangent at its lowest point", (x) => 3 * x * x - 9 * x + 8, [0, 3], [0, 8], { tangents: [{ f: (x) => 3 * x * x - 9 * x + 8, at: 1.5 }], dots: [[1.5, 1.25, ""]], across: [[1.5, "3/2"]] })), { faster: r`On a parabola the flat tangent is at the vertex: $x = -\frac{b}{2a} = \frac32$.` }),
        q("d5988101-28fe-428f-8460-04d619a82392", after(plot("y = 1 − e^(x/3) crossing the y-axis at the origin, with its tangent", (x) => 1 - exp(x / 3), [-3, 3], [-2, 1], { tangents: [{ f: (x) => 1 - exp(x / 3), at: 0 }], dots: [[0, 0, ""]] }))),
        q("a14ef621-9fe9-49bd-8c41-1e92c04fec0e", after(coords("The parabola opening to the left with an upright tangent at (1, 1/2)", { x: [-3, 3], y: [-1, 2] }, path((y) => [(1 + 4 * y - 4 * y * y) / 2, y], -0.9, 1.9), seg([1, -0.8], [1, 1.8], { dashed: true }), dot(1, 0.5, "(1, 1/2)"))), { trap: r`Parallel to the Y-axis means $\frac{dx}{dy} = 0$, not $\frac{dy}{dx} = 0$.` }),
      ],
      build: [
        idea("Read the words", undefined, ["Parallel to a line: same slope as the line.", "Parallel to the x-axis: slope 0.", "Parallel to the y-axis: dx/dy = 0.", "Crosses an axis: put y = 0 or x = 0 first."], coords("A circle with a flat tangent at the top and an upright one at the side", { x: [-3, 3], y: [-2.4, 2.6] }, ring(0, 0, 2), seg([-1.5, 2], [1.5, 2], { says: "slope 0" }), seg([2, -1.5], [2, 1.5]), [dot(0, 2), dot(2, 0)])),
        q("7dbc487b-104b-44bb-83f4-94c473901369", after(plot("(2 − x)/(1 + x²) crossing the x-axis at 2, with its tangent", (x) => (2 - x) / (1 + x * x), [-1, 4], [-0.5, 2.5], { tangents: [{ f: (x) => (2 - x) / (1 + x * x), at: 2 }], dots: [[2, 0, ""]], across: [[2, "2"]] }))),
        q("204cced0-97dd-4e2f-82f4-22eff11ebd5d", after(plot("The cubic with two tangents parallel to y = x", (x) => x ** 3 - 3 * x * x + x - 2, [-1, 3], [-6, 2], { tangents: [{ f: (x) => x ** 3 - 3 * x * x + x - 2, at: 0 }, { f: (x) => x ** 3 - 3 * x * x + x - 2, at: 2 }], dots: [[0, -2, ""], [2, -4, ""]], across: [[2, "2"]] })), { faster: r`Only the sum is asked: $3x^2 - 6x = 0$, sum of roots is 2.` }),
        q("9e07dc78-4fbd-4a3b-99c1-1edfe54a947a", after(plot("y = x log x with the normal drawn at x = e⁻²", (x) => x * log(x), [0.001, 1.5], [-0.5, 0.65], { curves: [{ f: (x) => x * log(x) }, { f: (x) => x - exp(-2) - 2 * exp(-2), dashed: true }], dots: [[exp(-2), -2 * exp(-2), ""]], square: true })), { trap: r`The line has slope 1. That is the normal's slope, so the tangent's slope is $-1$.` }),
      ],
      exam: [
        idea("Curves with a parameter", r`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`, ["Put t in x and y: that is the point.", "Put t in dy/dx: that is the slope.", "Then write the tangent or the normal."], coords("The curve x = cos³t, y = sin³t with its tangent at t = π/4", { x: [-1.6, 1.6], y: [-1.15, 1.15] }, path((t) => [cos(t) ** 3, sin(t) ** 3], 0, 2 * PI), line(1, 1, -Math.SQRT1_2), dot(Math.SQRT1_2 / 2, Math.SQRT1_2 / 2))),
        q("d699b8c3-7d41-4358-a139-e814eb5d7878", { faster: r`The point is $\left(\frac{a}{2\sqrt2}, \frac{a}{2\sqrt2}\right)$. It gives $x + y = \frac{a}{\sqrt2}$.` }),
        q("37e57303-1afe-418b-a98f-a3f26dc9fa8b", after(coords("The point (2, 7/2) on the curve with its normal", { x: [-2, 8], y: [0, 5] }, path((t) => [sqrt(t), t - 1 / sqrt(t)], 1, 6), line(4, 17, -67.5), dot(2, 3.5))), { trap: r`The slope $\frac{17}{4}$ is the tangent's. The normal has $-\frac{4}{17}$.` }),
        challenge("6382f055-0fd4-47c4-a52b-4adce1f17ee3", after(plot("y = sin x with a tangent from the origin touching near x = 4.5", sin, [0, 6], [-1.4, 1.4], { curves: [{ f: sin }, { f: (x) => cos(4.4934) * x, dashed: true }], dots: [[4.4934, sin(4.4934), ""]] })), { faster: r`Contact: $y = \sin x$ and $\frac yx = \cos x$. Square and add.` }),
      ],
      close: [
        wrong("Normal or tangent?", r`Using $\frac{dy}{dx}$ as the slope of the normal.`, r`The normal's slope is $-1 \div \frac{dy}{dx}$.`, coords("A circle: the normal runs along the radius, the tangent is at right angles to it", { x: [-4, 4], y: [-2.6, 2.6] }, ring(0, 0, 2), line(1, -1, 0, { says: "normal" }), line(1, 1, -2 * Math.SQRT2, { says: "tangent" }), dot(Math.SQRT2, Math.SQRT2))),
        recap("Point first, then the slope there.", "Normal: slope is −1 over the tangent's.", "Vertical tangent: dx/dy = 0.", "Parametric: divide dy/dt by dx/dt."),
        ...homework("c3c85cbe-c378-4155-98ff-ca4a43f3c4c7", "ffafe368-a053-4558-855c-fcc52e7abbd2", "621485c1-b7af-4ad4-a156-b6eb425f8414", "7af32783-2645-4305-9d3d-197f496e7df9", "c9b9ce85-1b21-4585-88f4-3e9a762eb464", "dedb8b55-98df-4c47-aba4-0c4cfd5501a2"),
      ],
    },
    {
      title: "Curves that touch and cut",
      goal: "Find constants from a tangent, use intercepts, and find the angle between two curves.",
      recall: [
        ask("Right angle", r`A line has slope 2. What slope is at right angles to it?`, r`$-\frac12$.`, undefined, after(coords("Two lines at right angles with slopes 2 and −1/2", { x: [-4, 4], y: [-2.5, 2.5] }, line(2, -1, 0, { says: "2" }), line(1, 2, 0, { says: "−1/2" })))),
        ask("Intercepts", r`Where does $2x + y = 4$ cut the two axes?`, "At (2, 0) and (0, 4).", undefined, after(coords("The line 2x + y = 4 cutting the axes", { x: [-1, 5], y: [-1, 5] }, line(2, 1, -4), [dot(2, 0, "2"), dot(0, 4, "4")]))),
      ],
      basic: [
        ask("Touch", r`The line $y = 2x - 1$ touches $y = x^2$. At which point?`, r`At $(1, 1)$: both have height 1 and slope 2.`, undefined, after(plot("The line y = 2x − 1 touching y = x² at (1, 1)", (x) => x * x, [-1, 3], [-2, 7], { tangents: [{ f: (x) => x * x, at: 1 }], dots: [[1, 1, ""]] }))),
        idea("A line touches a curve", r`\text{at the point: same } y \text{ and same slope}`, ["The point is on the curve: one equation.", "The slope there equals the line's: one more.", "Solve the two for the constants."], graph("A line touching a curve at one point", { from: 0, to: 3.5, low: -1, high: 7, curves: [{ f: (x) => sqrt(2 * x ** 3 - 7) }], tangents: [{ f: (x) => sqrt(2 * x ** 3 - 7), at: 2 }], dots: [[2, 3, ""]] })),
        q("9979db3e-6f27-4797-ad33-ae9f2e0010b6", after(plot("y² = 2x³ − 7 touched by y = 4x − 5 at (2, 3)", (x) => sqrt(2 * x ** 3 - 7), [0, 3], [-1, 6], { curves: [{ f: (x) => sqrt(2 * x ** 3 - 7) }, { f: (x) => 4 * x - 5 }], dots: [[2, 3, "(2, 3)"]] })), { trap: r`Do not forget: $(2, 3)$ must satisfy the curve too. It gives $q$.` }),
        q("8aceb9c7-6fc8-4383-b735-5129e2a7f9a8", after(coords("The tangent y = 2x + 1 cutting off a triangle with the axes", { x: [-1.5, 1], y: [-0.4, 2.2] }, path((x) => [x, exp(2 * x)], -1.5, 0.4), shape([[-0.5, 0], [0, 0], [0, 1]]), line(2, -1, 1), dot(-0.5, 0, "A"), dot(0, 1, "B"))), { trap: r`Forget the $\frac12$ and you get $\frac12$, option B. A triangle is half of base times height.` }),
        q("b22f2bd7-402e-419c-9504-bc05532d6a87", after(coords("The curve √x + √y = 2 with a tangent cutting both axes", { x: [-0.5, 5.5], y: [-0.5, 4.5] }, path((t) => [4 * cos(t) ** 4, 4 * sin(t) ** 4], 0, PI / 2), line(1, 1, -2), dot(1, 1))), { faster: r`Take the point $x = y = \frac a4$. The tangent is $x + y = \frac a2$, and the sum is $a$.` }),
        q("bc5fd9b8-e244-41d3-86bc-0facfa941e1a", after(coords("The hyperbola xy = 1 with a normal at (1, 1) rising to the right", { x: [-4, 4], y: [-2.5, 2.5] }, [path((x) => [x, 1 / x], 0.2, 4), path((x) => [x, 1 / x], -4, -0.2)], line(1, -1, 0, { says: "normal" }), dot(1, 1))), { faster: r`Slope of a normal to $xy = 1$ is $x^2 > 0$. So $\alpha$ and $b$ have opposite signs.` }),
      ],
      build: [
        idea("Angle between two curves", r`\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1m_2}\right|`, ["Solve the two curves: get the meeting point.", "Find each slope at that point.", "θ is the angle between the two tangents."], graph("Two parabolas y = x² and y = 2 − x² with their tangents at (1, 1)", { from: -2.2, to: 2.2, low: -1, high: 3, square: true, curves: [{ f: (x) => x * x }, { f: (x) => 2 - x * x }], tangents: [{ f: (x) => x * x, at: 1 }, { f: (x) => 2 - x * x, at: 1 }], dots: [[1, 1, "θ"]] })),
        q("8e3a1599-2ba9-4adf-a342-396f55a58305", after(graph("y = 10 − x² and y = 2 + x² meeting at (2, 6)", { from: -3.4, to: 3.4, low: 0, high: 11, curves: [{ f: (x) => 10 - x * x }, { f: (x) => 2 + x * x }], tangents: [{ f: (x) => 10 - x * x, at: 2 }, { f: (x) => 2 + x * x, at: 2 }], dots: [[2, 6, "(2, 6)"]] }))),
        q("def98e90-b80b-466c-a4bd-7fec6fc538d6", after(graph("xy = 6 and x²y = 12 meeting at (2, 3)", { from: 1, to: 4, low: 0, high: 7, curves: [{ f: (x) => 6 / x }, { f: (x) => 12 / (x * x) }], dots: [[2, 3, "(2, 3)"]] })), { trap: r`Both slopes are negative, so $m_1 m_2 = +\frac92$. Turn the fraction upside down and you get $\frac{11}{3}$, option B.` }),
      ],
      exam: [
        idea("Cut at right angles", r`m_1\, m_2 = -1`, ["Write both slopes at the shared point.", "Put their product equal to −1.", "Use a curve equation to remove x and y."], coords("A circle and a line through its centre cutting at right angles", { x: [-4, 4], y: [-2.4, 2.4] }, ring(0, 0, 2), line(1, -1, 0), seg([0.714, 2.114], [2.114, 0.714], { dashed: true }), dot(Math.SQRT2, Math.SQRT2))),
        q("c212f54b-7919-4d31-8e9f-7b44fbd8fc7e", after(coords("The parabola y² = 6x and the ellipse 9x² + 4.5y² = 16 cutting at right angles", { x: [-2, 2.6], y: [-2.1, 2.1] }, path((y) => [y * y / 6, y], -2.1, 2.1), path((t) => [(4 / 3) * cos(t), sqrt(32 / 9) * sin(t)], 0, 2 * PI))), { faster: r`$m_1 m_2 = \frac3y \cdot \frac{-9x}{by} = \frac{-9}{2b}$, since $y^2 = 6x$.` }),
        challenge("62662f19-c6b2-4fe4-a48d-13f02c63e385", after(plot("The tangent to 2y³ = x³ + 30x² at (30, 30)", (x) => Math.cbrt((x ** 3 + 30 * x * x) / 2), [-10, 45], [-5, 45], { tangents: [{ f: (x) => Math.cbrt((x ** 3 + 30 * x * x) / 2), at: 30 }], dots: [[30, 30, "(a, a)"]] }))),
      ],
      close: [
        wrong("Only the slope", r`Matching only the slope to find the constants.`, "The point must lie on the curve and on the line.", plot("Two lines of the same slope, only one touching the curve", (x) => x * x, [-1, 3], [-2, 7], { curves: [{ f: (x) => x * x }, { f: (x) => 2 * x - 1 }, { f: (x) => 2 * x + 1.5, dashed: true }], dots: [[1, 1, ""]] })),
        recap("Touching: same point and same slope.", "Normal to xy = 1: positive slope.", "Angle: slopes at the meeting point.", "Right angles: product of slopes is −1."),
        ...homework("41f6247c-4640-4174-aee2-f1ce0c937ba1", "79b0e54d-0154-439f-832c-ee63651787b0", "a9401661-e48b-4669-89ba-8428859f34a1", "159e54f6-e7dc-4229-87c4-302371ddd718", "5310adcd-2bbd-4318-a1a5-e4712637f85f"),
      ],
    },
    {
      title: "Rates of change",
      goal: "Link two changing quantities by one equation and differentiate it with respect to time.",
      recall: [
        ask("Volume and surface", r`Write $V$ and $S$ of a sphere of radius $r$.`, r`$V = \frac43\pi r^3$ and $S = 4\pi r^2$.`, undefined, solids(ball(3, ["r"]))),
        ask("Chain rule", r`$A = x^2$ and $x$ grows at 2 cm/s. Find $\frac{dA}{dt}$ at $x = 5$.`, r`$2x\frac{dx}{dt} = 20\text{ cm}^2/\text{s}$.`, undefined, after(coords("A square of side x growing a little on two sides", { x: [0, 7], y: [0, 7] }, shape([[0, 0], [5, 0], [5, 5], [0, 5]], ["x"]), [seg([5.6, 0], [5.6, 5.6], { dashed: true }), seg([0, 5.6], [5.6, 5.6], { dashed: true })]))),
      ],
      basic: [
        ask("A growing circle", r`A circle's radius grows at 1 cm/s. How fast does its area grow when $r = 3$?`, r`$2\pi r \times 1 = 6\pi \text{ cm}^2/\text{s}$.`, undefined, coords("A circle of radius 3 and a slightly larger one", { x: [-5, 5], y: [-4, 4] }, ring(0, 0, 3), ring(0, 0, 3.6, { dashed: true }), seg([0, 0], [3, 0], { says: "3" }))),
        idea("Four lines every time", r`\frac{dV}{dt} = \frac{dV}{dr}\cdot\frac{dr}{dt}`, ["Write one equation linking the quantities.", "Differentiate with respect to t.", "Only then put the numbers in.", "A falling quantity has a minus rate."], coords("Circles growing one after another from one centre", { x: [-4, 4], y: [-3.2, 3.2] }, ring(0, 0, 1), ring(0, 0, 2), ring(0, 0, 3), seg([0, 0], [3, 0], { says: "r" }))),
        q("7bd13617-980c-4de1-8df6-600f5b995934", after(coords("A circular wave of radius 5 on a lake", { x: [-7, 7], y: [-6.2, 6.2] }, ring(0, 0, 3, { dashed: true }), ring(0, 0, 5), seg([0, 0], [5, 0], { says: "5" }))), { faster: r`$\frac{dA}{dt}$ = circumference × speed $= 10\pi \times 7$.` }),
        q("c79b7f4c-21e8-4fec-ad08-3ad368b737c3", solids(ball(5, ["5"])), { faster: r`$\frac{dV}{dt}$ = surface × $\frac{dr}{dt}$.` }),
        q("52533a49-f9af-4495-91db-b7232914d84a", after(plot("V against S for a sphere, with its tangent at radius 5", (k) => (k * sqrt(k)) / 6, [0, 150], [-20, 320], { tangents: [{ f: (k) => (k * sqrt(k)) / 6, at: 100 }], dots: [[100, 1000 / 6, ""]] })), { faster: r`For a sphere $\frac{dV}{dS} = \frac r2$.` }),
      ],
      build: [
        q("2bbbbad9-f526-43c7-a082-94fbb0d08ecd", coords("A balloon growing: a circle of radius r and a larger one", { x: [-5, 5], y: [-4, 4] }, ring(0, 0, 2.6), slid([0, 0], ring(0, 0, 3.4, { dashed: true })), seg([0, 0], [2.6, 0], { says: "r" })), { faster: r`$\frac{dV}{dS} = \frac r2$, so $\frac{10}{5} = \frac r2$.` }),
        q("48710658-7e42-49e1-9cba-9de7aaf240c8", coords("A melting snowball: radius 2, shrinking inside", { x: [-4, 4], y: [-2.8, 2.8] }, ring(0, 0, 2), seg([0, 0], [2, 0], { says: "2" }), [ring(0, 0, 1.4, { dashed: true })]), { trap: "Melting: the volume rate is −8, so the radius is decreasing." }),
        idea("Water in a cone", r`\frac{r}{h} = \text{constant}`, ["The water forms a small cone of the same shape.", "Write r in terms of h first.", "Then V has only h in it."], solids(frustum(0, 5, 10, ["", "5", "10"]), frustum(0, 3, 6, ["", "r", "h"]))),
        q("652d5242-7184-47c6-ab84-8c93ccffcf9b", solids(frustum(0, 5, 10, ["", "5", "10"])), { faster: r`$\frac{dV}{dt}$ = water surface area × $\frac{dh}{dt}$: $5 = 25\pi\,h'$.` }),
      ],
      exam: [
        idea("Ladders and right triangles", r`x^2 + y^2 = L^2 \;\Rightarrow\; x\,\frac{dx}{dt} + y\,\frac{dy}{dt} = 0`, ["The length L stays the same.", "One end goes out, the other comes down.", "For an angle, use sin θ = y/L."], coords("A ladder sliding: the foot moves out and the top comes down", { x: [-1, 7], y: [-0.5, 5] }, [seg([0, 0], [0, 4.8], { dashed: true }), seg([0, 0], [6, 0], { dashed: true })], seg([3, 0], [0, 4]), slid([-1, 0], seg([4, 0], [0, 3])))),
        q("9148edb2-f5e5-4a98-9efc-ecc58a4204a9", ladder("A 17 m ladder with its foot 8 m from the wall", 8, 15, ["8", "y", "17"])),
        q("adc7743f-8cdf-4ff8-9d77-48d8c88716f7", ladder("A 5 m ladder with its foot 4 m from the wall", 4, 3, ["4", "3", "5"]), { trap: r`10 cm/s is $0.1$ m/s. Keep one unit.`, faster: r`$\frac{d\theta}{dt} = \frac{y'}{x} = \frac{-0.1}{4}$. So it decreases at $0.025$ (no minus in the answer).` }),
        q("a685cf74-52c3-4cb7-a325-ad162b6a0272", after(plot("The height 128t − 16t² rising and falling back to the ground", (t) => 128 * t - 16 * t * t, [0, 9], [-20, 280], { dots: [[8, 0, ""]], across: [[4, "4"], [8, "8"]] })), { trap: "At the ground the height is 0, not the velocity. The particle is falling, so v is negative." }),
        challenge("23870737-f905-459a-a0d6-0d617dd7b246", after(coords("An iron ball of radius 10 inside ice 5 thick", { x: [-24, 24], y: [-16, 16] }, ring(0, 0, 10), ring(0, 0, 15, { dashed: true }), seg([0, 0], [10, 0]), seg([-15, 0], [-10, 0], { says: "5" }), note(5, 3, "10"))), { faster: r`Ice lost per minute = outer surface × fall in thickness: $50 = 4\pi(15)^2 h'$.` }),
      ],
      close: [
        wrong("Numbers too early", r`Putting $r = 5$ into $V$ and then differentiating.`, "Differentiate first. Put the numbers in after.", solids(ball(2, ["r"]), ball(3, ["R"]))),
        recap("One equation, then d/dt.", "Numbers only after differentiating.", "Same shape cone: r in terms of h.", "Falling or melting: the rate is negative."),
        ...homework("1fdae8bb-6f3a-49d5-a27e-e1248a16f035", "cd18cc02-9866-459b-8111-b46350fae802", "eeb253c7-7f2d-44ab-98a9-813970445782", "544a54e1-7488-46d6-90c5-03500c7e02c9", "db1a6175-ca48-4610-8aa7-97a5f97a76ae", "bb779515-01c1-4127-a53f-5c62d3390e6b", "08fa163c-6e7e-43c5-955d-bb250a3b86ce", "f13c4b6c-01f9-4920-9fdb-4b09d6bfff87", "af76f3ef-101f-4f8f-90a4-79e71c4cbe84"),
      ],
    },
    {
      title: "Small changes and mean value theorems",
      goal: "Estimate a value from a nearby easy one, and use Rolle's and Lagrange's theorems.",
      recall: [
        ask("Easy neighbour", r`Which easy number is near 63 for a cube root? Near 3.978 for a square root?`, "64, and 4."),
        ask("Radians", r`$1^\circ = 0.0175$ rad. Write $30'$ in radians.`, "0.00875 rad.", r`$30' = 0.5^\circ$.`),
      ],
      basic: [
        ask("A guess", r`About how much is $\sqrt{4.04}$? $\sqrt4 = 2$.`, r`About 2.01.`, r`Slope of $\sqrt x$ at 4 is $\frac14$, and $0.04 \times \frac14 = 0.01$.`, after(plot("The square root curve near 4", sqrt, [0, 8], [0, 3.4], { dots: [[4, 2, ""]], across: [[4, "4"]], up: [[2, "2"]] }))),
        idea("Go along the tangent", r`f(a+h) \approx f(a) + h\,f'(a)`, ["Pick a where f(a) is exact.", "h is the small step, with its sign.", "Angles: h must be in radians."], graph("The tangent at a stays close to the curve just after a", { from: 0, to: 6, low: 0, high: 3.4, curves: [{ f: sqrt }], tangents: [{ f: sqrt, at: 2 }], dots: [[2, sqrt(2), ""]], across: [[2, "a"], [3, "a + h"]], upright: [3] })),
        q("f831607d-ab28-4394-9749-f8efa7c66c1e", after(graph("The cube root curve and its tangent at 64", { from: 40, to: 80, low: 3.4, high: 4.4, curves: [{ f: Math.cbrt }], tangents: [{ f: Math.cbrt, at: 64 }], dots: [[64, 4, "64"]] })), { trap: r`63 is below 64, so $h = -1$. The answer is less than 4.`, faster: r`It must be a little under 4: $4 - \frac{1}{48}$.` }),
        q("a5670ff8-8382-4928-8c6f-71795fef5317", after(plot("cos x falls just after 30 degrees", (d) => cos((d * PI) / 180), [0, 60], [0.4, 1.1], { tangents: [{ f: (d) => cos((d * PI) / 180), at: 30 }], dots: [[30, cos(PI / 6), "30°"]] })), { faster: r`cos falls after $30^\circ$, so the value is just below 0.8660. Only one option is close.` }),
        idea("Rolle's theorem", r`f(a) = f(b) \;\Rightarrow\; f'(c) = 0 \text{ for some } c \text{ in } (a, b)`, ["f continuous on [a, b], differentiable inside.", "Same height at both ends.", "So the tangent is flat somewhere between."], graph("A curve with equal heights at both ends and a flat tangent between", { from: 0, to: 5, low: 0, high: 4, curves: [{ f: (x) => 1 + 0.5 * (x - 1) * (4 - x) }], tangents: [{ f: (x) => 1 + 0.5 * (x - 1) * (4 - x), at: 2.5 }], dots: [[1, 1, "a"], [4, 1, "b"], [2.5, 2.125, ""]] })),
        q("4ee3bf61-22fe-45e5-90f8-070b327e7561", after(plot("x² − 4x + 10 has equal heights at 0 and 4 and a flat tangent at 2", (x) => x * x - 4 * x + 10, [-1, 5], [0, 16], { tangents: [{ f: (x) => x * x - 4 * x + 10, at: 2 }], dots: [[0, 10, ""], [4, 10, ""], [2, 6, ""]], across: [[2, "2"], [4, "4"]] }))),
      ],
      build: [
        q("91a2aa8c-fe83-4a85-a7cf-777df7fa886c", after(plot("x(x + 3)e^(−x/2) is 0 at −3 and 0, with its lowest point at −2", (x) => x * (x + 3) * exp(-x / 2), [-3.5, 1], [-8, 4], { tangents: [{ f: (x) => x * (x + 3) * exp(-x / 2), at: -2 }], across: [[-3.3, "−3"], [-2, "−2"]] })), { faster: r`$c$ must be inside $(-3, 0)$: try $-2$ and $-1$ in $x^2 - x - 6 = 0$.` }),
        q("aee2ee7b-e28c-4309-a65d-6566ca7d9d8b", after(plot("x³ − 5x² + 8x has equal heights at 1 and 2", (x) => x ** 3 - 5 * x * x + 8 * x, [0.4, 2.6], [2, 5], { tangents: [{ f: (x) => x ** 3 - 5 * x * x + 8 * x, at: 4 / 3 }], dots: [[1, 4, ""], [2, 4, ""]], across: [[1, "1"], [2, "2"]] })), { faster: r`Check the options in $f(1) = f(2)$: $3a + b = -7$. Only $(-5, 8)$ fits.` }),
        q("5c9d0e75-5cb6-49b0-8c99-fd848dcbd1ca", after(plot("(√2/π)x² − √2 x + sin x is 0 at 0 and at π", (x) => (Math.SQRT2 / PI) * x * x - Math.SQRT2 * x + sin(x), [-0.3, 3.5], [-0.5, 0.5], { across: [[PI, "π"]], dots: [[0, 0, ""], [PI, 0, ""]] })), { trap: r`Two conditions: $f(0) = f(\pi)$ and $f'\left(\frac\pi4\right) = 0$. Use both.` }),
        idea("Lagrange's theorem", r`f'(c) = \frac{f(b) - f(a)}{b - a}`, ["No need for equal ends.", "Some tangent is parallel to the chord.", "It also bounds f(b) when f′ is bounded."], graph("A chord and a tangent parallel to it", { from: 0, to: 5, low: 0, high: 4, curves: [{ f: (x) => sqrt(3 * x) }, { f: (x) => 0.75 + 0.75 * x, dashed: true }], dots: [[1, sqrt(3), "a"], [3, 3, "b"]], tangents: [{ f: (x) => sqrt(3 * x), at: 1.866 }] })),
      ],
      exam: [
        q("ae34d84f-eed4-447e-bbc2-e48e1fa16d85", after(coords("The quarter circle from x = 1 to 5 with its chord", { x: [-1, 7], y: [-0.6, 5.4] }, path((x) => [x, sqrt(25 - x * x)], 1, 5), seg([1, sqrt(24)], [5, 0], { dashed: true }), [dot(1, sqrt(24), "x = 1"), dot(5, 0, "x = 5")], dot(sqrt(15), sqrt(10), "c"))), { faster: r`5 and 1 are not inside $(1, 5)$. Need $f'(c)^2 = \frac32$: $\sqrt{10}$ gives $\frac23$, $\sqrt{15}$ gives $\frac32$.` }),
        q("a0a903d7-b309-4ca4-a198-2089854bc473", after(plot("(x − 1)(x − 2)(x − 3) with the chord from 0 to 4", (x) => (x - 1) * (x - 2) * (x - 3), [-0.2, 4.2], [-7, 8], { curves: [{ f: (x) => (x - 1) * (x - 2) * (x - 3) }, { f: (x) => 3 * x - 6, dashed: true }], dots: [[0, -6, ""], [4, 6, ""]] })), { trap: r`LMVT uses the chord slope $\frac{f(4) - f(0)}{4} = 3$, not $f'(c) = 0$.` }),
        q("3838b34a-77c6-4bb7-9398-1cacff91cb16", after(plot("From (1, 4) the fastest rise has slope 5 and reaches 24 at x = 5", (x) => 5 * x - 1, [0, 6], [0, 30], { curves: [{ f: (x) => 5 * x - 1 }, { f: (x) => (x < 1 ? NaN : 4 + 3 * (x - 1) + 1.2 * sin((PI * (x - 1)) / 2)), dashed: true }], dots: [[1, 4, ""], [5, 24, "24"]], across: [[1, "1"], [5, "5"]], up: [[4, "4"]] })), { faster: r`Most: $f(1) + 5 \times (5 - 1) = 24$.` }),
        challenge("f6deb447-96b3-4bb4-8b24-0c21d0fac596", { trap: r`First find $a$ from $f(3) = f(4)$. It gives $a = 12$.` }),
      ],
      close: [
        wrong("Degrees in the formula", r`$\cos 30^\circ 30' \approx \cos 30^\circ - 0.5 \times \sin 30^\circ$`, "Use h = 0.00875 radian, not 0.5.", plot("cos x falls slowly: half a degree changes it very little", (d) => cos((d * PI) / 180), [0, 90], [0, 1.2], { dots: [[30, cos(PI / 6), "30°"]] })),
        recap("Estimate: f(a) + h f′(a).", "Rolle: equal ends give a flat tangent.", "LMVT: tangent parallel to the chord.", "f′ ≤ 5 gives f(b) ≤ f(a) + 5(b − a)."),
        ...homework("bc096b50-bfd1-4315-959b-82f55eb185dd", "c905d00b-f3d5-4f5a-a4cb-04ba18e65576", "45310a80-4dea-4954-9638-e42a4e93d5e9", "cac25b77-6b38-4cfb-bf63-2d65d38c76bb", "d21620c8-71a7-4df5-b250-076d411b1933", "be71e00f-5be4-4866-b231-8bf73a0ecfc1"),
      ],
    },
    {
      title: "Increasing and decreasing",
      goal: "Use the sign of the derivative to find where a function rises or falls.",
      recall: [
        ask("Sign of a product", r`For which $x$ is $(x-1)(x-2) < 0$?`, r`$1 < x < 2$.`, undefined, after(plot("(x − 1)(x − 2) is below the axis between 1 and 2", (x) => (x - 1) * (x - 2), [0, 3], [-0.5, 2], { across: [[1, "1"], [2, "2"]] }))),
        ask("Never negative", r`Can $e^{-x}$ ever be negative?`, "No. It is always positive.", undefined, plot("e^(−x) stays above the axis", (x) => exp(-x), [-1.5, 3], [-0.5, 4.5])),
      ],
      basic: [
        ask("Up or down", r`Is $f(x) = x^2 - 4x$ rising or falling at $x = 1$?`, r`Falling: $f'(1) = -2 < 0$.`, undefined, after(plot("x² − 4x is falling at x = 1", (x) => x * x - 4 * x, [-1, 5], [-5, 5], { tangents: [{ f: (x) => x * x - 4 * x, at: 1 }], dots: [[1, -3, ""]], across: [[1, "1"]] }))),
        idea("The sign of f′", r`f'(x) > 0 \Rightarrow \text{rising},\qquad f'(x) < 0 \Rightarrow \text{falling}`, ["Find f′ and factorise it.", "Mark the roots on a line.", "Read the sign in each part."], graph("A cubic that rises, falls and rises again", { from: -1, to: 4, low: -1, high: 5, curves: [{ f: (x) => x ** 3 - 4.5 * x * x + 6 * x }], tangents: [{ f: (x) => x ** 3 - 4.5 * x * x + 6 * x, at: 1 }, { f: (x) => x ** 3 - 4.5 * x * x + 6 * x, at: 2 }], across: [[1, "a"], [2, "b"]] })),
        q("daadb95c-75b7-4de4-bdc9-d58827bcde05", after(plot("2x³ − 9x² + 12x + 2 falls only between 1 and 2", (x) => 2 * x ** 3 - 9 * x * x + 12 * x + 2, [0, 3], [0, 12], { dots: [[1, 7, ""], [2, 6, ""]], across: [[1, "1"], [2, "2"]] }))),
        q("29f2e96d-dafe-4503-9de3-ba941b06dfae", after(plot("x³ + 6x² − 36x + 7 rises before −6 and after 2", (x) => x ** 3 + 6 * x * x - 36 * x + 7, [-9, 5], [-60, 240], { dots: [[-6, 223, "−6"], [2, -33, "2"]] })), { faster: r`$f'$ is an upward parabola: rising outside its roots $-6$ and $2$.` }),
        q("ce8db059-5e86-4fcc-a83a-8e8d37616a01", after(plot("x³ − 10x² + 200x − 10 only rises", (x) => x ** 3 - 10 * x * x + 200 * x - 10, [-5, 12], [-1500, 3000])), { faster: r`$f' = 3x^2 - 20x + 200$ has $D < 0$. So it keeps the sign of the 3: always positive.` }),
      ],
      build: [
        q("441e8d1d-5857-41ac-8767-69bcfb52ceed", after(plot("x²e^(−x) rises only from 0 to 2", (x) => x * x * exp(-x), [-1, 6], [-0.2, 1.2], { dots: [[0, 0, ""], [2, 4 * exp(-2), ""]], across: [[2, "2"]] })), { faster: r`Drop $e^{-x}$. The sign is that of $x(2 - x)$.` }),
        q("8bbcb7b5-3d22-4806-8add-e671497d0dea", after(plot("x e^(x(1−x)) rises from −1/2 to 1", (x) => x * exp(x * (1 - x)), [-2, 3], [-0.6, 1.4], { dots: [[-0.5, -0.5 * exp(-0.75), ""], [1, 1, ""]], across: [[1, "1"]] })), { trap: r`$-(2x+1)(x-1)$ is positive between the roots. Do not lose the minus.` }),
        idea("Collapse the trig first", r`\sin^4x + \cos^4x = 1 - \tfrac12\sin^2 2x`, ["So the derivative is −sin 4x.", "Rising means sin 4x < 0.", "Solve sin 4x < 0 on one cycle, then it repeats."], graph("The curve of −sin 4x goes below 0 and then above it", { from: 0, to: PI / 2 + 0.3, low: -2.8, high: 2.8, curves: [{ f: (x) => -sin(4 * x), says: "f′" }], dots: [[PI / 4, 0, ""], [PI / 2, 0, ""]] })),
        q("82996d1c-0f22-4004-bce8-16a6ad5a5855", after(plot("sin⁴x + cos⁴x rises from π/4 to π/2", (x) => sin(x) ** 4 + cos(x) ** 4, [0, 2.4], [0, 1.2], { across: [[PI / 4, "π/4"], [PI / 2, "π/2"]], upright: [PI / 4, PI / 2] }))),
      ],
      exam: [
        idea("For all real x", r`f'(x) > 0 \text{ for every } x`, ["Make f′ one expression in the constant.", "For a ratio of sin and cos, f′ has the sign of ad − bc.", "a sin x + b cos x lies within ±√(a² + b²)."], graph("sin x + cos x stays between −√2 and √2, below a level k", { from: -4, to: 6, low: -2, high: 2.4, curves: [{ f: (x) => sin(x) + cos(x) }, { f: () => 2, says: "k", dashed: true }] })),
        q("7f6375a2-038d-490e-a594-393f00a7a9a8", { faster: r`Sign of $f'$ is $ad - bc = k - 2$.` }),
        q("58f44d12-48cb-43d4-9480-c79e6ecedf24", after(plot("cos x + sin x stays below k when k is more than √2", (x) => cos(x) + sin(x), [-4, 6], [-2, 2.4], { curves: [{ f: (x) => cos(x) + sin(x) }, { f: () => Math.SQRT2, says: "√2", dashed: true }] })), { trap: r`The largest value of $\cos x + \sin x$ is $\sqrt2$, not 1 or 2.` }),
        q("7398c2fa-630b-4c03-b03f-b7d4f0eeff28", { faster: r`Take $f = \sin x$: $f'' = -f$ and $h = \sin^2 x + \cos^2 x = 1$. So $h(10) = 1$.` }),
        challenge("e5d09504-a1b6-493a-a3cd-740306d27b66", after(plot("A curve of the form f(x) + f(1 − x) is highest at one half", (x) => -(x * x) - (1 - x) * (1 - x), [-0.1, 1.1], [-1.2, 0.1], { dots: [[0.5, -0.5, ""]], upright: [0.5] })), { faster: r`Take $f(x) = -x^2$: $g = -x^2 - (1-x)^2$ peaks at $\frac12$.` }),
      ],
      close: [
        wrong("A large value is not rising", r`$f(x) > 0$, so $f$ is increasing.`, "Only the sign of f′ tells that.", plot("A function that is positive but falling", (x) => exp(-x / 2), [-1, 5], [-0.5, 2])),
        recap("Factorise f′, then read signs.", "Drop factors that are always positive.", "D < 0 and positive lead: always rising.", "f′ = 0 everywhere: f is constant."),
        ...homework("fe5f4cd1-470b-40dc-a209-7750c816a774", "31efaa91-f612-4ebc-8f00-79eba17f0ec1", "c98295cf-f637-4191-aec3-927e619a121f", "a65ebc00-1feb-4c5d-9a2e-664871378427", "9ed2ba27-34ce-439d-bf20-0ffb56a44039", "dab87f02-bb31-4a70-9a28-a50e7f7e4a83"),
      ],
    },
    {
      title: "Maxima and minima",
      goal: "Find peaks and valleys, constants from extreme points, and the greatest value on an interval.",
      recall: [
        ask("Flat points", r`Where is $f'(x) = 0$ for $f(x) = x^2 - 4x$?`, r`At $x = 2$.`, undefined, after(plot("x² − 4x is lowest at 2", (x) => x * x - 4 * x, [-1, 5], [-5, 5], { dots: [[2, -4, ""]], across: [[2, "2"]] }))),
        ask("Log", r`What is $\frac{d}{dx}\log|x|$?`, r`$\frac1x$, for $x$ positive or negative.`),
      ],
      basic: [
        ask("The highest point", r`$f(x) = 4 - (x - 1)^2$. What is its greatest value, and where?`, r`4, at $x = 1$.`, undefined, after(plot("4 − (x − 1)² peaks at (1, 4)", (x) => 4 - (x - 1) ** 2, [-1.5, 3.5], [-2, 5], { dots: [[1, 4, ""]], across: [[1, "1"]], up: [[4, "4"]] }))),
        idea("Peak or valley", r`f' = 0,\qquad f'' < 0 \Rightarrow \text{max},\quad f'' > 0 \Rightarrow \text{min}`, ["f′ goes + to −: maximum.", "f′ goes − to +: minimum.", "No change of sign: neither."], graph("A curve with one peak and one valley", { from: 0, to: 4, low: -1, high: 5, curves: [{ f: (x) => x ** 3 - 6 * x * x + 9 * x }], tangents: [{ f: (x) => x ** 3 - 6 * x * x + 9 * x, at: 1 }, { f: (x) => x ** 3 - 6 * x * x + 9 * x, at: 3 }], dots: [[1, 4, "max"], [3, 0, "min"]] })),
        q("6ece096c-2fda-4083-aad3-910a0c8dd165", after(plot("x³ − 6x² + 9x + 2 peaks at x = 1", (x) => x ** 3 - 6 * x * x + 9 * x + 2, [0, 4], [0, 8], { dots: [[1, 6, ""], [3, 2, ""]], across: [[1, "1"], [3, "3"]] }))),
        q("413ad4de-8119-4f71-9545-3dd659fd9a5a", after(plot("x⁵ − 5x⁴ + 5x³ − 10 has a peak at 1 and only a flat step at 0", (x) => x ** 5 - 5 * x ** 4 + 5 * x ** 3 - 10, [-0.7, 2.4], [-18, -6], { dots: [[0, -10, ""], [1, -9, ""]], across: [[1, "1"]] })), { trap: r`$x = 0$ is a double root of $f'$: no change of sign, so no maximum there.` }),
        q("70d1ce41-f594-4db8-9051-cd63760da657", after(plot("2x³ − 15x² + 36x + 40 with its peak and valley close in height", (x) => 2 * x ** 3 - 15 * x * x + 36 * x + 40, [1, 4], [64, 72], { dots: [[2, 68, "68"], [3, 67, "67"]] }))),
      ],
      build: [
        idea("Extreme point given", r`f'(p) = 0`, ["One equation for each extreme point.", "Solve for the constants.", "Then work out exactly what is asked."], graph("A curve with flat tangents at two given points", { from: -2, to: 2, low: -3, high: 3, curves: [{ f: (x) => x ** 3 - 3 * x }], tangents: [{ f: (x) => x ** 3 - 3 * x, at: -1 }, { f: (x) => x ** 3 - 3 * x, at: 1 }], across: [[-1, "p"], [1, "q"]] })),
        q("dfcdca01-74f1-412e-8136-5dcf58b53749", after(plot("2 log|x| − x²/2 + x has flat tangents at −1 and 2", (x) => 2 * log(Math.abs(x)) - (x * x) / 2 + x, [-3, 4], [-6, 2], { curves: [{ f: (x) => 2 * log(Math.abs(x)) - (x * x) / 2 + x, breaks: [0] }], across: [[-1, "−1"], [2, "2"]], dots: [[-1, -1.5, ""], [2, 2 * log(2), ""]] })), { trap: r`Lose the minus of $\beta$ and you get $4 + 1 = 5$, option D.` }),
        q("1e176136-e068-40c9-ad0a-0eed17eba962", after(plot("The cubic rises on [5, 6], so the top value is at 6", (x) => 3 * x ** 3 - 18 * x * x + 27 * x - 40, [4.6, 6.4], [0, 160], { dots: [[5, 20, ""], [6, 122, "122"]], across: [[5, "5"], [6, "6"]] })), { trap: r`Solve the set first: $x$ is in $[5, 6]$. The turning points 1 and 3 are outside.`, faster: r`It rises there, so the answer is $f(6)$.` }),
      ],
      exam: [
        q("2c68bfce-d5b1-431d-bf17-66c7dd924613", after(plot("log x / x peaks at x = e", (x) => log(x) / x, [0.5, 9], [-0.5, 0.7], { dots: [[Math.E, 1 / Math.E, ""]], across: [[Math.E, "e"]] }))),
        q("b35d698d-eea5-4a04-9d54-a10423497ff9", after(plot("(1/x)^x peaks at x = 1/e", (x) => (1 / x) ** x, [0.001, 3], [0, 1.8], { dots: [[1 / Math.E, exp(1 / Math.E), ""]], across: [[1 / Math.E, "1/e"]] })), { faster: r`Maximise $-x\log x$: the peak is at $x = \frac1e$. There $\frac1x = e$, so the value is $e^{1/e}$.` }),
        q("89200efb-ca7f-41c7-b37e-945846e3cd0b", after(plot("After e, log x / x keeps falling towards 0", (x) => log(x) / x, [2, 20], [0, 0.5], { dots: [[Math.E, 1 / Math.E, ""]], across: [[Math.E, "e"]] })), { trap: "The curve gets close to 0 but never reaches it. So there is no least value." }),
        challenge("7b2224ae-af9e-45ac-88fb-150dadc36ed9", after(plot("With a = 5 and b = 3 the least value is 4", (t) => (5 - 3 * sin(t)) / cos(t), [0, 1.35], [0, 9], { level: [4], up: [[4, "4"]] })), { faster: r`Let $b$ be nearly $a$: $a(\sec\theta - \tan\theta)$ can go down to nearly 0. Only $\sqrt{a^2 - b^2}$ goes to 0.` }),
      ],
      close: [
        wrong("Flat is not always extreme", r`$f'(c) = 0$, so $c$ is a maximum or minimum.`, "Only if f′ changes sign. For x³ at 0 it does not.", plot("x³ is flat at 0 but keeps rising", (x) => x ** 3, [-1.5, 1.5], [-2, 2], { dots: [[0, 0, ""]] })),
        recap("f′ = 0 gives candidates.", "Check the sign change.", "On an interval, compare the ends too.", "Read what the question asks for."),
        ...homework("0ceaf2da-d9a3-4d05-b526-2e75c1e5cc43", "b40526c2-a646-44d1-bb2c-7912bd57e7d9", "c7cca73a-a221-4a50-a877-8f50415992ee", "cd9e932d-df0d-451e-be29-69af52d4436c"),
      ],
    },
    {
      title: "Greatest and least in real problems",
      goal: "Turn a word problem into one variable and find the best value.",
      recall: [
        ask("Same sum", r`$a + b = 10$. When is $ab$ largest?`, r`At $a = b = 5$.`, undefined, after(plot("x(10 − x) is highest at 5", (x) => x * (10 - x), [0, 10], [0, 30], { dots: [[5, 25, "25"]], across: [[5, "5"]] }))),
        ask("One variable", r`A rectangle has perimeter 20 and one side $x$. Write its area.`, r`$x(10 - x)$.`, undefined, coords("A rectangle with sides x and 10 − x", { x: [-2, 12], y: [-2, 6] }, shape([[0, 0], [7, 0], [7, 3], [0, 3]], ["x", "10 − x"]))),
      ],
      basic: [
        ask("Try numbers", r`$a + b = 8$. Find $ab$ for $a = 1, 2, 3, 4$. Which is largest?`, r`7, 12, 15, 16: largest at $a = 4$.`, undefined, after(plot("a(8 − a) rises to 16 at a = 4", (a) => a * (8 - a), [0, 8], [0, 18], { dots: [[1, 7, ""], [2, 12, ""], [3, 15, ""], [4, 16, "16"]], across: [[4, "4"]] }))),
        idea("Four lines", undefined, ["Name the thing to make greatest or least.", "Use the condition to keep one variable.", "Differentiate and put it equal to 0.", "Answer what is asked: side, sum or area."], graph("A quantity rising to its best value and then falling", { from: 0, to: 8, low: 0, high: 18, curves: [{ f: (x) => x * (8 - x) }], tangents: [{ f: (x) => x * (8 - x), at: 4, says: "best" }], dots: [[4, 16, ""]] })),
        q("d14d11b8-62dc-4be9-9fe5-f8a8edf7ee6b", after(plot("y(8 − 2y) is highest at y = 2", (y) => y * (8 - 2 * y), [0, 4], [0, 10], { dots: [[2, 8, "8"]], across: [[2, "2"]] })), { faster: r`$x$ and $2y$ have sum 8. Their product is largest when each is 4, so $xy = 4 \times 2 = 8$.` }),
        q("10c90411-763c-494c-8f7b-ba51f08f08f0", after(plot("x³ + (28 − x)² is least at x = 4", (x) => x ** 3 + (28 - x) ** 2, [0, 9], [500, 1200], { dots: [[4, 640, ""]], across: [[4, "4"]] })), { trap: "24 is only one part: that is option A. The difference is 24 − 4." }),
        idea("Powers in a product", r`x^m (k - x)^n \text{ is greatest at } x = \frac{m}{m+n}\,k`, ["Split k in the ratio of the powers.", "For cube times square: 3 : 2.", "This is for positive parts."], graph("x(12 − x)² is greatest at 4, one third of the way", { from: 0, to: 12, low: 0, high: 300, curves: [{ f: (x) => x * (12 - x) ** 2 }], dots: [[4, 256, ""]], across: [[4, "4"], [12, "12"]] })),
        q("87ff1340-cae1-428f-af1d-79b21752e8c3", after(plot("x³(20 − x)² is greatest at 12", (x) => x ** 3 * (20 - x) ** 2, [0, 20], [0, 130000], { dots: [[12, 110592, ""]], across: [[12, "12"]] })), { faster: r`Split 20 in the ratio 3 : 2, giving 12 and 8.` }),
      ],
      build: [
        q("3f3d3912-6fd6-4f8c-9de1-bc7abb11024f", openTank, { faster: r`Open square tank: side = twice the height. $x^3 = 2V = 8000$.` }),
        q("de7c5cdd-840f-4d86-807a-c742c9d38e50", openCan, { trap: "No lid: count one circle only.", faster: r`Open cylinder: $r = h$, so $\pi r^3 = 125\pi$, $r = 5$ and the area is $3\pi r^2 = 75\pi$.` }),
        idea("Wire in two shapes", r`A = \left(\tfrac{x}{4}\right)^2 + \pi r^2,\quad 2\pi r = L - x`, ["x goes to the square.", "The rest goes round the circle.", "The least total is when side = 2r."], wire("x", "L − x")),
        q("ed66ee43-d3b8-4052-91db-7e74a24d0cdd", wire("x", "8 − x"), { faster: r`Least area is $\frac{L^2}{4(\pi+4)} = \frac{64}{4(\pi+4)}$.` }),
      ],
      exam: [
        q("aeb12b98-1cc9-4f66-ac38-fd169c64996d", poster("A sheet of width b and height h with margins round the printed part", 6, 7, 0.5, 1, ["b", "h"]), { faster: r`Best sheet keeps the margin ratio: $h : b = 0.5 : 0.25 = 2 : 1$ with $hb = 32$.` }),
        q("d227c08c-313f-4b74-b70f-65595485d910", solids(cylinder(Math.sqrt(32), 4, ["r", "h"])), { faster: r`$V^2$ has $(r^2)^2 h^2$: split 48 in the ratio 2 : 1. So $r^2 = 32$, $h = 4$, $V = 128\pi$.` }),
        challenge("a2c22deb-72f8-4704-94a5-92f506398173", after(coords("The parabola 4y = x² with its two points nearest to (0, 5)", { x: [-8, 8], y: [-1, 7] }, path((x) => [x, (x * x) / 4], -5, 5), [seg([0, 5], [2 * sqrt(3), 3], { dashed: true }), seg([0, 5], [-2 * sqrt(3), 3], { dashed: true })], dot(0, 5, "(0, 5)"), [dot(2 * sqrt(3), 3), dot(-2 * sqrt(3), 3)])), { trap: "Make the square of the distance least. Write it in y only." }),
      ],
      close: [
        wrong("Equal parts", r`To make $x^3y^2$ greatest with $x + y = 20$, take 10 and 10.`, "Split in the ratio of the powers: 12 and 8.", plot("x³(20 − x)² peaks at 12, not at 10", (x) => x ** 3 * (20 - x) ** 2, [0, 20], [0, 130000], { upright: [10], dots: [[12, 110592, ""]], across: [[10, "10"], [14, "12"]] })),
        recap("One variable first.", "Least metal, open square tank: side = 2 × height.", "Least metal, open cylinder: radius = height.", "Powers: split in their ratio."),
        ...homework("44e43dc2-1124-4209-97ef-9a244dd59d4d", "41d51769-bfd1-4d2d-84de-8f925da6c215", "b1e3a5b8-f63a-4ae6-b3c7-ecd7094f6dce", "1a34024d-51b7-4314-b806-f97f669cad21", "045e84a6-0553-457c-ab3e-bfbc0f0b2762", "4cde5a41-87fc-4c93-8d2e-00cbe8aa39f9"),
      ],
    },
  ]
);
