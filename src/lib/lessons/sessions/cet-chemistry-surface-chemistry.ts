import { energyProfile, isotherm } from "../chemistryFigures";
import { box, circle, columns, figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Point = [number, number];

const dot = (x: number, y: number, fill: number | "orange" | "green" | "blue", step?: number, rad = 9): Shape => circle(x, y, rad, { fill, step });
const path = (at: Point[], look: { ink?: number; step?: number; dashed?: boolean } = {}): Shape => ({ type: "line", at, ...look });
const arrow = (from: Point, to: Point, step?: number, ink = 1): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const at = (t: number): Point => [to[0] - 12 * Math.cos(a + t), to[1] - 12 * Math.sin(a + t)];
  return [line(from, to, { ink, step }), path([at(0.5), to, at(-0.5)], { ink, step })];
};

/** One block of side 2 beside the same block cut into eight of side 1: the surface doubles. */
const cubes = (): FigurePicture => {
  const cube = (x: number, y: number, s: number, step: number): Shape[] => {
    const d = s * 0.35;
    return [
      box(x, y, s, s, { fill: 0, step }),
      poly([[x, y], [x + d, y - d], [x + s + d, y - d], [x + s, y]], { step }),
      poly([[x + s, y], [x + s + d, y - d], [x + s + d, y + s - d], [x + s, y + s]], { step }),
    ];
  };
  return figure(
    "A block of side 2 has surface 24. Cut into eight blocks of side 1 the surface is 48.",
    220,
    cube(70, 60, 100, 1),
    words(120, 196, "area 24", { step: 1 }),
    [0, 1, 2, 3].flatMap((i) => cube(320 + (i % 2) * 80, 44 + Math.floor(i / 2) * 70, 50, 2)),
    words(385, 196, "8 pieces: 48", { bold: true, step: 2 }),
  );
};

/** Water goes into a sponge; dust stays on the table top. */
const spongeDust = (): FigurePicture =>
  figure(
    "Water spread inside a sponge; dust lying only on the top of a table.",
    210,
    box(40, 60, 190, 110, { fill: 1 }),
    [0, 1, 2, 3, 4, 5, 6, 7].map((i) => dot(70 + (i % 4) * 43, 92 + Math.floor(i / 4) * 44, "blue", 1)),
    words(135, 192, "sponge: inside", { step: 1 }),
    box(310, 100, 220, 30),
    line([330, 130], [330, 170]),
    line([510, 130], [510, 170]),
    [0, 1, 2, 3, 4, 5, 6].map((i) => dot(332 + i * 29, 93, "orange", 2, 7)),
    words(420, 192, "dust: on top", { step: 2 }),
  );

/** Charcoal holds whatever gas comes, weakly and in more than one layer. */
const onCharcoal = (): FigurePicture =>
  figure(
    "Charcoal holding several different gases, hydrogen, nitrogen and oxygen, with no bonds and in more than one layer.",
    230,
    box(60, 150, 440, 40, { fill: 1 }),
    words(280, 212, "charcoal"),
    ["H₂", "N₂", "O₂", "H₂", "N₂", "O₂", "H₂", "N₂"].map((g, i) => [circle(90 + i * 54, 127, 22, { fill: 0, step: 1 }), words(90 + i * 54, 127, g, { step: 1 })]).flat(),
    ["O₂", "H₂", "N₂", "O₂", "H₂"].map((g, i) => [circle(144 + i * 68, 78, 22, { fill: 0, step: 2 }), words(144 + i * 68, 78, g, { step: 2 })]).flat(),
    words(280, 28, "any gas, no bonds", { bold: true, step: 2 }),
  );

/** The same solid cold and warm: warming drives gas off. */
const coldWarm = (): FigurePicture =>
  figure(
    "A cold solid holds many gas particles; a warm solid holds few, because the others leave.",
    230,
    box(20, 160, 230, 30),
    [0, 1, 2, 3, 4, 5, 6].flatMap((i) => [dot(42 + i * 31, 148, 0, 1, 11), dot(42 + i * 31, 120, 0, 1, 11)]),
    words(135, 212, "cold: many stick", { step: 1 }),
    box(310, 160, 230, 30, { step: 2 }),
    [340, 433, 495].map((x) => dot(x, 148, 0, 2, 11)),
    [372, 420, 472].flatMap((x) => [dot(x, 50, 0, 2, 11), ...arrow([x, 120], [x, 70], 2)]),
    words(425, 212, "warm: few stick", { step: 2 }),
  );

/** Two different temperatures: the gas's critical one and the one we keep it at. */
const twoTemperatures = (): FigurePicture =>
  figure(
    "Adsorption rises with the critical temperature of the gas, but falls as the solid is warmed.",
    230,
    path([[30, 40], [30, 170], [250, 170]]),
    line([45, 150], [225, 60], { ink: 0, step: 1 }),
    words(40, 24, "x/m", { side: "start" }),
    words(140, 192, "gas with higher Tc", { step: 1 }),
    path([[310, 40], [310, 170], [530, 170]]),
    line([325, 60], [505, 150], { ink: 1, step: 2 }),
    words(320, 24, "x/m", { side: "start" }),
    words(420, 192, "warmer vessel", { step: 2 }),
  );

