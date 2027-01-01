/**
 * Class slide pictures of molecules (MHT-CET Chemistry). Every function returns
 * a FigurePicture. Most take one or more molecules as separate arguments and
 * set them side by side (a new row when they do not fit), one step each.
 * Labels are plain text: CH₃, NO₂, OH⁻. `ink` 0 is blue, 1 orange.
 */
import { circle, figure, line, poly, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
type Line = { step?: number; ink?: number; dashed?: boolean };
type Part = { shapes: Shape[]; name?: string };

// ---------- the small pieces ----------

const wide = (t: string) => [...t].reduce((s, c) => s + (/[₀-₉⁺⁻²³]/.test(c) ? 9 : /[MW]/.test(c) ? 21 : /[A-Z]/.test(c) ? 17.5 : /[iIl\-(),. ]/.test(c) ? 8 : 13), 0);
const add = (p: Point, deg: number, far: number): Point => [p[0] + far * Math.cos((deg * Math.PI) / 180), p[1] - far * Math.sin((deg * Math.PI) / 180)];
/** How far from the middle of a label a line in this direction may start. */
const clear = (t: string, dx: number, dy: number) => (t ? Math.min((wide(t) / 2 + 5) / (Math.abs(dx) || 1e-9), 16 / (Math.abs(dy) || 1e-9)) : 0);

/** A bond from a to b, stopping short of the labels there. `order` 2 or 3: side by side lines. */
function bond(a: Point, b: Point, from = "", to = "", order = 1, look: Line = {}): Shape[] {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  const [s, e] = [clear(from, ux, uy), d - clear(to, ux, uy)];
  const offs = order === 2 ? [-4.5, 4.5] : order === 3 ? [-8, 0, 8] : [0];
  return offs.map((o) => line([a[0] + ux * s - uy * o, a[1] + uy * s + ux * o], [a[0] + ux * e - uy * o, a[1] + uy * e + ux * o], look));
}
/** A solid wedge: towards the reader. */
function wedge(a: Point, b: Point, from = "", to = "", look: Line = {}): Shape[] {
  const [[p, q]] = bond(a, b, from, to).map((l) => (l as Extract<Shape, { type: "line" }>).at);
  const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const [nx, ny] = [-(q[1] - p[1]) / d, (q[0] - p[0]) / d];
  const end = (o: number): Point => [q[0] + nx * o, q[1] + ny * o];
  return [poly([p, end(7), end(-7)], { step: look.step }), ...[-4.5, -2, 0, 2, 4.5].map((o) => line(p, end(o), { step: look.step }))];
}
/** A hashed wedge: away from the reader. */
function hash(a: Point, b: Point, from = "", to = "", look: Line = {}): Shape[] {
  const [[p, q]] = bond(a, b, from, to).map((l) => (l as Extract<Shape, { type: "line" }>).at);
  const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const [nx, ny] = [-(q[1] - p[1]) / d, (q[0] - p[0]) / d];
  const n = Math.max(4, Math.round(d / 11));
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 0.7) / n;
    const m: Point = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    return line([m[0] + nx * 8 * t, m[1] + ny * 8 * t], [m[0] - nx * 8 * t, m[1] - ny * 8 * t], { step: look.step });
  });
}
const atom = (p: Point, t: string, step?: number, bold?: boolean): Shape[] => (t ? [words(p[0], p[1], t, { step, bold })] : []);
const head = (tip: Point, dx: number, dy: number, look: Line): Shape => {
  const d = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / d, dy / d];
  return line([tip[0] - ux * 13 - uy * 7, tip[1] - uy * 13 + ux * 7], tip, look) && {
    type: "line",
    at: [[tip[0] - ux * 13 - uy * 7, tip[1] - uy * 13 + ux * 7], tip, [tip[0] - ux * 13 + uy * 7, tip[1] - uy * 13 - ux * 7]],
    ...look,
  };
};
const curve = (a: Point, b: Point, bend: number): Point[] => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const c: Point = [(a[0] + b[0]) / 2 + ((b[1] - a[1]) / d) * bend * 2, (a[1] + b[1]) / 2 - ((b[0] - a[0]) / d) * bend * 2];
  return Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * c[k] + t ** 2 * b[k]) as Point;
  });
};
/**
 * An electron-pair arrow (orange): from, to, and how far it bows to the left of the way it goes (minus: to the right).
 * e.g. curly([100, 80], [180, 80], 30, 2)
 */
export function curly(from: Point, to: Point, bend: number, step?: number): Shape[] {
  const at = curve(from, to, bend);
  const [p, q] = [at[14], at[16]];
  return [{ type: "line", at, step, ink: 1 }, head(q, q[0] - p[0], q[1] - p[1], { step, ink: 1 })];
}
/** Two dots, facing `deg` (0 right, 90 up) from an atom at p. */
const dots = (p: Point, deg: number, far: number, step?: number): Shape[] => {
  const m = add(p, deg, far);
  return [-6, 6].map((o) => circle(...add(m, deg + 90, o), 2.5, { fill: "black", step }));
};

// ---------- setting parts out ----------

const points = (s: Shape): Point[] => {
  if (s.type === "poly" || s.type === "line") return s.at;
  if (s.type === "circle" || s.type === "sector") return [[s.x - s.r, s.y - s.r], [s.x + s.r, s.y + s.r]];
  const w = wide(s.text);
  const left = s.side === "start" ? s.x : s.side === "end" ? s.x - w : s.x - w / 2;
  return [[left, s.y - 13], [left + w, s.y + 13]];
};
function bounds(shapes: Shape[]) {
  const all = shapes.flatMap(points);
  if (!all.length) return { x0: 0, x1: 0, y0: 0, y1: 0 };
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
}
const move = (s: Shape, dx: number, dy: number, step?: number): Shape => {
  const m = step === undefined ? s : { ...s, step };
  if (m.type === "poly" || m.type === "line") return { ...m, at: m.at.map(([x, y]) => [+(x + dx).toFixed(1), +(y + dy).toFixed(1)] as Point) };
  return { ...m, x: +(m.x + dx).toFixed(1), y: +(m.y + dy).toFixed(1) };
};
/** Each part with its name under it, side by side and wrapped into rows, all centred. */
function lay(alt: string, parts: Part[], gap = 44): FigurePicture {
  const many = parts.length > 1;
  const sized = parts.map((p, i) => {
    const b = bounds(p.shapes);
    const name = p.name ?? "";
    const w = Math.max(b.x1 - b.x0, wide(name));
    if (w > 556) throw new Error(`Too wide for one picture (${Math.round(w)}): use shorter labels or fewer atoms. ${alt}`);
    return { ...p, b, w, h: b.y1 - b.y0, step: many ? i + 1 : undefined };
  });
  const rows: (typeof sized)[] = [];
  let used = 0;
  for (const p of sized) {
    if (!rows.length || used + gap + p.w > 556) {
      rows.push([p]);
      used = p.w;
    } else {
      rows[rows.length - 1].push(p);
      used += gap + p.w;
    }
  }
  let y = 10;
  const shapes: Shape[] = [];
  for (const row of rows) {
    const total = row.reduce((s, p) => s + p.w, 0) + gap * (row.length - 1);
    const tall = Math.max(...row.map((p) => p.h));
    const named = row.some((p) => p.name);
    let x = (560 - total) / 2;
    for (const p of row) {
      const dx = x + (p.w - (p.b.x1 - p.b.x0)) / 2 - p.b.x0;
      shapes.push(...p.shapes.map((s) => move(s, dx, y + (tall - p.h) / 2 - p.b.y0, p.step)));
      if (p.name) shapes.push(words(x + p.w / 2, y + tall + 22, p.name, { bold: true, step: p.step }));
      x += p.w + gap;
    }
    y += tall + (named ? 40 : 0) + 18;
  }
  return figure(alt, Math.round(y - 4), shapes);
}
const named = (what: string, list: { name?: string }[], extra: (i: number) => string = () => "") =>
  `${what}: ${list.map((m, i) => [m.name, extra(i)].filter(Boolean).join(", ")).join("; ")}.`;

