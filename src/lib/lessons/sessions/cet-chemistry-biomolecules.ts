import { circle, figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

/* Pictures of this chapter's own: sugar chains and rings, amino acids, proteins, fats, bases and DNA. */

type P = [number, number];
const box = (x: number, y: number, w: number, h: number, look: { fill?: number; step?: number; dashed?: boolean; away?: P } = {}): Shape =>
  poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], look);
const path = (at: P[], look: { ink?: number; step?: number; dashed?: boolean } = {}): Shape[] => at.slice(1).map((p, i) => line(at[i], p, look));
/** A line that stops at the edges of the two circles it joins, so it never crosses a letter. */
const gap = (a: P, b: P, by: number, look: { ink?: number; step?: number } = {}): Shape => {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [dx, dy] = [((b[0] - a[0]) * by) / long, ((b[1] - a[1]) * by) / long];
  return line([a[0] + dx, a[1] + dy], [b[0] - dx, b[1] - dy], look);
};
const around = (x: number, y: number, r: number, n: number, first = -90): P[] =>
  Array.from({ length: n }, (_, i) => {
    const a = ((first + (i * 360) / n) * Math.PI) / 180;
    return [x + r * Math.cos(a), y + r * Math.sin(a)] as P;
  });
const arrow = (from: P, to: P, look: { step?: number; ink?: number } = {}): Shape[] => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const back = (turn: number): P => [to[0] - 14 * Math.cos(a + turn), to[1] - 14 * Math.sin(a + turn)];
  return [line(from, to, look), line(back(0.45), to, look), line(back(-0.45), to, look)];
};

/** An open chain of carbons, numbered, with the group on each one. The marked carbons light up in turn. */
function chain(groups: string[], marked: number[], says: string) {
  const wide = 540 / groups.length;
  const at = (i: number) => 10 + wide * (i + 0.5);
  return figure(
    `An open chain of ${groups.length} carbons: ${groups.join(", ")}. ${says}`,
    170,
    groups.slice(1).map((_, i) => line([at(i) + 20, 50], [at(i + 1) - 20, 50])),
    groups.flatMap((g, i): Shape[] => {
      const k = marked.indexOf(i + 1);
      return [
        circle(at(i), 50, 20, k < 0 ? {} : { fill: 0, step: k + 1 }),
        words(at(i), 50, `${i + 1}`, { bold: true }),
        words(at(i), 96, g),
      ];
    }),
    words(280, 146, says, { bold: true, step: Math.max(1, marked.length) }),
  );
}
const GLUCOSE = ["CHO", "CHOH", "CHOH", "CHOH", "CHOH", "CH₂OH"];
const FRUCTOSE = ["CH₂OH", "C=O", "CHOH", "CHOH", "CHOH", "CH₂OH"];

/** Glucose in a box, one arrow for each reagent, and what comes out. */
function reactions(rows: [reagent: string, product: string][]) {
  const high = 60;
  const middle = (rows.length * high) / 2 + 6;
  return figure(
    `Reactions of glucose: ${rows.map(([r, p]) => `${r} gives ${p}`).join(", ")}.`,
    rows.length * high + 16,
    box(4, middle - 24, 104, 48, { fill: 2 }),
    words(56, middle, "glucose", { bold: true }),
    rows.flatMap(([reagent, product], i): Shape[] => {
      const y = i * high + 40;
      const step = i + 1;
      return [line([108, middle], [140, y], { step }), ...arrow([140, y], [330, y], { step }), words(232, y - 16, reagent, { step }), words(342, y, product, { side: "start", bold: true, step })];
    }),
  );
}

/** The six membered ring of glucose: C-5's oxygen closes onto C-1. */
function pyranose(says: string) {
  const [c5, o, c1, c2, c3, c4]: P[] = [[170, 70], [300, 70], [360, 130], [300, 190], [170, 190], [110, 130]];
  return figure(
    `The ring of glucose: carbons 1 to 5 and one oxygen. ${says}`,
    258,
    path([c1, c2, c3, c4, c5, o]),
    line(o, c1, { ink: 1, step: 1 }),
    line(c5, [170, 34]),
    words(170, 18, "CH₂OH (C-6)"),
    words(300, 52, "O", { bold: true }),
    circle(c1[0], c1[1], 14, { fill: 0, step: 2 }),
    words(384, 130, "C-1", { side: "start", bold: true }),
    words(320, 204, "C-2", { side: "start" }),
    words(150, 204, "C-3", { side: "end" }),
    words(90, 130, "C-4", { side: "end" }),
    words(146, 66, "C-5", { side: "end", bold: true }),
    words(280, 240, says, { bold: true, step: 2 }),
  );
}

/** The two forms of the glucose ring: the OH on C-1 below or above. */
function anomers() {
  const ring = (x: number, up: boolean, step: number): Shape[] => {
    const [c5, o, c1, c2, c3, c4]: P[] = [[x - 40, 90], [x + 30, 90], [x + 84, 130], [x + 30, 170], [x - 40, 170], [x - 80, 130]];
    return [
      ...path([c5, o, c1, c2, c3, c4, c5], { step }),
      line(c5, [c5[0], 52], { step }),
      words(c5[0], 34, "CH₂OH", { step }),
      words(o[0], 70, "O", { bold: true, step }),
      words(c1[0] + 12, 130, "C-1", { side: "start", step }),
      line(c1, [c1[0], up ? 82 : 178], { step, ink: 1 }),
      words(c1[0], up ? 64 : 196, "OH", { bold: true, step }),
      words(x - 6, 232, up ? "β: OH up" : "α: OH down", { bold: true, step }),
    ];
  };
  return figure("The two ring forms of glucose: on C-1 the OH is down in α and up in β.", 252, ring(130, false, 1), ring(400, true, 2));
}

/** Sugar units as beads: G glucose, F fructose, Ga galactose. */
function units(...rows: [name: string, beads: string[]][]) {
  return figure(
    `Sugar units: ${rows.map(([n, b]) => `${n} is ${b.join(" + ")}`).join(", ")}. G glucose, F fructose, Ga galactose.`,
    rows.length * 62 + 36,
    rows.flatMap(([name, beads], r): Shape[] => {
      const y = r * 62 + 34;
      const step = r + 1;
      return [
        words(6, y, name, { side: "start", bold: true, step }),
        ...beads.flatMap((b, i): Shape[] => {
          const x = 230 + i * 84;
          return [poly(around(x, y, 28, 6, 0), { fill: b === "G" ? 0 : b === "F" ? 1 : 2, step }), words(x, y, b, { bold: true, step }), ...(i ? [line([x - 56, y], [x - 28, y], { step })] : [])];
        }),
      ];
    }),
    words(280, rows.length * 62 + 16, "G glucose, F fructose, Ga galactose"),
  );
}

