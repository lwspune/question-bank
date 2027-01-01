/** Class slide pictures for chemistry. Each is drawn from names and numbers; `step` builds it in the order a teacher explains. */
import { box, circle, figure as framed, line, poly, words } from "./figures";
import type { FigurePicture, Paint, Shape } from "./types";

type Point = [number, number];
type Nest = (Shape | Nest)[];
/** `figure`, taking lists inside lists. */
const figure = (alt: string, height: number, ...shapes: Nest): FigurePicture => framed(alt, height, (shapes as unknown[]).flat(6) as Shape[]);
type Side = "start" | "middle" | "end";
type Look = { fill?: number | Paint; step?: number; dashed?: boolean; ink?: number };

/** About how wide a label is drawn: capitals are wider than small letters, small figures narrower. */
const wid = (t: string) => Math.max(t.length * 12.5, [...t].reduce((sum, c) => sum + (/[A-HK-Z≡→⇌]/.test(c) ? 17 : /[₀-₉⁰-⁹⁺⁻ .,()]/.test(c) ? 9 : /[mw]/.test(c) ? 19 : 13), 0));
const num = (n: number) => `${+n.toFixed(2)}`.replace(/^-/, "−");
const signed = (n: number) => (n > 0 ? `+${num(n)}` : num(n));
const text = (x: number, y: number, t: string, side: Side = "middle", step?: number, bold?: boolean) => words(x, y, t, { side, step, bold });
const path = (at: Point[], look: Look = {}): Shape => ({ type: "line", at, ...look });
const dot = (x: number, y: number, r: number, fill: number | Paint, step?: number) => circle(x, y, r, { fill, step });

/** The two short strokes of an arrow head at `to`, coming from `from`. */
function head(from: Point, to: Point, look: Look = {}, size = 10): Shape {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const at = (turn: number): Point => [to[0] - size * Math.cos(a + turn), to[1] - size * Math.sin(a + turn)];
  return path([at(0.5), to, at(-0.5)], look);
}
const arrow = (from: Point, to: Point, look: Look = {}): Shape[] => [line(from, to, look), head(from, to, look)];
const both = (from: Point, to: Point, look: Look = {}): Shape[] => [line(from, to, look), head(from, to, look), head(to, from, look)];
const curve = (f: (x: number) => number, from: number, to: number, n = 60): Point[] => Array.from({ length: n + 1 }, (_, i) => { const x = from + ((to - from) * i) / n; return [x, f(x)]; });
/** Moves label heights apart so that none sits on the next. Keeps the order given. */
function spread(ys: number[], gap = 26, top = 14): number[] {
  const order = ys.map((_, i) => i).sort((a, b) => ys[a] - ys[b]);
  const out = [...ys];
  let last = top - gap;
  for (const i of order) last = out[i] = Math.max(out[i], last + gap);
  return out;
}
function mustFit(wide: number, what: string) {
  if (wide > 556) throw new Error(`Too wide for the picture: ${what}`);
}

// ---------------------------------------------------------------- reaction maps

/** One step of a reaction: what is written above the arrow, what below it ("" for none), and what is made. */
export type Reaction = [reagent: string, condition: string, product: string];
const lines = (name: string) => name.split("\n");
const boxWide = (name: string) => Math.max(...lines(name).map(wid)) + 18;
const boxTall = (name: string) => 16 + 26 * lines(name).length;
const labelWide = (r: string, c: string) => Math.max(wid(r), wid(c));
function compound(cx: number, cy: number, name: string, step?: number, mark = false): Shape[] {
  const [w, h, l] = [boxWide(name), boxTall(name), lines(name)];
  return [box(cx - w / 2, cy - h / 2, w, h, { fill: mark ? 0 : undefined, step }), ...l.map((t, i) => text(cx, cy + (i - (l.length - 1) / 2) * 26, t, "middle", step))];
}
const told = (from: string, [r, c, to]: Reaction) => `${from.replace("\n", " ")} with ${[r, c].filter(Boolean).join(", ") || "no reagent named"} gives ${to.replace("\n", " ")}`;

/**
 * Compounds in a row joined by arrows, turning down and back when the row is full. "\n" gives a compound a second line.
 * reactionChain("C₂H₅OH", ["PCC", "", "CH₃CHO"], ["KMnO₄", "heat", "CH₃COOH"])
 */
export function reactionChain(start: string, ...steps: Reaction[]): FigurePicture {
  const names = [start, ...steps.map((s) => s[2])];
  const arrowWide = steps.map(([r, c]) => Math.max(56, labelWide(r, c) + 20));
  const rows: number[][] = [[0]];
  let used = boxWide(start);
  names.slice(1).forEach((name, i) => {
    const need = arrowWide[i] + boxWide(name);
    if (used + need <= 552) { rows[rows.length - 1].push(i + 1); used += need; }
    else { rows.push([i + 1]); used = boxWide(name); }
  });
  const column = rows.every((r) => r.length === 1);
  const centre: Point[] = [];
  const shapes: Shape[] = [];
  let y = 4;
  let edge = 0;
  rows.forEach((row, r) => {
    const tall = Math.max(...row.map((i) => boxTall(names[i])), 66);
    const way = r % 2 ? -1 : 1;
    const total = row.reduce((s, i, k) => s + boxWide(names[i]) + (k ? arrowWide[i - 1] : 0), 0);
    // A new row starts under the box it comes from.
    let x = r === 0 ? (way > 0 ? (560 - total) / 2 : 0) : centre[row[0] - 1][0] - (way * boxWide(names[row[0]])) / 2;
    if (column) x = 280 - (way * boxWide(names[row[0]])) / 2;
    else if (r) x = way > 0 ? Math.max(4, Math.min(x, 556 - total)) : Math.min(556, Math.max(x, 4 + total));
    edge = y + tall / 2;
    row.forEach((i, k) => {
      if (k) x += way * arrowWide[i - 1];
      const cx = x + (way * boxWide(names[i])) / 2;
      centre[i] = [cx, edge];
      x += way * boxWide(names[i]);
    });
    y += tall + 66;
  });
  steps.forEach(([reagent, condition], i) => {
    const [a, b] = [centre[i], centre[i + 1]];
    const step = i + 1;
    if (Math.abs(a[1] - b[1]) < 1) {
      const way = b[0] > a[0] ? 1 : -1;
      const from: Point = [a[0] + (way * boxWide(names[i])) / 2, a[1]];
      const to: Point = [b[0] - (way * boxWide(names[i + 1])) / 2, b[1]];
      const mid = (from[0] + to[0]) / 2;
      shapes.push(...arrow(from, to, { step, ink: 0 }));
      if (reagent) shapes.push(text(mid, a[1] - 20, reagent, "middle", step, true));
      if (condition) shapes.push(text(mid, a[1] + 20, condition, "middle", step));
    } else {
      // Straight down from one box into the next, or with a bend when they are not under each other.
      const top = a[1] + boxTall(names[i]) / 2;
      const end = b[1] - boxTall(names[i + 1]) / 2;
      const reach = Math.min(boxWide(names[i]), boxWide(names[i + 1])) / 2 - 8;
      const x = Math.abs(a[0] - b[0]) <= reach ? (a[0] + b[0]) / 2 : a[0];
      shapes.push(...(x === a[0] && Math.abs(a[0] - b[0]) > reach ? [path([[x, top], [x, end - 20], [b[0], end - 20], [b[0], end]], { step, ink: 0 }), head([b[0], end - 20], [b[0], end], { step, ink: 0 })] : arrow([x, top], [x, end], { step, ink: 0 })));
      const wide = labelWide(reagent, condition);
      const left = x + 12 + wide > 556;
      const both2 = [reagent, condition].filter(Boolean);
      const mid = top + (end - 20 - top) / 2 + 4;
      both2.forEach((t, k) => shapes.push(text(left ? x - 12 : x + 12, mid + (k - (both2.length - 1) / 2) * 26, t, left ? "end" : "start", step, k === 0)));
    }
  });
  names.forEach((name, i) => shapes.push(...compound(centre[i][0], centre[i][1], name, i || undefined, i === 0)));
  const height = Math.max(...names.map((n, i) => centre[i][1] + Math.max(boxTall(n) / 2, 33))) + 6;
  return figure(`Reaction map. ${steps.map((s, i) => told(names[i], s)).join("; ")}.`, height, shapes);
}

/**
 * One compound, several reagents: a branch to each product (2 to 4).
 * reactionBranch("phenol", ["Br₂ water", "", "2,4,6-TBP"], ["Zn dust", "heat", "benzene"])
 */
export function reactionBranch(start: string, ...ways: Reaction[]): FigurePicture {
  const first = boxWide(start);
  const long = Math.max(...ways.map(([r, c]) => labelWide(r, c))) + 30;
  const last = Math.max(...ways.map((w) => boxWide(w[2])));
  const trunk = 4 + first + 16;
  mustFit(trunk + long + last, `${start} and its products`);
  const left = (560 - (trunk + long + last)) / 2;
  const at = ways.map((_, i) => 38 + i * 82);
  const mid = (at[0] + at[at.length - 1]) / 2;
  const x = trunk + left;
  return figure(
    `Reaction map. ${ways.map((w) => told(start, w)).join("; ")}.`,
    at[at.length - 1] + 40,
    compound(left + 4 + first / 2, mid, start, undefined, true),
    ways.flatMap(([r, c, product], i): Shape[] => {
      const step = i + 1;
      return [
        path([[left + 4 + first, mid], [x, mid], [x, at[i]], [x + long, at[i]]], { step, ink: 0 }),
        head([x, at[i]], [x + long, at[i]], { step, ink: 0 }),
        ...(r ? [text(x + long / 2 + 4, at[i] - 20, r, "middle", step, true)] : []),
        ...(c ? [text(x + long / 2 + 4, at[i] + 20, c, "middle", step)] : []),
        ...compound(x + long + boxWide(product) / 2, at[i], product, step),
      ];
    }),
  );
}

/**
 * Three or four compounds round a cycle, clockwise from the top left; the last arrow goes back to the first. Keep side reagents short.
 * reactionCycle(["N₂", "NO", "NO₂"], [["O₂", "arc"], ["O₂", ""], ["light", ""]])
 */