// ---------- chains ----------

export type Chain = {
  /** The groups from left to right: "CH₃", "CH", "CHO". */
  atoms: string[];
  /** Order of each bond between neighbours; 1 where not given. */
  bonds?: number[];
  /** Groups above or below, by carbon position counted from the LEFT (1, 2, ...). "=O" is a double bond. */
  up?: Record<number, string>;
  down?: Record<number, string>;
  /** Carbon numbers under the chain; "reverse" counts from the right. */
  numbers?: boolean | "reverse";
  /** Positions (from the left) shown orange: the chain that counts, or a group. */
  mark?: number[];
  name?: string;
};
type Opts = { open?: boolean; inkBonds?: number[] };
function chainShapes(c: Chain, opts: Opts = {}): { shapes: Shape[]; x: number[] } {
  const n = c.atoms.length;
  const branch = (i: number) => Math.max(0, ...[c.up?.[i + 1], c.down?.[i + 1]].map((g) => (g ? wide(g.replace("=", "")) : 0)));
  const half = (i: number) => Math.max(wide(c.atoms[i]), branch(i)) / 2;
  const base = c.atoms.reduce((s, _, i) => s + (i ? Math.max(wide(c.atoms[i - 1]) / 2 + wide(c.atoms[i]) / 2, half(i - 1) + half(i) - 20) : 0), 0);
  const spare = 540 - base - (wide(c.atoms[0]) + wide(c.atoms[n - 1])) / 2 - (opts.open ? 70 : 0);
  const len = Math.max(16, Math.min(40, spare / Math.max(1, n - 1)));
  const x: number[] = [0];
  for (let i = 1; i < n; i++) x.push(x[i - 1] + len + Math.max(wide(c.atoms[i - 1]) / 2 + wide(c.atoms[i]) / 2, half(i - 1) + half(i) - len / 2));
  const marked = (p: number) => c.mark?.includes(p);
  const shapes: Shape[] = c.atoms.flatMap((a, i) => [
    ...atom([x[i], 0], a, undefined, marked(i + 1)),
    ...(i ? bond([x[i - 1], 0], [x[i], 0], c.atoms[i - 1], a, c.bonds?.[i - 1] ?? 1, opts.inkBonds?.includes(i) || (marked(i) && marked(i + 1)) ? { ink: 1 } : {}) : []),
  ]);
  for (const [side, way] of [[c.up, -1], [c.down, 1]] as const) {
    for (const [pos, raw] of Object.entries(side ?? {})) {
      const i = +pos - 1;
      if (i < 0 || i >= n) throw new Error(`No atom ${pos} in this chain`);
      const g = raw.replace(/^=/, "");
      shapes.push(...bond([x[i], 0], [x[i], 56 * way], c.atoms[i], g, raw.startsWith("=") ? 2 : 1), ...atom([x[i], 56 * way], g));
    }
  }
  if (c.numbers) {
    const y = c.down && Object.keys(c.down).length ? 90 : 34;
    // Carbons only: a group without C in it (OH, NH₂, Cl) is not counted.
    const carbons = c.atoms.flatMap((a, i) => (/C(?![a-z])/.test(a) ? [i] : []));
    if (c.numbers === "reverse") carbons.reverse();
    carbons.forEach((i, k) => shapes.push(words(x[i], y, `${k + 1}`, { bold: true })));
  }
  return { shapes, x };
}
/**
 * Condensed structures. e.g. condensed({ atoms: ["CH₃","CH","CH₂","CH₃"], down: { 2: "OH" }, numbers: true, name: "butan-2-ol" })
 */
export function condensed(...mols: Chain[]): FigurePicture {
  return lay(
    named("Condensed structures", mols, (i) => mols[i].atoms.join("-") + Object.entries({ ...mols[i].up, ...mols[i].down }).map(([p, g]) => `, ${g} on atom ${p}`).join("")),
    mols.map((c) => ({ shapes: chainShapes(c).shapes, name: c.name })),
  );
}

export type Zig = {
  carbons: number;
  /** Double or triple bonds: { 2: 2 } is a double bond from carbon 2 to 3. */
  bonds?: Record<number, 2 | 3>;
  /** Groups on a carbon: { 3: "CH₃" } or { 2: ["CH₃","CH₃"] }. */
  subs?: Record<number, string | string[]>;
  /** Carbon numbers; "reverse" counts from the right. */
  numbers?: boolean | "reverse";
  /** Carbons whose joining bonds are orange: the parent chain. */
  mark?: number[];
  name?: string;
};
function zigShapes(z: Zig): Shape[] {
  const n = z.carbons;
  const L = Math.min(66, 460 / Math.max(1, n - 1));
  const at: Point[] = [[0, 0]];
  let up = true;
  for (let i = 1; i < n; i++) {
    // A triple bond and its neighbours lie in one line.
    const straight = i > 1 && (z.bonds?.[i] === 3 || z.bonds?.[i - 1] === 3);
    if (i > 1 && !straight) up = !up;
    at.push(add(at[i - 1], up ? 30 : -30, L));
  }
  const marked = (p: number) => z.mark?.includes(p);
  const shapes: Shape[] = at.slice(1).flatMap((p, i) => bond(at[i], p, "", "", z.bonds?.[i + 1] ?? 1, marked(i + 1) && marked(i + 2) ? { ink: 1 } : {}));
  if (n === 1) shapes.push(circle(0, 0, 3, { fill: "black" }));
  const order = z.numbers === "reverse" ? [...at.keys()].reverse() : [...at.keys()];
  const away = at.map((p, i) => {
    const near = [at[i - 1], at[i + 1]].filter(Boolean);
    const my = near.reduce((s, q) => s + q[1], 0) / (near.length || 1);
    return p[1] <= my ? 1 : -1;
  });
  for (const [pos, raw] of Object.entries(z.subs ?? {})) {
    const i = +pos - 1;
    if (i < 0 || i >= n) throw new Error(`No carbon ${pos}`);
    const list = [raw].flat();
    const ways = list.length === 1 ? [90] : list.length === 2 ? [128, 52] : [140, 90, 40];
    list.forEach((raw2, k) => {
      const g = raw2.replace(/^=/, "");
      const p = add(at[i], ways[k] * away[i], list.length === 3 ? 72 : 62);
      shapes.push(...bond(at[i], p, "", g, raw2.startsWith("=") ? 2 : 1), ...atom(p, g));
    });
  }
  if (z.numbers) order.forEach((i, k) => shapes.push(words(at[i][0], at[i][1] - away[i] * (z.subs?.[i + 1] ? -27 : 25), `${k + 1}`, { bold: true })));
  return shapes;
}
/** Zigzag (bond-line) structures. e.g. zigzag({ carbons: 5, bonds: { 1: 2 }, subs: { 4: "CH₃" }, numbers: true, name: "4-methylpent-1-ene" }) */
export function zigzag(...mols: Zig[]): FigurePicture {
  return lay(
    named("Zigzag structures", mols, (i) => `${mols[i].carbons} carbons` + Object.entries(mols[i].subs ?? {}).map(([p, g]) => `, ${[g].flat().join(" and ")} on carbon ${p}`).join("") + Object.entries(mols[i].bonds ?? {}).map(([p, o]) => `, ${o === 2 ? "double" : "triple"} bond after carbon ${p}`).join("")),
    mols.map((z) => ({ shapes: zigShapes(z), name: z.name })),
  );
}