/** Freundlich's own curve: it keeps rising, more and more slowly. */
const freundlich = (): FigurePicture =>
  figure(
    "Adsorption against pressure by Freundlich's equation: it rises fast at first, then more and more slowly.",
    230,
    line([110, 190], [480, 190]),
    line([110, 190], [110, 20]),
    path(Array.from({ length: 41 }, (_, i): Point => [110 + 340 * (i / 40) ** 2, 190 - 140 * (i / 40) ** 0.8]), { ink: 0, step: 1 }),
    words(125, 20, "x/m", { side: "start" }),
    words(480, 214, "p"),
    words(250, 140, "x/m = k p^(1/n)", { side: "start", bold: true, step: 2 }),
  );

/** One sulphur particle: many S₈ molecules, each a ring of eight atoms. */
const sulphur = (): FigurePicture =>
  figure(
    "One sulphur sol particle made of many S8 molecules, each a ring of eight atoms.",
    240,
    circle(280, 105, 98, { dashed: true }),
    ([[280, 52], [228, 92], [332, 92], [248, 152], [312, 152]] as Point[]).flatMap(([x, y]) => {
      const atoms = Array.from({ length: 8 }, (_, i): Point => [x + 21 * Math.cos((i * Math.PI) / 4), y + 21 * Math.sin((i * Math.PI) / 4)]);
      return [path([...atoms, atoms[0]], { step: 1 }), ...atoms.map(([a, b]) => dot(a, b, "orange", 1, 5))];
    }),
    words(280, 224, "one particle: many S₈", { bold: true, step: 2 }),
  );

/** Two protein sols with opposite charges. */
const proteins = (): FigurePicture =>
  figure(
    "A gelatin sol particle is negative; a haemoglobin sol particle is positive.",
    210,
    circle(150, 90, 55, { fill: 0, step: 1 }),
    words(150, 90, "−", { bold: true, step: 1 }),
    words(150, 180, "gelatin", { step: 1 }),
    circle(410, 90, 55, { fill: 1, step: 2 }),
    words(410, 90, "+", { bold: true, step: 2 }),
    words(410, 180, "haemoglobin", { bold: true, step: 2 }),
  );

/** Salt in water: separate ions among the water. */
const saltWater = (): FigurePicture =>
  figure(
    "Salt in water: sodium and chloride ions spread evenly through the water.",
    240,
    box(130, 50, 320, 140, { fill: 0 }),
    path([[130, 30], [130, 190], [450, 190], [450, 30]]),
    ([[170, 80], [250, 115], [325, 75], [405, 135], [195, 155], [300, 160], [410, 78]] as Point[]).flatMap(([x, y], i) => [circle(x, y, 15, { fill: "orange", step: 1 }), words(x, y, i % 2 ? "−" : "+", { bold: true, step: 1 })]),
    words(290, 214, "salt in water", { bold: true, step: 2 }),
  );

/** Three blocks with particles: on the surface, right through, or both. */
const takeUp = (): FigurePicture => {
  const blocks = (left: number, kind: "on" | "in" | "both", step: number): Shape[] => {
    const on = kind === "in" ? [] : [0, 1, 2, 3, 4].map((i) => dot(left + 14 + i * 28, 58, 0, step));
    const inside = kind === "on" ? [] : [0, 1, 2, 3, 4, 5, 6, 7].map((i) => dot(left + 24 + (i % 4) * 32, 96 + Math.floor(i / 4) * 44, 1, step));
    return [box(left, 70, 140, 100, { step }), ...on, ...inside];
  };
  return figure(
    "Adsorption: particles only on the surface. Absorption: particles spread through the bulk. Sorption: both at once.",
    210,
    blocks(20, "on", 1),
    blocks(210, "in", 2),
    blocks(400, "both", 3),
    words(90, 192, "adsorption", { step: 1 }),
    words(280, 192, "absorption", { step: 2 }),
    words(470, 192, "sorption", { step: 3 }),
  );
};

/** A stick of chalk standing in ink: dye stays on the outside, liquid rises inside. */
const chalk = (): FigurePicture =>
  figure(
    "A stick of chalk in ink. The dye stays on the surface; the liquid soaks into the bulk.",
    230,
    path([[150, 120], [150, 215], [350, 215], [350, 120]]),
    line([150, 170], [350, 170], { ink: 0 }),
    box(220, 20, 60, 180),
    [0, 1, 2, 3].flatMap((i) => [dot(220, 120 + i * 22, 1, 1), dot(280, 120 + i * 22, 1, 1)]),
    [0, 1, 2].flatMap((i) => arrow([250, 190 - i * 38], [250, 165 - i * 38], 2, 0)),
    words(360, 100, "dye on surface", { side: "start", step: 1 }),
    words(360, 50, "liquid inside", { side: "start", step: 2 }),
  );

/** Gas on a solid: many weakly held layers, or one bonded layer. */
const layers = (): FigurePicture => {
  const slab = (left: number): Shape => box(left, 160, 230, 30);
  const row = (left: number, y: number, step: number) => [0, 1, 2, 3, 4, 5, 6].map((i) => dot(left + 22 + i * 31, y, 0, step, 11));
  return figure(
    "Physisorption: weak forces, many layers. Chemisorption: chemical bonds, only one layer.",
    230,
    slab(20),
    row(20, 140, 1),
    row(20, 108, 1),
    row(20, 76, 1),
    words(135, 212, "physisorption"),
    slab(310),
    [0, 1, 2, 3, 4, 5, 6].map((i) => line([332 + i * 31, 160], [332 + i * 31, 140], { ink: 1, step: 2 })),
    row(310, 129, 2),
    words(425, 212, "chemisorption"),
    words(135, 36, "many layers", { step: 1 }),
    words(425, 36, "one layer", { step: 2 }),
  );
};

