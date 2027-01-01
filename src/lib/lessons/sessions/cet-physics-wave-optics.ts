import { box, circle, figure, line, poly, words } from "../figures";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];

/** A line with a head at `b`. */
const arrow = (a: P, b: P, look: { ink?: number; dashed?: boolean; step?: number } = {}): Shape[] => {
  const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const wing = (s: number): P => [b[0] - 13 * Math.cos(t + s), b[1] - 13 * Math.sin(t + s)];
  return [line(a, b, look), line(b, wing(0.45), look), line(b, wing(-0.45), look)];
};

/** Parallel rays with their wavefronts across them. */
const planeFronts = (): FigurePicture =>
  figure(
    "parallel rays with plane wavefronts at right angles to them",
    200,
    [50, 100, 150].flatMap((y) => arrow([40, y], [420, y])),
    [120, 210, 300].map((x, i) => line([x, 25], [x, 175], { ink: 0, step: i + 1 })),
    words(340, 16, "wavefront", { step: 1 }),
    words(470, 100, "ray"),
  );

const arc = (cx: number, cy: number, radius: number, from: number, to: number): P[] =>
  Array.from({ length: 21 }, (_, i): P => {
    const t = ((from + ((to - from) * i) / 20) * Math.PI) / 180;
    return [cx + radius * Math.cos(t), cy + radius * Math.sin(t)];
  });
const curve = (at: P[], look: { ink?: number; dashed?: boolean; step?: number } = {}): Shape[] => at.slice(1).map((p, i) => line(at[i], p, look));

/** Each point of a wavefront sends out a wavelet; their envelope is the new front. */
const wavelets = (): FigurePicture =>
  figure(
    "points on a wavefront send out wavelets which make the next wavefront",
    240,
    line([150, 30], [150, 210], { ink: 0 }),
    words(110, 20, "old front"),
    [60, 100, 140, 180].map((y) => circle(150, y, 5, { fill: 0 })),
    [60, 100, 140, 180].flatMap((y) => curve(arc(150, y, 70, -45, 45), { dashed: true, step: 1 })),
    line([220, 30], [220, 210], { ink: 1, step: 2 }),
    words(280, 20, "new front", { step: 2 }),
    arrow([240, 120], [420, 120], { step: 2 }),
  );

/** Two slits of one source, and the screen. */
const slits = (d = "d", D = "D", covered = "", lower = ""): FigurePicture =>
  figure(
    "two slits d apart send light to a screen at distance D",
    250,
    circle(50, 120, 9, { fill: 1 }),
    words(50, 150, "S"),
    line([170, 20], [170, 80]),
    line([170, 100], [170, 140]),
    line([170, 160], [170, 220]),
    line([470, 20], [470, 220], { ink: 0 }),
    arrow([62, 116], [166, 90], { dashed: true }),
    arrow([62, 124], [166, 150], { dashed: true }),
    arrow([170, 90], [465, 70], { step: 1 }),
    arrow([170, 150], [465, 70], { step: 1 }),
    circle(470, 70, 6, { fill: 0, step: 2 }),
    circle(470, 120, 6, { fill: 0 }),
    words(498, 70, "P", { step: 2 }),
    words(498, 120, "O"),
    words(182, covered ? 118 : 112, d, { side: "start" }),
    line([170, 235], [470, 235], { dashed: true }),
    words(320, 220, D),
    covered ? [box(174, 76, 16, 28, { fill: 2, step: 1 }), words(200, 40, covered, { side: "start", step: 1 })] : [],
    lower ? [box(174, 136, 16, 28, { fill: 2, step: 1 }), words(200, 195, lower, { side: "start", step: 1 })] : [],
  );

type Mark = [at: number, says: string];
/** A point P level with the upper slit: half the slit gap from the centre. */
const facing = (): FigurePicture => {
  const drawn = figure(
    "the point P faces the upper slit, half of d from the centre O",
    250,
    line([170, 20], [170, 80]),
    line([170, 100], [170, 140]),
    line([170, 160], [170, 220]),
    line([470, 20], [470, 220], { ink: 0 }),
    arrow([170, 90], [465, 90], { step: 1 }),
    arrow([170, 150], [465, 92], { step: 1 }),
    circle(470, 90, 6, { fill: 0, step: 1 }),
    circle(470, 120, 6, { fill: 0 }),
    words(498, 86, "P", { step: 1 }),
    words(498, 122, "O"),
    words(182, 120, "d", { side: "start" }),
    words(515, 104, "d/2", { side: "start", step: 2 }),
    line([170, 235], [470, 235], { dashed: true }),
    words(320, 220, "D"),
  );
  return drawn;
};

/** Same fringe width in both rows; only the central fringe (orange) moves, by 2 parts and by 3. */
const shifted = (): FigurePicture => {
  const row = (says: string, moved: number, top: number, step: number): Shape[] => [
    words(4, top + 20, says, { side: "start" }),
    line([100, top + 40], [520, top + 40]),
    ...Array.from({ length: 7 }, (_, n) => box(125 + n * 60 - 12, top, 24, 40, { fill: n === moved ? 1 : 0, step })),
  ];
  return figure(
    "the fringe width stays the same and the centre shifts more for the larger mu",
    200,
    line([125, 8], [125, 140], { dashed: true }),
    row("1.44", 2, 20, 1),
    row("1.66", 3, 90, 2),
    words(310, 172, "same width, shift ∝ μ − 1", { step: 2 }),
  );
};

/** Side bright bands of one slit for two colours, measured from the centre. */
const sideBrights = (): FigurePicture => {
  const x = (y: number) => 110 + (y / 20) * 400;
  const row = (says: string, wide: number, count: number, top: number, fill: number): Shape[] => [
    words(4, top + 20, says, { side: "start" }),
    line([110, top + 40], [520, top + 40]),
    box(x(0) - 3, top, 6, 40, { fill: 2 }),
    ...Array.from({ length: count }, (_, i) => box(x((i + 1.5) * wide) - 6, top, 12, 40, { fill, step: fill + 1 })),
  ];
  return figure(
    "the second side bright of 6195 falls where the third side bright of the other falls",
    200,
    row("6195", 5, 3, 20, 0),
    row("λ₀", 25 / 7, 4, 90, 1),
    line([x(12.5), 8], [x(12.5), 142], { ink: 1, dashed: true, step: 3 }),
    words(300, 172, "2.5 × 6195 = 3.5 × λ₀", { step: 3 }),
  );
};

/** One slit's brightness, `wide` times the usual width. */
const hump = (x: number, wide: number) => (Math.abs(x) < 1e-6 ? 1 : (Math.sin((Math.PI * x) / wide) / ((Math.PI * x) / wide)) ** 2);

