import { box, circle, figure, line, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { spring } from "../waveFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
/** A zigzag spring standing between two heights. */
const coil = (x: number, top: number, foot: number, turns: number, step = 0, ink = 0): Shape => {
  const at = (u: number, s: number): P => [x + s, top + (foot - top) * u];
  return { type: "line", at: [at(0, 0), ...Array.from({ length: turns * 2 }, (_, i) => at((i + 0.5) / (turns * 2), i % 2 ? -16 : 16)), at(1, 0)], step, ink };
};
const head = (x: number, y: number, up: boolean, step = 0): Shape => ({ type: "poly", at: [[x, y], [x - 8, y + (up ? 14 : -14)], [x + 8, y + (up ? 14 : -14)]], fill: "blue", step });

/** One spring, then the same spring cut so that one piece is `n` times the other. */
const cut = (n: number, long: string, short: string, whole: string, says?: string) => {
  const unit = 180 / (n + 1);
  return figure(
    says ??
    `A spring of length ${whole} is cut into two pieces, ${long} and ${short}${n === 1 ? ", of equal length" : `, drawn with the first ${n} times the second`}.`,
    252,
    box(40, 14, 480, 12, { fill: 2 }),
    coil(140, 26, 206, 2 * (n + 1)),
    words(140, 232, whole, { bold: true }),
    coil(340, 26, 26 + unit * n, 2 * n, 1),
    words(340, 232, long, { bold: true, step: 1 }),
    coil(450, 26, 26 + unit, 2, 2, 1),
    words(450, 232, short, { bold: true, step: 2 }),
  );
};

const bullet = figure(
  "A lead bullet moving with speed V strikes a wall and stops. It gets hot.",
  170,
  box(420, 14, 60, 130, { fill: 2 }),
  box(368, 64, 40, 28, { fill: "orange", step: 2 }),
  circle(414, 78, 14, { fill: "orange", step: 2 }),
  line([110, 78], [270, 78], { ink: 0, step: 1 }),
  { type: "poly", at: [[290, 78], [270, 69], [270, 87]], fill: "blue", step: 1 },
  words(195, 52, "V", { bold: true, step: 1 }),
  words(385, 126, "stops, hot", { side: "end", step: 2 }),
);

/** A ball dropped from s on to a platform on a spring; the platform goes down h. */
const drop = figure(
  "A ball m is dropped from height s above a platform on a spring. The platform goes down by h, so the ball falls s + h in all.",
  292,
  circle(180, 30, 18, { fill: 0 }),
  words(146, 30, "m", { side: "end", bold: true }),
  line([130, 150], [300, 150]),
  box(130, 150, 100, 12, { fill: 2 }),
  coil(180, 162, 270, 5),
  line([110, 270], [300, 270]),
  line([300, 48], [300, 150], { dashed: true, step: 1 }),
  head(300, 150, false, 1),
  words(314, 99, "s", { side: "start", bold: true, step: 1 }),
  line([130, 204], [330, 204], { dashed: true, step: 2 }),
  line([300, 150], [300, 204], { ink: 1, step: 2 }),
  head(300, 204, false, 2),
  words(314, 178, "h", { side: "start", bold: true, step: 2 }),
  words(340, 204, "lowest point", { side: "start", step: 2 }),
);

const launch = figure(
  "A 50 g ball on a vertical spring pressed down 0.4 m by a 10 N force. Let go, the ball rises to a height h.",
  300,
  line([100, 274], [330, 274]),
  coil(190, 214, 274, 4),
  circle(190, 198, 16, { fill: 0 }),
  words(222, 198, "50 g", { side: "start", bold: true }),
  words(222, 246, "pressed 0.4 m by 10 N", { side: "start" }),
  { ...circle(190, 30, 16, { fill: 1, step: 1 }), away: [0, 168] } as Shape,
  line([140, 180], [140, 34], { ink: 1, step: 2 }),
  head(140, 30, true, 2),
  words(124, 106, "h = ?", { side: "end", bold: true, step: 2 }),
);

const bounce = figure(
  "A ball hits the floor at 10 m/s and leaves it more slowly.",
  262,
  line([60, 232], [500, 232]),
  circle(180, 30, 16, { fill: 0 }),
  line([180, 52], [180, 210], { ink: 0, step: 1 }),
  head(180, 216, false, 1),
  words(160, 124, "e = 0.5", { side: "end", bold: true }),
  words(200, 200, "10 m/s", { side: "start", bold: true, step: 1 }),
  line([340, 214], [340, 140], { ink: 1, step: 2 }),
  head(340, 134, true, 2),
  words(360, 176, "v = ?", { side: "start", bold: true, step: 2 }),
);

/** Force against stretch for k = 200 N/m: the area up to 0.1 m is the energy. */
const workArea = graph("Force against stretch for a spring of 200 N/m. The shaded triangle up to 0.1 m is 1 J.", {
  from: -0.025,
  to: 0.13,
  low: 0,
  high: 26,
  curves: [{ f: (x) => (x < 0 ? NaN : 200 * x) }],
  areas: [{ f: (x) => 200 * x, from: 0, to: 0.1, says: "1 J" }],
  across: [[0.1, "0.1 m"]],
  up: [[20, "20 N"]],
});
const twoSteps = graph("Force against stretch. The area from 0 to x is W1; the area from x to 2x is three times as big.", {
  from: 0,
  to: 2.4,
  low: 0,
  high: 2.4,
  curves: [{ f: (x) => x }],
  areas: [
    { f: (x) => x, from: 0, to: 1, says: "W₁" },
    { f: (x) => x, from: 1, to: 2, says: "3W₁" },
  ],
  across: [
    [1, "x"],
    [2, "2x"],
  ],
});
const parabola = graph("Energy of a spring against its stretch: U at 3 cm and 9U at 9 cm.", {
  from: 0,
  to: 11,
  low: 0,
  high: 105,
  curves: [{ f: (x) => x * x }],
  dots: [
    [3, 9, "U"],
    [9, 81, "9U"],
  ],
  across: [
    [3, "3 cm"],
    [9, "9 cm"],
  ],
});

/** MHT-CET Physics, Mechanical Properties of Solids. From /notes and the past questions. */
export const CET_PHYSICS_MECHANICAL_PROPERTIES_OF_SOLIDS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Mechanical Properties of Solids", slug: "cet-physics-mechanical-properties-of-solids" },
  [
    {
      title: "Springs and elastic energy",
      goal: "Join and cut springs, find the energy stored in them, and follow that energy into a jump or into heat.",
      recall: [
        ask("Newtons and metres", r`A spring needs 100 N for each metre of stretch. What force stretches it 5 cm?`, "100 × 0.05 = 5 N.", undefined, spring("vertical", { x: 1, k: ["100 N/m"], m: "F = ?", shift: "5 cm" })),
        ask("Energy of motion", r`A 2 kg ball moves at $3\ \text{m s}^{-1}$. What is its kinetic energy?`, r`$\frac12 \times 2 \times 9 = 9$ J.`),
      ],
      basic: [
        ask("Three times the load", "10 N stretches a spring by 2 cm. How far will 30 N stretch it?", "6 cm. Stretch grows in step with force.", undefined, spring("vertical", { x: 1, k: ["k"], m: "30 N", shift: "?" })),
        idea("Force and stored energy", r`F = kx, \qquad U = \tfrac{1}{2}kx^2`, [r`$k$ is the force for each metre: a big $k$ means a stiff spring.`, "The force grows from 0 to kx as we stretch.", "So the work done is the area of a triangle."], after(workArea)),
        q("dc2e68d9-dcae-45e6-b20e-07a4ee2a1ad2", after(parabola), { faster: "3 times the stretch, so 3² = 9 times the energy." }),
        q("0419e591-b6df-406c-8a5e-21852244c7d4", after(twoSteps), { trap: "W₁ again looks right for the same extra x. But the force is bigger now, so more work is needed.", faster: "Equal steps of stretch take work as 1 : 3 : 5. The second step is 3W₁." }),
      ],
      build: [
        ask("One below the other", "Two springs of 100 N/m each are joined end to end. A 10 N load hangs. Total stretch?", "Each feels 10 N and stretches 0.1 m: total 0.2 m.", undefined, spring("series", { x: 1, k: ["100 N/m", "100 N/m"], m: "10 N" })),
        idea("Springs in series", r`x = \frac{F}{k_1} + \frac{F}{k_2}, \qquad \frac1{k_s} = \frac1{k_1} + \frac1{k_2}`, ["The SAME force passes through each spring.", "Their stretches add.", "The chain is softer than either spring.", r`Side by side (parallel) it is the other way: $k_1 + k_2$.`], spring("series", { x: 1 })),
        q("3b501d14-9efd-4d8e-b731-7b3ee3517b35", spring("series", { x: 1, k: ["K₁", "K₂"], m: "m" }), { trap: "Adding K₁ + K₂ is for springs side by side. f × (N/m) is not even a length." }),
        ask("Cut it in half", "A spring of 100 N/m is cut into two equal halves. What is k of one half?", "200 N/m. Half the length stretches half as much.", r`Two halves in series must give 100: $\frac1{200} + \frac1{200} = \frac1{100}$.`, after(cut(1, "half", "half", "whole"))),
        q("ebe4c03c-0c80-4e8e-b8f3-c279b3fce0d9", cut(3, "L₁", "L₂", "L"), { faster: "A piece is stiffer than K: (a) or (b). For a very large N, L₁ is nearly all of L, so k is near K: (b)." }),
      ],
      exam: [
        idea("Where the energy goes", r`\tfrac12 kx^2 \;\rightleftharpoons\; mgh \;\rightleftharpoons\; \tfrac12 mv^2`, ["With no loss, spring energy turns into height or speed.", "If a body stops dead, its kinetic energy can turn into heat.", r`Bounce: speed after $= e \times$ speed before.`], spring("horizontal", { x: -1, k: ["k"], m: "m" })),
        q("a524fd99-2063-467a-8838-602e08853709", launch, { trap: "8 m comes from F × x = 4 J. The force grows from 0, so the spring holds only ½Fx = 2 J.", faster: "½Fx = mgh, so h = Fx ÷ 2mg = 4 ÷ 1 = 4 m." }),
        q("d60aabce-2a3e-4f9a-9752-74893e519f66", bullet, { trap: "Forgetting the ½ of kinetic energy gives 3V²/4Js. The mass cancels on both sides." }),
        ask("A bounce", r`A ball hits the floor at $10\ \text{m s}^{-1}$ with $e = 0.5$. Speed after? What part of the height does it regain?`, r`$5\ \text{m s}^{-1}$. It regains $e^2 = \frac14$ of the height.`, r`Height goes as $v^2$.`, bounce),
        challenge("64ae36f2-02de-43d5-bc65-7a798a321627", drop, { faster: "k is in N/m, so h² is below: (a) or (b). The ball falls s + h, so (b)." }),
      ],
      close: [
        wrong("A shorter spring", "A piece of a spring is softer than the whole spring.", r`A piece is STIFFER: $k \propto 1/l$. Half a spring has $2k$.`, after(cut(1, "2k", "2k", "k", "A spring of force constant k is cut into two equal halves, each of force constant 2k."))),
        recap(r`$F = kx$ and $U = \frac12 kx^2$.`, r`Series: $\frac1{k_s} = \frac1{k_1} + \frac1{k_2}$.`, r`A cut piece: $k \propto 1/l$.`, "Follow the energy: spring, height, speed, heat."),
        ...homework("b990ec14-1b1e-4837-979c-017c2b9143c6", "cfffce28-bf6a-4198-9346-2ba8f0d9c690", "e23b500e-fac7-4300-a426-18d6e9b6af30"),
      ],
    },
  ],
);