// ---------- rings ----------

export type Ring = {
  /** Atoms in the ring, 3 to 8; 6 when not given. Position 1 is at the top, then clockwise. */
  size?: number;
  /** Benzene: three double bonds, or "circle". */
  aromatic?: boolean | "circle";
  /** Double bonds: 1 is the bond from position 1 to 2. */
  double?: number[];
  /** Atoms that are not carbon: { 1: "O" }. */
  atoms?: Record<number, string>;
  /** Groups outside the ring: { 1: "OH", 4: "NO₂" }; "=O" is a double bond; two on one atom: ["CH₃","CH₃"]. */
  subs?: Record<number, string | string[]>;
  numbers?: boolean;
  /** Writes o, m and p inside a benzene ring, seen from position 1. */
  positions?: boolean;
  /** Positions with an orange ring round them. */
  mark?: number[];
  name?: string;
};
function ringShapes(r: Ring): Shape[] {
  const n = r.size ?? 6;
  const R = r.positions || r.numbers ? 70 : n > 6 ? 70 : n < 5 ? 48 : 56;
  const angle = (i: number) => 90 - (360 / n) * i;
  const at = Array.from({ length: n }, (_, i) => add([0, 0], angle(i), R));
  const label = (i: number) => r.atoms?.[i + 1] ?? "";
  const doubles = r.aromatic === true ? [1, 3, 5] : (r.double ?? []);
  const shapes: Shape[] = at.flatMap((p, i) => {
    const j = (i + 1) % n;
    const inner = doubles.includes(i + 1) ? bond(add([0, 0], angle(i), R - 12), add([0, 0], angle(j), R - 12), label(i), label(j)) : [];
    const main = bond(p, at[j], label(i), label(j));
    if (inner.length) {
      const l = inner[0] as Extract<Shape, { type: "line" }>;
      const [a, b] = l.at;
      l.at = [[a[0] + (b[0] - a[0]) * 0.07, a[1] + (b[1] - a[1]) * 0.07], [b[0] - (b[0] - a[0]) * 0.07, b[1] - (b[1] - a[1]) * 0.07]];
    }
    return [...main, ...inner, ...atom(p, label(i))];
  });
  if (r.aromatic === "circle") shapes.push(circle(0, 0, R * 0.55));
  for (const [pos, raw] of Object.entries(r.subs ?? {})) {
    const i = +pos - 1;
    if (i < 0 || i >= n) throw new Error(`No position ${pos}`);
    const list = [raw].flat();
    list.forEach((raw2, k) => {
      const g = raw2.replace(/^=/, "");
      const deg = angle(i) + (list.length > 1 ? (k ? -32 : 32) : 0);
      const c = Math.cos((deg * Math.PI) / 180);
      const p = add(at[i], deg, 44 + Math.abs(c) * Math.max(0, wide(g) / 2 - 12));
      shapes.push(...bond(at[i], p, label(i), g, raw2.startsWith("=") ? 2 : 1), ...atom(p, g, undefined, false));
    });
  }
  if (r.numbers) at.forEach((_, i) => shapes.push(words(...add([0, 0], angle(i), R - 28), `${i + 1}`, { bold: true })));
  if (r.positions) at.forEach((_, i) => i && shapes.push(words(...add([0, 0], angle(i), R - 29), ["", "o", "m", "p", "m", "o"][i], { bold: true })));
  for (const m of r.mark ?? []) shapes.push(circle(...at[m - 1], 13, { ink: 1 }));
  return shapes;
}
const ringSays = (r: Ring) =>
  `${r.aromatic ? "benzene ring" : `${r.size ?? 6}-membered ring`}${Object.entries(r.atoms ?? {}).map(([p, g]) => `, ${g} at ${p}`).join("")}${Object.entries(r.subs ?? {}).map(([p, g]) => `, ${[g].flat().join(" and ")} at ${p}`).join("")}`;
/** Any rings. e.g. ring({ size: 6, subs: { 1: "OH" }, name: "cyclohexanol" }, { size: 5, atoms: { 1: "NH" }, double: [2, 4], name: "pyrrole" }) */
export function ring(...mols: Ring[]): FigurePicture {
  return lay(named("Rings", mols, (i) => ringSays(mols[i])), mols.map((r) => ({ shapes: ringShapes(r), name: r.name })));
}
/**
 * Benzene rings; position 1 is the top, 2 ortho, 3 meta, 4 para.
 * e.g. benzene({ groups: { 1: "OH", 2: "NO₂" }, name: "o-nitrophenol" }, { groups: { 1: "OH" }, positions: true })
 */
export function benzene(...mols: { groups: Record<number, string>; name?: string; numbers?: boolean; positions?: boolean; mark?: number[] }[]): FigurePicture {
  return ring(...mols.map(({ groups, ...m }) => ({ ...m, aromatic: true, subs: groups })));
}

// ---------- sugars ----------

export type Sugar = {
  /** 6: pyranose (C1 to C5 and O). 5: furanose (C1 to C4 and O), C1 at the right. */
  size: 5 | 6;
  /** Groups above and below, by carbon number. For a furanose, 5 is not a ring carbon: put CH₂OH on 1 or 4. */
  up?: Record<number, string>;
  down?: Record<number, string>;
  name?: string;
};
/** `hang` -1 or 1: only that outer corner writes long groups outwards (the other has a ring beside it). */
function sugarShapes(s: Sugar, skip: [number, "up" | "down"][] = [], hang = 0) {
  // Ring places, carbon 1 first; then the oxygen. Tall enough for a group above C3 and one below C5.
  const carbons: Point[] = s.size === 6 ? [[108, 0], [54, 55], [-54, 55], [-108, 0], [-50, -55]] : [[88, -6], [50, 50], [-50, 50], [-88, -6]];
  const o: Point = s.size === 6 ? [52, -55] : [0, -50];
  const loop = [o, ...carbons];
  const shapes: Shape[] = loop.flatMap((p, i) => {
    const j = (i + 1) % loop.length;
    // The edge nearest the reader is blue.
    return bond(p, loop[j], i === 0 ? "O" : "", j === 0 ? "O" : "", 1, i === 2 ? { ink: 0 } : {});
  });
  shapes.push(...atom(o, "O"));
  carbons.forEach((p, i) => {
    for (const [side, way] of [["up", -1], ["down", 1]] as const) {
      const g = s[side]?.[i + 1];
      if (!g || skip.some(([c, w]) => c === i + 1 && w === side)) continue;
      const end: Point = [p[0], p[1] + way * 40];
      // A long group on an outer corner is written outwards, clear of the ring.
      const out = wide(g) > 40 && Math.abs(p[0]) > 80 && Math.sign(p[0]) !== -hang ? Math.sign(p[0]) : 0;
      shapes.push(line(p, [p[0], end[1] - way * 15]), words(end[0] - out * 9, end[1], g, out ? { side: out > 0 ? "start" : "end" } : {}));
    }
  });
  return { shapes, carbons };
}
/** Haworth sugar rings. e.g. haworth({ size: 6, up: { 5: "CH₂OH", 3: "OH" }, down: { 1: "OH", 2: "OH", 4: "OH" }, name: "α-D-glucose" }) */
export function haworth(...sugars: Sugar[]): FigurePicture {
  return lay(
    named("Haworth rings", sugars, (i) => (["up", "down"] as const).map((w) => `${w}: ${Object.entries(sugars[i][w] ?? {}).map(([c, g]) => `${g} on C${c}`).join(", ")}`).join("; ")),
    sugars.map((s) => ({ shapes: sugarShapes(s).shapes, name: s.name })),
  );
}
/**
 * Two sugar rings joined through O: carbon `from` (1) of the left ring to carbon `to` (4) of the right, both bonds `way` (down = α from C1).
 * For to: 4 the right ring is a pyranose; for sucrose use to: 2 with a furanose (its C2 is carbon 1 here, at the right).
 */
