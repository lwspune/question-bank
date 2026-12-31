/**
 * Vectors and solid geometry for class slides: arrows, lines, points, flat
 * faces and balls placed by their real coordinates. `flat` is a plane (x right,
 * y up); `space` is drawn with x coming forward, y to the right and z up.
 * One scale both ways, so lengths and angles on a plane are true.
 */
import { figure, line, poly, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Pt = number[];
type XY = [number, number];
export type Side = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
type Look = { side?: Side; step?: number; dashed?: boolean; fill?: number };
export type Item =
  | ({ t: "arrow"; a: Pt; b: Pt; says?: string } & Look)
  | ({ t: "seg"; a: Pt; b: Pt; says?: string } & Look)
  | ({ t: "dot"; at: Pt; says?: string } & Look)
  | ({ t: "face"; pts: Pt[]; says?: string } & Look)
  | ({ t: "ball"; at: Pt; r: number; says?: string } & Look)
  | ({ t: "right"; at: Pt; a: Pt; b: Pt } & Look)
  | ({ t: "arc"; at: Pt; a: Pt; b: Pt; says?: string } & Look)
  | ({ t: "text"; at: Pt; says: string } & Look);

export const arrow = (a: Pt, b: Pt, says?: string, look: Look = {}): Item => ({ t: "arrow", a, b, says, ...look });
export const seg = (a: Pt, b: Pt, says?: string, look: Look = {}): Item => ({ t: "seg", a, b, says, ...look });
export const dot = (at: Pt, says?: string, look: Look = {}): Item => ({ t: "dot", at, says, ...look });
export const face = (pts: Pt[], says?: string, look: Look = {}): Item => ({ t: "face", pts, says, ...look });
export const ball = (at: Pt, r: number, says?: string, look: Look = {}): Item => ({ t: "ball", at, r, says, ...look });
/** The small square of a right angle at `at`, between the ways to a and b. */
export const rightAt = (at: Pt, a: Pt, b: Pt, look: Look = {}): Item => ({ t: "right", at, a, b, ...look });
/** An angle mark at `at`, from the way to a round to the way to b. */
export const arc = (at: Pt, a: Pt, b: Pt, says?: string, look: Look = {}): Item => ({ t: "arc", at, a, b, says, ...look });
export const text = (at: Pt, says: string, look: Look = {}): Item => ({ t: "text", at, says, ...look });

const WAY: Record<Side, XY> = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], ne: [0.7, -0.7], nw: [-0.7, -0.7], se: [0.7, 0.7], sw: [-0.7, 0.7] };

const flatten = (p: Pt): XY => [p[0], p[1]];
const oblique = ([x, y, z]: Pt): XY => [y - 0.5 * x, z - 0.4 * x];

