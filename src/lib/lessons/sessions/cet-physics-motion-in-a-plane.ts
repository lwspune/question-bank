/** MHT-CET Physics, Motion in a Plane: vectors, straight line motion, projectiles, circles. */
import { graph } from "../graphFigures";
import { projectile, river, turn, vectors, verticalCircle } from "../mechanicsFigures";
import { withAnswer as after } from "../pictures";
import { arc, arrow, dot, flat, rightAt, seg, text } from "../spaceFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const O = [0, 0];
const rad = (d: number) => (d * Math.PI) / 180;
const way = (len: number, deg: number) => [len * Math.cos(rad(deg)), len * Math.sin(rad(deg))];

/** One arrow and its two parts, the angle marked at the foot. */
const split = (len: number, deg: number, says: [whole: string, across: string, up: string]) => {
  const [x, y] = way(len, deg);
  return flat("An arrow split into a part along x and a part along y", [
    arrow(O, [x, y], says[0], { side: "nw" }),
    arrow(O, [x, 0], says[1], { side: "s", step: 1 }),
    arrow([x, 0], [x, y], says[2], { side: "e", step: 2 }),
    rightAt([x, 0], O, [x, y], { step: 2 }),
    arc(O, [1, 0], [x, y], Number.isInteger(deg) ? `${deg}°` : "θ"),
  ]);
};
/** Two arrows from one point, with what is written for the angle between them. */
const between = (a: number[], b: number[], names: [string, string], angle?: string, square = false) =>
  flat("Two arrows from one point with the angle between them", [
    arrow(O, a, names[0]),
    arrow(O, b, names[1]),
    ...(square ? [rightAt(O, a, b, { step: 1 })] : angle ? [arc(O, a, b, angle, { step: 1 })] : []),
  ]);
/** Two arrows along one line, one three times the other. */
const along = (a: number[], b: number[]) =>
  flat("Two arrows pointing the same way, one three times as long", [
    arrow(O, a, "A = 3B", { side: "nw" }),
    arrow([2.5, 0], [2.5 + b[0], b[1]], "B", { side: "se", step: 1 }),
  ]);
/** A and B with the sum and the difference as the two diagonals of a rhombus. */
const rhombus = () => {
  const a = [4, 0];
  const b = way(4, 60);
  const sum = [a[0] + b[0], b[1]];
  return flat("A parallelogram with equal sides: its two diagonals cross at a right angle", [
    arrow(O, a, "A", { side: "s" }),
    arrow(O, b, "B", { side: "nw" }),
    seg(a, sum, undefined, { dashed: true }),
    seg(b, sum, undefined, { dashed: true }),
    arrow(O, sum, undefined, { step: 1 }),
    text([4.2, 1.5], "A + B", { step: 1 }),
    arrow(b, a, undefined, { step: 2 }),
    text([3.35, 2.8], "A − B", { step: 2 }),
  ]);
};
/** A, then B twice: the second time B is doubled and the result stands straight up on A. */
const doubled = () => {
  const a = [4, 0];
  const b = [-2, 2];
  const one = [a[0] + b[0], b[1]];
  const two = [a[0] + 2 * b[0], 2 * b[1]];
  return flat("A, with B added once and then twice; the second result is at right angles to A", [
    arrow(O, a, "A", { side: "s" }),
    arrow(a, one, "B", { side: "e" }),
    arrow(O, one, "C", { side: "nw", step: 1 }),
    arrow(one, two, "B again", { side: "e", step: 2 }),
    arrow(O, two, "A + 2B", { side: "w", step: 3 }),
    rightAt(O, a, two, { step: 3 }),
  ], { tall: 320 });
};
/** A straight line graph of v against t, built from corner points. */
const vt = (pts: [number, number][], low: number, high: number, areas: [number, number, string][], says = "v", ticks = pts.slice(1).map(([x]) => x)) => {
  const f = (x: number) => {
    const i = pts.findIndex((p, k) => k > 0 && x <= p[0]);
    const [a, b] = [pts[i - 1] ?? pts[0], pts[i] ?? pts[pts.length - 1]];
    return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1);
  };
  const end = pts[pts.length - 1][0];
  return graph(`A graph of ${says} against time`, {
    from: 0,
    to: end,
    low,
    high,
    curves: [{ f, says }],
    areas: areas.map(([from, to, label]) => ({ f, from, to, says: label })),
    across: ticks.map((x): [number, string] => [x, `${x}`]),
    up: [...new Set(pts.map((p) => p[1]).filter((y) => y !== 0))].map((y): [number, string] => [y, `${y}`]),
  });
};
/** A runs straight at the point where it will meet B. */
const chase = () =>
  flat("A right triangle: A, B and the meeting point", [
    seg(O, [4, 0], "a", { side: "s" }),
    arrow([4, 0], [4, 3], "V₁t", { side: "e", step: 1 }),
    arrow(O, [4, 3], "Vt", { side: "nw", step: 2 }),
    rightAt([4, 0], O, [4, 3]),
    dot(O, "A", { side: "sw" }),
    dot([4, 0], "B", { side: "se" }),
  ]);