export function glycoside(left: Sugar, right: Sugar, opts: { from?: number; to?: number; way?: "up" | "down"; name?: string } = {}): FigurePicture {
  const { from = 1, to = 4, way = "down", name } = opts;
  const dir = way === "down" ? 1 : -1;
  const a = sugarShapes(left, [[from, way]], -1);
  // Sucrose: the second ring's anomeric carbon faces left, so it is drawn mirrored.
  const mirrored = right.size === 5 && to === 2;
  const slot = mirrored ? 1 : to;
  const b = sugarShapes(right, [[slot, way]], mirrored ? -1 : 1);
  const flipped = mirrored ? b.shapes.map((s): Shape => (s.type === "poly" || s.type === "line" ? { ...s, at: s.at.map(([x, y]) => [-x, y] as Point) } : s.type === "words" && s.side && s.side !== "middle" ? { ...s, x: -s.x, side: s.side === "start" ? "end" : "start" } : { ...s, x: -s.x })) : b.shapes;
  const p = a.carbons[from - 1];
  const q: Point = mirrored ? [-b.carbons[0][0], b.carbons[0][1]] : b.carbons[to - 1];
  const dx = Math.max(bounds(a.shapes).x1 - bounds(flipped).x0 + 14, p[0] - q[0] + 70);
  const dy = p[1] - q[1];
  const moved = flipped.map((s) => move(s, dx, dy));
  const end: Point = [q[0] + dx, q[1] + dy];
  const y = p[1] + dir * 66;
  const o: Point = [(p[0] + end[0]) / 2, y];
  const join: Shape[] = [line(p, [p[0], y], { ink: 1 }), line([p[0], y], [o[0] - 14, y], { ink: 1 }), line([o[0] + 14, y], [end[0], y], { ink: 1 }), line([end[0], y], end, { ink: 1 }), words(o[0], o[1], "O", { bold: true })];
  return lay(`Two sugar rings joined through oxygen, C${from} to C${to}${name ? `: ${name}` : ""}.`, [{ shapes: [...a.shapes, ...moved, ...join], name }]);
}

export type Fischer = {
  top: string;
  /** Each carbon in the middle, from the top: [left, right]. */
  rows: [string, string][];
  bottom: string;
  numbers?: boolean;
  /** Rows (1, 2, ...) shown orange. */
  mark?: number[];
  name?: string;
};
/** Open-chain Fischer forms. e.g. fischer({ top: "CHO", rows: [["H","OH"],["HO","H"]], bottom: "CH₂OH", name: "D-..." }) */
export function fischer(...mols: Fischer[]): FigurePicture {
  return lay(
    named("Fischer projections", mols, (i) => `${mols[i].top} at the top, then ${mols[i].rows.map((r) => `${r[0]} left ${r[1]} right`).join(", ")}, ${mols[i].bottom} at the bottom`),
    mols.map((f) => {
      const gap = f.rows.length > 3 ? 36 : 46;
      const end = (f.rows.length + 1) * gap;
      const shapes: Shape[] = [words(0, 0, f.top), words(0, end, f.bottom), line([0, 15], [0, end - 15])];
      f.rows.forEach(([l, r], i) => {
        const y = (i + 1) * gap;
        const ink = f.mark?.includes(i + 1) ? { ink: 1 } : {};
        shapes.push(line([-36, y], [36, y], ink), words(-44, y, l, { side: "end" }), words(44, y, r, { side: "start" }));
      });
      if (f.numbers) {
        const x = Math.min(-44 - Math.max(...f.rows.map((r) => wide(r[0]))), -Math.max(wide(f.top), wide(f.bottom)) / 2) - 22;
        for (let i = 0; i <= f.rows.length + 1; i++) shapes.push(words(x, i * gap, `${i + 1}`, { bold: true }));
      }
      return { shapes, name: f.name };
    }),
    56,
  );
}

// ---------- shape in space ----------

/** Double bonds with two groups at each end [top, bottom], for cis and trans. e.g. alkene({ left: ["CH₃","H"], right: ["CH₃","H"], name: "cis" }) */
export function alkene(...mols: { left: [string, string]; right: [string, string]; name?: string; mark?: string[] }[]): FigurePicture {
  return lay(
    named("Groups round a double bond", mols, (i) => `left ${mols[i].left.join(" above ")}, right ${mols[i].right.join(" above ")}`),
    mols.map((m) => {
      const [a, b]: Point[] = [[0, 0], [62, 0]];
      const shapes: Shape[] = [...atom(a, "C"), ...atom(b, "C"), ...bond(a, b, "C", "C", 2)];
      ([[a, m.left, [125, 235]], [b, m.right, [55, -55]]] as const).forEach(([c, list, ways]) =>
        list.forEach((g, i) => {
          const p = add(c, ways[i], 58);
          p[0] += Math.sign(p[0] - c[0]) * Math.max(0, wide(g) / 2 - 14);
          shapes.push(...bond(c, p, "C", g, 1, m.mark?.includes(g) ? { ink: 1 } : {}), ...atom(p, g, undefined, m.mark?.includes(g)));
        }),
      );
      return { shapes, name: m.name };
    }),
  );
}

/**
 * A carbon in space: groups [up, left in the page, wedge to you, dash away]. mirror: true adds the mirror image.
 * e.g. tetrahedral({ groups: ["COOH", "H", "OH", "CH₃"], mirror: true })
 */
export function tetrahedral(...mols: { centre?: string; groups: [string, string, string, string]; mirror?: boolean; name?: string }[]): FigurePicture {
  const one = (m: (typeof mols)[number], flip: 1 | -1): Shape[] => {
    const c = m.centre ?? "C";
    const at = ([deg, far]: [number, number], g: string): Point => {
      const p = add([0, 0], deg, far);
      return [flip * (p[0] + Math.sign(Math.round(p[0])) * Math.max(0, wide(g) / 2 - 14)), p[1]];
    };
    const [up, left, front, back] = m.groups;
    const p = [at([90, 78], up), at([200, 80], left), at([295, 82], front), at([350, 86], back)];
    return [...atom([0, 0], c), ...bond([0, 0], p[0], c, up), ...bond([0, 0], p[1], c, left), ...wedge([0, 0], p[2], c, front), ...hash([0, 0], p[3], c, back), ...m.groups.flatMap((g, i) => atom(p[i], g))];
  };
  const parts = mols.flatMap((m): Part[] => {
    if (!m.mirror) return [{ shapes: one(m, 1), name: m.name }];
    const [a, b] = [one(m, 1), one(m, -1)];
    const dx = bounds(a).x1 - bounds(b).x0 + 60;
    const mid = bounds(a).x1 + 30;
    return [{ shapes: [...a, line([mid, -95], [mid, 95], { dashed: true, step: 2 }), ...b.map((s) => move(s, dx, 0, 3))], name: m.name }];
  });
  return lay(named("A carbon with four groups in space", mols, (i) => `${mols[i].groups.join(", ")}${mols[i].mirror ? ", and its mirror image" : ""}`), parts);
}