/** Free gas particles settle on a solid surface and stop roaming. */
const settle = (): FigurePicture =>
  figure(
    "Gas particles roaming freely, then fixed on a surface: disorder falls and heat is given out.",
    230,
    box(20, 20, 220, 150),
    ([[50, 50], [120, 40], [200, 70], [80, 110], [160, 140], [210, 150], [60, 150]] as Point[]).map(([x, y]) => dot(x, y, 0, 1)),
    words(130, 200, "free gas", { step: 1 }),
    arrow([255, 95], [305, 95], 2),
    box(320, 140, 220, 30, { step: 2 }),
    [0, 1, 2, 3, 4, 5, 6].map((i) => dot(340 + i * 30, 129, 0, 2, 11)),
    words(430, 200, "fixed: ΔS < 0", { step: 2 }),
    arrow([430, 105], [430, 55], 3),
    words(430, 36, "heat out: ΔH < 0", { bold: true, step: 3 }),
  );

/** Critical temperatures of four gases, to scale. */
const critical = (): FigurePicture =>
  columns(["H₂", [[33, "33 K"]]], ["N₂", [[126, "126 K"]]], ["O₂", [[154, "154 K"]]], ["SO₂", [[430, "430 K"]]]);

/** Oil (liquid) on a solid nickel surface with hydrogen: two phases. */
const onNickel = (): FigurePicture =>
  figure(
    "Liquid oil and hydrogen meet on solid nickel: the catalyst is in a different phase.",
    230,
    path([[100, 40], [100, 210], [460, 210], [460, 40]]),
    box(102, 70, 356, 138, { fill: 1 }),
    [0, 1, 2, 3, 4, 5, 6, 7].map((i) => box(118 + i * 42, 180, 30, 24, { fill: 0, step: 1 })),
    [0, 1, 2, 3].map((i) => dot(150 + i * 90, 110 + (i % 2) * 30, "green", 2, 8)),
    words(280, 90, "oil (liquid)", { step: 1 }),
    words(280, 25, "H₂ (green)", { step: 2 }),
    words(465, 192, "Ni(s)", { side: "start", step: 1 }),
  );

/** Iron does the work; K₂O beside it makes the iron work better. */
const promoter = (): FigurePicture =>
  figure(
    "An iron surface carries the Haber reaction. Small particles of K2O on it make the iron work better.",
    220,
    box(100, 140, 360, 40, { fill: 0 }),
    words(280, 200, "Fe: catalyst"),
    [0, 1, 2, 3].map((i) => dot(140 + i * 94, 128, "orange", 1, 11)),
    words(280, 68, "K₂O: helper only", { bold: true, step: 1 }),
    [0, 1, 2, 3].flatMap((i) => arrow([140 + i * 94, 88], [140 + i * 94, 114], 2)),
    words(280, 30, "N₂ + H₂", { step: 2 }),
  );

/** One state of matter spread as small bits through another: the medium is drawn too. */
type State = "solid" | "liquid" | "gas";
const spread = (alt: string, bits: State, sea: State): FigurePicture => {
  const at: Point[] = [[175, 75], [250, 115], [325, 70], [395, 135], [200, 150], [300, 160], [420, 72], [150, 112], [350, 108]];
  const medium: Shape[] =
    sea === "solid"
      ? [box(130, 30, 320, 160, { fill: 1 }), ...[0, 1, 2, 3, 4].map((i) => line([130 + i * 64, 190], [130 + i * 64 + 40, 30]))]
      : sea === "liquid"
        ? [box(130, 50, 320, 140, { fill: 0 }), path([[130, 30], [130, 190], [450, 190], [450, 30]])]
        : [box(130, 30, 320, 160, { dashed: true })];
  const bit = ([x, y]: Point): Shape =>
    bits === "solid" ? box(x - 10, y - 10, 20, 20, { fill: "orange", step: 1 }) : bits === "liquid" ? dot(x, y, sea === "liquid" ? "orange" : 0, 1, 13) : circle(x, y, 13, { step: 1 });
  return figure(alt, 240, medium, at.map(bit), words(290, 214, `${bits} in ${sea}`, { bold: true, step: 2 }));
};

/** The common names, each with its two states. */
const names = (): FigurePicture => {
  const list: [string, string][] = [["aerosol", "liquid or solid in gas"], ["emulsion", "liquid in liquid"], ["gel", "liquid in solid"], ["sol", "solid in liquid"], ["foam", "gas in liquid"]];
  return figure(
    "Aerosol is liquid or solid in gas, emulsion is liquid in liquid, gel is liquid in solid, sol is solid in liquid, foam is gas in liquid.",
    240,
    list.flatMap(([name, what], i) => [box(50, 8 + i * 46, 160, 36, { fill: 0, step: i + 1 }), words(130, 26 + i * 46, name, { bold: true, step: i + 1 }), words(240, 26 + i * 46, what, { side: "start", step: i + 1 })]),
  );
};