export function reactionCycle(names: string[], arrows: [reagent: string, condition: string][]): FigurePicture {
  const n = names.length;
  if (n < 3 || n > 4 || arrows.length !== n) throw new Error("A cycle has three or four compounds and as many arrows");
  const [top, foot] = [64, 250];
  const half = (i: number) => boxWide(names[i]) / 2;
  const leftX = 4 + Math.max(half(0), n === 4 ? half(3) : 0) + (n === 3 ? 40 : 0);
  const rightX = 556 - Math.max(half(1), n === 4 ? half(2) : 0) - (n === 3 ? 40 : 0);
  const at: Point[] = n === 4 ? [[leftX, top], [rightX, top], [rightX, foot], [leftX, foot]] : [[leftX, top], [rightX, top], [280, foot]];
  const shapes = arrows.flatMap(([r, c], i): Shape[] => {
    const j = (i + 1) % n;
    const [a, b] = [at[i], at[j]];
    const step = i + 1;
    const said = [r, c].filter(Boolean);
    const ink = { step, ink: 0 };
    if (a[1] === b[1]) {
      const way = b[0] > a[0] ? 1 : -1;
      const from: Point = [a[0] + way * half(i), a[1]];
      const to: Point = [b[0] - way * half(j), b[1]];
      mustFit(labelWide(r, c) + 20 + (556 - Math.abs(to[0] - from[0])), said.join(" "));
      const mid = (from[0] + to[0]) / 2;
      return [...arrow(from, to, ink), ...(r ? [text(mid, a[1] - 20, r, "middle", step, true)] : []), ...(c ? [text(mid, a[1] + 20, c, "middle", step)] : [])];
    }
    if (a[0] === b[0]) {
      const way = b[1] > a[1] ? 1 : -1;
      const right = a[0] > 280;
      if (labelWide(r, c) > 220) throw new Error(`Too wide for the side of a cycle: ${said.join(" ")}`);
      return [
        ...arrow([a[0], a[1] + (way * boxTall(names[i])) / 2], [b[0], b[1] - (way * boxTall(names[j])) / 2], ink),
        ...said.map((t, k) => text(a[0] + (right ? -12 : 12), (a[1] + b[1]) / 2 + (k - (said.length - 1) / 2) * 28, t, right ? "end" : "start", step, k === 0)),
      ];
    }
    // The slanting sides of a triangle, labelled on the outside or, when there is no room, inside.
    const down = b[1] > a[1];
    const [u, l] = down ? [a, b] : [b, a];
    const topEnd: Point = [u[0], u[1] + boxTall(names[down ? i : j]) / 2];
    const footEnd: Point = [l[0] + Math.sign(u[0] - l[0]) * half(down ? j : i), l[1]];
    const mx = (topEnd[0] + footEnd[0]) / 2;
    const my = (topEnd[1] + footEnd[1]) / 2;
    const right = u[0] > 280;
    const wide = labelWide(r, c);
    const out = right ? mx + 24 + wide <= 556 : mx - 24 - wide >= 4;
    const side: Side = out === right ? "start" : "end";
    const x = mx + (side === "start" ? 30 : -30);
    const y = my + (out ? 16 : -16);
    return [...arrow(down ? topEnd : footEnd, down ? footEnd : topEnd, ink), ...said.map((t, k) => text(x, y + (k - (said.length - 1) / 2) * 28, t, side, step, k === 0))];
  });
  return figure(
    `A cycle of reactions. ${arrows.map(([r, c], i) => told(names[i], [r, c, names[(i + 1) % n]])).join("; ")}.`,
    foot + 40,
    shapes,
    names.flatMap((name, i) => compound(at[i][0], at[i][1], name, i || undefined, i === 0)),
  );
}

// ---------------------------------------------------------------- graphs

/** A pair of axes; `at` places a point given as shares (0 to 1) of the two axes. */
function axes(across: string, up: string, left = 90, wide = 420) {
  const [top, ground] = [40, 210];
  const at = (x: number, y: number): Point => [left + x * wide, ground - y * (ground - top)];
  const base: Shape[] = [path([[left, top - 14], [left, ground], [left + wide + 14, ground]]), head([left, ground], [left, top - 14]), head([left, ground], [left + wide + 14, ground]), text(left + 14, 14, up, "start"), text(left + wide + 14, 256, across, "end")];
  return { at, base, left, ground, height: 272 };
}
/** A dashed drop from a point to both axes, with what each axis reads. */
const drop = (a: ReturnType<typeof axes>, p: Point, x: string, y: string, step: number): Shape[] => [
  path([[a.left, p[1]], p, [p[0], a.ground]], { dashed: true, step }),
  ...(y ? [text(a.left - 10, p[1], y, "end", step)] : []),
  ...(x ? [text(p[0], a.ground + 20, x, "middle", step)] : []),
];

/**
 * Zero or first order graphs: "concentration" (with half-lives), "rate" against [A], "log" [A] against time (first order), "half-life" against start concentration.
 * Give a0 (start) and k to show numbers. kineticsGraph(1, "concentration", { a0: 0.8, k: 0.0693 })
 */
export function kineticsGraph(order: 0 | 1, what: "concentration" | "rate" | "log" | "half-life", o: { a0?: number; k?: number } = {}): FigurePicture {
  const named = order ? "first order" : "zero order";
  const ink = { ink: 0, step: 1 };
  if (what === "rate") {
    const a = axes("[A]", "rate");
    const pts: Point[] = order ? [a.at(0, 0), a.at(0.9, 0.85)] : [a.at(0, 0.55), a.at(0.9, 0.55)];
    return figure(`Rate against concentration, ${named}: ${order ? "a straight line through the origin" : "a level line, the rate does not change"}.`, a.height, a.base, path(pts, ink), order ? text(a.at(0.62, 0.3)[0], a.at(0.62, 0.3)[1], "slope = k", "start", 2, true) : text(a.at(0.45, 0.66)[0], a.at(0.45, 0.66)[1], "rate = k", "middle", 2, true));
  }
  if (what === "half-life") {
    const a = axes("[A]₀", "t½");
    const pts: Point[] = order ? [a.at(0, 0.55), a.at(0.9, 0.55)] : [a.at(0, 0), a.at(0.9, 0.85)];
    return figure(`Half-life against start concentration, ${named}: ${order ? "a level line" : "a straight line through the origin"}.`, a.height, a.base, path(pts, ink), order ? text(a.at(0.45, 0.66)[0], a.at(0.45, 0.66)[1], "t½ = 0.693 / k", "middle", 2, true) : text(a.at(0.6, 0.3)[0], a.at(0.6, 0.3)[1], "t½ = [A]₀ / 2k", "start", 2, true));
  }
  if (what === "log") {
    if (!order) throw new Error("A log graph is for first order");
    const a = axes("time t", "log [A]", 130, 380);
    return figure("log of the concentration against time, first order: a straight line falling with slope minus k over 2.303.", a.height, a.base, path([a.at(0, 0.85), a.at(0.9, 0.12)], ink), text(a.left - 10, a.at(0, 0.85)[1], "log [A]₀", "end", 1), text(a.at(0.4, 0.75)[0], a.at(0.4, 0.75)[1], `slope = ${o.k ? num(-o.k / 2.303) : "−k / 2.303"}`, "start", 2, true));
  }
  const a = axes("time t", "[A]", 110, 400);
  const a0 = o.a0 ?? 1;
  const k = o.k ?? (order ? Math.LN2 : a0 / 2);
  const half = order ? Math.LN2 / k : a0 / (2 * k);
  const end = order ? 3.4 * half : 2 * half;
  const f = (t: number) => (order ? a0 * Math.exp(-k * t) : a0 - k * t);
  const place = (t: number): Point => a.at(t / end, (f(t) / a0) * 0.94);
  const says = (v: number, symbol: string) => (o.a0 === undefined ? symbol : num(v));
  const time = (v: number, symbol: string) => (o.k === undefined ? symbol : num(v));
  return figure(
    `Concentration against time, ${named}: ${order ? "a curve that halves in equal times" : "a straight line falling to zero"}.`,
    a.height,
    a.base,
    text(a.left - 10, a.at(0, 0.94)[1], says(a0, "a"), "end"),
    path(curve((t) => t, 0, end).map(([t]) => place(t)), ink),
    drop(a, place(half), time(half, "t½"), says(a0 / 2, "a/2"), 2),
    order ? drop(a, place(2 * half), time(2 * half, "2t½"), says(a0 / 4, "a/4"), 3) : [text(a.at(1, 0)[0], a.ground + 20, time(end, "2t½"), "middle", 3)],
  );
}

/**
 * Energy along the path of a reaction, to scale: activation energy, enthalpy change (negative: heat out) and, if given, the catalysed path.
 * energyProfile(75, -40, { catalyst: 45 })
 */
export function energyProfile(ea: number, dh: number, o: { catalyst?: number; unit?: string; reactants?: string; products?: string } = {}): FigurePicture {
  if (ea <= Math.max(0, dh) || (o.catalyst !== undefined && (o.catalyst <= Math.max(0, dh) || o.catalyst >= ea))) throw new Error("The peak has to stand above both ends, the catalysed one lower");
  const low = Math.min(0, dh);
  const y = (e: number) => 198 - ((e - low) / (ea - low)) * 158;
  const unit = o.unit ? ` ${o.unit}` : "";
  const rise = (from: number, to: number, x0: number, x1: number) => curve((x) => y(from + ((to - from) * (1 - Math.cos((Math.PI * (x - x0)) / (x1 - x0)))) / 2), x0, x1, 30);
  const way = (peak: number): Point[] => [[130, y(0)], [210, y(0)], ...rise(0, peak, 210, 300), ...rise(peak, dh, 300, 390), [470, y(dh)]];
  const up = dh > 0;
  return figure(
    `Energy profile: activation energy ${num(ea)}${unit}, enthalpy change ${signed(dh)}${unit}${o.catalyst !== undefined ? `, with a catalyst activation energy ${num(o.catalyst)}${unit}` : ""}.`,
    272,
    path([[24, 24], [24, 244], [540, 244]]),
    head([24, 244], [24, 24]),
    head([24, 244], [540, 244]),
    text(36, 14, "energy", "start"),
    text(540, 260, "reaction path", "end"),
    path(way(ea), { ink: 0, step: 1 }),
    text(138, y(0) + 18, o.reactants ?? "reactants", "middle", 1),
    text(474, y(dh) + (up ? -18 : 18), o.products ?? "products", "end", 1),
    path([[150, y(ea)], [300, y(ea)]], { dashed: true, step: 2 }),
    both([178, y(0)], [178, y(ea)], { step: 2 }),
    y(0) - y(ea) < 30 ? text(200, y(ea) - 18, `Ea = ${num(ea)}`, "middle", 2, true) : text(168, (y(0) + y(ea)) / 2, `Ea = ${num(ea)}`, "end", 2, true),
    path([[210, y(0)], [444, y(0)]], { dashed: true, step: 3 }),
    Math.abs(y(dh) - y(0)) > 12 ? both([426, y(0)], [426, y(dh)], { step: 3 }) : [],
    text(436, (y(0) + y(dh)) / 2 + (Math.abs(y(dh) - y(0)) < 30 ? (up ? 20 : -20) : 0), `ΔH ${signed(dh)}`, "start", 3, true),
    o.catalyst === undefined ? [] : [path(way(o.catalyst), { ink: 1, dashed: true, step: 4 }), text(548, 14, `catalyst: Ea = ${num(o.catalyst)}`, "end", 4)],
  );
}