/** Newman views: three groups on the front carbon and three on the back; angle between front[0] and back[0] (60 staggered, 0 eclipsed, 180 anti). */
export function newman(...mols: { front: [string, string, string]; back: [string, string, string]; angle?: number; name?: string }[]): FigurePicture {
  return lay(
    named("Newman projections", mols, (i) => `front ${mols[i].front.join(", ")}, back ${mols[i].back.join(", ")}, turned ${mols[i].angle ?? 60} degrees`),
    mols.map((m) => {
      const turn = m.angle ?? 60;
      // Dead eclipsed would hide the back labels: lean them a little.
      const lean = ((turn % 120) + 120) % 120;
      const seen = lean < 24 ? turn + (24 - lean) : lean > 96 ? turn - (lean - 96) : turn;
      const shapes: Shape[] = [circle(0, 0, 40)];
      m.back.forEach((g, i) => {
        const deg = 90 - 120 * i - seen;
        const p = add([0, 0], deg, 82 + Math.abs(Math.cos((deg * Math.PI) / 180)) * Math.max(0, wide(g) / 2 - 10));
        shapes.push(...bond(add([0, 0], deg, 40), p, "", g, 1, { step: 2 }), words(p[0], p[1], g, { step: 2 }));
      });
      m.front.forEach((g, i) => {
        const deg = 90 - 120 * i;
        const p = add([0, 0], deg, 82 + Math.abs(Math.cos((deg * Math.PI) / 180)) * Math.max(0, wide(g) / 2 - 10));
        shapes.push(...bond([0, 0], p, "", g, 1, { ink: 0 }), words(p[0], p[1], g, { bold: true }));
      });
      shapes.push(circle(0, 0, 5, { fill: "black" }));
      return { shapes, name: m.name };
    }),
  );
}

type Arm = [deg: number, kind: "flat" | "front" | "back" | "pair"];
const ARMS = {
  linear: { angle: "180°", between: [0, 1], arms: [[180, "flat"], [0, "flat"]] },
  bent: { angle: "104.5°", between: [0, 1], arms: [[218, "flat"], [322, "flat"], [50, "pair"], [130, "pair"]] },
  "bent, one lone pair": { angle: "119°", between: [0, 1], arms: [[212, "flat"], [328, "flat"], [90, "pair"]] },
  "trigonal planar": { angle: "120°", between: [1, 2], arms: [[90, "flat"], [210, "flat"], [330, "flat"]] },
  pyramidal: { angle: "107°", between: [0, 1], arms: [[207, "flat"], [287, "front"], [342, "back"], [90, "pair"]] },
  tetrahedral: { angle: "109.5°", between: [0, 1], arms: [[90, "flat"], [205, "flat"], [292, "front"], [345, "back"]] },
  "see-saw": { angle: "", between: [0, 2], arms: [[90, "flat"], [270, "flat"], [325, "front"], [32, "back"], [180, "pair"]] },
  "T-shape": { angle: "90°", between: [0, 2], arms: [[90, "flat"], [270, "flat"], [0, "flat"], [147, "pair"], [213, "pair"]] },
  "linear, three lone pairs": { angle: "180°", between: [], arms: [[90, "flat"], [270, "flat"], [0, "pair"], [145, "pair"], [215, "pair"]] },
  "trigonal bipyramidal": { angle: "90°, 120°", between: [0, 2], arms: [[90, "flat"], [270, "flat"], [180, "flat"], [325, "front"], [32, "back"]] },
  octahedral: { angle: "90°", between: [0, 3], arms: [[90, "flat"], [270, "flat"], [207, "front"], [333, "front"], [27, "back"], [153, "back"]] },
  "square pyramidal": { angle: "", between: [0, 3], arms: [[90, "flat"], [207, "front"], [333, "front"], [27, "back"], [153, "back"], [270, "pair"]] },
  "square planar": { angle: "90°", between: [], arms: [[207, "front"], [333, "front"], [27, "back"], [153, "back"], [90, "pair"], [270, "pair"]] },
} satisfies Record<string, { angle: string; between: number[]; arms: Arm[] }>;
export type ShapeName = keyof typeof ARMS;
export const SHAPES = Object.keys(ARMS) as ShapeName[];
/** A lobe holding a lone pair. */
const lobe = (deg: number, step: number): Shape[] => {
  const side = (t: number, s: number) => add(add([0, 0], deg, 19 + 43 * t), deg + 90, s * 17 * Math.sin(Math.PI * t) ** 0.8);
  const ts = Array.from({ length: 9 }, (_, i) => i / 8);
  return [poly([...ts.map((t) => side(t, 1)), ...[...ts].reverse().map((t) => side(t, -1))], { fill: 1, step }), ...dots([0, 0], deg, 47, step)];
};
/**
 * VSEPR shapes with lone pairs and bond angle. Shapes are the keys in SHAPES.
 * e.g. vsepr({ shape: "pyramidal", centre: "N", outer: "H", name: "NH₃" }); outer may be a list; angle: false hides it, or give text.
 */
export function vsepr(...mols: { shape: ShapeName; centre: string; outer: string | string[]; angle?: string | boolean; name?: string }[]): FigurePicture {
  return lay(
    named("Shapes of molecules", mols, (i) => {
      const pairs = ARMS[mols[i].shape].arms.filter((a) => a[1] === "pair").length;
      return `${mols[i].centre} with ${[mols[i].outer].flat().join(", ")} is ${mols[i].shape}, ${pairs} lone ${pairs === 1 ? "pair" : "pairs"}`;
    }),
    mols.map((m) => {
      const s = ARMS[m.shape];
      const arms = s.arms as Arm[];
      const c = m.centre;
      let k = 0;
      const shapes: Shape[] = atom([0, 0], c, undefined, true);
      const ends: Point[] = [];
      for (const [deg, kind] of arms) {
        if (kind === "pair") {
          shapes.push(...lobe(deg, 2));
          continue;
        }
        const g = Array.isArray(m.outer) ? m.outer[k++ % m.outer.length] : m.outer;
        const cos = Math.cos((deg * Math.PI) / 180);
        const p = add([0, 0], deg, 90 + Math.abs(cos) * Math.max(0, wide(g) / 2 - 10));
        ends.push(p);
        shapes.push(...(kind === "front" ? wedge : kind === "back" ? hash : bond)([0, 0], p, c, g), ...atom(p, g));
      }
      const text = m.angle === false ? "" : typeof m.angle === "string" ? m.angle : s.angle;
      const [i, j] = s.between as number[];
      // No arc where the lone pairs fill the space: the angle is only written.
      if (text && i !== undefined) {
        const a = arms[i][0];
        let sweep = ((arms[j][0] - a + 540) % 360) - 180;
        if (sweep === -180) sweep = 180;
        const arc = Array.from({ length: 13 }, (_, t) => add([0, 0], a + (sweep * t) / 12, 34));
        shapes.push({ type: "line", at: arc, ink: 1, step: 3 });
      }
      if (text) {
        // The angle is written under the molecule, so that it never sits on a bond.
        const low = Math.max(bounds(shapes).y1, 60) + 24;
        shapes.push(words(0, low, text, { bold: true, step: 3 }));
      }
      return { shapes, name: m.name };
    }),
  );
}

// ---------- complexes ----------