/** A starch chain beside a bunch of S₈ molecules. */
const twoParticles = (): FigurePicture =>
  figure(
    "One starch particle is a single long chain. One sulphur particle is a bunch of small S₈ molecules.",
    220,
    path([[70, 110], [95, 60], [120, 140], [145, 55], [170, 145], [195, 70], [220, 115]], { ink: 0, step: 1 }),
    [[370, 80], [420, 72], [460, 100], [390, 120], [438, 130], [415, 100]].map(([x, y]) => circle(x, y, 20, { fill: 1, step: 2 })),
    words(145, 196, "starch: one chain", { step: 1 }),
    words(415, 196, "sulphur: many S₈", { step: 2 }),
  );

/** Many small molecules, one giant molecule, or a micelle. */
const classes = (): FigurePicture => {
  const cluster: Shape[] = [[90, 90], [112, 78], [134, 92], [96, 114], [120, 106], [142, 116], [108, 134], [132, 138]].map(([x, y]) => dot(x, y, 0, 1, 11));
  const chain = path([[220, 120], [240, 80], [258, 130], [280, 75], [298, 135], [320, 90], [340, 125]], { ink: 0, step: 2 });
  const micelle: Shape[] = Array.from({ length: 10 }, (_, i) => {
    const t = (i / 10) * 2 * Math.PI;
    const at = (rad: number): Point => [455 + rad * Math.cos(t), 105 + rad * Math.sin(t)];
    return [line(at(8), at(44), { step: 3 }), dot(...at(52), 1, 3, 9)];
  }).flat();
  return figure(
    "Three kinds: a bunch of small molecules, one giant molecule, and a micelle of soap.",
    220,
    cluster,
    chain,
    micelle,
    words(115, 198, "many small", { step: 1 }),
    words(280, 198, "one giant", { step: 2 }),
    words(455, 198, "micelle", { step: 3 }),
  );
};

/** A sol particle that likes water keeps a coat of it; one that does not is bare. */
const coats = (): FigurePicture =>
  figure(
    "A lyophilic particle carries a coat of water, so it is hard to coagulate. A lyophobic particle is bare.",
    220,
    dot(150, 100, 0, 1, 36),
    Array.from({ length: 12 }, (_, i) => {
      const t = (i / 12) * 2 * Math.PI;
      return dot(150 + 56 * Math.cos(t), 100 + 56 * Math.sin(t), 1, 1, 10);
    }),
    dot(410, 100, 0, 2, 36),
    words(150, 200, "lyophilic: coat", { step: 1 }),
    words(410, 200, "lyophobic: bare", { step: 2 }),
  );

/** Drops of one liquid in the other: which is outside decides the type. */
const twoEmulsions = (left = "oil in water", right = "water in oil"): FigurePicture => {
  const drops = (left: number, fill: "orange" | "blue", step: number) =>
    [[50, 60], [110, 50], [170, 70], [80, 115], [145, 125], [195, 130]].map(([x, y]) => dot(left + x - 10, y, fill, step, 20));
  return figure(
    "Oil in water: oil drops in water. Water in oil: water drops in oil.",
    250,
    box(30, 20, 220, 150, { fill: "blue", step: 1 }),
    drops(30, "orange", 1),
    box(310, 20, 220, 150, { fill: "orange", step: 2 }),
    drops(310, "blue", 2),
    words(140, 195, left, { bold: true, step: 1 }),
    words(420, 195, right, { bold: true, step: 2 }),
    words(280, 230, "orange: oil, blue: water"),
  );
};

/** Oil drops in water: ions in the water carry current through it. */
const continuous = (): FigurePicture =>
  figure(
    "Oil drops in water with two electrodes. The water is joined up, so ions move through it and the emulsion conducts.",
    240,
    box(130, 40, 300, 150),
    [[200, 80], [280, 130], [350, 80], [210, 160], [370, 155]].map(([x, y]) => dot(x, y, 1, 1, 20)),
    box(140, 20, 14, 140, { fill: 0 }),
    box(406, 20, 14, 140, { fill: 0 }),
    words(122, 30, "−", { bold: true }),
    words(438, 30, "+", { bold: true }),
    circle(225, 60, 13, { step: 2 }),
    words(225, 60, "−", { bold: true, step: 2 }),
    arrow([243, 60], [330, 60], 2, 2),
    circle(335, 178, 11, { step: 2 }),
    words(335, 178, "+", { bold: true, step: 2 }),
    arrow([319, 178], [240, 178], 2, 2),
    words(280, 218, "ions move in water", { bold: true, step: 2 }),
  );

/** A beam passes a true solution unseen and lights up inside a colloid. */
const tyndall = (): FigurePicture =>
  figure(
    "A light beam: not seen in a true solution, seen as a bright path in a colloid.",
    220,
    box(70, 40, 170, 120),
    box(320, 40, 170, 120),
    line([20, 100], [70, 100], { ink: 1, step: 1 }),
    line([70, 100], [320, 100], { ink: 1, step: 1, dashed: true }),
    box(320, 86, 170, 28, { fill: "orange", step: 2 }),
    [340, 370, 400, 430, 460].map((x) => dot(x, 100, 0, 2, 10)),
    words(155, 192, "true solution", { step: 1 }),
    words(405, 192, "colloid", { bold: true, step: 2 }),
  );

/** One particle knocked this way and that by the molecules around it. */
const brownian = (): FigurePicture => {
  const at: Point[] = [[120, 140], [170, 60], [230, 120], [260, 45], [320, 150], [350, 85], [430, 120], [460, 55]];
  return figure(
    "A colloidal particle moving in a random zig-zag.",
    210,
    at.slice(1).flatMap((p, i) => arrow(at[i], p, i + 1, 0)),
    dot(at[0][0], at[0][1], 1, undefined, 12),
    words(280, 190, "random zig-zag", { bold: true }),
  );
};

