/** Class slide pictures on square axes: points, lines, circles and conics, all placed by their equations. */
import { circle, figure, line as stroke, poly, words } from "./figures";
import { labelsThatDoNotFit } from "./pictures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
export type View = { x: [number, number]; y: [number, number] };
type Side = "start" | "middle" | "end";
type Spot = [x: number, y: number, side: Side];
type Tools = {
  view: View;
  /** From the question's units to the drawing's. */
  at: (x: number, y: number) => Point;
  k: number;
  step: number;
  add: (...shapes: Shape[]) => void;
  /** Dashed, or the next line colour. */
  look: (style: Style) => { dashed?: boolean; ink?: number };
  /** Writes `text` at the first spot where it is clear of other words. */
  say: (text: string, ...spots: Spot[]) => void;
};
export type Item = (t: Tools) => void;
type Style = { dashed?: boolean; says?: string };

const [WIDE, TALL, PAD] = [480, 230, 28];
const near = 1e-9;

const inside = (v: View, x: number, y: number) => x >= v.x[0] - near && x <= v.x[1] + near && y >= v.y[0] - near && y <= v.y[1] + near;
const must = (t: Tools, x: number, y: number): Point => {
  if (!inside(t.view, x, y)) throw new Error(`(${x}, ${y}) is off the plan`);
  return t.at(x, y);
};

/** Spots round a point, the nearest and clearest first. */
const round = ([x, y]: Point): Spot[] => [
  [x + 10, y - 17, "start"],
  [x - 10, y - 17, "end"],
  [x + 10, y + 19, "start"],
  [x - 10, y + 19, "end"],
  [x, y - 26, "middle"],
  [x, y + 28, "middle"],
  [x + 16, y, "start"],
  [x - 16, y, "end"],
  [x + 10, y - 44, "start"],
  [x - 10, y + 46, "end"],
  [x + 26, y - 26, "start"],
  [x - 26, y - 26, "end"],
  [x + 26, y + 26, "start"],
  [x - 26, y + 26, "end"],
];

type Stroke = { a: Point; b: Point; weight: number };

/** The edges a name should keep off: a drawn line counts ten times a dashed one. */
const strokesOf = (s: Shape): Stroke[][] => {
  if (s.type === "circle") {
    if (s.r < 12) return [];
    const at = (i: number): Point => [s.x + s.r * Math.cos((i * Math.PI) / 24), s.y + s.r * Math.sin((i * Math.PI) / 24)];
    return [Array.from({ length: 48 }, (_, i) => ({ a: at(i), b: at(i + 1), weight: s.dashed ? 1 : 10 }))];
  }
  if (s.type !== "line" && s.type !== "poly") return [];
  const points = s.type === "poly" ? [...s.at, s.at[0]] : s.at;
  const weight = "dashed" in s && s.dashed ? 1 : 10;
  return [points.slice(1).map((b, i) => ({ a: points[i], b, weight }))];
};

/** What a name written at this spot would sit on, each shape counted once. */
const crossings = (x: number, y: number, side: Side, text: string, drawn: Stroke[][]) => {
  const width = text.length * 11.5;
  const left = side === "start" ? x : side === "end" ? x - width : x - width / 2;
  const hits = ({ a, b }: Stroke) => {
    // Clip the segment to the box of the letters (Liang-Barsky).
    const d = [b[0] - a[0], b[1] - a[1]];
    let [from, to] = [0, 1];
    for (const [p, q] of [[-d[0], a[0] - left], [d[0], left + width - a[0]], [-d[1], a[1] - (y - 10)], [d[1], y + 11 - a[1]]]) {
      if (p === 0 && q < 0) return false;
      if (p < 0) from = Math.max(from, q / p);
      if (p > 0) to = Math.min(to, q / p);
    }
    return from <= to;
  };
  return drawn.reduce((sum, shape) => sum + (shape.some(hits) ? shape[0].weight : 0), 0);
};

