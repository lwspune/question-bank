import { box, circle, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

type Point = [number, number];
const path = (at: Point[], look: { ink?: number; step?: number; dashed?: boolean } = {}): Shape => ({ type: "line", at, ...look });
const arrow = (from: Point, to: Point, look: { ink?: number; step?: number } = {}): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const wing = (s: number): Point => [to[0] - 11 * Math.cos(a + s), to[1] - 11 * Math.sin(a + s)];
  return [path([from, to], look), path([wing(0.45), to, wing(-0.45)], look)];
};
const label = (x: number, y: number, t: string, step?: number, side: "start" | "middle" | "end" = "middle") => words(x, y, t, { side, step, bold: true });

/** The line of the motion from −A to +A. Each mark is [x as a part of A, words below, words above]. */
function track(alt: string, marks: [at: number, below: string, above?: string][], says?: string): FigurePicture {
  const x = (u: number) => 280 + 210 * u;
  return figure(
    alt,
    says ? 190 : 150,
    path([[x(-1), 80], [x(1), 80]]),
    [-1, 1].map((u) => path([[x(u), 62], [x(u), 98]])),
    marks.flatMap(([u, below, above], i) => [
      circle(x(u), 80, 9, { fill: i % 2, step: i + 1 }),
      label(x(u), 120, below, i + 1),
      ...(above ? [label(x(u), 40, above, i + 1)] : []),
    ]),
    says ? [label(280, 168, says, marks.length + 1)] : [],
  );
}

/** SHM as a point going round a circle: phase is the angle from the top, x is how far across. [degrees, words]. */
function round(alt: string, points: [deg: number, says: string][], says?: string): FigurePicture {
  const [cx, cy, r] = [200, 130, 100];
  const at = (deg: number): Point => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];
  return figure(
    alt,
    says ? 310 : 272,
    circle(cx, cy, r),
    path([[cx - r - 12, cy], [cx + r + 12, cy]]),
    label(cx - r - 20, cy, "−A", undefined, "end"),
    label(cx + r + 20, cy, "A", undefined, "start"),
    points.flatMap(([deg, t], i) => {
      const [px, py] = at(deg);
      const y = 40 + i * 44;
      return [
        path([[cx, cy], [px, py]], { ink: i % 2, step: i + 1 }),
        path([[px, py], [px, cy]], { dashed: true, step: i + 1 }),
        circle(px, py, 8, { fill: i % 2, step: i + 1 }),
        box(352, y - 9, 18, 18, { fill: i % 2, step: i + 1 }),
        label(382, y, t, i + 1, "start"),
      ];
    }),
    says ? [label(280, 290, says, points.length + 1)] : [],
  );
}

type Graph = Parameters<typeof graph>[1];
/** Words placed by data values, so that they stand clear of curves and axes: [x, y, words, side]. */
type Tag = [x: number, y: number, says: string, side?: "start" | "middle" | "end"];
function tagged(alt: string, g: Graph, tags: Tag[]): FigurePicture {
  const picture = graph(alt, g);
  // The same mapping graph() uses: 480 by 210, from (40, 16).
  const at = (x: number, y: number): Point => [40 + ((x - g.from) * 480) / (g.to - g.from), 16 + ((g.high - y) * 210) / (g.high - g.low)];
  return { ...picture, shapes: [...picture.shapes, ...tags.map(([x, y, t, side]) => label(...at(x, y), t, undefined, side ?? "middle"))] };
}

/** Speed against position: half an ellipse each way. Dots at [x / A, words]. */
const speedCurve = (alt: string, dots: [number, string][] = [], more: Partial<Graph> = {}, tags: Tag[] = []) =>
  tagged(
    alt,
    {
      from: -1.15,
      to: 1.15,
      low: 0,
      high: 1.4,
      curves: [{ f: (x) => (Math.abs(x) <= 1 ? Math.sqrt(1 - x * x) : NaN), breaks: [-1, 1] }],
      dots: dots.map(([x]) => [x, Math.sqrt(1 - x * x), ""]),
      across: [[-1, "−A"], [1, "A"]],
      ...more,
    },
    [
      [-0.85, 1.15, "top = ωA"],
      // Up and to the right of each dot, outside the curve.
      ...dots.map(([x, says]): Tag => [x + 0.05, Math.sqrt(1 - x * x) + 0.15, says, "start"]),
      ...tags,
    ],
  );

/** Potential and kinetic energy against position, in parts of the total. */
const energy = (alt: string, dots: [x: number, y: number, says: string][] = [], tags: Tag[] = [], marks: [x: number, says: string][] = []) =>
  tagged(
    alt,
    {
      from: -1.15,
      to: 1.15,
      low: 0,
      high: 1.35,
      curves: [{ f: (x) => (Math.abs(x) <= 1 ? x * x : NaN), breaks: [-1, 1] }, { f: (x) => (Math.abs(x) <= 1 ? 1 - x * x : NaN), breaks: [-1, 1] }],
      level: [1],
      upright: marks.map(([x]) => x),
      dots,
      across: [[-1, "−A"], ...marks, [1, "A"]],
    },
    [[-1.08, 1.12, "E"], [1.07, 1.09, "U"], [-0.15, 0.75, "K"], ...tags],
  );

/** A zigzag spring from a to b along a level line. */
const coil = (x1: number, x2: number, y: number, step?: number, ink = 0): Shape => {
  const n = 12;
  const pts: Point[] = [[x1, y]];
  for (let i = 1; i < n; i++) pts.push([x1 + 10 + ((x2 - x1 - 20) * (i - 0.5)) / (n - 1), y + (i % 2 ? -14 : 14)]);
  pts.push([x2, y]);
  return path(pts, { ink, step });
};
/** A zigzag spring hanging down. */
const drop = (x: number, y1: number, y2: number, step?: number, ink = 0): Shape => {
  const n = 12;
  const pts: Point[] = [[x, y1]];
  for (let i = 1; i < n; i++) pts.push([x + (i % 2 ? -14 : 14), y1 + 10 + ((y2 - y1 - 20) * (i - 0.5)) / (n - 1)]);
  pts.push([x, y2]);
  return path(pts, { ink, step });
};
const wall = (x: number, y = 20, h = 110): Shape => box(x, y, 16, h, { fill: 2 });
const block = (x: number, y: number, w: number, h: number, says: string, step?: number): Shape[] => [
  box(x, y, w, h, { step }),
  label(x + w / 2, y + h / 2, says, step),
];