/**
 * The spread of molecular energies at two temperatures, with the few past Ea shaded. `ea` is in multiples of RT₁.
 * boltzmann(300, 400)
 */
export function boltzmann(t1 = 300, t2 = 400, ea = 2.8): FigurePicture {
  if (t2 <= t1) throw new Error("Give the lower temperature first");
  const r = Math.min(t2 / t1, 3);
  const a = axes("energy", "molecules", 60, 470);
  const span = Math.max(3.6 * r, ea + 1.5);
  const f = (t: number) => (e: number) => (Math.sqrt(e / t) * Math.exp(-e / t)) / t;
  const most = f(1)(0.5);
  const pts = (t: number, from = 0) => curve(f(t), from, span, 90).map(([e, v]) => a.at(e / span, (v / most) * 0.92));
  const tail = (t: number, fill: number, step: number) => poly([a.at(ea / span, 0), ...pts(t, ea), a.at(1, 0)], { fill, step });
  return figure(
    `Energies of the molecules at ${num(t1)} K and ${num(t2)} K. At the higher temperature the curve is lower and wider, and more molecules are past the activation energy.`,
    a.height,
    tail(r, 1, 3),
    tail(1, 0, 3),
    a.base,
    path(pts(1), { ink: 0, step: 1 }),
    path(pts(r), { ink: 1, step: 2 }),
    [t1, t2].map((t, i): Shape[] => [path([[400, 40 + i * 30], [434, 40 + i * 30]], { ink: i, step: i + 1 }), text(444, 40 + i * 30, `${num(t)} K`, "start", i + 1, true)]),
    path([a.at(ea / span, 0), a.at(ea / span, 0.6)], { dashed: true, step: 3 }),
    text(a.at(ea / span, 0)[0], a.ground + 20, "Ea", "middle", 3, true),
  );
}

/**
 * Gas law graphs. "boyle" p against V, "boyle-pv" pV against p, "charles" V against T (K), "charles-celsius" back to −273 °C,
 * "pressure" p against T, "avogadro" V against n. Two lines for two temperatures or pressures. gasLaw("boyle")
 */
export function gasLaw(kind: "boyle" | "boyle-pv" | "charles" | "charles-celsius" | "pressure" | "avogadro"): FigurePicture {
  const [up, across, says] = ({ boyle: ["p", "V", "T"], "boyle-pv": ["pV", "p", "T"], charles: ["V", "T (K)", "p"], "charles-celsius": ["V", "t (°C)", "p"], pressure: ["p", "T (K)", "V"], avogadro: ["V", "n", ""] } as const)[kind];
  const celsius = kind === "charles-celsius";
  const a = axes(across, up, celsius ? 40 : 70, celsius ? 460 : 400);
  const place = (p: Point[]) => p.map(([x, y]) => a.at(x, y));
  const one = (pts: Point[], i: number, label: string, off: Point = [10, 0]): Shape[] => {
    const p = place(pts);
    const end = p[p.length - 1];
    return [path(p, { ink: i, step: i + 1 }), ...(label ? [text(end[0] + off[0], end[1] + off[1], label, "start", i + 1, true)] : [])];
  };
  let drawn: Shape[];
  if (kind === "boyle") drawn = [1, 2].flatMap((t, i) => one(curve((v) => (0.12 * t) / v, 0.13 * t, 0.92), i, `T${i ? "₂" : "₁"}`));
  else if (kind === "boyle-pv") drawn = [1, 2].flatMap((t, i) => one([[0, 0.3 * t], [0.9, 0.3 * t]], i, `T${i ? "₂" : "₁"}`));
  else if (celsius) {
    const zero = a.at(0.6, 0);
    drawn = [
      ...[0.45, 0.8].flatMap((y, i): Shape[] => [
        path([a.at(0, 0), a.at(0.6, y * 0.65)], { dashed: true, ink: i, step: 2 }),
        ...one([[0.6, y * 0.65], [0.9, y * 0.975]], i, `p${i ? "₁" : "₂"}`),
      ]),
      text(a.at(0, 0)[0] + 20, a.ground + 20, "−273", "middle", 2),
      line([zero[0], a.ground], [zero[0], a.ground + 7]),
      text(zero[0], a.ground + 20, "0", "middle"),
    ];
  } else drawn = (says ? [0.5, 0.88] : [0.8]).flatMap((y, i) => one([[0, 0], [0.9, y]], i, says ? `${says}${(kind === "charles" || kind === "pressure" ? i === 0 : i === 1) ? "₂" : "₁"}` : ""));
  const note = says ? `, two lines for ${says}₁ less than ${says}₂` : "";
  return figure(`Gas law graph: ${up} against ${across}${note}.`, a.height, a.base, drawn);
}

/**
 * Adsorption: "freundlich" x/m against p, "log" the straight log plot, "physical" and "chemical" amount against temperature.
 * isotherm("freundlich")
 */
export function isotherm(kind: "freundlich" | "log" | "physical" | "chemical"): FigurePicture {
  const a = axes(kind === "log" ? "log p" : kind === "freundlich" ? "p" : "temperature", kind === "log" ? "log (x/m)" : "x/m", 110, 390);
  const line1 = (pts: Point[], step = 1) => path(pts.map(([x, y]) => a.at(x, y)), { ink: 0, step });
  if (kind === "log")
    return figure("log x/m against log p is a straight line: slope 1/n, intercept log k.", a.height, a.base, line1([[0, 0.25], [0.9, 0.85]]), text(a.left - 10, a.at(0, 0.25)[1], "log k", "end", 1), text(a.at(0.5, 0.35)[0], a.at(0.5, 0.35)[1], "slope = 1/n", "start", 2, true));
  if (kind === "freundlich") {
    const f = (x: number) => (0.85 * (x / (x + 0.12))) / (0.9 / 1.02);
    return figure("Adsorption against pressure: it rises fast, then levels off. x over m equals k p to the power 1 over n.", a.height, a.base, line1(curve(f, 0, 0.9)), text(a.at(0.3, 0.3)[0], a.at(0.3, 0.3)[1], "x/m = k × ⁿ√p", "start", 2, true), text(a.at(0.72, 0.97)[0], a.at(0.72, 0.97)[1], "saturation", "middle", 3));
  }
  const pts: Point[] = kind === "physical" ? curve((x) => 0.85 * Math.exp(-2.4 * x) + 0.05, 0, 0.9) : curve((x) => 0.1 + 0.75 * Math.exp(-(((x - 0.45) / 0.2) ** 2)), 0.05, 0.9);
  return figure(kind === "physical" ? "Physical adsorption falls as the temperature rises." : "Chemical adsorption first rises with temperature, then falls.", a.height, a.base, line1(pts), text(a.at(0.55, 1)[0], a.at(0.55, 1)[1] - 14, `${kind} adsorption`, "middle", 2, true));
}

/**
 * Vapour pressure against temperature: the solution boils higher and freezes lower than the solvent.
 * vapourTemperature()
 */
export function vapourTemperature(): FigurePicture {
  const a = axes("temperature", "vapour pressure", 90, 430);
  const [c, d, tf, tb, less] = [3, 7.5, 0.34, 0.74, 0.68];
  const pure = (x: number) => 0.74 * Math.exp(c * (x - tb));
  const sol = (x: number) => less * pure(x);
  const ice = (x: number) => pure(tf) * Math.exp(d * (x - tf));
  const tf2 = tf + Math.log(less) / (d - c);
  const tb2 = tb - Math.log(less) / c;
  const pts = (f: (x: number) => number, from: number, to: number) => curve(f, from, to).map(([x, y]) => a.at(x, y));
  const down = (x: number, y: number, says: string, side: Side, step: number): Shape[] => {
    const p = a.at(x, y);
    return [path([p, [p[0], a.ground]], { dashed: true, step }), text(p[0] + (side === "end" ? 6 : -6), a.ground + 20, says, side, step)];
  };
  const atm = a.at(0, 0.74);
  return figure(
    "Vapour pressure against temperature. The solution's curve lies below the solvent's, so it boils at a higher and freezes at a lower temperature.",
    a.height,
    a.base,
    path([atm, a.at(tb2, 0.74)], { dashed: true, step: 3 }),
    text(a.left - 10, atm[1], "1 atm", "end", 3),
    path(pts(pure, tf, 0.82), { ink: 0, step: 1 }),
    path(pts(sol, tf2, tb2 + 0.07), { ink: 1, step: 2 }),
    path(pts(ice, 0.1, tf), { step: 1 }),
    text(a.at(0.72, 0.9)[0] - 6, a.at(0.72, 0.9)[1], "solvent", "end", 1),
    text(a.at(0.77, sol(0.77))[0] + 16, a.at(0.77, sol(0.77))[1] + 28, "solution", "start", 2),
    text(a.at(0.13, ice(0.13))[0], a.at(0.13, ice(0.13))[1] - 24, "solid", "middle", 1),
    down(tf2, sol(tf2), "Tf′", "end", 4),
    down(tf, pure(tf), "Tf", "start", 4),
    down(tb, 0.74, "Tb", "end", 3),
    down(tb2, 0.74, "Tb′", "start", 3),
  );
}

/**
 * Vapour pressure of two liquids against the mole fraction of B: Raoult's line, or a positive or negative deviation (dashed is Raoult).
 * vapourFraction(400, 700, "positive")
 */
