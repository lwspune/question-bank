import { circle, figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Point = [number, number];

/* ---------- small pictures of this chapter ---------- */

/** A point `far` away from `from`, `deg` turning clockwise from the top. */
const out = ([x, y]: Point, deg: number, far: number): Point => [x + far * Math.sin((deg * Math.PI) / 180), y - far * Math.cos((deg * Math.PI) / 180)];
const between = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Bonds between two atoms, stopped short of the letters; `order` lines side by side. */
function bond(a: Point, b: Point, order = 1, step?: number): Shape[] {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [nx, ny] = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
  const [p, s] = [between(a, b, 18 / d), between(a, b, 1 - 18 / d)];
  return Array.from({ length: order }, (_, i) => {
    const off = (i - (order - 1) / 2) * 9;
    return line([p[0] + nx * off, p[1] + ny * off], [s[0] + nx * off, s[1] + ny * off], { step });
  });
}

/** A lone pair: a balloon leaving the atom, with its two electrons. */
function lobe(c: Point, deg: number, long = 58, step?: number): Shape[] {
  const ring = Array.from({ length: 20 }, (_, i): Point => {
    const t = (i / 20) * 2 * Math.PI;
    const along = out(c, deg, 16 + ((long - 16) * (1 - Math.cos(t))) / 2);
    return out(along, deg + 90, 15 * Math.sin(t));
  });
  const tip = out(c, deg, long - 16);
  const [p, s] = [out(tip, deg + 90, 6), out(tip, deg - 90, 6)];
  return [poly(ring, { fill: 1, step }), circle(p[0], p[1], 3.5, { fill: 0, step }), circle(s[0], s[1], 3.5, { fill: 0, step })];
}

/** One arm of a molecule: direction, the atom at its end ("lp" is a lone pair), and "w" coming to us or "d" going away. */
type Arm = [deg: number, atom: string, look?: "w" | "d"];
function molecule(c: Point, centre: string, arms: Arm[], long = 74, step?: number): Shape[] {
  return [
    ...arms.flatMap(([deg, atom, look]): Shape[] => {
      if (atom === "lp") return lobe(c, deg, long * 0.82, step);
      const end = out(c, deg, long);
      const from = out(c, deg, 18);
      const to = out(c, deg, long - 16);
      const drawn =
        look === "w"
          ? poly([from, out(to, deg + 90, 7), out(to, deg - 90, 7)], { fill: 0, step })
          : line(from, to, { step, dashed: look === "d" });
      return [drawn, words(end[0], end[1], atom, { step })];
    }),
    words(c[0], c[1], centre, { bold: true, step }),
  ];
}

const TETRA: Arm[] = [[0, "H"], [250, "H"], [145, "H", "w"], [102, "H", "d"]];
const PYRAMID = (x: string): Arm[] => [[0, "lp"], [250, x], [155, x, "w"], [105, x, "d"]];
const BENT = (x: string): Arm[] => [[318, "lp"], [42, "lp"], [232, x], [128, x]];
const TSHAPE: Arm[] = [[0, "F"], [180, "F"], [90, "F"], [238, "lp"], [302, "lp"]];
const SEESAW: Arm[] = [[0, "F"], [180, "F"], [120, "F", "w"], [60, "F", "d"], [270, "lp"]];
const FOUR: Arm[] = [[62, "F", "d"], [118, "F", "w"], [242, "F", "w"], [298, "F", "d"]];
const SQ_PYRAMID: Arm[] = [[0, "F"], ...FOUR, [180, "lp"]];
const SQ_PLANAR: Arm[] = [...FOUR, [0, "lp"], [180, "lp"]];

/** Two or three molecules side by side, each with its name under it, one after another. */
function row(alt: string, ...list: [centre: string, arms: Arm[], under: string][]): FigurePicture {
  const slot = 560 / list.length;
  return figure(
    alt,
    236,
    list.flatMap(([centre, arms, under], i) => {
      const x = slot * (i + 0.5);
      return [...molecule([x, 104], centre, arms, 70, i + 1), words(x, 214, under, { bold: true, step: i + 1 })];
    }),
  );
}
const one = (alt: string, centre: string, arms: Arm[], under: string): FigurePicture =>
  figure(alt, 246, molecule([280, 108], centre, arms, 82, 1), words(280, 226, under, { bold: true, step: 2 }));

/** An arrow with a head, thick. */
function arrow(from: Point, to: Point, ink: number, step?: number): Shape[] {
  const deg = (Math.atan2(to[0] - from[0], from[1] - to[1]) * 180) / Math.PI;
  return [line(from, to, { ink, step }), poly([to, out(to, deg + 155, 15), out(to, deg - 155, 15)], { fill: 0, step })];
}

/** An atom or ion as a ball with its name. */
const ball = (x: number, y: number, radius: number, name: string, fill?: number, step?: number): Shape[] => [circle(x, y, radius, { fill, step }), words(x, y, name, { bold: true, step })];

/** Electrons jump from the metal to the non-metal atoms. */
const naCl = figure(
  "Sodium gives its one outer electron to chlorine, and the two ions pull each other.",
  200,
  ball(150, 90, 64, "Na", 1),
  ball(400, 90, 52, "Cl", 2),
  [{ ...circle(352, 66, 8, { fill: 0, step: 1 }), away: [-142, 0] } as Shape],
  words(280, 26, "one e⁻ jumps", { step: 1 }),
  words(150, 176, "Na⁺", { bold: true, step: 2 }),
  words(280, 176, "pull", { step: 2 }),
  words(400, 176, "Cl⁻", { bold: true, step: 2 }),
);
const caCl = figure(
  "Calcium gives one electron to each of two chlorine atoms.",
  214,
  ball(280, 90, 60, "Ca", 1),
  ball(96, 90, 48, "Cl", 2),
  ball(464, 90, 48, "Cl", 2),
  [{ ...circle(138, 66, 8, { fill: 0, step: 1 }), away: [90, 0] } as Shape, { ...circle(422, 66, 8, { fill: 0, step: 1 }), away: [-90, 0] } as Shape],
  words(96, 188, "Cl⁻", { bold: true, step: 2 }),
  words(280, 188, "Ca²⁺", { bold: true, step: 2 }),
  words(464, 188, "Cl⁻", { bold: true, step: 2 }),
);
/** Three pairs of ions, the charge growing. */
const lattice = figure(
  "The pull grows as the charge on the metal ion grows and its size shrinks: sodium, calcium, aluminium, each with chloride.",
  200,
  ([["Na⁺", 34, "NaCl"], ["Ca²⁺", 33, "CaCl₂"], ["Al³⁺", 24, "AlCl₃"]] as const).flatMap(([name, radius, salt], i) => {
    const x = 10 + i * 184;
    return [...ball(x + 40, 80, radius, name, 1, i + 1), ...ball(x + 124, 80, 46, "Cl⁻", 2, i + 1), words(x + 80, 170, salt, { bold: true, step: i + 1 })];
  }),
);
/** A small cation drags the cloud of a big anion towards itself. */
const fajans = figure(
  "A large cation hardly changes the round cloud of the anion. A small cation pulls the cloud towards itself, so the bond becomes covalent.",
  236,
  ball(86, 74, 48, "Na⁺", 1),
  ball(206, 74, 62, "I⁻", 2),
  words(140, 166, "more ionic", { bold: true }),
  [circle(352, 74, 22, { fill: 1, step: 1 })],
  [poly(Array.from({ length: 36 }, (_, i): Point => {
    // A round cloud of radius 58, drawn out into a point that reaches the small cation.
    const t = (i / 36) * 2 * Math.PI;
    const pull = Math.max(0, -Math.cos(t)) ** 6;
    return [470 + (58 + 38 * pull) * Math.cos(t), 74 + 58 * Math.sin(t) * (1 - 0.3 * pull)];
  }), { fill: 2, step: 2 })],
  words(352, 74, "Li⁺", { bold: true, step: 1 }),
  words(474, 76, "I⁻", { bold: true, step: 2 }),
  words(440, 166, "more covalent", { bold: true, step: 2 }),
);
/** BF₃, PCl₅ and NO: six, ten and an odd electron. */
const exceptions = figure(
  "Three that break the octet: boron in BF₃ has 6 electrons, phosphorus in PCl₅ has 10, and NO has one electron left alone.",
  236,
  molecule([96, 104], "B", [[0, "F"], [120, "F"], [240, "F"]], 66, 1),
  words(96, 214, "B: only 6", { bold: true, step: 1 }),
  molecule([290, 104], "P", [[0, "Cl"], [180, "Cl"], [270, "Cl"], [122, "Cl", "w"], [58, "Cl", "d"]], 70, 2),
  words(290, 214, "P: 10", { bold: true, step: 2 }),
  words(434, 104, "N", { bold: true, step: 3 }),
  words(522, 104, "O", { bold: true, step: 3 }),
  bond([434, 104], [522, 104], 2, 3),
  circle(406, 104, 4, { fill: 0, step: 3 }),
  [[427, 80], [441, 80], [515, 80], [529, 80], [515, 128], [529, 128]].map(([x, y]) => circle(x, y, 4, { fill: 0, step: 3 })),
  words(478, 214, "N: 1 alone", { bold: true, step: 3 }),
);
/** Sulphuric acid, its bonds around sulphur counted. */
const h2so4 = figure(
  "Lewis structure of sulphuric acid: sulphur has two double bonds to oxygen and two single bonds to OH groups.",
  240,
  words(280, 118, "S", { bold: true }),
  words(280, 32, "O", { bold: true }),
  words(280, 204, "O", { bold: true }),
  words(180, 118, "O", { bold: true }),
  words(380, 118, "O", { bold: true }),
  words(100, 118, "H"),
  words(460, 118, "H"),
  bond([280, 118], [280, 32], 2, 1),
  bond([280, 118], [280, 204], 2, 1),
  bond([280, 118], [180, 118], 1, 2),
  bond([280, 118], [380, 118], 1, 2),
  bond([180, 118], [100, 118]),
  bond([380, 118], [460, 118]),
  words(316, 66, "4", { bold: true, step: 1 }),
  words(316, 172, "4", { bold: true, step: 1 }),
  words(232, 96, "2", { bold: true, step: 2 }),
  words(328, 96, "2", { bold: true, step: 2 }),
);
/** Carbon dioxide with its lone pairs. */
const co2Lewis = figure(
  "Lewis structure of carbon dioxide: two double bonds, and two lone pairs on each oxygen.",
  180,
  words(150, 90, "O", { bold: true }),
  words(280, 90, "C", { bold: true }),
  words(410, 90, "O", { bold: true }),
  bond([150, 90], [280, 90], 2),
  bond([280, 90], [410, 90], 2),
  [[137, 66], [151, 66], [137, 114], [151, 114], [409, 66], [423, 66], [409, 114], [423, 114]].map(([x, y]) => circle(x, y, 4, { fill: 0 })),
  words(280, 150, "C: no lone pair, 4 bonds", { step: 1 }),
);

/** SO₂: two double bonds and one lone pair on sulphur. */
const so2 = figure(
  "Sulphur dioxide, bent, with two double bonds to oxygen and one lone pair on sulphur.",
  246,
  lobe([280, 108], 0, 67, 1),
  words(280, 108, "S", { bold: true, step: 1 }),
  bond([280, 108], out([280, 108], 120, 90), 2, 1),
  bond([280, 108], out([280, 108], 240, 90), 2, 1),
  [120, 240].map((deg) => {
    const [x, y] = out([280, 108], deg, 90);
    return words(x, y, "O", { step: 1 });
  }),
  words(280, 226, "2 O + 1 lone pair: near 120°", { bold: true, step: 2 }),
);
/** Two arrows on a molecule, and what is left. */
const vectors = figure(
  "Carbon dioxide is a straight line, its two bond arrows point opposite ways and cancel. Water is bent, its two arrows add.",
  250,
  words(140, 96, "C", { bold: true }),
  words(40, 96, "O", { bold: true }),
  words(240, 96, "O", { bold: true }),
  bond([140, 96], [40, 96], 2),
  bond([140, 96], [240, 96], 2),
  arrow([124, 58], [50, 58], 0, 1),
  arrow([156, 58], [230, 58], 0, 1),
  words(140, 214, "CO₂: μ = 0", { bold: true, step: 2 }),
  words(420, 66, "O", { bold: true }),
  words(356, 150, "H", { bold: true }),
  words(484, 150, "H", { bold: true }),
  bond([420, 66], [356, 150]),
  bond([420, 66], [484, 150]),
  arrow([360, 122], [392, 80], 0, 1),
  arrow([480, 122], [448, 80], 0, 1),
  arrow([420, 172], [420, 100], 1, 2),
  words(420, 214, "H₂O: net up", { bold: true, step: 2 }),
);
/** NH₃ and NF₃: the lone pair's arrow helps one and fights the other. */
const nh3nf3 = figure(
  "In ammonia the lone pair arrow and the bond arrow point the same way and add. In nitrogen trifluoride they point opposite ways and almost cancel.",
  290,
  ([["H", 140, -1, "NH₃: add"], ["F", 420, 1, "NF₃: oppose"]] as const).flatMap(([atom, x, down, says]) => [
    ...molecule([x - 46, 110], "N", PYRAMID(atom), 68),
    ...arrow([x + 52, 122], [x + 52, 52], 0, 1),
    ...arrow(down < 0 ? [x + 84, 122] : [x + 84, 62], down < 0 ? [x + 84, 62] : [x + 84, 122], 1, 2),
    words(x, 236, says, { bold: true, step: 2 }),
  ]),
  words(280, 268, "first arrow: lone pair · second: bonds"),
);
/** The four forces, weakest at the bottom. */
const forces = figure(
  "A ladder of forces between molecules of similar size, usually weakest at the bottom: London, dipole induced dipole, dipole dipole, hydrogen bond.",
  268,
  ([["London: any two", 180], ["polar + non-polar", 130], ["polar + polar", 80], ["H bond: H on N, O, F", 30]] as const).flatMap(([says, y], i) => [
    poly([[20 + i * 44, y], [130 + i * 44, y], [130 + i * 44, y + 40], [20 + i * 44, y + 40]], { fill: i % 3, step: i + 1 }),
    words(144 + i * 44, y + 20, says, { side: "start", step: i + 1 }),
  ]),
  words(280, 248, "usual order, for similar sizes"),
);
/** Water molecules holding hands. */
const hbond = figure(
  "Two water molecules: the hydrogen of one is pulled by the oxygen of the other. That dashed pull is the hydrogen bond.",
  200,
  words(150, 70, "O", { bold: true }),
  words(90, 140, "H", { bold: true }),
  words(236, 104, "H", { bold: true }),
  bond([150, 70], [90, 140]),
  bond([150, 70], [236, 104]),
  words(390, 150, "O", { bold: true }),
  words(470, 110, "H", { bold: true }),
  words(470, 180, "H", { bold: true }),
  bond([390, 150], [470, 110]),
  bond([390, 150], [470, 180]),
  line([254, 111], [372, 144], { dashed: true, ink: 1, step: 1 }),
  words(330, 92, "H bond", { bold: true, step: 1 }),
);
/** n-pentane touches along its length, neopentane at one spot. */
const pentanes = figure(
  "Two straight n-pentane chains touch all along their length. Two round neopentane molecules touch only at one spot.",
  230,
  ([40, 90] as const).flatMap((y) => [
    line([30, y], [76, y + 22]),
    line([76, y + 22], [122, y]),
    line([122, y], [168, y + 22]),
    line([168, y + 22], [214, y]),
    ...[[30, y], [76, y + 22], [122, y], [168, y + 22], [214, y]].map(([x, py]) => circle(x, py, 11, { fill: 0 })),
  ]),
  ([374, 472] as const).flatMap((x) => [
    ...[[0, -38], [38, 0], [0, 38], [-38, 0]].flatMap(([dx, dy]) => [line([x, 82], [x + dx, 82 + dy]), circle(x + dx, 82 + dy, 11, { fill: 1 })]),
    circle(x, 82, 11, { fill: 1 }),
  ]),
  words(122, 200, "n-pentane: long", { bold: true, step: 1 }),
  words(424, 200, "neo: round", { bold: true, step: 2 }),
);

/** End-on and side-by-side overlap. */
function blob(x: number, y: number, rx: number, ry: number, fill: number, step?: number): Shape {
  return poly(Array.from({ length: 24 }, (_, i): Point => [x + rx * Math.cos((i / 12) * Math.PI), y + ry * Math.sin((i / 12) * Math.PI)]), { fill, step });
}
const overlap = figure(
  "Sigma: two lobes meet end to end along the line joining the nuclei. Pi: two parallel p orbitals touch side by side, above and below that line.",
  250,
  [{ ...blob(92, 110, 52, 24, 0, 1), away: [-40, 0] } as Shape, { ...blob(186, 110, 52, 24, 2, 1), away: [40, 0] } as Shape],
  line([20, 110], [260, 110], { dashed: true }),
  words(140, 226, "σ: end to end", { bold: true, step: 1 }),
  [blob(378, 70, 22, 40, 0, 2), blob(378, 150, 22, 40, 2, 2), blob(470, 70, 22, 40, 0, 2), blob(470, 150, 22, 40, 2, 2)],
  line([330, 110], [530, 110], { dashed: true }),
  line([398, 66], [450, 66], { ink: 1, step: 3 }),
  line([398, 154], [450, 154], { ink: 1, step: 3 }),
  words(424, 226, "π: side by side", { bold: true, step: 2 }),
);
/** Bond length: one, two, three bonds. */
const lengths = figure(
  "Three molecules to scale: chlorine with one bond is longest, oxygen with two is shorter, nitrogen with three is shortest.",
  214,
  ([["Cl", 199, 1], ["O", 121, 2], ["N", 110, 3]] as const).flatMap(([atom, pm, order], i): Shape[] => {
    const y = 40 + i * 62;
    const far = pm * 1.5;
    return [
      words(60, y, atom, { bold: true, step: i + 1 }),
      words(60 + far, y, atom, { bold: true, step: i + 1 }),
      ...bond([60, y], [60 + far, y], order, i + 1),
      words(420, y, `${pm} pm`, { side: "start", step: i + 1 }),
    ];
  }),
);

/** Measured dipole moments of the four molecules of one question, as bars. */
const dipoles = figure(
  "Dipole moments as bars: water 1.85 D, ammonia 1.47 D, chloroform 1.04 D and beryllium fluoride zero.",
  230,
  ([["H₂O", 1.85], ["NH₃", 1.47], ["CHCl₃", 1.04], ["BeF₂", 0]] as const).flatMap(([name, mu], i): Shape[] => {
    const x = 70 + i * 140;
    const top = 180 - mu * 70;
    return [
      ...(mu ? [poly([[x - 30, 180], [x + 30, 180], [x + 30, top], [x - 30, top]], { fill: i ? 2 : 0, step: i + 1 })] : []),
      words(x, top - 20, `${mu} D`, { bold: true, step: i + 1 }),
      words(x, 208, name, { bold: true }),
    ];
  }),
  line([20, 180], [540, 180]),
);
/** N₂: one sigma and two pi, with a lone pair on each atom. */
const nitrogen = figure(
  "Nitrogen molecule: three bonds between the two atoms, one sigma and two pi, made from p orbitals, and a lone pair on each atom.",
  180,
  words(200, 80, "N", { bold: true }),
  words(360, 80, "N", { bold: true }),
  bond([200, 80], [360, 80], 3, 1),
  [[172, 72], [172, 88], [388, 72], [388, 88]].map(([x, y]) => circle(x, y, 4, { fill: 0 })),
  words(280, 150, "p-p: 1 σ + 2 π", { bold: true, step: 2 }),
);
/** The same two atoms, one bond and then two: the bond gets shorter. */
const carbonLengths = figure(
  "Two carbon to carbon bonds to scale: the single bond is 154 pm long, the double bond with its pi bond is 134 pm.",
  180,
  ([[154, 1], [134, 2]] as const).flatMap(([pm, order], i): Shape[] => {
    const y = 50 + i * 80;
    const far = pm * 2;
    return [
      words(60, y, "C", { bold: true, step: i + 1 }),
      words(60 + far, y, "C", { bold: true, step: i + 1 }),
      ...bond([60, y], [60 + far, y], order, i + 1),
      words(420, y, `${pm} pm`, { side: "start", step: i + 1 }),
    ];
  }),
);

/** Energy levels with their electrons, for a molecule of O₂ or F₂. */
/** N₂ and lighter have π2p below σ2p; O₂ and F₂ have σ2p first. */
function levels(name: string, electrons: number): FigurePicture {
  // Bottom to top: σ1s, σ*1s, σ2s, σ*2s, σ2p, π2p (two), π*2p (two), σ*2p.
  const list: [label: string, boxes: number, y: number][] = [
    ["σ1s", 1, 340], ["σ*1s", 1, 306], ["σ2s", 1, 262], ["σ*2s", 1, 228],
    ...(electrons <= 14 ? ([["π2p", 2, 180], ["σ2p", 1, 144]] as [string, number, number][]) : ([["σ2p", 1, 180], ["π2p", 2, 144]] as [string, number, number][])),
    ["π*2p", 2, 96], ["σ*2p", 1, 48],
  ];
  let left = electrons;
  const shapes = list.flatMap(([label, boxes, y], i): Shape[] => {
    const filled = Math.min(left, boxes * 2);
    left -= filled;
    const star = label.includes("*");
    const inBox = boxes === 1 ? [filled] : [filled >= 3 ? 2 : filled >= 1 ? 1 : 0, filled === 4 ? 2 : filled >= 2 ? 1 : 0];
    return [
      words(150, y - 6, label, { side: "end" }),
      ...Array.from({ length: boxes }, (_, b) => line([180 + b * 90, y + 8], [240 + b * 90, y + 8], { ink: star ? 1 : 0 })),
      ...inBox.flatMap((n, b) => (n ? [words(210 + b * 90, y - 6, n === 2 ? "↑↓" : "↑", { bold: true, step: i + 1 })] : [])),
    ];
  });
  return figure(
    `Molecular orbital levels of ${name} filled from the bottom with ${electrons} electrons. Blue lines are bonding, orange lines are antibonding.`,
    372,
    shapes,
    words(500, 340, name, { bold: true }),
    words(476, 180, "blue: bonding", { side: "middle" }),
    words(476, 214, "orange: anti", { side: "middle" }),
  );
}
/** Bond order as a hill with its top at 14 electrons. */
const orderHill = figure(
  "Bond order against total electrons: 10 gives 1, 12 gives 2, 14 gives 3, 16 gives 2, 18 gives 1. It rises to a peak at 14.",
  250,
  ([10, 11, 12, 13, 14, 15, 16, 17, 18] as const).flatMap((e, i): Shape[] => {
    const order = 3 - Math.abs(14 - e) / 2;
    const x = 40 + i * 60;
    const y = 200 - order * 52;
    return [
      line([x, 200], [x, y], { ink: e === 14 ? 1 : 0, step: i + 1 }),
      words(x, y - 18, `${order}`, { bold: true, step: i + 1 }),
      words(x, 224, `${e}`),
    ];
  }),
  line([14, 200], [546, 200]),
);

/* ---------- the sessions ---------- */

export const CET_CHEMISTRY_CHEMICAL_BONDING = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Chemical Bonding and Molecular Structure", slug: "cet-chemistry-chemical-bonding" },
  [
    {
      title: "Bonds, octets and formal charge",
      goal: "Tell ionic from covalent, compare halides, spot broken octets and find a formal charge.",
      recall: [
        ask("Outer electrons", "How many outer electrons do Na and Cl have?", "Na has 1, Cl has 7."),
      ],
      basic: [
        ask("Give or share?", "Na meets Cl. Does the electron get shared or given away?", "Given away. Na becomes Na⁺ and Cl becomes Cl⁻.", undefined, after(naCl)),
        idea("The ionic bond", undefined, ["A metal gives electrons, a non-metal takes them.", "Easy to give: low ionisation enthalpy.", "Keen to take: electron gain enthalpy highly negative.", "Charges must balance to zero."], naCl),
        q("e407466a-0380-4a57-b9c0-e5922be7ca47", { faster: "Easy to remove and eager to accept: low, then high negative." }),
        q("fb39212c-ff83-47d3-9924-049d35aa7beb", after(caCl), { trap: "A₂B puts the metal twice. A has 2 outer electrons, so one A feeds two B." }),
      ],
      build: [
        ask("Which pulls harder?", "Na⁺ and Al³⁺ each meet Cl⁻. Which pair holds tighter?", "Al³⁺ with Cl⁻: more charge, smaller ion.", undefined, after(lattice)),
        idea("Charge and size", r`\text{lattice enthalpy rises with charge and falls with size}`, ["Higher charge, stronger pull.", "Smaller ion, closer and stronger pull.", "Rank by charge first."], lattice),
        q("c06b6de8-e610-4473-92f8-b6947ff10235", { faster: "Same anion, so go by the metal's charge: 3, 2, 1." }),
        idea("Fajans' rules: covalent character", undefined, ["Small cation pulls the anion's cloud.", "Big anion is pulled more easily.", "Higher cation charge pulls more.", "More covalent means less ionic."], fajans),
        q("164da3b9-b8ae-4421-b847-f1e2aa017af1", { faster: "Smallest cation Li⁺, biggest anion I⁻: join them." }),
      ],
      exam: [
        idea("When the octet breaks", undefined, ["Fewer than 8: BeCl₂, BF₃, LiCl.", "More than 8: PCl₅, SF₆, H₂SO₄.", "Odd total of electrons: NO, NO₂.", "C, N, O, F never go past 8."], exceptions),
        q("af87a3f9-bb6a-4cb5-8139-52f12e4f7fa4", { trap: "H₂SO₄ is also an exception, but S has 12: expanded, not incomplete." }),
        q("145e1660-f02b-4f28-a920-dcc4a5ea55b5", after(h2so4), { trap: "6 is the number of shared pairs. The question asks for electrons: each pair is 2, so 12." }),
        idea("Formal charge", r`\text{FC} = V - L - \tfrac{1}{2}B`, ["V: outer electrons of the free atom.", "L: lone pair electrons on it.", "B: all the electrons in its bonds.", "Take only half of B."], co2Lewis),
        q("f3920923-e315-4d8b-8baa-538b91c9d426", h2so4, { faster: "S has 6 outer electrons and puts one into each of 6 bonds: nothing gained or lost, so 0." }),
        challenge("d24055fc-d622-427c-a760-ddb77895bf59", { trap: "NO₂ looks tidy, but it has 17 valence electrons, an odd number." }),
      ],
      close: [
        wrong("Using all the bonding electrons", r`$\text{FC} = V - L - B$`, r`$\text{FC} = V - L - \tfrac{1}{2}B$. An atom keeps half of each shared pair.`, co2Lewis),
        recap("Ionic: low ionisation enthalpy, very negative electron gain enthalpy.", "Covalent character: small cation, big anion, high charge.", "Double bond counts as 4 electrons.", "Formal charge takes half the bonding electrons."),
        ...homework("1a55cd3b-2dac-450d-9d78-cd9f3f37d960", "e19faf5a-ea91-424c-9358-cfca20be556c", "671e6520-53ce-4662-8c88-335d67ecb98d", "efd293fa-36a9-44e2-b6e8-17c48c75627c", "87b441a1-65ea-4792-8049-afa431056999", "486eca6f-c466-4b34-83c6-07a642bd372d", "ea7e6af8-8853-4416-9bfb-941b3bc14b9a", "0a9420b6-1457-46be-bebb-12626ac0ab4a", "5943f9d1-8c39-44d8-b145-955394d1e0b6"),
      ],
    },
    {
      title: "Lone pairs, hybridisation and shape",
      goal: "Count pairs on the central atom, then name its hybridisation and shape.",
      recall: [
        ask("Lone pairs on oxygen", r`How many lone pairs does O carry in $\text{H}_2\text{O}$?`, "2.", undefined, after(one("Water with two lone pairs on oxygen.", "O", BENT("H"), "2 lone, 2 bond"))),
      ],
      basic: [
        ask("Count the pairs", r`$\text{NH}_3$: how many bond pairs, how many lone pairs?`, "3 bond pairs and 1 lone pair.", undefined, after(one("Ammonia with one lone pair.", "N", PYRAMID("H"), "3 bond + 1 lone"))),
        idea("Count, then name", r`\text{lp} = \frac{V - \text{electrons used in bonds}}{2}`, ["V is the central atom's outer electrons.", "Steric number = atoms joined + lone pairs.", "2 sp · 3 sp² · 4 sp³ · 5 sp³d · 6 sp³d².", "A double bond counts as one atom."]),
        q("e3305303-eac3-492d-be2c-f2f688d2851d", after(one("BrF₃ with two lone pairs.", "Br", TSHAPE, "7 − 3 = 4 electrons")), { faster: "7 outer, 3 used, 4 left: 2 pairs." }),
        q("281676f9-3ced-493c-832a-05e7b63425e4", after(one("SF₄ as a see-saw with one lone pair.", "S", SEESAW, "4 atoms + 1 lone = 5")), { trap: "SF₄ has 4 atoms, so tetrahedral tempts. The lone pair makes 5." }),
      ],
      build: [
        ask("Who pushes harder?", "Which repels more: a lone pair or a bond pair?", "The lone pair. It is held by one nucleus only, so it spreads wider."),
        idea("Lone pairs squeeze angles", r`\text{lp-lp} > \text{lp-bp} > \text{bp-bp}`, ["CH₄ 109.5°, no lone pair.", "NH₃ 107°, one lone pair.", "H₂O 104.5°, two lone pairs.", "Shape is named from the atoms only."], row("Methane, ammonia and water: the angle gets smaller as lone pairs are added.", ["C", TETRA, "109.5°"], ["N", PYRAMID("H"), "107°"], ["O", BENT("H"), "104.5°"])),
        q("216283b8-2bc4-4f16-a69d-0ebafecdd0da", after(so2), { trap: "107.5° and 109° need four places round the atom. SO₂ has three (two O and one lone pair), so stay near 120°." }),
        idea("Five pairs", undefined, ["No lone pair: trigonal bipyramidal.", "One lone pair: see-saw.", "Two lone pairs: T-shape.", "Lone pairs sit round the middle."], row("Five pairs: PCl₅ shape, see-saw, and T shape.", ["P", [[0, "F"], [180, "F"], [270, "F"], [120, "F", "w"], [60, "F", "d"]], "TBP"], ["S", SEESAW, "see-saw"], ["Cl", TSHAPE, "T"])),
        q("09763ea5-c39d-458a-9c2b-e44c93f51989", after(one("TeF₄: five pairs, one of them lone.", "Te", SEESAW, "4 atoms + 1 lone = 5")), { trap: "See-saw is the shape, and it is not offered. Geometry means all five pairs: trigonal bipyramidal." }),
        q("208ae9c9-78f1-4ecb-ac8e-6acea2815870", after(one("ClF₃ is T shaped with two lone pairs.", "Cl", TSHAPE, "T-shape")), { trap: "Trigonal bipyramidal is the arrangement of pairs, not the shape of the atoms." }),
      ],
      exam: [
        ask("Six pairs", "Six pairs on an atom. What is the arrangement and the angle?", r`Octahedral, $90^\circ$.`),
        idea("Six pairs", undefined, ["No lone pair: octahedral, SF₆.", "One lone pair: square pyramidal.", "Two lone pairs, opposite: square planar."], row("Six pairs: octahedral, square pyramidal, square planar.", ["S", [[0, "F"], ...FOUR, [180, "F"]], "octahedral"], ["Br", SQ_PYRAMID, "sq. pyramidal"], ["Xe", SQ_PLANAR, "sq. planar"])),
        q("75eda034-b092-4f56-b467-ec04705c99ce", after(one("BrF₅: square pyramidal with one lone pair.", "Br", SQ_PYRAMID, "square pyramidal")), { faster: "Br: 7 outer, 5 used, 1 lone pair. Five atoms of six places." }),
        q("78106532-a832-40cc-b31d-683682b32ed2", after(one("XeF₄: square planar with two lone pairs.", "Xe", SQ_PLANAR, "square planar"))),
        challenge("d280dd9d-92f1-4165-b2d1-4801b68dc882", after(row("BrF₅ and XeF₆ each have one lone pair on the central atom.", ["Br", SQ_PYRAMID, "BrF₅: 1"], ["Xe", [[0, "F"], [55, "F"], [120, "F", "w"], [180, "F"], [240, "F", "w"], [305, "F"], [270, "lp"]], "XeF₆: 1"])), { faster: "Br: (7 − 5) ÷ 2 = 1. Xe: (8 − 6) ÷ 2 = 1." }),
      ],
      close: [
        wrong("Naming only the atoms", "SF₄ has 4 atoms, so it is tetrahedral.", "Count the lone pair too: 5 pairs, sp³d, see-saw.", one("SF₄ see-saw.", "S", SEESAW, "see-saw")),
        recap("Lone pairs: (V − used) ÷ 2.", "Steric number gives hybridisation.", "Shape names the atoms only.", "Lone pairs shrink bond angles."),
        ...homework("d72ea724-528e-4683-9277-1e07fde6b387", "09b0b24a-95f5-41fe-a65a-95ada95ee846", "25dda94d-a2bc-4f9c-a639-8e08a357a3ce", "21ee7fda-6ef1-4d21-aeff-ccaf14a3e2a9", "2a289762-ede7-4c35-80c7-b410c7430d7e", "76222029-4265-4a41-bda5-b632e084b309", "ea41fd10-5e5e-414c-81e7-085cfa7fab28", "5888ba44-5bab-42e3-a0c9-e0e17aa10845", "cb027900-1683-4f83-8a80-89e91b83d7bf"),
      ],
    },
    {
      title: "Polarity and forces between molecules",
      goal: "Add bond dipoles, and name the force that holds molecules together.",
      recall: [
        ask("Which end?", "In HCl, which atom carries the small negative charge?", "Cl. It pulls the shared pair harder."),
      ],
      basic: [
        ask("Tug of war", "Two equal pulls in opposite directions. What is the net pull?", "Zero.", undefined, after(vectors)),
        idea("Dipole moment is a vector", r`\mu = q \times d \qquad 1\,\text{D} = 3.336 \times 10^{-30}\,\text{C m}`, ["Each polar bond is an arrow.", "Add the arrows, not the sizes.", "Symmetric shape with equal atoms: zero."], vectors),
        q("88ba975a-8fab-480c-a886-867c99150d70", after(row("BF₃ has three equal arrows 120° apart, which cancel.", ["B", [[0, "F"], [120, "F"], [240, "F"]], "BF₃: 0"], ["N", PYRAMID("H"), "NH₃: not 0"])), { faster: "Flat, three equal atoms: they cancel." }),
        q("a016905e-46fd-4f19-be37-df5886ff6cb9", { trap: "NF₃, CHCl₃ and NH₃ have polar bonds whose arrows do not cancel. One such member spoils the set.", faster: "Throw out any set with NF₃, NH₃, CHCl₃ or HBr." }),
        q("41e9e0fc-aeae-4589-a416-47c071a751e3", { trap: "F pulls hardest, but CH₃F is not the lowest. The weakest pull, iodine, gives the lowest." }),
      ],
      build: [
        idea("The lone pair arrow", undefined, ["NH₃: lone pair and bond arrows point the same way.", "NF₃: F pulls down, opposite to the lone pair.", "So NH₃ is far more polar than NF₃."], nh3nf3),
        q("f55aa256-839d-4533-b785-309cfee70f87", { faster: "BF₃ is zero, so it must come last. Only one option ends in BF₃." }),
        q("2885b4d9-60c8-4545-92e2-4fdedeae4250", after(dipoles), { trap: "CHCl₃ has three Cl, but their arrows partly cancel. Water's two arrows add well." }),
        q("d39da371-1fa5-4e52-a664-2f85aa712416", after(nh3nf3), { trap: "Both are pyramidal and polar. Only the arrow directions differ." }),
      ],
      exam: [
        ask("Only one force", r`Which force acts between two $\text{CH}_4$ molecules?`, "London (dispersion) force only."),
        idea("Name the force from the pair", undefined, ["Non-polar with anything: London is always there.", "Polar with non-polar: dipole-induced dipole.", "Polar with polar: dipole-dipole.", "H on N, O or F, near N, O or F: H bond."], forces),
        q("0a0f266c-4862-4e69-a7b7-daa15c13f316", { faster: "Find one polar and one non-polar: NH₃ with benzene." }),
        q("33e5f5db-dc79-45b2-b581-1a8366a2d1ad", after(pentanes), { trap: "Neo-pentane has the same mass, but it is round and touches less." }),
        idea("Hydrogen bonds raise boiling points", undefined, ["Needs H joined to N, O or F.", "No such H: no H bond with its own kind.", "For similar sizes, H bonds raise the boiling point."], hbond),
        q("6218b3f3-84bb-4251-a4d9-96bbd7088e81", { trap: "Every option has N or O. Only the tertiary amine has no H on its N or O." }),
      ],
      close: [
        wrong("Polar bonds, so polar molecule", "BF₃ has polar bonds, so it has a dipole moment.", "The arrows add to zero. Check the shape first.", vectors),
        recap("Symmetric shape: dipole moment zero.", "NH₃ more polar than NF₃.", "Name the force from the two molecules.", "H bond needs H on N, O or F."),
        ...homework("40564c86-da22-4435-bc4d-b81f8c15b672", "a6ce01c3-3c0c-48ec-88db-9de79127be49", "fa5432e8-1541-4af5-9f26-3990c4352458", "6dc693ee-06b9-44e9-a842-c31206628875", "7f130e66-ed22-45ce-a600-10b56fe55d20", "0f1ae772-d8ea-44a1-b3f0-7288eeeb63b6", "46deb9cb-4e6e-4471-8b0a-ab3bc6633b82"),
      ],
    },
    {
      title: "Sigma, pi and molecular orbitals",
      goal: "Use overlap and molecular orbitals to get bond order, bond length and magnetism.",
      recall: [
        ask("Count the electrons", r`How many electrons are there in $\text{O}_2$ and in $\text{N}_2$?`, "16 and 14."),
      ],
      basic: [
        ask("Triple bond", r`In $\text{N}\equiv\text{N}$, how many sigma and pi bonds?`, "1 sigma and 2 pi.", undefined, after(overlap)),
        idea("Sigma and pi", undefined, ["Sigma: head-on overlap, formed first.", "Pi: side-by-side overlap of p orbitals.", "Sigma is stronger than pi.", "Every extra bond pulls the atoms closer."], overlap),
        q("2099846d-6275-4756-b664-a55a8e894eb7", after(nitrogen), { trap: "Double bond is the slip: each N has three unpaired 2p electrons, so it makes three bonds." }),
        q("7173acbb-aa75-4788-b4f6-f596a9cccfa0", after(carbonLengths), { faster: "More bonds shorten the bond, so the statement about longer is the false one." }),
        q("4212b35e-bae7-4dc0-810f-3ccf33891a13", after(lengths), { faster: "Bond order 1, 2, 3 for Cl₂, O₂, N₂, and Cl is the biggest atom: length falls in that order." }),
      ],
      build: [
        ask("Bonding or not?", "Two atomic orbitals combine. How many molecular orbitals form?", "Two: one bonding (lower) and one antibonding (higher)."),
        idea("Fill and count", r`\text{Bond order} = \tfrac{1}{2}(N_b - N_a)`, ["Fill from the lowest level.", "Equal levels: one each first, then pair.", "Star means antibonding.", "Count all electrons, including 1s."], levels("O₂", 16)),
        q("97fd6c99-3bac-49f1-a059-4a313cace9c3", { faster: "N₂ is 3, F₂ is 1, H₂ is 1: O₂ is the 2." }),
        q("6bc624b4-8a26-4254-99fc-97d3c5326800", after(levels("F₂", 18)), { trap: "8 and 10 is the pair the wrong way round. Bonding always comes out larger in a stable molecule." }),
        q("3c6f540d-741c-40fb-943d-72f75ecb7eec", { faster: "N₂ is 3. Remove one bonding electron: 2.5." }),
      ],
      exam: [
        ask("Shortcut", "14 electrons give bond order 3. What do 15 and 16 give?", "2.5 and 2.", undefined, after(orderHill)),
        idea("Bond order by electron count", r`\text{BO} = 3 - \tfrac{1}{2}\,|14 - \text{electrons}|`, ["Works for 10 to 18 electrons.", "Unpaired electron: paramagnetic.", "O₂ and NO are paramagnetic."], orderHill),
        q("6acf7173-e8e7-472c-b44d-2861949b46a3", { faster: "14 gives 3, so drop N₂, CO and NO⁺. 18 electrons give 1: O₂²⁻ and F₂." }),
        q("4fc53d5d-894c-4575-a0df-0a02124e1fae", { trap: "Li₂ has 6 electrons, all in pairs: diamagnetic, not paramagnetic." }),
        challenge("069ed358-2648-4744-89d3-0ccada866628", after(levels("N₂", 14)), { trap: "O₂ has more electrons, but the extra two are antibonding. Bonding is 10 in both." }),
      ],
      close: [
        wrong("Whole bond order, so all paired", "O₂ has bond order 2, so it is diamagnetic.", "O₂ has two unpaired π* electrons: paramagnetic.", levels("O₂", 16)),
        recap("First bond sigma, the rest pi.", "Bond order = (bonding − antibonding) ÷ 2.", "Same two atoms: more bond order, shorter and stronger.", "Unpaired electrons: paramagnetic."),
        ...homework("ee4f12b6-1cd8-4d44-b3aa-26fbc9e41ccc", "7f6e3300-625c-441d-8d0f-51f61ac80e69", "464b19ad-372b-45f9-b9f7-cf89cc155549", "8ae48544-e157-432c-8dae-43a7af4a7365", "e1952129-6ff2-4b10-bcd3-f0c288e0ef98", "fea69872-e553-41dc-be44-6d41828292cb", "49cfa2ac-0711-4630-b979-e846ac2de982", "f6a61045-e004-4808-97df-499606ac421a", "a24a82c0-013f-4eca-a440-12f7adb97246"),
      ],
    },
  ]
);
