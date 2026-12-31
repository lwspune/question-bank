/** Class slide pictures on a pair of axes: curves, tangents, areas, jumps and holes, all drawn from the functions. */
import { circle, figure, line, poly, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
type Fn = (x: number) => number;

export type Graph = {
  /** The part of the plane that is drawn. */
  from: number;
  to: number;
  low: number;
  high: number;
  /** `f` may give NaN where it has no value. `breaks`: where it jumps. `says` stands at the right end of the curve. */
  curves: { f: Fn; says?: string; breaks?: number[]; dashed?: boolean }[];
  /** Between f and g (the x axis when there is no g). */
  areas?: { f: Fn; g?: Fn; from: number; to: number; says?: string }[];
  /** The line that touches f at x = at. */
  tangents?: { f: Fn; at: number; says?: string }[];
  /** Full dots, and empty ones for a value the function does not take. */
  dots?: [x: number, y: number, says: string][];
  holes?: [x: number, y: number][];
  /** Dashed lines across the plan: x = value, y = value. */
  upright?: number[];
  level?: number[];
  /** Names on the axes. */
  across?: [x: number, says: string][];
  up?: [y: number, says: string][];
  /** One unit is as long across as up: for circles, slopes and distances. */
  square?: boolean;
};

const [WIDE, TALL, LEFT, TOP] = [480, 210, 40, 16];

/** Curves first, then areas, then tangents, then dots, each opening after the one before. */
export function graph(alt: string, g: Graph): FigurePicture {
  const { from, to, low, high } = g;
  if (!(to > from && high > low)) throw new Error("A plan needs room both ways");
  let [kx, ky] = [WIDE / (to - from), TALL / (high - low)];
  if (g.square) kx = ky = Math.min(kx, ky);
  const left = LEFT + (WIDE - kx * (to - from)) / 2;
  const at = (x: number, y: number): Point => [left + (x - from) * kx, TOP + (high - y) * ky];
  const near = 1e-9;
  const inside = (x: number, y: number) => x >= from - near && x <= to + near && y >= low - near && y <= high + near;
  const must = (x: number, y: number) => {
    if (!inside(x, y)) throw new Error(`(${x}, ${y}) is off the plan`);
    return at(x, y);
  };
  const [right, foot] = [left + kx * (to - from), TOP + ky * (high - low)];
  const [x0, y0] = [Math.min(Math.max(0, from), to), Math.min(Math.max(0, low), high)];
  const axis = at(x0, y0);

  /** The curve in pieces: a new one after each jump and wherever it leaves the plan. */
  const pieces = (f: Fn, breaks: number[] = []): Point[][] => {
    const edges = [from, ...breaks.filter((b) => b > from && b < to).sort((a, b) => a - b), to];
    const out: Point[][] = [];
    edges.slice(1).forEach((end, i) => {
      const start = edges[i];
      const gap = (end - start) * 1e-6;
      let now: Point[] = [];
      for (let k = 0; k <= 160; k++) {
        const x = Math.min(Math.max(start + ((end - start) * k) / 160, start + gap), end - gap);
        const y = f(x);
        if (Number.isFinite(y) && inside(x, y)) now.push(at(x, y));
        else if (now.length) [now] = [[], out.push(now)];
      }
      if (now.length > 1) out.push(now);
    });
    return out.filter((p) => p.length > 1);
  };

  let step = 0;
  const shapes: (Shape | Shape[])[] = [
    line([left - 8, axis[1]], [right + 8, axis[1]]),
    line([axis[0], foot + 6], [axis[0], TOP - 8]),
    (g.upright ?? []).map((x) => line(must(x, high), at(x, low), { dashed: true })),
    (g.level ?? []).map((y) => line(must(from, y), at(to, y), { dashed: true })),
    (g.across ?? []).map(([x, says]) => words(must(x, y0)[0], axis[1] + 18, says)),
    (g.up ?? []).map(([y, says]) => words(axis[0] - 8, must(x0, y)[1], says, { side: "end" })),
  ];
  let ink = 0;
  for (const c of g.curves) {
    step++;
    const parts = pieces(c.f, c.breaks);
    const look = c.dashed ? { dashed: true } : { ink: ink++ };
    shapes.push(parts.map((p): Shape => ({ type: "line", at: p, step, ...look })));
    const end = parts.at(-1)?.at(-1);
    if (c.says && end) shapes.push(words(end[0] + 6, Math.min(Math.max(end[1], 14), foot - 6), c.says, { side: "start", bold: true, step }));
  }
  for (const a of g.areas ?? []) {
    step++;
    const xs = Array.from({ length: 61 }, (_, i) => a.from + ((a.to - a.from) * i) / 60);
    const other = a.g ?? (() => 0);
    shapes.push(poly([...xs.map((x) => must(x, a.f(x))), ...xs.reverse().map((x) => must(x, other(x)))], { fill: 0, step }));
    if (a.says) {
      // In the middle of the widest place, where there is most room.
      const best = xs.reduce((m, x) => (Math.abs(a.f(x) - other(x)) > Math.abs(a.f(m) - other(m)) + near ? x : m), (a.from + a.to) / 2);
      const x = Math.min(Math.max(best, a.from + (a.to - a.from) * 0.25), a.to - (a.to - a.from) * 0.25);
      const p = at(x, (a.f(x) + other(x)) / 2);
      shapes.push(words(p[0], p[1], a.says, { bold: true, step }));
    }
  }
  for (const t of g.tangents ?? []) {
    step++;
    const h = (to - from) * 1e-5;
    const slope = (t.f(t.at + h) - t.f(t.at - h)) / (2 * h);
    const [px, py] = [t.at, t.f(t.at)];
    must(px, py);
    const reach = (to - from) * 0.28;
    // Cut to the plan at both ends.
    const xs = [px - reach, px + reach].map((x) => {
      const y = py + slope * (x - px);
      const kept = Math.min(Math.max(y, low), high);
      const cut = slope && kept !== y ? px + (kept - py) / slope : x;
      return Math.min(Math.max(cut, from), to);
    });
    const [a, b] = xs.map((x) => at(x, py + slope * (x - px)));
    shapes.push(line(a, b, { step, ink: 1 }));
    if (t.says) shapes.push(words(b[0] + 6, Math.min(Math.max(b[1], 14), foot - 6), t.says, { side: "start", bold: true, step }));
  }
  step++;
  shapes.push((g.holes ?? []).map(([x, y]) => circle(...must(x, y), 7, { step })));
  for (const [x, y, says] of g.dots ?? []) {
    const [px, py] = must(x, y);
    shapes.push(circle(px, py, 7, { fill: 1, step }));
    if (says) shapes.push(words(px, py - 26 > 8 ? py - 26 : py + 26, says, { bold: true, step }));
    step++;
  }
  return figure(alt, foot + 28, ...shapes);
}

/** Thin columns under a curve, each as tall as the curve at its middle: the area as a sum. */
export function strips(alt: string, f: Fn, { from, to, n }: { from: number; to: number; n: number }): FigurePicture {
  const xs = Array.from({ length: 81 }, (_, i) => from + ((to - from) * i) / 80);
  const most = Math.max(...xs.map(f));
  if (Math.min(...xs.map(f)) < 0 || !(most > 0)) throw new Error("Strips stand on the axis, so the curve has to stay above it");
  const foot = TOP + TALL;
  const at = (x: number, y: number): Point => [LEFT + ((x - from) / (to - from)) * WIDE, foot - (y / most) * TALL];
  const wide = (to - from) / n;
  return figure(
    alt,
    foot + 32,
    line([LEFT - 8, foot], [LEFT + WIDE + 8, foot]),
    Array.from({ length: n }, (_, i) => {
      const [a, b] = [from + i * wide, from + (i + 1) * wide];
      const tall = f((a + b) / 2);
      return { ...poly([at(a, tall), at(b, tall), at(b, 0), at(a, 0)], { fill: 0, step: i + 1 }), grow: true } as Shape;
    }),
    { type: "line", at: xs.map((x) => at(x, f(x))), step: n + 1 },
    words(LEFT, foot + 18, `${+from.toFixed(2)}`),
    words(LEFT + WIDE, foot + 18, `${+to.toFixed(2)}`),
  );
}
