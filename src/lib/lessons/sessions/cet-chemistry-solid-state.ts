import { circle, columns, figure, line, poly, words } from "../figures";
import { holes, packing, unitCell } from "../chemistryFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Pt = [number, number];
type Kind = "sc" | "bcc" | "fcc";

const say = (x: number, y: number, t: string, step?: number, bold?: boolean, side: "start" | "middle" | "end" = "start") => words(x, y, t, { side, step, bold });

/** The flat cut through a cell on which the atoms touch, drawn to scale: a face, or for bcc the diagonal plane. */
function cut(kind: Kind, ...says: string[]): FigurePicture {
  const a = kind === "sc" ? 150 : kind === "fcc" ? 170 : 160;
  const wide = kind === "bcc" ? a * Math.SQRT2 : a;
  const rad = a * (kind === "sc" ? 0.5 : kind === "fcc" ? Math.SQRT2 / 4 : Math.sqrt(3) / 4);
  const [x, y] = [90, 90];
  const corners: Pt[] = [[x, y], [x + wide, y], [x + wide, y + a], [x, y + a]];
  const middle: Pt = [x + wide / 2, y + a / 2];
  const name = { sc: "one face of a simple cubic cell", bcc: "the diagonal cut of a body-centred cell", fcc: "one face of a face-centred cell" }[kind];
  return figure(
    `${name}: atoms touch along the thick line. ${says.join(", ")}.`,
    Math.ceil(y + a + rad + 10),
    corners.map(([cx, cy]) => circle(cx, cy, rad, { fill: 0 })),
    kind === "sc" ? [] : [circle(...middle, rad, { fill: 1, step: 1 })],
    poly(corners, { fill: "white" }).type === "poly" ? [line(corners[0], corners[1]), line(corners[1], corners[2]), line(corners[2], corners[3]), line(corners[3], corners[0])] : [],
    kind === "sc" ? line(corners[0], corners[1], { ink: 1, step: 2 }) : line(corners[3], corners[1], { ink: 1, step: 2 }),
    says.map((t, i) => say(400, 80 + i * 50, t, i + 1, i === says.length - 1)),
  );
}

/** A cube seen from a corner, side `s`, front left foot at (x, y). */
const spot = (x: number, y: number, s: number) => (u: number, v: number, w: number): Pt => [x + u * s + v * s * 0.45, y - w * s - v * s * 0.33];
function frame(at: ReturnType<typeof spot>, step?: number): Shape[] {
  const c = (u: number, v: number, w: number) => at(u, v, w);
  const edges: [Pt, Pt][] = [0, 1].flatMap((i) => [0, 1].flatMap((j): [Pt, Pt][] => [[c(0, i, j), c(1, i, j)], [c(i, 0, j), c(i, 1, j)], [c(i, j, 0), c(i, j, 1)]]));
  return edges.map(([p, n]) => line(p, n, { step }));
}

/** The four places an atom can sit in a cube, and the share of it that belongs to one cell. */
function shares(): FigurePicture {
  const list: [string, string, [number, number, number]][] = [["corner", "⅛", [1, 0, 1]], ["edge", "¼", [0.5, 0, 1]], ["face", "½", [0.5, 0, 0.5]], ["inside", "1", [0.5, 0.5, 0.5]]];
  return figure(
    "An atom at a corner counts one eighth, on an edge one fourth, on a face one half, inside the cube one.",
    214,
    list.flatMap(([name, part, p], i): Shape[] => {
      const at = spot(22 + i * 138, 130, 70);
      return [...frame(at), circle(...at(...p), 12, { fill: 1, step: i + 1 }), say(72 + i * 138, 162, name, i + 1, false, "middle"), say(72 + i * 138, 194, part, i + 1, true, "middle")];
    }),
  );
}

/** One kind at the corners, the other at the face centres or at the body centre, with the count of each. */
function ab(where: "faces" | "centre", corners: number, aSays: string, bSays: string): FigurePicture {
  const at = spot(40, 262, 180);
  const all: [number, number, number][] = [0, 1].flatMap((u) => [0, 1].flatMap((v) => [0, 1].map((w): [number, number, number] => [u, v, w])));
  const b: [number, number, number][] = where === "centre" ? [[0.5, 0.5, 0.5]] : [[0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5], [0.5, 0.5, 0], [0.5, 0.5, 1]];
  return figure(
    `A atoms at ${corners} corners and B atoms at the ${where === "centre" ? "body centre" : "face centres"}. ${aSays}, ${bSays}.`,
    284,
    frame(at),
    all.map((p, i) => (i < corners ? circle(...at(...p), 14, { fill: 0, step: 1 }) : circle(...at(...p), 14, { dashed: true, step: 1 }))),
    b.map((p) => circle(...at(...p), 14, { fill: 1, step: 2 })),
    say(350, 100, aSays, 1, true),
    say(350, 160, bSays, 2, true),
  );
}

/** The touching neighbours of one particle: 6 along three lines, or 12 as 6 round it, 3 above and 3 below. */
function neighbours(n: 6 | 12): FigurePicture {
  const o: Pt = [200, 150];
  const at: [Pt, number][] =
    n === 6
      ? [[[80, 150], 1], [[320, 150], 1], [[200, 40], 2], [[200, 260], 2], [[280, 95], 3], [[120, 205], 3]]
      : [
          ...[[85, 150], [140, 120], [260, 120], [315, 150], [260, 180], [140, 180]].map((p): [Pt, number] => [p as Pt, 1]),
          ...[[145, 60], [255, 60], [200, 30]].map((p): [Pt, number] => [p as Pt, 2]),
          ...[[145, 270], [255, 270], [200, 240]].map((p): [Pt, number] => [p as Pt, 3]),
        ];
  const groups = n === 6 ? ["left, right", "up, down", "front, back"] : ["6 around", "3 above", "3 below"];
  return figure(
    `One particle touches ${n} neighbours: ${groups.join(", ")}.`,
    298,
    at.map(([p, step]) => line(o, p, { step, dashed: true })),
    // For 12, join each layer: a ring of 6, and a triangle above and below, both pointing the same way.
    n === 12 ? [[0, 1, 2, 3, 4, 5], [6, 7, 8], [9, 10, 11]].flatMap((layer) => { const ring = layer.map((k) => at[k]); return ring.map(([p, step], k) => line(p, ring[(k + 1) % ring.length][0], { step })); }) : [],
    at.map(([p, step]) => circle(...p, 15, { fill: 0, step })),
    circle(...o, 17, { fill: 1 }),
    groups.map((g, i) => say(390, 90 + i * 45, g, i + 1)),
    say(390, 240, `total ${n}`, 3, true),
  );
}

