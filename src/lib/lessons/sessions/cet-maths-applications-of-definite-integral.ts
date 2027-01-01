import { figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const { sqrt, abs, sin, cos, PI, exp, log, max, min } = Math;

type P = [number, number];
type Fn = (v: number) => number;
const N = 90;
const steps = (a: number, b: number) => Array.from({ length: N + 1 }, (_, i) => a + ((b - a) * i) / N);
/** Points of y = f(x), of x = g(y), and of an oval. */
const fx = (f: Fn, a: number, b: number): P[] => steps(a, b).map((x) => [x, f(x)]);
const fy = (g: Fn, a: number, b: number): P[] => steps(a, b).map((y) => [g(y), y]);
const oval = (a: number, b: number, from = 0, to = 2 * PI): P[] => steps(from, to).map((t) => [a * cos(t), b * sin(t)]);
const back = (p: P[]) => [...p].reverse();
const root = (v: number) => sqrt(max(0, v));

type Plot = {
  /** from, to, low, high */
  view: [number, number, number, number];
  curves: P[][];
  /** Shaded pieces; each opens after the curves. */
  fill?: P[][];
  says?: [x: number, y: number, text: string][];
  /** dx, dy move a name off a line, in picture units. */
  across?: [x: number, says: string, dx?: number, dy?: number][];
  up?: [y: number, says: string, dy?: number][];
  /** One unit is as long across as up. */
  square?: boolean;
};

/** Curves in their colours, then the region between them, on axes through 0. */
function plot(alt: string, g: Plot): FigurePicture {
  const [x0, x1, y0, y1] = g.view;
  let [kx, ky] = [460 / (x1 - x0), 210 / (y1 - y0)];
  if (g.square) kx = ky = min(kx, ky);
  const left = (560 - kx * (x1 - x0)) / 2;
  const top = 24;
  const at = ([x, y]: P): P => [left + (x - x0) * kx, top + (y1 - y) * ky];
  const inside = ([x, y]: P) => x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9;
  const shapes: Shape[] = [];
  const n = g.curves.length;
  (g.fill ?? []).forEach((piece, i) => shapes.push(poly(piece.map(at), { fill: 0, step: n + 1 + i })));
  const axis = at([min(max(0, x0), x1), min(max(0, y0), y1)]);
  shapes.push(line([left - 10, axis[1]], [left + kx * (x1 - x0) + 10, axis[1]]), line([axis[0], top + ky * (y1 - y0) + 6], [axis[0], top - 8]));
  g.curves.forEach((c, i) => {
    let now: P[] = [];
    const done = () => {
      if (now.length > 1) shapes.push({ type: "line", at: now, step: i + 1, ink: i % 3 });
      now = [];
    };
    for (const p of c) inside(p) ? now.push(at(p)) : done();
    done();
  });
  for (const [x, says, dx = 0, dy = 18] of g.across ?? []) shapes.push(words(at([x, 0])[0] + dx, axis[1] + dy, says));
  for (const [y, says, dy = 0] of g.up ?? []) shapes.push(words(axis[0] - 8, at([0, y])[1] + dy, says, { side: "end" }));
  for (const [x, y, says] of g.says ?? []) shapes.push(words(...at([x, y]), says, { bold: true }));
  return figure(alt, top + ky * (y1 - y0) + 34, shapes);
}

/** The line and parabola region of y = x + 2 and y = x². */
const cup = (alt: string) =>
  plot(alt, {
    view: [-2.2, 2.9, -0.4, 4.8],
    curves: [fx((x) => x * x, -2.1, 2.15), fx((x) => x + 2, -1.7, 2.6)],
    fill: [[...fx((x) => x + 2, -1, 2), ...back(fx((x) => x * x, -1, 2))]],
    across: [[-1, "−1"], [2, "2"]],
    says: [[-1.35, 4.55, "y = x²"], [2.5, 3.2, "y = x + 2"]],
  });

const circleArc = (rad: number, from: number, to: number) => oval(rad, rad, from, to);

/** MHT-CET Maths, Applications of Definite Integral. From /notes/mht-cet-maths and the past questions. */
export const CET_MATHS_APPLICATIONS_OF_DEFINITE_INTEGRAL = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Applications of Definite Integral", slug: "cet-maths-applications-of-definite-integral" },
  [
    {
      title: "Between a curve and an axis",
      goal: "Draw the region, cut it where the curve crosses, and add the pieces as positive areas.",
      recall: [
        ask("Where does it cross?", r`Where does $y = 4x - x^2$ meet the X-axis?`, r`$x(4 - x) = 0$, so at 0 and 4.`, undefined, after(plot("y = 4x − x² meets the X-axis at 0 and 4", { view: [-0.8, 4.8, -1, 4.6], curves: [fx((x) => 4 * x - x * x, -0.2, 4.2)], across: [[0.25, "0"], [4, "4", 14, -16]] }))),
        ask("A quick integral", r`Find $\int_0^2 x\,dx$.`, r`$\left[\frac{x^2}{2}\right]_0^2 = 2$.`, undefined, after(plot("the triangle under y = x from 0 to 2", { view: [-0.5, 2.8, -0.4, 2.6], curves: [fx((x) => x, -0.3, 2.4)], fill: [[[0, 0], [2, 0], [2, 2]]], across: [[2, "2"]] }))),
      ],
      basic: [
        ask("Below the axis", r`Find $\int_{-2}^{2} x\,dx$. Is it the area between $y = x$ and the X-axis?`, "The integral is 0. The area is 2 + 2 = 4.", undefined, after(plot("two triangles of y = x, one below the axis and one above", { view: [-2.6, 2.6, -2.4, 2.4], curves: [fx((x) => x, -2.3, 2.3)], fill: [[[0, 0], [-2, 0], [-2, -2]], [[0, 0], [2, 0], [2, 2]]], across: [[-2, "−2", 0, -16], [2, "2"]], says: [[-1.4, -0.6, "2"], [1.4, 0.6, "2"]] }))),
        idea("Area is never negative", r`A = \int_a^b |y|\,dx`, ["Find where the curve meets the X-axis.", "Cut there. Take each piece as positive.", "Straight lines make triangles: no integral needed."], plot("a curve below and then above the axis, shaded in two pieces", { view: [-0.4, 6.7, -1.3, 1.4], curves: [fx(sin, 0, 2 * PI)], fill: [fx(sin, 0, PI), fx(sin, PI, 2 * PI)], across: [[PI, "π", -12], [2 * PI, "2π", 16]] })),
        q("8a967bd7-cd13-45a7-9072-bcc5fd406028", plot("the line y = x from x = −2 to x = 4, shaded on both sides of the origin", { view: [-3, 5, -2.6, 4.6], curves: [fx((x) => x, -2.5, 4.4)], fill: [[[0, 0], [-2, 0], [-2, -2]], [[0, 0], [4, 0], [4, 4]]], across: [[-2, "−2", 0, -16], [4, "4"]] }), { trap: "6 is the plain integral: −2 + 8. The lower triangle must count as +2.", faster: "Two triangles: ½·2·2 + ½·4·4." }),
        q("721c4e0a-665e-410d-bf63-de6519ed0e7f", plot("the V of y = |x − 4| between x = 3 and x = 5", { view: [-0.4, 6, -0.3, 1.8], curves: [fx((x) => abs(x - 4), 2.4, 5.6)], fill: [[[3, 0], [4, 0], [3, 1]], [[4, 0], [5, 0], [5, 1]]], across: [[3, "3"], [4, "4"], [5, "5"]], up: [] }), { faster: "Two triangles, each ½·1·1." }),
        q("c16b5fcb-4304-43bb-b9c6-0efc44b09fee", plot("the region under the parabola y = 4x − x² above the X-axis", { view: [-0.8, 4.8, -0.9, 4.6], curves: [fx((x) => 4 * x - x * x, -0.2, 4.2)], fill: [fx((x) => 4 * x - x * x, 0, 4)], across: [[4, "4", 14, -16]] }), { trap: "16/3 is only half the hump. Integrate from one crossing to the other.", faster: "A parabola's hump is ⅔ of base × height: ⅔·4·4." }),
      ],
      build: [
        idea("Cut at every root", r`A = \left|\int_a^c y\,dx\right| + \left|\int_c^b y\,dx\right|`, ["Solve y = 0 first.", "Integrate from root to root.", "Add the sizes, not the signed values."], plot("a cubic with one loop above the axis and one below", { view: [-1.6, 2.5, -2.4, 1.1], curves: [fx((x) => x * (x - 2) * (x + 1), -1.25, 2.2)], fill: [fx((x) => x * (x - 2) * (x + 1), -1, 0), fx((x) => x * (x - 2) * (x + 1), 0, 2)], across: [[-1, "−1", -14, -16], [2, "2", 16]] })),
        q("0e01c900-defe-4f35-94f0-3130d0febf77", plot("y = x(x − 2)(x + 1), one loop above the X-axis and one below", { view: [-1.6, 2.5, -2.4, 1.1], curves: [fx((x) => x * (x - 2) * (x + 1), -1.25, 2.2)], fill: [fx((x) => x * (x - 2) * (x + 1), -1, 0), fx((x) => x * (x - 2) * (x + 1), 0, 2)], across: [[-1, "−1", -14, -16], [2, "2", 16]] }), { trap: "27/12 is the size of one integral from −1 to 2. The loops cancel part of each other." }),
        q("21f8e515-93e7-4c82-9af9-824fec45f161", after(plot("y = x³ + 2x from x = −2 to x = 1", { view: [-2.6, 1.8, -13, 4.5], curves: [fx((x) => x ** 3 + 2 * x, -2.1, 1.25)], fill: [[...fx((x) => x ** 3 + 2 * x, -2, 0), [-2, 0]], [...fx((x) => x ** 3 + 2 * x, 0, 1), [1, 0]]], across: [[-2, "−2", 0, -16], [1, "1"]] })), { faster: r`Since $a > 0$, the only root is 0. The two pieces are $4 + 2a$ and $\frac14 + \frac a2$.` }),
      ],
      exam: [
        idea("Sideways: integrate in y", r`A = \int_c^d |x|\,dy`, [r`For the Y-axis and lines $y = c$, $y = d$, write x in terms of y.`, "Strips lie flat.", "Limits are y values."], plot("flat strips between a curve and the Y-axis", { view: [-0.6, 3.2, -0.5, 4.6], curves: [fy((y) => sqrt(y) * 1.3, 0, 4.4)], fill: [[[0, 1], ...fy((y) => sqrt(y) * 1.3, 1, 2), [0, 2]], [[0, 2], ...fy((y) => sqrt(y) * 1.3, 2, 3), [0, 3]], [[0, 3], ...fy((y) => sqrt(y) * 1.3, 3, 4), [0, 4]]], up: [[1, "c"], [4, "d"]] })),
        q("ff7a19df-3b35-4afb-997a-4420111f6368", plot("the sideways parabola x = 2 − y − y² and the Y-axis", { view: [-1.4, 3.4, -2.8, 1.8], curves: [fy((y) => 2 - y - y * y, -2.5, 1.5)], fill: [fy((y) => 2 - y - y * y, -2, 1)], up: [[-2, "−2", -14], [1, "1", 14]] }), { faster: r`Parabola and line: $\frac{(\text{gap of the roots})^3}{6} = \frac{3^3}{6}$, as the $y^2$ coefficient is 1.` }),
        q("59ad93fd-1be7-4a30-8777-e9c9a6d5f5a4", plot("the part of y = 4x² between y = 2 and y = 4, next to the Y-axis", { view: [-0.6, 1.6, -0.4, 4.7], curves: [fx((x) => 4 * x * x, 0, 1.07), fx(() => 2, 0, 1.5), fx(() => 4, 0, 1.5)], fill: [[[0, 2], ...fy((y) => sqrt(y) / 2, 2, 4), [0, 4]]], up: [[2, "2"], [4, "4"]] }), { trap: "8 + 2√2 comes from adding the two limits. Top minus bottom." }),
        q("be33c468-9a9c-47c5-a40b-1d4cc16dfd4b", after(plot("y² = 16x cut off by the line x = 4", { view: [-0.8, 5.6, -9, 9], curves: [fy((y) => (y * y) / 16, -8.8, 8.8), fy(() => 4, -9, 9)], fill: [[...fy((y) => (y * y) / 16, -8, 8)]], across: [[4.4, "k"]] })), { trap: "Use both halves, above and below the axis.", faster: r`The piece is $\frac23$ of its box: $\frac23 \cdot k \cdot 4k = \frac{8k^2}{3}$.` }),
        challenge("e051fc2e-7ceb-477c-affa-4e56d3cff7e5", after(plot("y = x|sin(x/2)| with two humps from 0 to 4π", { view: [-0.6, 13.4, -1.4, 10.5], curves: [fx((x) => x * abs(sin(x / 2)), 0, 4 * PI)], fill: [fx((x) => x * abs(sin(x / 2)), 0, 2 * PI), fx((x) => x * abs(sin(x / 2)), 2 * PI, 4 * PI)], across: [[2 * PI, "2π"], [4 * PI, "4π"]] }))),
      ],
      close: [
        wrong("Signed area", r`$\int_{-2}^{4} x\,dx = 6$, so the area is 6.`, "Cut at x = 0: 2 + 8 = 10.", plot("y = x with a small triangle below and a big one above", { view: [-3, 5, -2.6, 4.6], curves: [fx((x) => x, -2.5, 4.4)], fill: [[[0, 0], [-2, 0], [-2, -2]], [[0, 0], [4, 0], [4, 4]]], says: [[-1.4, -0.6, "2"], [2.8, 1, "8"]] })),
        recap("Draw first.", "Cut where the curve crosses the axis.", "For the Y-axis, integrate in y.", r`$y^2 = 4ax$ has a lower half too.`),
        ...homework("ba44aaf1-7bf4-4632-ae1c-1624fdef3287", "afa563d4-3726-4fb6-ac54-afa40d99f3f4", "4aed6938-292b-4c52-8ddf-600ed672b708", "cee875c0-3b4f-4552-aba8-12b77fd808ab", "40315f30-0fe6-4a27-ae55-908eca045d70", "e2e44149-cabe-4b41-968b-5bd9597dee0a"),
      ],
    },
    {
      title: "Between two curves",
      goal: "Find where they meet, then integrate top minus bottom, or right minus left.",
      recall: [
        ask("Meeting points", r`Where do $y = x^2$ and $y = x + 2$ meet?`, r`$x^2 - x - 2 = 0$: at $x = -1$ and 2.`, undefined, after(cup("the line y = x + 2 meets y = x² twice"))),
        ask("Which is on top?", r`Between $-1$ and 2, which is higher: $x + 2$ or $x^2$?`, "Try x = 0: 2 is above 0. The line.", undefined, after(cup("the line lies above the parabola between the meeting points"))),
      ],
      basic: [
        ask("Set it up", r`Write the area between $y = x$ and $y = x^2$ as an integral, and find it.`, r`$\int_0^1 (x - x^2)\,dx = \frac16$.`, undefined, after(plot("the thin region between y = x and y = x²", { view: [-0.4, 1.7, -0.2, 1.5], curves: [fx((x) => x * x, -0.35, 1.22), fx((x) => x, -0.15, 1.45)], fill: [[...fx((x) => x, 0, 1), ...back(fx((x) => x * x, 0, 1))]], across: [[1, "1"]] }))),
        idea("Three steps", r`A = \int_{x_1}^{x_2} (y_{\text{top}} - y_{\text{bottom}})\,dx`, ["Solve the two together for the limits.", "Test one point to see which is on top.", r`Parabola and line: $A = \frac{|a|(x_2 - x_1)^3}{6}$, a the $x^2$ coefficient.`], cup("top minus bottom between the line and the parabola")),
        q("9b06481f-0b4d-46f9-8eed-3f58f9e99595", cup("the region between y = x + 2 and y = x²"), { faster: r`Roots $-1, 2$: $\frac{3^3}{6} = \frac92$.` }),
        q("9a907bf9-4d43-46d0-9538-7c4482bc42ca", plot("y = x² and y = |x| make two equal small regions", { view: [-1.8, 1.8, -0.3, 1.7], curves: [fx((x) => x * x, -1.25, 1.25), fx(abs, -1.6, 1.6)], fill: [[...fx(abs, -1, 0), ...back(fx((x) => x * x, -1, 0))], [...fx(abs, 0, 1), ...back(fx((x) => x * x, 0, 1))]], across: [[-1, "−1"], [1, "1"]] }), { trap: "1/6 is one side only. There are two equal pieces." }),
        q("4d030dc1-19fe-49bf-8c0a-15199bca800e", plot("the parabola x² = 8y cut by the line x − 8y + 2 = 0", { view: [-2, 2.8, -0.08, 0.7], curves: [fx((x) => (x * x) / 8, -1.8, 2.3), fx((x) => (x + 2) / 8, -1.9, 2.7)], fill: [[...fx((x) => (x + 2) / 8, -1, 2), ...back(fx((x) => (x * x) / 8, -1, 2))]], across: [[-1, "−1"], [2, "2"]] }), { faster: r`$y_{\text{top}} - y_{\text{bottom}} = \frac18(2 + x - x^2)$: $\frac18 \cdot \frac{3^3}{6}$.` }),
      ],
      build: [
        ask("Which strips?", r`For the region between $y^2 = 4x$ and $y = 2x - 4$, are flat strips or upright strips easier?`, "Flat: each runs from the parabola to the line. Upright strips change their bottom edge.", undefined, after(plot("a flat strip from the sideways parabola to the line", { view: [-1, 5.5, -3, 5], curves: [fy((y) => (y * y) / 4, -3, 4.6), fy((y) => (y + 4) / 2, -3, 5)], fill: [[[1 / 4, 1], [5 / 2, 1], [11 / 4, 1.5], [9 / 16, 1.5]]] }))),
        idea("Right minus left", r`A = \int_{y_1}^{y_2} (x_{\text{right}} - x_{\text{left}})\,dy`, ["Write both curves as x in terms of y.", "Solve them together for the y limits.", "One integral covers the whole region."], plot("the region between a sideways parabola and a line", { view: [-1, 5.5, -3, 5], curves: [fy((y) => (y * y) / 4, -3, 4.6), fy((y) => (y + 4) / 2, -3, 5)], fill: [[...fy((y) => (y + 4) / 2, -2, 4), ...back(fy((y) => (y * y) / 4, -2, 4))]], up: [[-2, "−2"], [4, "4"]] })),
        q("55aaa590-581b-4fd3-920d-6f585a5bf66f", plot("y² = 4x and y = 2x − 4", { view: [-1, 5.5, -3, 5], curves: [fy((y) => (y * y) / 4, -3, 4.6), fy((y) => (y + 4) / 2, -3, 5)], fill: [[...fy((y) => (y + 4) / 2, -2, 4), ...back(fy((y) => (y * y) / 4, -2, 4))]], says: [[4.6, -1.2, "y = 2x − 4"]] }), { faster: r`In y the gap is $\frac14(8 + 2y - y^2)$, roots $-2, 4$: $\frac14 \cdot \frac{6^3}{6}$.` }),
        q("6af343aa-7fcf-4b36-bdf5-2bdc05eb4266", plot("y² = 2x and the line y = 4x − 1", { view: [-0.4, 1.1, -0.9, 1.4], curves: [fy((y) => (y * y) / 2, -0.85, 1.35), fy((y) => (y + 1) / 4, -0.9, 1.4)], fill: [[...fy((y) => (y + 1) / 4, -0.5, 1), ...back(fy((y) => (y * y) / 2, -0.5, 1))]], up: [[1, "1"], [-0.5, "−½"]] }), { trap: r`Check which side is needed: $y \ge 4x - 1$ means left of the line.` }),
      ],
      exam: [
        idea("Two parabolas", r`y^2 = 4ax,\ x^2 = 4by:\quad A = \frac{16ab}{3}`, ["They meet at the origin and once more.", r`Read 4a and 4b off the equations: $A = \frac{(4a)(4b)}{3}$.`, r`$y = ax^2$ and $x = ay^2$ give $\frac{1}{3a^2}$.`], plot("the leaf between two parabolas through the origin", { view: [-0.6, 5.2, -0.4, 5], curves: [fx((x) => 2 * sqrt(x), 0, 5), fx((x) => (x * x) / 4, -0.5, 4.4)], fill: [[...fx((x) => 2 * sqrt(x), 0, 4), ...back(fx((x) => (x * x) / 4, 0, 4))]], says: [[1.1, 3.4, "y² = 4ax"], [4.3, 1.8, "x² = 4by"]] })),
        q("28277a72-2a1f-456c-b2a7-b57160910cea", plot("the parabolas y² = 9x and x² = 9y", { view: [-1.5, 11.5, -0.8, 11], curves: [fx((x) => 3 * sqrt(x), 0, 11), fx((x) => (x * x) / 9, -1.4, 9.9)], fill: [[...fx((x) => 3 * sqrt(x), 0, 9), ...back(fx((x) => (x * x) / 9, 0, 9))]], across: [[9, "9"]] }), { faster: r`$\frac{9 \times 9}{3}$.` }),
        q("7c474954-53fc-46bb-bef7-9cf19863e285", plot("the parabolas 4y² = 9x and 3x² = 16y", { view: [-0.6, 5.2, -0.4, 3.8], curves: [fx((x) => 1.5 * sqrt(x), 0, 5), fx((x) => (3 * x * x) / 16, -0.55, 4.4)], fill: [[...fx((x) => 1.5 * sqrt(x), 0, 4), ...back(fx((x) => (3 * x * x) / 16, 0, 4))]], across: [[4, "4"]] }), { faster: r`$4a = \frac94$ and $4b = \frac{16}{3}$: the product is 12, and $\frac{12}{3} = 4$.` }),
        q("d58f9b93-a31b-4bcb-ad34-dd03ee5c2e8b", plot("y = x² + 2 above y = x, from x = 0 to x = 3", { view: [-0.6, 3.8, -0.8, 12], curves: [fx((x) => x * x + 2, -0.5, 3.15), fx((x) => x, -0.5, 3.5)], fill: [[...fx((x) => x * x + 2, 0, 3), ...back(fx((x) => x, 0, 3))]], across: [[3, "3"]], up: [[2, "2", -14]] }), { trap: "9/2 drops the +2 of the parabola." }),
        challenge("87e07dbd-5983-4fd9-b5ac-011015f79c9c", plot("the region under y = √x and above the line 2y − x + 3 = 0 in the first quadrant", { view: [-0.8, 11, -0.6, 3.8], curves: [fx((x) => sqrt(x), 0, 11), fx((x) => (x - 3) / 2, 1.9, 10.4)], fill: [[...fx((x) => sqrt(x), 0, 9), [3, 0]]], across: [[3, "3"], [9, "9"]] }), { faster: r`Flat strips: $\int_0^3 (2y + 3 - y^2)\,dy$. One integral.` }),
      ],
      close: [
        wrong("Counting one side", r`$y = x^2$ and $y = |x|$: area $= \int_0^1 (x - x^2)\,dx = \frac16$.`, r`There is a twin on the left. Area $= \frac13$.`, plot("two equal pieces between y = |x| and y = x²", { view: [-1.8, 1.8, -0.3, 1.7], curves: [fx((x) => x * x, -1.25, 1.25), fx(abs, -1.6, 1.6)], fill: [[...fx(abs, 0, 1), ...back(fx((x) => x * x, 0, 1))], [...fx(abs, -1, 0), ...back(fx((x) => x * x, -1, 0))]] })),
        recap("Solve for the meeting points first.", "Top minus bottom, or right minus left.", r`Parabola and line: $\frac{|a|(\text{gap})^3}{6}$.`, r`Two parabolas: $\frac{(4a)(4b)}{3}$.`),
        ...homework("b90d0f90-718c-44d8-86ac-c78342aa1093", "d47e3d3f-4ce9-49d4-8cf3-8df1ba155e98", "949b0d71-d0bd-4864-84a4-13ee71ad3811", "ea133655-078b-4bdf-9947-ef8333fec0a4", "5424dc41-076d-41bb-9887-91dfd5796882", "80da2748-cfb5-4439-a70c-051756c3bdf4"),
      ],
    },
    {
      title: "Circles, ellipses and mixed regions",
      goal: "Use fractions of a circle, sectors and triangles before you integrate.",
      recall: [
        ask("A quarter", r`What is the area of a quarter of the circle $x^2 + y^2 = 36$?`, r`$\frac14 \cdot \pi \cdot 6^2 = 9\pi$.`, undefined, after(plot("a quarter disc of radius 6", { view: [-7.2, 7.2, -6.9, 6.9], square: true, curves: [circleArc(6, 0, 2 * PI)], fill: [[[0, 0], ...circleArc(6, 0, PI / 2)]] }))),
        ask("A known angle", r`What is $\cos^{-1}\frac12$?`, r`$\frac{\pi}{3}$, which is $60^\circ$.`, undefined, after(plot("the angle with cosine one half", { view: [-2.4, 2.4, -0.4, 2.3], square: true, curves: [circleArc(2, 0, PI), [[0, 0], [1, sqrt(3)], [1, 0]]], across: [[1, "½"]], says: [[0.55, 0.3, "60°"]] }))),
      ],
      basic: [
        ask("Read the curve", r`What shape is $y = \sqrt{16 - x^2}$?`, r`The top half of the circle $x^2 + y^2 = 16$: a square root is never negative.`, undefined, after(plot("the upper half of a circle of radius 4", { view: [-5, 5, -0.8, 4.6], square: true, curves: [circleArc(4, 0, PI)], across: [[-4, "−4"], [4, "4"]] }))),
        idea("Pieces of a circle", r`\int_0^a \sqrt{a^2 - x^2}\,dx = \frac{\pi a^2}{4}`, [r`Whole circle: $\pi a^2$. Half: $\frac{\pi a^2}{2}$. Quarter: $\frac{\pi a^2}{4}$.`, r`Ellipse: $\pi ab$. Quarter: $\frac{\pi ab}{4}$.`, "Draw it, then count the quarters."], plot("the four quarters of a circle", { view: [-2.4, 2.4, -2.3, 2.3], square: true, curves: [circleArc(2, 0, 2 * PI)], fill: [0, 1, 2, 3].map((i): P[] => [[0, 0], ...circleArc(2, (i * PI) / 2, ((i + 1) * PI) / 2)]) })),
        q("29676d7a-1416-470f-add4-6bc94ccaf3df", plot("the upper half circle y = √(49 − x²)", { view: [-8.6, 8.6, -1.4, 8], square: true, curves: [circleArc(7, 0, PI)], fill: [circleArc(7, 0, PI)], across: [[-7, "−7"], [7, "7"]] }), { trap: "49π is the whole circle. The square root keeps only the top half." }),
        q("77a5329c-2e2e-41a9-887a-f1eb5fe02329", plot("the quarter disc of radius 3", { view: [-0.6, 3.6, -0.5, 3.3], square: true, curves: [circleArc(3, 0, PI / 2)], fill: [[[0, 0], ...circleArc(3, 0, PI / 2)]], across: [[3, "3"]], up: [[3, "3"]] }), { faster: r`No integration: a quarter disc, $\frac{9\pi}{4}$.` }),
        q("d8a5f667-d4f7-44e5-b37f-de9121ea0183", plot("the top half of an ellipse, 1 across and 2 up", { view: [-2, 2, -0.5, 2.3], square: true, curves: [oval(1, 2, 0, PI)], fill: [oval(1, 2, 0, PI)], across: [[-1, "−1"], [1, "1"]], up: [[2, "2", -14]] }), { trap: "π/2 forgets the 2 in front of the root. This is half an ellipse.", faster: r`Half of $\pi ab$ with $a = 1$, $b = 2$.` }),
      ],
      build: [
        ask("Sector", r`A circle has radius 2. Find the area of a sector of angle $30^\circ$.`, r`$\frac12 r^2 \theta = \frac12 \cdot 4 \cdot \frac{\pi}{6} = \frac{\pi}{3}$.`, undefined, after(plot("a sector of 30 degrees", { view: [-0.4, 2.6, -0.4, 1.5], square: true, curves: [circleArc(2, 0, 0.75)], fill: [[[0, 0], ...circleArc(2, 0, PI / 6)]], says: [[1, 0.24, "30°"]] }))),
        q("f3fcb841-92c2-4dfd-97a6-9ebd0ea0865b", plot("the circle of radius 2 with the line x = y√3 in the first quadrant", { view: [-0.4, 2.8, -0.4, 2.3], square: true, curves: [circleArc(2, 0, PI / 2), [[0, 0], [2.4, 2.4 / sqrt(3)]]], fill: [[[0, 0], ...circleArc(2, 0, PI / 6)]], says: [[2.35, 1.75, "x = y√3"]] }), { trap: r`$x = y\sqrt3$ is $y = \frac{x}{\sqrt3}$: the angle is $30^\circ$, not $60^\circ$.` }),
        idea("Smaller part = sector − triangle", r`A = a^2\theta - \frac{a^2}{2}\sin 2\theta, \qquad \cos\theta = \frac{c}{a}`, [r`The line $x = c$ cuts the circle.`, r`The sector has angle $2\theta$.`, "Take away the triangle to the centre."], plot("a sector, and the part beyond the line x = c", { view: [-2.6, 2.6, -2.2, 2.2], square: true, curves: [circleArc(2, 0, 2 * PI), [[1, -2], [1, 2]]], fill: [[[0, 0], ...circleArc(2, -PI / 3, PI / 3)], circleArc(2, -PI / 3, PI / 3)], says: [[0.4, 0.28, "θ"], [1.75, -2.05, "x = c"]] })),
        q("838b0b4f-bce3-4fed-b840-bd05977c0897", plot("the smaller part of the circle of radius 2 beyond x = 1", { view: [-2.6, 2.6, -2.2, 2.2], square: true, curves: [circleArc(2, 0, 2 * PI), [[1, -2.1], [1, 2.1]]], fill: [circleArc(2, -PI / 3, PI / 3)], across: [[1.25, "1"], [2.25, "2"]] }), { faster: r`Sector of $120^\circ$ minus triangle: $\frac{4\pi}{3} - \sqrt3$.` }),
        q("f440f891-fcba-4334-a29b-426b4bf604de", plot("the smaller part of the circle of radius a beyond x = a over √2", { view: [-2.6, 2.6, -2.2, 2.2], square: true, curves: [circleArc(2, 0, 2 * PI), [[sqrt(2), -2.1], [sqrt(2), 2.1]]], fill: [circleArc(2, -PI / 4, PI / 4)], across: [[2.25, "a"]] }), { faster: r`Here $\theta = 45^\circ$: quarter circle $-\ \frac{a^2}{2}$.` }),
      ],
      exam: [
        idea("Arc and chord", r`A = \frac{\pi ab}{4} - \frac{ab}{2} = \frac{ab}{4}(\pi - 2)`, ["Quarter of the ellipse.", "Take away the triangle under the chord.", "A circle is the case a = b."], plot("the sliver between the quarter ellipse and its chord", { view: [-0.6, 5.8, -0.5, 3.4], square: true, curves: [oval(5, 3, 0, PI / 2), [[0, 3], [5, 0]]], fill: [oval(5, 3, 0, PI / 2)], across: [[5, "a"]], up: [[3, "b"]] })),
        q("561c3c79-0073-4066-9488-a156a3c56339", plot("the arc AB of an ellipse and its chord AB", { view: [-0.6, 5.8, -0.5, 3.4], square: true, curves: [oval(5, 3, 0, PI / 2), [[0, 3], [5, 0]]], fill: [oval(5, 3, 0, PI / 2)], across: [[0.25, "O"], [5, "A"]], up: [[3, "B"]] }), { trap: r`$\frac{15}{2}(\pi - 2)$ takes half of the ellipse. One quadrant is a quarter.` }),
        q("b4f5eb9a-1f58-4677-819b-dc609b8dfa56", plot("a half disc on the left and a parabola cap on the right", { view: [-1.7, 1.7, -1.35, 1.35], square: true, curves: [circleArc(1, 0, 2 * PI), fy((y) => 1 - y * y, -1.3, 1.3)], fill: [[...circleArc(1, PI / 2, (3 * PI) / 2)], fy((y) => 1 - y * y, -1, 1)] }), { trap: r`$\frac{\pi}{2} + \frac23$ counts only the top half of the parabola's cap.` }),
        challenge("16cbbb27-422f-4045-a8f5-f4150ff8cb72", plot("the region inside both the circle x² + y² = 9 and y² ≤ 8x", { view: [-4, 4.4, -3.4, 3.4], square: true, curves: [circleArc(3, 0, 2 * PI), fy((y) => (y * y) / 8, -3.3, 3.3)], fill: [[...fy((y) => (y * y) / 8, -sqrt(8), sqrt(8)), ...circleArc(3, Math.acos(1 / 3), -Math.acos(1 / 3))]], across: [[3.35, "3"]] }), { faster: r`Top half, then double: the π term is $\frac{9\pi}{2}$. B is bigger than the half disc, so it is A.` }),
      ],
      close: [
        wrong("Whole for half", r`$y = \sqrt{49 - x^2}$ gives area $49\pi$.`, r`It is only the top half: $\frac{49\pi}{2}$.`, plot("only the upper half of the circle is the curve", { view: [-8.6, 8.6, -8, 8], square: true, curves: [circleArc(7, 0, PI), circleArc(7, PI, 2 * PI)], fill: [circleArc(7, 0, PI)] })),
        recap("Half, quarter or whole: draw first.", r`Sector: $\frac12 r^2 \theta$.`, "Smaller part: sector minus triangle.", r`Arc and chord: $\frac{ab}{4}(\pi - 2)$.`),
        ...homework("12cb8d50-f0dd-4048-8b53-b39ba6e00e7a", "4137b1b4-1964-4bc1-895d-8d38f7268a91", "83caffee-35ba-4b61-b13d-92bdcaa89b60", "37187ac8-e6aa-44c2-bc02-1be32802b71c", "653462d9-b47c-4339-acff-8f8b119ddaeb", "c2dfa0dc-18ae-4a8a-803a-7e1f0647f94d"),
      ],
    },
  ]
);
