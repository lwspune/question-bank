import { box, circle, figure, line, numberLine, rightAngle, sector, words } from "../figures";
import { triangle } from "../geometry";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { triangleABC, triangleCircle } from "../triangleFigures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const PI = Math.PI;
const deg = (x: number) => (x * 180) / PI;
const rad = (d: number) => (d * PI) / 180;

/** A circle of radius 1 with axes and a spoke for each angle in degrees. */
function spokes(alt: string, ...list: [deg: number, says: string][]): FigurePicture {
  const [ox, oy, R] = [280, 135, 100];
  const at = (d: number, far = R): [number, number] => [ox + far * Math.cos(rad(d)), oy - far * Math.sin(rad(d))];
  return figure(
    alt,
    280,
    circle(ox, oy, R, { fill: 0 }),
    line([ox - R - 30, oy], [ox + R + 30, oy]),
    line([ox, oy - R - 20], [ox, oy + R + 20]),
    list.flatMap(([d, says], i): Shape[] => {
      const [x, y] = at(d);
      const [lx, ly] = at(d, R + 20);
      const c = Math.cos(rad(d));
      return [
        line([ox, oy], [x, y], { step: i + 1 }),
        line([x, y], [x, oy], { dashed: true, step: i + 1 }),
        circle(x, y, 7, { fill: 1, step: i + 1 }),
        words(lx, ly, says, { side: c > 0.3 ? "start" : c < -0.3 ? "end" : "middle", bold: true, step: i + 1 }),
      ];
    }),
  );
}
/** Angles laid one after another from the right, each in its own colour, with a key. */
function stack(alt: string, ...parts: [deg: number, says: string][]): FigurePicture {
  const [ox, oy, R] = [170, 150, 125];
  let from = 0;
  const slices = parts.flatMap(([d, says], i): Shape[] => {
    const [a, b] = [from, from + d];
    from = b;
    const y = 60 + i * 42;
    return [
      sector(ox, oy, R, 1.25 - b / 360, 1.25 - a / 360, { fill: i % 3, step: i + 1 }),
      box(340, y - 10, 20, 20, { fill: i % 3, step: i + 1 }),
      words(372, y, says, { side: "start", bold: true, step: i + 1 }),
    ];
  });
  return figure(alt, from > 180 ? 290 : 190, line([ox - R - 10, oy], [ox + R + 10, oy]), line([ox, oy], [ox, oy - R - 10]), slices);
}
/** Lines of working that come in one after another. */
const chain = (alt: string, ...rows: string[]): FigurePicture =>
  figure(alt, rows.length * 44 + 20, rows.map((t, i) => words(280, 32 + i * 44, t, { bold: i === rows.length - 1, step: i + 1 })));
/** The picture with more drawn on top. */
const tag = (picture: FigurePicture, ...more: Shape[]): FigurePicture => ({ ...picture, shapes: [...picture.shapes, ...more] });
/** y = f(x) from 0 to `to` radians with a level line and the meeting points. */
const meets = (alt: string, f: (x: number) => number, to: number, says: string, level: number, xs: number[], low: number, high: number) => {
  const plan = graph(alt, { from: 0, to, low, high, curves: [{ f }], level: [level], dots: xs.map((x): [number, number, string] => [x, f(x), ""]) });
  const [, [right, axis]] = (plan.shapes[0] as Extract<Shape, { type: "line" }>).at;
  // Below the axis when the curve comes down to the end from above, else above it.
  return tag(plan, words(right + 6, axis + (f(to * 0.98) > Math.max(0, low) ? 20 : -20), says));
};
/** sin⁻¹ and cos⁻¹ together, in degrees. A value below zero is written under its dot, clear of the axis. */
const pair = (...dots: [number, number, string][]) => {
  const plan = graph("sin inverse x rises and cos inverse x falls; together they make 90 degrees.", { from: -1.25, to: 1.25, low: -100, high: 190, curves: [{ f: (x) => deg(Math.asin(x)), says: "sin⁻¹" }, { f: (x) => deg(Math.acos(x)) }], dots: [...dots.map(([x, y, says]): [number, number, string] => [x, y, y < 0 ? "" : says]), [0.6, deg(Math.acos(0.6)), "cos⁻¹"]], across: [[-1, "-1"]] });
  const marks = plan.shapes.filter((s): s is Extract<Shape, { type: "circle" }> => s.type === "circle");
  return tag(plan, ...dots.flatMap(([, y, says], i) => (y < 0 ? [words(marks[i].x + 38, marks[i].y + 16, says, { bold: true, step: marks[i].step })] : [])));
};
/** A right triangle true to its sides: across, up, slant. */
const right = (across: number, up: number, says: [string, string, string], angle = "θ") => triangle(deg(Math.atan(up / across)), says, angle);
/** A triangle true to its sides BC, CA, AB. */
const tri = (a: number, b: number, c: number, says: [string, string, string] = [`${a}`, `${b}`, `${c}`]) => triangleABC({ sides: [a, b, c], says });
/** The circle around a flat triangle, with R written above its radius, off the side AB. */
const radiusAbove = (sides: [number, number, number]): FigurePicture => {
  const plan = triangleCircle(sides, "around", "R");
  return { ...plan, shapes: plan.shapes.map((s) => (s.type === "words" && s.text === "R" ? { ...s, x: s.x - 28, y: s.y - 18 } : s)) };
};
/** A triangle true to its angles at A, B, C. */
const shaped = (A: number, B: number, C: number, says: [string, string, string] = ["a", "b", "c"]) => tri(Math.sin(rad(A)), Math.sin(rad(B)), Math.sin(rad(C)), says);
/** One pole and three sun rays, shadows p, 2p and 3p. */
const shadows = (): FigurePicture =>
  figure(
    "A tree of height p with shadows of length p, 2p and 3p; the rays make smaller angles as the shadow grows.",
    240,
    line([60, 200], [500, 200]),
    line([100, 200], [100, 80]),
    rightAngle([100, 200], [100, 80], [500, 200]),
    words(88, 140, "p", { side: "end", bold: true }),
    [1, 2, 3].flatMap((k): Shape[] => [
      line([100, 80], [100 + 120 * k, 200], { step: k, ink: k - 1 }),
      words(100 + 120 * k, 222, k === 1 ? "p" : `${k}p`, { bold: true, step: k }),
    ]),
  );