/** Two sugar rings and the link between them. */
function linked(left: string, right: string, from: string, to: string, name: string, says: string) {
  return figure(
    `${left} joined to ${right} through ${from} and ${to}: ${name.replace(/ link$/, "")} link. ${says}`,
    200,
    poly(around(110, 90, 72, 6, 0), { fill: 0 }),
    poly(around(450, 90, 72, 6, 0), { fill: 1 }),
    words(110, 90, left, { bold: true }),
    words(450, 90, right, { bold: true }),
    line([182, 90], [260, 90], { ink: 1, step: 1 }),
    line([300, 90], [378, 90], { ink: 1, step: 1 }),
    words(280, 90, "O", { bold: true, step: 1 }),
    words(212, 66, from, { step: 1 }),
    words(348, 66, to, { step: 1 }),
    words(280, 34, name, { bold: true, step: 2 }),
    words(280, 184, says, { step: 2 }),
  );
}

/** A piece of a polysaccharide: straight, branched, or turned over on every second unit. */
function polymer(kind: "straight" | "branched" | "bushy" | "cellulose", says: string) {
  const at = (i: number): P => [50 + i * 92, kind === "cellulose" ? 140 + (i % 2 ? -22 : 0) : 140];
  const hex = (p: P, step: number) => poly(around(p[0], p[1], 28, 6, 0), { fill: kind === "cellulose" ? 1 : 0, step });
  return figure(
    `A chain of glucose units. ${says}`,
    220,
    Array.from({ length: 6 }, (_, i) => hex(at(i), Math.min(i + 1, 6))),
    Array.from({ length: 5 }, (_, i) => line([at(i)[0] + 28, at(i)[1]], [at(i + 1)[0] - 28, at(i + 1)[1]], { step: i + 2 })),
    kind === "branched"
      ? [
          hex([326, 44], 7),
          hex([418, 44], 7),
          line([234, 115], [306, 62], { ink: 1, step: 7 }),
          line([354, 44], [390, 44], { step: 7 }),
          words(238, 70, "1,6", { side: "end", bold: true, step: 7 }),
        ]
      : kind === "bushy"
        ? [0, 3].flatMap((from): Shape[] => {
            const x = at(from)[0];
            return [
              hex([x + 92, 44], 7),
              hex([x + 184, 44], 7),
              line([x, 115], [x + 72, 62], { ink: 1, step: 7 }),
              line([x + 120, 44], [x + 156, 44], { step: 7 }),
              words(x + 4, 70, "1,6", { side: "end", bold: true, step: 7 }),
            ];
          })
        : [],
    words(280, 202, says, { bold: true, step: 2 }),
  );
}

/** One amino acid: the common part across, the side chain hanging below. */
function amino(r: string, says = "side chain R", charged = false) {
  const [n, cooh] = charged ? ["H₃N⁺", "COO⁻"] : ["H₂N", "COOH"];
  return figure(
    `An amino acid: ${n}, CH and ${cooh}, with the side chain ${r} on the middle carbon.`,
    208,
    words(110, 50, n, { bold: true }),
    words(280, 50, "CH", { bold: true }),
    words(450, 50, cooh, { bold: true }),
    line([148, 50], [254, 50]),
    line([308, 50], [404, 50]),
    line([280, 68], [280, 108]),
    box(140, 110, 280, 48, { fill: 0, step: 1 }),
    words(280, 134, r, { bold: true, step: 1 }),
    words(280, 188, says, { step: 1 }),
  );
}

/** The acid's proton walks across to the amino group. */
function zwitterion() {
  return figure(
    "Glycine: the proton leaves COOH and joins NH₂, leaving a positive end and a negative end in one molecule.",
    210,
    words(280, 26, "H₂N − CH₂ − COOH", { bold: true }),
    arrow([360, 48], [200, 48], { step: 1, ink: 1 }),
    words(280, 76, "H⁺ moves across", { step: 1 }),
    arrow([280, 94], [280, 128], { step: 2 }),
    box(100, 136, 120, 44, { fill: 0, step: 2 }),
    box(340, 136, 120, 44, { fill: 1, step: 2 }),
    words(160, 158, "H₃N⁺", { bold: true, step: 2 }),
    words(280, 158, "− CH₂ −", { bold: true, step: 2 }),
    words(400, 158, "COO⁻", { bold: true, step: 2 }),
    words(280, 196, "zwitterion: net charge zero", { step: 2 }),
  );
}

/** Names sorted into boxes, one box at a time. */
function sorted(...cols: [head: string, items: string[]][]) {
  const wide = 552 / cols.length;
  const most = Math.max(...cols.map(([, items]) => items.length));
  return figure(
    cols.map(([h, items]) => `${h}: ${items.join(", ")}.`).join(" "),
    60 + most * 34,
    cols.flatMap(([head, items], c): Shape[] => {
      const x = 4 + wide * c;
      const step = c + 1;
      return [
        box(x + 3, 6, wide - 6, 38, { fill: c, step }),
        box(x + 3, 44, wide - 6, most * 34 + 10, { step }),
        words(x + wide / 2, 25, head, { bold: true, step }),
        ...items.map((it, i) => words(x + wide / 2, 66 + i * 34, it, { step })),
      ];
    }),
  );
}

/** n amino acids in a row, and the bonds between them counted. */
function beads(names: string[]) {
  const wide = 552 / names.length;
  const at = (i: number) => 4 + wide * (i + 0.5);
  return figure(
    `${names.length} amino acids in a row, joined by ${names.length - 1} peptide bond${names.length > 2 ? "s" : ""}.`,
    150,
    names.map((n, i) => [circle(at(i), 66, 34, { fill: 0 }), words(at(i), 66, n, { bold: true })]).flat(),
    names.slice(1).flatMap((_, i): Shape[] => [line([at(i) + 34, 66], [at(i + 1) - 34, 66], { ink: 1, step: i + 1 }), ...(names.includes("…") ? [] : [words(at(i) + wide / 2, 20, `${i + 1}`, { bold: true, step: i + 1 })])]),
    words(280, 132, names.includes("…") ? "n units, n − 1 bonds" : `${names.length} units, ${names.length - 1} bond${names.length > 2 ? "s" : ""}`, { bold: true, step: names.length - 1 }),
  );
}

const wave = (x0: number, x1: number, y: number, tall: number, turn: number, shift: number): P[] =>
  Array.from({ length: 41 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / 40;
    return [x, y + tall * Math.sin(((x - x0) / turn) * 2 * Math.PI + shift)] as P;
  });

/** Rope against ball. */
function twoShapes(left = "keratin, myosin", right = "insulin, albumin") {
  const ball: P[] = Array.from({ length: 80 }, (_, i) => {
    const t = (i / 79) * 2 * Math.PI;
    return [420 + 52 * Math.cos(3 * t), 88 + 52 * Math.sin(4 * t)] as P;
  });
  return figure(
    `Two protein shapes: long rope like strands are fibrous (${left}), a folded ball is globular (${right}).`,
    224,
    path(wave(20, 260, 88, 24, 120, 0), { ink: 0, step: 1 }),
    path(wave(20, 260, 88, 24, 120, 2.1), { ink: 0, step: 1 }),
    path(wave(20, 260, 88, 24, 120, 4.2), { ink: 0, step: 1 }),
    words(140, 172, "fibrous", { bold: true, step: 1 }),
    words(140, 204, left, { step: 1 }),
    circle(420, 88, 72, { step: 2 }),
    path(ball, { ink: 1, step: 2 }),
    words(420, 180, "globular", { bold: true, step: 2 }),
    words(420, 208, right, { step: 2 }),
  );
}