/** A point, with its name beside it. */
export const dot = (x: number, y: number, says = ""): Item => (t) => {
  const p = must(t, x, y);
  t.add(circle(p[0], p[1], 7, { fill: 1, step: t.step }));
  if (says) t.say(says, ...round(p));
};

/** A piece of a line from one point to another; its name sits by the middle. */
export const seg = (a: Point, b: Point, style: Style = {}): Item => (t) => {
  const [p, q] = [must(t, ...a), must(t, ...b)];
  t.add(stroke(p, q, { step: t.step, ...(style.dashed ? { dashed: true } : { ink: 1 }) }));
  if (style.says) t.say(style.says, ...round([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]));
};

/** The whole line ax + by + c = 0, as far as the plan goes. */
export const line = (a: number, b: number, c: number, style: Style = {}): Item => (t) => {
  const { x, y } = t.view;
  const ends: Point[] = [];
  const keep = (px: number, py: number) => {
    if (inside(t.view, px, py) && !ends.some(([u, v]) => Math.hypot(u - px, v - py) < 1e-6)) ends.push([px, py]);
  };
  if (b) for (const px of x) keep(px, -(a * px + c) / b);
  if (a) for (const py of y) keep(-(b * py + c) / a, py);
  if (ends.length < 2) throw new Error(`The line ${a}x + ${b}y + ${c} = 0 misses the plan`);
  const [p, q] = [t.at(...ends[0]), t.at(...ends[1])];
  t.add(stroke(p, q, { step: t.step, ...t.look(style) }));
  if (!style.says) return;
  const spots = [0.93, 0.07, 0.8, 0.2, 0.66].flatMap((s) => round([p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s]).slice(0, 4));
  t.say(style.says, ...spots);
};

/** A closed shape, with what each side says written just outside it. */
export const shape = (points: Point[], says: string[] = [], style: { dashed?: boolean; bare?: boolean } = {}): Item => (t) => {
  const placed = points.map((p) => must(t, ...p));
  t.add(poly(placed, { step: t.step, ...(!style.bare && { fill: 0 }), ...(style.dashed && { dashed: true }) }));
  const mid = [0, 1].map((i) => placed.reduce((s, p) => s + p[i], 0) / placed.length);
  says.forEach((text, i) => {
    if (!text) return;
    const [a, b] = [placed[i], placed[(i + 1) % placed.length]];
    const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let [nx, ny] = [(b[1] - a[1]) / long, (a[0] - b[0]) / long];
    if (nx * (mx - mid[0]) + ny * (my - mid[1]) < 0) [nx, ny] = [-nx, -ny];
    const side: Side = Math.abs(nx) < 0.3 ? "middle" : nx > 0 ? "start" : "end";
    t.say(text, [mx + nx * 12, my + ny * 18, side], [mx - nx * 12, my - ny * 18, side === "start" ? "end" : side === "end" ? "start" : "middle"], ...round([mx, my]));
  });
};

/** A circle of the true centre and radius. */
export const ring = (cx: number, cy: number, r: number, style: Style = {}): Item => (t) => {
  if (!(inside(t.view, cx - r, cy) && inside(t.view, cx + r, cy) && inside(t.view, cx, cy - r) && inside(t.view, cx, cy + r))) {
    throw new Error(`The circle at (${cx}, ${cy}) of radius ${r} leaves the plan`);
  }
  const [x, y] = t.at(cx, cy);
  t.add(circle(x, y, r * t.k, { step: t.step, ...t.look(style) }));
  const R = r * t.k * 0.72;
  if (style.says) t.say(style.says, [x + R + 6, y - R - 8, "start"], [x - R - 6, y - R - 8, "end"], [x + R + 6, y + R + 8, "start"], [x - R - 6, y + R + 8, "end"]);
};