export type Complex = {
  shape: "octahedral" | "tetrahedral" | "square planar";
  metal: string;
  /**
   * Octahedral order: [top, bottom, front left, front right, back right, back left]; trans pairs (0,1) (2,4) (3,5); fac 0,2,3; mer 0,1,2.
   * Square planar: [front left, front right, back right, back left]; next to each other is cis, across (0,2) (1,3) is trans.
   */
  ligands: string[];
  /** Chelate rings: pairs of ligand places (from 0) joined by an arc. Write the donor atoms as ligands ("N", "O"). */
  chelate?: [number, number][];
  /** Written outside brackets: "3+", "2−". */
  charge?: string;
  /** Ligand places shown orange. */
  mark?: number[];
  name?: string;
};
function complexShapes(x: Complex): Shape[] {
  const W = Math.max(...x.ligands.map(wide));
  const X = Math.max(88, W + 42);
  const places: Point[] =
    x.shape === "octahedral"
      ? [[0, -112], [0, 112], [-X, 44], [X, 44], [X, -44], [-X, -44]]
      : x.shape === "square planar"
        ? [[-X, 48], [X * 0.75, 48], [X, -48], [-X * 0.75, -48]]
        : [[0, -96], [-X, 40], [X * 0.35, 82], [X, 16]];
  if (x.ligands.length !== places.length) throw new Error(`${x.shape} needs ${places.length} ligands`);
  const shapes: Shape[] = atom([0, 0], x.metal, undefined, true);
  if (x.shape !== "tetrahedral") {
    const q = x.shape === "octahedral" ? places.slice(2) : places;
    q.forEach((p, i) => {
      const j = (i + 1) % 4;
      const [a, b] = x.shape === "octahedral" ? [i + 2, j + 2] : [i, j];
      shapes.push(...bond(p, q[j], x.ligands[a], x.ligands[b], 1, { dashed: true }));
    });
  }
  places.forEach((p, i) => {
    const look = x.mark?.includes(i) ? { ink: 1 } : {};
    const solid = x.shape === "tetrahedral" && i === 2;
    const behind = x.shape === "tetrahedral" && i === 3;
    const to = x.ligands[i];
    const joint = solid ? wedge([0, 0], p, x.metal, to, look) : behind ? hash([0, 0], p, x.metal, to, look) : bond([0, 0], p, x.metal, to, 1, look);
    shapes.push(...joint, ...atom(p, to, undefined, x.mark?.includes(i)));
  });
  for (const [i, j] of x.chelate ?? []) {
    const [a, b] = [places[i], places[j]];
    const across = x.shape === "octahedral" ? ["0,1", "2,4", "3,5"] : x.shape === "square planar" ? ["0,2", "1,3"] : [];
    if (!a || !b || i === j || across.includes(`${Math.min(i, j)},${Math.max(i, j)}`)) throw new Error("A chelate ring joins two places next to each other");
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    // Does a path run through a ligand's name or the metal?
    const names: [Point, string][] = [[[0, 0], x.metal], ...places.map((p, k): [Point, string] => [p, x.ligands[k]])];
    const inName = (p: Point, [c, t]: [Point, string]) => Math.abs(p[0] - c[0]) < wide(t) / 2 + 4 && Math.abs(p[1] - c[1]) < 17;
    const own = [names[i + 1], names[j + 1]];
    const others = names.filter((_, k) => k !== i + 1 && k !== j + 1);
    // Bow away from the metal if there is room, else less, else towards it.
    const out = Math.hypot(...curve(a, b, 40)[8]) >= Math.hypot(...curve(a, b, -40)[8]) ? 1 : -1;
    const paths = [40, 30, 20, 12, -12, -20, -30, -40].map((bend) =>
      curve(a, b, bend * out).filter((p) => !own.some((n) => inName(p, n))),
    );
    const path = paths.find((q) => !q.some((p) => others.some((n) => inName(p, n)))) ?? paths[0];
    if (d && path.length > 1) shapes.push({ type: "line", at: path, ink: 0, step: 2 });
  }
  if (x.charge !== undefined) {
    const b = bounds(shapes);
    const side = (at: number, way: number): Shape => ({ type: "line", at: [[at + 10 * way, b.y0 - 6], [at, b.y0 - 6], [at, b.y1 + 6], [at + 10 * way, b.y1 + 6]] });
    shapes.push(side(b.x0 - 8, 1), side(b.x1 + 8, -1), words(b.x1 + 14, b.y0 + 2, x.charge, { side: "start", bold: true }));
  }
  return shapes;
}
/**
 * Coordination complexes, e.g. cis and trans:
 * complex({ shape: "square planar", metal: "Pt", ligands: ["NH₃","NH₃","Cl","Cl"], name: "cis" }, { shape: "square planar", metal: "Pt", ligands: ["NH₃","Cl","NH₃","Cl"], name: "trans" })
 */
export function complex(...mols: Complex[]): FigurePicture {
  return lay(
    named("Complexes", mols, (i) => `${mols[i].shape} ${mols[i].metal} with ${mols[i].ligands.join(", ")}${mols[i].chelate ? `, ${mols[i].chelate!.length} chelate rings` : ""}${mols[i].charge ? `, charge ${mols[i].charge}` : ""}`),
    mols.map((x) => ({ shapes: complexShapes(x), name: x.name })),
  );
}

// ---------- hydrogen bonds ----------

/**
 * A zigzag chain of molecules held by hydrogen bonds (orange dashes): atom "O", "F" or "N", and what else each atom carries ("" for none).
 * e.g. hydrogenBonds({ atom: "O", tails: ["H","H","H"], name: "water" }); alcohol: tails ["R","R","R"]; HF: atom "F", tails ["","",""].
 */