/** The α helix: 3.6 residues to a turn. */
function helix() {
  const turn = 180;
  const y = (x: number) => 100 - 50 * Math.cos(((x - 40) / turn) * 2 * Math.PI);
  return figure(
    "An α helix: a coil with 3.6 amino acid residues in each turn.",
    214,
    path(wave(40, 520, 100, 50, turn, -Math.PI / 2), { ink: 0 }),
    Array.from({ length: 10 }, (_, i) => circle(40 + (i * turn) / 3.6, y(40 + (i * turn) / 3.6), 10, { fill: 1, step: 1 + Math.floor(i / 3.6) })),
    line([40, 174], [220, 174], { step: 1 }),
    line([40, 164], [40, 184], { step: 1 }),
    line([220, 164], [220, 184], { step: 1 }),
    words(40, 200, "one turn = 3.6 residues", { side: "start", bold: true, step: 1 }),
  );
}

/** A folded chain opens out; the order of the beads stays. */
function denature() {
  const folded: P[] = [[60, 60], [100, 40], [134, 66], [100, 90], [66, 118], [112, 138], [148, 112]];
  const open: P[] = folded.map((_, i) => [260 + i * 46, 90]);
  return figure(
    "Denaturation: a folded protein opens into a loose chain. The order of amino acids does not change.",
    214,
    folded.slice(1).map((p, i) => gap(folded[i], p, 15, { ink: 0 })),
    folded.map(([x, y], i) => [circle(x, y, 15, { fill: i % 3 }), words(x, y, "ABCDEFG"[i])]).flat(),
    arrow([175, 90], [232, 90], { step: 1 }),
    words(203, 60, "heat", { step: 1 }),
    open.slice(1).map((p, i) => gap(open[i], p, 15, { ink: 0, step: 2 })),
    open.map(([x, y], i) => [circle(x, y, 15, { fill: i % 3, step: 2 }), words(x, y, "ABCDEFG"[i], { step: 2 })]).flat(),
    words(100, 180, "folded", { bold: true }),
    words(398, 150, "unfolded, same order", { bold: true, step: 2 }),
  );
}

/** A substrate drops into its own slot, and comes out as two pieces. */
function lockKey(enzyme: string, substrate: string, products: string) {
  return figure(
    `${enzyme} holds ${substrate} in a slot that fits only it, and breaks it into ${products}.`,
    224,
    poly([[30, 90], [110, 90], [140, 140], [170, 110], [200, 90], [280, 90], [280, 180], [30, 180]], { fill: 0 }),
    words(155, 162, enzyme, { bold: true }),
    poly([[110, 90], [200, 90], [170, 110], [140, 140]], { fill: 1, step: 1, away: [0, -60] }),
    words(155, 24, substrate, { bold: true, step: 1 }),
    arrow([295, 130], [355, 130], { step: 2 }),
    poly([[380, 110], [420, 110], [430, 160]], { fill: 1, step: 2 }),
    poly([[470, 110], [520, 110], [470, 160]], { fill: 2, step: 2 }),
    words(450, 194, products, { bold: true, step: 2 }),
  );
}

/** Glycerol holding three long tails; one water cuts each ester link. */
function fat() {
  return figure(
    "A fat: glycerol holds three fatty acid chains by three ester links. One water cuts each link.",
    224,
    box(20, 30, 110, 162, { fill: 2 }),
    words(75, 111, "glycerol", { bold: true }),
    [50, 111, 172].flatMap((y, i): Shape[] => [
      line([130, y], [200, y], { ink: 1 }),
      ...path(Array.from({ length: 11 }, (_, k) => [200 + k * 26, y + (k % 2 ? -14 : 0)] as P)),
      words(165, y - 20, "H₂O", { bold: true, step: i + 1 }),
    ]),
    words(360, 210, "3 ester links, 3 water", { step: 3 }),
  );
}

/** An eighteen carbon acid, carbon 1 on the right, with its double bonds. */
function acid18(doubles: number[], name: string) {
  const at = (n: number): P => [530 - (n - 1) * 30, n % 2 ? 90 : 60];
  return figure(
    `${name}: a chain of 18 carbons with ${doubles.length} double bonds, starting at carbons ${doubles.join(", ")}.`,
    190,
    path(Array.from({ length: 18 }, (_, i) => at(i + 1))),
    doubles.flatMap((n, i): Shape[] => {
      const [a, b] = [at(n), at(n + 1)];
      return [line([a[0], a[1] + 9], [b[0], b[1] + 9], { ink: 1, step: i + 1 }), words((a[0] + b[0]) / 2, 128, `${n}`, { bold: true, step: i + 1 })];
    }),
    words(550, 36, "COOH (C-1)", { side: "end" }),
    words(20, 36, "CH₃", { side: "start" }),
    words(280, 168, name, { bold: true, step: doubles.length }),
  );
}

/* Rings of the bases. Vertices of the six ring: C-6 at the top, then N-1, C-2, N-3, C-4, C-5. */
const SIX = (x: number, y: number) => around(x, y, 44, 6, -90);
const ORDER = [6, 5, 4, 3, 2, 1];
type Base = { name: string; purine?: boolean; on: [carbon: number, group: string][] };
const U: Base = { name: "uracil", on: [[2, "=O"], [4, "=O"]] };
const T: Base = { name: "thymine", on: [[2, "=O"], [4, "=O"], [5, "CH₃"]] };
const C: Base = { name: "cytosine", on: [[2, "=O"], [4, "NH₂"]] };
const A: Base = { name: "adenine", purine: true, on: [[6, "NH₂"]] };
const G: Base = { name: "guanine", purine: true, on: [[6, "=O"], [2, "NH₂"]] };