/** Seen by A: B moves straight across A's path. */
const planes = () => {
  const a = way(3.46, 30);
  const b = way(4, 60);
  return flat("The velocities of A and B and the difference between them, which is at right angles to A", [
    arrow(O, a, "vA", { side: "se" }),
    arrow(O, b, "vB", { side: "nw" }),
    arrow(a, b, "B seen by A", { side: "ne", step: 2 }),
    rightAt(a, O, b, { step: 2 }),
    arc(O, a, b, undefined, { step: 1 }),
    text(way(1.25, 45), "30°", { step: 1 }),
  ], { tall: 380 });
};
/** Half a circle walked, or three quarters: the arc and the straight step. */
const round = (turns: number, says: [path: string, straight: string]) => {
  const at = (deg: number) => way(3, deg);
  const end = turns * 360;
  const n = 24;
  const arcs = Array.from({ length: n }, (_, i) => seg(at((end * i) / n), at((end * (i + 1)) / n), i === n / 2 ? says[0] : undefined, { step: 1 }));
  return flat("A circle, the way gone round it and the straight step from start to finish", [
    ...Array.from({ length: 36 }, (_, i) => seg(at(i * 10), at((i + 1) * 10), undefined, { dashed: true })),
    ...arcs,
    arrow(at(0), at(end), says[1], { step: 2, side: turns > 0.5 ? "nw" : "sw" }),
    dot(at(0), "start", { side: "e" }),
    dot(at(end), "end", { side: turns === 0.5 ? "w" : turns < 0.5 ? "n" : "s", step: 2 }),
  ], { tall: 320 });
};
/** Velocity at two opposite points of a circle. */
const opposite = () =>
  flat("A circle with the velocity at two opposite points: equal in size, opposite in direction", [
    ...Array.from({ length: 36 }, (_, i) => seg(way(3, i * 10), way(3, (i + 1) * 10), undefined, { dashed: true })),
    arrow([3, 0], [3, 2.4], "V up", { side: "e", step: 1 }),
    arrow([-3, 0], [-3, -2.4], "V down", { side: "w", step: 2 }),
    dot([3, 0], "P", { side: "sw" }),
    dot([-3, 0], "Q", { side: "ne" }),
    text([0, 0], "change = 2V", { step: 2 }),
  ], { tall: 320 });
/** Two trains coming towards each other, each on its own line. */
const headOn = () =>
  flat("Two trains on two tracks moving towards each other, at 5 m/s and 10 m/s", [
    arrow([0, 2], [4, 2], "5 m/s", { side: "n" }),
    arrow([12, 0], [4, 0], "10 m/s", { side: "s", step: 1 }),
    text([8, 2], "closing: 15 m/s", { step: 2 }),
  ]);
/** A slow part and then a fast part of one journey: distance against time. */
const twoSpeeds = () =>
  flat("Distance against time in two parts with different slopes", [
    seg(O, [6, 0], "t", { side: "s" }),
    seg(O, [0, 4], "x", { side: "w" }),
    seg(O, [3, 1], "slow", { side: "nw", step: 1 }),
    seg([3, 1], [5, 4], "fast", { side: "nw", step: 2 }),
    dot([3, 1]),
  ]);
