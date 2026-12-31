/** Class slide pictures for circles, drawn to scale. */
import { circle, figure, line, rightAngle, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
const rad = (deg: number) => (deg * Math.PI) / 180;
const gap = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const unit = (a: Point, b: Point): Point => [(b[0] - a[0]) / (gap(a, b) || 1), (b[1] - a[1]) / (gap(a, b) || 1)];
const beside = (v: Point): { side: "start" | "middle" | "end"; bold: boolean } => ({ side: v[0] > 0.35 ? "start" : v[0] < -0.35 ? "end" : "middle", bold: true });

type Extras = {
  /** What a segment says: ["AB", "24"]. */
  says?: [segment: string, text: string, along?: number][];
  /** Angles with the vertex in the middle: ["ABC", "30°"]. */
  angles?: [string, string][];
  right?: string[];
  dashed?: string[];
  /** Points that are drawn to but not named. */
  hide?: string;
  /** Segments whose words go on the side of the centre. */
  inward?: string[];
};

/** One circle of radius 1. A number is a point on it (degrees, anticlockwise from the right); a pair is a point in units of the radius. O is the centre. */
export function inCircle(points: Record<string, number | [number, number]>, joins: string[], { says = [], angles = [], right = [], dashed = [], hide = "", inward = [] }: Extras = {}): FigurePicture {
  const units: Record<string, Point> = { O: [0, 0] };
  for (const [name, at] of Object.entries(points)) units[name] = typeof at === "number" ? [Math.cos(rad(at)), Math.sin(rad(at))] : at;
  const xs = [-1, 1, ...Object.values(units).map((p) => p[0])];
  const ys = [-1, 1, ...Object.values(units).map((p) => p[1])];
  const [x0, x1, y1] = [Math.min(...xs), Math.max(...xs), Math.max(...ys)];
  const tall = y1 - Math.min(...ys);
  const k = Math.min(440 / (x1 - x0), 210 / tall);
  const left = (560 - (x1 - x0) * k) / 2;
  const at = ([x, y]: Point): Point => [left + (x - x0) * k, 32 + (y1 - y) * k];
  const centre = at([0, 0]);
  const of = (name: string): Point => {
    if (!units[name]) throw new Error(`no point ${name}`);
    return at(units[name]);
  };
  const used = new Set([...joins, ...dashed].join(""));
  const shows = (name: string) => !hide.includes(name) && (name !== "O" || used.has("O") || "O" in points);
  const shapes: Shape[] = [circle(centre[0], centre[1], k, { fill: 0 })];
  joins.forEach((j, i) => shapes.push(line(of(j[0]), of(j[1]), { step: i + 1 })));
  dashed.forEach((j) => shapes.push(line(of(j[0]), of(j[1]), { dashed: true, step: 1 })));
  right.forEach(([a, v, b]) => shapes.push(rightAngle(of(v), of(a), of(b), { step: 2 })));
  for (const [[a, v, b], text] of angles) {
    const [u, w] = [unit(of(v), of(a)), unit(of(v), of(b))];
    const mid = unit([0, 0], [u[0] + w[0], u[1] + w[1]]);
    // A narrow angle needs its words further out.
    const half = Math.acos(Math.max(-1, Math.min(1, u[0] * w[0] + u[1] * w[1]))) / 2;
    const far = Math.min(76, Math.max(30, 16 / Math.sin(half)));
    shapes.push(words(of(v)[0] + mid[0] * far, of(v)[1] + mid[1] * far, text, { step: 3 }));
  }
  for (const [[a, b], text, f = 0.5] of says) {
    const [p, q] = [of(a), of(b)];
    const m: Point = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
    const along = unit(p, q);
    let n: Point = [-along[1], along[0]];
    const out = n[0] * (m[0] - centre[0]) + n[1] * (m[1] - centre[1]);
    if (inward.includes(a + b) ? out > 0 : out < -0.5) n = [-n[0], -n[1]];
    const flat = Math.abs(n[0]) < 0.35;
    shapes.push(words(m[0] + n[0] * (flat ? 0 : 10), m[1] + n[1] * (flat ? 17 : 12), text, { ...beside(n), step: 2 }));
  }
  for (const name of Object.keys(units).filter(shows)) {
    const p = of(name);
    // An angle at the centre pushes the O to its other side.
    const at0 = name === "O" ? angles.find(([[, v]]) => v === "O") : undefined;
    let out: Point = name === "O" ? [-0.7, 0.7] : unit(centre, p);
    if (at0) {
      const [u, w] = [unit(p, of(at0[0][0])), unit(p, of(at0[0][2]))];
      out = unit([u[0] + w[0], u[1] + w[1]], [0, 0]);
    }
    shapes.push(words(p[0] + out[0] * 17, p[1] + out[1] * 17, name, beside(out)));
  }
  const drawn = [...joins, ...dashed].join(", ");
  return figure(`A circle with ${drawn ? `the lines ${drawn}` : "points on it"}. ${[...says, ...angles].map(([s, t]) => `${s} is ${t}`).join(", ")}.`, 64 + tall * k, shapes);
}

type Pair = {
  tangent?: "direct" | "transverse";
  /** The common chord of two crossing circles. */
  chord?: boolean;
  says?: [first?: string, second?: string, apart?: string, line?: string];
};

/** Two circles with centres `d` apart, to scale. */
export function twoCircles(r: number, s: number, d: number, { tangent, chord, says = [] }: Pair = {}): FigurePicture {
  if (!(r > 0 && s > 0 && d > 0)) throw new Error("radii and distance must be more than zero");
  if (tangent === "transverse" && d <= r + s) throw new Error("no transverse tangent");
  if (tangent === "direct" && d <= Math.abs(r - s)) throw new Error("no direct tangent");
  if (chord && !(d < r + s && d > Math.abs(r - s))) throw new Error("the circles do not cross");
  const x0 = Math.min(-r, d - s);
  const x1 = Math.max(r, d + s);
  const big = Math.max(r, s);
  const k = Math.min(460 / (x1 - x0), 100 / big);
  const left = (560 - (x1 - x0) * k) / 2;
  const cy = 30 + big * k;
  const at = (x: number, y: number): Point => [left + (x - x0) * k, cy - y * k];
  const [a, b] = [at(0, 0), at(d, 0)];
  const shapes: Shape[] = [circle(a[0], a[1], r * k, { fill: 0 }), circle(b[0], b[1], s * k, { fill: 1 })];
  const [first, second, apart, said] = says;
  if (tangent) {
    const sign = tangent === "direct" ? 1 : -1;
    const cos = (r - sign * s) / d;
    const sin = Math.sqrt(1 - cos * cos);
    const p = at(r * cos, r * sin);
    const q = at(d + sign * s * cos, sign * s * sin);
    shapes.push(line(p, q, { step: 1 }), line(a, p, { dashed: true, step: 2 }), line(b, q, { dashed: true, step: 2 }));
    const f = sign > 0 ? 0.5 : 0.72;
    if (said) shapes.push(words(p[0] + (q[0] - p[0]) * f + (sign > 0 ? 0 : 14), p[1] + (q[1] - p[1]) * f - (sign > 0 ? 18 : 10), said, { side: sign > 0 ? "middle" : "start", bold: true, step: 1 }));
    if (first) shapes.push(words((a[0] + p[0]) / 2 - 8, (a[1] + p[1]) / 2, first, { side: "end", bold: true, step: 2 }));
    if (second) shapes.push(words((b[0] + q[0]) / 2 + 8, (b[1] + q[1]) / 2, second, { side: "start", bold: true, step: 2 }));
  } else {
    if (chord) {
      const x = (d * d + r * r - s * s) / (2 * d);
      const h = Math.sqrt(r * r - x * x);
      shapes.push(line(at(x, h), at(x, -h), { step: 1 }), line(a, at(x, h), { dashed: true, step: 2 }), line(b, at(x, h), { dashed: true, step: 2 }));
      if (said) shapes.push(words(at(x, 0)[0] + 8, cy + 24, said, { side: "start", bold: true, step: 1 }));
    }
    const low = (x: number, radius: number): Point => at(x - radius * Math.cos(rad(60)) * (x ? -1 : 1), -radius * Math.sin(rad(60)));
    const radius = (centre: Point, x: number, len: number, text: string | undefined, side: "start" | "end") => {
      if (!text) return;
      const end = low(x, len);
      shapes.push(line(centre, end, { step: 2 }), words((centre[0] + end[0]) / 2 + (side === "end" ? -8 : 8), (centre[1] + end[1]) / 2, text, { side, bold: true, step: 2 }));
    };
    radius(a, 0, r, first, "end");
    radius(b, d, s, second, "start");
  }
  shapes.push(line(a, b, { dashed: true }));
  const crossing = tangent === "transverse";
  if (apart) shapes.push(words(a[0] + (b[0] - a[0]) * (crossing ? 0.3 : 0.5), cy + (crossing ? 20 : -16), apart, { bold: true }));
  shapes.push(circle(a[0], a[1], 4, { fill: 2 }), circle(b[0], b[1], 4, { fill: 2 }));
  return figure(`Two circles with radii ${r} and ${s}, centres ${d} apart${tangent ? `, with their ${tangent} common tangent` : chord ? ", with their common chord" : ""}.`, 60 + 2 * big * k, shapes);
}