export function hydrogenBonds(o: { atom: "O" | "F" | "N"; tails: string[]; name?: string }): FigurePicture {
  const n = o.tails.length;
  const step = Math.min(150, 470 / Math.max(1, n - 0.5));
  const at = o.tails.map((_, i): Point => [i * step, i % 2 ? 66 : 0]);
  const shapes: Shape[] = [];
  at.forEach((p, i) => {
    const way = i % 2 ? 1 : -1;
    const s = i + 1;
    // The H of this molecule points at the next one.
    const next: Point = at[i + 1] ?? [p[0] + step, p[1] - way * 66];
    const h: Point = [p[0] + (next[0] - p[0]) * 0.42, p[1] + (next[1] - p[1]) * 0.42];
    shapes.push(...atom(p, o.atom, s, true), ...atom(h, "H", s), ...bond(p, h, o.atom, "H", 1, { step: s }));
    if (at[i + 1]) shapes.push(...bond(h, next, "H", o.atom, 1, { step: s + 1, ink: 1, dashed: true }));
    if (o.tails[i]) {
      const t: Point = [p[0], p[1] + way * 58];
      shapes.push(...bond(p, t, o.atom, o.tails[i], 1, { step: s }), ...atom(t, o.tails[i], s));
    }
    shapes.push(words(p[0] - 20, p[1] + way * 16, "δ−", { side: "end", step: s }), words(h[0], h[1] - 27 * (way < 0 ? 1 : -1), "δ+", { step: s }));
  });
  return lay(`Hydrogen bonds join ${n} molecules in a chain, from the H of one to the ${o.atom} of the next${o.name ? ` (${o.name})` : ""}.`, [{ shapes, name: o.name }]);
}
/** Two carboxylic acid molecules held by two hydrogen bonds. e.g. acidDimer("CH₃") */
export function acidDimer(r: string, name = "acid dimer"): FigurePicture {
  const half = (flip: 1 | -1): { shapes: Shape[]; o: Point; oh: Point; h: Point } => {
    const c: Point = [flip * -150, 0];
    const o: Point = [flip * -100, -44 * flip];
    const oh: Point = [flip * -100, 44 * flip];
    const h: Point = [flip * -46, 44 * flip];
    const tail: Point = [c[0] - flip * (50 + wide(r) / 2), 0];
    return {
      o,
      oh,
      h,
      shapes: [...atom(c, "C"), ...atom(o, "O"), ...atom(oh, "O"), ...atom(h, "H"), ...atom(tail, r), ...bond(c, o, "C", "O", 2), ...bond(c, oh, "C", "O"), ...bond(oh, h, "O", "H"), ...bond(c, tail, "C", r)],
    };
  };
  const [a, b] = [half(1), half(-1)];
  return lay(`Two ${r}COOH molecules held together by two hydrogen bonds, making a ring.`, [
    { shapes: [...a.shapes, ...b.shapes, ...bond(a.h, b.o, "H", "O", 1, { ink: 1, dashed: true, step: 2 }), ...bond(b.h, a.o, "H", "O", 1, { ink: 1, dashed: true, step: 2 })], name },
  ]);
}
/** A hydrogen bond inside one molecule, ortho to OH: orthoBond("NO₂"), orthoBond("CHO") or orthoBond("COOH"). */
export function orthoBond(group: "NO₂" | "CHO" | "COOH", name?: string): FigurePicture {
  // The two carbons on the right of the ring, and a second ring of six closed by the hydrogen bond.
  const [one, two] = [add([0, 0], 30, 56), add([0, 0], -30, 56)];
  const oh = add(one, 30, 56);
  const h = add(oh, -30, 56);
  const c = add(two, -30, 56);
  const acc = add(c, 30, 56);
  const other = add(c, 270, 56);
  const head2 = group === "NO₂" ? "N" : "C";
  const third = group === "NO₂" ? "O" : group === "CHO" ? "H" : "OH";
  const shapes: Shape[] = [
    ...ringShapes({ aromatic: true }),
    ...atom(oh, "O"), ...bond(one, oh, "", "O"), ...atom(h, "H"), ...bond(oh, h, "O", "H"),
    ...atom(c, head2), ...bond(two, c, "", head2), ...atom(acc, "O"), ...bond(c, acc, head2, "O", group === "NO₂" ? 1 : 2),
    ...atom(other, third), ...bond(c, other, head2, third, group === "NO₂" ? 2 : 1),
    ...bond(h, acc, "H", "O", 1, { ink: 1, dashed: true, step: 2 }),
  ];
  return lay(`A hydrogen bond inside one molecule, between the OH and the ${group} next to it on a benzene ring.`, [{ shapes, name }]);
}

// ---------- polymers and peptides ----------

/**
 * A polymer from its repeating unit. repeat 1 (the default): the unit in brackets with n; 2 or 3: units joined, the joining bonds orange.
 * e.g. polymer({ atoms: ["CH₂","CH"], down: { 2: "Cl" } }, { repeat: 3, name: "PVC" })
 */
export function polymer(unit: Pick<Chain, "atoms" | "bonds" | "up" | "down">, opts: { repeat?: number; name?: string } = {}): FigurePicture {
  const { repeat = 1, name } = opts;
  const n = unit.atoms.length;
  const chain: Chain = { atoms: [], bonds: [], up: {}, down: {} };
  for (let k = 0; k < repeat; k++) {
    chain.atoms.push(...unit.atoms);
    for (let i = 0; i < n; i++) if (i < n - 1 || k < repeat - 1) chain.bonds!.push(unit.bonds?.[i] ?? 1);
    for (const side of ["up", "down"] as const) for (const [p, g] of Object.entries(unit[side] ?? {})) chain[side]![k * n + +p] = g;
  }
  const joins = Array.from({ length: repeat - 1 }, (_, k) => (k + 1) * n);
  const { shapes, x } = chainShapes(chain, { open: true, inkBonds: joins });
  const ends: [number, number] = [x[0] - wide(chain.atoms[0]) / 2, x[x.length - 1] + wide(chain.atoms[chain.atoms.length - 1]) / 2];
  shapes.push(line([ends[0] - 30, 0], [ends[0] - 4, 0]), line([ends[1] + 4, 0], [ends[1] + 30, 0]));
  if (repeat === 1) {
    const b = bounds(shapes.filter((s) => s.type === "words"));
    const [top, foot] = [Math.min(b.y0, -26) - 4, Math.max(b.y1, 26) + 4];
    const side = (at: number, way: number): Shape => ({ type: "line", at: [[at + 10 * way, top], [at, top], [at, foot], [at + 10 * way, foot]], ink: 1 });
    shapes.push(side(ends[0] - 15, 1), side(ends[1] + 15, -1), words(ends[1] + 28, foot - 4, "n", { side: "start", bold: true }));
  }
  return lay(`A polymer chain: the unit ${unit.atoms.join("-")}${Object.values({ ...unit.up, ...unit.down }).map((g) => ` with ${g}`).join("")} ${repeat === 1 ? "in brackets, repeated n times" : `repeated ${repeat} times`}.`, [{ shapes, name }]);
}
/** Amino acids joined by peptide bonds (orange). Give each side chain. e.g. peptide(["H","CH₃"], "Gly-Ala") */
export function peptide(sides: string[], name?: string): FigurePicture {
  if (sides.length < 2 || sides.length > 3) throw new Error("two or three amino acids");
  const chain: Chain = { atoms: ["H₂N"], up: {}, down: {} };
  const joins: number[] = [];
  sides.forEach((r, k) => {
    chain.atoms.push("CH");
    chain.down![chain.atoms.length] = r;
    if (k === sides.length - 1) chain.atoms.push("COOH");
    else {
      chain.atoms.push("C");
      chain.up![chain.atoms.length] = "=O";
      chain.atoms.push("N");
      joins.push(chain.atoms.length - 1);
      chain.down![chain.atoms.length] = "H";
    }
  });
  const { shapes, x } = chainShapes(chain, { inkBonds: joins });
  joins.forEach((j) => shapes.push(poly([[x[j - 1] - 14, -76], [x[j] + 14, -76], [x[j] + 14, 20], [x[j - 1] - 14, 20]], { dashed: true, step: 2 })));
  return lay(`${sides.length} amino acids (side chains ${sides.join(", ")}) joined by ${joins.length} peptide bonds, CO-NH.`, [{ shapes, name }]);
}

// ---------- rows with arrows, and mechanisms ----------

type Between = string | { over?: string; under?: string };
function joiner(b: Between): Shape[] {
  if (b === "+") return [words(0, 0, "+", { bold: true })];
  const two = b === "↔" || b === "⇌";
  const o = typeof b === "string" ? {} : b;
  const w = Math.max(64, wide(o.over ?? "") + 12, wide(o.under ?? "") + 12);
  const h = w / 2;
  const arrow: Shape[] =
    b === "⇌"
      ? [line([-h, -5], [h, -5]), line([h - 12, -12], [h, -5]), line([-h, 5], [h, 5]), line([-h + 12, 12], [-h, 5])]
      : [line([-h, 0], [h, 0]), head([h, 0], 1, 0, {}), ...(two ? [head([-h, 0], -1, 0, {})] : [])];
  return [...arrow, ...(o.over ? [words(0, -22, o.over)] : []), ...(o.under ? [words(0, 24, o.under)] : [])];
}
/**
 * Pictures from this file in a row with "+", "→" ({ over: reagent, under }), "↔" (resonance) or "⇌" between; wraps to a new row.
 * e.g. scheme("Ethanol is oxidised to ethanal.", condensed({ atoms: ["CH₃","CH₂OH"] }), { over: "PCC" }, condensed({ atoms: ["CH₃","CHO"] }))
 */