/** A mass hanging from one spring: words beside it. */
function hanging(alt: string, mass: string, notes: string[], stretch = 130): FigurePicture {
  return figure(
    alt,
    stretch + 120,
    box(80, 10, 140, 14, { fill: 2 }),
    drop(150, 24, 24 + stretch, 1),
    block(110, 24 + stretch, 80, 60, mass, 1),
    notes.map((t, i) => label(260, 60 + i * 46, t, i + 2, "start")),
  );
}

/** A block between two walls, or on one spring when there is no right spring. */
function between(alt: string, left: string, right: string | undefined, says: string, mass = "m"): FigurePicture {
  return figure(
    alt,
    190,
    wall(20),
    coil(36, 220, 75, 1),
    block(220, 40, 100, 70, mass, 1),
    right ? [coil(320, 500, 75, 1, 1), wall(500), label(410, 30, right, 2)] : [],
    label(128, 30, left, 2),
    path([[10, 112], [530, 112]]),
    label(280, 160, says, 3),
  );
}

/** A pendulum of the given drawn length swung by `deg`, with words to its right. */
function swing(alt: string, notes: string[], o: { length?: number; deg?: number; lift?: "up" | "down"; long?: string; words?: number } = {}): FigurePicture {
  const length = o.length ?? 170;
  const a = ((o.deg ?? 20) * Math.PI) / 180;
  const [px, py] = [130, 30];
  const end: Point = [px + length * Math.sin(a), py + length * Math.cos(a)];
  return figure(
    alt,
    270,
    box(px - 60, py - 14, 120, 14, { fill: 2 }),
    path([[px, py], [px, py + length + 14]], { dashed: true }),
    path([[px, py], end], { ink: 0, step: 1 }),
    circle(end[0], end[1], 16, { fill: 0, step: 1 }),
    o.long ? [label(px - 22, py + length / 2, o.long, 1, "end")] : [],
    o.lift ? [...arrow([40, o.lift === "up" ? 220 : 130], [40, o.lift === "up" ? 130 : 220], { ink: 1, step: 2 }), label(40, 248, "a", 2)] : [],
    notes.map((t, i) => label(o.words ?? 270, 60 + i * 48, t, i + 2, "start")),
  );
}

/** A block floating with a part of its side under the liquid. */
const floating = (alt: string, under: number, notes: string[]): FigurePicture => {
  const [side, x, surface] = [120, 70, 130];
  return figure(
    alt,
    270,
    box(20, surface, 230, 110, { fill: 0 }),
    box(x, surface - side * (1 - under), side, side, { step: 1 }),
    path([[20, surface], [250, surface]], { ink: 0 }),
    label(x + side / 2, surface - side * (1 - under) + 24, "d", 1),
    label(45, surface + 90, "ρ"),
    notes.map((t, i) => label(280, 60 + i * 48, t, i + 2, "start")),
  );
};

/** A small ball in a shallow dish that is part of a circle of radius R. */
const dish = (alt: string, notes: string[]): FigurePicture => {
  const [cx, cy, r] = [150, 20, 200];
  const at = (deg: number): Point => [cx + r * Math.sin((deg * Math.PI) / 180), cy + r * Math.cos((deg * Math.PI) / 180)];
  const ball = at(18);
  return figure(
    alt,
    260,
    path(Array.from({ length: 41 }, (_, i) => at(-35 + (70 * i) / 40)), { ink: 0 }),
    circle(cx, cy, 5, { fill: 2 }),
    path([[cx, cy], [ball[0] - 4, ball[1] - 12]], { dashed: true, step: 1 }),
    circle(ball[0] - 4, ball[1] - 14, 13, { fill: 1, step: 1 }),
    label(cx - 14, 100, "R", 1, "end"),
    notes.map((t, i) => label(320, 60 + i * 48, t, i + 2, "start")),
  );
};

/** Bars to one scale: [name, height in parts, words on top]. */
const bars = (alt: string, list: [name: string, size: number, says: string][]): FigurePicture => {
  const most = Math.max(...list.map((b) => b[1]));
  return figure(
    alt,
    260,
    path([[40, 210], [520, 210]]),
    list.flatMap(([name, size, says], i) => {
      const x = 280 + (i - (list.length - 1) / 2) * 150;
      const h = (150 * size) / most;
      return [box(x - 40, 210 - h, 80, h, { fill: i % 2, step: i + 1 }), label(x, 192 - h, says, i + 1), label(x, 238, name, i + 1)];
    }),
  );
};