/** A cell with two plates: a charged particle goes to the opposite plate. */
const cell = (alt: string, charge: "+" | "−", name = ""): FigurePicture => {
  const toLeft = charge === "+";
  return figure(
    alt,
    230,
    path([[100, 50], [100, 190], [460, 190], [460, 50]]),
    box(120, 30, 16, 140, { fill: 0 }),
    box(424, 30, 16, 140, { fill: 1 }),
    words(128, 16, "−", { bold: true }),
    words(432, 16, "+", { bold: true }),
    [80, 130].flatMap((y) => [circle(280, y, 18, { step: 1 }), words(280, y, charge, { step: 1, bold: true })]),
    [80, 130].flatMap((y) => arrow(toLeft ? [255, y] : [305, y], toLeft ? [160, y] : [400, y], 2)),
    words(280, 216, name || (toLeft ? "goes to the − plate" : "goes to the + plate"), { bold: true, step: 2 }),
  );
};

/** Two kinds of sol side by side, by the sign they carry. */
const signs = (): FigurePicture => {
  const list = (x: number, head: string, names: string[], step: number): Shape[] => [
    words(x, 24, head, { bold: true, step }),
    ...names.map((n, i) => words(x, 70 + i * 34, n, { step })),
    box(x - 120, 44, 240, 160, { step }),
  ];
  return figure(
    "Positive sols: haemoglobin, ferric hydroxide, aluminium hydroxide, methylene blue. Negative sols: arsenious sulphide, clay, gold, starch, gum, gelatin.",
    220,
    list(140, "positive sols", ["haemoglobin", "Fe(OH)₃", "Al(OH)₃", "methylene blue"], 1),
    list(420, "negative sols", ["As₂S₃, CdS", "gold, clay", "starch, gum", "gelatin, eosin"], 2),
  );
};

/** A sol particle and the ions of the opposite sign gathering on it, so that it clumps. */
const coagulate = (sol: "+" | "−", ion: string, n: number): FigurePicture =>
  figure(
    `A ${sol === "+" ? "positive" : "negative"} sol particle: only ions of the opposite charge gather on it and cancel its charge.`,
    240,
    circle(280, 118, 55, { fill: 0 }),
    words(280, 118, `sol ${sol}`, { bold: true }),
    Array.from({ length: n }, (_, i) => {
      const t = (i / n) * 2 * Math.PI - Math.PI / 2;
      const at: Point = [280 + 85 * Math.cos(t), 118 + 85 * Math.sin(t)];
      return [circle(at[0], at[1], 24, { fill: "orange", step: 1 }), words(at[0], at[1], ion, { step: 1 })];
    }).flat(),
    words(30, 103, "charge", { side: "start", step: 2 }),
    words(30, 133, "cancels", { side: "start", step: 2 }),
    words(530, 118, "clumps", { side: "end", bold: true, step: 2 }),
  );

/** The ion of opposite sign is pulled in; the ion of the same sign is pushed away, however big its charge. */
const pick = (sol: "+" | "−", good: string, bad: string): FigurePicture =>
  figure(
    `A ${sol === "+" ? "positive" : "negative"} sol particle pulls in ${good} and pushes away ${bad}.`,
    220,
    circle(280, 100, 55, { fill: 0 }),
    words(280, 100, `sol ${sol}`, { bold: true }),
    words(90, 100, good, { bold: true, step: 1 }),
    arrow([140, 100], [220, 100], 1),
    words(90, 160, "pulled in", { step: 1 }),
    words(410, 100, bad, { bold: true, step: 2 }),
    arrow([488, 100], [540, 100], 2, 0),
    words(440, 160, "pushed away", { step: 2 }),
  );

/** Freundlich in logs, for a solution: the x axis is log C. */
const logLine = (): FigurePicture =>
  figure(
    "log x/m against log C is a straight line with slope 1/n and intercept log k.",
    230,
    line([130, 190], [470, 190]),
    line([130, 190], [130, 20]),
    line([130, 150], [420, 60], { ink: 0, step: 1 }),
    words(145, 20, "log (x/m)", { side: "start" }),
    words(440, 214, "log C"),
    words(120, 150, "log k", { side: "end", step: 1 }),
    words(300, 150, "slope = 1/n", { side: "start", bold: true, step: 2 }),
  );

/** The size of the opposite charge, drawn to scale. */
const anionLadder = (): FigurePicture =>
  columns(["NO₃⁻", [[1, "1"]]], ["SO₄²⁻", [[2, "2"]]], ["PO₄³⁻", [[3, "3"]]], ["[Fe(CN)₆]⁴⁻", [[4, "4"]]]);
const cationLadder = (): FigurePicture => columns(["Na⁺", [[1, "+1"]]], ["Ba²⁺", [[2, "+2"]]], ["Al³⁺", [[3, "+3"]]]);

/** Ways to break a sol, against simply adding more water. */
const dilute = (): FigurePicture =>
  figure(
    "Adding more water only spreads the particles further apart. They do not clump.",
    230,
    box(40, 60, 180, 110),
    [[75, 95], [130, 85], [185, 105], [90, 145], [165, 140]].map(([x, y]) => dot(x, y, 0, 1, 11)),
    arrow([245, 115], [310, 115], 2),
    words(277, 88, "water", { step: 2 }),
    box(330, 30, 200, 140, { step: 2 }),
    [[360, 55], [495, 62], [420, 100], [365, 145], [500, 140]].map(([x, y]) => dot(x, y, 0, 2, 11)),
    words(430, 200, "still apart", { bold: true, step: 2 }),
  );