function ringOf(x: number, y: number, base: Base, step: number, numbered = false): Shape[] {
  const six = SIX(x, y);
  const where = (n: number) => six[ORDER.indexOf(n)];
  const five: P[] = base.purine ? [where(5), [x + 78, y - 38], [x + 104, y], [x + 78, y + 38], where(4)] : [];
  const atom = (p: P, says: string, isN: boolean): Shape[] => [circle(p[0], p[1], 14, isN ? { fill: 0, step } : { fill: "white", step }), words(p[0], p[1], says, { bold: isN, step })];
  const shapes: Shape[] = [...path([...six, six[0]], { step }), ...(base.purine ? path(five, { step }) : [])];
  for (const n of ORDER) {
    const isN = n === 1 || n === 3;
    shapes.push(...atom(where(n), numbered ? `${n}` : isN ? "N" : "C", isN));
  }
  if (base.purine) {
    shapes.push(...atom(five[1], numbered ? "7" : "N", true), ...atom(five[2], numbered ? "8" : "C", false), ...atom(five[3], numbered ? "9" : "N", true));
  }
  for (const [n, group] of base.on) {
    const p = where(n);
    const [dx, dy] = [(p[0] - x) / 44, (p[1] - y) / 44];
    shapes.push(line([p[0] + dx * 15, p[1] + dy * 15], [p[0] + dx * 28, p[1] + dy * 28], { step }));
    shapes.push(words(p[0] + dx * 34, p[1] + dy * 46, group.replace("=", ""), { bold: true, step }));
    if (group.startsWith("=")) shapes.push(line([p[0] + dx * 15 + dy * 6, p[1] + dy * 15 - dx * 6], [p[0] + dx * 28 + dy * 6, p[1] + dy * 28 - dx * 6], { step }));
  }
  return shapes;
}
/** Bases side by side, nitrogens shaded. */
function bases(...list: Base[]) {
  const wide = 560 / list.length;
  return figure(
    `The rings of ${list.map((b) => `${b.name}${b.on.length ? ` with ${b.on.map(([n, g]) => `${g} on C-${n}`).join(" and ")}` : ""}`).join(", ")}.`,
    286,
    words(280, 272, "ring bonds shown single, H atoms left out"),
    list.flatMap((b, i): Shape[] => {
      const x = wide * (i + 0.5) - (b.purine ? 30 : 0);
      return [...ringOf(x, 120, b, i + 1), words(wide * (i + 0.5), 240, b.name, { bold: true, step: i + 1 })];
    }),
  );
}
/** The two kinds of ring with their places numbered, nitrogens shaded. */
function numbered() {
  return figure(
    "The pyrimidine ring has nitrogen at places 1 and 3. The purine ring has nitrogen at places 1, 3, 7 and 9.",
    230,
    ringOf(110, 96, { name: "", on: [] }, 1, true),
    words(110, 190, "pyrimidine", { bold: true, step: 1 }),
    words(110, 218, "N at 1, 3", { step: 1 }),
    ringOf(330, 96, { name: "", purine: true, on: [] }, 2, true),
    words(380, 190, "purine", { bold: true, step: 2 }),
    words(380, 218, "N at 1, 3, 7, 9", { step: 2 }),
  );
}

/** The sugar ring with its carbons, and what hangs on them. */
function nucleotide(o: { base?: string; phosphate?: boolean; deoxy?: boolean; says: string }) {
  const [oxygen, c1, c2, c3, c4]: P[] = [[280, 50], [350, 100], [324, 166], [236, 166], [210, 100]];
  const c5: P = [180, 50];
  return figure(
    `A sugar ring numbered 1' to 5'. ${o.says}`,
    244,
    path([oxygen, c1, c2, c3, c4, oxygen]),
    line(c4, c5),
    words(280, 32, "O", { bold: true }),
    words(338, 104, "1′", { side: "end", bold: true }),
    words(312, 150, "2′", { side: "end", bold: true }),
    words(248, 150, "3′", { side: "start", bold: true }),
    words(222, 104, "4′", { side: "start", bold: true }),
    words(192, 42, "5′", { side: "start", bold: true }),
    line(c2, [324, 188]),
    line(c3, [236, 188]),
    // A free sugar keeps its OH on C-1′; in a nucleoside the base takes that place.
    o.base ? [] : [line(c1, [392, 100]), words(398, 100, "OH", { side: "start", step: 1 })],
    words(236, 204, "OH", { step: 1 }),
    words(324, 204, o.deoxy ? "H" : "OH", { bold: true, step: 1 }),
    o.base ? [line(c1, [410, 74], { step: 2, ink: 0 }), box(410, 50, 140, 48, { fill: 1, step: 2 }), words(480, 74, o.base, { bold: true, step: 2 })] : [],
    o.phosphate
      ? [line(c5, [112, 50], { step: 3, ink: 1 }), circle(82, 50, 30, { fill: 2, step: 3 }), words(82, 50, "P", { bold: true, step: 3 })]
      : [line(c5, [132, 50]), words(126, 50, "OH", { side: "end", step: 1 })],
    words(280, 232, o.says, { bold: true, step: 2 }),
  );
}

/** One strand: sugar and phosphate in turn, the bases hanging. */
function strand() {
  const xs = [40, 136, 232, 328, 424, 520];
  return figure(
    "One strand of DNA: phosphate, sugar, phosphate, sugar along the backbone, with a base on each sugar.",
    210,
    xs.slice(1).map((x, i) => line([xs[i] + 22, 60], [x - 22, 60], { ink: 0 })),
    xs.flatMap((x, i): Shape[] =>
      i % 2
        ? [poly(around(x, 60, 28, 5), { fill: 2, step: 2 }), words(x, 62, "S", { bold: true, step: 2 }), line([x, 84], [x, 122], { step: 3 }), box(x - 30, 122, 60, 40, { fill: 1, step: 3 }), words(x, 142, "base", { step: 3 })]
        : [circle(x, 60, 22, { fill: 0, step: 1 }), words(x, 60, "P", { bold: true, step: 1 })],
    ),
    words(40, 18, "5′ end", { bold: true }),
    words(520, 18, "3′ end", { bold: true }),
    words(280, 192, "backbone: phosphate, sugar, phosphate", { step: 2 }),
  );
}

const PAIR: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
/** Two strands running opposite ways, the partner of each base below it. */
function ladder(top: string) {
  const letters = [...top];
  const wide = 420 / letters.length;
  const at = (i: number) => 70 + wide * (i + 0.5);
  return figure(
    `Two strands of DNA: ${top} above, ${letters.map((l) => PAIR[l]).join("")} below, running the opposite way. A pairs with T by 2 hydrogen bonds, G with C by 3.`,
    224,
    line([70, 30], [490, 30], { ink: 0 }),
    line([70, 194], [490, 194], { ink: 1, step: 1 }),
    words(34, 30, "5′", { bold: true }),
    words(526, 30, "3′", { bold: true }),
    words(34, 194, "3′", { bold: true, step: 1 }),
    words(526, 194, "5′", { bold: true, step: 1 }),
    letters.flatMap((l, i): Shape[] => {
      const x = at(i);
      const bonds = l === "G" || l === "C" ? [-9, 0, 9] : [-6, 6];
      return [
        box(x - 20, 40, 40, 44, { fill: 0 }),
        words(x, 62, l, { bold: true }),
        ...bonds.map((d) => line([x + d, 90], [x + d, 134], { dashed: true, step: 1 })),
        box(x - 20, 140, 40, 44, { fill: 1, step: 1 }),
        words(x, 162, PAIR[l], { bold: true, step: 1 }),
      ];
    }),
  );
}