export function vapourFraction(pA: number, pB: number, deviation: "none" | "positive" | "negative" = "none"): FigurePicture {
  const a = axes("mole fraction of B", "p", 100, 360);
  const bend = deviation === "positive" ? 1 : deviation === "negative" ? -1 : 0;
  const most = Math.max(pA, pB) * (bend > 0 ? 1.35 : 1.05);
  const k = Math.min(pA, pB) * 0.2 * bend;
  const ideal = (x: number) => pA * (1 - x) + pB * x;
  const total = (x: number) => ideal(x) + 4 * k * x * (1 - x);
  const partA = (x: number) => (1 - x) * (pA + 4 * k * x * x);
  const partB = (x: number) => x * (pB + 4 * k * (1 - x) * (1 - x));
  const pts = (f: (x: number) => number) => curve(f, 0, 1).map(([x, v]) => a.at(x, v / most));
  const end = a.at(1, 0)[0];
  return figure(
    `Vapour pressure against mole fraction of B: ${bend ? `a ${deviation} deviation, the total curve ${bend > 0 ? "above" : "below"} Raoult's line` : "an ideal solution, straight lines"}.`,
    a.height,
    a.base,
    path(pts(partA), { step: 1 }),
    path(pts(partB), { step: 1 }),
    bend ? path(pts(ideal), { dashed: true, step: 2 }) : [],
    path(pts(total), { ink: 0, step: bend ? 3 : 2 }),
    text(a.left - 10, a.at(0, pA / most)[1], `p°A ${num(pA)}`, "end"),
    path([a.at(1, 0), a.at(1, pB / most)], { dashed: true }),
    text(end + 8, a.at(1, pB / most)[1], `p°B ${num(pB)}`, "start"),
    text(a.at(0.5, 0)[0], a.at(0.5, (bend < 0 ? ideal(0.5) : total(0.5)) / most)[1] - 22, "total", "middle", bend ? 3 : 2, true),
    text(a.at(0, 0)[0] + 4, a.ground + 20, "0", "middle"),
    text(end, a.ground + 20, "1", "middle"),
  );
}

/**
 * pH against volume of NaOH run into an acid (0.1 M both, 25 mL), worked out point by point.
 * titration("weak", 4.76)
 */
export function titration(acid: "strong" | "weak", pKa = 4.76): FigurePicture {
  const ka = acid === "strong" ? 1e6 : 10 ** -pKa;
  const ph = (v: number) => {
    const [ca, cb] = [2.5 / (25 + v), (0.1 * v) / (25 + v)];
    let [lo, hi] = [0, 14];
    for (let i = 0; i < 50; i++) {
      const mid = (lo + hi) / 2;
      const h = 10 ** -mid;
      if (h + cb - 1e-14 / h - (ca * ka) / (ka + h) > 0) lo = mid;
      else hi = mid;
    }
    return lo;
  };
  const a = axes("mL of NaOH", "pH", 60, 450);
  const place = (v: number): Point => a.at(v / 50, ph(v) / 14);
  const eq = place(25);
  const half = place(12.5);
  return figure(
    `Titration of a ${acid} acid with NaOH: the pH jumps at 25 mL, where it is ${num(+ph(25).toFixed(1))}.`,
    a.height,
    a.base,
    path([...curve((v) => v, 0, 24, 24), ...curve((v) => v, 24.2, 25.8, 16), ...curve((v) => v, 26, 50, 24)].map(([v]) => place(v)), { ink: 0, step: 1 }),
    text(a.left - 10, a.at(0, 0.5)[1], "7", "end"),
    line([a.left - 5, a.at(0, 0.5)[1]], [a.left, a.at(0, 0.5)[1]]),
    text(a.left - 10, a.at(0, 1)[1], "14", "end"),
    path([eq, [eq[0], a.ground]], { dashed: true, step: 2 }),
    text(eq[0], a.ground + 20, "25", "middle", 2),
    dot(eq[0], eq[1], 7, "orange", 2),
    text(eq[0] + 16, eq[1] + 6, `equivalence, pH ${num(+ph(25).toFixed(1))}`, "start", 2, true),
    acid === "weak" ? [path([half, [half[0], a.ground]], { dashed: true, step: 3 }), dot(half[0], half[1], 7, "green", 3), text(half[0], a.ground + 20, "12.5", "middle", 3), text(half[0], half[1] - 26, "pH = pKa", "middle", 3, true)] : [],
  );
}

// ---------------------------------------------------------------- electrochemistry

type Electrode = [metal: string, ion: string];
/** An open vessel with liquid in it, standing on `foot`. */
const vessel = (x: number, y: number, w: number, foot: number, level: number, step?: number): Shape[] => [box(x, level, w, foot - level, { fill: 0, step }), path([[x, y], [x, foot], [x + w, foot], [x + w, y]], { step })];

/**
 * A galvanic (voltaic) cell: anode on the left, cathode on the right, salt bridge, electrons in the wire.
 * galvanicCell(["Zn", "Zn²⁺"], ["Cu", "Cu²⁺"], "1.10 V")
 */
export function galvanicCell([leftMetal, leftIon]: Electrode, [rightMetal, rightIon]: Electrode, emf = "V"): FigurePicture {
  const [foot, level] = [236, 130];
  return figure(
    `A galvanic cell. ${leftMetal} in ${leftIon} is the anode, ${rightMetal} in ${rightIon} is the cathode. Electrons go through the wire from anode to cathode; a salt bridge joins the two solutions.`,
    300,
    vessel(36, 100, 170, foot, level),
    vessel(354, 100, 170, foot, level),
    box(72, 74, 28, 140, { fill: "white" }),
    box(460, 74, 28, 140, { fill: "orange" }),
    text(112, 180, leftIon, "start"),
    text(448, 180, rightIon, "end"),
    path([[86, 74], [86, 40], [252, 40]], { step: 1 }),
    path([[308, 40], [474, 40], [474, 74]], { step: 1 }),
    circle(280, 40, 28, { step: 1 }),
    text(280, 40, "V", "middle", 1, true),
    text(280, 86, emf === "V" ? "" : emf, "middle", 4, true),
    arrow([126, 22], [226, 22], { ink: 1, step: 2 }),
    text(248, 20, "e⁻", "middle", 2, true),
    poly([[170, 196], [170, 108], [390, 108], [390, 196], [362, 196], [362, 134], [198, 134], [198, 196]], { fill: 2, step: 3 }),
    text(280, 154, "salt bridge", "middle", 3),
    text(112, 258, "anode (−)", "middle", 2, true),
    text(448, 258, "cathode (+)", "middle", 2, true),
    text(112, 286, `${leftMetal} → ${leftIon}`, "middle", 4),
    text(448, 286, `${rightIon} → ${rightMetal}`, "middle", 4),
  );
}

/**
 * An electrolytic cell: one vessel, a battery, positive ions going to the cathode (left) and negative ions to the anode.
 * electrolyticCell("Na⁺", "Cl⁻", "Na", "Cl₂", "molten NaCl")
 */
export function electrolyticCell(cation: string, anion: string, atCathode: string, atAnode: string, liquid = ""): FigurePicture {
  const [foot, level] = [222, 112];
  return figure(
    `An electrolytic cell${liquid ? ` with ${liquid}` : ""}. ${cation} ions go to the negative cathode and give ${atCathode}; ${anion} ions go to the positive anode and give ${atAnode}.`,
    290,
    vessel(110, 86, 340, foot, level),
    box(150, 70, 26, 132, { fill: "black" }),
    box(384, 70, 26, 132, { fill: "black" }),
    path([[163, 70], [163, 36], [268, 36]]),
    path([[292, 36], [397, 36], [397, 70]]),
    line([268, 22], [268, 50], { ink: 0 }),
    line([292, 12], [292, 60], { ink: 0 }),
    text(250, 16, "−"),
    text(312, 16, "+"),
    arrow([372, 50], [308, 50], { ink: 1, step: 3 }),
    arrow([252, 50], [188, 50], { ink: 1, step: 3 }),
    text(340, 68, "e⁻", "middle", 3),
    text(220, 68, "e⁻", "middle", 3),
    arrow([262, 154], [190, 154], { ink: 0, step: 1 }),
    text(226, 134, cation, "middle", 1, true),
    arrow([298, 176], [370, 176], { ink: 1, step: 2 }),
    text(334, 198, anion, "middle", 2, true),
    text(96, 130, atCathode, "end", 4, true),
    text(464, 130, atAnode, "start", 4, true),
    text(163, 244, "cathode (−)", "middle", 1, true),
    text(397, 244, "anode (+)", "middle", 2, true),
    liquid ? text(280, 274, liquid) : [],
  );
}

/**
 * Standard electrode potentials on a scale, highest at the top. Up to about eight.
 * potentialLadder(["Zn²⁺/Zn", -0.76], ["H⁺/H₂", 0], ["Cu²⁺/Cu", 0.34])
 */
export function potentialLadder(...couples: [couple: string, volts: number][]): FigurePicture {
  const list = [...couples].sort((a, b) => b[1] - a[1]);
  const height = Math.max(240, list.length * 30 + 40);
  const [hi, lo] = [list[0][1], list[list.length - 1][1]];
  const y = (v: number) => 30 + ((hi - v) / (hi - lo || 1)) * (height - 60);
  const at = spread(list.map(([, v]) => y(v)), 28, 18);
  const tall = Math.max(height, at[at.length - 1] + 24);
  return figure(
    `Electrode potentials, highest first: ${list.map(([c, v]) => `${c} ${signed(v)} V`).join(", ")}. A higher value means a stronger oxidising agent.`,
    tall,
    line([190, 14], [190, tall - 14]),
    list.flatMap(([c, v], i): Shape[] => [
      path([[182, y(v)], [198, y(v)], [236, at[i]], [252, at[i]]], { step: i + 1 }),
      dot(190, y(v), 6, i ? "blue" : "orange", i + 1),
      text(262, at[i], `${signed(v)} V`, "start", i + 1, true),
      text(392, at[i], c, "start", i + 1),
    ]),
    arrow([24, tall / 2 - 30], [24, 20], { ink: 1, step: list.length + 1 }),
    arrow([24, tall / 2 + 30], [24, tall - 20], { ink: 0, step: list.length + 1 }),
    text(38, 34, "oxidises", "start", list.length + 1),
    text(38, 60, "better", "start", list.length + 1),
    text(38, tall - 60, "reduces", "start", list.length + 1),
    text(38, tall - 34, "better", "start", list.length + 1),
  );
}

// ---------------------------------------------------------------- electrons

/** One electron as a half-headed arrow in the middle of (x, y). */
const spin = (x: number, y: number, up: boolean, step?: number): Shape => path(up ? [[x, y + 12], [x, y - 12], [x - 7, y - 3]] : [[x, y - 12], [x, y + 12], [x + 7, y + 3]], { ink: up ? 0 : 1, step });
/** Hund's rule: how many arrows each of `boxes` boxes holds. */
const hund = (electrons: number, boxes: number) => Array.from({ length: boxes }, (_, i) => (electrons > i ? 1 : 0) + (electrons > boxes + i ? 1 : 0));