/** Ordered particles beside jumbled ones. */
function order(): FigurePicture {
  const grid: Pt[] = Array.from({ length: 20 }, (_, i): Pt => [50 + (i % 5) * 44, 40 + Math.floor(i / 5) * 44]);
  const shift = [[6, -4], [-9, 8], [10, 5], [-4, -9], [8, 10], [-10, -3], [2, 9], [9, -8], [-7, 4], [5, -2]];
  const loose = grid.map(([x, y], i): Pt => [x + 290 + shift[i % 10][0] * 1.3, y + shift[(i * 3) % 10][1] * 1.3]);
  return figure(
    "Crystalline: particles in regular rows, the same for a long way. Amorphous: no long order.",
    230,
    grid.map(([x, y]) => circle(x, y, 13, { fill: 0, step: 1 })),
    loose.map(([x, y]) => circle(x, y, 13, { fill: 1, step: 2 })),
    say(138, 212, "crystalline", 1, true, "middle"),
    say(428, 212, "amorphous", 2, true, "middle"),
  );
}

/** What holds the solid: molecules joined weakly, or atoms bonded all through. */
function held(kind: "molecular" | "network"): FigurePicture {
  const pts: Pt[] = Array.from({ length: 8 }, (_, i): Pt => [70 + (i % 4) * 90, 50 + Math.floor(i / 4) * 90]);
  const pairs: [number, number][] = [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  return figure(
    kind === "molecular" ? "Separate molecules held to each other by weak forces." : "Silicon and oxygen joined by covalent bonds all through the solid, drawn flat.",
    220,
    pairs.flatMap(([a, b]): Shape[] => {
      if (kind === "molecular") return [line(pts[a], pts[b], { dashed: true, step: 2 })];
      // Each bond stops at the edge of its circles, so it does not run through the letters.
      const [p, o] = [pts[a], pts[b]];
      const d = Math.hypot(o[0] - p[0], o[1] - p[1]);
      const on = (t: number): Pt => [p[0] + ((o[0] - p[0]) * t) / d, p[1] + ((o[1] - p[1]) * t) / d];
      return [line(on(22), on(d / 2 - 15), { ink: 1, step: 2 }), line(on(d / 2 + 15), on(d - 22), { ink: 1, step: 2 })];
    }),
    pts.map(([x, y]) => circle(x, y, kind === "molecular" ? 20 : 22, { fill: kind === "molecular" ? 0 : 1, step: 1 })),
    kind === "molecular" ? [] : pts.map(([x, y]) => say(x, y, "Si", 1, false, "middle")),
    kind === "molecular" ? [] : pairs.flatMap(([a, b]): Shape[] => { const [x, y] = [(pts[a][0] + pts[b][0]) / 2, (pts[a][1] + pts[b][1]) / 2]; return [circle(x, y, 15, { fill: 0, step: 2 }), say(x, y, "O", 2, false, "middle")]; }),
    say(390, 70, kind === "molecular" ? "molecules" : "SiO₂", 1, true),
    say(390, 120, kind === "molecular" ? "weak forces" : "covalent", 2),
    say(390, 152, kind === "molecular" ? "between" : "all through", 2),
  );
}

/** The share of a cell that is filled and the share that is empty, as one bar. */
function filled(pct: number, fullSays: string, emptySays: string, name: string): FigurePicture {
  const x = 30 + pct * 5;
  return figure(
    `${name}: ${pct} % filled, ${+(100 - pct).toFixed(1)} % empty. ${fullSays}. ${emptySays}.`,
    170,
    say(280, 18, name, undefined, true, "middle"),
    poly([[30, 50], [x, 50], [x, 100], [30, 100]], { fill: 0, step: 1 }),
    poly([[x, 50], [530, 50], [530, 100], [x, 100]], { step: 2, dashed: true }),
    say(30, 125, `filled ${pct} %`, 1, true),
    say(530, 125, `empty ${+(100 - pct).toFixed(1)} %`, 2, true, "end"),
    say(30, 157, fullSays, 3),
    say(530, 157, emptySays, 3, false, "end"),
  );
}

/** The atoms of a cube drawn at their real places: corners, and the centre (bcc) or the face centres (fcc). */
function lattice(at: ReturnType<typeof spot>, z: 0 | 1 | 2 | 4, rad: number, step: number): Shape[] {
  if (!z) return [];
  const corners: [number, number, number][] = [0, 1].flatMap((u) => [0, 1].flatMap((v) => [0, 1].map((w): [number, number, number] => [u, v, w])));
  const more: [number, number, number][] = z === 2 ? [[0.5, 0.5, 0.5]] : z === 4 ? [[0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5], [0.5, 0.5, 0], [0.5, 0.5, 1]] : [];
  return [...corners.map((p) => circle(...at(...p), rad, { fill: 0, step })), ...more.map((p) => circle(...at(...p), rad, { fill: 1, step }))];
}

/** One cell with its atoms, its mass and its volume. */
function cell(z: 0 | 1 | 2 | 4, massSays: string, volSays: string, result: string): FigurePicture {
  const at = spot(40, 220, 140);
  return figure(
    `One unit cell${z ? ` with ${z} atom${z > 1 ? "s" : ""}` : ""}: ${massSays}, ${volSays}, ${result}.`,
    240,
    frame(at),
    lattice(at, z, 12, 1),
    z ? say(280, 50, `Z = ${z}`, 1, true) : [],
    say(280, 100, massSays, 2),
    say(280, 145, volSays, 3),
    say(280, 200, result, 4, true),
  );
}

/** A lump of metal cut into many unit cells, and one of them. */
function heap(total: string, one: string, z: 0 | 1 | 2 | 4, result: string): FigurePicture {
  const at = spot(330, 130, 80);
  return figure(
    `A lump, ${total}, cut into unit cells. One cell: ${one}${z ? `, with ${z === 1 ? "1 atom" : `${z} atoms`}` : ""}. ${result}.`,
    240,
    Array.from({ length: 24 }, (_, i) => poly([[30 + (i % 6) * 30, 30 + Math.floor(i / 6) * 30], [58 + (i % 6) * 30, 30 + Math.floor(i / 6) * 30], [58 + (i % 6) * 30, 58 + Math.floor(i / 6) * 30], [30 + (i % 6) * 30, 58 + Math.floor(i / 6) * 30]], { fill: 0, step: 1 })),
    say(120, 175, total, 1, true, "middle"),
    line([220, 90], [310, 90], { ink: 1, step: 2 }),
    frame(at, 2),
    lattice(at, z, 7, 3),
    say(385, 175, one, 2, true, "middle"),
    say(280, 220, result, 4, true, "middle"),
  );
}

/** Band gaps to one scale: [name, gap in eV]. */
function gaps(...list: [string, number][]): FigurePicture {
  return figure(
    `Band gaps: ${list.map(([n, g]) => `${n} ${g} eV`).join(", ")}.`,
    290,
    list.flatMap(([name, g], i): Shape[] => {
      const x = 30 + i * (510 / list.length);
      const w = 510 / list.length - 30;
      const top = 190 - g * 28;
      return [
        poly([[x, 190], [x + w, 190], [x + w, 220], [x, 220]], { fill: 0, step: i + 1 }),
        poly([[x, top - 30], [x + w, top - 30], [x + w, top], [x, top]], { fill: 1, step: i + 1 }),
        say(x + w / 2, 245, name, i + 1, true, "middle"),
        say(x + w / 2, 275, `${g} eV`, i + 1, false, "middle"),
      ];
    }),
  );
}

/** A silicon sheet with one atom swapped: five outer electrons leave one over, three leave a hole. */
function doped(atom: string, free: "electron" | "hole", host = "Si"): FigurePicture {
  const pts: Pt[] = Array.from({ length: 12 }, (_, i): Pt => [50 + (i % 4) * 90, 40 + Math.floor(i / 4) * 80]);
  const bonds = pts.flatMap(([x, y], i) => [...(i % 4 < 3 ? [line([x + 22, y], [x + 68, y])] : []), ...(i < 8 ? [line([x, y + 22], [x, y + 58])] : [])]);
  return figure(
    `${host === "Si" ? "Silicon" : "Germanium"} with one ${atom} atom: ${free === "electron" ? "one extra electron, n-type" : "one hole, p-type"}.`,
    230,
    bonds,
    pts.map(([x, y], i) => circle(x, y, 22, { fill: i === 5 ? 1 : 0, step: i === 5 ? 1 : undefined })),
    pts.map(([x, y], i) => say(x, y, i === 5 ? atom : host, i === 5 ? 1 : undefined, i === 5, "middle")),
    circle(185, 80, 11, free === "electron" ? { fill: "black", step: 2 } : { dashed: true, step: 2 }),
    say(390, 70, free === "electron" ? "extra e⁻" : "a hole", 2, true),
    say(390, 130, free === "electron" ? "n-type" : "p-type", 3, true),
    say(390, 170, free === "electron" ? "Group 15" : "Group 13", 3),
  );
}

/** A foreign atom in the place of a host atom, or a small one squeezed between. */
function alloy(kind: "substitutional" | "interstitial", host: string, guest: string): FigurePicture {
  const pts: Pt[] = Array.from({ length: 15 }, (_, i): Pt => [50 + (i % 5) * 70, 40 + Math.floor(i / 5) * 70]);
  const swapped = kind === "substitutional" ? [1, 8, 12] : [];
  const between: Pt[] = kind === "interstitial" ? [[85, 75], [225, 145], [295, 75]] : [];
  return figure(
    `${kind} impurity: ${guest} in ${host}.`,
    220,
    pts.map(([x, y], i) => circle(x, y, 27, { fill: swapped.includes(i) ? 1 : 0, step: swapped.includes(i) ? 1 : undefined })),
    between.map(([x, y]) => circle(x, y, 12, { fill: "black", step: 1 })),
    say(390, 60, `host: ${host}`),
    say(390, 100, `guest: ${guest}`, 1),
    say(390, 165, kind === "interstitial" ? "in the gaps" : "swapped in", 2, true),
  );
}

/** Small magnets: all paired, pointing anyhow, or all one way. */
function spins(): FigurePicture {
  const arrow = (x: number, y: number, deg: number, step: number): Shape[] => {
    const t = (deg * Math.PI) / 180;
    const [dx, dy] = [Math.sin(t) * 20, -Math.cos(t) * 20];
    const tip: Pt = [x + dx, y + dy];
    const barb = (s: number): Pt => [tip[0] - Math.sin(t + s) * 11, tip[1] + Math.cos(t + s) * 11];
    return [line([x - dx, y - dy], tip, { ink: 1, step }), line(barb(0.5), tip, { ink: 1, step }), line(barb(-0.5), tip, { ink: 1, step })];
  };
  const spotAt = (k: number, i: number): Pt => [45 + k * 190 + (i % 3) * 45, 45 + Math.floor(i / 3) * 60];
  const angles = [40, 160, 290, 110, 340, 220];
  return figure(
    "Diamagnetic: electrons in opposite pairs. Paramagnetic: small magnets point anyhow. Ferromagnetic: all point one way.",
    215,
    Array.from({ length: 6 }, (_, i) => {
      const [x, y] = spotAt(0, i);
      return [...arrow(x - 7, y, 0, 1), ...arrow(x + 7, y, 180, 1)];
    }).flat(),
    angles.flatMap((d, i) => arrow(...spotAt(1, i), d, 2)),
    angles.flatMap((_, i) => arrow(...spotAt(2, i), 0, 3)),
    ["dia", "para", "ferro"].map((n, k) => say(90 + k * 190, 190, n, k + 1, true, "middle")),
  );
}

const systems = () => columns(...(["cub", "tet", "orth", "mono", "tric", "hex", "rho"].map((n, i): [string, [number, string][]] => {
  const v = [3, 2, 4, 2, 1, 1, 1][i];
  return [n, [[v, `${v}`]]];
})));

/** Holes counted for the B atoms of one close packed cell. */
const count = (...list: [string, number][]) => columns(...list.map(([name, v]): [string, [number, string][]] => [name, [[v, `${v}`]]]));

/** Ions in a square net with one positive and one negative ion gone. */
function schottky(): FigurePicture {
  const at = (i: number): Pt => [40 + (i % 6) * 54, 36 + Math.floor(i / 6) * 54];
  return figure(
    "Schottky defect: one positive and one negative ion are missing, so the density falls.",
    232,
    Array.from({ length: 24 }, (_, i): Shape[] => {
      const [x, y] = at(i);
      const plus = (Math.floor(i / 6) + (i % 6)) % 2 === 0;
      if (i === 8 || i === 14) return [circle(x, y, plus ? 15 : 23, { dashed: true, step: 1 })];
      return [circle(x, y, plus ? 15 : 23, { fill: plus ? 1 : 0 }), say(x, y, plus ? "+" : "−", undefined, false, "middle")];
    }).flat(),
    say(370, 60, "Schottky", 1, true),
    say(370, 110, "one + gone", 2),
    say(370, 145, "one − gone", 2),
    say(370, 195, "less dense", 3, true),
  );
}

/** A small positive ion has left its own place (dashed) and sits in a gap. */
function frenkel(): FigurePicture {
  const at = (i: number): Pt => [40 + (i % 6) * 54, 36 + Math.floor(i / 6) * 54];
  const from = at(9);
  const to: Pt = [from[0] + 27, from[1] + 27];
  return figure(
    "Frenkel defect: a small positive ion has left its place and moved into a gap, so the density is the same.",
    232,
    Array.from({ length: 24 }, (_, i): Shape[] => {
      const [x, y] = at(i);
      const plus = (Math.floor(i / 6) + (i % 6)) % 2 === 0;
      if (i === 9) return [circle(x, y, 12, { dashed: true, step: 1 })];
      return [circle(x, y, plus ? 12 : 22, { fill: plus ? 1 : 0 }), say(x, y, plus ? "+" : "−", undefined, false, "middle")];
    }).flat(),
    line([from[0] + 9, from[1] + 9], [to[0] - 8, to[1] - 8], { ink: 1, step: 2 }),
    circle(...to, 11, { fill: 1, step: 2 }),
    say(to[0], to[1], "+", 2, true, "middle"),
    say(370, 60, "Frenkel", 1, true),
    say(370, 110, "small ion moved", 2),
    say(370, 195, "same density", 3, true),
  );
}

/** CET Chemistry Solid State. From /notes and the past questions. */
export const CET_CHEMISTRY_SOLID_STATE = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Solid State", slug: "cet-chemistry-solid-state" },
  [
    {
      title: "Crystals and the unit cell",
      goal: "Name the type of a solid, and count the particles in a cubic unit cell.",
      recall: [
        ask("Two kinds of solid", "Glass and common salt: which has particles in a regular order?", "Common salt. Glass does not.", undefined, after(order())),
        ask("Eight cubes", "How many small cubes meet at one corner inside a big stack?", "8. Four below and four above.", undefined, after(shares())),
      ],
      basic: [
        ask("Melting", "Ice melts at one fixed temperature. Glass slowly softens. Which is crystalline?", "Ice. A sharp melting point means long order."),
        idea("Crystalline or amorphous", undefined, ["Crystalline: long order, sharp melting point.", "A crystal is anisotropic: some properties change with direction.", "Amorphous (glass, rubber, tar): isotropic.", "By bonding: ionic, covalent network, molecular, metallic."], order()),
        q("374c249f-d420-488a-876b-584becadae3a", { trap: "The word NOT matters. Three options are true of a crystal." }),
        q("eb11de63-d5b5-4bdf-8a3e-f19008dd6218", after(held("network")), { trap: r`$\text{CH}_4$ has covalent bonds inside a molecule, but its solid is molecular.` }),
        q("fb49a232-a1c3-44ea-b04d-84d1784674d0", after(systems()), { faster: "Orthorhombic has all four: simple, body, face and base centred." }),
      ],
      build: [
        ask("A shared atom", "A particle sits at the centre of a face. How many cells share it?", "2 cells. Each gets half.", undefined, after(unitCell("fcc", false))),
        idea("Counting particles in a cell", r`Z = \tfrac18 n_{\text{corner}} + \tfrac14 n_{\text{edge}} + \tfrac12 n_{\text{face}} + n_{\text{body}}`, ["Simple cubic: 1.", "Body centred: 2. Face centred: 4.", "Po: sc. Cu, Ag: fcc (ccp). Zn, Mg: hcp."], shares()),
        q("8e386ebe-785f-4b17-ae05-c70defc944ec", after(unitCell("bcc", false)), { trap: "The 8 corners together give only 1 atom, not 8." }),
        q("e99f26e2-af94-4154-8f85-bbfeb8d8e98d", after(ab("faces", 8, "corners: 1", "faces: 3")), { trap: "4 is the whole cell. The question asks for the faces alone." }),
        q("5822872c-3d90-44fa-834b-3c5fa0f68097", after(neighbours(6)), { faster: "Coordination number: sc 6, bcc 8, fcc and hcp 12." }),
      ],
      exam: [
        ask("Find the formula", "A is at the 8 corners and B at the body centre. What is the formula?", "A = 1, B = 1, so AB.", undefined, after(ab("centre", 8, "A: 8 × ⅛ = 1", "B: 1"))),
        q("856ba04c-912c-4220-a16c-bb19397e93f5", after(ab("faces", 8, "A: 1", "B: 3")), { faster: "Corners give 1, faces give 3. Remember the pair 1 and 3." }),
        q("836acc46-0dc5-4f9c-895c-dcabbfc5eb8f", after(neighbours(12)), { trap: "6 counts only the ring in the same layer. Add 3 above and 3 below." }),
        challenge("8c277736-23e8-4f5c-bc9d-ac7f15ee87ad", after(ab("faces", 7, "A: 7 × ⅛", "B: 3")), { trap: "A₇B₃ counts each of the 7 corner atoms as a whole one. They give only 7/8." }),
      ],
      close: [
        wrong("Counting corners", "8 corner atoms means 8 atoms in the cell.", "Each corner atom is shared by 8 cells. Eight corners give 1.", shares()),
        recap("Crystal: anisotropic. Amorphous: isotropic.", "7 crystal systems, 14 Bravais lattices.", "Z: sc 1, bcc 2, fcc 4.", "Neighbours: sc 6, bcc 8, fcc 12."),
        ...homework("4afd2ec2-5a7f-45f4-bdb6-fdbbe834decd", "3425de07-c08e-435d-9478-5d4f297f079e", "f3e22ffd-7c77-415e-9f71-10850861457e", "ce396684-c62d-400c-a9ef-fe49ff8c4105", "24d2f264-0f28-4ee7-8833-4ad82317dd10", "c4f3a77b-02d6-478f-a19a-01f1e35a5c74"),
      ],
    },
    {
      title: "Edge length and atomic radius",
      goal: "Go from edge to radius and back, and find the volume of a cell.",
      recall: [
        ask("Change the unit", "400 pm is how many cm?", r`$4 \times 10^{-8}$ cm, because $1\ \text{pm} = 10^{-10}\ \text{cm}$.`),
        ask("A diagonal", "A square has side $a$. How long is its diagonal?", r`$\sqrt{2}\,a$`, undefined, after(cut("fcc", "side a", "diagonal √2 a"))),
      ],
      basic: [
        ask("Touching balls", "Two equal balls sit on neighbouring corners and touch. How long is the edge?", r`$a = 2r$`, undefined, after(cut("sc", "a = 2r"))),
        idea("Where the atoms touch", r`\text{sc: } a = 2r \qquad \text{bcc: } \sqrt3\,a = 4r \qquad \text{fcc: } \sqrt2\,a = 4r`, ["sc: along the edge.", "bcc: along the body diagonal.", "fcc: along the face diagonal."], unitCell("fcc")),
        q("2f3e107d-c428-484c-a525-37d63118200d", after(cut("fcc", "a = 392 pm", "4r = √2 a", "r = 138.6")), { faster: "fcc: r = 0.354 a. 0.354 × 392 is about 139." }),
        q("c225060e-11bd-497b-8d65-ac1875613085", after(cut("bcc", "a = 450 pm", "4r = √3 a", "r = 194.9")), { faster: "bcc: r = 0.433 a.", trap: "159.08 pm uses the fcc rule." }),
        q("a5abbc99-4cfc-48b8-a64c-6f5c31615ff7", after(cut("sc", "a = 334.7 pm", "r = a/2", "r = 167.35"))),
      ],
      build: [
        ask("Which is bigger?", "The same atom of radius $r$ makes sc, bcc and fcc cells. Which has the longest edge?", r`fcc: $2.83r$, then bcc $2.31r$, then sc $2r$.`, undefined, after(columns(["sc", [[2, "2r"]]], ["bcc", [[2.31, "2.31r"]]], ["fcc", [[2.83, "2.83r"]]]))),
        q("292e6b01-391f-4711-8a28-93540f397577", after(cut("fcc", "r = 144 pm", "a = 2.83 r", "a = 407 pm")), { trap: r`Options are in cm. $407$ pm $= 4.07 \times 10^{-8}$ cm.` }),
        q("ed07826d-bb9e-4d9f-a552-7fb4d24d8d79", after(cut("bcc", "r = 227 pm", "a = 4r/√3", "a = 524 pm")), { trap: r`$4.54 \times 10^{-8}$ is only $2r$, the simple cubic rule.` }),
        q("6964cbf5-e9d9-4973-bef1-96bf73a5ec4a", after(cut("bcc", "a = 430 pm", "r = √3 a/4", "r = 186 pm")), { faster: "In bcc the radius is less than half the edge, so only 1.86 or 1.52 can fit. 0.433 × 4.3 = 1.86." }),
        q("d27ea298-9ed0-48cd-809b-1263de0f9bc4", after(unitCell("bcc"))),
      ],
      exam: [
        idea("Volume of the cell", r`V = a^3`, ["Radius given: find $a$ first, then cube it.", "Change pm to cm BEFORE cubing.", r`$(4 \times 10^{-8})^3 = 64 \times 10^{-24}\ \text{cm}^3$.`], cut("fcc", "r → a", "a → a³")),
        q("bc15f584-75eb-487b-a70d-562f8d0384ab", after(cut("fcc", "r = 141.4 pm", "a = 400 pm", "V = a³")), { faster: "141.4 × 2√2 is 400, so the volume is 64 × 10⁻²⁴ cm³." }),
        q("2070e761-a206-4123-a5d7-a430584e737e", after(cut("sc", "r = 400 pm", "a = 800 pm", "V = a³")), { trap: "Use a = 2r = 800 pm, not 400 pm." }),
        challenge("7542b233-e406-48dd-99af-a143d7787e3e", after(cut("fcc", "r = 106.05 pm", "a = 300 pm", "V = a³")), { faster: r`$106.05 \times 2\sqrt2 = 300$, and $3^3 = 27$.` }),
      ],
      close: [
        wrong("bcc upside down", r`$a = \dfrac{\sqrt3\,r}{4}$`, r`$a = \dfrac{4r}{\sqrt3}$. The edge must be bigger than $r$.`, cut("bcc", "a = 2.31 r")),
        recap("sc: a = 2r.", r`bcc: $r = 0.433a$.`, r`fcc: $r = 0.354a$.`, "Change to cm, then cube."),
        ...homework("5f04b893-73a9-4244-acdc-23554c12367d", "e3aedea5-a697-43ee-960e-e213ac426683", "bc052839-5668-47f4-bc39-31d7eca1bdce", "1ba2c5a6-da0a-4266-aeb5-b8c6d4a08e7f", "286255d4-da92-409a-a007-fb4d700b91a0", "26fe1310-b839-4fb9-89ff-eaca18563888"),
      ],
    },
    {
      title: "Filled space and empty space",
      goal: "Find the volume taken by atoms, and the void volume, in a unit cell.",
      recall: [
        ask("A ball", "What is the volume of a sphere of radius $r$?", r`$\tfrac43 \pi r^3$`),
        ask("Per cent of", "74 % of $100\\ \\text{cm}^3$ is filled. How much is empty?", r`$26\ \text{cm}^3$`, undefined, after(filled(74, "74 cm³", "26 cm³", "100 cm³"))),
      ],
      basic: [
        ask("Gaps in a box", "Balls are packed in a box. Is all the space filled?", "No. Gaps are always left between the balls.", undefined, after(packing("square"))),
        idea("Packing efficiency", r`\text{sc } 52.4\% \qquad \text{bcc } 68\% \qquad \text{fcc, hcp } 74\%`, ["Filled share = volume of atoms / volume of cell.", "Void share = 100 − filled.", "Void: sc 47.6 %, bcc 32 %, fcc 26 %."], columns(["sc", [[52.4, "52.4"]]], ["bcc", [[68, "68"]]], ["fcc", [[74, "74"]]])),
        q("5a599013-9cb6-4629-ac20-12d4e95ff70d", after(filled(74, "4.74 × 10⁻²³", "1.66 × 10⁻²³", "fcc, cell 6.4 × 10⁻²³")), { faster: "About three quarters of 6.4 is 4.8. Only 4.736 is close." }),
        q("97158073-bf1c-4951-8292-56070844d6b9", after(filled(68, "5.44 × 10⁻²³", "2.56 × 10⁻²³", "bcc, cell 8 × 10⁻²³")), { trap: "2.72 is ONE atom. The question asks all the particles." }),
        q("c08cd29c-4016-4021-8717-acc488d1756b", after(filled(74, "4 atoms: 1.184 × 10⁻²³", "0.416 × 10⁻²³", "fcc: one atom = 2.96 × 10⁻²⁴")), { trap: r`$1.184 \times 10^{-23}$ is all four atoms. One particle is a quarter of it.` }),
      ],
      build: [
        ask("The other part", "What part of a bcc cell is empty?", "32 %. 68 % is the filled part.", undefined, after(filled(68, "atoms", "void", "bcc"))),
        q("387ee696-c946-414f-8475-df88ce0c1caf", after(filled(74, "4.736 × 10⁻²³", "1.664 × 10⁻²³", "fcc, cell 6.4 × 10⁻²³")), { faster: "A quarter of 6.4 is 1.6. The answer is just above it." }),
        q("daed1c48-0198-4dbd-abee-18813b18df2a", after(filled(68, "5.44 × 10⁻²³", "2.56 × 10⁻²³", "bcc, cell 8 × 10⁻²³")), { trap: "Do not take 68 %. Void is 32 %." }),
        q("6ecab743-a3da-44d3-9ae6-0e2c56fcc3cc", after(filled(74, "atoms", "1.66 × 10⁻²³", "fcc, cell = void ÷ 0.26")), { trap: "Multiplying by 0.26 gives a smaller number. The cell must be about 4 times the void." }),
      ],
      exam: [
        idea("One particle", r`V_{\text{one}} = \dfrac{\text{packing efficiency} \times V}{Z}`, ["sc: 0.524 V. bcc: 0.34 V. fcc: 0.185 V.", r`Or directly $\tfrac43\pi r^3$, if $r$ is given.`], unitCell("sc")),
        q("5404da02-1af3-42fb-b600-c2bd6b19ca3b", after(filled(52.4, "2.874 × 10⁻²³", "2.613 × 10⁻²³", "Po (sc), a = 380 pm")), { faster: "Polonium is simple cubic. Void is a little less than half of 5.49." }),
        q("71f01a41-c2dc-4567-9e80-e4c7d481581e", after(filled(74, "1.677 × 10⁻²³", "the rest", "fcc, r = 100 pm")), { faster: r`Four spheres: $4 \times \tfrac43\pi r^3 = 16.76 \times 10^{-24}$. No edge needed.` }),
        q("a20db6b4-57e1-44f3-980d-2be7d9e4a444", after(cut("sc", "r = 190 pm", "one atom", "4/3 π r³"))),
        challenge("d340f48b-cbd6-4e34-9973-21b9994eefad", after(filled(52.4, "2.1 × 10⁻²³", "the rest", "sc, cell x × 10⁻²³")), { faster: "In sc the particle fills just over half of the cell, so x is just under 2 × 2.1: about 4." }),
      ],
      close: [
        wrong("Filled for empty", "Void volume of bcc = 68 % of the cell.", "68 % is filled. The void is 32 %.", columns(["sc void", [[47.6, "47.6"]]], ["bcc void", [[32, "32"]]], ["fcc void", [[26, "26"]]])),
        recap("Filled: 52.4, 68, 74.", "Void: 47.6, 32, 26.", "One particle: divide by Z.", "Cell from void: divide by the void share."),
        ...homework("06ec63ad-18c3-41cf-a809-d3ae462ed612", "158d5846-0b60-49f6-9282-a4388edf80f2", "43ead8b1-d52e-489e-8505-5eaf5601ede4", "489bb8d5-60a3-4567-90e7-e4689bfc1bc4", "4353ea17-d6ce-4f3f-8738-3898f0845cc6", "6539ac7f-41a7-4c5e-9aa0-89b402a9095a"),
      ],
    },
    {
      title: "Density of a unit cell",
      goal: "Use one formula to find density, molar mass, cell volume or the type of cell.",
      recall: [
        ask("Density", "Mass 20 g, volume $4\\ \\text{cm}^3$. Density?", r`$5\ \text{g cm}^{-3}$`),
        ask("Atoms in a cell", "How many atoms are in a bcc and in an fcc cell?", "bcc 2, fcc 4.", undefined, after(unitCell("fcc", false))),
      ],
      basic: [
        ask("One cell", "One cell has 4 atoms. One atom weighs $M / N_A$. What does the cell weigh?", r`$4M / N_A$`, undefined, after(cell(4, "one atom M/Nₐ", "4 atoms", "4M/Nₐ"))),
        idea("The density formula", r`\rho = \dfrac{Z\,M}{a^3\,N_A}`, ["Mass of the cell = Z × M / Nₐ.", "Volume of the cell = a³, in cm³.", r`If $a^3 N_A$ is given, use it as one number.`], cell(4, "mass 4M/Nₐ", "volume a³", "ρ = mass/volume")),
        q("7d361e83-6ff4-40a7-9c14-0b6bb1b43244", after(cell(4, "M = 27", "a³Nₐ = 38.5", "ρ = 2.8")), { faster: "4 × 27 = 108. 108 / 38.5 is about 2.8.", trap: "Taking Z = 2 halves the answer." }),
        q("edf68be2-7ad0-4b02-8da7-55ea5e906eea", after(cell(2, "M = 39", "a = 4 Å", "ρ = 2")), { faster: r`$a^3 N_A = 64 \times 0.6022 = 38.5$. Then $78 / 38.5$ is about 2.` }),
        q("18f17834-ee3d-43bd-993f-b31644e92516", after(cell(1, "M = 209", "a = 3.36 Å", "ρ = 9.15")), { trap: "Polonium is primitive: Z = 1." }),
      ],
      build: [
        ask("Turn it round", "Write the formula for the molar mass $M$.", r`$M = \dfrac{\rho\,a^3 N_A}{Z}$`, undefined, after(cell(2, "M = ?", "a³Nₐ", "M = ρa³Nₐ/Z"))),
        q("b9e6360a-9b98-46be-9732-de7dfa0326bc", after(cell(2, "ρ = 7.8", "a³Nₐ = 16.2", "M = 63.18")), { faster: "a³Nₐ already has Nₐ in it. For bcc, multiply by ρ and halve." }),
        q("6c3a1a38-6c97-4664-ad4e-f90e80334da0", after(cell(2, "ρ = 10", "a = 300 pm", "M = 81.3")), { trap: r`$300$ pm is $3 \times 10^{-8}$ cm, so $a^3 = 27 \times 10^{-24}$.` }),
        q("7be200ab-e0e6-4750-a0fa-0f70ee4e51dd", after(cell(4, "mass 1.8 × 10⁻²²", "fcc", "M = 27")), { faster: "In fcc one atom is a quarter of the cell mass. Times Nₐ gives M." }),
      ],
      exam: [
        idea("Which cell? Which volume?", r`Z = \dfrac{\rho\,a^3 N_A}{M} \qquad a^3 = \dfrac{Z\,M}{\rho\,N_A}`, ["Z = 1: simple cubic. 2: bcc. 4: fcc.", "Round Z to the nearest whole number.", r`A cell volume is near $10^{-23}$ to $10^{-22}\ \text{cm}^3$.`], columns(["sc", [[1, "1"]]], ["bcc", [[2, "2"]]], ["fcc", [[4, "4"]]])),
        q("c244519b-cb02-430f-b1fe-8d3e01edffa0", after(cell(2, "M = 120", "a = 400 pm", "Z = 2, bcc")), { trap: "Do not stop at the number 2. The question asks the type." }),
        q("f8e2d2ca-c34c-4067-ad97-b58c87e21355", after(cell(4, "cell 1.792 × 10⁻²²", "atom 4.4 × 10⁻²³", "Z = 4, fcc")), { faster: "Mass of cell ÷ mass of one atom = Z. No other data needed." }),
        q("1cd54768-c5a1-4716-9fab-e0ab77390f2b", after(cell(2, "M = 56", "ρNₐ = 4.8 × 10²⁴", "V = 2.33 × 10⁻²³"))),
        challenge("a176d857-fbc5-4da7-a101-306ebd799802", after(ab("centre", 8, "corners: 1", "centre: 1")), { trap: "Corner ions and centre ion differ, so one formula unit: Z = 1, not bcc Z = 2." }),
      ],
      close: [
        wrong("Nₐ twice", r`$a^3 N_A$ is given, and we divide by $N_A$ again.`, r`$\rho = \dfrac{ZM}{a^3 N_A}$. The lump already has $N_A$.`, cell(4, "Z M", "a³Nₐ", "ρ")),
        recap(r`$\rho = ZM / a^3 N_A$.`, "Z: sc 1, bcc 2, fcc 4.", "pm to cm before cubing.", "Asked the type? Name it."),
        ...homework("40f0808e-aaad-4092-b656-5b9a05472ef5", "62c0aeb9-8fff-43c1-96ed-97a77d28277a", "946d5def-e1f5-43e3-8287-91cee9793c3f", "63191176-859d-4d62-80b1-c3d400edc022", "228a7d72-5207-40ed-bb1c-1b1940396a13", "ac73755d-d85e-47b1-8956-7fbb0f974976"),
      ],
    },
    {
      title: "Counting cells, atoms and voids",
      goal: "Count unit cells, atoms and voids in a sample, and find a formula from the voids filled.",
      recall: [
        ask("Moles to atoms", "How many atoms are in 0.5 mol?", r`$3.011 \times 10^{23}$`),
        ask("Mass of one cell", r`$\rho = 10\ \text{g cm}^{-3}$, $a^3 = 3 \times 10^{-23}\ \text{cm}^3$. Mass of a cell?`, r`$\rho a^3 = 3 \times 10^{-22}$ g`, undefined, after(cell(0, "ρ = 10", "a³ = 3 × 10⁻²³", "3 × 10⁻²² g"))),
      ],
      basic: [
        ask("Bricks", "A 100 g wall is made of bricks of 2 g each. How many bricks?", "100 / 2 = 50. A lump of metal is counted the same way."),
        idea("Cells and atoms in a lump", r`\text{cells} = \dfrac{w}{\rho a^3} \qquad \text{atoms} = Z \times \text{cells}`, [r`$\rho a^3$ is the mass of one cell.`, r`In a volume $V$: cells $= V / a^3$.`], heap("w grams", "ρa³ grams", 2, "cells = w / ρa³")),
        q("ecba663d-9140-4b6e-b8ce-c2e48692951d", after(heap("1 g", "2.5 × 10⁻²² g", 0, "4 × 10²¹ cells"))),
        q("1c229bba-b336-4f6e-a5d7-199729e732fa", after(heap("90 g", "1.8 × 10⁻²² g", 2, "10²⁴ atoms")), { trap: r`$5 \times 10^{23}$ is the number of cells. bcc has 2 atoms in each.` }),
        q("fc5ae8eb-f8ae-4611-ae42-678f868a1404", after(heap("1 cm³", "125 × 10⁻²⁴ cm³", 1, "8 × 10²¹ cells")), { faster: "1 / 125 = 0.008. Then fix the power of ten." }),
        q("daf8ab01-7265-4640-ba83-e9cf4b9f6d2d", after(heap("0.6 g", "3.06 × 10⁻²² g", 2, "3.92 × 10²¹ atoms")), { trap: "Stopping at the cells gives half the answer." }),
      ],
      build: [
        ask("Holes around", "How many spheres surround a tetrahedral void and an octahedral void?", "Tetrahedral 4, octahedral 6.", undefined, after(holes("tetrahedral"))),
        idea("Two kinds of void", r`N \text{ atoms} \Rightarrow N \text{ octahedral},\ 2N \text{ tetrahedral}`, [r`$N$ = moles $\times\ 6.022 \times 10^{23}$.`, "This is for close packing: ccp (fcc) and hcp."], holes("octahedral")),
        q("41afbfda-8983-4ad4-b2d4-a94a76a4b7c4", after(count(["atoms", 3], ["oct", 3], ["tet", 6])), { trap: "The second option swaps the two. Tetrahedral is the double one." }),
        q("9bae4436-227c-45da-b02f-0e7b67d4eb59", after(count(["atoms N", 2], ["oct N", 2], ["tet 2N", 4], ["all 3N", 6])), { faster: "Total voids = 3 × moles × Nₐ." }),
      ],
      exam: [
        ask("A fraction of the voids", "B makes ccp. A fills all octahedral voids. Formula?", "A : B = 1 : 1, so AB.", undefined, after(count(["B (ccp)", 4], ["oct voids", 4], ["A", 4]))),
        q("34aae99a-7d37-4b45-8b40-a08f1a10dd83", after(count(["B", 6], ["tet", 12], ["A: ⅓", 4])), { trap: r`One third of $N$ gives $\text{AB}_3$. Take one third of $2N$.` }),
        challenge("d74f96e7-945a-4c4f-a53e-4aa8119dee8c", after(count(["O", 4], ["A: ⅛ of 8", 1], ["B: ¼ of 4", 1])), { faster: "Work with one cell: 4 oxide ions, 8 tetrahedral and 4 octahedral voids." }),
      ],
      close: [
        wrong("Half the tetrahedral voids", "A fills half the tetrahedral voids, so A : B = 1 : 2.", r`Half of $2N$ is $N$. The formula is AB.`, count(["B = N", 2], ["tet = 2N", 4], ["A = half", 2])),
        recap("Cells = mass / mass of one cell.", "Atoms = Z × cells.", "Voids: N octahedral, 2N tetrahedral.", "Fraction of which void? Check first."),
        ...homework("91d5b68c-c9e7-4072-803a-9071b8ddbc6a", "77cbdc28-6691-42cc-b43a-e6eab0840054", "0bb04612-ae6d-449d-af7a-feec21e89e73", "accc2bd5-79f6-460d-aa17-c378541ce9bd", "25f174ac-91dd-489d-9a9e-c63c8d1815e3", "742f8725-edb9-4d37-aa42-5c840fb3ec78"),
      ],
    },
    {
      title: "Defects, magnets and semiconductors",
      goal: "Tell the defects apart, and pick magnetic substances and dopants.",
      recall: [
        ask("Charge", r`In NaCl, one $\text{Na}^+$ is removed. What must also go to keep it neutral?`, r`One $\text{Cl}^-$.`, undefined, after(schottky())),
        ask("Outer electrons", "How many valence electrons do Si, P and B have?", "Si 4, P 5, B 3."),
      ],
      basic: [
        ask("Ions gone", "Ions go missing from a crystal. What happens to its density?", "It falls: less mass in the same volume.", undefined, after(schottky())),
        idea("Schottky and Frenkel", undefined, ["Schottky: equal cations and anions missing. Density falls.", "Ions of similar size: NaCl, KCl, CsCl.", "Frenkel: a small ion moves to a gap. Density same.", "Very different sizes: ZnS, AgCl."], frenkel()),
        q("28bddadb-021f-483b-9c03-3de3ea429dfb", after(schottky()), { trap: "Density stays the same in Frenkel, not in Schottky." }),
        q("a1645d52-6945-40b2-a55c-5901fc9482bb", after(frenkel()), { faster: "An ion of the crystal itself moved into a gap: Frenkel. An impurity is a foreign atom." }),
        q("995f0a81-2ed2-4d69-88fd-7af8f3e88728", { faster: r`Look for a small cation and a big anion: $\text{Zn}^{2+}$ in ZnS.` }),
      ],
      build: [
        ask("In the gaps or in place?", "A small carbon atom enters iron. Where can it sit?", "In the gaps between iron atoms.", undefined, after(alloy("interstitial", "Fe", "C"))),
        idea("Impurity defects", undefined, ["Substitutional: guest takes a host place. Brass: Zn in Cu.", "Interstitial: guest sits in a gap. Steel: C in Fe."], alloy("substitutional", "Cu", "Zn")),
        q("546366f4-ec21-47f1-82e2-109d483d69ab", after(alloy("interstitial", "Fe", "C")), { trap: "Brass is the substitutional one. In steel the small C sits in the gaps." }),
        idea("Doping a semiconductor", undefined, ["Group 15 (P, As, Sb): extra electron, n-type.", "Group 13 (B, Al, Ga, In): a hole, p-type.", "Band gap: metal 0, Ge 0.67, Si 1.12, diamond 5.47 eV."], doped("P", "electron")),
        q("878456b0-e309-48a5-8ff2-77c98aeadb2b", after(doped("B", "hole", "Ge")), { trap: "The word NOT matters. Three of these do give n-type." }),
      ],
      exam: [
        ask("Which is pulled hard?", "Iron and oxygen are near a magnet. Which is pulled strongly?", "Iron. Oxygen is pulled only weakly.", undefined, after(spins())),
        idea("Three magnetic kinds", undefined, ["Diamagnetic: all paired, weakly pushed away (NaCl, water).", r`Paramagnetic: unpaired, weakly pulled ($\text{O}_2$).`, r`Ferromagnetic: strongly pulled (Fe, Co, Ni, Gd, $\text{CrO}_2$).`], spins()),
        q("30d8dfa5-e783-4d8f-8c08-bfa7234040e7", { trap: r`$\text{O}_2$ is magnetic, but only paramagnetic.` }),
        q("45ad1ce5-2f33-44c6-9a66-d9c0c3680196", { trap: "Diamagnetic is pushed away, never pulled. So B and D are both false." }),
        challenge("12afa94a-1398-4490-b2d0-999e245b093d", after(gaps(["A", 5.47], ["B", 0], ["C", 1.12], ["D", 0.67])), { faster: "Best conductor: the smallest gap, zero." }),
      ],
      close: [
        wrong("Any missing ion", "An ion left its place, so it is Schottky.", "If it moved into a gap, it is Frenkel. Schottky: it is gone.", frenkel()),
        recap("Schottky: density falls. Frenkel: same.", "Brass substitutional, steel interstitial.", "Group 15 gives n, Group 13 gives p.", r`Ferromagnetic: Fe, Co, Ni, Gd, $\text{CrO}_2$.`),
        ...homework("0d6e5ab7-82f8-48b6-b7a3-f6c7e14907d4", "59511ffc-5e89-48cd-8c01-1fe0e3f09de2", "edebf2e7-b6a1-4fa8-86c4-aa91652633b2", "51a64cf6-0de9-4e4a-8d90-241c888103e3", "75692de4-3679-4505-949b-a4ba0fa2239f", "3b8f12ea-43a0-47a1-9b42-6c8f1f3a90e4"),
      ],
    },
  ]
);