/** Glycylalanine with the peptide bond boxed. */
function peptideBond() {
  return figure(
    "Glycylalanine: the CO-NH group in the middle is the peptide bond that joins the two amino acids.",
    150,
    words(98, 60, "H₂N − CH₂", { bold: true }),
    line([164, 60], [196, 60]),
    box(200, 36, 120, 48, { fill: 0, step: 1 }),
    words(260, 60, "CO − NH", { bold: true, step: 1 }),
    line([324, 60], [346, 60]),
    words(450, 60, "CH(CH₃) − COOH", { bold: true }),
    words(260, 122, "peptide bond", { bold: true, step: 1 }),
  );
}

/** The four levels of protein structure, one under the other. */
function levels() {
  const rows = ["1 primary: order of amino acids", "2 secondary: helix or sheet", "3 tertiary: the whole fold", "4 quaternary: several chains"];
  return figure(
    `Four levels of protein structure: ${rows.join("; ")}.`,
    206,
    rows.flatMap((row, i): Shape[] => [box(50, 8 + i * 50, 460, 40, { fill: i % 3, step: i + 1 }), words(280, 28 + i * 50, row, { bold: true, step: i + 1 })]),
  );
}

/** MHT-CET Biomolecules. From /notes/mht-cet-chemistry/biomolecules and the past questions. */
export const CET_CHEMISTRY_BIOMOLECULES = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Biomolecules", slug: "cet-chemistry-biomolecules" },
  [
    {
      title: "Glucose and fructose",
      goal: "Read the chain and the ring of the two sugars, and say what each reaction of glucose proves.",
      recall: [
        ask("Which group?", "What is the group $\\text{CHO}$ called? And $\\text{C=O}$ inside a chain?", "CHO is an aldehyde. C=O inside a chain is a ketone.", undefined, after(sorted(["aldehyde", ["−CHO", "end of chain"]], ["ketone", ["C=O", "inside chain"]]))),
        ask("Four different groups", "What do we call a carbon with four different groups on it?", "A chiral carbon.", undefined, after(figure("A carbon with four different groups, H, OH, CHO and CH₂OH.", 210, line([280, 81], [280, 44]), line([280, 129], [280, 166]), line([256, 105], [180, 105]), line([304, 105], [380, 105]), circle(280, 105, 24, { fill: 0, step: 1 }), words(280, 105, "C", { bold: true }), words(280, 26, "CHO"), words(280, 190, "CH₂OH"), words(160, 105, "H", { side: "end" }), words(400, 105, "OH", { side: "start" })))),
      ],
      basic: [
        ask("Count the chiral ones", "Open chain glucose: $\\text{CHO}\\,(\\text{CHOH})_4\\,\\text{CH}_2\\text{OH}$. How many carbons are chiral?", "Four: C-2, C-3, C-4 and C-5.", "C-1 has a double bond to O. C-6 has two H atoms.", after(chain(GLUCOSE, [2, 3, 4, 5], "glucose: 4 chiral carbons"))),
        idea("Two sugars, one formula", "\\text{C}_6\\text{H}_{12}\\text{O}_6", ["Glucose: aldehyde at C-1, an aldohexose.", "Fructose: ketone at C-2, a ketohexose.", "Fructose is also called laevulose.", "Both are reducing sugars."], chain(FRUCTOSE, [2], "fructose: ketone at C-2")),
        q("7a7cf2ca-7646-4bbe-aea6-c648f0604084", after(sorted(["aldo (CHO)", ["glucose: 6 C", "ribose: 5 C"]], ["keto (C=O)", ["fructose: 6 C"]])), { faster: "Aldo = CHO, hexose = 6 carbons. Only glucose has both." }),
        q("f8e0f322-58b2-433d-9f87-3fe582f782a9", after(chain(FRUCTOSE, [3, 4, 5], "fructose: 3 chiral carbons")), { trap: "C-2 of fructose carries =O, so it is not chiral. Saying 4 for both misses this." }),
        q("b5a2ab96-9d6a-4cc4-b23e-1381f9085dbd", after(chain(GLUCOSE, [1], "CHO at C-1: aldohexose")), { trap: "Three chiral carbons belongs to fructose. Glucose has four, and closes as a hemiacetal." }),
      ],
      build: [
        ask("Only one end changes", "Bromine water is a mild oxidiser. Which end of glucose does it change?", "The CHO end. It becomes COOH: gluconic acid.", undefined, after(chain(["COOH", "CHOH", "CHOH", "CHOH", "CHOH", "CH₂OH"], [1], "gluconic acid"))),
        idea("What each reagent proves", undefined, ["$\\text{Br}_2$ water: gluconic acid, so an aldehyde group.", "$\\text{NH}_2\\text{OH}$: an oxime, so a carbonyl group.", "Acetic anhydride: pentaacetate, so five OH.", "Long heating with HI: n-hexane, so six C in a line."], reactions([["Br₂ water", "gluconic acid"], ["NH₂OH", "oxime"], ["(CH₃CO)₂O", "pentaacetate"], ["HI, heat", "n-hexane"], ["HNO₃", "saccharic acid"]])),
        q("0e0efeab-6f64-4728-93b7-1000bdf76510", after(reactions([["Br₂ water", "gluconic acid"]])), { trap: "Five OH groups are shown by acetic anhydride, not by bromine water." }),
        q("0a691609-80e4-4478-a489-080fd65b950d", after(reactions([["(CH₃CO)₂O", "5 ester groups"]])), { faster: "Counting OH groups means acetylation: think of acetic anhydride." }),
      ],
      exam: [
        ask("Close the ring", "The OH on C-5 reaches the CHO on C-1. How many atoms are in the ring?", "Six: five carbons and one oxygen.", "C-1 to C-5 and the oxygen of C-5.", after(pyranose("6 atoms: pyranose"))),
        idea("The ring form", undefined, ["C-1 and C-5 close the ring through oxygen.", "Glucose ring is a hemiacetal, six membered.", "C-1 is the anomeric carbon: α and β forms.", "Fructose ring: five membered, a hemiketal."], pyranose("C-1 is anomeric")),
        q("4ab4f827-620b-418c-9761-dbe652658855", after(chain(GLUCOSE, [1, 5], "the OH on C-5 closes onto C-1")), { trap: "C-1 and C-4 is the link between two units, as in maltose. Inside one ring it is C-1 and C-5." }),
        q("95ad37d5-6476-4fea-88c1-96f63d711058", after(sorted(["glucose", ["CHO", "hemiacetal"]], ["fructose", ["C=O", "hemiketal"]])), { faster: "Fructose is a ketone, so its ring is a hemiketal. The “hemiacetal” line is the wrong one." }),
        challenge("e70ca38c-33c4-45d7-b95e-20318667b6aa", after(anomers()), { trap: "Oxime, silver mirror and pentaacetate all fit the open chain. Only α and β do not." }),
      ],
      close: [
        wrong("Fructose ring", "Fructose closes as a hemiacetal.", "Fructose has a ketone, so its ring is a hemiketal. Glucose gives the hemiacetal.", sorted(["aldehyde", ["hemiacetal", "glucose"]], ["ketone", ["hemiketal", "fructose"]])),
        recap("Glucose: aldohexose, 4 chiral carbons.", "Fructose: ketohexose, 3 chiral carbons.", "Br₂ water: CHO. Acetic anhydride: 5 OH. HI: straight chain.", "Ring: C-1 to C-5, α and β forms."),
        ...homework("e77df31e-9473-462a-bdc4-025b8c006491", "34d34dc7-653c-4226-a8a2-ce9125b8a744", "a826d940-cf8d-4a8c-b211-d3eac30aa13d", "e927a39f-b5d7-48cf-a2c8-df8958ad5826", "516e2033-dcad-4f7f-bbec-1cdb36134d0f", "faa1f12f-f7e9-48a8-be5f-de48fc573435", "2aea88e9-5191-4ca2-bc88-e06788637ba2"),
      ],
    },
    {
      title: "Links between sugar units",
      goal: "Count the units in a sugar, name what hydrolysis gives, and name each glycosidic link.",
      recall: [
        ask("Which carbon?", "In the glucose ring, which carbon is anomeric?", "C-1.", undefined, after(pyranose("C-1 is anomeric"))),
        ask("Join two", "Two $\\text{C}_6\\text{H}_{12}\\text{O}_6$ units join and lose one water. What is the formula?", "$\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$.", undefined, after(linked("glucose", "glucose", "C-1", "C-4", "glycosidic link", "one H₂O is lost"))),
      ],
      basic: [
        ask("How many units?", "Maltose on hydrolysis gives two glucose. What kind of saccharide is it?", "A disaccharide.", undefined, after(units(["maltose", ["G", "G"]]))),
        idea("Count the units", undefined, ["Mono: glucose, fructose, ribose.", "Di: sucrose, lactose, maltose.", "Tri: raffinose. Tetra: stachyose.", "Poly: starch, glycogen, cellulose."], units(["sucrose", ["G", "F"]], ["lactose", ["Ga", "G"]], ["maltose", ["G", "G"]], ["raffinose", ["Ga", "G", "F"]], ["stachyose", ["Ga", "Ga", "G", "F"]])),
        q("9cabcf85-fd40-4251-b969-399ef7c6fbd2", after(units(["cane sugar", ["G", "F"]], ["raffinose", ["Ga", "G", "F"]])), { faster: "Cane sugar is sucrose. The odd one is the sugar with three units." }),
        q("561172d6-bd72-42b6-aee9-f045f0249edd", after(units(["sucrose", ["G", "F"]])), { trap: "“Two glucose units” is what maltose gives, not sucrose." }),
      ],
      build: [
        ask("Both ends tied", "In sucrose, C-1 of glucose joins C-2 of fructose. Is any free CHO or C=O left?", "No. So sucrose does not reduce Tollens or Fehling.", undefined, after(linked("glucose", "fructose", "C-1", "C-2", "α,β-1,2", "non reducing"))),
        idea("Three disaccharides", undefined, ["Maltose: α-glucose + α-glucose, α-1,4.", "Lactose: β-galactose + glucose, β-1,4.", "Sucrose: α-glucose C-1 to β-fructose C-2.", "Only sucrose is non reducing."], linked("galactose", "glucose", "C-1", "C-4", "β-1,4", "lactose, milk sugar")),
        q("5c8c796c-2a46-4986-88ef-5db7ebaa836d", after(linked("α-glucose", "β-fructose", "C-1", "C-2", "α,β-1,2", "sucrose")), { faster: "Sucrose is α-glucose with β-fructose, joined at their anomeric carbons: C-1 and C-2." }),
        q("2fac5c97-27f8-48a2-877d-b873f9c45866", after(units(["lactose", ["Ga", "G"]], ["maltose", ["G", "G"]], ["sucrose", ["G", "F"]])), { faster: "Of these four, only sucrose has both anomeric carbons tied up in the link." }),
        q("a9408a13-eb39-401f-aa8b-9859af84c321", after(units(["sucrose", ["G", "F"]], ["maltose", ["G", "G"]])), { trap: "Lactose gives one glucose and one galactose: no more glucose than sucrose." }),
      ],
      exam: [
        idea("Long chains of glucose", undefined, ["Amylose: straight, α-1,4 only.", "Amylopectin and glycogen: α-1,4 chain, α-1,6 branches.", "Glycogen is the animal store, in liver and muscle.", "Cellulose: plant cell walls, β-1,4."], polymer("branched", "α-1,4 chain, α-1,6 branch")),
        q("51b262a1-4e20-4454-b485-c52ac5372cd8", after(sorted(["amylopectin chain", ["α-1,4"]], ["its branches", ["α-1,6"]])), { trap: "β-1,4 with α-1,6 looks half right. β-1,4 is the link of cellulose. Starch is all α." }),
        q("b56c1611-845b-45b8-bff3-866e81349e89", after(polymer("bushy", "glycogen: many branches")), { faster: "Stored in animals means glycogen: both links are α." }),
        challenge("1c860f7e-62b4-43da-ba66-9f49f4712fea", after(units(["stachyose", ["Ga", "Ga", "G", "F"]])), { faster: "Four units in all (2 + 1 + 1), so it is the tetrasaccharide." }),
      ],
      close: [
        wrong("Amylose with branches", "Amylose has α-1,4 and α-1,6 links.", "Amylose is straight: α-1,4 only. The branched part of starch is amylopectin.", polymer("straight", "amylose: α-1,4 only")),
        recap("Sucrose G + F. Lactose Ga + G. Maltose G + G.", "Raffinose 3 units, stachyose 4.", "Starch and glycogen α, cellulose β.", "Sucrose is non reducing."),
        ...homework("17eb11b7-acc7-46f5-b789-1b90623b7eaa", "d118905b-b537-4f26-9b36-ad9d12af1f62", "d3093671-7556-4d67-850f-38db5d9a612f", "dc9abd35-8c03-49bf-a060-d043bbdbdfc4", "2aa72975-dc4c-47ea-b7d5-629642b25b0a", "f344dbeb-ff9e-4d38-8d08-4369642b4016"),
      ],
    },
    {
      title: "Amino acids",
      goal: "Name an amino acid from its side chain, sort it as acidic, basic or neutral, and write its zwitterion.",
      recall: [
        ask("Two groups", "Which two groups does every amino acid carry?", "An amino group and a carboxyl group.", undefined, after(amino("R", "only R is different"))),
        ask("Acid or base?", "Which of $\\text{COOH}$ and $\\text{NH}_2$ gives away a proton?", "COOH gives it. NH₂ takes it.", undefined, after(sorted(["COOH", ["gives H⁺", "acid"]], ["NH₂", ["takes H⁺", "base"]]))),
      ],
      basic: [
        ask("The smallest one", "If R is just H, is the middle carbon chiral?", "No. It has two H atoms. This is glycine.", undefined, after(amino("H", "glycine: not chiral"))),
        idea("Read the side chain", undefined, ["Glycine: H. Alanine: CH₃.", "Serine: CH₂OH. Cysteine: CH₂SH. Methionine has S too.", "Proline: its side chain also holds the N.", "Histidine has a ring with two N."], sorted(["plain", ["Gly: H", "Ala: CH₃", "Val: CH(CH₃)₂"]], ["O or S", ["Ser: OH", "Cys: SH", "Met: S"]], ["special", ["Pro: ring", "His: ring", "Asn: amide"]])),
        q("04542f17-fc43-4e20-a152-047a03700dd8", after(sorted(["glycine", ["R = H", "two H on C", "not chiral"]], ["alanine", ["R = CH₃", "four groups", "chiral"]])), { faster: "“No chiral carbon” among amino acids is always glycine." }),
        q("3269cfe3-d80f-4f74-a0b7-df1aa72bac43", after(amino("CH₃", "alanine")), { trap: "Valine and leucine also end in CH₃, but their side chains are bigger." }),
        q("d32bd19b-2566-4c23-8971-9b01f55427ec", after(amino("HO−CH₂−", "serine")), { faster: "Serine is the one with a plain CH₂OH. CHOH with CH₃ is threonine." }),
      ],
      build: [
        ask("One more COOH", "The side chain carries one more COOH. Is the amino acid acidic, basic or neutral?", "Acidic.", undefined, after(amino("CH₂COOH", "aspartic acid: acidic"))),
        idea("Three classes", undefined, ["Acidic: only Asp and Glu.", "Basic: Lys, Arg and His.", "All the rest are neutral, also Asn and Gln.", "Asn and Gln are amides, not acids."], sorted(["acidic", ["Asp", "Glu"]], ["basic", ["Lys", "Arg", "His"]], ["neutral", ["Gly, Ala", "Asn, Gln", "Trp, Pro"]])),
        q("7b840ede-3b6c-467c-a2a2-fc21fef66912", after(sorted(["acidic", ["Glu: COOH"]], ["neutral", ["Gln: CONH₂", "Gly"]], ["basic", ["Arg"]])), { trap: "Gln looks like Glu, but it is the amide, so it is neutral." }),
        q("66fe99e1-84b4-4fd8-88c4-1b35aef3ecbd", after(sorted(["basic", ["Lys", "Arg", "His"]], ["neutral", ["Proline"]])), { trap: "A ring with N can look basic, as in histidine. Proline is still neutral." }),
        q("a14eb12d-851e-4203-9a9b-882e0c5a1849", after(sorted(["neutral", ["Trp"]], ["basic", ["Arg", "Lys"]], ["acidic", ["Glu"]])), { faster: "Strike out Asp, Glu, Lys, Arg and His. What is left is neutral." }),
      ],
      exam: [
        idea("Essential, and zwitterion", undefined, ["Essential: the body cannot make it. Take it in food.", "Examples: His, Trp, Phe.", "Not essential: Gly, Ala, Tyr, Gln.", "Amino acids exist as zwitterions: $\\text{H}_3\\text{N}^+\\text{CH}_2\\text{COO}^-$."], zwitterion()),
        q("ec8d82c0-cc73-41ec-bcbd-e4f009ba64de", after(sorted(["essential", ["His", "Trp", "Phe"]], ["made by us", ["Glu", "Pro", "Cys"]])), { faster: "Keep His, Trp and Phe as essential. Only one of them is in these options." }),
        q("6ba62b18-16f7-4c2b-8adc-21b6a28ff379", after(sorted(["zwitterion", ["NH₃⁺ and COO⁻", "net charge 0"]], ["one charge only", ["NH₃⁺ with COOH", "NH₂ with COO⁻"]])), { trap: "A zwitterion has both charges. A form with only one charge is not it." }),
        challenge("a9b6acc1-fa04-401d-9935-1669138ab905", after(amino("CH₂CONH₂", "asparagine, Asn")), { trap: "Glu has CH₂CH₂COOH: an acid, not an amide." }),
      ],
      close: [
        wrong("Amides read as acids", "Asn and Gln are acidic amino acids.", "They carry CONH₂, not COOH. Only Asp and Glu are acidic.", sorted(["acid", ["Asp", "Glu"]], ["its amide", ["Asn", "Gln"]])),
        recap("Glycine: R = H, not chiral.", "Acidic: Asp, Glu. Basic: Lys, Arg, His.", "Essential ones come from food.", "Zwitterion: NH₃⁺ and COO⁻ together."),
        ...homework("8c4ec622-8f28-48cf-820d-d6861291b3dc", "14079211-ff38-4947-be2e-6235bd77fe96", "6e37b1ee-c819-4b0e-a7b2-cc4f00b0aa4b", "d00328fc-0ccc-4ad7-a178-7d5b65dae74b", "e10fcc6d-a43a-4ed5-921f-7d1035a793c4", "e664499f-da4a-4edf-99b8-b28996622331"),
      ],
    },
    {
      title: "Proteins, enzymes and fats",
      goal: "Use the levels of protein structure, sort globular and fibrous, and answer the enzyme and fat questions.",
      recall: [
        ask("The joining bond", "Which group links two amino acids in a protein?", "The peptide bond, $\\text{CO-NH}$.", undefined, after(peptideBond())),
        ask("Name the size", "What do we call a peptide of two amino acids?", "A dipeptide, like glycylalanine.", undefined, after(beads(["Gly", "Ala"]))),
      ],
      basic: [
        ask("Count the bonds", "Five amino acids are joined in a line. How many peptide bonds?", "Four.", "n units need n − 1 bonds.", after(beads(["1", "2", "3", "4", "5"]))),
        idea("Four levels", undefined, ["Primary: the order of amino acids.", "Secondary: α-helix or β-sheet, held by H bonds.", "Tertiary: the whole fold. Quaternary: several chains.", "Haemoglobin has four chains."], levels()),
        q("73a8b920-f60d-450a-82b0-aa5b39364323", after(beads(["1", "2", "3", "…", "n"])), { faster: "Units are always one more than bonds." }),
        q("6d9dc17d-fd8d-4db2-a4fe-7a40ed1cf485", after(helix())),
        q("a22d0bdb-cd31-4f2f-99d9-15b6eb19b77b", after(denature()), { faster: "Heat breaks weak bonds only. Peptide bonds, and so the order, remain." }),
      ],
      build: [
        ask("Rope or ball?", "Hair is a long tough fibre. Egg white mixes with water. Which is the fibrous protein?", "Hair: keratin. Egg albumin is globular.", undefined, after(twoShapes("keratin", "egg albumin"))),
        idea("Fibrous and globular", undefined, ["Fibrous: long, not soluble in water.", "Fibrous: keratin, myosin, collagen, fibroin.", "Globular: ball shaped, soluble in water.", "Globular: insulin, albumins, legumelin, haemoglobin."], twoShapes()),
        q("12d9cf25-e20f-4c16-addf-860858f73a77", after(sorted(["fibrous", ["myosin: muscle"]], ["globular", ["legumelin: pulses", "serum albumin: blood", "insulin: hormone"]])), { faster: "In this type, look for myosin or keratin." }),
        q("b0e615d9-9c22-4e25-9597-26d9f99a3637", after(sorted(["fibrous", ["keratin: hair, nails"]], ["globular", ["serum albumin", "egg albumin", "insulin"]])), { trap: "Insulin is a hormone, but its shape is still a ball: globular." }),
        q("22294cfb-270f-4bca-a92d-afe5962f4b2b", after(sorted(["globular", ["serum albumin", "insulin", "legumelin"]], ["fibrous", ["myosin"]])), { faster: "B is false (myosin) and C is false (insulin). Only “A and D” has neither." }),
      ],
      exam: [
        idea("Enzymes, fats, vitamin C", undefined, ["Enzymes are specific: one enzyme, one job.", "Invertase: sucrose. Amylase in saliva: starch.", "Fat: glycerol and three fatty acids. Linolenic has 3 C=C.", "Vitamin C (ascorbic acid): citrus fruits."], fat()),
        q("07aea23a-0cdc-4eea-9bb9-3798a583ed0b", after(lockKey("invertase", "sucrose", "glucose + fructose")), { trap: "Amylose is part of starch, not an enzyme. Amylase is the enzyme." }),
        q("c5095896-0039-405b-b555-878b4d33e30f", after(acid18([9, 12, 15], "linolenic acid: 3 C=C")), { trap: "Linoleic acid has two double bonds. Linolenic has three." }),
        challenge("48fa0134-f5b7-4a6c-8fe0-8a9484edc549", after(acid18([9, 12, 15], "last C=C: 3rd from CH₃")), { faster: "Acids ending in “anoic” have no double bond, so here only the “trienoic” one can be omega-3." }),
      ],
      close: [
        wrong("Insulin as fibrous", "Insulin is a fibrous protein.", "Insulin, albumins and legumelin are globular. Myosin and keratin are fibrous."),
        recap("n amino acids, n − 1 peptide bonds.", "α-helix: 3.6 residues a turn.", "Fibrous: keratin, myosin.", "Linolenic acid: 3 double bonds."),
        ...homework("46baf90c-99e6-4ec4-853b-398725b10205", "e47fe818-9e21-4eb9-a812-7d1c71aeef45", "dbce4746-a633-4ec3-b662-fb9b0d800cad", "a8749a0d-0c6d-4c38-89ba-9e44d25262e3", "3da6f11f-70da-4601-9815-1ab5b818fb61", "5cfd3441-b388-4fd6-bf58-09cba5d2ac18"),
      ],
    },
    {
      title: "Nucleic acids",
      goal: "Build a nucleotide, know the five bases, and read the two strands of DNA.",
      recall: [
        ask("How many carbons?", "Ribose is a pentose. How many carbons?", "Five.", undefined, after(nucleotide({ says: "ribose: 5 carbons" }))),
        ask("Two nucleic acids", "Which two kinds of nucleic acid does a cell have? Which one stores the genetic message?", "DNA and RNA. DNA stores the message.", undefined, after(ladder("ATGC"))),
      ],
      basic: [
        ask("Take one O away", "Deoxyribose is ribose with one O missing. At which carbon is it missing?", "At C-2′. It has H there, not OH.", undefined, after(nucleotide({ deoxy: true, says: "2-deoxyribose" }))),
        idea("Sugar, base, phosphate", undefined, ["Base sits on C-1′ of the sugar.", "Sugar + base = nucleoside.", "Nucleoside + phosphate on C-5′ = nucleotide.", "RNA has ribose, DNA has 2-deoxyribose."], nucleotide({ base: "base", phosphate: true, says: "a nucleotide" })),
        q("c471d5c1-e7c7-4a0f-88e6-369a50274765", after(nucleotide({ deoxy: true, says: "no O at C-2′" })), { faster: "The name says it: 2-deoxyribose." }),
        q("77cb3c3f-a72b-439b-828c-a932731ab826", after(nucleotide({ base: "base", says: "OH on 2′, 3′ and 5′" })), { trap: "Free ribose has 4 OH. The one on C-1′ is used up by the base." }),
        q("ed38efe2-094b-49dd-b3ac-96e15fd93f0b", after(numbered()), { trap: "A pyrimidine joins through N-1. A purine joins through N-9." }),
      ],
      build: [
        ask("One ring or two?", "Adenine and guanine are purines. How many rings does a purine have?", "Two, joined side by side. A pyrimidine has one.", undefined, after(bases(A, G))),
        idea("The five bases", undefined, ["Purines, two rings: A and G.", "Pyrimidines, one ring: C, T and U.", "DNA has T. RNA has U in its place.", "Purine N at 1, 3, 7, 9. Pyrimidine N at 1, 3."], bases(C, T, U)),
        q("146e2053-1489-48f8-8568-09a7cbc4d408", after(bases(G)), { faster: "“Pure As Gold”: A and G are the purines." }),
        q("6bd2c9cb-1ed2-435d-bdde-123abf212d71", after(bases(U)), { faster: "Pyrimidine ring has 2 N. Uracil has no NH₂, and two =O." }),
        q("e9343420-5775-4163-8a6b-3b7ed06fa033", after(bases(T, C)), { trap: "Cytosine and guanine have only one C=O each." }),
      ],
      exam: [
        idea("The double helix", undefined, ["Backbone: sugar, phosphate, sugar, outside.", "Bases inside, held by H bonds.", "A with T (2 bonds), G with C (3 bonds).", "The two strands run opposite ways."], ladder("GATC")),
        q("d6c3315a-07ec-4b84-b294-e94ab09e64a1", after(strand()), { trap: "C−O−C is the link between sugars in starch. DNA is joined through phosphorus." }),
        q("6c221a99-fb72-46dd-8f95-ac13ead55b7e", after(ladder("GACGTAC")), { faster: "The last C needs G, so B is out. A starts with T under G. D has T under the fourth letter, G." }),
        challenge("6eae15a3-e366-480b-bbdd-a85cc4306058", after(bases(A, C, T)), { faster: "Thymine has two =O and a CH₃, and no NH₂." }),
      ],
      close: [
        wrong("Nucleoside or nucleotide", "A nucleoside has sugar, base and phosphate.", "That is a nucleotide. A nucleoside has only sugar and base.", nucleotide({ base: "base", phosphate: true, says: "with P: nucleotide" })),
        recap("Base on C-1′, phosphate on C-5′.", "Purines A, G. Pyrimidines C, T, U.", "DNA: deoxyribose and T. RNA: ribose and U.", "A with T, G with C, strands opposite."),
        ...homework("22db60c8-e396-4320-b9c5-688885232a18", "0ef7f3bd-478c-4b67-a1e1-81d9ad03cfef", "bbdc996a-ea24-4123-ab59-03a021ce2c6a", "e5d015e1-5cf6-456a-bde8-5b4f8706f5ce", "361225c6-da6a-4ffb-a6fb-0b2239b6a2ec", "cd5fe5ce-3bce-4c86-9048-1999705e23c4"),
      ],
    },
  ]
);