/**
 * Electron boxes with arrows, filled by Hund's rule: [subshell, electrons] or [subshell, electrons, boxes].
 * electronBoxes([["3d", 6], ["4s", 2]], { before: "[Ar]" }); `bracket`: a name under boxes counted from 0, for hybrids:
 * electronBoxes([["3d", 10], ["4s", 2], ["4p", 6]], { bracket: [5, 8, "sp³"] })
 */
export function electronBoxes(shells: [name: string, electrons: number, boxes?: number][], o: { before?: string; bracket?: [from: number, to: number, says: string] } = {}): FigurePicture {
  const sizes = shells.map(([name, n, boxes]) => {
    const size = boxes ?? ({ s: 1, p: 3, d: 5, f: 7 } as Record<string, number>)[name.replace(/[0-9*′ ]/g, "")[0]] ?? 1;
    if (n > 2 * size) throw new Error(`${name} cannot hold ${n}`);
    return size;
  });
  const total = sizes.reduce((a, b) => a + b, 0);
  const before = o.before ? wid(o.before) + 12 : 0;
  const box1 = Math.min(38, (552 - before - 14 * (shells.length - 1)) / total);
  // Too many for one row: as many subshells as fit on each.
  const small = box1 < 28;
  const size = small ? 34 : box1;
  let [x, row, index] = [before, 0, 0];
  const places = shells.map((_, i) => {
    const wide = Math.max(size * sizes[i], wid(shells[i][0]) + 4);
    if (x + wide > 552) [x, row] = [before, row + 1];
    const at = { x: x + (wide - size * sizes[i]) / 2, middle: x + wide / 2, row, first: index };
    x += wide + 14;
    index += sizes[i];
    return at;
  });
  const used = row ? 552 : x - 14;
  const shift = (560 - used) / 2;
  const tall = o.bracket ? 128 : 86;
  const shapes = shells.flatMap(([name, n], i): Shape[] => {
    const { x, middle, row } = places[i];
    const y = 8 + row * tall;
    return [
      ...hund(n, sizes[i]).flatMap((count, k): Shape[] => {
        const left = shift + x + k * size;
        const step = i + 1;
        return [
          box(left, y, size, 40, { step }),
          ...(count === 2 ? [spin(left + size / 2 - 6, y + 20, true, step), spin(left + size / 2 + 6, y + 20, false, step)] : count ? [spin(left + size / 2, y + 20, true, step)] : []),
        ];
      }),
      text(shift + middle, y + 62, name, "middle", i + 1),
    ];
  });
  if (o.bracket) {
    const [from, to, says] = o.bracket;
    const where = (k: number) => {
      const i = places.findIndex((p, j) => k >= p.first && k < p.first + sizes[j]);
      return { x: shift + places[i].x + (k - places[i].first) * size, y: 8 + places[i].row * tall };
    };
    const [a, b] = [where(from), where(to)];
    if (a.y !== b.y) throw new Error("A bracket has to stay on one row");
    shapes.push(path([[a.x + 2, a.y + 78], [a.x + 2, a.y + 86], [b.x + size - 2, a.y + 86], [b.x + size - 2, a.y + 78]], { ink: 1, step: shells.length + 1 }), text((a.x + b.x + size) / 2, a.y + 104, says, "middle", shells.length + 1, true));
  }
  return figure(
    `Electron boxes: ${o.before ?? ""} ${shells.map(([name, n]) => `${name} with ${n} ${n === 1 ? "electron" : "electrons"}`).join(", ")}${o.bracket ? `, ${o.bracket[2]} across boxes ${o.bracket[0] + 1} to ${o.bracket[1] + 1}` : ""}.`,
    (row + 1) * tall,
    o.before ? text(shift, 28, o.before, "start", undefined, true) : [],
    shapes,
  );
}

/**
 * The order in which subshells fill, one box after another, with n + l under each. `mark` picks ones to shade.
 * fillingOrder("4p", ["4s", "3d"])
 */
export function fillingOrder(upTo = "5p", mark: string[] = []): FigurePicture {
  const all = ["1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p", "5s", "4d", "5p", "6s", "4f", "5d", "6p", "7s"];
  const list = all.slice(0, all.indexOf(upTo) + 1 || all.length);
  const across = 6;
  return figure(
    `Subshells fill in this order: ${list.join(", ")}. Lower n + l fills first.`,
    Math.ceil(list.length / across) * 88,
    list.flatMap((name, i): Shape[] => {
      const row = Math.floor(i / across);
      const x = 8 + (i % across) * 94;
      const y = 6 + row * 88;
      const step = i + 1;
      return [
        box(x, y, 62, 44, { fill: mark.includes(name) ? 1 : 0, step }),
        text(x + 31, y + 22, name, "middle", step, true),
        text(x + 31, y + 64, `${+name[0] + "spdf".indexOf(name[1])}`, "middle", step),
        ...(i % across < across - 1 && i < list.length - 1 ? arrow([x + 66, y + 22], [x + 90, y + 22], { step }) : []),
      ];
    }),
  );
}

/** A short level with its electrons on it. */
function levelAt(x: number, y: number, electrons: number, step?: number, w = 40): Shape[] {
  return [
    line([x, y], [x + w, y], { step }),
    ...(electrons === 2 ? [spin(x + w / 2 - 7, y - 16, true, step), spin(x + w / 2 + 7, y - 16, false, step)] : electrons ? [spin(x + w / 2, y - 16, true, step)] : []),
  ];
}

/**
 * Crystal field splitting of the five d orbitals, with d¹ to d¹⁰ placed. `strong` field pairs first (octahedral only).
 * crystalField("octahedral", 6, "strong")
 */
export function crystalField(shape: "octahedral" | "tetrahedral", d: number, field: "weak" | "strong" = "weak"): FigurePicture {
  const oct = shape === "octahedral";
  const [low, high] = oct ? [3, 2] : [2, 3];
  const [nameLow, nameHigh, gap] = oct ? ["t₂g", "eg", "Δo"] : ["e", "t₂", "Δt"];
  let bottom: number[];
  let top: number[];
  if (oct && field === "strong") {
    bottom = hund(Math.min(d, 6), 3);
    top = hund(Math.max(0, d - 6), 2);
  } else {
    const all = hund(d, 5);
    bottom = all.slice(0, low).map((n, i) => n);
    top = all.slice(low);
  }
  const unpaired = [...bottom, ...top].filter((n) => n === 1).length;
  const row = (list: number[], y: number, step: number) => list.flatMap((n, i) => levelAt(430 - (list.length * 50) / 2 + i * 50, y, n, step));
  const [yHigh, yLow] = [80, 190];
  return figure(
    `${shape} crystal field, d${d}${oct ? `, ${field} field` : ""}: ${bottom.reduce((a, b) => a + b, 0)} electrons in ${nameLow}, ${top.reduce((a, b) => a + b, 0)} in ${nameHigh}, ${unpaired} unpaired.`,
    262,
    [0, 1, 2, 3, 4].flatMap((i) => [line([8 + i * 34, 135], [36 + i * 34, 135])]),
    text(92, 162, "free ion: 5 d"),
    path([[184, 135], [300, yHigh]], { dashed: true, step: 1 }),
    path([[184, 135], [300, yLow]], { dashed: true, step: 1 }),
    row(bottom, yLow, 2),
    row(top, yHigh, 3),
    text(520, yLow, nameLow, "start", 2, true),
    text(520, yHigh, nameHigh, "start", 3, true),
    both([318, yHigh + 6], [318, yLow - 6], { ink: 1, step: 4 }),
    text(330, 135, gap, "start", 4, true),
    text(430, 232, `d${"⁰¹²³⁴⁵⁶⁷⁸⁹"[d] ?? "¹⁰"}: ${unpaired} unpaired`, "middle", 5, true),
  );
}

/**
 * Molecular orbital ladder for H₂, He₂ and the second period diatomics and their ions: give the molecule and all its electrons.
 * moLadder("O₂", 16)
 */
export function moLadder(molecule: string, electrons: number): FigurePicture {
  if (electrons < 1 || (electrons > 4 && electrons < 7) || electrons > 20) throw new Error("From 1 to 4, or 7 to 20 electrons");
  const small = electrons <= 4;
  // Up to nitrogen the π2p pair lies below σ2p; from oxygen on it is the other way.
  const list: [string, number, boolean][] = small
    ? [["σ1s", 1, true], ["σ*1s", 1, false]]
    : [["σ2s", 1, true], ["σ*2s", 1, false], ...((electrons <= 14 ? [["π2p", 2, true], ["σ2p", 1, true]] : [["σ2p", 1, true], ["π2p", 2, true]]) as [string, number, boolean][]), ["π*2p", 2, false], ["σ*2p", 1, false]];
  let left = small ? electrons : electrons - 4;
  let [bonding, anti, unpaired] = [small ? 0 : 2, small ? 0 : 2, 0];
  const height = list.length * 46 + 16;
  const shapes = list.flatMap(([name, boxes, bonds], i): Shape[] => {
    const here = Math.min(left, 2 * boxes);
    left -= here;
    if (bonds) bonding += here;
    else anti += here;
    const filled = hund(here, boxes);
    unpaired += filled.filter((n) => n === 1).length;
    const y = height - 22 - i * 46;
    return [...filled.flatMap((n, k) => levelAt(280 - boxes * 28 + k * 56 + 8, y, n, i + 1)), text(360, y - 8, name, "start", i + 1)];
  });
  const order = (bonding - anti) / 2;
  const note = small ? [] : [text(8, height - 40, "1s filled,", "start"), text(8, height - 14, "not shown", "start")];
  return figure(
    `Molecular orbitals of ${molecule}, lowest at the bottom, ${electrons} electrons. Bond order ${num(order)}, ${unpaired} unpaired.`,
    height,
    shapes,
    note,
    text(8, 24, molecule, "start", undefined, true),
    text(8, 62, `bond order ${num(order)}`, "start", list.length + 1, true),
    text(8, 94, `${unpaired} unpaired`, "start", list.length + 1),
    arrow([520, height - 20], [520, 40]),
    text(540, 18, "energy", "end"),
  );
}

// ---------------------------------------------------------------- orbitals and shapes

/** A drop-shaped lobe from (x, y) reaching `far` in the direction `deg` (0 right, 90 up). */
function lobe(x: number, y: number, deg: number, far: number, wide: number, fill: number, step?: number): Shape {
  const a = (deg * Math.PI) / 180;
  const pts = Array.from({ length: 33 }, (_, i): Point => {
    const t = (i / 32) * Math.PI;
    const along = far * Math.sin(t / 2) ** 1.2;
    const across = wide * Math.sin(t) * (t < Math.PI ? 1 : 0);
    return [along, across];
  });
  const outline = [...pts, ...[...pts].reverse().map(([u, v]): Point => [u, -v])];
  return poly(outline.map(([u, v]) => [x + u * Math.cos(a) - v * Math.sin(a), y - u * Math.sin(a) - v * Math.cos(a)]), { fill, step });
}