/** Dialysis: ions leave through the membrane, colloid particles stay. */
const dialysis = (): FigurePicture =>
  figure(
    "A bag of membrane in flowing water: small ions pass out, colloid particles stay inside.",
    230,
    path([[200, 30], [200, 170], [360, 170], [360, 30]], { dashed: true }),
    [[235, 70], [320, 75], [270, 120], [325, 140], [230, 140]].map(([x, y]) => dot(x, y, 0, undefined, 16)),
    [[270, 60], [300, 110], [240, 105]].map(([x, y]) => dot(x, y, 1, 1, 7)),
    [[200, 105], [360, 105]].flatMap(([x, y], i) => arrow([x + (i ? -10 : 10), y], [x + (i ? 90 : -90), y], 2)),
    words(280, 200, "ions out, sol stays", { bold: true, step: 2 }),
  );

/** Which process does which job. */
const jobs = (): FigurePicture =>
  figure(
    "Peptization makes a sol from a precipitate. Dialysis cleans it. Electrophoresis coagulates it at an electrode.",
    230,
    box(20, 60, 140, 60, { step: 1 }),
    words(90, 90, "precipitate", { step: 1 }),
    arrow([165, 90], [210, 90], 1),
    box(215, 60, 130, 60, { step: 1 }),
    words(280, 90, "sol", { step: 1 }),
    words(185, 40, "peptization", { step: 1 }),
    arrow([350, 90], [395, 90], 2),
    box(400, 60, 140, 60, { step: 2 }),
    words(470, 90, "clean sol", { step: 2 }),
    words(380, 40, "dialysis", { step: 2 }),
    words(280, 170, "soap: emulsification", { step: 3 }),
    words(280, 205, "field: electrophoresis", { step: 3 }),
  );

