import { circle, figure, line, numberLine, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const PI = Math.PI;
/** A circle of radius 1 with axes and a spoke for each angle in degrees. */
function spokes(alt: string, ...list: [deg: number, says: string][]): FigurePicture {
  const [ox, oy, R] = [280, 135, 100];
  const at = (d: number, far = R): [number, number] => [ox + far * Math.cos((d * PI) / 180), oy - far * Math.sin((d * PI) / 180)];
  return figure(
    alt,
    280,
    circle(ox, oy, R, { fill: 0 }),
    line([ox - R - 30, oy], [ox + R + 30, oy]),
    line([ox, oy - R - 20], [ox, oy + R + 20]),
    list.flatMap(([d, says], i): Shape[] => {
      const [x, y] = at(d);
      const [lx, ly] = at(d, R + 16);
      const c = Math.cos((d * PI) / 180);
      return [
        line([ox, oy], [x, y], { step: i + 1 }),
        line([x, y], [x, oy], { dashed: true, step: i + 1 }),
        circle(x, y, 7, { fill: 1, step: i + 1 }),
        words(lx, ly, says, { side: c > 0.3 ? "start" : c < -0.3 ? "end" : "middle", bold: true, step: i + 1 }),
      ];
    }),
  );
}
/** y = f(x) over 0 to a full run in radians, with the level line and the points where they meet. */
const meets = (alt: string, f: (x: number) => number, to: number, level: number, xs: number[], low = -1.5, high = 1.5, says = "2π") =>
  graph(alt, { from: 0, to, low, high, curves: [{ f }], level: [level], dots: xs.map((x): [number, number, string] => [x, level, ""]), across: [[to, says]] });
/** A quadratic in one ratio, with the roots that count. */
const roots = (alt: string, f: (t: number) => number, from: number, to: number, low: number, high: number, at: [number, string][]) =>
  graph(alt, { from, to, low, high, curves: [{ f }], dots: at.map(([t, says]): [number, number, string] => [t, 0, says]) });

/** NDA Trigonometric Equations. */
export const NDA_TRIG_EQUATIONS = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Trigonometric Equations", slug: "nda-trig-equations" },
  [
    {
      title: "General solutions and counting",
      goal: "Solve a basic trig equation and count its answers in a range.",
      recall: [
        ask("Two answers", r`Which θ from 0° to 360° have $\sin\theta = \frac12$?`, "30° and 150°.", undefined, after(spokes("Spokes at 30 and 150 degrees.", [30, "30°"], [150, "150°"]))),
        ask("Which quarters?", r`In which quarters is $\cos\theta$ negative?`, "The second and third.", undefined, after(spokes("Spokes at 135 and 225 degrees, both on the left.", [135, "135°"], [225, "225°"]))),
      ],
      basic: [
        ask("Again and again", r`Give every θ with $\tan\theta = 1$.`, r`$\theta = n\pi + \frac{\pi}{4}$.`, "tan repeats every half turn.", after(spokes("Tan is 1 at 45 and 225 degrees.", [45, "π/4"], [225, "5π/4"]))),
        idea("Three general forms", r`\sin\theta=\sin\alpha:\ \theta = n\pi+(-1)^n\alpha`, [r`cos θ = cos α: θ = 2nπ ± α.`, "tan θ = tan α: θ = nπ + α.", "Only sine carries (−1) to the power n."], meets("y = sin x meets y = one half twice in a full turn.", Math.sin, 2 * PI, 0.5, [PI / 6, (5 * PI) / 6])),
        q("90352246-69b2-4e65-bb79-cc76106c420d", { faster: r`$\csc x + \cot x = \cot\frac x2$, so $\frac x2 = 30^\circ$.`, trap: "Squaring adds false roots. Use cot of the half angle." }),
        q("3f95cc8b-a093-4249-9761-1c62fa9c03f6", after(spokes("Sin squared three quarters gives 60 and 120 degrees.", [60, "60°"], [120, "120°"])), { faster: "3x is 180° or 360°, so tan 3x = 0." }),
        q("70716863-d807-4f8b-b9bb-18f854e708ec", after(spokes("Tan squared is 1 at four places.", [45, "45°"], [135, "135°"], [225, "225°"], [315, "315°"])), { faster: "tan² + cot² = 2 only when tan² = 1." }),
      ],
      build: [
        idea("Count in a range", undefined, ["Reduce to one ratio equal to a number.", "Stretch the range when the angle is 2x or 3x.", "Throw out places where the question is undefined."], graph("y = sin 2x meets y = minus 1 twice between minus pi and pi.", { from: -PI, to: PI, low: -1.5, high: 1.5, curves: [{ f: (x) => Math.sin(2 * x) }], level: [-1], dots: [[-PI / 4, -1, ""], [(3 * PI) / 4, -1, ""]], across: [[-PI, "−π"], [PI, "π"]] })),
        q("bbcd28b8-9cad-4d54-8296-48c335ae6252", after(meets("y = cos 2x meets y = one half four times in a full turn.", (x) => Math.cos(2 * x), 2 * PI, 0.5, [PI / 6, (5 * PI) / 6, (7 * PI) / 6, (11 * PI) / 6])), { faster: r`It is $1 - 2\cos 2x = 0$, so $\cos 2x = \frac12$.` }),
        q("34d51d00-8d3e-4e85-926e-2e75ec4156cd", after(spokes("Only 30 degrees fits from 0 to 90.", [30, "π/6"])), { trap: "sin x = −1 gives x = 3π/2, outside the range. At π/2 the question is undefined." }),
        q("fae344eb-0c00-46b5-8385-7dd4e4740dc5", after(spokes("Cot minus root 3 and cosec minus 2 meet at minus 30 degrees only.", [-30, "-30°"])), { faster: "cosec = −2 means sin = −½. cot negative means the fourth quarter." }),
        q("34151393-b687-4e0a-9850-f77b0cd0c5c5", after(numberLine(-3, 3, [-2, "-2"], [2, "2"])), { trap: "Count the whole numbers k, not the answers for x. 2k + 1 lies from −2 to 2." }),
      ],
      exam: [
        q("924eb7b4-8e3f-466b-95c6-25460a3487c5", after(spokes("cos = plus or minus 1 at 0 and 180 degrees.", [0, "0"], [180, "π"])), { faster: "x = 0 and x = π both work, x = π/2 does not: only nπ holds both." }),
        q("77064735-8913-4e08-8595-3279fe0297e5", { faster: "Try θ = 0: tan 45° = 1 = 1 + sin 0. So cos 2θ = 1." }),
        challenge("a297ade2-1b58-4b48-8a86-957a9a06acee", { faster: r`$\sin 3\theta - \sin\theta = 2\cos 2\theta\sin\theta$: count 3 zeros and 4 zeros.`, trap: "Dividing by sin θ loses the answers 0, π and 2π." }),
      ],
      close: [
        wrong("Cos with (−1) to the n", r`$\cos\theta = \cos\alpha \Rightarrow \theta = n\pi+(-1)^n\alpha$`, r`$\theta = 2n\pi \pm \alpha$`, spokes("Cos is the same at alpha and minus alpha.", [50, "α"], [-50, "-α"])),
        recap("sin: nπ + (−1)ⁿα. cos: 2nπ ± α. tan: nπ + α.", "Reduce, then count in the stretched range.", "Check that every root keeps the question defined."),
        ...homework("e5bdd0fe-e114-4dd0-8c91-dc7703d284b1", "16834f81-8de4-468a-97e1-e7439e838d0e", "406c6979-c3fb-4ba5-a0d5-6c0b33b14999", "84bba3f2-11eb-489b-ba26-24c15fbe2ff6", "242cd12d-61fa-4a83-a92b-5a5335f33590", "40ad6c58-6d69-414c-9d72-b3be217a4a6c"),
      ],
    },
    {
      title: "Quadratics, logs and two equations",
      goal: "Use sum and product of roots, and solve log and paired equations.",
      recall: [
        ask("Roots", r`Roots of $x^2 - 5x + 6 = 0$: what are their sum and product?`, "5 and 6.", undefined, roots("y = x² − 5x + 6 cuts the axis at 2 and 3.", (x) => x * x - 5 * x + 6, 1, 4, -1, 3, [[2, "2"], [3, "3"]])),
        ask("Tan of a sum", r`$\tan A + \tan B = 1 - \tan A\tan B$. What is $\tan(A+B)$?`, "1.", undefined, after(spokes("A plus B is 45 degrees.", [45, "A + B"]))),
      ],
      basic: [
        ask("Trig roots", r`$\tan 20^\circ$ and $\tan 25^\circ$ are roots of $x^2+px+q=0$. What is $\tan 45^\circ$ in p and q?`, r`$1 = \frac{-p}{1-q}$.`, "Sum is −p, product is q.", after(spokes("20 and 25 degrees add to 45.", [20, "20°"], [45, "45°"]))),
        idea("Sum and product", r`\tan(\alpha+\beta) = \frac{S}{1-P}`, ["S = −b/a and P = c/a.", "sin and cos roots: use (sin + cos)² = 1 + 2 sin cos.", "cot roots: cot(α + β) = (P − 1) ÷ S."], roots("y = x² − 3x + 2 cuts the axis at 1 and 2.", (x) => x * x - 3 * x + 2, 0, 3, -1, 3, [[1, "1"], [2, "2"]])),
        q("2a173b28-5644-4870-9d44-6561df40c128", { trap: "3 is the sum of the roots, not cot(α+β). For cot roots use (P − 1) ÷ S.", faster: "cot roots 1 and 2: (1 × 2 − 1) ÷ (1 + 2) = 1/3." }),
        q("6f86d8d9-cbff-4c2f-8b68-9dc0d8d06f02", { faster: "19° + 26° = 45°, so −p = 1 − q, giving q − p = 1." }),
        q("a4b11c7f-9349-46fc-9e60-a61a729285a7", after(spokes("Cos is plus and minus root 3 over 2.", [30, "α"], [150, "β"])), { faster: "α = 30°, β = 150°: sec α sec β = −4/3." }),
        q("c4de8316-3799-4495-ab20-78f62f6f26d1", { faster: "Try θ = 45°: x² − √2x + ½ = 0. Only a² − b² + 2ac is 0." }),
      ],
      build: [
        idea("Logs and t + 1/t", r`t + \frac1t = 2 \iff t = 1`, ["A log base must be positive and not 1.", "The number inside the log must be positive.", "So sin x = cos x in the first quarter."], meets("y = sin x meets y = cos x at 45 degrees.", (x) => Math.sin(x) - Math.cos(x), PI / 2, 0, [PI / 4], -1.2, 1.2, "π/2")),
        q("76ab3da7-a4af-4462-b872-f1cb934fa312", { faster: "The log is 1, so sin x = cos x." }),
        q("c5f994ab-38be-4eca-bf6b-386753c6e26f", { faster: "The two logs are reciprocals, so their sum 2 means each is 1: sin x = cos x." }),
        q("a6087879-ff2c-4426-9870-8ff5120e6d3e", { faster: "(1 + tan A)(1 + tan B) = 2 means tan(A + B) = 1. Here A + B = 10θ." }),
        q("7e75d48e-2248-4664-997a-2bae8863d432", after(meets("y = 6cos²x − 10cos x + 4 meets zero 8 times from 0 to 5 pi.", (x) => 6 * Math.cos(x) ** 2 - 10 * Math.cos(x) + 4, 5 * PI, 0, [0, 0.8411, 5.4421, 2 * PI, 7.1243, 11.7253, 4 * PI, 13.4075], -2, 21, "5π")), { trap: "cos x = 2/3 gives one root in the last half turn, not two." }),
      ],
      exam: [
        idea("Two equations together", undefined, ["Keep only the angles that satisfy both.", "sin(A+B) = 1 and 2 sin(A−B) = 1 give A + B and A − B.", "Sum to product often cancels a factor."]),
        q("9426bca8-401d-4e8f-a14b-ed91a7f83346", { faster: r`Test $\frac{\pi}{2}$: then $\cos 2B = \sin A$, so $\sin A = \frac13$, and the second fact holds too.` }),
        challenge("857d43cf-d8f5-4bd0-898c-462b31d25028", after(meets("The sum of the four cosines meets zero 7 times from 0 to 2 pi.", (x) => Math.cos(x) + Math.cos(2 * x) + Math.cos(3 * x) + Math.cos(4 * x), 2 * PI, 0, [PI / 5, PI / 2, (3 * PI) / 5, PI, (7 * PI) / 5, (3 * PI) / 2, (9 * PI) / 5], -2.5, 4.5)), { faster: r`Pair ends: the sum is $4\cos\frac x2\cos x\cos\frac{5x}{2}$. Count each zero once.`, trap: "x = π is a root of two factors. Count it once." }),
      ],
      close: [
        wrong("Sum of roots", r`$\tan\alpha+\tan\beta = \frac{b}{a}$`, r`$\tan\alpha+\tan\beta = -\frac{b}{a}$, and the product is $\frac ca$.`, roots("y = x² − 3x + 2 cuts the axis at 1 and 2.", (x) => x * x - 3 * x + 2, 0, 3, -1, 3, [[1, "1"], [2, "2"]])),
        recap("Sum −b/a, product c/a.", "Logs: check the base and the inside.", "Two equations: keep the common angles.", "Reciprocal terms adding to 2 are both 1."),
        ...homework("a472e5b4-e5a9-4081-b3eb-c65cf859b192", "9b427abc-8e79-48a9-b2ac-bb685013ddec", "029459f5-5977-4aa1-8115-e09501881bb6", "ebed4aba-1999-43b5-a2d1-e6c057109b64", "5e284157-d5d9-43f9-ad4f-f8481cc545b3", "e8c2e183-b9d9-4311-b80d-b6701b713c55"),
      ],
    },
  ]
);