export type Orbital = "s" | "px" | "py" | "pz" | "dxy" | "dyz" | "dxz" | "dx²−y²" | "dz²";
/**
 * The shapes of orbitals side by side, up to four, the two signs of a lobe in two colours.
 * orbitals("s", "px", "py", "pz")
 */
export function orbitals(...list: Orbital[]): FigurePicture {
  if (!list.length || list.length > 4) throw new Error("One to four orbitals");
  const slot = 560 / list.length;
  const r = Math.min(68, slot / 2 - 18);
  const y = 108;
  return figure(
    `Shapes of the ${list.join(", ")} orbital${list.length > 1 ? "s" : ""}.`,
    232,
    list.flatMap((name, i): Shape[] => {
      const x = slot * (i + 0.5);
      const step = i + 1;
      const [h, v] = name === "dyz" ? ["y", "z"] : name === "dxz" || name === "pz" || name === "dz²" ? ["x", "z"] : ["x", "y"];
      const axes: Shape[] = [path([[x - r - 10, y], [x + r + 10, y]]), path([[x, y - r - 10], [x, y + r + 10]])];
      let body: Shape[];
      if (name === "s") body = [circle(x, y, r * 0.65, { fill: 0, step })];
      else if (name.startsWith("p")) {
        const deg = name === "px" ? 0 : 90;
        body = [lobe(x, y, deg, r, r * 0.36, 0, step), lobe(x, y, deg + 180, r, r * 0.36, 1, step)];
      } else if (name === "dz²") {
        const ring: Point[] = Array.from({ length: 41 }, (_, k) => [x + r * 0.6 * Math.cos((k / 40) * 2 * Math.PI), y + r * 0.18 * Math.sin((k / 40) * 2 * Math.PI)]);
        body = [lobe(x, y, 90, r, r * 0.3, 0, step), lobe(x, y, 270, r, r * 0.3, 0, step), poly(ring, { fill: 1, step })];
      } else {
        const turn = name === "dx²−y²" ? 0 : 45;
        body = [0, 90, 180, 270].map((d, k) => lobe(x, y, d + turn, r, r * 0.28, k % 2, step));
      }
      return [...axes, ...body, text(x + r + 8, y - 18, h, "middle", step), text(x + 18, y - r - 14, v, "middle", step), text(x, 214, name === "s" ? "s" : name, "middle", step, true)];
    }),
  );
}

const HYBRIDS = {
  sp: { shape: "linear", angle: "180°", lobes: [180, 0] },
  sp2: { shape: "trigonal planar", angle: "120°", lobes: [90, 210, 330] },
  sp3: { shape: "tetrahedral", angle: "109.5°", lobes: [90, 199, 300, 345] },
  dsp2: { shape: "square planar", angle: "90°", lobes: [25, 155, 205, 335] },
  sp3d: { shape: "trigonal bipyramidal", angle: "90° and 120°", lobes: [90, 270, 180, 25, 325] },
  sp3d2: { shape: "octahedral", angle: "90°", lobes: [90, 270, 160, 340, 215, 35] },
} as const;

/**
 * Hybrid orbitals round one atom, with the shape and angle named. "sp", "sp2", "sp3", "dsp2", "sp3d" or "sp3d2"; `atom` is the centre.
 * hybrid("sp3", "C")
 */
export function hybrid(kind: keyof typeof HYBRIDS, atom = ""): FigurePicture {
  const h = HYBRIDS[kind];
  const name = kind.replace("3d2", "³d²").replace("3d", "³d").replace("sp3", "sp³").replace("sp2", "sp²");
  const [x, y] = [150, 120];
  return figure(
    `${name} hybrid orbitals${atom ? ` of ${atom}` : ""}: ${h.lobes.length} of them, ${h.shape}, ${h.angle}.`,
    240,
    h.lobes.map((deg, i) => lobe(x, y, deg, 106, 24, i % 2, i + 1)),
    circle(x, y, 17, { fill: "white", step: 1 }),
    atom ? text(x, y, atom, "middle", 1, true) : [],
    text(300, 70, `${name}: ${h.lobes.length} orbitals`, "start", h.lobes.length, true),
    text(300, 112, h.shape, "start", h.lobes.length + 1),
    text(300, 154, h.angle, "start", h.lobes.length + 1, true),
  );
}

// ---------------------------------------------------------------- the solid state

/** A corner view of a unit cube: x across, y back, z up, each 0 to 1. */
const cubeAt = (x: number, y: number, z: number): Point => [40 + x * 190 + y * 84, 270 - z * 190 - y * 62];
type Spot = [number, number, number];
const CORNERS: Spot[] = [0, 1].flatMap((x) => [0, 1].flatMap((y) => [0, 1].map((z): Spot => [x, y, z])));
const FACES: Spot[] = [[0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5], [0.5, 0.5, 0], [0.5, 0.5, 1]];
const EDGES: Spot[] = [[0.5, 0, 0], [0.5, 1, 0], [0.5, 0, 1], [0.5, 1, 1], [0, 0.5, 0], [1, 0.5, 0], [0, 0.5, 1], [1, 0.5, 1], [0, 0, 0.5], [1, 0, 0.5], [0, 1, 0.5], [1, 1, 0.5]];
const QUARTERS: Spot[] = [0.25, 0.75].flatMap((x) => [0.25, 0.75].flatMap((y) => [0.25, 0.75].map((z): Spot => [x, y, z])));
const cube = (): Shape[] =>
  CORNERS.flatMap((a) => CORNERS.filter((b) => a.filter((v, i) => v !== b[i]).length === 1 && a.join() < b.join()).map((b) => path([cubeAt(...a), cubeAt(...b)], { dashed: [a, b].every((c) => c[1] === 1 || c[0] === 0) && (a[1] === 1 && b[1] === 1 ? a[2] === 0 && b[2] === 0 || a[0] === 0 && b[0] === 0 : a[0] === 0 && b[0] === 0 && a[2] === 0 && b[2] === 0) })));
const atoms = (spots: Spot[], fill: Paint, step: number, r = 13): Shape[] => [...spots].sort((a, b) => b[1] - a[1]).map((s) => dot(...cubeAt(...s), r, fill, step));

/**
 * A simple ("sc"), body-centred ("bcc") or face-centred ("fcc") cubic cell with the line along which atoms touch.
 * unitCell("fcc"); pass false to leave the working out.
 */
export function unitCell(kind: "sc" | "bcc" | "fcc", touch = true): FigurePicture {
  const c = {
    sc: { name: "simple cubic", rule: "a = 2r", z: 1, count: ["8 corners × ⅛"], line: [[0, 0, 0], [1, 0, 0]] },
    bcc: { name: "body-centred", rule: "√3 a = 4r", z: 2, count: ["8 × ⅛ + 1 centre"], line: [[0, 0, 0], [1, 1, 1]] },
    fcc: { name: "face-centred", rule: "√2 a = 4r", z: 4, count: ["8 × ⅛ + 6 × ½"], line: [[0, 0, 0], [1, 0, 1]] },
  }[kind];
  const [from, to] = c.line.map((s) => cubeAt(...(s as Spot)));
  return figure(
    `A ${c.name} unit cell${touch ? `: atoms touch along the marked line, ${c.rule}, ${c.z} ${c.z === 1 ? "atom" : "atoms"} in a cell` : ""}.`,
    308,
    cube(),
    atoms(CORNERS, "blue", 1),
    kind === "bcc" ? atoms([[0.5, 0.5, 0.5]], "orange", 2) : [],
    kind === "fcc" ? atoms(FACES, "green", 2) : [],
    text(cubeAt(0.5, 0, 0)[0], 294, "a"),
    text(352, 60, c.name, "start", undefined, true),
    touch ? [line(from, to, { ink: 1, step: 3 }), text(352, 112, "touch along", "start", 3), text(352, 140, kind === "sc" ? "the edge" : kind === "bcc" ? "body diagonal" : "face diagonal", "start", 3), text(352, 178, c.rule, "start", 3, true), text(352, 224, c.count[0], "start", 4), text(352, 256, `Z = ${c.z}`, "start", 4, true)] : [],
  );
}

/**
 * Where the tetrahedral or the octahedral holes sit in a face-centred cubic cell.
 * holes("tetrahedral")
 */
export function holes(kind: "tetrahedral" | "octahedral"): FigurePicture {
  const tet = kind === "tetrahedral";
  const spots: Spot[] = tet ? QUARTERS : [...EDGES, [0.5, 0.5, 0.5]];
  const near: Spot[] = [[0, 0, 0], [0.5, 0, 0.5], [0.5, 0.5, 0], [0, 0.5, 0.5]];
  return figure(
    `${kind} holes in a face-centred cubic cell: ${tet ? "8 in a cell, each among 4 atoms" : "at the body centre and the edge centres, 4 in a cell, each among 6 atoms"}.`,
    308,
    cube(),
    atoms([...CORNERS, ...FACES], "blue", 1, 10),
    atoms(spots, "orange", 2, 8),
    tet ? near.map((a, i) => path([cubeAt(...a), cubeAt(0.25, 0.25, 0.25)], { ink: 1, step: 3 })) : [],
    text(352, 60, kind, "start", 2, true),
    text(352, 90, "holes", "start", 2, true),
    text(352, 140, tet ? "4 atoms round" : "6 atoms round", "start", 3),
    text(352, 180, tet ? "8 in a cell" : "4 in a cell", "start", 4, true),
    text(352, 214, tet ? "2 for each atom" : "1 for each atom", "start", 4),
  );
}

/**
 * Spheres in a plane ("square", "hexagonal") or layer on layer, seen from above ("AB", "ABC").
 * packing("ABC")
 */