/** MHT-CET Maths, Trigonometric Functions. */
export const CET_MATHS_TRIGONOMETRIC_FUNCTIONS = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Trigonometric Functions", slug: "cet-maths-trigonometric-functions" },
  [
    {
      title: "Principal and general solutions",
      goal: "Find the angles in one turn, then write every angle that works.",
      recall: [
        ask("Past 180", r`What is $\sin 210^\circ$?`, r`$-\frac12$.`, "It is 30° below the left side of the axis.", after(spokes("A spoke at 210 degrees.", [210, "210°"]))),
        ask("Two angles", r`$\cos\theta = \frac12$ with $0 \le \theta < 2\pi$. Which θ?`, r`$\frac{\pi}{3}$ and $\frac{5\pi}{3}$.`, undefined, after(spokes("Spokes at 60 and 300 degrees.", [60, "π/3"], [300, "5π/3"]))),
      ],
      basic: [
        ask("How many angles", r`How many θ in one turn have $\tan\theta = 1$?`, r`Two: $\frac{\pi}{4}$ and $\frac{5\pi}{4}$.`, "tan is plus in the first and third quarters.", after(spokes("Spokes at 45 and 225 degrees lie on one line.", [45, "π/4"], [225, "5π/4"]))),
        idea("Principal solutions", undefined, [r`Principal solutions are those in $[0, 2\pi)$.`, "Find the small angle to the axis first.", "Then use the signs of the quarters.", r`Turn sec and cosec into cos and sin.`], spokes("The small angle 30 degrees placed in all four quarters.", [30, "30°"], [150, "150°"], [210, "210°"], [330, "330°"])),
        q("1d26f94c-d26c-4e04-aefd-f65ec2b2cfc9", after(spokes("The two angles whose sine is minus a half.", [210, "7π/6"], [330, "11π/6"])), { trap: r`$\frac{\pi}{6}, \frac{5\pi}{6}$ is for $\csc\theta = +2$.`, faster: "sin is minus, so both angles are below the axis. Only one option has that." }),
        q("c5fead94-67d9-4372-b2c6-156d778e8f29", after(spokes("The two angles whose cosine is minus root 3 by 2.", [150, "5π/6"], [210, "7π/6"])), { trap: r`$\frac{2\pi}{3}, \frac{4\pi}{3}$ is for $\sec\theta = -2$. Here $\cos\theta = -\frac{\sqrt3}{2}$.` }),
        q("baa1a8b4-de91-4656-a7d0-cf879b06a89b", after(spokes("Cosine minus a half at 120 and 240 degrees.", [120, "2π/3"], [240, "4π/3"])), { trap: r`$5 + 3\sin\theta = 0$ needs $\sin\theta = -\frac53$. No angle has that.` }),
      ],
      build: [
        idea("General solutions", r`\sin\theta = \sin\alpha \Rightarrow \theta = n\pi + (-1)^n\alpha`, [r`$\cos\theta = \cos\alpha$ gives $2n\pi \pm \alpha$.`, r`$\tan\theta = \tan\alpha$ gives $n\pi + \alpha$.`, r`$(-1)^n$ belongs to sin only.`], meets("The curve sin x meets the level one half again and again.", Math.sin, 4 * PI, "4π", 0.5, [PI / 6, (5 * PI) / 6, (13 * PI) / 6, (17 * PI) / 6], -1.5, 1.5)),
        q("9b3420c5-7285-40a0-953b-33e97fafc314", after(spokes("The common angle 210 degrees.", [210, "7π/6"])), { faster: "sin is minus and tan is plus: third quarter. Only one option is there." }),
        q("3e7c38c5-06df-46f5-bb08-d71535b3844f", after(spokes("cot is √3 at 30 and 210 degrees, sec is minus at 150 and 210; both hold only at 210.", [30, "cot"], [150, "sec"], [210, "both"])), { trap: r`$\frac{5\pi}{6}$ has the right sec but $\cot = -\sqrt3$.` }),
        q("551acdbe-0e16-44e9-800b-fb0809ad83d5", after(meets("tan 3θ equals cot θ where cos 4θ is zero: at odd multiples of π by 8.", (x) => Math.cos(4 * x), PI, "π", 0, [PI / 8, (3 * PI) / 8, (5 * PI) / 8, (7 * PI) / 8], -1.5, 1.5)), { faster: r`Put $\theta = \frac{\pi}{8}$: $\tan\frac{3\pi}{8} = \cot\frac{\pi}{8}$. Only one option holds $\frac{\pi}{8}$.` }),
      ],
      exam: [
        q("c4571839-2353-41ca-b12c-9c98c6913e58", after(meets("cos 4θ minus cos 3θ is zero at 0, 2π/7, 4π/7 and 6π/7.", (x) => Math.cos(4 * x) - Math.cos(3 * x), PI, "π", 0, [0, (2 * PI) / 7, (4 * PI) / 7, (6 * PI) / 7], -2.4, 2.4)), { trap: r`$n\pi$ looks easy, but $\theta = \pi$ gives $\cos 4\pi = 1$, $\cos 3\pi = -1$.` }),
        q("2d6d4a4b-396b-4eef-85e2-591010f5b6ce", after(spokes("The four angles nπ plus or minus π by 6.", [30, "π/6"], [150, "5π/6"], [210, "7π/6"], [330, "11π/6"])), { faster: r`$\theta = 30^\circ$ works: $\cot 30^\circ\cot 60^\circ = 1$. $60^\circ$ does not.`, trap: r`$\theta = \frac{\pi}{2}$ solves $\tan 2\theta = \cot\theta$, but $\cot 2\theta$ does not exist there.` }),
        q("24b76023-4284-4d0a-9878-f35a30fb15c5", after(chain("3x minus π by 4 equals nπ plus π by 3, then divide by 3.", "tan(3x − π/4) = √3", "3x − π/4 = nπ + π/3", "3x = nπ + 7π/12", "x = nπ/3 + 7π/36")), { trap: "3 is p alone and 36 is q alone. The question asks p ÷ q." }),
        challenge("f295d117-d453-456c-8de3-c8311f8a5dbf", after(spokes("Multiples of π by 3 are the angles that stay.", [0, "0"], [60, "π/3"], [120, "2π/3"], [180, "π"], [240, "4π/3"], [300, "5π/3"])), { trap: r`$\frac{n\pi}{6}$ holds $\frac{\pi}{6}$, where $\tan 3\theta$ does not exist.` }),
      ],
      close: [
        wrong("Using the sine pattern for cosine", r`$\cos\theta = \cos\alpha$ so $\theta = n\pi + (-1)^n\alpha$.`, r`$\cos\theta = \cos\alpha$ so $\theta = 2n\pi \pm \alpha$.`, spokes("cos is the same at plus 60 and minus 60 degrees.", [60, "α"], [-60, "−α"])),
        recap("Principal: one turn. General: every turn.", r`sin: $n\pi + (-1)^n\alpha$. cos: $2n\pi \pm \alpha$. tan: $n\pi + \alpha$.`, "Throw out angles where a ratio does not exist."),
        ...homework("fcab85e7-c478-4873-b57b-ec6cff8072e2", "1f81f5ec-82d3-41f0-ba04-50ca445913a2", "90459278-7858-4f2e-953b-e73716db0b46", "03218c62-d1ec-457e-9d36-e94d59beb66f", "d9fed825-5634-415e-a1e8-2d7c582abffa", "3a3ba708-d14b-4f17-848e-83432eaf938b"),
      ],
    },
    {
      title: "Quadratics, factors and one wave",
      goal: "Solve by a quadratic, by factors or by one wave, and drop the false roots.",
      recall: [
        ask("Factorise", r`Factorise $2s^2 + s - 1$.`, r`$(2s - 1)(s + 1)$.`, undefined, after(graph("The parabola 2s squared plus s minus 1 cuts the axis at minus 1 and one half.", { from: -1.6, to: 1.1, low: -1.5, high: 3, curves: [{ f: (s) => 2 * s * s + s - 1 }], dots: [[-1, 0, "−1"], [0.5, 0, "1/2"]] }))),
        ask("Is it possible?", r`Can $\sin x = 2$?`, r`No. $-1 \le \sin x \le 1$.`, undefined, after(meets("The curve of sin x never reaches 2.", Math.sin, 2 * PI, "2π", 2, [], -1.5, 2.5))),
      ],
      basic: [
        ask("Change it", r`Write $\cos^2 x$ using only $\sin x$.`, r`$1 - \sin^2 x$.`, undefined, after(right(4, 3, ["cos x", "sin x", "1"], "x"))),
        idea("One ratio only", r`\cos^2 x = 1 - \sin^2 x`, ["Write everything in sin, or everything in cos.", "Factorise the quadratic.", r`Reject values outside $[-1, 1]$.`, "Reject angles where tan or sec do not exist."], tag(graph("A quadratic in s with one root inside the strip from minus 1 to 1 and one outside.", { from: -1.6, to: 2.4, low: -2.5, high: 4, curves: [{ f: (s) => 3 * s * s - 7 * s + 2 }], upright: [-1, 1], dots: [[1 / 3, 0, ""], [2, 0, ""]] }), words(194, 172, "keep", { bold: true }), words(510, 172, "reject", { bold: true }))),
        q("6ca38331-6f4b-4984-ac38-d39060ee3542", after(graph("8c squared plus 14c plus 5 has roots minus one half and minus five quarters.", { from: -1.6, to: 0.2, low: -2, high: 5, curves: [{ f: (c) => 8 * c * c + 14 * c + 5 }], upright: [-1], dots: [[-1.25, 0, "−5/4"], [-0.5, 0, "−1/2"]] })), { faster: r`$\cos\theta$ must be minus. Only one option has both angles on the left side.` }),
        q("c265c864-5758-4c9a-ab61-0a80ffb8025b", after(meets("sin x is one half four times from 0 to 3π.", Math.sin, 3 * PI, "3π", 0.5, [PI / 6, (5 * PI) / 6, (13 * PI) / 6, (17 * PI) / 6], -1.5, 1.5)), { trap: r`$[0, 3\pi]$ has two upper humps, so there are 4 roots, not 2.` }),
        q("14be31fb-9be3-45b0-9d01-74bf8286e0e3", after(spokes("Sine one half at 30 and 150 degrees; 270 degrees is rejected.", [30, "π/6"], [150, "5π/6"], [270, "no tan"])), { trap: r`3 counts $\sin x = -1$, but then $\cos x = 0$ and $\tan x$ does not exist.` }),
      ],
      build: [
        idea("Factors, or one wave", r`a\cos x + b\sin x = R\cos(x - \phi)`, [r`$\sin C + \sin D = 2\sin\frac{C+D}{2}\cos\frac{C-D}{2}$.`, "Move all to one side, then factorise.", r`$R = \sqrt{a^2 + b^2}$.`, r`It has a solution only if $|c| \le R$.`], graph("cos x plus sin x is one wave of height root 2.", { from: 0, to: 2 * PI, low: -1.8, high: 1.8, curves: [{ f: (x) => Math.cos(x) + Math.sin(x) }], level: [1.414], across: [[2 * PI, "2π"]] })),
        q("48b73332-b861-4bfe-9bcf-fb184e263241", after(meets("sin x plus sin 5x minus sin 3x is zero at π by 6 and π by 3.", (x) => Math.sin(x) + Math.sin(5 * x) - Math.sin(3 * x), PI / 2, "π/2", 0, [PI / 6, PI / 3], -1.8, 2.2)), { trap: r`Cancelling $\sin 3x$ loses $x = \frac{\pi}{3}$.` }),
        q("d4ed9dd1-8154-4241-aed6-bae0f428242e", after(meets("cos x minus sin x is minus 1 six times from 0 to 6π.", (x) => Math.cos(x) - Math.sin(x), 6 * PI, "6π", -1, [PI / 2, PI, (5 * PI) / 2, 3 * PI, (9 * PI) / 2, 5 * PI], -1.8, 1.8)), { trap: r`Counting all six roots gives 6. Only $\pi, 3\pi, 5\pi$ are whole multiples of $\frac{\pi}{3}$.` }),
        q("f7c219a2-117b-40fb-b6ca-aaa1a93a3f3b", after(meets("Root 3 cos θ plus sin θ meets root 2 twice in one turn.", (x) => Math.sqrt(3) * Math.cos(x) + Math.sin(x), 2 * PI, "2π", Math.SQRT2, [(5 * PI) / 12, (23 * PI) / 12], -2.4, 2.4)), { faster: r`$\theta = -15^\circ$ works. Put $n = 0$ in the options and find $-15^\circ$.` }),
      ],
      exam: [
        q("9b6eedb2-12e7-4c3c-801b-da4bb64010cf", after(meets("16 to sin squared plus 16 to cos squared is 10 eight times in one turn.", (x) => 16 ** (Math.sin(x) ** 2) + 16 ** (Math.cos(x) ** 2), 2 * PI, "2π", 10, [1, 2, 4, 5, 7, 8, 10, 11].map((k) => (k * PI) / 6), 0, 19)), { faster: r`$2 + 8 = 10$, so $\sin^2 x = \frac14$ or $\frac34$: four angles each.`, trap: "4 counts only plus values of sin x." }),
        q("239511e5-aa48-4d80-806d-ffaedaa046e1", after(meets("The sum of three sines is zero six times between 0 and π.", (x) => Math.sin(x) + Math.sin(4 * x) + Math.sin(7 * x), PI, "π", 0, [2 / 9, 1 / 4, 4 / 9, 1 / 2, 3 / 4, 8 / 9].map((k) => k * PI), -3, 3))),
        q("0d64ffaf-1cf8-4b11-9637-f3cdf6cc9472", numberLine(-9, 9, [-8.6, "−√74"], [8.6, "√74"]), { trap: r`Rounding $\sqrt{74}$ up to 9 gives 10 values. But $2k + 1 = \pm 9$ is outside.` }),
        challenge("22c3130c-0a05-4d49-99e0-8e221df597a5", after(spokes("The two angles whose cos plus sin is one half.", [114.3, "x₁"], [335.7, "x₂"])), { trap: r`$\sin x\cos x = -\frac38$ is minus, so the sum of the tans is minus.` }),
      ],
      close: [
        wrong("Cancelling a factor", r`$\sin 2x\,(2\cos x) = \sin 2x$, so $\cos x = \frac12$ only.`, r`$\sin 2x\,(2\cos x - 1) = 0$. Keep both factors.`, meets("sin 2x times 2 cos x minus 1 has zeros at 0, π by 3, π by 2.", (x) => Math.sin(2 * x) * (2 * Math.cos(x) - 1), PI / 2, "π/2", 0, [0, PI / 3, PI / 2], -0.6, 1.2)),
        recap("One ratio, then factorise.", "Reject impossible values and missing tan or sec.", r`$a\cos x + b\sin x = c$ needs $c^2 \le a^2 + b^2$.`, "Never cancel a factor."),
        ...homework("2953b218-38d5-4e9f-b91f-03cc1eb6b158", "2370a4ae-7a25-44bf-80c0-b91c03f17bb1", "26cfc6ba-c6d4-4d3f-9260-56b0b97f7ca1", "dea44508-fca9-4c59-8e6a-5fb5cc7ebdc4", "6cd1f187-92b6-4e67-b1e3-10e9a33f4357", "e997036a-fb42-43c2-b2d0-3814f98f6d67"),
      ],
    },
    {
      title: "Inverse values and triangles",
      goal: "Use the range of each inverse, and read any ratio off a right triangle.",
      recall: [
        ask("Which angle?", r`$\sin\theta = \frac12$ with θ from $-90^\circ$ to $90^\circ$. What is θ?`, r`$30^\circ$.`, undefined, after(right(Math.sqrt(3), 1, ["√3", "1", "2"], "30°"))),
        ask("Cos of a half", r`$\cos\theta = -\frac12$ with θ from $0^\circ$ to $180^\circ$. What is θ?`, r`$120^\circ$.`, undefined, after(spokes("A spoke at 120 degrees.", [120, "120°"]))),
      ],
      basic: [
        ask("Only one", r`Many angles have sine $\frac12$. Which one is $\sin^{-1}\frac12$?`, r`$\frac{\pi}{6}$ only.`, "The inverse gives one angle in a fixed range.", after(graph("The curve of sin inverse x from minus 90 to 90 degrees.", { from: -1.25, to: 1.25, low: -100, high: 100, curves: [{ f: (x) => deg(Math.asin(x)) }], dots: [[0.5, 30, "30°"]], across: [[-1, "-1"], [1, "1"]] }))),
        idea("Ranges and minus signs", undefined, [r`sin⁻¹, tan⁻¹, cosec⁻¹: $-\frac{\pi}{2}$ to $\frac{\pi}{2}$.`, r`cos⁻¹, cot⁻¹, sec⁻¹: $0$ to $\pi$.`, r`$\sin^{-1}(-x) = -\sin^{-1}x$.`, r`$\cos^{-1}(-x) = \pi - \cos^{-1}x$.`], pair([-0.866, 150, "150°"], [-0.866, -60, "−60°"])),
        q("2b87b7b9-7983-4639-9478-b25737904c7c", after(stack("45 degrees, then 120 less 30, which is 90 more: 135 degrees.", [45, "tan⁻¹ 1: 45°"], [90, "120° − 30°"])), { faster: r`In degrees: $45 + 120 - 30 = 135$.` }),
        q("a28782f1-b825-4244-818a-8fd366123633", after(chain("Three standard values, then add.", "tan⁻¹(−√3) = −60°", "sin⁻¹(1/√2) = 45°", "cos⁻¹(−1/2) = 120°", "−60° − 45° + 120° = 15°")), { trap: r`Writing $\cos^{-1}(-\frac12)$ as $60^\circ$ gives $-\frac{\pi}{4}$. It is $120^\circ$.` }),
        q("add04c11-cd65-4fd5-8ff6-62e0b8867496", after(chain("The four values in degrees.", "sin⁻¹(−1/√2) = −45°", "cos⁻¹(−1/2) = 120°", "cot⁻¹(−1/√3) = 120°", "tan⁻¹(−√3) = −60°")), { trap: "cot⁻¹ of a minus number is between 90° and 180°." }),
      ],
      build: [
        idea("Inverse of the same ratio", r`\sin^{-1}(\sin t) = t \text{ only if } t \in [-\tfrac{\pi}{2}, \tfrac{\pi}{2}]`, ["Find the angle inside the range with the same ratio.", r`For cos⁻¹ the range is $0$ to $\pi$.`], spokes("120 degrees and 60 degrees have the same sine.", [120, "120°"], [60, "60°"])),
        q("d2c49cce-f7e9-44ff-80c6-ec38f43a72ea", after(spokes("135 degrees and 45 degrees have the same sine.", [135, "3π/4"], [45, "π/4"])), { trap: r`$\frac{3\pi}{4}$ is outside the range of sin⁻¹.` }),
        q("8b352213-7ef1-4b62-af38-a07b2d22cd60", after(chain("Each inverse moved into its range.", "sin⁻¹(sin 150°) = 30°", "cos⁻¹(cos 210°) = 150°", "tan⁻¹(tan 120°) = −60°")), { trap: r`Taking $+\frac{\pi}{3}$ for the tan term gives $\frac{4\pi}{3}$, an option.` }),
        q("40fbcd2a-9270-48b6-85fa-8916ece52c3c", after(spokes("240 degrees: cos inverse gives 120, sin inverse gives minus 60.", [240, "4π/3"], [120, "cos⁻¹"], [-60, "sin⁻¹"])), { trap: r`Writing both angles back gives $\frac{8\pi}{3}$, an option.` }),
      ],
      exam: [
        idea("A ratio of an inverse", r`\theta = \cot^{-1}x \Rightarrow \sin\theta = \frac{1}{\sqrt{1+x^2}}`, ["Call the inverse θ.", "Draw the right triangle.", "Read any ratio from its sides.", r`$\sec^2\theta = 1 + \tan^2\theta$.`], right(1.6, 1, ["x", "1", "√(1 + x²)"])),
        q("a8052562-a9cb-497f-a0a5-9191bd0414d2", right(1, 2, ["1", "2", "√5"]), { faster: r`$(1 + 2^2) + (1 + 3^2) = 15$.` }),
        q("88ac7c95-2657-4cc2-b7b4-40155b235e93", after(spokes("cos θ minus three fifths puts θ in the second quarter.", [126.87, "θ"], [253.74, "2θ"])), { trap: r`$\frac{24}{25}$ forgets that $\cos\theta$ is minus.` }),
        q("c3138f41-df24-4b55-b844-e60c28cc4d7b", right(3, 4, ["x", "1", "√(1 + x²)"]), { faster: r`Try $x = \frac34$: a 3, 4, 5 triangle gives $\frac{15}{16}$.` }),
        challenge("aa5a9255-be2c-4e84-b390-f09dee1c6278", after(chain("Work from the inside out with a triangle each time.", "sec(sin⁻¹a) = 1/√(1 − a²)", "cos(cot⁻¹ of that) = 1/√(2 − a²)", "cosec(tan⁻¹ of that) = √(3 − a²)"))),
      ],
      close: [
        wrong("Cancelling outside the range", r`$\sin^{-1}(\sin\frac{2\pi}{3}) = \frac{2\pi}{3}$.`, r`It is $\frac{\pi}{3}$: same sine, inside the range.`, meets("The sine is the same at 60 and 120 degrees.", Math.sin, PI, "π", Math.sin(PI / 3), [PI / 3, (2 * PI) / 3], 0, 1.3)),
        recap("Each inverse has one fixed range.", r`cos⁻¹, cot⁻¹, sec⁻¹ of $-x$: π minus.`, "A ratio of an inverse: draw the triangle."),
        ...homework("8e1c330e-fd91-4601-b668-76578b18e158", "f0698ca1-6e1a-4f30-9d57-6f10e6220ba6", "b6c94540-6006-4fe7-b68c-6caa53a34ee9", "e3d07a7b-e57c-47c4-9ec0-3789beb01a53", "88b9bf80-9d74-4c46-8e3a-82c154ebb708", "41426444-a42f-49f8-9326-74a03641f9d4"),
      ],
    },
    {
      title: "Adding inverse angles",
      goal: "Add inverse angles with triangles, the tan⁻¹ formula and telescoping.",
      recall: [
        ask("tan of a sum", r`$\tan A = \frac12$, $\tan B = \frac13$. Find $\tan(A+B)$.`, r`$1$.`, undefined, after(stack("The two angles make 45 degrees.", [26.57, "A"], [18.43, "B"]))),
        ask("Two ratios", r`$\sin\alpha = \frac35$, acute. Find $\cos\alpha$.`, r`$\frac45$.`, undefined, after(right(4, 3, ["4", "3", "5"], "α"))),
      ],
      basic: [
        ask("In tan form", r`Write $\sin^{-1}\frac{5}{13}$ as a tan⁻¹.`, r`$\tan^{-1}\frac{5}{12}$.`, "Sides 5, 12, 13.", after(right(12, 5, ["12", "5", "13"]))),
        idea("A ratio of a sum", r`\cos(\alpha+\beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta`, ["Call each inverse α and β.", "Draw one triangle for each.", "Then use the sum formula."], stack("Two angles laid one after the other.", [36.87, "α"], [22.62, "β"])),
        q("50d894a9-6295-4ae0-85f8-9fcaec02462f", stack("Angle α of 3 5 and angle β of 12 13.", [36.87, "sin⁻¹ 3/5"], [22.62, "cos⁻¹ 12/13"])),
        q("22082276-6c32-4e88-acf7-bde3405b3d2a", stack("45 degrees and the angle whose tan is one half.", [45, "cos⁻¹ 1/√2"], [26.57, "tan⁻¹ 1/2"]), { faster: r`$\tan(45^\circ + \theta) = \frac{1+t}{1-t}$ with $t = \frac12$.` }),
        q("2e0f6267-1003-4193-b58c-9416712a4f4a", right(4, 3, ["4", "3", "5"]), { trap: r`cot asks for the flip: $\tan = \frac{17}{6}$, so $\cot = \frac{6}{17}$.` }),
      ],
      build: [
        idea("The tan⁻¹ formula", r`\tan^{-1}x + \tan^{-1}y = \tan^{-1}\frac{x+y}{1-xy}`, [r`This is true when $xy < 1$.`, r`If $xy > 1$ with $x, y > 0$, add π.`, r`$\tan^{-1}1 + \tan^{-1}2 + \tan^{-1}3 = \pi$.`], stack("45, 63.4 and 71.6 degrees make a straight angle.", [45, "tan⁻¹ 1"], [63.43, "tan⁻¹ 2"], [71.57, "tan⁻¹ 3"])),
        q("5e092969-0a21-4985-881b-089fd699a6eb", after(stack("The three angles and what is left up to 45 degrees.", [18.43, "tan⁻¹ 1/3"], [11.31, "tan⁻¹ 1/5"], [8.13, "tan⁻¹ 1/7"])), { trap: r`In MHT-CET practice, 42 in 100 chose 9, the bottom of $\frac79$. That is only the sum of the three.` }),
        q("5b2a414b-29ff-40e5-a600-afe0ea45c74d", after(stack("Two angles make 45 degrees; the third completes the straight angle.", [26.57, "cot⁻¹ 2"], [18.43, "cot⁻¹ 3"], [135, "third"])), { trap: r`$\frac{\pi}{4}$ is the sum of the two given angles.` }),
        q("0993f028-d750-4d39-91b7-42732855af14", after(stack("Half a turn, then three angles that make a right angle.", [180, "π"], [53.13, "sin⁻¹ 4/5"], [22.62, "sin⁻¹ 5/13"], [14.25, "sin⁻¹ 16/65"])), { faster: r`About $53^\circ + 23^\circ + 14^\circ = 90^\circ$, then add $180^\circ$.`, trap: r`$\frac{\pi}{2}$ forgets the π in front.` }),
      ],
      exam: [
        q("c9e3acc0-4079-4029-aff9-d0b847ec6ec4", after(stack("The angles add to a little more than 90 degrees.", [73.74, "2 sin⁻¹ 3/5"], [11.31, "tan⁻¹ 1/5"], [8.13, "tan⁻¹ 1/7"])), { faster: r`$74^\circ + 11^\circ + 8^\circ = 93^\circ$. Only $\pi - \tan^{-1}18$ is just past $90^\circ$.` }),
        q("edff09c6-4014-4e68-b9e1-992f53cfd148", shadows(), { faster: r`About $45^\circ + 27^\circ + 18^\circ = 90^\circ$.` }),
        q("a1b1f314-5934-4fbe-83c9-0a59a8705af5", after(chain("The terms cancel in pairs.", "tan⁻¹2 − tan⁻¹1", "+ tan⁻¹3 − tan⁻¹2", "+ … + tan⁻¹2027 − tan⁻¹2026", "= tan⁻¹2027 − tan⁻¹1")), { trap: r`$\tan$ of the sum is $\frac{1013}{1014}$, so $x = 1014$, not 1013.` }),
        challenge("c69dc744-298d-47f3-9f59-d9e747df8ff4", after(chain("Each term splits into a difference.", "1 + 2 + 4 + … + 2n = n² + n + 1", "term = tan⁻¹(n+1) − tan⁻¹n", "sum = tan⁻¹24 − tan⁻¹1")), { trap: r`$\frac{23}{25}$ is the tan of the sum. The question asks cot.` }),
      ],
      close: [
        wrong("Forgetting π", r`$\tan^{-1}2 + \tan^{-1}3 = \tan^{-1}(-1) = -\frac{\pi}{4}$.`, r`$xy = 6 > 1$, so it is $\pi - \frac{\pi}{4} = \frac{3\pi}{4}$.`, stack("Two positive angles make 135 degrees.", [63.43, "tan⁻¹ 2"], [71.57, "tan⁻¹ 3"])),
        recap("A ratio of a sum: two triangles.", r`$x, y > 0$ and $xy > 1$: add π.`, "Telescoping: write each term as a difference."),
        ...homework("195a7cf6-613f-4eff-bac1-641f8eca96a2", "2667ad92-eac9-45c2-972e-7acc383a3c19", "ba1b9a03-6e87-4a3a-bc39-219b17a31888", "4130a35c-1014-413b-ae45-b59eec2830b1", "7ac34d8c-89fb-4a8c-b710-42854e8109cd", "da4c738f-f098-4c65-b694-e911ac3c5e22"),
      ],
    },
    {
      title: "Inverse equations and greatest values",
      goal: "Solve inverse equations, check each root, and find the range.",
      recall: [
        ask("The pair", r`For $-1 \le x \le 1$, $\sin^{-1}x + \cos^{-1}x$ is?`, r`$\frac{\pi}{2}$.`, undefined, after(right(Math.sqrt(3), 1, ["√3", "1", "2"], "30°"))),
        ask("Range", r`Between which values does $\tan^{-1}x$ lie?`, r`$-\frac{\pi}{2}$ and $\frac{\pi}{2}$, ends not taken.`, undefined, after(graph("The curve of tan inverse x stays between minus 90 and 90 degrees.", { from: -6, to: 6, low: -100, high: 100, curves: [{ f: (x) => deg(Math.atan(x)) }], level: [90, -90] }))),
      ],
      basic: [
        ask("Find the other", r`$\sin^{-1}x = 20^\circ$. What is $\cos^{-1}x$?`, r`$70^\circ$.`, undefined, after(right(Math.cos(rad(20)), Math.sin(rad(20)), ["", "x", "1"], "20°"))),
        idea("Use the pairs", r`\sin^{-1}x + \cos^{-1}x = \tfrac{\pi}{2}`, [r`Write one inverse using the other.`, r`$\csc^{-1}\frac54 = \sin^{-1}\frac45$.`, r`Also $\tan^{-1}x + \cot^{-1}x = \frac{\pi}{2}$.`], pair([-0.94, -70, "−70°"], [-0.94, 160, "160°"])),
        q("57a5cb99-1477-4066-ae9a-37320afe8762", right(3, 4, ["x", "4", "5"]), { faster: "3, 4, 5 triangle: the missing side is 3." }),
        q("f55a88d5-0f13-4086-8358-a5fbff433419", after(spokes("Sin inverse one half is 30 degrees, cos inverse is 60.", [30, "sin⁻¹ 30°"], [60, "cos⁻¹ 60°"])), { faster: r`$x = \frac12$ gives $4 \times 30^\circ + 60^\circ = 180^\circ$.` }),
        q("d9544e63-719a-4e57-9819-28d414b5f3bd", after(graph("cos inverse x is at most 180 degrees, and gets there only at x = −1.", { from: -1.25, to: 1.25, low: 0, high: 220, curves: [{ f: (x) => deg(Math.acos(x)) }], level: [180], dots: [[-1, 180, "180°"]], across: [[-1, "-1"], [1, "1"]] })), { trap: r`$(-1)$ to an odd power stays $-1$. Treating all three terms as 1 gives 3.` }),
      ],
      build: [
        idea("Solve, then check", r`\tan^{-1}u + \tan^{-1}v = \theta \Rightarrow \frac{u+v}{1-uv} = \tan\theta`, ["Use the formula and solve.", "Keep only roots the question allows.", r`For $x = \tan\theta$, $\sin^{-1}\frac{2x}{1+x^2} = 2\theta$ if $|x| \le 1$.`], graph("A quadratic with one root on each side of zero.", { from: -1.3, to: 0.5, low: -2.5, high: 2.5, curves: [{ f: (x) => 6 * x * x + 5 * x - 1 }], dots: [[-1, 0, "−1"], [1 / 6, 0, "1/6"]] })),
        q("5cd90862-d417-434a-963e-7a59b3180b24", after(graph("tan inverse 2x plus tan inverse 3x rises through 45 degrees once for x at least 0.", { from: 0, to: 1, low: 0, high: 145, curves: [{ f: (x) => deg(Math.atan(2 * x) + Math.atan(3 * x)) }], level: [45], across: [[1, "1"]] })), { trap: r`The quadratic has two roots, but $x \ge 0$ keeps only one.` }),
        q("4b358c09-8298-4826-a29a-c44f9bcca091", after(graph("t squared plus (90 minus t) squared meets the level at minus 45 degrees inside the range.", { from: -1.6, to: 1.6, low: 0, high: 13, curves: [{ f: (t) => t * t + (PI / 2 - t) ** 2 }], level: [(5 * PI * PI) / 8], dots: [[-PI / 4, (5 * PI * PI) / 8, ""]], across: [[-PI / 4, "t = −π/4"]] })), { faster: r`Put $x = -1$: $\left(-\frac{\pi}{4}\right)^2 + \left(\frac{3\pi}{4}\right)^2 = \frac{10\pi^2}{16}$.`, trap: r`$x = 1$ loses the sign: it gives only $\frac{\pi^2}{8}$.` }),
        q("64d48244-5ca4-48ee-9d0c-d3d295a6219c", after(right(Math.sqrt(3), 1, ["√3", "1", "2"], "30°")), { faster: r`$x = \frac{1}{\sqrt3}$: $3 \times 60 - 4 \times 60 + 2 \times 60 = 60^\circ$.` }),
      ],
      exam: [
        q("9037c41f-3c69-4256-8b15-37e61c7f1b23", after(graph("t squared plus (90 degrees minus t) squared is least at t equal to π by 4.", { from: -1.6, to: 1.6, low: 0, high: 13, curves: [{ f: (t) => t * t + (PI / 2 - t) ** 2 }], dots: [[PI / 4, (PI * PI) / 8, "least"]] })), { faster: r`Two parts with a fixed sum: squares are least when equal, $\frac{\pi}{4}$ each.` }),
        q("2f7a7a60-860c-4bbb-9b72-f542da853c33", after(graph("sin inverse x plus twice cos inverse x falls from 270 to 90 degrees.", { from: -1.25, to: 1.25, low: 0, high: 300, curves: [{ f: (x) => deg(Math.asin(x) + 2 * Math.acos(x)) }], across: [[-1, "-1"], [1, "1"]], dots: [[-1, 270, "270°"], [1, 90, "90°"]] })), { trap: r`In MHT-CET practice, 36 in 100 chose π: that is $b - a$.` }),
        q("a3af0551-b982-4789-bbfc-5c9950d00067", after(spokes("With x as cos 2θ the ratio is tan of 45 degrees minus θ.", [45, "π/4"])), { faster: r`Put $x = 0$: $0 + \frac12 \cdot \frac{\pi}{2} = \frac{\pi}{4}$.` }),
        challenge("a39260b6-fdaf-4e2d-b135-87c0a3e0190b", after(graph("The two roots are at plus and minus root 2.", { from: -2.2, to: 2.2, low: -5, high: 8, curves: [{ f: (x) => x ** 4 - 4 }], dots: [[-Math.SQRT2, 0, "−√2"], [Math.SQRT2, 0, "√2"]] })), { trap: r`$x^4 = 4$ has two real roots, not one.` }),
      ],
      close: [
        wrong("Keeping every root", r`$\tan^{-1}2x + \tan^{-1}3x = \frac{\pi}{4}$ with $x \ge 0$: $x = \frac16$ or $-1$, two values.`, r`$x = -1$ is not allowed. Only $x = \frac16$.`, chain("The quadratic gives two roots; the condition keeps one.", "6x² + 5x − 1 = 0", "x = 1/6 or x = −1", "x ≥ 0, so x = 1/6")),
        recap("Use the pairs that add to π/2.", "Check every root against what the question allows.", "Greatest and least: write all in one angle t."),
        ...homework("ef9580f5-b570-4c3e-946a-e947b39639c0", "bb16d478-ad2d-496f-a4eb-920ef7e7226b", "0dce4afd-c608-49c6-b087-a733accfa925", "8552168f-4e62-4674-ad28-2d447f6b81f3", "f334313d-579d-4a6f-bb7e-9711d54e7ef8", "8173173e-1dfd-4a1b-b35c-5bace550f265"),
      ],
    },
    {
      title: "Sine, cosine and projection rules",
      goal: "Pick the rule that fits what is given.",
      recall: [
        ask("Third angle", r`$A = 45^\circ$, $B = 75^\circ$. What is $C$?`, r`$60^\circ$.`, undefined, after(shaped(45, 75, 60, ["", "", ""]))),
        ask("Cos of 120", r`What is $\cos 120^\circ$?`, r`$-\frac12$.`, undefined, after(spokes("A spoke at 120 degrees.", [120, "120°"]))),
      ],
      basic: [
        ask("Biggest side", r`$A = 90^\circ$, $B = 60^\circ$. Which side is longest?`, r`$a$, opposite $90^\circ$.`, undefined, after(shaped(90, 60, 30))),
        idea("Sine rule", r`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`, [r`So $a : b : c = \sin A : \sin B : \sin C$.`, "R is the circumradius.", r`A, B, C in A.P. means $B = 60^\circ$.`], triangleCircle([8, 6, 6], "around", "R")),
        q("78f1bbb4-67f3-480b-a05a-c15cd4398474", shaped(30, 45, 105), { faster: "Small angle, small side. Only one option lists sides from small to big.", trap: "Sides follow the sines, not the angles." }),
        q("8bafa729-4f4a-496b-9149-e620cab580d4", after(shaped(120, 30, 30, ["√3", "1", "1"])), { trap: r`$2 : 3$ comes from using the angles as sides.` }),
        q("928ccd94-549c-49c2-83d3-93048f61f89d", radiusAbove([7, 3, 8]), { faster: r`$a = 7$, then $R = \frac{a}{2\sin 60^\circ}$.` }),
      ],
      build: [
        idea("Cosine rule", r`\cos C = \frac{a^2+b^2-c^2}{2ab}`, ["Use it for three sides, or two sides and the angle between.", "The largest angle is opposite the largest side.", r`$a^2+b^2-c^2 = k\,ab$ gives $\cos C = \frac{k}{2}$.`], tri(4, 5, 6, ["a", "b", "c"])),
        q("2823cd19-43aa-4036-b813-a18504607730", tri(3, 5, 7), { trap: "The largest angle faces the side 7." }),
        q("053b58b7-9e84-4e77-b0b6-a79bb52707b3", shaped(40, 80, 60), { faster: r`Equal sides $1,1,1$ satisfy it, so $C = 60^\circ$.` }),
        q("bb173b95-ffc3-4fa9-a248-7149d62f136c", tri(10, 9, 5 + Math.sqrt(6), ["10", "9", "?"]), { trap: r`$60^\circ$ faces the middle side 9, not 10.` }),
      ],
      exam: [
        idea("Projection rule", r`a = b\cos C + c\cos B`, ["p = c cos B and q = b cos C.", r`$b = c\cos A + a\cos C$, $c = a\cos B + b\cos A$.`, "Regroup long sums into these."], triangleABC({ sides: [14, 13, 14], says: ["", "b", "c"], foot: "altitude", footSays: ["p", "q", ""] })),
        q("2a7b2626-7e8d-45aa-8991-85a131f13b2f", after(tri(18, 24, 30)), { faster: r`The sum regroups to $a+b+c = 72$, so $c = 30$: a right triangle.` }),
        q("82b3f070-8599-40f8-9aa5-25458b9d71ae", shaped(75, 60, 45, ["", "b", "c"])),
        q("39a61c01-a4d8-4e70-96b1-57549c775f1e", after(tri(2, 4, 5)), { faster: r`No roots needed: $a^2+b^2+c^2 = 11^2 - 2 \times 38 = 45$ and $abc = 40$.` }),
        challenge("df681fa5-c778-4b24-bf94-a63966552f90", after(shaped(22.5, 22.5, 135, ["a", "b", "c"])), { trap: r`$\cos C = \pm\frac{1}{\sqrt2}$, but the options hold only $135^\circ$.` }),
      ],
      close: [
        wrong("Sides as angles", r`Angles $4:1:1$, so sides $4:1:1$.`, r`Sides follow the sines: $\sqrt3 : 1 : 1$.`, shaped(120, 30, 30, ["√3", "1", "1"])),
        recap("Angles with sides: sine rule.", "Three sides: cosine rule.", "Long sums of cos terms: projection rule.", r`A, B, C in A.P. means $B = 60^\circ$.`),
        ...homework("9e85871e-f6cc-402d-a98e-0eda7d8eff45", "3b0a2a92-caa9-4464-a74a-3d85ce0da7c5", "4a694934-a9bd-4f9a-bc55-db5aef8dfef6", "45abc0f9-0d7e-47b1-98c3-34728cce3b5f", "08a18162-fa00-46b5-bbb4-10334a777593", "4e97d6b5-abdf-4fec-969d-92f1b8a41b17"),
      ],
    },
    {
      title: "Half angles, area and Napier",
      goal: "Use s, the half angle formulas and Napier's analogy.",
      recall: [
        ask("Half of the sum", r`Sides 13, 14, 15. What is $s$?`, "21.", undefined, after(tri(13, 14, 15))),
        ask("Area from an angle", r`$b = 4$, $c = 5$, $A = 30^\circ$. Area?`, "5.", r`$\frac12 bc\sin A$.`, after(triangleABC({ sides: [2.52, 4, 5], says: ["", "4", "5"] }))),
      ],
      basic: [
        ask("Right triangle", "Sides 6, 8, 10. Find the area.", "24.", undefined, after(triangleABC({ sides: [10, 8, 6], says: ["10", "8", "6"], right: true }))),
        idea("Heron and half angles", r`\Delta = \sqrt{s(s-a)(s-b)(s-c)}`, [r`$\tan\frac{A}{2} = \sqrt{\frac{(s-b)(s-c)}{s(s-a)}}$.`, r`$\sin A = \frac{2\Delta}{bc}$.`, r`$\cot\frac{A}{2} : \cot\frac{B}{2} : \cot\frac{C}{2} = (s-a):(s-b):(s-c)$.`], triangleCircle([13, 14, 15], "inside", "r")),
        q("1912f058-a053-4e62-802e-d7e0013e3494", tri(13, 14, 15), { faster: r`13, 14, 15 has area 84: remember it.` }),
        q("5b40d02d-5d92-4c05-8865-36de10786790", tri(5, 7, 8), { faster: r`$\sum\cot\frac{A}{2} = \frac{s^2}{\Delta}$.` }),
        q("c02e4744-76bf-4924-bc68-ec00148334da", tri(18, 17, 7), { trap: r`The order is $s-a : s-b : s-c$. Reversed gives $14:4:3$.` }),
      ],
      build: [
        idea("Two half angles", r`\tan\tfrac{A}{2}\tan\tfrac{C}{2} = \frac{s-b}{s}`, ["The side left over goes on top.", r`$\cot\frac{A}{2}\cot\frac{C}{2} = \frac{s}{s-b}$.`, r`Right angle at C: $\frac{A}{2} + \frac{B}{2} = 45^\circ$.`], triangleCircle([5, 6, 7], "inside")),
        q("c807f391-5d5c-4201-b0c3-30bdb707dbb9", tri(5, 3, 4, ["a", "b", "c"]), { faster: r`$s = 2b$, so $\frac{s}{s-b} = 2$.` }),
        q("605addde-eec6-4dad-bad1-66338d6b2740", tri(4, 5, 6, ["a", "b", "c"]), { faster: "Try an equilateral triangle: tan 30° × tan 30° = 1/3." }),
        q("2a786755-50b1-4ae2-8ff3-b04375f3ea36", after(tri(7, 6, 5, ["7k", "6k", "5k"])), { trap: r`$\frac57$ is only $\cos C$ and $\frac{19}{35}$ only $\cos B$. Add all three.` }),
      ],
      exam: [
        idea("Napier's analogy", r`\tan\frac{B-C}{2} = \frac{b-c}{b+c}\cot\frac{A}{2}`, ["Use it with two sides and the angle between.", "It gives the difference of the other two angles.", r`$\tan\frac{A-B}{2}\cot\frac{A+B}{2} = \frac{a-b}{a+b}$.`], shaped(50, 95, 35, ["a", "b", "c"])),
        q("dd90d1b0-6b32-49a2-9335-826613b2203e", shaped(60, 105, 15, ["", "√3+1", "√3−1"])),
        q("88c6dc36-4181-4664-b92b-02a97634eecc", triangleABC({ sides: [5, 4, 3], right: true }), { trap: "The coefficients a, b, c here are not the sides." }),
        q("ca7df161-ed8a-4697-aaff-04539ec1234a", tri(13, 14, 15, ["a", "b", "c"]), { faster: r`Try sides 2, 2, 2: $6 \times 2 \times \tan 30^\circ = 4\sqrt3$, and $\Delta = \sqrt3$.` }),
        challenge("8bdfe7ed-2d8e-4d32-ba0b-fd40ced2fa04", tri(2, 3.5, 2.5, ["2", "7/2", "5/2"]), { faster: r`The fraction is $\tan^2\frac{A}{2}$.` }),
      ],
      close: [
        wrong("Wrong side left over", r`$\tan\frac{A}{2}\tan\frac{C}{2} = \frac{s-a}{s}$.`, r`The missing letter is B, so it is $\frac{s-b}{s}$.`, triangleCircle([13, 14, 15], "inside")),
        recap("Find s first.", "A product of half angles keeps the third side.", "Two sides and included angle: Napier."),
        ...homework("64bd5156-a20b-4718-a361-6041792d57c0", "43c364e5-90f0-4682-8972-775c1f9c495d", "e8ca9cae-d6f5-4efa-ba20-763ead4a34a1", "87ef57c2-6de0-496d-98a6-944c9d6b94ee", "0971b847-84f0-4131-bbbe-7c88b27dda5e", "fc1d47d1-07e5-4b09-a561-e83a0ec9644d"),
      ],
    },
  ],
);
