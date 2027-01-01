import { parabola, polyCurve } from "../algebraFigures";
import { circle, figure, line, numberLine, words } from "../figures";
import { graph, type Graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { ask, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** y = ax² + bx + c with a dot wherever it meets the number line. */
const curve = (a: number, b: number, c: number, from: number, to: number) => parabola(a, b, c, { from, to });
const plot = (alt: string, from: number, to: number, low: number, high: number, curves: Graph["curves"], more: Partial<Graph> = {}) => graph(alt, { from, to, low, high, curves, ...more });
/** A pair of roots p ± iq on the Argand plane, and the gap 2iq between them. */
const pair = (p: number, q: number, says: [top: string, foot: string, gap: string]) => {
  const [x, up, down] = [360 + p * 60, 120 - q * 50, 120 + q * 50];
  // The names stand on the side away from the i axis.
  const [at, side] = p > 0 ? [x + 16, "start" as const] : [x - 16, "end" as const];
  return figure(
    `Two roots on the Argand plane, ${says[0]} and ${says[1]}, one above the other. The gap between them is ${says[2]}.`,
    240,
    line([60, 120], [500, 120]),
    line([360, 14], [360, 226]),
    words(500, 142, "real", { side: "end" }),
    words(372, 22, "i", { side: "start" }),
    circle(x, up, 7, { fill: 1, step: 1 }),
    circle(x, down, 7, { fill: 1, step: 1 }),
    words(at, up, says[0], { side, bold: true, step: 1 }),
    words(at, down, says[1], { side, bold: true, step: 1 }),
    line([x, up], [x, down], { step: 2, ink: 0 }),
    words(at, 98, says[2], { side, bold: true, step: 2 }),
  );
};
/** x³ + x − 1, which only climbs. */
const rising = plot("The curve of x³ + x − 1 climbs all the way and cuts the number line once, between 0 and 1.", -1.6, 1.6, -4, 3, [{ f: (x) => x ** 3 + x - 1 }], {
  across: [[-1, "−1"], [1, "1"]],
  dots: [[0.6823, 0, ""]],
});

/** MHT-CET Quadratic Equations. From the past questions. */
export const CET_MATHS_QUADRATIC_EQUATIONS = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Quadratic Equations", slug: "cet-maths-quadratic-equations" },
  [
    {
      title: "Roots without solving",
      goal: "Use the sum, product and discriminant, and count the real roots of a cubic.",
      recall: [
        ask("Factorise", "Solve $x^2 - 5x + 6 = 0$.", "x = 2 or 3.", undefined, after(curve(1, -5, 6, 0, 5))),
        ask("A negative root", r`Write $\sqrt{-12}$ using $i$.`, r`$2\sqrt3\,i$.`, r`$\sqrt{-12} = \sqrt{12}\sqrt{-1}$.`),
      ],
      basic: [
        ask("Does it cut?", "How many real roots has $x^2 - 2x + 5 = 0$?", "None. (x − 1)² + 4 is never 0.", r`$D = 4 - 20 = -16$. The roots are $1 \pm 2i$.`, after(curve(1, -2, 5, -2, 4))),
        idea("Sum, product, discriminant", r`\alpha+\beta = -\tfrac ba, \quad \alpha\beta = \tfrac ca, \quad D = b^2 - 4ac`, ["D > 0: two real roots. D = 0: equal roots.", r`D < 0: a pair $p \pm iq$, when a, b, c are real.`, "Sum S and product P give $x^2 - Sx + P = 0$."], curve(1, -6, 8, 0, 6)),
        ask("The gap", r`Roots of $x^2 - 6x + 5 = 0$ are $\alpha, \beta$. Find $(\alpha - \beta)^2$ without solving.`, "36 − 20 = 16.", r`$S^2 - 4P = 6^2 - 4(5)$. The roots are 1 and 5.`, after(curve(1, -6, 5, 0, 6))),
        idea("Difference of the roots", r`(\alpha-\beta)^2 = S^2 - 4P = \frac{D}{a^2}`, [r`So $\alpha - \beta = \pm\dfrac{\sqrt D}{a}$.`, "If D < 0, the difference is imaginary.", "For a pair p ± iq, the difference is 2iq."], pair(1, 2, ["1 + 2i", "1 − 2i", "4i"])),
        q("4bff0376-0c70-4e50-895d-307dcc6b89b6", after(pair(-1, Math.sqrt(3), ["−1 + i√3", "−1 − i√3", "2i√3"])), { trap: r`$2\sqrt3$ is only the size of the gap. $D$ is below 0, so the difference carries $i$.`, faster: r`Just $\sqrt D$ with $a = 1$: $\sqrt{4 - 16} = 2i\sqrt3$.` }),
      ],
      build: [
        ask("Squares of roots", r`$\alpha, \beta$ are roots of $x^2 - 3x + 1 = 0$. Find $\alpha^2 + \beta^2$.`, "9 − 2 = 7.", r`$\alpha^2+\beta^2 = S^2 - 2P$.`, after(curve(1, -3, 1, -0.5, 3.5))),
        q("2dd5c1f9-f77f-4393-9992-624fea8b9a49", after(plot("The sum of the squares of the roots, (a − 1)² + 1, is least at a = 1.", -1.5, 4, 0, 8, [{ f: (a) => (a - 1) ** 2 + 1 }], { across: [[1, "a = 1"]], upright: [1], dots: [[1, 1, ""]] })), { trap: r`$S^2 = (a-2)^2$ alone is least at $a = 2$. The $-2P$ part moves it.`, faster: "Put a = 2, 1, 4, 0 in S² − 2P: 2, 1, 10, 2. The least is at a = 1." }),
        idea("Three roots of a cubic", r`ax^3 + bx^2 + cx + d = 0`, [r`$\alpha+\beta+\gamma = -\dfrac ba$`, r`$\alpha\beta+\beta\gamma+\gamma\alpha = \dfrac ca$`, r`$\alpha\beta\gamma = -\dfrac da$`, "Two roots given: one relation gives the third."], plot("A cubic cuts the number line at three points, its roots α, β and γ.", -1.6, 3.6, -6, 9, [{ f: (x) => (x + 1) * (x - 2) * (x - 3) }], { dots: [[-1, 0, "α"], [2, 0, "β"], [3, 0, "γ"]] })),
        ask("The third root", r`Two roots of $x^3 - 6x^2 + 11x - 6 = 0$ are 1 and 2. Find the third.`, "3, as the three roots add to 6.", r`$1 + 2 + \gamma = 6$.`, after(plot("The curve of x³ − 6x² + 11x − 6 cuts the number line at 1, 2 and 3.", 0.4, 3.6, -1, 1, [{ f: (x) => (x - 1) * (x - 2) * (x - 3) }], { dots: [[1, 0, "1"], [2, 0, "2"], [3, 0, "3"]] }))),
      ],
      exam: [
        ask("Only climbing", "Can $x^3 + 3x = 0$ have two different real roots?", "No. It always climbs, so it cuts once, at 0.", r`$f'(x) = 3x^2 + 3 > 0$.`, after(polyCurve([1, 0, 3, 0], [0], { from: -2, to: 2 }))),
        idea("Counting real roots of a cubic", undefined, ["A cubic with real numbers has at least one real root.", "Change of sign between two points: a root lies between.", r`$f'(x) > 0$ everywhere: it only climbs, so only one root.`], plot("The curve of x³ + x − 4 is below the number line at 1 and above it at 2, so a root lies between.", 0, 2.4, -3, 7, [{ f: (x) => x ** 3 + x - 4 }], { across: [[1, "x = 1"], [2, "x = 2"]], dots: [[1, -2, ""], [2, 6, ""]] })),
        q("848eaa9b-dd74-4896-b949-002d8719135c", after(rising), { trap: "Degree 3 does not mean three real roots. Complex roots also count in the degree.", faster: r`No graph needed: $x^3$ and $x$ both only rise. An odd degree cuts at least once. So exactly one.` }),
        ask("Change the roots", r`$\alpha + \beta = 5$ and $\alpha + 4\beta = 11$. Find $\alpha\beta$.`, "β = 2, α = 3, so 6.", "Take one from the other: 3β = 6.", after(numberLine(0, 6, [2, "β = 2"], [3, "α = 3"]))),
        q("431afc97-45bf-4e16-ac09-0b7bd1b213ad", after(plot("Two curves, x² − 7x + 6 with roots 6 and 1, and x² − 5x + 6 with roots 3 and 2, start at the same height 6.", 0, 7, -7, 9, [{ f: (x) => x * x - 7 * x + 6 }, { f: (x) => x * x - 5 * x + 6 }], { across: [[0.7, "1"], [6.3, "6"]], up: [[6, "r"]], dots: [[0, 6, ""], [1, 0, ""], [6, 0, ""]] })), { trap: r`One option has $(q - 2p)$ in place of $(2p - q)$. That flips the sign of $r$.`, faster: "Take α = 2, β = 1: p = 3, q = 3, r = 2. Only the option with (2p − q)(2q − p) gives 2." }),
      ],
      close: [
        wrong("Missing the i", r`$x^2 + 2x + 4 = 0$: $\alpha - \beta = \sqrt{12}$.`, r`$D = -12$, so $\alpha - \beta = \sqrt{-12} = 2\sqrt3\,i$.`, pair(-1, Math.sqrt(3), ["−1 + i√3", "−1 − i√3", "2i√3"])),
        recap("Sum −b/a, product c/a. Do not solve first.", "Squares: S² − 2P. Gap squared: S² − 4P.", "Cubic: sum −b/a, pairs c/a, product −d/a.", "A cubic that only climbs has one real root."),
        ...homework("0f23623d-96f9-46d0-8904-05d07547971a"),
      ],
    },
  ]
);