/** A piece of the screen in fringe widths from the centre: bright at whole numbers, dark half way. */
const screen = (alt: string, from: number, to: number, marks: Mark[], gap?: [number, number, string]): FigurePicture => {
  const x = (n: number) => 40 + ((n - from) / (to - from)) * 480;
  const w = 480 / (to - from) / 2;
  const bright = Array.from({ length: Math.floor(to) - Math.ceil(from) + 1 }, (_, i) => Math.ceil(from) + i);
  return figure(
    alt,
    190,
    bright.map((n) => box(x(n) - w / 2, 55, w, 55, { fill: n === 0 ? 1 : 0 })),
    line([20, 110], [540, 110]),
    marks.flatMap(([at, says], i) => [line([x(at), 45], [x(at), 122], { ink: 1, step: i + 1 }), words(x(at), 24, says, { step: i + 1 })]),
    gap ? [line([x(gap[0]), 138], [x(gap[1]), 138], { ink: 0, step: marks.length + 1 }), words((x(gap[0]) + x(gap[1])) / 2, 168, gap[2], { step: marks.length + 1 })] : [],
  );
};

/** Two patterns with the same slits: fringe widths as a ratio. */
const pair = (alt: string, [a, na]: [string, number], [b, nb]: [string, number], upTo: number, meet: string, at?: number): FigurePicture => {
  const x = (y: number) => 100 + (y / upTo) * 420;
  const row = (says: string, wide: number, top: number, fill: number): Shape[] => [
    words(4, top + 20, says, { side: "start" }),
    line([100, top + 40], [520, top + 40]),
    ...Array.from({ length: Math.floor(upTo / wide + 1e-9) + 1 }, (_, n) => box(x(n * wide) - 5, top, 10, 40, { fill, step: fill + 1 })),
  ];
  const mark = at === undefined ? [] : [line([x(at), 10], [x(at), 142], { ink: 1, dashed: true, step: 3 })];
  return figure(alt, 200, row(a, na, 20, 0), row(b, nb, 90, 1), mark, words(300, 170, meet, { step: 3 }));
};

/** Brightness against phase difference, with the points a question asks about. */
const intensity = (alt: string, at: [phase: number, says: string][]): FigurePicture => {
  const drawn = graph(alt, {
    from: 0,
    to: 6.6,
    low: 0,
    high: 1.3,
    curves: [{ f: (p) => Math.cos(p / 2) ** 2 }],
    dots: at.map(([p]): [number, number, string] => [p, Math.cos(p / 2) ** 2, ""]),
    across: [
      [Math.PI, "π"],
      [2 * Math.PI, "2π"],
    ],
    up: [
      [0.5, "½"],
      [1, "1"],
    ],
  });
  // Up and to the right of a falling curve is free; above a top or a bottom too.
  const names = at.map(([p, says], i) => {
    const [x, y] = [40 + (p * 480) / 6.6, 16 + ((1.3 - Math.cos(p / 2) ** 2) * 210) / 1.3];
    const falling = p > 0.1 && p < 3;
    return words(x + (falling ? 12 : 0), y - (falling ? 14 : 24), says, { side: falling ? "start" : "middle", bold: true, step: i + 1 });
  });
  return { ...drawn, shapes: [...drawn.shapes, ...names.filter((_, i) => at[i][1])] };
};

/** Two amplitudes in step, then out of step. */
const addTake = (a: number, b: number, says: [string, string, string, string]): FigurePicture => {
  const k = 200 / (a + b);
  return figure(
    "the two amplitudes added at a bright fringe and taken away at a dark one",
    190,
    words(20, 45, "bright", { side: "start" }),
    arrow([130, 45], [130 + a * k, 45], { ink: 0 }),
    arrow([130 + a * k, 45], [130 + (a + b) * k, 45], { ink: 1, step: 1 }),
    words(130 + (a * k) / 2, 20, says[0]),
    words(130 + a * k + (b * k) / 2, 20, says[1], { step: 1 }),
    words(360, 45, says[2], { side: "start", step: 1 }),
    words(20, 135, "dark", { side: "start" }),
    arrow([130, 125], [130 + a * k, 125], { ink: 0 }),
    arrow([130 + a * k, 148], [130 + (a - b) * k, 148], { ink: 1, step: 2 }),
    words(360, 135, says[3], { side: "start", step: 2 }),
  );
};

/** Two reflections from a glass plate, and what is left in each. */
const plate = (): FigurePicture =>
  figure(
    "light reflects from the top and from the bottom of a glass plate",
    250,
    box(60, 110, 440, 90, { fill: 0 }),
    arrow([70, 30], [160, 110], { ink: 1 }),
    words(52, 24, "I"),
    arrow([160, 110], [250, 30], { ink: 0, step: 1 }),
    words(255, 18, "I/4", { step: 1 }),
    arrow([160, 110], [230, 200], { step: 2 }),
    arrow([230, 200], [300, 110], { step: 2 }),
    arrow([300, 110], [390, 30], { ink: 0, step: 3 }),
    words(400, 18, "9I/64", { step: 3 }),
    words(160, 165, "3I/4", { step: 2 }),
    words(345, 165, "3I/16", { step: 2 }),
  );

/** Single slit brightness against a sinθ / λ. */
const diffraction = (alt: string, at: [x: number, says: string][] = [[-1, "−1"], [1, "1"]]): FigurePicture =>
  graph(alt, {
    from: -3.2,
    to: 3.2,
    low: 0,
    high: 1.15,
    curves: [{ f: (x) => (Math.abs(x) < 1e-6 ? 1 : (Math.sin(Math.PI * x) / (Math.PI * x)) ** 2) }],
    across: at,
  });

/** Says in the corner what the dashed curve is. */
const dashedIs = (drawn: FigurePicture, says: string): FigurePicture => ({ ...drawn, shapes: [...drawn.shapes, words(540, 40, `dashed: ${says}`, { side: "end" })] });

/** A single slit, the screen and the central bright band. */
const oneSlit = (a: string, D: string, W: string): FigurePicture =>
  figure(
    "a single slit gives a wide central band between the first dark points",
    250,
    line([130, 20], [130, 100]),
    line([130, 140], [130, 220]),
    line([450, 20], [450, 220]),
    [40, 120, 200].flatMap((y) => arrow([30, y], [110, y])),
    arrow([130, 120], [445, 60], { step: 1 }),
    arrow([130, 120], [445, 180], { step: 1 }),
    line([450, 60], [450, 180], { ink: 0, step: 2 }),
    words(118, 150, a, { side: "end" }),
    line([130, 235], [450, 235], { dashed: true }),
    words(290, 220, D),
    words(470, 120, W, { side: "start", step: 2 }),
  );