/** MHT-CET Physics, Oscillations. From /notes and the past questions. */
export const CET_PHYSICS_OSCILLATIONS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Oscillations", slug: "cet-physics-oscillations" },
  [
    {
      title: "Position, speed and acceleration",
      goal: "Find the speed or acceleration of a particle in SHM at any position.",
      recall: [
        ask("At the middle and the ends", "In SHM $a = -\\omega^2 x$. What is $a$ at the mean position? Where is it largest?", "Zero at the mean. Largest at the ends, $\\omega^2 A$.", undefined, after(track("The line of SHM with the mean position and the two ends marked", [[0, "a = 0"], [-1, "max a"], [1, "max a"]]))),
        ask("From the period", "A particle has $T = 2$ s. What is $\\omega$?", "$\\omega = \\dfrac{2\\pi}{T} = \\pi$ rad/s.", ),
      ],
      basic: [
        ask("Fast or slow?", "A swinging particle: where is it fastest, and where does it stop for a moment?", "Fastest at the mean position. It stops at the two ends.", undefined, after(speedCurve("Speed against position: largest in the middle, zero at both ends", [[0, "fastest"]]))),
        idea("The three results", "a = -\\omega^2 x, \\quad v_{\\max} = \\omega A, \\quad a_{\\max} = \\omega^2 A", ["$a$ always points to the mean position.", "Speed is largest at $x = 0$.", "Acceleration is largest at $x = \\pm A$.", "For a spring, $\\omega^2 = k/m$."], track("A particle on the line of motion: speed largest at the middle, acceleration largest at the ends", [[0, "v = ωA", "a = 0"], [1, "v = 0", "ω²A"]])),
        q("455a7f59-6cba-4058-8278-66a7c2470666", between("A block of 0.4 kg on a spring pulled 4 cm", "0.4 N at 4 cm", undefined, "m = 0.4 kg")),
        q("67618697-bf5e-45ea-9dd3-ab2a1e46ad01", between("A 0.25 kg block on a spring of 400 N/m with amplitude 4 cm", "k = 400 N/m", undefined, "m = 0.25 kg, A = 4 cm"), { trap: "(a) 16 m/s puts 4 cm as 0.4 m. It is 0.04 m.", faster: "$k/m = 1600$, so $\\omega = 40$. Then $40 \\times 4$ cm is 160 cm/s." }),
      ],
      build: [
        idea("Speed at any position", "v = \\omega\\sqrt{A^2 - x^2}", ["Use it when $x$ is given and $v$ is asked, or the other way.", "At $x = A/2$: $v \\approx 0.87\\,v_{\\max}$.", "Square it when two positions are given."], speedCurve("Speed against position is half an ellipse; at half the amplitude it is still 0.87 of the largest", [[0.5, "0.87"]])),
        q("73a6436c-cbec-4a76-9cd1-9217ad11632a", after(speedCurve("The speed at one third of the amplitude is close to the largest speed", [[1 / 3, "x = A/3"]])), { trap: "(a) $2\\pi a/T$ is the speed at the mean position. Here $x$ is not 0.", faster: "Speed must be a little under $2\\pi a/T$. Only (b) is." }),
        q("e1045dd9-5e81-4ade-939f-976e731e9eed", speedCurve("Speed against position, with a dashed line at one quarter of the largest speed", [], { level: [0.25] }, [[-0.5, 0.37, "ωA/4"]]), { trap: "(b) $A/4$ lets speed fall in step with $x$. It falls as $\\sqrt{A^2 - x^2}$.", faster: "A small speed means near an end. Only (d) is near $A$ and not past it." }),
        q("3452b8fe-718b-4187-bf9c-2644766b26f5", after(bars("Two bars: old largest speed, and six times that with amplitude doubled and period one third", [["before", 1, "V"], ["after", 6, "6V"]])), { faster: "$v_{\\max} = A\\omega$: $2 \\times 3$ times." }),
        q("93f58271-b2ef-4034-b003-f273421e5b74", track("The path of the particle is from one end to the other", [[-1, "−A"], [1, "A"]], "path length = 2A"), { trap: "(a) $\\alpha^2/\\beta$ is only the amplitude. The path is $2A$." }),
      ],
      exam: [
        idea("Two positions given", "\\omega^2 = \\dfrac{v_2^2 - v_1^2}{x_1^2 - x_2^2}", ["Write $v^2 = \\omega^2(A^2 - x^2)$ twice.", "Subtract: $A$ goes away.", "Accelerations given? Use $a_1 + a_2 = \\omega^2(x_1 + x_2)$."], ),
        q("81c51c0d-d421-4087-b9c0-c1406894221a", speedCurve("Two points on the speed curve: speed v1 at x1 and v2 at x2", [[0.35, "x₁, V₁"], [0.8, "x₂, V₂"]]), { faster: "The farther point is slower, so top and bottom run in opposite order: (b) goes. Swapping 1 and 2 must change nothing: (c) goes. (d) has wrong units." }),
        q("e818c70b-9184-4fed-b5ae-daab21cc45d1", after(speedCurve("Speeds 8 and 6 at 3 cm and 4 cm of a 5 cm amplitude", [[0.6, "3, 8"], [0.8, "4, 6"]])), { faster: "3, 4, 5 triangle: $A = 5$, then $8 = \\omega \\times 4$ and $\\omega = 2$." }),
        q("3b41ca29-54b0-42e7-886f-517c7a5d6d5a", speedCurve("Two positions: u with acceleration alpha, and v with the larger acceleration beta", [[0.35, "u, α"], [0.8, "v, β"]]), { faster: "Try $\\omega = 1$, $A = 5$ at $x = 3, 4$: $u = 4$, $v = 3$, $\\alpha = 3$, $\\beta = 4$. Only (a) gives 1.", trap: "(c) divides by $\\alpha - \\beta$ and gives a negative distance." }),
        challenge("2772b409-bf0a-43e6-a77b-5423817ea07d", after(track("Amplitude 4 cm; speed and acceleration have equal size at 3 cm", [[0, "0"], [0.75, "3 cm"], [1, "", "4 cm"]])), { trap: "(c) $2\\pi/\\sqrt{7}$ comes from forgetting the 3 in $|a| = \\omega^2 x$." }),
      ],
      close: [
        wrong("Half way is not half speed", "At $x = A/2$ the speed is $v_{\\max}/2$.", "$v = \\omega\\sqrt{A^2 - A^2/4} = 0.87\\,v_{\\max}$.", speedCurve("At half the amplitude the speed is 0.87 of the largest", [[0.5, "0.87"]])),
        recap("$a = -\\omega^2 x$: largest at the ends.", "$v = \\omega\\sqrt{A^2 - x^2}$: largest at the middle.", "$v_{\\max} = \\omega A$, $a_{\\max} = \\omega^2 A$, path $= 2A$.", "Two positions: square, then subtract."),
        ...homework("d5a15192-dd3f-42f3-bc4a-88c2df1f0104", "049bdba4-5711-4789-a96a-08ca980fdcd7", "3273544b-ef00-4fe9-bee5-be4cb2bbeaf1", "7569f144-184f-48ff-881a-d0d434bbb72e", "92357ef6-d0ab-411c-bb0b-e5380efbaba1", "53bdab35-0ac2-4bc2-9f45-55c508a07993"),
      ],
    },
    {
      title: "Time and phase",
      goal: "Find when a particle reaches a point, how far it moves in a second, and its phase.",
      recall: [
        ask("Three sines", "$\\sin 30^\\circ$, $\\sin 45^\\circ$, $\\sin 90^\\circ$?", "$\\tfrac12$, $\\tfrac{1}{\\sqrt2}$, 1.", undefined, after(round("Points at 30, 45 and 90 degrees round the circle", [[30, "30°: A/2"], [45, "45°: 0.71A"], [90, "90°: A"]]))),
        ask("One full turn", "$T = 12$ s. How much phase passes each second?", "$\\dfrac{2\\pi}{12} = \\dfrac{\\pi}{6}$ rad.", undefined, after(round("One turn in 12 seconds, so 30 degrees each second", [[30, "1 s"], [60, "2 s"]]))),
      ],
      basic: [
        ask("Quarter of a period", "A particle starts at the mean position. Where is it after $T/4$, and after $T/2$?", "At an end ($x = A$) after $T/4$. Back at the mean after $T/2$.", undefined, after(round("A point a quarter turn and a half turn round the circle", [[90, "T/4: x = A"], [180, "T/2: x = 0"]]))),
        idea("Start at the mean or at an end", "x = A\\sin\\omega t \\quad \\text{or} \\quad x = A\\cos\\omega t", ["From the mean use sine. From an end use cosine.", "From the mean: $A/2$ at $T/12$, $A/\\sqrt2$ at $T/8$.", "$A$ at $T/4$."], graph("Sine curve of position against time for a quarter period, with A/2 at T/12, A/√2 at T/8 and A at T/4", { from: 0, to: 6.6, low: 0, high: 1.3, curves: [{ f: (t) => Math.sin((Math.PI * t) / 6) }], dots: [[1, 0.5, "A/2"], [1.5, Math.SQRT1_2, "A/√2"], [3, 1, "A"]], across: [[1, "T/12"], [3, "T/4"], [6, "T/2"]] })),
        q("8f669e83-c245-44d2-bb0b-80dab206eb2a", round("From the top of the circle to where x is half the amplitude is 30 degrees", [[0, "start"], [30, "x = A/2"]]), { trap: "(d) $T/6$ is the time from the end to $A/2$, using cosine." }),
        q("6bdc5acd-dd19-4dd5-804b-ccd4f1765cca", track("The motion from the middle to half way takes 2 seconds, then on to the end", [[0, "0"], [0.5, "A/2"], [1, "A"]], "0 to A/2 takes 2 s"), { trap: "(b) 2 s thinks equal distances take equal time. The outer half is slower.", faster: "Mean to $A/2$ is $T/12$; $A/2$ to $A$ is $T/6$. Always double." }),
      ],
      build: [
        idea("Phase", "\\phi = \\omega t + \\alpha, \\qquad \\omega = \\dfrac{2\\pi}{T}", ["One full oscillation adds $2\\pi$.", "$\\alpha$ is the phase at $t = 0$.", "Phase gap in time $\\Delta t$: $\\omega\\,\\Delta t$."], round("Phase is the angle turned on the circle; it starts at alpha", [[30, "α"], [120, "ωt + α"]])),
        q("3c27ba9b-82d3-41f1-93d3-c9dac1ac4ef5", after(round("Period 16 s: 45 degrees at 2 s and 90 degrees at 4 s", [[45, "t = 2 s"], [90, "t = 4 s"]])), { faster: "2 s out of 16 s is one eighth of a turn: $2\\pi/8$." }),
        q("54995082-30f3-4a8d-a6a0-2fabb0912a4a", round("Displacement 5 of amplitude 10 at the start means a starting phase of 30 degrees", [[30, "t = 0"]]), { trap: "(b) $\\pi/2$ is only $\\omega t$. Total phase also has $\\alpha$." }),
        q("3a2f616f-719d-4dee-9a71-35ec7c5b677b", graph("A cosine curve of period 1 second: it starts at an end", { from: 0, to: 1.05, low: -1.2, high: 1.5, curves: [{ f: (t) => Math.cos(2 * Math.PI * t) }], across: [[0.5, "0.5 s"], [1, "1 s"]] }), { faster: "Cosine starts at an end. Fastest at the mean, a quarter period later." }),
      ],
      exam: [
        q("414cbbed-0afb-497a-a5fb-9eb45a73bea6", round("Period 8 s: 45 degrees after 1 second and 90 degrees after 2 seconds", [[45, "1 s"], [90, "2 s"]]), { trap: "(d) adds $x(1)$ and $x(2)$. The second distance is $x(2) - x(1)$." }),
        q("60d591b7-1819-4a82-879b-f27f96d32658", round("Period 12 s: 30 degrees after 1 second and 60 degrees after 2 seconds", [[30, "1 s"], [60, "2 s"]]), { trap: "(c) is second distance over $x(2)$. The question wants first over second.", faster: "$x(1) = 0.50A$, $x(2) = 0.87A$: compare 0.50 with 0.37." }),
        q("ae1be205-d665-44ce-aeb0-6efa1b54c751", round("Period 16 s: 2 seconds after the mean position the phase is 45 degrees", [[0, "t = 2 s"], [45, "t = 4 s"]]), { trap: "Count time from the mean: $4 - 2 = 2$ s. With 4 s the speed would be 0." }),
        challenge("e53a6bd2-fccf-484f-a823-317c5014a3f3", after(round("When A has done two turns, B has done one and a third turns", [[0, "A: 2 turns"], [120, "B: 1⅓ turns"]])), { faster: "B does $2 \\div 1.5 = \\tfrac43$ turns. The gap is $\\tfrac23$ of a turn." }),
      ],
      close: [
        wrong("Half the distance, half the time", "Mean to $A/2$ takes half of $T/4$, so $T/8$.", "It takes $T/12$: the particle is fast near the mean.", round("Half the amplitude is reached at 30 degrees, not 45", [[30, "A/2: T/12"], [45, "0.71A: T/8"]])),
        recap("Start at the mean: sine. At an end: cosine.", "$A/2$ at $T/12$, $A/\\sqrt2$ at $T/8$, $A$ at $T/4$.", "Distance in the 2nd second is $x(2) - x(1)$.", "Phase gap $= \\omega\\,\\Delta t$."),
        ...homework("ec1fc331-b74e-4deb-b526-4e13a0993a08", "d2456ee1-7fe0-43da-ab29-303faee88142", "7ee6ae05-1b0d-4302-a02c-79449c5123ea", "21f0ddad-a263-46af-8fa8-7370e7fe555b", "53ee1e5b-6954-447d-8d81-eec12090621c", "923afe05-acb3-4589-b681-07cd137e35ab"),
      ],
    },
    {
      title: "Energy in SHM",
      goal: "Split the energy into kinetic and potential at any position or time.",
      recall: [
        ask("At the two special places", "Where is all the energy kinetic? Where is it all potential?", "Kinetic at the mean position, potential at the ends.", undefined, after(energy("Potential energy is largest at the ends and kinetic energy at the middle"))),
        ask("Spring energy", "Energy stored in a spring stretched by $x$?", "$\\tfrac12 kx^2$.", undefined, between("A stretched spring holding energy", "stretch x", undefined, "U = ?")),
      ],
      basic: [
        ask("Half the amplitude", "At $x = A/2$, what fraction of the total energy is potential?", "One quarter, since $U \\propto x^2$.", undefined, after(energy("At half the amplitude the potential energy is a quarter of the total", [[0.5, 0.25, "¼"]]))),
        idea("The three energies", "U = \\tfrac12 kx^2,\\quad K = \\tfrac12 k(A^2 - x^2),\\quad E = \\tfrac12 kA^2", ["$E$ is the same everywhere.", "$U/E = x^2/A^2$.", "$E = \\tfrac12 m\\omega^2 A^2$, so $E \\propto f^2 A^2$."], energy("Potential and kinetic energy always add to the same total")),
        q("17734051-2426-416c-86cf-d77ad65444ff", energy("Potential and kinetic energy, to read at half the amplitude", [], [], [[0.5, "A/2"]]), { trap: "(c) $2E/4$ takes half the distance as half the energy. $U$ goes as $x^2$." }),
        q("f807bed2-9495-431b-8db3-f869e118281c", after(bars("Kinetic energy three parts and potential energy one part", [["K", 3, "3"], ["U", 1, "1"]]))),
      ],
      build: [
        idea("Ratios give the position", "\\dfrac{x^2}{A^2} = \\dfrac{U}{U + K}", ["Write $K : U$ as parts.", "$U$ parts over total parts is $x^2/A^2$.", "$K = U$ at $x = A/\\sqrt2 \\approx 0.71A$."], energy("The two curves cross at 0.71 of the amplitude", [[0.707, 0.5, ""]], [[0.79, 0.5, "0.71A", "start"]])),
        q("06896a78-7af5-433f-8362-aa6e5e1885ec", bars("Potential energy eight parts and kinetic energy one part", [["U", 8, "8"], ["K", 1, "1"]]), { faster: "$U$ is 8 parts of 9, so $x^2/A^2 = 8/9$." }),
        q("e9792eb5-a2ac-4e1c-bcee-6c3720c83fdb", bars("Kinetic energy is a quarter more than potential energy", [["K", 5, "5"], ["U", 4, "4"]]), { faster: "$K : U = 5 : 4$, so $x^2/A^2 = 4/9$ and $x = \\tfrac23 \\times 3$." }),
        q("37fae3c3-70cb-4bca-a5bd-d9baaffbe00b", after(bars("Kinetic 2 J and potential 1.2 J add to the total", [["K", 2, "2 J"], ["U", 1.2, "1.2 J"], ["E", 3.2, "3.2 J"]])), { trap: "Using only the 2 J gives about 0.099 m, close to (b). Add both energies." }),
        q("c4d88bca-1032-448b-978b-bce16e1122d5", energy("Released from 10 cm, looked at when half way in at 5 cm", [[0.5, 0.75, ""]], [[0.5, 1.16, "K = 0.25 J"]]), { trap: "(d) 50 puts $\\tfrac12 kA^2 = 0.25$ J. At 5 cm some energy is still potential." }),
      ],
      exam: [
        idea("Energy and time", "\\dfrac{U}{K} = \\tan^2\\omega t \\quad \\text{(from the mean)}", ["$K$ share $= \\cos^2\\omega t$.", "$K$ is 75% at $T/12$.", "$K$ is 50% at $T/8$."], graph("Kinetic energy share against time for a quarter period", { from: 0, to: 3.5, low: 0, high: 1.35, curves: [{ f: (t) => Math.cos((Math.PI * t) / 6) ** 2, says: "K" }], dots: [[1, 0.75, "75%"], [1.5, 0.5, "50%"]], across: [[1, "T/12"], [3, "T/4"]] })),
        q("135cbfa6-f44c-42c9-a833-f4bc5e0d2a7a", round("At one sixth of a period the phase is 60 degrees", [[60, "t = T/6"]]), { trap: "(b) $1 : 3$ is $K : U$. The question asks $U : K$.", faster: "$U/K = \\tan^2 60^\\circ = 3$." }),
        q("d7eda072-b9d4-4b70-bd79-f6ab3cfce896", after(energy("Kinetic energy is three quarters of the total at half the amplitude", [[0.5, 0.75, ""]], [[0.5, 1.15, "75%"]])), { faster: "$\\cos^2\\omega t = \\tfrac34$ gives $\\omega t = 30^\\circ$, a twelfth of a turn." }),
        q("7b083f94-61e3-4e76-bfa9-0cbc371b1957", after(bars("A quarter of the frequency needs four times the amplitude", [["A at n", 1, "1"], ["A at n/4", 4, "4"]])), { faster: "$E \\propto (nA)^2$. Frequency $\\div 4$, so amplitude $\\times 4$." }),
        challenge("46ce0f2a-8a0a-4234-8b78-2e0919e64a98", energy("Potential energy at three places: x, y and x plus y", [], [], [[0.25, "x"], [0.5, "y"], [0.75, "x+y"]]), { faster: "$\\sqrt{U} \\propto x$, so $\\sqrt{E_0} = \\sqrt{E_x} + \\sqrt{E_y}$. Square it.", trap: "(c) $E_x + E_y$ drops the middle term $2\\sqrt{E_x E_y}$." }),
      ],
      close: [
        wrong("Where are they equal?", "$K = U$ at $x = A/2$.", "At $A/2$, $U$ is only $\\tfrac14 E$. They are equal at $A/\\sqrt2$.", energy("At half the amplitude kinetic energy is much larger than potential energy", [[0.5, 0.25, "¼"], [0.5, 0.75, "¾"]])),
        recap("$U/E = x^2/A^2$.", "$E = \\tfrac12 m\\omega^2 A^2$.", "From the mean: $U/K = \\tan^2\\omega t$."),
        ...homework("b1f29f0c-975a-4ee3-adda-b30fb1ce900d", "b4c04578-fdcd-40fb-a04d-46bd26936c68", "2f61b34a-ff9c-49a2-bfbc-c6c332b1d97f", "38a5fb8f-aa47-4296-a37f-e14c46974b02", "958ddbd7-16c6-4609-b1d0-84fbf404ed81", "0bbb4cae-1ead-4613-a57f-768bb5e9f37f"),
      ],
    },
    {
      title: "The spring and the mass",
      goal: "Find the period of springs with masses added, springs joined or cut.",
      recall: [
        ask("Four times the mass", "$T = 2\\pi\\sqrt{m/k}$. Mass becomes $4m$. What happens to $T$?", "It doubles.", undefined, after(bars("Period doubles when the mass is four times", [["m", 1, "T"], ["4m", 2, "2T"]]))),
        ask("Spring constant", "A force of 10 N stretches a spring by 0.2 m. Find $k$.", "$k = F/x = 50$ N/m.", undefined, hanging("A spring stretched by a hanging weight", "10 N", ["x = 0.2 m"])),
      ],
      basic: [
        ask("Nine times the mass", "A spring block has period 1 s. The mass is made 9 times. New period?", "3 s.", "$T \\propto \\sqrt{m}$.", after(bars("Period three times when the mass is nine times", [["m", 1, "1 s"], ["9m", 3, "3 s"]]))),
        idea("Mass on a spring", "T = 2\\pi\\sqrt{\\dfrac{m}{k}}", ["$T^2 \\propto m$. Use squares of periods.", "Hanging does not change $T$.", "At rest $kx = mg$, so $T = 2\\pi\\sqrt{x/g}$."], hanging("A hanging mass stretches its spring by x", "m", ["kx = mg"])),
        q("cd1511b0-a80a-40b5-85f8-6db042798daa", hanging("A 4m mass on the same spring", "4m", ["m: 2 s", "4m: ?"]), { trap: "(c) 2 s says mass does not matter. That is a pendulum, not a spring." }),
        q("750e9a3f-0a69-4613-902a-4ea9523dd0d9", hanging("A mass m, then m plus 1 kg, on one spring", "m", ["m: 3 s", "m + 1 kg: 5 s"]), { faster: "$m : (m + 1) = 9 : 25$. The 1 kg is 16 parts, so $m = 9/16$." }),
        q("d118d7fa-24ab-47c8-97f3-c7103f785164", hanging("A hanging mass with period 6 s, stretch asked", "m", ["T = 6 s", "stretch = ?"]), { faster: "$x = gT^2/4\\pi^2$. With $g = \\pi^2$ this is $T^2/4$." }),
      ],
      build: [
        idea("Joined and cut springs", "k = k_1 + k_2 \\qquad \\dfrac{1}{k} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2}", ["Side by side, or on both sides of the block: add $k$.", "End to end (series): add $1/k$.", "Cut a spring: $k \\times$ length stays the same. Half gives $2k$."], between("A block between two walls: both springs act on it", "k₁", "k₂", "k₁ + k₂")),
        q("241c3e10-da44-47d9-ab99-25ea546542ba", { faster: "$k$ is $K$, $K/2$, $2K$. From (b) to (c) $k$ is 4 times, so $T$ halves." }),
        q("07fe5e52-9ad3-4f7f-940b-d7bcbd50b9ee", { trap: "(c) uses only $2k$. Both springs push the same way, so add them." }),
        q("1bee0bf4-44a6-4360-86ca-5c5df1d48e3f", after(hanging("Half of the spring hangs with the same mass: it is twice as stiff", "m", ["half: 2k", "same mass"], 80)), { trap: "(a) $1 : 2$ forgets the root. $k$ doubles, so $T$ changes by $\\sqrt2$." }),
        q("c5e4866d-cc25-4174-9514-e47c4e7f677d", { trap: "(d) $7K$ adds all four. The two on one side are in series: they make $K$." }),
      ],
      exam: [
        idea("Two special set-ups", "A = \\dfrac{g}{\\omega^2} \\qquad M v_1 = (M + m)\\,v_2", ["Spring unstretched at the top: $A$ equals the stretch at rest.", "Mass placed at the mean: momentum is kept.", "Then $A = v/\\omega$ with the new $\\omega$."], hanging("At rest the stretch is mg over k, which is the amplitude when the top has no stretch", "m", ["A = mg/k", "top: no stretch"])),
        q("fd9fbf56-ecd0-4f5b-b4da-3b83dbff5fe0", hanging("Spring unstretched at the highest point, period 0.1 s", "m", ["T = 0.1 s", "top: no stretch"]), { faster: "$v_{\\max} = g/\\omega = gT/2\\pi = 1/2\\pi$." }),
        q("71ccb91d-feaa-43a6-acb3-e87a6809197a", between("A mass M on a spring; a mass m is put on it at the mean position", "k", undefined, "m placed on M at x = 0", "M"), { trap: "(a) keeps the old $\\omega$. Momentum gives the new speed; $\\omega$ also falls." }),
        challenge("f13ca7f0-de45-465d-a14c-5e7a3275180d", after(figure("A spring cut into a long piece n parts and a short piece 1 part", 160, wall(20, 30, 90), coil(36, 356, 75, 1), coil(356, 516, 75, 2, 1), label(196, 30, "l₁ = n parts", 1), label(436, 30, "l₂ = 1", 2), label(280, 135, "k × length = same", 3))), { faster: "Try $n = 2$: the long piece is $\\tfrac23$ of the spring, so $k = 1.5K$. Only (b) gives that." }),
      ],
      close: [
        wrong("Double the mass", "Mass $2m$ gives period $2T$.", "$T \\propto \\sqrt{m}$, so the period is $\\sqrt2\\,T$.", bars("Period against mass: twice the mass gives 1.41 times the period", [["m", 1, "T"], ["2m", 1.414, "1.41T"]])),
        recap("$T^2 \\propto m/k$.", "Block between walls: add the $k$ values.", "Cut spring: shorter means stiffer.", "Unstretched at top: $A = g/\\omega^2$."),
        ...homework("fb2dfe2d-6fc7-4695-8254-e738c0646f33", "29689942-d931-4444-b654-576cee4e8bb0", "b159a628-5682-432b-adcb-a6e51c6016d4", "192d03c5-d226-406d-85bf-3195e60e0bea", "25e05d64-7e81-423d-bf84-92ab5b973d33", "cd1e415f-960c-450b-9ea9-a15c8637b796"),
      ],
    },
    {
      title: "The period of a pendulum",
      goal: "Find how the period changes with length, in a lift and at a height.",
      recall: [
        ask("Heavier bob", "The bob of a pendulum is made twice as heavy. What happens to $T$?", "Nothing. $T$ does not depend on mass.", undefined, swing("A simple pendulum", ["2 × mass"], { long: "L" })),
        ask("Falling freely", "What is $g$ felt inside a lift that falls freely?", "Zero.", undefined, swing("A pendulum in a lift", ["free fall"], { lift: "down" })),
      ],
      basic: [
        ask("Four times longer", "Length becomes $4L$. What is the new period?", "$2T$.", undefined, after(bars("Period doubles when the length is four times", [["L", 1, "T"], ["4L", 2, "2T"]]))),
        idea("Length and period", "T = 2\\pi\\sqrt{\\dfrac{L}{g}}", ["$T^2 \\propto L$, and frequency $\\propto 1/\\sqrt{L}$.", "Mass and material of the bob do not matter.", "Lengths add or subtract, so $T^2$ add or subtract."], swing("A pendulum of length L", ["T² ∝ L"], { long: "L" })),
        q("5c13917f-415d-4af8-9bbd-0bed004fda39"),
        q("0b343522-df6b-4982-b2f0-7732bb9f7a40", { faster: "$T \\times 1.2$ needs $l \\times 1.2^2 = 1.44$." }),
        q("0e643bfb-aaa5-46d4-86ca-dcbd9f80d524", after(figure("A right triangle of periods: 2.4 squared is 1.8 squared plus the answer squared", 250, poly([[80, 200], [260, 200], [260, 41]], { fill: 0, step: 1 }), label(170, 228, "T for L₂", 1), label(276, 120, "T for L₁−L₂", 2, "start"), label(120, 100, "T for L₁", 1))), { trap: "$T_1 - T_2 = 0.6$ s is wrong. The squares subtract, not the periods." }),
      ],
      build: [
        idea("In a lift", "T' = 2\\pi\\sqrt{\\dfrac{L}{g \\pm a}}", ["Accelerating up: $g + a$, period smaller.", "Accelerating down: $g - a$, period bigger.", "Constant speed: no change.", "Support moving $y = kt^2$: $a = 2k$."], swing("A pendulum in a lift accelerating up", ["up: g + a", "down: g − a"], { lift: "up" })),
        q("fb9a3d91-dd36-4bf6-afa0-be871f1a341e", swing("A pendulum in a lift going up with g by 4", ["a = g/4", "T = √5 s"], { lift: "up" }), { faster: "$g$ felt is bigger, so $T$ is less than $\\sqrt5$ s. Only (d) is." }),
        q("83de18fc-096c-4ec2-b8a9-a16e0bab7de8", swing("A pendulum in a lift accelerating down with g by 4", ["a = g/4"], { lift: "down" }), { trap: "(a) $\\tfrac{\\sqrt3}{2}T$ is upside down. Weaker $g$ must make $T$ longer.", faster: "Going down $T$ grows. Only (b) is more than $T$." }),
        q("ecff9517-bbeb-4a06-9cf9-e444ed49bef8", swing("The point of suspension is moved up as y equals k t squared", ["y = kt²", "k = 1 m/s²"], { lift: "up" }), { trap: "The acceleration is $2k = 2$ m/s², not $k$." }),
      ],
      exam: [
        idea("High above the earth", "g_h = g\\left(\\dfrac{R}{R + h}\\right)^2 \\Rightarrow T_h = T\\,\\dfrac{R + h}{R}", ["Period grows with height.", "In orbit $g$ felt is zero: period is infinite.", "Seconds pendulum ($T = 2$ s): $L \\propto g$."], figure("The earth with a point at height h above its surface", 280, circle(180, 150, 90, { fill: 0 }), circle(180, 150, 5, { fill: 2 }), path([[180, 150], [270, 150]], { ink: 0 }), label(225, 130, "R"), path([[270, 150], [400, 150]], { ink: 1, step: 1 }), circle(400, 150, 10, { fill: 1, step: 1 }), label(335, 130, "h", 1), label(400, 190, "g smaller", 2))),
        q("fc406b46-a089-4bba-a62c-100a776eaf98", figure("A point at a height of one earth radius", 240, circle(160, 120, 80, { fill: 0 }), circle(160, 120, 5, { fill: 2 }), path([[160, 120], [240, 120]], { ink: 0 }), label(200, 100, "R"), path([[240, 120], [320, 120]], { ink: 1, step: 1 }), circle(320, 120, 10, { fill: 1, step: 1 }), label(282, 100, "R", 1)), { trap: "(d) 4 is how much $g$ falls. $T \\propto 1/\\sqrt g$, so only 2 times." }),
        q("71dae187-f08a-42a7-868a-df3fc968654b", swing("A pendulum in a lift: at rest, going up and going down", ["rest: T₁", "up: T₂", "down: T₃"], { lift: "up" }), { faster: "Try $a = 0$: all periods are equal. (a) gives $\\sqrt2\\,T$, (b) gives $T$. (c) and (d) have wrong units." }),
        q("ac4db580-d618-4493-a837-b7f69ba53c6d", figure("A hollow sphere full, half empty and empty; the centre of the liquid goes down and comes back", 250, [0, 1, 2].flatMap((i) => { const x = 110 + i * 170; const y = [120, 160, 120][i]; return [path([[x, 20], [x, 60]], { step: i + 1 }), circle(x, 120, 60, { step: i + 1 }), circle(x, y, 9, { fill: 1, step: i + 1 })]; }), label(110, 220, "full", 1), label(280, 220, "half", 2), label(450, 220, "empty", 3)), { trap: "(a) forgets that an empty sphere has its centre back in the middle." }),
        challenge("c2887b04-6a67-479f-b510-ca496bd1f0c0", swing("Two seconds pendulums, on the ground and at height h", ["ground: lₛ", "height h: lₕ"], { long: "l" }), { faster: "$l_h < l_s$ makes (b) negative; (c) and (d) have unit 1/length." }),
      ],
      close: [
        wrong("Lift going down", "The lift accelerates down, so the period gets smaller.", "$g$ felt is $g - a$, so the period gets bigger.", swing("A pendulum in a lift accelerating down", ["g − a", "T bigger"], { lift: "down" })),
        recap("$T = 2\\pi\\sqrt{L/g_{\\text{eff}}}$.", "Up: $g + a$. Down: $g - a$.", "Free fall or orbit: infinite period.", "$T^2$ of lengths add and subtract."),
        ...homework("30256108-f01c-4d85-bc5b-6b515e3fbae5", "9100aa13-c5cb-4406-9742-ef38003df593", "e17a0ce2-7947-44fb-82f3-28728161fdbb", "901e49d7-760f-4b08-8f5b-e362cb5e6896", "ce9df766-b65b-4eb7-b464-b7aeb9b13bd4", "f6e96953-7b04-4d3e-b591-01a17d611628"),
      ],
    },
    {
      title: "Pendulum energy, tension and other oscillators",
      goal: "Find energy and tension in a swing, and the period of other things that oscillate.",
      recall: [
        ask("Height of the bob", "A string of length $L$ is at angle $\\theta$. How high has the bob risen?", "$L(1 - \\cos\\theta)$.", undefined, swing("A pendulum at an angle to the vertical", ["angle θ"], { deg: 40, long: "L" })),
        ask("At the turning point", "Where is the whole energy of a pendulum potential?", "At the two ends, where the bob is at rest.", undefined, swing("A pendulum at the end of its swing", [], { deg: 35 })),
      ],
      basic: [
        ask("Energy of the swing", "Use $E = \\tfrac12 m\\omega^2 A^2$ with $\\omega^2 = g/L$. What is $E$?", "$\\dfrac{mgA^2}{2L}$.", undefined, swing("A pendulum of length L and amplitude A", ["amplitude A"], { long: "L" })),
        idea("Energy and speed", "E = \\dfrac{mgA^2}{2L}, \\qquad v^2 = u^2 - 2gL(1 - \\cos\\theta)", ["Same $A$, shorter $L$: more energy.", "$u$ is the speed at the bottom.", "Released from rest at $\\theta$: bottom speed $\\sqrt{2gL(1 - \\cos\\theta)}$."], swing("The bob slows as it climbs", ["top: slow", "bottom: fast"], { deg: 45 })),
        q("021c8707-fe0c-4346-beac-47ccd6280021", { faster: "(c) has no second length, so it is not an energy. $k = Mg/L$ gives (d)." }),
        q("211e608d-57d1-4a02-8724-92c30a2cd0d2", swing("The length is made one third, amplitude the same", ["L → L/3"], { long: "L" }), { trap: "(c) 9 times squares the factor. $E \\propto 1/L$, not $1/L^2$." }),
        q("ab26d3aa-9a29-4088-91bc-0c9c85e7d96b", swing("A 1 m pendulum at 60 degrees with 4 m/s at the bottom", ["4 m/s below", "L = 1 m"], { deg: 60, words: 340 }), { faster: "Rise is $1 - \\cos 60^\\circ = 0.5$ m, so $v^2 = 16 - 10 = 6$." }),
      ],
      build: [
        idea("Tension", "T_{\\min} = mg\\cos\\theta, \\qquad T_{\\max} = mg(3 - 2\\cos\\theta)", ["Minimum at the ends, maximum at the bottom.", "Small swing $A$: $T_{\\max} = mg\\left(1 + A^2/L^2\\right)$.", "At rest, hanging straight: $T = mg$."], figure("A pendulum shown at an end and at the bottom with the tension in each place", 270, box(220, 16, 120, 14, { fill: 2 }), path([[280, 30], [160, 180]], { ink: 0, step: 1 }), circle(160, 180, 16, { fill: 0, step: 1 }), label(130, 220, "T smallest", 1), path([[280, 30], [280, 222]], { ink: 1, step: 2 }), circle(280, 222, 16, { fill: 1, step: 2 }), label(320, 222, "T largest", 2, "start"))),
        q("d9dc9f4a-18ec-493b-b29d-a116e8c1893b", swing("A pendulum with angular amplitude theta", ["max = 4 × min", "θ = ?"], { deg: 35 }), { trap: "(a) $\\cos^{-1} 0.75$ is the answer when the ratio is 2, not 4.", faster: "$3 - 2c = 4c$, so $c = \\tfrac12$." }),
        q("7d97a30f-92d4-439c-bf4d-dd6ceae48851", swing("A pendulum with a small amplitude A", ["small A"], { deg: 15, long: "l" }), { faster: "(a) has no $A$ and (b) fails on units. $A$ comes in squared, through $v^2$: (c), not (d)." }),
      ],
      exam: [
        idea("Other oscillators", "T = 2\\pi\\sqrt{\\dfrac{\\text{length}}{g}}", ["Ball in a dish of radius $R$: length $R$.", "Floating block: length is the depth under the liquid.", "U-tube, mass $M$: $T = 2\\pi\\sqrt{M/2A\\rho g}$.", "Object leaves a platform when $\\omega^2 A > g$."], dish("A ball in a dish moves like a pendulum of length R", ["length = R"])),
        q("64f78973-28f9-4b53-b577-ac0fbb7216c4", dish("A small sphere in a watch glass of radius 1.6 m", ["R = 1.6 m"])),
        q("ab8cb03f-b5b1-409a-bdea-fe48856534f3", floating("A cube of density d floating on liquid of density ρ", 0.6, ["side L"]), { faster: "Depth under the liquid is $Ld/\\rho$. Put it in place of length.", trap: "(d) uses $\\rho - d$. Only the liquid's density gives the push back." }),
        q("038f425c-1535-4504-9316-b8aa018cc371", figure("A block on a piston moving up and down", 240, path([[150, 120], [350, 120]]), box(200, 70, 100, 50, { step: 1 }), label(250, 95, "M", 1), box(150, 120, 200, 24, { fill: 0 }), path([[250, 144], [250, 210]]), arrow([400, 180], [400, 80], { ink: 1, step: 2 }), arrow([400, 80], [400, 180], { ink: 1, step: 2 }), label(420, 130, "T = 1 s", 2, "start")), { faster: "It leaves when $\\omega^2 A = g$: $A = 10/40$." }),
        challenge("2ec57f6d-8084-4906-8a57-b98121fbfaea", graph("A damped amplitude falling to one third every 2 seconds", { from: 0, to: 6.6, low: 0, high: 1.35, curves: [{ f: (t) => 3 ** (-t / 2) }], dots: [[2, 1 / 3, "1/3"]], across: [[2, "2 s"], [4, "4 s"], [6, "6 s"]], up: [[1, "A₀"]] }), { trap: "(a) 9 is the value at 4 s. 6 s holds three lots of 2 s." }),
      ],
      close: [
        wrong("Smallest tension", "At the end of the swing the bob stops, so the tension is $mg$.", "The string is slanted: tension is $mg\\cos\\theta$.", swing("A slanted string at the end of the swing", ["mg cos θ"], { deg: 40 })),
        recap("$E = mgA^2/2L$.", "Tension: $mg\\cos\\theta$ at the ends, $mg(3 - 2\\cos\\theta)$ below.", "Many oscillators are $2\\pi\\sqrt{\\text{length}/g}$.", "Damped: same factor in every equal time."),
        ...homework("b2296b09-b4f5-45db-8abf-224a7e7778e9", "5d97043c-0d9e-45bf-b5c2-d5b3ad24d4f8", "28cee506-b838-4e71-b274-6a09866a3a84", "8b7cb149-d395-4815-8a9a-7939a86a63be", "43332dae-29f6-451b-ab06-25c28789d572", "5dd4c18f-bd85-4134-adfa-3013aed9d0c1"),
      ],
    },
  ],
);