export function packing(kind: "square" | "hexagonal" | "AB" | "ABC"): FigurePicture {
  const r = 25;
  const hex = kind !== "square";
  const high = hex ? r * Math.sqrt(3) : 2 * r;
  const rows = 4;
  const first = Array.from({ length: rows * 5 }, (_, i): Point => [40 + (i % 5) * 2 * r + (hex && Math.floor(i / 5) % 2 ? r : 0), 40 + Math.floor(i / 5) * high]);
  // The hollows between three spheres come in two kinds.
  const hollow = (up: number) => Array.from({ length: 9 }, (_, i): Point => {
    const row = Math.floor(i / 3);
    return [40 + r + (i % 3) * 2 * r + (row % 2 ? r : 0) + (up ? r : 0), 40 + row * high + (high * (up ? 2 : 1)) / 3 + (up ? 0 : 0)];
  });
  const layer = (at: Point[], fill: Paint, step: number, size: number) => at.map(([x, y]) => circle(x, y, size, { fill, step }));
  const says = { square: ["square packing", "4 neighbours"], hexagonal: ["hexagonal packing", "6 neighbours"], AB: ["layers ABAB", "hcp"], ABC: ["layers ABCABC", "ccp (fcc)"] }[kind];
  const b = hollow(0);
  const c = Array.from({ length: 6 }, (_, i): Point => [40 + 2 * r + (i % 3) * 2 * r + (Math.floor(i / 3) ? r : 0), 40 + Math.floor(i / 3) * high + (2 * high) / 3]);
  return figure(
    `${says[0]} seen from above: ${says[1]}.`,
    Math.max(74 + (rows - 1) * high, kind === "ABC" ? 226 : 0),
    layer(first, "blue", 1, r - 1),
    kind === "AB" || kind === "ABC" ? layer(b, "orange", 2, r * 0.62) : [],
    kind === "ABC" ? layer(c, "green", 3, r * 0.3) : [],
    text(320, 60, says[0], "start", 1, true),
    text(320, 94, says[1], "start", 2),
    kind === "AB" || kind === "ABC" ? [dot(355, 140, 11, "blue", 1), text(376, 140, "layer A", "start", 1), dot(355, 172, 11, "orange", 2), text(376, 172, "layer B", "start", 2)] : [],
    kind === "ABC" ? [dot(355, 204, 11, "green", 3), text(376, 204, "layer C", "start", 3)] : [],
  );
}

/**
 * Point defects in an ionic crystal: "perfect", "schottky" (a pair missing) or "frenkel" (a small ion moved between the others).
 * defect("frenkel")
 */
export function defect(kind: "perfect" | "schottky" | "frenkel"): FigurePicture {
  const [across, down, gap] = [6, 4, 50];
  const home = 7; // a + place
  const gone = kind === "schottky" ? [home, 15] : kind === "frenkel" ? [home] : [];
  const at = (i: number): Point => [26 + (i % across) * gap, 36 + Math.floor(i / across) * gap];
  const plus = (i: number) => (Math.floor(i / across) + (i % across)) % 2 === 0;
  const to: Point = [at(home)[0] + gap * 1.5, at(home)[1] + gap / 2];
  const says = { perfect: ["perfect crystal", "every place filled"], schottky: ["Schottky defect", "a + and a − missing", "density falls"], frenkel: ["Frenkel defect", "small ion moved", "density the same"] }[kind];
  return figure(
    `${says.join(": ")}.`,
    252,
    Array.from({ length: across * down }, (_, i): Shape[] => {
      const [x, y] = at(i);
      if (gone.includes(i)) return [circle(x, y, plus(i) ? 15 : 23, { dashed: true, step: 1 })];
      return [circle(x, y, plus(i) ? 15 : 23, { fill: plus(i) ? 1 : 0 }), text(x, y, plus(i) ? "+" : "−")];
    }).flat(),
    kind === "frenkel" ? [circle(...to, 11, { fill: "orange", step: 2 }), text(to[0], to[1], "+", "middle", 2, true), arrow([at(home)[0] + 14, at(home)[1] + 7], [to[0] - 14, to[1] - 7], { ink: 1, step: 2 })] : [],
    says.map((t, i) => text(310, 60 + i * 44, t, "start", i + 1, i === 0)),
  );
}

// ---------------------------------------------------------------- particles and liquids

type Panel = [title: string, kinds: [name: string, count: number][]];
const KINDS: Paint[] = ["blue", "orange", "green"];
/**
 * Particles in one or two beakers, such as before and after; up to three kinds, named below. Counts are drawn one for one.
 * particles(["before", [["N₂", 2], ["H₂", 6]]], ["after", [["NH₃", 4]]])
 */
export function particles(...panels: Panel[]): FigurePicture {
  const names = [...new Set(panels.flatMap((p) => p[1].map((k) => k[0])))];
  if (names.length > 3 || panels.length > 2) throw new Error("Up to two beakers and three kinds");
  const w = 220;
  const xs = panels.length === 1 ? [170] : [24, 316];
  return figure(
    `Particles: ${panels.map(([t, kinds]) => `${t}: ${kinds.map(([n, c]) => `${c} ${n}`).join(", ")}`).join("; ")}.`,
    268,
    panels.flatMap(([title, kinds], p): Shape[] => {
      const list = kinds.flatMap(([n, c]) => Array<number>(c).fill(names.indexOf(n)));
      if (list.length > 40) throw new Error("40 particles at most");
      const [x, step] = [xs[p], p + 1];
      return [
        path([[x, 36], [x, 196], [x + w, 196], [x + w, 36]], { step }),
        // A fixed scatter, mixing the kinds.
        ...list.map((_, i): Shape => {
          const spot = (i * 17) % 40;
          return dot(x + 20 + (spot % 8) * 25.5 + (Math.floor(spot / 8) % 2) * 6, 66 + Math.floor(spot / 8) * 28, 10, KINDS[list[i]], step);
        }),
        text(x + w / 2, 18, title, "middle", step, true),
      ];
    }),
    panels.length === 2 ? arrow([256, 118], [304, 118], { ink: 0, step: 2 }) : [],
    names.flatMap((n, i): Shape[] => [dot(280 - (names.length * 130) / 2 + i * 130 + 12, 238, 10, KINDS[i]), text(280 - (names.length * 130) / 2 + i * 130 + 30, 238, n, "start")]),
  );
}

/**
 * Osmosis: two liquids either side of a membrane that lets only the solvent through; the side with more solute rises.
 * osmosis("pure water", "sugar solution")
 */
export function osmosis(left = "solvent", right = "solution"): FigurePicture {
  const water = (x0: number, level: number): Shape[] => Array.from({ length: 12 }, (_, i) => dot(x0 + 22 + (i % 4) * 44, level + 20 + Math.floor(i / 4) * 34, 6, "blue"));
  return figure(
    `Osmosis: solvent passes through a semipermeable membrane from the ${left} to the ${right}, whose level rises. The pressure that stops it is the osmotic pressure.`,
    262,
    box(90, 100, 190, 120, { fill: 0 }),
    box(280, 60, 190, 160, { fill: 0 }),
    path([[90, 30], [90, 220], [470, 220], [470, 30]]),
    water(90, 100),
    water(280, 60),
    [[315, 100], [405, 100], [360, 134], [315, 172], [405, 172], [440, 134]].map(([x, y]) => dot(x, y, 12, "orange", 1)),
    line([280, 30], [280, 220], { dashed: true }),
    arrow([236, 201], [330, 201], { ink: 1, step: 2 }),
    path([[90, 60], [470, 60]], { dashed: true, step: 3 }),
    arrow([514, 36], [514, 100], { ink: 0, step: 4 }),
    text(514, 120, "π", "middle", 4, true),
    text(185, 244, left, "middle", 1, true),
    text(375, 244, right, "middle", 1, true),
    text(280, 14, "membrane"),
  );
}

// ---------------------------------------------------------------- acids and bases

/**
 * The pH line from 0 to 14 with things marked on it, up to six.
 * phLine([1.2, "stomach"], [7, "water"], [12.5, "bleach"])
 */
export function phLine(...marks: [ph: number, says: string][]): FigurePicture {
  const x = (v: number) => 30 + (v / 14) * 500;
  const list = [...marks].sort((a, b) => a[0] - b[0]);
  // Each label takes the first row where it has room; rows alternate above and below.
  const ends: number[] = [];
  const placed = list.map(([v, says]) => {
    const w = wid(`${says} ${num(v)}`);
    const mid = Math.max(w / 2 + 2, Math.min(558 - w / 2, x(v)));
    let row = 0;
    while (ends[row] !== undefined && ends[row] > mid - w / 2 - 8) row++;
    ends[row] = mid + w / 2;
    return { v, says, mid, row };
  });
  if (ends.length > 4) throw new Error("Too many marks close together");
  const y = 116;
  return figure(
    `The pH line from 0, most acidic, to 14, most basic. ${list.map(([v, s]) => `${s} at ${num(v)}`).join(", ")}.`,
    232,
    box(x(0), y - 10, x(7) - x(0), 20, { fill: 1 }),
    box(x(7), y - 10, x(14) - x(7), 20, { fill: 0 }),
    placed.flatMap(({ v, says, mid, row }, i): Shape[] => {
      const up = row % 2 === 0;
      const at = up ? y - 40 - (row / 2) * 40 : y + 66 + Math.floor(row / 2) * 38;
      return [dot(x(v), y, 7, "black", i + 1), path([[x(v), up ? y - 14 : y + 14], [x(v), up ? at + 16 : at - 16]], { step: i + 1 }), text(mid, at, `${says} ${num(v)}`, "middle", i + 1, true)];
    }),
    [0, 7, 14].filter((n) => !marks.some(([v]) => Math.abs(v - n) < 0.8)).map((n) => text(x(n), y + 30, `${n}`)),
    text(30, 220, "acidic", "start"),
    text(530, 220, "basic", "end"),
  );
}

/**
 * How a buffer holds the pH: added H⁺ is taken up by the base partner, added OH⁻ by the acid partner.
 * buffer("CH₃COOH", "CH₃COO⁻")
 */
export function buffer(acid: string, base: string): FigurePicture {
  const w = Math.max(wid(acid), wid(base)) + 24;
  if (w > 190) throw new Error("Names too long for a buffer picture");
  const [l, r] = [40 + w / 2, 520 - w / 2];
  return figure(
    `A buffer holds ${acid} and ${base}. Added H⁺ is taken up by ${base}; added OH⁻ is taken up by ${acid}.`,
    230,
    compound(l, 118, base, 1, true),
    compound(r, 118, acid, 1),
    path([[l, 96], [l, 62], [r, 62], [r, 96]], { ink: 1, step: 2 }),
    head([r, 62], [r, 96], { ink: 1, step: 2 }),
    text(280, 38, "add H⁺", "middle", 2, true),
    path([[r, 140], [r, 174], [l, 174], [l, 140]], { ink: 0, step: 3 }),
    head([l, 174], [l, 140], { ink: 0, step: 3 }),
    text(280, 198, "add OH⁻", "middle", 3, true),
    text(280, 118, "pH hardly moves", "middle", 4),
  );
}