/** Two point images through an aperture: far enough apart to be seen as two, or not. */
const twoSpots = (apart: number, says: string): FigurePicture => {
  const spot = (x: number) => (Math.abs(x) < 1e-6 ? 1 : (Math.sin(Math.PI * x) / (Math.PI * x)) ** 2);
  return graph(`two images ${says}`, {
    from: -2.5,
    to: 2.5,
    low: 0,
    high: 1.4,
    curves: [{ f: (x) => spot(x - apart / 2) }, { f: (x) => spot(x + apart / 2) }],
  });
};

/** Polaroids in a row: the line in each disc is its pass axis, measured from the first. */
const polaroids = (angles: number[], after: string[], first = "I₀"): FigurePicture => {
  const gap = 520 / (angles.length + 0.6);
  const cx = (i: number) => 40 + gap * (i + 0.7);
  return figure(
    "polaroids in a row with their pass axes and the light left after each",
    220,
    words(4, 100, first, { side: "start" }),
    arrow([50, 100], [cx(0) - 40, 100]),
    angles.flatMap((deg, i) => {
      const t = (deg * Math.PI) / 180;
      const [dx, dy] = [38 * Math.sin(t), 38 * Math.cos(t)];
      return [
        circle(cx(i), 100, 38, { fill: 0 }),
        line([cx(i) - dx, 100 + dy], [cx(i) + dx, 100 - dy], { ink: 1 }),
        words(cx(i), 40, `${deg}°`),
        words(cx(i) + gap / 2, 170, after[i] ?? "", { step: i + 1 }),
        ...arrow([cx(i) + 40, 100], [cx(i) + gap - 40, 100], { step: i + 1 }),
      ];
    }),
  );
};

/** Light meeting glass at the polarising angle. */
const brewster = (i: number, says: [i: string, r: string]): FigurePicture => {
  const [s, c] = [Math.sin((i * Math.PI) / 180), Math.cos((i * Math.PI) / 180)];
  const L = 110;
  const O: P = [270, 120];
  return figure(
    "the reflected and refracted rays make a right angle at the polarising angle",
    250,
    box(60, 120, 420, 115, { fill: 0 }),
    line([270, 15], [270, 230], { dashed: true }),
    arrow([O[0] - L * s, O[1] - L * c], O, { ink: 1 }),
    arrow(O, [O[0] + L * s, O[1] - L * c], { ink: 0, step: 1 }),
    arrow(O, [O[0] + L * c, O[1] + L * s], { step: 2 }),
    words(235, 40, says[0], { side: "end" }),
    words(245, 215, says[1], { side: "end", step: 2 }),
    words(380, 98, "90°", { step: 3 }),
    curve(arc(270, 120, 60, i - 90, i), { step: 3 }),
  );
};