/** The same angle, the speed doubled: heights and ranges to one scale. */
const faster2u = () => {
  const path = (range: number) => (x: number) => (x <= range ? x - (x * x) / range : NaN);
  return graph("Two throws at 45 degrees, speed u and speed 2u, to one scale: the second rises four times as high", {
    from: 0,
    to: 40,
    low: 0,
    high: 13,
    curves: [{ f: path(10), says: "u" }, { f: path(40), says: "2u" }],
    level: [2.5, 10],
    up: [[2.5, "H"], [10, "4H"]],
  });
};
/** A throw at any angle θ with speed u: no numbers, for questions that give only letters. */
const anyThrow = (range?: string) => {
  const y = (x: number) => (9.6 * x * (8 - x)) / 64;
  return flat("A projectile thrown with speed u at an angle θ to the ground", [
    seg(O, [8.6, 0]),
    ...Array.from({ length: 32 }, (_, i) => seg([i / 4, y(i / 4)], [(i + 1) / 4, y((i + 1) / 4)])),
    arrow(O, [1.2, 1.44], "u", { side: "nw" }),
    arc(O, [1, 0], [1.2, 1.44], "θ"),
    seg([4, 0], [4, 2.4], "H", { side: "e", dashed: true }),
    ...(range ? [seg([0, -0.5], [8, -0.5], range, { side: "s", dashed: true })] : []),
  ]);
};
/** Two rails d apart, the outer one raised by h. */
const rails = () =>
  flat("A banked track: the rails are d apart along the slope and the outer rail is h higher", [
    seg(O, [6, 0]),
    seg(O, [6, 1.6], "d", { side: "nw" }),
    seg([6, 0], [6, 1.6], "h", { side: "e" }),
    arc(O, [1, 0], [6, 1.6], "θ"),
    dot(O, "inner", { side: "sw" }),
    dot([6, 1.6], "outer", { side: "n" }),
  ]);
/** The two accelerations when the speed is growing: only the one along the path does work. */
const working = () =>
  flat("A particle with one acceleration towards the centre and one along the path", [
    arrow(O, [-5, 0], "to centre: k²rt²", { side: "s" }),
    arrow(O, [0, 2.4], "along path: kr", { side: "w", step: 1 }),
    rightAt(O, [-5, 0], [0, 2.4], { step: 1 }),
    dot(O, "m", { side: "se" }),
  ]);
/** A car's two accelerations at one moment. */
const twoParts = () =>
  flat("Two accelerations at right angles: a large one to the centre and a small one along the path", [
    arrow(O, [-8, 0], "v²/r = 40", { side: "s" }),
    arrow(O, [0, 0.4], "2", { side: "e", step: 1 }),
    arrow(O, [-8, 0.4], "net", { side: "n", step: 2 }),
    dot(O, "car", { side: "se" }),
  ]);