/** A curve given by f(u) = [x, y], cut where it leaves the plan. */
export const path = (f: (u: number) => Point, from: number, to: number, style: Style = {}): Item => (t) => {
  const pieces: Point[][] = [[]];
  for (let i = 0; i <= 240; i++) {
    const [x, y] = f(from + ((to - from) * i) / 240);
    if (Number.isFinite(x + y) && inside(t.view, x, y)) pieces.at(-1)!.push(t.at(x, y));
    else if (pieces.at(-1)!.length) pieces.push([]);
  }
  const drawn = pieces.filter((p) => p.length > 1);
  if (!drawn.length) throw new Error("The curve misses the plan");
  const look = t.look(style);
  t.add(...drawn.map((at): Shape => ({ type: "line", at, step: t.step, ...look })));
  if (style.says) t.say(style.says, ...round(drawn.at(-1)!.at(-1)!), ...round(drawn[0][0]));
};

/** An oval about (h, k) with half-widths a across and b up. */
export const oval = (h: number, k: number, a: number, b: number, style: Style = {}): Item =>
  path((u) => [h + a * Math.cos(u), k + b * Math.sin(u)], 0, 2 * Math.PI, style);

/** Words at a place of the plan. */
export const note = (x: number, y: number, says: string): Item => (t) => {
  const p = must(t, x, y);
  t.say(says, [p[0], p[1], "middle"], [p[0], p[1] - 26, "middle"], [p[0], p[1] + 26, "middle"], ...round(p));
};

/** The same item, moving in from `by` units away. */
export const slid = (by: Point, item: Item): Item => (t) =>
  item({ ...t, add: (...shapes) => t.add(...shapes.map((s) => ({ ...s, away: [by[0] * t.k, -by[1] * t.k] as Point }))) });

/** The axes, then each item in turn; items in one array open together. */
export function coords(alt: string, view: View, ...items: (Item | Item[])[]): FigurePicture {
  const [w, h] = [view.x[1] - view.x[0], view.y[1] - view.y[0]];
  if (!(w > 0 && h > 0)) throw new Error("A plan needs room both ways");
  const k = Math.min(WIDE / w, TALL / h);
  const left = (560 - w * k) / 2;
  const height = h * k + 2 * PAD;
  const at = (x: number, y: number): Point => [left + (x - view.x[0]) * k, PAD + (view.y[1] - y) * k];
  const shapes: Shape[] = [];
  const written: Shape[] = [];
  const names: { text: string; spots: Spot[]; step: number }[] = [];
  const clear = (s: Shape) => labelsThatDoNotFit({ kind: "figure", alt, height, shapes: [...written, s] }).length === 0;
  let ink = 0;
  const tools = (step: number): Tools => ({
    view,
    at,
    k,
    step,
    add: (...s) => shapes.push(...s),
    look: (style) => (style.dashed ? { dashed: true } : { ink: ink++ }),
    say: (text, ...spots) => void names.push({ text, spots, step }),
  });
  if (view.y[0] <= 0 && view.y[1] >= 0) shapes.push(stroke(at(view.x[0], 0), at(view.x[1], 0), { dashed: true }));
  if (view.x[0] <= 0 && view.x[1] >= 0) shapes.push(stroke(at(0, view.y[0]), at(0, view.y[1]), { dashed: true }));
  items.forEach((item, i) => [item].flat().forEach((one) => one(tools(i + 1))));
  // Names go in last, so each can keep off everything drawn.
  const strokes = shapes.flatMap(strokesOf);
  for (const { text, spots, step } of names) {
    const tries = spots.map(([x, y, side]) => ({ x, y, side, shape: words(x, y, text, { side, bold: true, step }) }));
    const cost = (t: (typeof tries)[number]) => (clear(t.shape) ? 0 : 1000) + crossings(t.x, t.y, t.side, text, strokes);
    const found = tries.map((t) => ({ t, c: cost(t) })).reduce((a, b) => (b.c < a.c ? b : a)).t.shape;
    written.push(found);
    shapes.push(found);
  }
  return figure(alt, height, ...shapes);
}