// ---------------------------------------------------------------- the periodic table

const inTable = (period: number, group: number) => (period === 1 ? group === 1 || group === 18 : period <= 3 ? group <= 2 || group >= 13 : true);
const blockOf = (period: number, group: number) => (group <= 2 || (period === 1 && group === 18) ? "s" : group >= 13 ? "p" : "d");
type Shade = { says: string; groups?: number[]; block?: "s" | "p" | "d" | "f" };
/**
 * An outline of the periodic table with up to three sets shaded, and arrows for what rises across and down.
 * periodicTable({ shade: [{ groups: [17], says: "halogens" }], across: "radius falls", down: "radius grows" })
 */
export function periodicTable(o: { shade?: Shade[]; across?: string; down?: string } = {}): FigurePicture {
  const [size, left, top] = [25, 55, o.across ? 44 : 8];
  const shade = o.shade ?? [];
  const fills: (number | Paint)[] = [0, 1, "green"];
  const which = (period: number, group: number, block: string) => shade.findIndex((s) => s.block === block || (block !== "f" && s.groups?.includes(group)));
  const cellAt = (x: number, y: number, k: number): Shape => box(x, y, size, size, k < 0 ? {} : { fill: fills[k % 3], step: k + 1 });
  const main = Array.from({ length: 7 * 18 }, (_, i) => [Math.floor(i / 18) + 1, (i % 18) + 1]).filter(([p, g]) => inTable(p, g));
  const foot = top + 7 * size;
  const keys = foot + 2 * size + 30;
  const height = keys + shade.length * 30 + (o.down ? 30 : 0);
  return figure(
    `An outline of the periodic table${shade.length ? `, shaded: ${shade.map((s) => s.says).join(", ")}` : ""}${o.across ? `. Across a period: ${o.across}` : ""}${o.down ? `. Down a group: ${o.down}` : ""}.`,
    height,
    main.map(([p, g]) => cellAt(left + (g - 1) * size, top + (p - 1) * size, which(p, g, blockOf(p, g)))),
    Array.from({ length: 28 }, (_, i) => cellAt(left + (2 + (i % 14)) * size, foot + 8 + Math.floor(i / 14) * size, which(0, 0, "f"))),
    o.across ? [arrow([left + 2 * size, 30], [left + 15 * size, 30], { ink: 0, step: shade.length + 1 }), text(280, 12, o.across, "middle", shade.length + 1, true)] : [],
    o.down ? [arrow([30, top + 6], [30, foot - 6], { ink: 1, step: shade.length + 2 }), text(20, height - 16, `down: ${o.down}`, "start", shade.length + 2, true)] : [],
    shade.flatMap((s, k): Shape[] => [box(left, keys + k * 30 - 10, 20, 20, { fill: fills[k % 3], step: k + 1 }), text(left + 32, keys + k * 30, s.says, "start", k + 1)]),
  );
}

/**
 * A property down a group (or along a period) as columns to scale, values on top; negative values hang below.
 * propertyBars("ionisation enthalpy, kJ/mol", [["Li", 520], ["Na", 496], ["K", 419]])
 */
export function propertyBars(property: string, list: [name: string, value: number][]): FigurePicture {
  if (list.length > 7) throw new Error("Seven columns at most");
  const most = Math.max(0, ...list.map((v) => v[1]));
  const least = Math.min(0, ...list.map((v) => v[1]));
  const k = 140 / (most - least || 1);
  const zero = 66 + most * k;
  const slot = 540 / list.length;
  const foot = zero - least * k + 30;
  return figure(
    `${property}: ${list.map(([n, v]) => `${n} ${num(v)}`).join(", ")}.`,
    foot + 40,
    text(280, 16, property, "middle", undefined, true),
    list.flatMap(([n, v], i): Shape[] => {
      const x = 10 + slot * (i + 0.5);
      const wide = Math.min(56, slot - 16);
      const end = zero - v * k;
      return [
        { ...box(x - wide / 2, Math.min(zero, end), wide, Math.abs(end - zero), { fill: i % 2, step: i + 1 }), grow: v >= 0 } as Shape,
        text(x, end + (v < 0 ? 18 : -18), num(v), "middle", i + 1),
        text(x, foot + 22, n, "middle", undefined, true),
      ];
    }),
    line([10, zero], [550, zero]),
  );
}

// ---------------------------------------------------------------- colloids

/**
 * Soap in water: a few ions at the surface below the critical micelle concentration, a micelle above it, tails inwards round oil.
 * micelle()
 */
export function micelle(): FigurePicture {
  const one = (cx: number, cy: number, deg: number, inner: number, step: number): Shape[] => {
    const a = (deg * Math.PI) / 180;
    const at = (r: number): Point => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    return [path([at(inner), at(74)], { ink: 1, step }), dot(...at(82), 9, "blue", step)];
  };
  return figure(
    "A micelle: soap ions with their water-hating tails turned inwards round a drop of grease and their charged heads out in the water.",
    240,
    circle(120, 120, 28, { fill: 2, step: 1 }),
    Array.from({ length: 14 }, (_, i) => one(120, 120, (i * 360) / 14, 30, 2)),
    text(120, 228, "micelle", "middle", 2, true),
    dot(320, 70, 10, "blue", 3),
    text(346, 70, "head: likes water", "start", 3),
    path([[300, 120], [336, 120]], { ink: 1, step: 3 }),
    text(346, 120, "tail: hates water", "start", 3),
    circle(320, 170, 13, { fill: 2, step: 3 }),
    text(346, 170, "grease inside", "start", 3),
  );
}

/**
 * The Tyndall effect: a beam is not seen in a true solution and shows as a cone in a colloid.
 * tyndall()
 */
export function tyndall(): FigurePicture {
  const jar = (x: number): Shape[] => [box(x, 60, 150, 130, { fill: 0 }), path([[x, 36], [x, 190], [x + 150, 190], [x + 150, 36]])];
  return figure(
    "A beam of light goes through a true solution unseen, but its path shows in a colloid, because the larger particles scatter it: the Tyndall effect.",
    240,
    jar(70),
    jar(360),
    arrow([8, 120], [68, 120], { ink: 1, step: 1 }),
    arrow([298, 120], [358, 120], { ink: 1, step: 2 }),
    path([[70, 120], [220, 120]], { dashed: true, step: 1 }),
    poly([[360, 120], [510, 88], [510, 152]], { fill: 1, step: 2 }),
    Array.from({ length: 9 }, (_, i) => dot(388 + (i % 3) * 48 + (Math.floor(i / 3) % 2) * 14, 80 + Math.floor(i / 3) * 42, 6, "orange", 3)),
    text(145, 220, "true solution", "middle", 1, true),
    text(435, 220, "colloid", "middle", 2, true),
  );
}

// ---------------------------------------------------------------- enthalpy cycles

/**
 * Hess's law: A to B directly, and the same by way of C. Give each enthalpy change; the third leg is worked out if you leave it "".
 * hessCycle(["C + O₂", "CO₂", "CO + ½O₂"], ["ΔH = −393", "ΔH₁ = −110", "ΔH₂ = −283"])
 */
export function hessCycle([from, to, via]: [string, string, string], [direct, first, second]: [string, string, string]): FigurePicture {
  const [w1, w2, w3] = [boxWide(from), boxWide(to), boxWide(via)];
  const [l, r] = [Math.max(w1 / 2 + 4, 110), Math.min(556 - w2 / 2, 450)];
  mustFit(w1 / 2 + w2 / 2 + wid(direct) + 20 + (l - 4) + (556 - r) - 0, `${from} ${direct} ${to}`);
  return figure(
    `Hess's law. ${from} to ${to} directly, ${direct}; by way of ${via}: ${first}, then ${second}. Both routes change the enthalpy by the same amount.`,
    250,
    arrow([l + w1 / 2, 44], [r - w2 / 2, 44], { ink: 0, step: 1 }),
    text(280, 22, direct, "middle", 1, true),
    arrow([l, 44 + boxTall(from) / 2], [280 - w3 / 4, 210 - boxTall(via) / 2], { ink: 1, step: 2 }),
    text((l + 280 - w3 / 4) / 2 - 12, 130, first, "end", 2),
    arrow([280 + w3 / 4, 210 - boxTall(via) / 2], [r, 44 + boxTall(to) / 2], { ink: 1, step: 3 }),
    text((r + 280 + w3 / 4) / 2 + 12, 130, second, "start", 3),
    compound(l, 44, from, undefined, true),
    compound(r, 44, to),
    compound(280, 210, via, 2),
  );
}

/**
 * Enthalpy levels one after another, as in a Born-Haber cycle: where it starts, then each step as [change, what is there after, value].
 * enthalpySteps("Na(s) + ½Cl₂", ["sublimation", "Na(g) + ½Cl₂", 108], ["ionisation", "Na⁺(g) + e⁻ + ½Cl₂", 496])
 * Levels keep their true order of height, evenly spaced. Up to seven steps.
 */
export function enthalpySteps(start: string, ...steps: [name: string, after: string, value: number][]): FigurePicture {
  if (steps.length > 7) throw new Error("Seven steps at most");
  const totals = steps.reduce((list, [, , v]) => [...list, list[list.length - 1] + v], [0]);
  const heights = [...new Set(totals.map((t) => +t.toFixed(3)))].sort((a, b) => a - b);
  const height = heights.length * 54 + 16;
  const y = (t: number) => height - 18 - heights.indexOf(+t.toFixed(3)) * 54;
  const names = [start, ...steps.map((s) => s[1])];
  return figure(
    `Enthalpy levels from ${start}: ${steps.map(([n, after, v]) => `${n} ${signed(v)} to ${after}`).join("; ")}. All together ${signed(totals[totals.length - 1])}.`,
    height,
    totals.map((t, i): Shape[] => {
      // Two states at one height share the line and its words.
      const first = totals.findIndex((u) => +u.toFixed(3) === +t.toFixed(3));
      const said = i ? `${signed(steps[i - 1][2])} ${steps[i - 1][0]}` : "start";
      return [line([8, y(t)], [552, y(t)], { step: i || undefined }), ...(first === i ? [text(8, y(t) - 18, names[i], "start", i || undefined), text(552, y(t) - 18, said, "end", i || undefined, true)] : [])];
    }),
    // Each arrow in its own column, between the words.
    steps.map(([, , v], i) => arrow([230 + i * 18, y(totals[i])], [230 + i * 18, y(totals[i + 1])], { ink: v > 0 ? 0 : 1, step: i + 1 })),
  );
}