export const CET_PHYSICS_MOTION_IN_A_PLANE = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Motion in a Plane", slug: "cet-physics-motion-in-a-plane" },
  [
    {
      title: "Vectors",
      goal: "Add vectors, use the dot and cross products, and read off a right angle or a parallel pair.",
      recall: [
        ask(
          "Break it into two",
          "A vector of size 10 makes $30^\\circ$ with the x axis. Its x part and y part?",
          r`$5\sqrt3$ and $5$`,
          r`x part $= 10\cos 30^\circ = 5\sqrt3$. y part $= 10\sin 30^\circ = 5$.`,
          after(split(10, 30, ["10", "5√3", "5"]))
        ),
      ],
      basic: [
        ask(
          "A walk in two parts",
          r`You walk $3\hat{i}$ and then $4\hat{j}$. How far are you from the start, and along which unit vector?`,
          r`$5$, along $\frac{3\hat{i}+4\hat{j}}{5}$`,
          r`The two parts are at right angles: $\sqrt{9+16}=5$. Divide the vector by its own size.`,
          after(split(5, 53.13, ["5", "3", "4"]))
        ),
        idea("Add part by part", r`\vec{R}=(A_x+B_x)\hat{i}+(A_y+B_y)\hat{j}+(A_z+B_z)\hat{k}`, [
          "Add the i parts, the j parts, the k parts.",
          r`Size: $|\vec{R}|=\sqrt{R_x^2+R_y^2+R_z^2}$.`,
          r`Unit vector: $\hat{R}=\vec{R}/|\vec{R}|$. It has size 1.`,
        ], vectors([4, 0, "A"], [3, 70, "B"], { sum: "R" })),
        q("2053b249-12be-43c3-b526-5b5762685b03", { faster: r`Add only two parts: $-2+1=-1$ and $3+2=5$. Only one option starts $-\hat{i}+5\hat{j}$.` }),
        q("b25610fb-b34d-4301-83de-11196673e347"),
        idea("Dot product: how much one lies along the other", r`\vec{A}\cdot\vec{B}=AB\cos\theta=A_xB_x+A_yB_y+A_zB_z`, [
          "The answer is a number, not a vector.",
          r`At right angles $\cos 90^\circ = 0$, so $\vec{A}\cdot\vec{B}=0$.`,
          "So for a right angle: multiply part by part, add, put zero.",
        ], between(way(5, 0), way(4, 50), ["A", "B"], "θ")),
        q("5cf53aa0-6fc2-4c10-ab58-1fe538b5693c", after(between([5, 2], [-1.2, 3], ["A", "B"], undefined, true)), {
          trap: r`$\frac{6}{5}$ comes from losing the sign when $5a+6=0$.`,
        }),
        q("74325bfa-8877-46c5-847c-2d8eedd56cd8", { faster: r`Try $x=1$: $b=2a$, so $7a=7$, $a=1$, $b=2$, and $2-6+4=0$. It fits.` }),
      ],
      build: [
        idea("Same direction, and the cross product", r`\vec{A}=k\,\vec{B}\;(\text{parallel}),\qquad |\vec{A}\times\vec{B}|=AB\sin\theta`, [
          "Parallel vectors: the parts are in one fixed ratio.",
          r`Cross product: size $AB\sin\theta$, direction at right angles to both.`,
          r`Parallel vectors have $\vec{A}\times\vec{B}=0$.`,
        ], between(way(5, 0), way(4, 65), ["A", "B"], "θ")),
        q("6e660b33-821a-495d-9835-785189a77d13", after(along([6, 9], [2, 3])), { trap: r`The k parts are $-1$ and $-p$. Keep both signs: $-1=3(-p)$.` }),
        q("c2b20d8a-7e5a-42a5-899c-b5182774a737", between(way(7 * Math.SQRT2, 0), way(14, 60), ["7√2", "14"], "60°")),
        q("d5006949-a73b-4544-a4a1-28e3fc39a4cd", after(rhombus()), { faster: r`$(\vec{A}+\vec{B})\cdot(\vec{A}-\vec{B})=A^2-B^2$. Zero means equal sizes.` }),
      ],
      exam: [
        idea("Resultant at right angles to one vector", r`\vec{R}\perp\vec{A}\;\Rightarrow\;\vec{R}\cdot\vec{A}=0`, [
          "Write the right angle as a dot product equal to zero.",
          r`Or draw it: a right triangle, and use Pythagoras.`,
          "The hypotenuse is the other vector.",
        ], flat("A right triangle of P, Q and the resultant R", [
          arrow(O, [3, 0], "P", { side: "s" }),
          arrow([3, 0], [0, 3], "Q", { side: "ne", step: 1 }),
          arrow(O, [0, 3], "R", { side: "w", step: 2 }),
          rightAt(O, [3, 0], [0, 3], { step: 2 }),
        ])),
        q("8f6ec81f-3380-4468-9fd7-fbd2cc368fe7", after(flat("P and Q drawn from one point, 135 degrees apart, with R straight up", [
          arrow(O, [3, 0], "P", { side: "s" }),
          arrow(O, [-3, 3], "Q", { side: "w" }),
          arrow(O, [0, 3], "R = P + Q", { side: "e", step: 1 }),
          seg([-3, 3], [0, 3], undefined, { dashed: true, step: 1 }),
          arc(O, [3, 0], [-3, 3], "135°", { step: 2 }),
        ])), { faster: r`An angle between vectors is at most $\pi$, and Q leans backwards, so it is over $\frac{\pi}{2}$. Only $\frac{3\pi}{4}$.` }),
        q("22c45aef-90ba-49c3-993f-4c7b1974ea4b", after(doubled())),
        challenge("06496483-a712-4760-862e-a44fc6c6c3e4", { faster: r`$(\vec{a}\cdot\vec{b})^2+|\vec{a}\times\vec{b}|^2=a^2b^2$. So $x^2 = 26\times 49-35^2 = 49$.` }),
      ],
      close: [
        wrong("Dot is cos, cross is sin", r`$|\vec{A}\cdot\vec{B}| = AB\sin\theta$`, r`$\vec{A}\cdot\vec{B}=AB\cos\theta$, and $|\vec{A}\times\vec{B}|=AB\sin\theta$.`),
        recap(
          "Add vectors part by part. Divide by the size for a unit vector.",
          "Right angle: dot product zero. Parallel: parts in one ratio.",
          r`$(\vec{A}+\vec{B})\perp(\vec{A}-\vec{B})$ means $A=B$.`
        ),
        ...homework("b9c64129-6eaf-48bc-8ff4-e1441bbf8ee1", "4afaa78f-637b-4612-b0f9-162589ce0be3", "10e3adbd-f55f-4669-a210-40c1aa269ba7", "b9ed750c-4f71-4988-bcfb-d0ffb5a1af65", "e8e1e4b6-a5d5-42fb-8596-99788c8f210b", "a2f74453-14ea-439a-a622-80929fbd1bbe"),
      ],
    },
    {
      title: "Graphs and relative motion",
      goal: "Read a velocity graph, and solve meeting problems with one body seen from the other.",
      recall: [
        ask("One equation first", r`A car starts from rest with $a=2\ \text{m s}^{-2}$. Its speed after 5 s, and the distance?`, r`$10\ \text{m s}^{-1}$, $25$ m`, r`$v=u+at=10$. $s=ut+\frac12at^2=25$.`),
      ],
      basic: [
        ask(
          "Read the picture",
          r`A body's speed rises evenly from 0 to $10\ \text{m s}^{-1}$ in 4 s. How far does it go?`,
          r`$20$ m`,
          r`The area under the line is a triangle: $\frac12\times 4\times 10 = 20$.`,
          vt([[0, 0], [4, 10]], 0, 12, [[0, 4, "area"]])
        ),
        idea("A velocity graph holds two answers", r`a=\text{slope},\qquad \text{displacement}=\text{area}`, [
          "Area above the time axis counts as plus.",
          "Area below the axis counts as minus.",
          "Displacement: add with signs. Distance: add the sizes.",
        ], vt([[0, 4], [2, 4], [3, 0], [4, -4], [6, -4]], -6, 6, [[0, 2, "+"], [4, 6, "−"]], "v", [2, 3])),
        q("e7c053a7-df5a-4e3d-b26c-4c5b271f037f", { trap: r`$8:5$ and $7:4$ put the larger number first. Displacement can never be more than distance.` }),
        q("b2b11929-b1d9-4152-8b10-16dfb844f0df", { faster: "Count the areas in 8s: +2, −1, +2, −1. Net 2, total 6, so 1 : 3." }),
        q("341790d6-82c4-4353-8258-1282a4f73836", after(graph("Acceleration 2a − 6bt falls in a straight line and crosses zero at a over 3b", { from: 0, to: 1, low: -2, high: 3, curves: [{ f: (t) => 2 - 6 * t, says: "a" }], dots: [[1 / 3, 0, "a/3b"]] })), {
          trap: r`$\frac{a}{b}$ is where $x$ is zero again. Differentiate twice for acceleration.`,
        }),
        q("eeeaa30e-53da-4fc2-b5c4-b69c55ac3bee", after(vt([[0, 15], [50, 0], [60, 0]], 0, 18, [[0, 50, "375 m"]])), {
          trap: r`$t=60$ in $ut-\frac12at^2$ gives 360 m, then 40 m. But the car stopped at 50 s and stays.`,
        }),
      ],
      build: [
        idea("Average speed", r`v_{av}=\frac{\text{total distance}}{\text{total time}}`, [
          "Never average the two speeds unless the times are equal.",
          r`Equal distances: $v_{av}=\frac{2v_1v_2}{v_1+v_2}$.`,
        ], twoSpeeds()),
        q("964ee724-6392-49b9-91a4-0fb395ce37ee", { faster: r`Take $x=10$: 25 m at $\frac{50}{7}$ takes 3.5 s. First part 2 s, so 15 m in 1.5 s: $10\ \text{m s}^{-1}$.` }),
        idea("Sit on one of them", r`\vec{v}_{AB}=\vec{v}_A-\vec{v}_B`, [
          "Opposite ways: speeds add.",
          "Same way: speeds subtract.",
          "To cross, trains cover the sum of their lengths.",
          "Equal velocities: the gap stops changing.",
        ], headOn()),
        q("9ce41d9a-0fb3-492a-b3d5-50f4fd0d9a02", { trap: "2 s comes from covering only one train length. The rear must pass the rear: 60 m." }),
        q("87c4f563-54b2-491a-a084-c3a304c2cb34", after(graph("Two velocity lines: steady u and one rising from zero; the area between them is the gap", { from: 0, to: 6, low: 0, high: 7, curves: [{ f: () => 4, says: "u" }, { f: (t) => t, says: "at" }], areas: [{ f: () => 4, g: (t) => t, from: 0, to: 4, says: "gap" }] })), {
          faster: r`The gap is the triangle: base $\frac{u}{a}$, height $u$.`,
        }),
      ],
      exam: [
        idea("Moving at right angles: draw the triangle", r`(Vt)^2=a^2+(V_1t)^2`, [
          "One runs straight for the meeting point.",
          "The sides are distances, each speed times the same t.",
          "A boat going straight across aims upstream: same triangle.",
        ], chase()),
        q("c14c0871-d07a-49d6-9c50-d716bdaa958a", after(chase()), { faster: r`Units: $t$ needs $\frac{a}{\text{speed}}$, so a square root with $a^2$ on top. And $V>V_1$ to catch up.` }),
        q("d02e7f5f-713b-4a0f-bfb0-336e7445bd8d", after(river({ boat: 2, stream: 1, aim: 30, width: "D" })), { trap: r`$\frac{\sqrt3D}{2V_B}$ multiplies by $\cos30^\circ$. The speed across is $V_B\cos30^\circ$, so it goes below $D$.` }),
        challenge("ae86237b-2957-4838-b135-de33afbbcff6", after(planes())),
      ],
      close: [
        wrong("Running past the stop", r`A braking car: use $s=ut-\frac12at^2$ for the whole minute.`, r`First find when it stops, $t=\frac{u}{a}$. After that it does not move.`),
        recap(
          "Slope of v against t is a. Area is displacement.",
          "Distance adds the sizes of all areas.",
          "Relative velocity: subtract the velocity of the one you sit on.",
          "Right angle motion: one right triangle."
        ),
        ...homework("5dc3b5df-589d-45c6-b4e0-afc2392110f0", "b62c11b7-7955-4ce6-8ddb-b782716a03c7", "c7486323-ac6b-4c77-ba5f-b32c025a45f7", "d0195eb6-a463-43eb-a9c6-0563fd66ee55", "e20e8b54-77aa-4ad2-9a35-610ce45886b1", "2090bf96-89f1-4aa1-b605-ac07ac9c6ca1"),
      ],
    },
    {
      title: "Projectiles",
      goal: "Split a throw into its two motions and find time, height, range and the speed at any point.",
      recall: [
        ask("Only gravity", r`A stone is dropped. How far does it fall in 2 s? ($g=10$)`, r`$20$ m`, r`$h=\frac12gt^2=\frac12\times10\times4=20$.`),
      ],
      basic: [
        ask(
          "Two motions in one",
          r`A ball leaves at $20\ \text{m s}^{-1}$ at $30^\circ$ to the ground. Its speed across and its speed upward?`,
          r`$10\sqrt3$ across, $10$ up`,
          r`$u\cos30^\circ$ across, $u\sin30^\circ$ up.`,
          after(split(20, 30, ["20", "10√3", "10"]))
        ),
        idea("Gravity acts only on the upward part", r`T=\frac{2u\sin\theta}{g},\quad H=\frac{u^2\sin^2\theta}{2g},\quad R=\frac{u^2\sin 2\theta}{g}`, [
          r`Across: steady speed $u\cos\theta$.`,
          r`Up: starts at $u\sin\theta$, loses $g$ every second.`,
          r`At the top the upward speed is zero.`,
        ], projectile(20, 45)),
        q("4885ba81-2dd9-46f9-9683-91480b1dc693", projectile(196, 30, { g: 9.8, range: false, height: false }), { trap: "10 s is only the time to the top. The flight is twice that." }),
        q("b1ca368b-6425-46c7-b0a9-74458460d0c4", after(anyThrow()), { faster: r`Falling from height $H$ takes $\sqrt{2H/g}$. The flight is twice that, whatever $\theta$ is.` }),
        q("8e6a2ad6-d357-4300-a461-57618280dd56", after(faster2u()), { faster: r`$H\propto u^2$. Double the speed, four times the height.` }),
      ],
      build: [
        idea("Two throws compared", r`R(\theta)=R(90^\circ-\theta),\qquad u\sin\theta=\text{same}\Rightarrow H=\text{same}`, [
          "Same speed, angles adding to 90°: same range.",
          "The same height means the same upward speed.",
          r`Range over height: $\frac{R}{H}=\frac{4}{\tan\theta}$.`,
        ], projectile(20, 30, { second: 60 })),
        q("3ae811b5-f8a2-4ed0-b97e-34d87e247e7f", after(projectile(20, 35, { second: 55, speed: "u" })), { faster: "Angles adding to 90° always give equal ranges: mark 1 : 1 with no working." }),
        q("e4fed120-aa5f-4b17-8943-5817b9b04249", { trap: r`$\sqrt2:\sqrt3$ has the ratio upside down. The flatter throw needs the larger speed.` }),
        q("15bb5441-34ce-4462-a1c9-0b3be4d4e524", after(anyThrow("R = nH")), { faster: r`Test $\theta=45^\circ$: $R=4H$, so $n=4$. Only $\tan^{-1}(4/n)$ gives $45^\circ$.` }),
      ],
      exam: [
        idea("At the top only the across speed is left", r`v_{top}=u\cos\theta,\qquad KE_{top}=E\cos^2\theta`, [
          "The across speed never changes.",
          "Use it to find the speed at any point.",
          r`Potential energy at the top: $E\sin^2\theta$.`,
        ], projectile(20, 60, { range: false, height: false })),
        q("94ee99c5-29fb-4c5b-b1a5-0005cf336cad", { trap: r`$E\cos\theta$ forgets to square. Energy goes as speed squared.` }),
        q("b82058f3-4642-4b01-b95c-9296b4067aee", after(projectile(20, 60, { range: false, height: "3u²/8g", speed: "u" }))),
        q("f72ea317-4c2d-4907-b048-28f00bfa364d", after(projectile(20, 30, { second: 90, speed: "u" })), { trap: r`$4:1$ is Q to P. The question asks P to Q, and P, thrown slant, rises less.` }),
        challenge("21baafa1-a973-469c-b677-7d6ae2bdf7dd", projectile(20, 45, { range: false, height: "h", speed: "V" })),
      ],
      close: [
        wrong("Which angle?", r`$60^\circ$ with the vertical: upward speed $u\sin 60^\circ$.`, r`Turn it to the ground angle first: $30^\circ$. Upward speed $u\sin30^\circ$.`, split(10, 30, ["u", "across", "up"])),
        recap(
          r`Across: $u\cos\theta$, steady. Up: $u\sin\theta$, with gravity.`,
          "Angles adding to 90° give the same range.",
          "Same height means same upward speed.",
          "Read whether the angle is with the ground or the vertical."
        ),
        ...homework("5cc589ec-f2a4-4b37-8aea-803859863506", "3d760e8f-b3c1-41fb-b88c-578e948f4db9", "b771e9ee-8aff-445b-a53c-8db464e2e3a1", "ea916a97-1f80-429a-81b1-cbaaa3868e04", "5a61abb8-0c9e-4bbb-b75e-3a8ae427e3cc", "f946fd47-1252-4e35-9a3d-c40cc735f702"),
      ],
    },
    {
      title: "Motion in a circle",
      goal: "Find distance, displacement, speed and acceleration on a circle, then use them on roads and in vertical circles.",
      recall: [
        ask("Round the circle", r`A circle has radius 7 m. The length of half of it? Take $\pi=\frac{22}{7}$.`, r`$22$ m`, r`Half the circumference is $\pi r = 22$.`),
      ],
      basic: [
        ask(
          "Half a round",
          "You walk half way round a circle of radius R. How far did you walk, and how far are you from the start?",
          r`$\pi R$ walked, $2R$ from the start`,
          "The path is the curve. The displacement is the straight step.",
          after(round(0.5, ["πR", "2R"]))
        ),
        idea("Path and straight step", r`\text{distance}=R\,\theta,\qquad \text{displacement}=2R\sin\frac{\theta}{2}`, [
          "Distance is measured along the curve.",
          "Displacement is the chord from start to finish.",
          r`One full round: displacement zero.`,
          r`Speed: $v=\omega r = 2\pi nr$, with $n$ rounds a second.`,
        ], round(0.25, ["Rθ", "chord"])),
        q("26fc8a70-550b-404b-ac26-81e8465e273e", after(round(0.5, ["πR", "2R"]))),
        q("1cc43b31-8216-4033-b9d6-ba1c58572b19", round(0.75, ["path", "?"]), { trap: r`80 m is the diameter, so $R=40$. Using $R=80$ gives $120\pi,\ 80\sqrt2$.` }),
        q("bbb13a93-b3e9-47ea-a25f-4e60399cc19e", turn({ speed: "v", force: "F", radius: "r" }), { trap: r`Constant speed is not constant velocity: the direction keeps turning.` }),
        q("83f97e71-b53e-4328-8eb9-86211339a5f0", turn({ speed: "v = ?", force: "F", radius: "π/2" }), { faster: r`$v=\frac{2\pi r\,x}{t}$. With $r=\frac{\pi}{2}$ the 2 cancels: $\pi^2x/t$.` }),
      ],
      build: [
        idea("Turning needs an acceleration", r`a_c=\frac{v^2}{r}=\omega^2r,\qquad a=\sqrt{a_c^2+a_t^2}`, [
          r`$a_c$ points to the centre: it turns the velocity.`,
          r`$a_t$ is along the path: it changes the speed.`,
          "Uniform circle: only the first one.",
        ], turn({ speed: "v", force: "v²/r", radius: "r" })),
        q("2220737b-e9eb-49c2-a9a6-080b8bfb5fc3", turn({ speed: "v", force: "a = ?", radius: "r" }), { trap: r`4 Hz means $\omega=2\pi f=8\pi$. Using $\omega=4\pi$ gives $8\pi^2$.` }),
        q("9a472a1b-894e-4cc8-8162-bf1536e753c4", after(opposite()), { trap: r`$\frac{V^2}{r}$ is the value at an instant. The average is $\frac{2V}{t}$ with $t=\frac{\pi r}{V}$.` }),
        q("6b62cf90-46a9-4842-a2ce-7af2a10395b3", after(twoParts()), { faster: "40 and 2 at right angles: 2 is too small to change 40." }),
      ],
      exam: [
        idea("What gives the force", r`\tan\theta=\frac{v^2}{rg},\qquad v_{top}\ge\sqrt{gr}`, [
          "Banked road: the slope of the road supplies the centre force.",
          r`For small angles $\tan\theta\approx\frac{h}{d}$, outer edge raised by $h$.`,
          "Vertical circle, top: least speed when gravity alone turns it.",
        ], verticalCircle({ top: "√(gr)", bottom: "√(5gr)" })),
        q("58dcc93e-9a89-4e78-a6b4-430879ad9d13", rails(), { faster: r`$r$ is a length: only $\frac{v^2d}{gh}$ has the units of metres among these.` }),
        q("b68a1037-1992-4bdf-865a-df6f3906124f", verticalCircle({ top: "v", radius: "r" }), { faster: r`Only C and D use $g$ and $r$. Frequency is $\omega=\sqrt{g/r}$ divided by $2\pi$, not multiplied.` }),
        challenge("68638dc7-8280-4d35-8160-f2cde9d4b738", after(working())),
      ],
      close: [
        wrong("Is the acceleration constant?", "Uniform circular motion has constant acceleration.", r`Its size $v^2/r$ is constant. Its direction turns all the time.`, opposite()),
        recap(
          "Displacement is the chord. Distance is the curve.",
          r`$v=2\pi nr$ and $a=v^2/r$ towards the centre.`,
          r`Banking: $\tan\theta=v^2/rg$. Top of a vertical circle: $\sqrt{gr}$.`,
          "Check whether you were given the radius or the diameter."
        ),
        ...homework("3484cabb-64f1-42a0-b952-305771c14cd3", "d5626578-44f5-417e-a595-bc5dd5964461", "72da74fb-7785-431b-beea-b5aab4250474", "2d8dc355-f8dd-495e-8d35-35d1a3c0369e", "37dd4952-6e63-46e6-ad51-9b6a15f5f45e", "0995943b-d6ab-45d5-962b-9364a3c85063"),
      ],
    },
  ]
);