export const CET_CHEMISTRY_SURFACE_CHEMISTRY = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Surface Chemistry", slug: "cet-chemistry-surface-chemistry" },
  [
    {
      title: "Adsorption and catalysis",
      goal: "Tell surface from bulk, physical from chemical adsorption, and name the catalyst of a process.",
      recall: [
        ask("Cut the block", "A block of side 2 is cut into 8 blocks of side 1. What happens to the total surface area?", "It doubles, from 24 to 48.", "One block: $6 \\times 2^2 = 24$. Eight blocks: $8 \\times 6 = 48$.", after(cubes())),
      ],
      basic: [
        ask("On or in?", "Water soaks into a sponge. Dust sits on a table top. Which one is only on the surface?", "The dust. Staying only on the surface is adsorption.", undefined, after(spongeDust())),
        idea("Surface, bulk, both", undefined, ["Adsorption: collects on the surface only.", "Absorption: spread evenly through the bulk.", "Sorption: both at the same time.", "Desorption: removing it, so the sites are free again."], takeUp()),
        q("23bedcd3-a8f5-4cd3-b235-93fad643597e", after(chalk()), { trap: "Charcoal in methylene blue is plain adsorption: nothing soaks into the bulk." }),
        idea("Weak hold or bond?", undefined, ["Physisorption: van der Waals forces, any gas, many layers.", "Chemisorption: chemical bonds, specific, one layer.", "Physisorption is reversible and gives out little heat.", "Charcoal holds all gases: physisorption."], layers()),
        q("07212e6f-ca4b-448a-a083-00651ba8c7bb", after(onCharcoal()), { faster: "Three options name a pair that bonds (O₂ and W, H₂ and Ni, N₂ and Fe). Only “all gases” is not specific." }),
      ],
      build: [
        ask("Warm it up", "In physical adsorption heat is given out. If we warm the solid, will more gas stick or less?", "Less. Heat drives the gas off again.", undefined, after(isotherm("physical"))),
        q("ff7576d8-48bc-434e-a1c2-7a50c52c03eb", after(coldWarm()), { faster: "Heat out means cold is best. More surface and stronger forces would both help, so those options are reversed." }),
        q("4e8d1f5b-5511-4346-8368-17a9ba366d50", after(settle()), { trap: "Gas stuck on a surface is more ordered. So ΔS is negative, and only a large negative ΔH keeps ΔG negative." }),
        idea("Which gas sticks most?", r`\frac{x}{m} \uparrow \text{ as } T_c \uparrow`, ["Easy to liquefy means a high critical temperature.", "High critical temperature means more adsorption.", "SO₂, Cl₂ and NH₃ are high. H₂ is very low."], columns(["H₂", [[33, "33 K"]]], ["CH₄", [[190, "190 K"]]], ["CO₂", [[304, "304 K"]]], ["NH₃", [[405, "405 K"]]])),
        q("a9239c41-c699-45c1-a2cf-dab2262a953d", after(critical())),
        q("8ed86f97-5224-4ffb-ba34-fb22aa3e1d1f", after(freundlich()), { trap: "It is x/m on the left, and the power is the fraction 1/n. Options with m/x or power n are swapped." }),
      ],
      exam: [
        idea("Catalyst, promoter, inhibitor", undefined, ["Same phase: homogeneous. Different phase: heterogeneous.", "Promoter: makes the catalyst work better.", "Inhibitor: slows the reaction.", "Haber: Fe, with Mo to help it. Oil: Ni."], energyProfile(75, -40, { catalyst: 45 })),
        q("ee82af13-e766-45bb-a1a5-d18592f559df", after(onNickel()), { faster: "Look for a solid catalyst with liquid or gas reactants. Only Ni(s) does that." }),
        q("e2f12aef-bafc-438f-b2d6-b4d2008798dc", after(promoter()), { trap: "K₂O looks like the catalyst, but iron does the job. K₂O only helps iron." }),
        challenge("2635dac7-c711-4928-80bf-2791f70011dd", after(logLine()), { faster: "Take logs of x/m = kC^(1/n). The number in front of log C is the slope." }),
      ],
      close: [
        wrong("Critical temperature or temperature?", "Higher temperature means more adsorption.", "Higher CRITICAL temperature of the gas means more. Warming the solid means less physisorption.", twoTemperatures()),
        recap("Surface only: adsorption. Both: sorption.", "Physisorption is weak, many layers, falls on heating.", "High critical temperature: sticks more.", "x/m = k p^(1/n); log plot slope is 1/n."),
        ...homework("74ce338c-ebb8-41a9-b4c2-57c1517ef4dd", "8315b7ee-6d40-4c59-9664-60984e0cb555", "bfba6765-c193-4276-961c-2ffa60a2f5d2", "b40cc2fd-27a9-4b2a-b587-f1e39a27e92d", "a2c47656-af1b-4604-877b-389ca83f7fd5", "740a0992-30fb-40e1-ad9e-3966557589b7", "cbe1aebb-f2c5-480e-9a2d-a3ea8736188b", "517cd9da-a946-4048-bbbb-02e7ba8d5922", "82c173f6-952f-4c83-aca8-e8c751d84abd"),
      ],
    },
    {
      title: "Colloids: what is in what",
      goal: "Name the type of colloid, its phase and medium, and tell the emulsion types apart.",
      recall: [
        ask("Bits in a medium", "In salt water, which is spread and which does the spreading?", "Salt is spread in water. Water is the medium.", undefined, after(saltWater())),
      ],
      basic: [
        ask("Smoke", "Smoke is tiny bits of carbon in air. Which state is spread, and in which?", "Solid spread in a gas: an aerosol.", undefined, after(spread("Smoke: carbon bits in air.", "solid", "gas"))),
        idea("Names to learn", undefined, ["Aerosol: liquid or solid in gas (fog, smoke).", "Emulsion: liquid in liquid (milk, hair cream).", "Gel: liquid in solid (cheese, butter, jelly).", "Sol: solid in liquid. Foam: gas in liquid."], names()),
        q("0979fd43-2dd0-4800-8997-7c41cff836f0", after(spread("Water drops spread in air.", "liquid", "gas"))),
        q("f918c02a-05c9-4bd6-819e-af0657a1d885", after(spread("Liquid held in small pockets inside a solid.", "liquid", "solid")), { trap: "Row 3 turns the right pair round. In cheese the water is trapped, so liquid is spread and solid is the medium." }),
        q("78314389-6b08-45cb-889f-eeff5e86947d", { faster: "Three of the four are soft solids. Milk flows: it is an emulsion." }),
      ],
      build: [
        ask("One big or many small?", "Think of one particle in a starch sol and one in a sulphur sol. Which is a single molecule?", "Starch. Its one molecule is already big enough. A sulphur particle is many S₈ molecules together.", undefined, after(twoParticles())),
        idea("Three kinds of colloid", undefined, ["Multimolecular: many small ones together (S₈, gold).", "Macromolecular: one giant molecule (starch, protein, nylon).", "Associated: micelles of soap or detergent."], classes()),
        q("668d1748-c5dc-4732-9dad-4f17cc2dfff9", after(sulphur())),
        q("b6a70819-4d6c-438c-b753-9ab2091e1410", { trap: "Protein, polythene and nylon are big molecules. Soap is small; it only clumps into a micelle." }),
        idea("Loves or hates the medium", undefined, ["Lyophilic: loves the medium, reversible, stable.", "Lyophobic: hates it, irreversible, easy to coagulate.", "Lyophilic needs a LARGE amount of electrolyte to coagulate."], coats()),
        q("59b9cc12-8a54-41fd-bdaf-ccd1e1e7f422", { faster: "A coat of solvent protects it, so a very small amount cannot coagulate it." }),
      ],
      exam: [
        idea("Two emulsions", undefined, ["Oil in water: water is outside (milk, vanishing cream).", "Water in oil: oil is outside (butter).", "The outer liquid mixes with more of itself and decides conductivity."], twoEmulsions()),
        q("1b6452c7-7ff3-4ed3-8994-17abfe3bddd4", { faster: "Butter is greasy outside, so oil is outside." }),
        q("7a1cef56-ca52-4b2e-9cd8-c2df54537973", after(continuous()), { trap: "Water is the outer liquid, so it carries ions. An electrolyte does raise the conducting power." }),
        challenge("f4ab1044-247f-4b25-affd-ae5907e21621", { trap: "Household and liquid detergents and toothpaste use anionic ones. Conditioner is the cationic one." }),
      ],
      close: [
        wrong("Butter in the wrong list", "Butter is an oil in water emulsion, like milk.", "Butter is water in oil. It is also called a gel.", twoEmulsions("milk: oil in water", "butter: water in oil")),
        recap("Gel: liquid in solid. Foam: gas in liquid.", "S₈ many small; starch one giant; soap micelle.", "Lyophilic needs lots of electrolyte.", "Milk: oil in water. Butter: water in oil."),
        ...homework("42a9e6ac-ac01-485c-a637-59367f7122f3", "4771744f-1f89-4d35-9cb3-38068298c7c1", "20808130-ea3d-4895-af2b-fddfb0279705", "cf67dfda-19a8-463f-9189-b35052f5b42b", "5ccabd28-e26d-422f-9e1c-3f3b1b18203c", "4665c630-3ab7-4fd6-9af0-a8585db98dca", "fbcbece6-90f9-4356-aafa-7dbd2c4ffc43", "09391488-9383-43f5-9351-e984f999868b", "37266b81-db90-40cf-9498-43307f302665"),
      ],
    },
    {
      title: "Colloids: how they behave",
      goal: "Name the property, know the charge on a sol, and pick the best coagulating ion.",
      recall: [
        ask("Opposites", "A negative particle sits between a + plate and a − plate. Which way does it go?", "To the + plate.", undefined, after(cell("A negative particle between two plates.", "−"))),
      ],
      basic: [
        ask("Beam in a room", "A torch beam is seen in smoke but not in clean air. Why?", "The small particles scatter the light.", undefined, after(tyndall())),
        idea("Three behaviours", undefined, ["Tyndall effect: particles scatter light.", "Brownian motion: random zig-zag movement.", "Electrophoresis: movement to an electrode in a field."], brownian()),
        q("e5e69a37-6f36-42d2-b940-376996719215"),
        q("59b6a4ff-b6c8-41bf-9500-56edd4b566ad", after(cell("A charged sol particle moving to the opposite electrode.", "+")), { trap: "Electroosmosis moves the liquid, with the particles held back by a membrane. Here the particles move." }),
        q("98bd15aa-5626-4e0a-9d9e-cdb4416a7641", { faster: "Brownian means random (III) and Tyndall means light (IV). Only one option has both." }),
      ],
      build: [
        ask("Which sign?", "Gelatin sol is negative. Is every protein sol negative?", "No. Haemoglobin is a positive sol.", undefined, after(proteins())),
        idea("Charge on a sol", undefined, ["Positive: haemoglobin, Fe(OH)₃, Al(OH)₃, methylene blue.", "Negative: As₂S₃, clay, gold, starch, gum, gelatin."], signs()),
        q("a42de343-920f-4c54-94df-64bcbd295e5c", { trap: "Gelatin is a protein too, but it is negative. The positive one is haemoglobin." }),
        idea("Hardy-Schulze rule", r`\text{opposite charge} \uparrow \;\Rightarrow\; \text{power} \uparrow`, ["Only the ion of opposite sign coagulates.", "Bigger charge means much more power.", "Negative sol: Al³⁺ > Ba²⁺ > Na⁺."], cationLadder()),
        q("8c1feffb-fb05-4f74-81e3-48385cc963e3", after(coagulate("−", "Al³⁺", 3)), { faster: "As₂S₃ is negative, so pick the biggest plus charge." }),
        q("9533f054-0a16-4ca3-8ed7-a30650a8eb7e", after(anionLadder()), { trap: "Every option has K⁺. Compare only the anions: the weakest is the one with charge 1." }),
      ],
      exam: [
        q("bfa962c7-cec2-46c9-b616-229657f991e7", after(pick("−", "Al³⁺", "[Fe(CN)₆]⁴⁻")), { trap: "[Fe(CN)₆]⁴⁻ has the biggest number, but it is negative. It does nothing to a negative sol." }),
        idea("Making, cleaning, breaking", undefined, ["Peptization: a precipitate becomes a sol.", "Dialysis: ions leave through a membrane.", "Coagulate: electrolyte, field, boiling or an opposite sol."], jobs()),
        q("c86bfb6e-29b6-45b8-9f3a-829c060a460b", after(dilute())),
        challenge("e9ebf3d3-785f-4d59-995c-bf3a1531993d", after(dialysis()), { faster: "Dialysis purifies (D) and emulsification cleans (A). Only one option has both I with D and III with A." }),
      ],
      close: [
        wrong("Biggest charge, wrong sign", "Take the ion with the largest charge, whatever its sign.", "First find the sign of the sol. Then take the largest OPPOSITE charge.", pick("+", "PO₄³⁻", "Al³⁺")),
        recap("Light: Tyndall. Zig-zag: Brownian. Field: electrophoresis.", "Haemoglobin is positive; As₂S₃ is negative.", "Opposite charge, as large as possible.", "Dialysis cleans; peptization makes."),
        ...homework("94cecd42-010e-43b4-91af-45812e1dd30d", "ec32f02e-993d-4b04-8bd7-07e3578f681e", "37c502bd-d70e-4501-af11-ad69851e2351", "b0bd1eb8-a9c8-4f1d-b4d2-df5bf23c4329", "3b2f30be-374f-4f87-befb-a5d21f3dad28", "8991a375-b950-4938-a9b0-100f6e607ace", "a24499ae-0a14-4e69-ac7c-97d17c58346c", "de7728f2-d64e-4999-b5f4-5b30b50df6d5", "595a41e6-be22-4892-9d6b-b63f8b62ccf4"),
      ],
    },
  ]
);