function draw(alt: string, items: Item[], project: (p: Pt) => XY, tallest: number, solid: boolean): FigurePicture {
  const marks: XY[] = items.flatMap((i): XY[] => {
    if (i.t === "arrow" || i.t === "seg") return [project(i.a), project(i.b)];
    if (i.t === "face") return i.pts.map(project);
    if (i.t === "ball") {
      const [x, y] = project(i.at);
      return [[x - i.r, y - i.r], [x + i.r, y + i.r]];
    }
    return [project(i.at)];
  });
  const xs = marks.map((p) => p[0]);
  const ys = marks.map((p) => p[1]);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const [wide, tall] = [maxX - minX || 1, maxY - minY || 1];
  const pad = 40;
  const scale = Math.min((560 - 2 * 80) / wide, (tallest - 2 * pad) / tall);
  const height = Math.max(150, tall * scale + 2 * pad);
  const left = (560 - wide * scale) / 2;
  const top = (height - tall * scale) / 2;
  const to = (p: Pt): XY => {
    const [x, y] = project(p);
    return [left + (x - minX) * scale, top + (maxY - y) * scale];
  };
  const middle: XY = [280, height / 2];

  const under: Shape[] = [];
  const over: Shape[] = [];
  const names: Shape[] = [];
  const name = (at: XY, way: XY, says: string, step?: number, off = 20) => {
    const x = Math.min(552, Math.max(8, at[0] + way[0] * off));
    const y = Math.min(height - 16, Math.max(16, at[1] + way[1] * off));
    const side = way[0] > 0.35 ? "start" : way[0] < -0.35 ? "end" : "middle";
    names.push(words(x, y, says, { side, step, bold: true }));
  };
  const away = (a: XY, b: XY): XY => {
    const at: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let way: XY = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
    if (way[0] * (at[0] - middle[0]) + way[1] * (at[1] - middle[1]) < 0) way = [-way[0], -way[1]];
    return way;
  };
  const unit = (from: XY, p: XY): XY => {
    const d = Math.hypot(p[0] - from[0], p[1] - from[1]) || 1;
    return [(p[0] - from[0]) / d, (p[1] - from[1]) / d];
  };

  for (const i of items) {
    const look = { step: i.step, dashed: i.dashed };
    if (i.t === "arrow" || i.t === "seg") {
      const [a, b] = [to(i.a), to(i.b)];
      over.push(line(a, b, look));
      if (i.t === "arrow") {
        const [ux, uy] = unit(a, b);
        const back = (side: number): XY => [b[0] - 15 * ux - side * 7 * uy, b[1] - 15 * uy + side * 7 * ux];
        over.push(poly([b, back(1), back(-1)], { step: i.step, fill: i.fill ?? 0 }));
      }
      if (i.says) name([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], i.side ? WAY[i.side] : away(a, b), i.says, i.step);
    } else if (i.t === "face") {
      const pts = i.pts.map(to);
      under.push(poly(pts, { ...look, fill: i.fill ?? 1 }));
      if (i.says) name([pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length], i.side ? WAY[i.side] : [0, 0], i.says, i.step);
    } else if (i.t === "ball") {
      const [x, y] = to(i.at);
      const r = i.r * scale;
      under.push({ type: "circle", x, y, r, ...look, ...(i.fill !== undefined && { fill: i.fill }) });
      if (solid) under.push({ type: "line", at: ring(x, y, r), step: i.step, dashed: true });
      if (i.says) name([x + r * 0.7, y - r * 0.7], i.side ? WAY[i.side] : WAY.ne, i.says, i.step, 14);
    } else if (i.t === "dot") {
      const [x, y] = to(i.at);
      over.push({ type: "circle", x, y, r: 6, step: i.step, fill: i.fill ?? 0 });
      if (i.says) name([x, y], WAY[i.side ?? "ne"], i.says, i.step);
    } else if (i.t === "right") {
      const c = to(i.at);
      const [u, v] = [unit(c, to(i.a)), unit(c, to(i.b))];
      const at = (p: number, q: number): XY => [c[0] + 16 * (p * u[0] + q * v[0]), c[1] + 16 * (p * u[1] + q * v[1])];
      over.push({ type: "line", at: [at(1, 0), at(1, 1), at(0, 1)], step: i.step });
    } else if (i.t === "arc") {
      const c = to(i.at);
      const [u, v] = [unit(c, to(i.a)), unit(c, to(i.b))];
      const from = Math.atan2(u[1], u[0]);
      let turn = Math.atan2(v[1], v[0]) - from;
      if (turn > Math.PI) turn -= 2 * Math.PI;
      if (turn < -Math.PI) turn += 2 * Math.PI;
      const at = (r: number, a: number): XY => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
      over.push({ type: "line", at: Array.from({ length: 13 }, (_, k) => at(30, from + (turn * k) / 12)), step: i.step });
      if (i.says) name(at(30, from + turn / 2), i.side ? WAY[i.side] : [Math.cos(from + turn / 2), Math.sin(from + turn / 2)], i.says, i.step, 14);
    } else {
      name(to(i.at), i.side ? WAY[i.side] : [0, 0], i.says, i.step);
    }
  }
  return figure(alt, Math.round(height), under, over, names);
}

/** The line round the middle of a ball, seen a little from above. */
const ring = (x: number, y: number, r: number): XY[] =>
  Array.from({ length: 33 }, (_, k): XY => [x + r * Math.cos((k * Math.PI) / 16), y + r * 0.3 * Math.sin((k * Math.PI) / 16)]);

/** Arrows and points on a plane, x to the right and y up. */
export const flat = (alt: string, items: Item[], look: { tall?: number } = {}): FigurePicture => draw(alt, items, flatten, look.tall ?? 280, false);

/** Points in space; `axes` draws x, y and z of that length from the origin, or [back, forward] to show the negative side. */
export function space(alt: string, items: Item[], look: { axes?: number; back?: number; tall?: number } = {}): FigurePicture {
  const { axes, back = 0 } = look;
  const frame: Item[] = axes
    ? [
        arrow([-back, 0, 0], [axes, 0, 0]),
        arrow([0, -back, 0], [0, axes, 0]),
        arrow([0, 0, -back], [0, 0, axes]),
        text([axes, 0, 0], "x", { side: "sw" }),
        text([0, axes, 0], "y", { side: "e" }),
        text([0, 0, axes], "z", { side: "n" }),
      ]
    : [];
  return draw(alt, [...frame, ...items], oblique, look.tall ?? 300, true);
}