/** MHT-CET Physics, Wave Optics. From /notes/mht-cet-physics/wave-optics and the past questions. */
export const CET_PHYSICS_WAVE_OPTICS = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Wave Optics", slug: "cet-physics-wave-optics" },
  [
    {
      title: "Wavefronts and fringe width",
      goal: "Know what a wavefront is, and see what makes fringes wide or narrow.",
      recall: [
        ask("Speed of a wave", r`A wave has $\nu = 5 \times 10^{14}$ Hz and $\lambda = 6000\ \text{Å}$. Find its speed.`, r`$v = \nu\lambda = 3 \times 10^{8}\ \text{m/s}$.`),
        ask("Into glass", r`Light of 6000 Å enters glass of $\mu = 1.5$. What is its wavelength inside?`, r`$\lambda/\mu = 4000$ Å. The frequency does not change.`),
      ],
      basic: [
        ask("Same phase", "Drop a stone in water. What shape joins the points that go up together?", "A circle. The wave moves out, at right angles to it.", undefined, after(figure("circular wavefronts round a point with rays going out", 230, circle(280, 115, 6, { fill: 1 }), [35, 65, 95].flatMap((R) => curve(arc(280, 115, R, 0, 360), { ink: 0, step: 1 })), arrow([290, 115], [420, 115], { step: 2 }), words(450, 115, "ray", { step: 2 })))),
        idea("Wavefronts and Huygens", r`\lambda_{\text{medium}} = \dfrac{\lambda}{\mu}`, ["A wavefront joins points in the same phase.", "It is at right angles to the ray.", "Each point of it sends a new wavelet.", "In a denser medium light is slower."], wavelets()),
        q("9d49a841-0bb5-434e-9d02-69601f23057b", after(planeFronts())),
        q("28e39d5a-7f9a-40b4-8d27-796eb275aa42", slits("d", "D", "red filter", "blue filter"), { trap: "Red and blue have different frequencies. They do not make two patterns; they make none." }),
      ],
      build: [
        ask("Closer slits", "You bring the two slits closer together. Do the fringes spread or crowd?", "They spread. Smaller d gives wider fringes.", undefined, after(pair("the closer slits give wider fringes", ["before", 3], ["closer", 5], 15, "smaller d, wider fringes"))),
        idea("Fringe width", r`\beta = \dfrac{\lambda D}{d}, \qquad \theta = \dfrac{\beta}{D} = \dfrac{\lambda}{d}`, ["Wider for longer λ and larger D.", "Narrower for larger d.", "θ is the angular width. It does not depend on D."], screen("bright fringes one fringe width apart", -2.4, 2.4, [[0, "centre"], [1, "1st"]], [0, 1, "β"])),
        q("3b3bdff8-06a0-416f-b481-1cd6f8cfcfab", after(slits("10d", "D/2")), { faster: "Top halved, bottom ten times: 1/2 × 1/10 = 1/20." }),
        q("ed2400f4-48da-4208-a17f-4e05308d10b6", after(pair("fringes with 5400 crowd more than with 9000", ["9000", 5], ["5400", 3], 15, "widths 2.4 mm and 1.44 mm")), { faster: "β follows λ. The drop is 3600/9000 = 0.4 of 2.4 mm." }),
        q("1006baea-54e9-42f4-8bc2-f65061e24f10", after(pair("6400 angstrom fringes are wider than 5000 ones", ["5000", 50], ["6400", 64], 320, "widths in ratio 50 : 64")), { trap: "6400/5000 = 1.28 is new width over old. The rise is only the 0.28." }),
        q("1e62576d-4e40-401f-bbf7-27289a9fe720", after(figure("the screen moves from 100 cm to 62.5 cm from the slits", 180, line([60, 30], [60, 140]), words(60, 165, "slits"), line([480, 30], [480, 140], { dashed: true }), words(480, 165, "100 cm"), line([322.5, 30], [322.5, 140], { ink: 0, step: 1 }), words(322.5, 165, "62.5 cm", { step: 1 }), arrow([475, 80], [330, 80], { ink: 1, step: 1 }))), { trap: "37.5 cm is the shift, not the new distance. λ went up, so the screen must come closer." }),
      ],
      exam: [
        idea("Apparatus in water", r`\beta' = \dfrac{\beta}{\mu}`, ["The wavelength shrinks to λ/μ.", "So the fringes crowd together.", "Angular width shrinks by μ too."], pair("fringes in water are narrower than in air", ["air", 4], ["water", 3], 24, "β in water = β / μ")),
        q("7b4e20ec-62fa-4a77-a11c-6432a14e6faf", after({ ...slits("1 mm", "1.33 m"), shapes: [...slits("1 mm", "1.33 m").shapes, words(320, 18, "in water")] }), { faster: "D = 1.33 m and μ = 1.33 cancel. β = 6300 × 10⁻¹⁰ / 10⁻³ = 6.3 × 10⁻⁴ m." }),
        q("bd580b29-868b-4a7c-b14f-cdc627398e27", after(pair("angular width drops from 0.2 to 0.15 degree", ["air", 4], ["water", 3], 24, "0.2° × 3/4")), { trap: "Multiplying by 4/3 makes the fringes wider. In water they must get narrower." }),
        challenge("fb893dcf-0d4f-48c8-9591-e45f888aba3b", after(pair("the new fringes are 1.6 times as wide", ["old", 5], ["new", 8], 40, "widths in ratio 5 : 8")), { faster: "β follows λD: (6400/4800) × (120/100) = 1.6. So 60% more." }),
      ],
      close: [
        wrong("Water and fringe width", r`$\beta' = \mu\beta$, so water spreads the fringes.`, r`$\beta' = \beta/\mu$. The wavelength is smaller in water.`, after(pair("air fringes and water fringes", ["air", 4], ["water", 3], 24, "water: narrower"))),
        recap("Wavefront is at right angles to the ray.", r`$\beta = \lambda D/d$ and $\theta = \lambda/d$.`, r`In a medium divide by $\mu$.`, "A different colour at each slit: no fringes."),
        ...homework("d6f02904-e178-4022-8674-d65bc8efd1ca", "08668ed0-2933-4be1-b131-1a48d8700868", "02aefb8b-f0e6-4b8d-a053-61dfaa443b72", "59c41ab9-9a6e-4298-87f2-7a399b72b523", "1321ea39-0df5-4281-a0ab-12e260d1a368", "2694985f-2ae0-4a86-8bb8-d5ec0117a110"),
      ],
    },
    {
      title: "Where each fringe falls",
      goal: "Place bright and dark fringes, and compare two wavelengths.",
      recall: [
        ask("Third bright", r`$\beta = 2$ mm. How far is the third bright fringe from the centre?`, "3β = 6 mm.", undefined, after(screen("third bright fringe at three fringe widths", -0.6, 4.4, [[0, "0"], [3, "6 mm"]]))),
        ask("In the gap", "Where is the first dark fringe, in terms of β?", "At half a fringe width, 0.5β.", undefined, after(screen("first dark fringe half way to the first bright", -0.6, 2.4, [[0.5, "0.5β"]]))),
      ],
      basic: [
        ask("Fourth dark", r`First dark is at $0.5\beta$. Where is the fourth dark?`, r`$3.5\beta$: half a width before the fourth bright.`, undefined, after(screen("the fourth dark fringe at three and a half widths", -0.6, 4.6, [[3.5, "3.5β"]]))),
        idea("Two rules", r`y_{\text{bright}} = n\beta, \qquad y_{\text{dark}} = \left(n - \tfrac12\right)\beta`, ["Count n from the central bright band.", "Same side: subtract the positions.", "Opposite sides: add them."], screen("bright and dark positions", -2.4, 2.4, [[-1.5, "2nd dark"], [1, "1st bright"]])),
        q("f99c5672-8f90-4a87-863b-422420e8fda6", after(screen("13th bright and 4th dark on the same side", -1, 14, [[3.5, "3.5β"], [13, "13β"]], [3.5, 13, "9.5β = 19 mm"])), { trap: "17 mm takes the 4th dark at 4.5β. The 1st dark is at 0.5β, so the 4th is at 3.5β." }),
        q("d053334f-35b6-4b43-b477-4fcdbb7cd4c0", after(screen("sixth dark one side and fourth bright the other", -6.6, 5.4, [[-5.5, "6th dark"], [4, "4th bright"]], [-5.5, 4, "9.5X"])), { trap: "1.5X is the subtraction. On opposite sides you add: 5.5X + 4X." }),
      ],
      build: [
        ask("Find λ", r`Tenth bright and third dark, same side, are how many β apart?`, r`$10\beta - 2.5\beta = 7.5\beta$.`, undefined, after(screen("seven and a half fringe widths between them", -0.6, 10.8, [[2.5, "3rd dark"], [10, "10th"]], [2.5, 10, "7.5β"]))),
        q("22510b27-3269-4b5b-b1ab-b4b7a80699cd", after(slits("0.6 mm", "1.2 m")), { faster: "7.5β = 8.85 mm gives β = 1.18 mm. Then λ = βd/D = 5900 Å." }),
        q("2b2d473b-cccf-4f33-a7b2-9c6dfc90c2ed", after(pair("nine widths of one colour equal ten of the other", ["6000", 10], ["5400", 9], 90, "9β at 6000 = 10β at λ"))),
        q("33d8c595-9ad4-4b81-b737-7d141338c76b", after(pair("fifth bright fringes of two colours lie apart", ["480", 4], ["600", 5], 25, "5th bright: 1.6 mm and 2 mm")), { faster: "Find only the difference: 5 × 120 nm × 2 / 0.003 = 4 × 10⁻⁴ m." }),
      ],
      exam: [
        idea("Bright on dark", r`n\lambda_1 = \left(m - \tfrac12\right)\lambda_2`, ["Same point: the two positions are equal.", "D and d cancel.", "Write each fringe with its own rule."], pair("a bright of one colour sits on a dark of another", ["λ₁", 14], ["λ₂", 12], 84, "3rd bright on 4th dark", 42)),
        q("010f3a0e-d241-4682-a776-3eda8d67a376", { trap: "Here m is the bright one and n the dark one. Read which letter goes with which." }),
        q("5b88db85-efce-4c5f-bfef-36f14bc2871f", after(pair("fifth bright of one meets sixth dark of the other", ["λ₁", 22], ["λ₂", 20], 132, "5th bright of λ₁ = 6th dark of λ₂", 110)), { trap: "10/11 is the ratio upside down. The bright one has the smaller number, 5, so its λ is longer." }),
        idea("Path difference at a point", r`\Delta x = \dfrac{yd}{D}`, [r`$\Delta x = n\lambda$: nth bright.`, r`$\Delta x = (n - \tfrac12)\lambda$: nth dark.`, r`Phase difference $= \dfrac{2\pi}{\lambda}\Delta x$.`], slits("d", "D")),
        q("c9ebc4f0-c2bf-4289-855b-90d6af801ce8", after(screen("the point is two and a half fringe widths out", -0.6, 3.6, [[2.5, "3 mm"]])), { faster: "β = λD/d = 1.2 mm. 3 mm is 2.5β, and each β is 2π: 5π." }),
        q("f6ad84b9-8fc9-4aef-b4c0-c6e32eaf7ff8", { trap: "9.5 wavelengths is the 10th dark, since the 1st dark is at 0.5λ." }),
        challenge("8627c5a6-1f5d-484a-a6b7-c2e35281a6e4", after(figure("the zero order stays at 14.25 mm and the spacing shrinks", 190, line([30, 110], [530, 110]), circle(80, 110, 7, { fill: 1 }), words(80, 150, "14.25"), circle(470, 110, 7, { fill: 0 }), words(470, 70, "old 16.75"), circle(438, 110, 7, { fill: 2, step: 1 }), words(425, 150, "16.55", { step: 1 }), words(260, 40, "β shrinks by 5500/6000"))), { faster: "Zero order = 14.50 − 2.25/9 = 14.25 mm, for any λ. Only one option starts there." }),
      ],
      close: [
        wrong("The dark fringe", r`The 4th dark fringe is at $4\beta$.`, r`It is at $3.5\beta$. The 1st dark is only half a width out.`, after(screen("the fourth dark is before the fourth bright", -0.6, 4.6, [[3.5, "dark 4"]]))),
        recap(r`Bright $n\beta$, dark $(n - \tfrac12)\beta$.`, "Same side subtract, opposite side add.", "Coincidence: set the positions equal.", r`$\Delta x = yd/D$ tells bright or dark.`),
        ...homework("516fcf65-2bf3-43a7-9050-3009ea763913", "6c21c6f2-35ef-401a-b541-6587e132069a", "a779fa5d-3d78-44f5-ad7e-2ae0dd57d27a", "c2e74ef0-4e34-4097-b8c2-da047156a762", "0c2afcdf-5545-476c-851a-312662843795", "08997624-b6fe-45e7-a17e-043993ca78b0"),
      ],
    },
    {
      title: "In front of a slit, and a thin plate",
      goal: "Handle a dark point facing a slit, and the shift made by a thin sheet.",
      recall: [
        ask("How far out?", r`Two slits are $d$ apart. How far from the centre is the point facing one slit?`, r`$y = d/2$.`, undefined, after(facing())),
        ask("Path there", r`Use $\Delta x = yd/D$ with $y = d/2$.`, r`$\Delta x = \dfrac{d^{2}}{2D}$.`),
      ],
      basic: [
        ask("First dark there", r`The first dark needs path $\lambda/2$. Then $\lambda = ?$`, r`$\dfrac{d^{2}}{2D} = \dfrac{\lambda}{2}$, so $\lambda = \dfrac{d^{2}}{D}$.`, undefined, facing()),
        idea("Dark facing a slit", r`\lambda = \dfrac{d^{2}}{(2n - 1)D}`, ["1st dark: d²/D.", "2nd dark: d²/3D.", "Odd numbers only below."], figure("the three cases: the slit divides as 1, 3 and 5", 180, [1, 3, 5].flatMap((k, i) => [words(100 + i * 180, 50, `n = ${i + 1}`, { step: i + 1 }), words(100 + i * 180, 110, k === 1 ? "d²/D" : `d²/${k}D`, { step: i + 1, bold: true })]))),
        q("3882a370-b842-49b2-bc33-be20624db8e5", after(screen("first dark fringe facing a slit", -1.4, 1.4, [[0.5, "d/2"]])), { trap: "d²/2D is the path difference there, not λ. Set it equal to λ/2." }),
        q("f9ee299c-4eff-4112-b07e-96ac1302feef", after(screen("fourth dark facing a slit", -0.6, 4.6, [[3.5, "d/2"]])), { faster: "4th dark: 2n − 1 = 7. So d²/7D." }),
        q("9814c026-e600-45e8-ba3e-566bbff53a67", facing(), { trap: "The question says inversely proportional. Take the numbers under d²: D, 3D, 5D." }),
      ],
      build: [
        q("ceffddda-6064-499f-a045-84625677fef7", after(pair("third dark and first dark at one point", ["before", 1], ["after", 5], 10, "λ goes from d²/5D to d²/D")), { trap: "The new wavelength is 5λ. The question asks the change, 5λ − λ = 4λ." }),
        idea("A thin sheet on one slit", r`\Delta y = \dfrac{(\mu - 1)tD}{d}, \qquad N = \dfrac{(\mu - 1)t}{\lambda}`, ["Extra optical path is (μ − 1)t.", "The centre moves towards the covered slit.", "Fringe width does not change."], slits("d", "D", "sheet")),
        q("47410f25-47a5-4218-8d96-5b03c7cf03cf", after(figure("a film adds optical path to the ray", 150, arrow([30, 75], [520, 75], { ink: 0 }), box(230, 30, 60, 90, { fill: 2 }), words(260, 140, "t"), words(400, 45, "path n t, not t", { step: 1 }))), { trap: "The film replaces a length t of air. So the gain is nt − t, never (n + 1)t." }),
        q("0cdcbb63-fbca-489e-a6ed-b8926837b5cd", after(screen("centre fringe moves to where the 30th bright was", -2, 32, [[30, "30th"], [0, "0"]])), { faster: "30 × 6000 Å = 1.8 × 10⁻³ cm, half of t. So μ − 1 = 0.5." }),
        q("064d3c24-22f7-4458-ab4d-44df57d7f388", after(shifted()), { faster: "Shifts go as μ − 1: 0.66/0.44 = 3/2." }),
      ],
      exam: [
        ask("Shift in centimetres", r`The slits are 2 mm apart and the screen is 1 m away. A sheet of $\mu = 1.5$, 0.04 mm thick, covers one slit. How far do the fringes move?`, r`$(\mu - 1)t = 0.02$ mm and $\frac{D}{d} = 500$. So $0.02 \times 500 = 10$ mm $= 1$ cm.`, undefined, after(slits("2 mm", "1 m", "0.04 mm"))),
        q("e965a45d-13af-493d-8d69-560b1b7b7b3a", after(figure("the central maximum moves up two fringes towards the covered slit", 200, [1, 2, 3, 4, 5].map((i) => box(250, i * 36 - 18, 60, 18, { fill: 0 })), words(330, 135, "old centre", { side: "start" }), words(330, 63, "new centre", { side: "start", step: 1 }), arrow([230, 135], [230, 63], { ink: 1, step: 1 }))), { trap: "The plate is on the upper beam, so the pattern moves up. It never moves away from the covered slit." }),
        q("6b051e2d-3a7b-494d-b70c-659c580eb225", after(screen("the same point goes from fifth dark to seventh bright", -0.6, 7.8, [[4.5, "dark 5"], [7, "bright 7"]], [4.5, 7, "2.5λ"])), { trap: "5th dark is 4.5λ, not 5.5λ. The change is 7 − 4.5 = 2.5λ." }),
        challenge("05e6b372-b5f0-47f1-a628-3134f3d7e743", after(slits("d", "D", "1.51", "1.55")), { faster: "One sheet on each side: use only the difference, (1.55 − 1.51) × 10⁻⁴ m / 4 × 10⁻⁷ m = 10." }),
      ],
      close: [
        wrong("μt or (μ − 1)t", r`A sheet adds path $\mu t$.`, r`It replaces air, so it adds only $(\mu - 1)t$.`, slits("d", "D", "sheet")),
        recap(r`Facing a slit: $\Delta x = d^{2}/2D$.`, r`nth dark there: $\lambda = d^{2}/(2n-1)D$.`, r`Sheet moves $(\mu - 1)t/\lambda$ fringes.`, "Towards the covered slit, same width."),
        ...homework("62259ea1-13da-4360-a291-2512d0aba64b", "5564af08-5426-46e8-abf6-994b67d9461f", "d6ce01e0-4b12-4b75-a87e-958f7a36f9a4", "a878f350-2a01-4ab2-b748-966e4386ae85", "1ca50aad-3f6c-4d9a-8183-ae28a0540f65", "7d0b5d12-7c8f-45c4-86fe-e7404adf4fe4"),
      ],
    },
    {
      title: "Bright and faint: intensity",
      goal: "Find the intensity at any point, and the contrast of the fringes.",
      recall: [
        ask("Half angles", r`Find $\cos^{2}45^\circ$, $\cos^{2}30^\circ$ and $\cos^{2}60^\circ$.`, r`$\frac12$, $\frac34$ and $\frac14$.`),
        ask("Path to phase", r`Path difference is $\lambda/4$. What is the phase difference?`, r`$\pi/2$, since one $\lambda$ is $2\pi$.`),
      ],
      basic: [
        ask("Dark means", "Two equal waves cancel. What is their phase difference?", r`$\pi$, or $3\pi$, $5\pi$: an odd number of $\pi$.`, undefined, after(intensity("cos squared curve with zeros at pi", [[Math.PI, "dark"]]))),
        idea("Equal sources", r`I = I_{\max}\cos^{2}\dfrac{\phi}{2}, \qquad \phi = \dfrac{2\pi}{\lambda}\,\Delta x`, [r`$I_{\max} = 4I_0$ for two sources of $I_0$.`, "Bright: φ = 2nπ.", "Dark: φ = (2n − 1)π.", r`Halve $\phi$ before you square.`], intensity("brightness against phase difference", [[0, ""], [Math.PI / 2, "half"]])),
        q("540fb28a-1d94-4091-93a0-4e95c284d3fe", after(intensity("the dark points at odd multiples of pi", [[Math.PI, "1st dark"]]))),
        q("5a451e42-f39e-493b-9b88-5b6f5fd80659", after(intensity("points at zero and at quarter wave", [[0, ""], [Math.PI / 2, "λ/4"]])), { faster: "With equal slits, λ/4 gives half the maximum, so 2 : 1." }),
        q("717b8ba5-4af8-45d4-a2eb-05fdb05fd197", after(intensity("path difference of one wavelength is bright again", [[Math.PI / 2, "λ/4"], [2 * Math.PI, "λ"]])), { trap: "Path λ is a bright point, not a dark one. So x is the maximum." }),
      ],
      build: [
        ask("Path λ/6", r`Path $\lambda/6$: find $\phi$ and then $I/I_{\max}$.`, r`$\phi = 60^\circ$, so $\cos^{2}30^\circ = \frac34$.`, undefined, after(intensity("the point at path difference lambda by six", [[Math.PI / 3, "3/4"]]))),
        q("3530d2b8-d7c7-4ca9-897d-e5ce9707d5da", after(intensity("intensity at sixty degree phase", [[Math.PI / 3, "λ/6"]])), { trap: "K/4 is cos² 60°. You must halve φ: cos² 30°." }),
        q("b75e70d1-1f49-488c-ad12-9928f267e5dd", after(intensity("quarter wave and sixth wave points", [[Math.PI / 2, "λ/4"], [Math.PI / 3, "λ/6"]])), { faster: "1/2 : 3/4 = 2 : 3." }),
        q("9b3f32ba-0d8f-4b3f-95f5-b1fb611c5a36", after(intensity("quarter wave and third wave points", [[Math.PI / 2, "λ/4"], [(2 * Math.PI) / 3, "λ/3"]])), { trap: "I₀ is one slit's intensity, not the maximum. The maximum is 4I₀." }),
        q("5bc5f07a-5c6f-4b96-b0c1-c6cf80bdca84", after(intensity("one quarter of the maximum at two thirds of pi", [[(2 * Math.PI) / 3, "¼"]])), { faster: "¼ means Δx = λ/3. Then d sin θ = λ/3." }),
      ],
      exam: [
        idea("Unequal sources", r`\dfrac{I_{\max}}{I_{\min}} = \left(\dfrac{\sqrt{I_1} + \sqrt{I_2}}{\sqrt{I_1} - \sqrt{I_2}}\right)^{2}`, ["Amplitude goes as the square root of intensity.", "Bright adds amplitudes, dark takes away.", "Unequal sources: the dark is not fully dark."], addTake(3, 1, ["3", "1", "max 16", "min 4"])),
        q("f7ecd926-aec8-4089-89eb-68e21007f884", after(addTake(2, 1, ["2", "1", "max 9", "min 1"])), { trap: "9 : 1 is for the fringes, not the sources. Sources are 4 : 1." }),
        q("c20c0303-c26e-47f0-936c-f6b869e67aaa", after(addTake(7, 5, ["7", "5", "12² = 144", "2² = 4"])), { faster: "√36 = 6. Sum over difference is 6, so the amplitudes are 7 and 5." }),
        q("e9bb9fd1-5467-465b-9172-31dad4ce7532", after(addTake(1.414, 1, ["√2 a", "a", "max up", "min not 0"])), { trap: "The second slit adds light everywhere. Maxima rise and minima stop being zero." }),
        challenge("6899b85c-b827-43d8-9cc5-db114e30338a", after(plate())),
      ],
      close: [
        wrong("Amplitude from intensity", r`$I_{\max} : I_{\min} = 16 : 1$, so amplitudes are $4 : 1$.`, r`$\dfrac{a_1 + a_2}{a_1 - a_2} = 4$, so $a_1 : a_2 = 5 : 3$. In HSC Class 12 practice, 52 in 100 chose $4 : 1$.`, after(addTake(5, 3, ["5", "3", "8", "2"]))),
        recap(r`Equal sources: $I = I_{\max}\cos^{2}(\phi/2)$.`, "λ/4: half. λ/6: three quarters. λ/3: a quarter.", "Square roots first, then add and subtract.", "Equal intensities give the best contrast."),
        ...homework("2332b4f6-e469-4468-b9da-d1a46b73ecc8", "1e591046-6d91-4d92-a32b-82653895982c", "9ed715b8-1e0f-4f6b-95d7-482862c1642b", "50ec1c1a-a5aa-4ae7-9854-58c70ad01f94", "bbb2bef7-7894-4e8b-8913-9dcd1dbf4562", "6388384a-2486-45bf-9e18-79c2be9dcfd1", "75e86fa6-4002-489f-91d4-ee898394e803", "528021f2-d2dd-4bad-a6bd-813b12389c45"),
      ],
    },
    {
      title: "One slit and resolving power",
      goal: "Find dark and bright points of a single slit, and say what an instrument can resolve.",
      recall: [
        ask("Small angle", r`$\theta$ is small. A point is $y$ from the centre, the screen at $D$. What is $\sin\theta$?`, r`About $y/D$.`),
        ask("Two slits", r`In two slit interference, $d\sin\theta = n\lambda$ gives what?`, "A bright fringe. One slit will be the opposite.", undefined, slits("d", "D")),
      ],
      basic: [
        ask("Narrow the slit", "The slit gets narrower. Does the middle bright band shrink or spread?", "It spreads. Less room, more bending.", undefined, oneSlit("a", "D", "W")),
        idea("Minima of one slit", r`a\sin\theta = n\lambda, \qquad W = \dfrac{2\lambda D}{a}`, [r`$a\sin\theta = n\lambda$ is DARK here.`, "The middle band is twice as wide as the others.", r`Angular width $= 2\lambda/a$. No $D$ in it.`], diffraction("single slit pattern with a wide middle band")),
        q("63099d46-02c4-4f2f-a3d0-d308397d3f15", oneSlit("a", "D", "W")),
        q("83ea9d39-de11-4074-af67-f395b85f132c", after(dashedIs(graph("a slit twice as wide gives a peak four times as high and half as wide", { from: -2.2, to: 2.2, low: 0, high: 4.4, curves: [{ f: (x) => (Math.abs(x) < 1e-6 ? 1 : (Math.sin(Math.PI * x) / (Math.PI * x)) ** 2) }, { f: (x) => (Math.abs(x) < 1e-6 ? 4 : 4 * (Math.sin(2 * Math.PI * x) / (2 * Math.PI * x)) ** 2), dashed: true }] }), "2a")), { trap: "Twice the width lets in twice the light and packs it in half the spread. The peak is 4 times." }),
        q("7865469b-df36-4c4e-a09c-fc9e616e8160", after(oneSlit("1 mm", "2 m", "?")), { trap: "1.2 mm is from the centre to one dark point. Between the two is double." }),
      ],
      build: [
        q("b0846de7-4ba5-42d7-a24c-a253897e10e4", after(oneSlit("0.2 mm", "2 m", "1 cm")), { faster: "λ = aW/2D = 0.2 × 10⁻³ × 10⁻² / 4 = 5 × 10⁻⁷ m." }),
        q("c7b9bc99-712a-42bf-817b-e1e84f7ba056", after(oneSlit("d", "D", "d"))),
        idea("Secondary maxima", r`a\sin\theta = \left(n + \tfrac12\right)\lambda, \qquad y = \dfrac{(2n+1)\lambda D}{2a}`, ["Brighter points between the dark ones.", "They get fainter and fainter.", "Same point for two colours: (2n + 1)λ is equal."], diffraction("secondary maxima at one and a half and two and a half", [[-1.5, "−1.5"], [1.5, "1.5"], [2.5, "2.5"]])),
        q("997c5a18-da1e-4b7b-9c0a-6da5cbb68759", after(diffraction("first dark at one, first side bright at one and a half", [[1, "30°"], [1.5, "θ"]])), { trap: "sin⁻¹(1/4) halves the sine of 30°. The side bright needs 1.5 times it." }),
        q("f2f271c6-7c68-454f-ba3d-0672e6ccfa30", after(diffraction("the second side bright is 2.8 mm from the centre", [[2.5, "2.8 mm"]])), { trap: "Second maximum uses 5/2, not 2. The 2 is for the second dark point." }),
        q("0de2fdc0-4689-44f6-8aa5-7de97e66e9dc", after(sideBrights()), { faster: "2n + 1 is 5 and 7: λ₀ = 6195 × 5/7 = 4425 Å." }),
      ],
      exam: [
        q("e7e9f048-f646-4411-9425-de75c062dbd6", after(dashedIs(graph("the middle band shrinks by a quarter", { from: -2, to: 2, low: 0, high: 1.3, curves: [{ f: (x) => (Math.abs(x) < 1e-6 ? 1 : (Math.sin(Math.PI * x) / (Math.PI * x)) ** 2) }, { f: (x) => (Math.abs(x) < 1e-6 ? 1 : (Math.sin((4 * Math.PI * x) / 3) / ((4 * Math.PI * x) / 3)) ** 2), dashed: true }] }), "new λ"))),
        idea("Resolving power", r`\Delta\theta = \dfrac{1.22\lambda}{D}, \qquad \text{R.P. (microscope)} = \dfrac{2\mu\sin\theta}{1.22\lambda}`, ["Resolving power is 1 over the smallest gap seen.", "Bigger aperture D: sharper.", "Shorter wavelength: sharper.", "Oil between object and lens: μ goes up."], twoSpots(1.6, "seen as two")),
        q("a4542332-2691-4118-95d3-4792237ffadd", after(dashedIs(graph("a small aperture merges the two images and a large one keeps them apart", { from: -2.5, to: 2.5, low: 0, high: 1.6, curves: [{ f: (x) => hump(x - 0.6, 0.6) + hump(x + 0.6, 0.6) }, { f: (x) => hump(x - 0.6, 1.6) + hump(x + 0.6, 1.6), dashed: true }] }), "small aperture"))),
        q("1a7f4d1c-91c6-4cd8-889e-a609b35eb006", after(figure("a drop of oil between the object and the objective lens", 220, box(200, 20, 160, 26, { fill: 0 }), words(390, 33, "objective", { side: "start" }), box(220, 46, 120, 74, { fill: 1, step: 1 }), words(390, 90, "oil, μ > 1", { side: "start", step: 1 }), circle(280, 135, 7, { fill: 2 }), words(390, 135, "bacterium", { side: "start" }), arrow([280, 128], [230, 50]), arrow([280, 128], [330, 50]))), { trap: "A longer λ or a smaller lens only blurs more." }),
        q("c2627361-0912-4779-9f66-e335901fa1f8", after(dashedIs(graph("the shorter wavelength gives a narrower image of a point", { from: -2.5, to: 2.5, low: 0, high: 1.3, curves: [{ f: (x) => hump(x, 1) }, { f: (x) => hump(x, 0.75), dashed: true }] }), "5100 Å")), { trap: "4 : 3 puts λ on top. Resolving power goes as 1/λ: 5100/6800 = 3 : 4." }),
      ],
      close: [
        wrong("n λ means dark here", r`$a\sin\theta = n\lambda$ is a bright band, as in two slits.`, r`In ONE slit it is DARK. Bright needs $\left(n + \tfrac12\right)\lambda$.`, after(diffraction("dark at one and two, bright between", [[1, "1"], [2, "2"]]))),
        recap(r`Dark: $a\sin\theta = n\lambda$.`, r`Central width $2\lambda D/a$.`, r`Resolving power $\propto 1/\lambda$ and $\propto$ aperture.`, "Doubled slit: 4 times intensity, half width."),
        ...homework("108d7f33-3f5b-4625-897a-214c86135c81", "6ea21e91-fa66-4fa0-9736-2f7dc137d6a4", "94e97e5c-8a91-4777-a218-d627dd6097eb", "ce2f8ed5-8fcf-4835-93d2-4432d978cf98", "214e6d91-93cf-4a27-ae7e-be3632e7154b", "b5e0bfc4-c35c-4504-b6da-2f243a5ccc52", "cfe4405b-7946-48a1-a827-32f2ff8132c7"),
      ],
    },
    {
      title: "Polarisation",
      goal: "Use Malus's law through several polaroids, and find Brewster's angle.",
      recall: [
        ask("Squares again", r`Find $\cos^{2}60^\circ$ and $\cos^{2}30^\circ$.`, r`$\frac14$ and $\frac34$.`),
        ask("Snell", r`In Snell's law, $\mu = \dfrac{\sin i}{\sin r}$. For $i = 45^\circ$ and $\mu = \sqrt3$, find $\sin r$.`, r`$\dfrac{1}{\sqrt2\,\sqrt3} = \dfrac{1}{\sqrt6}$.`),
      ],
      basic: [
        ask("One polaroid", r`Unpolarised light of intensity $I_0$ meets one polaroid. How much comes out?`, r`$I_0/2$, at every angle.`, undefined, after(polaroids([0], ["I₀/2"]))),
        idea("Malus's law", r`I = I_{\text{in}}\cos^{2}\theta`, ["First polaroid on unpolarised light: half.", "θ is from the axis of the light coming in.", "That means the polaroid just before."], polaroids([0, 60], ["I₀/2", "I₀/8"])),
        q("e3c5d166-a0a0-43c2-a88e-8256c4f3c566", after(polaroids([0, 30], ["I₀/2", "3I₀/8"])), { trap: "cos² 30° is 75%, but the first sheet halves the light first: 37.5%." }),
        q("fab89cb1-10c0-4250-ad0b-756dcc34a6c9", after(polaroids([0, 45], ["I₀", "I₀/2"], "?")), { faster: "I₀ is what comes out when parallel. Turned 45°: half of it." }),
      ],
      build: [
        idea("A chain of polaroids", undefined, ["Go one step at a time.", "Use the angle between neighbours.", r`Crossed pair, one between at $\theta$: $\dfrac{I_0}{8}\sin^{2}2\theta$.`], polaroids([0, 45, 90], ["I₀/2", "I₀/4", "I₀/8"])),
        q("a591feb4-62e0-4d02-ba40-fc379cc54b14", after(polaroids([0, 60, 90], ["I₀/2", "I₀/8", "3I₀/32"])), { trap: "The third one is 30° from the second, not 90° from the first. Otherwise you get zero." }),
        q("51e10d98-af22-4d6c-8168-9a9a504b1d8d", after(polaroids([0, 45, 90], ["I₀/2", "I₀/4", "I₀/8"])), { trap: "Without C nothing comes out. With C at 45° it is I₀/8, not zero." }),
        q("8b6b0088-e6e7-4f2f-9c9e-429eda901f1c", after(polaroids([0, 30, 90], ["I₀/2", "3I₀/8", "3I₀/32"])), { faster: "Try θ = 30°: the light is 3I₀/32. Only (I₀/8) sin² 2θ gives it." }),
      ],
      exam: [
        idea("Brewster's angle", r`\tan i_p = \mu = \dfrac{c}{v}`, ["The reflected light is fully polarised.", "Reflected and refracted rays are at 90°.", "So i + r = 90°."], brewster(56.3, ["i", "r"])),
        q("17cb06ca-bbc5-468c-a2d1-d8c5f82e7362", after(brewster(56.3, ["Φ", "r"]))),
        q("9b9955ef-79b9-419f-baef-82a15c295cf4", after({ ...brewster(55, ["iₚ", "r"]), shapes: [...brewster(55, ["iₚ", "r"]).shapes, words(75, 100, "speed C", { side: "start" }), words(75, 145, "speed V", { side: "start" })] }), { trap: "V cos iₚ = C sin iₚ means tan iₚ = V/C: the fraction upside down." }),
        q("e11d2db1-337c-451f-9e14-dce26583b6c3", after(brewster(60, ["60°", "30°"])), { faster: "μ = tan 60° = √3. Then sin r = sin 45°/√3 = 1/√6." }),
        q("4c1b9e8b-dc5e-4134-91d0-a1a5621143c7", after({ ...brewster(56, ["θ", "r"]), shapes: [...brewster(56, ["θ", "r"]).shapes, words(75, 100, "air: λa", { side: "start" }), words(75, 145, "glass: λg", { side: "start" })] }), { faster: "Glass shortens the wave: λg = λa/μ = λa cot θ." }),
        challenge("dd712582-6069-49d6-a6e5-612d27af5976", after(polaroids([0, 30, 90], ["I₀/2", "3I₀/8", "3I₀/32"])), { faster: "With crossed ends the maximum is at 45°. Only two options end in 45°; test sin 2θ = √3/2." }),
      ],
      close: [
        wrong("A quarter, not half", "Unpolarised light through one polaroid gives a quarter.", r`It gives half. In HSC Class 12 practice, 31 in 100 chose a quarter.`, after(polaroids([0], ["I₀/2"]))),
        recap("Unpolarised: first polaroid halves.", "Then multiply cos² of each step.", r`Crossed pair with one between: $\dfrac{I_0}{8}\sin^{2}2\theta$.`, r`Brewster: $\tan i_p = \mu$, rays at 90°.`),
        ...homework("3e2b8b43-10d5-4541-be91-3ed285df71fa", "36884137-3c84-4c99-9df8-8e90e8d50998", "c94d3a7f-8fd9-42a8-9dab-d924a26d8d7b", "397f0e66-de59-435e-952d-f5935f5fa0c1", "a6bf06fc-8f0f-423c-881f-b3ec44bb5554", "9d4e1ace-2b5a-4583-904c-4795ab17077d"),
      ],
    },
  ]
);