export function scheme(alt: string, ...items: (FigurePicture | Between)[]): FigurePicture {
  const parts = items.map((it): Part => ({ shapes: typeof it === "object" && "shapes" in it ? it.shapes.map((s) => ({ ...s, step: undefined })) : joiner(it) }));
  // Each part keeps its own middle line, so arrows stay level with the molecules.
  return lay(alt, parts, 16);
}
/** The two resonance forms of a carboxylate ion, with the electron-pair arrows. e.g. carboxylate("CH₃") */
export function carboxylate(r: string): FigurePicture {
  const form = (top: boolean): FigurePicture => {
    const [c, a, b, t]: Point[] = [[0, 0], [44, -50], [44, 50], [-40 - wide(r) / 2, 0]];
    const shapes: Shape[] = [
      ...atom(c, "C"), ...atom(a, "O"), ...atom(b, "O"), ...atom(t, r),
      ...bond(c, t, "C", r), ...bond(c, a, "C", "O", top ? 2 : 1), ...bond(c, b, "C", "O", top ? 1 : 2),
      words((top ? b : a)[0] + 12, (top ? b : a)[1], "−", { side: "start", bold: true }),
      ...(top ? [...curly([31, 54], [13, 27], 14), ...curly([29, -21], [a[0] + 15, a[1] + 4], -16)] : []),
    ];
    return figure("", 0, shapes);
  };
  return scheme(`Two resonance forms of ${r}COO⁻: the minus charge sits on either oxygen.`, form(true), "↔", form(false));
}

type Three = [string, string, string];
/** A carbon with its three other groups at these angles, plane / wedge / dash. */
function carbon(groups: Three, degs: [number, number, number]): Shape[] {
  return groups.flatMap((g, i) => {
    const cos = Math.cos((degs[i] * Math.PI) / 180);
    const p = add([0, 0], degs[i], 68 + Math.abs(cos) * Math.max(0, wide(g) / 2 - 10));
    return [...(i === 1 ? wedge : i === 2 ? hash : bond)([0, 0], p, "C", g), ...atom(p, g)];
  }).concat(atom([0, 0], "C"));
}
/** A nucleophile written on the left of its carbon: HO, not OH. */
const leftOf = (nu: string) => {
  const bare = nu.replace(/[⁻⁺]/g, "");
  return bare === "OH" ? "HO" : bare;
};
const picture = (shapes: Shape[]) => figure("", 0, shapes);
/** SN2 in one step: back-side attack, the crowded middle state, the turned-over product. e.g. sn2({ nu: "OH⁻", leaving: "Br", groups: ["H","H","H"] }) */
export function sn2(o: { nu: string; leaving: string; groups: Three }): FigurePicture {
  const bare = leftOf(o.nu);
  const nuAt: Point = [-150, 0];
  const lg: Point = [92, 0];
  const start = [...carbon(o.groups, [90, 228, 135]), ...atom(nuAt, o.nu, undefined, true), ...bond([0, 0], lg, "C", o.leaving), ...atom(lg, o.leaving),
    ...curly([nuAt[0] + wide(o.nu) / 2 + 2, -8], [-17, -6], 7), ...curly([46, -6], [lg[0], -18], 24)];
  const [l, r]: Point[] = [[-108, 0], [108, 0]];
  const middle = [...carbon(o.groups, [90, 250, 290]), ...bond(l, [0, 0], bare, "C", 1, { dashed: true }), ...bond([0, 0], r, "C", o.leaving, 1, { dashed: true }), ...atom(l, bare), ...atom(r, o.leaving),
    words(-108, -34, "δ−"), words(108, -34, "δ−")];
  const product = [...carbon(o.groups, [90, 312, 45]), ...bond([-92, 0], [0, 0], bare, "C"), ...atom([-92, 0], bare, undefined, true)];
  const p = scheme("", picture(start), { under: "one step" }, picture(middle), "→", picture(product), "+", picture(atom([0, 0], `${o.leaving}⁻`)));
  return { ...p, alt: `SN2: ${o.nu} attacks the carbon from the side opposite ${o.leaving}; a middle state with five groups; the three other groups turn inside out.`, shapes: p.shapes };
}
/** SN1 in two steps: C–X breaks (slow) to a flat carbocation, then the nucleophile attacks from either side (fast). */
export function sn1(o: { nu: string; leaving: string; groups: Three }): FigurePicture {
  const bare = leftOf(o.nu);
  const lg: Point = [92, 0];
  const start = [...carbon(o.groups, [90, 228, 150]), ...bond([0, 0], lg, "C", o.leaving), ...atom(lg, o.leaving), ...curly([46, -6], [lg[0], -18], 24)];
  const cation = [...carbon(o.groups, [90, 210, 330]), words(20, -20, "+", { bold: true })];
  const product = [...carbon(o.groups, [90, 312, 45]), ...bond([-92, 0], [0, 0], bare, "C"), ...atom([-92, 0], bare, undefined, true)];
  const p = scheme("", picture(start), { under: "slow" }, picture(cation), "+", picture(atom([0, 0], `${o.leaving}⁻`)), { over: o.nu, under: "fast" }, picture(product));
  return { ...p, alt: `SN1: first ${o.leaving}⁻ leaves, giving a flat carbocation (slow); then ${o.nu} attacks it from either side (fast).` };
}
/** E2: the base takes an H while the C=C forms and X leaves, all in one step. e.g. e2({ base: "OH⁻", leaving: "Br" }); groups: [two on the H carbon, two on the X carbon] */
export function e2(o: { base: string; leaving: string; groups?: [string, string, string, string] }): FigurePicture {
  const g = o.groups ?? ["H", "H", "H", "H"];
  const [a, b]: Point[] = [[0, 0], [76, 0]];
  const h: Point = [-22, -66];
  const x: Point = [98, 66];
  const base: Point = [-118, -66];
  const ends = (list: [Point, number, string][]) => list.flatMap(([c, deg, t]) => {
    const p = add(c, deg, 66 + Math.max(0, wide(t) / 2 - 12));
    return [...bond(c, p, "C", t), ...atom(p, t)];
  });
  const start = [...atom(a, "C"), ...atom(b, "C"), ...bond(a, b, "C", "C"), ...atom(h, "H", undefined, true), ...bond(a, h, "C", "H"), ...atom(x, o.leaving), ...bond(b, x, "C", o.leaving),
    ...ends([[a, 180, g[0]], [a, 252, g[1]], [b, 72, g[2]], [b, 0, g[3]]]), ...atom(base, o.base, undefined, true),
    ...curly([base[0] + wide(o.base) / 2 + 2, -80], [h[0] - 10, h[1] - 14], 18),
    ...curly([-5, -34], [38, -7], 18),
    ...curly([94, 36], [x[0] + wide(o.leaving) / 2 + 4, x[1] - 8], 20)];
  const alkene = [...atom(a, "C"), ...atom(b, "C"), ...bond(a, b, "C", "C", 2, { ink: 0 }), ...ends([[a, 130, g[0]], [a, 230, g[1]], [b, 50, g[2]], [b, 310, g[3]]])];
  const bare = o.base.replace(/[⁻⁺]/g, "");
  const acid = bare === "OH" ? "H₂O" : `${bare}H`;
  const p = scheme("", picture(start), "→", picture(alkene), "+", picture(atom([0, 0], acid)), "+", picture(atom([0, 0], `${o.leaving}⁻`)));
  return { ...p, alt: `E2: ${o.base} takes a hydrogen while the double bond forms and ${o.leaving}⁻ leaves from the next carbon, in one step.` };
}
