/** Pictures for algebra, drawn to scale: areas cut and moved, a curve and its roots, two lines, shaded number lines. */
import { box, circle, figure, line, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
type Side = [size: number, says: string];

const LEFT = 30;
const RIGHT = 530;
const show = (v: number) => `${+v.toFixed(2)}`.replace("-", "−");

/** A rectangle cut by both its sides, so a product of brackets is seen as areas: parts across, parts down, and what each part says. */
export function areaGrid(across: Side[], down: Side[], cells: string[][] = []): FigurePicture {
  if ([...across, ...down].some(([size]) => size <= 0)) throw new Error("Every side of an area needs a length");
  const total = (list: Side[]) => list.reduce((sum, [size]) => sum + size, 0);
  const k = Math.min(400 / total(across), 190 / total(down));
  const [left, top] = [70, 8];
  const starts = (list: Side[]) => list.map((_, i) => total(list.slice(0, i)) * k);
  const [xs, ys] = [starts(across), starts(down)];
  const shapes: Shape[] = [];
  down.forEach(([h], j) =>
    across.forEach(([w], i) => {
      const [x, y, step] = [left + xs[i], top + ys[j], Math.max(i, j) + 1];
      shapes.push(box(x, y, w * k, h * k, { fill: i === j ? (i % 2 ? 2 : 0) : 1, step }));
      const says = cells[j]?.[i];
      if (says) shapes.push(words(x + (w * k) / 2, y + (h * k) / 2, says, { step, bold: true }));
    }),
  );
  across.forEach(([w, says], i) => shapes.push(words(left + xs[i] + (w * k) / 2, top + total(down) * k + 18, says, { bold: true })));
  down.forEach(([h, says], j) => shapes.push(words(left - 10, top + ys[j] + (h * k) / 2, says, { side: "end", bold: true })));
  const side = (list: Side[]) => list.map(([, says]) => says).join(" + ");
  return figure(`A rectangle ${side(across)} across and ${side(down)} down, cut into its parts.`, top + total(down) * k + 34, shapes);
}

/** a² with b² cut from a corner; the top piece turns and moves to the side, leaving (a + b) across and (a − b) up. */
export function differenceMove(a: number, b: number, says: [a: string, b: string] = [`${a}`, `${b}`]): FigurePicture {
  if (!(a > b && b > 0)) throw new Error(`Cannot cut a square of ${b} from a square of ${a}`);
  const [left, top] = [110, 8];
  const s = Math.min(190, (380 * a) / (a + b));
  const [kb, rest] = [(b / a) * s, ((a - b) / a) * s];
  const low = top + kb;
  const away: Point = [left + rest / 2 - (left + s + kb / 2), top + kb / 2 - (low + rest / 2)];
  const sum = `${says[0]} + ${says[1]}`;
  const less = `${says[0]} − ${says[1]}`;
  return figure(
    `A square of side ${says[0]} with a square of side ${says[1]} cut from a corner. The top piece moves to the side and makes a rectangle ${sum} by ${less}.`,
    low + rest + 36,
    box(left, top, rest, kb, { dashed: true }),
    box(left + rest, top, kb, kb, { dashed: true }),
    box(left, low, s, rest, { fill: 0, step: 1 }),
    { ...box(left + s, low, kb, rest, { fill: 1, step: 2 }), away },
    words(left + rest + kb / 2, top + kb / 2, `${says[1]}²`, { step: 1 }),
    words((2 * left + s + kb) / 2, low + rest + 20, sum, { bold: true, step: 3 }),
    words(left - 10, low + rest / 2, less, { side: "end", bold: true, step: 3 }),
  );
}

/** y = ax² + bx + c over a stretch of the number line, with a dot wherever it meets the line. */
export function parabola(a: number, b: number, c: number, { from, to, says }: { from: number; to: number; says?: string[] }): FigurePicture {
  if (!a) throw new Error("Without x² there is no curve");
  const value = (x: number) => a * x * x + b * x + c;
  const xs = Array.from({ length: 61 }, (_, i) => from + ((to - from) * i) / 60);
  const turn = -b / (2 * a);
  const ys = [0, ...xs.map(value), ...(turn > from && turn < to ? [value(turn)] : [])];
  const [lo, hi] = [Math.min(...ys), Math.max(...ys)];
  const at = (x: number) => LEFT + ((x - from) / (to - from)) * (RIGHT - LEFT);
  const up = (y: number) => 36 + ((hi - y) / (hi - lo)) * 160;
  const d = b * b - 4 * a * c;
  const roots = d < 0 ? [] : [...new Set([(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)])].sort((p, q) => p - q);
  const seen = roots.filter((r) => r >= from && r <= to);
  const names = says ?? seen.map(show);
  const axis = up(0);
  // The name of a root stands on the side of the line that the curve leaves free.
  const under = a < 0 ? -18 : 20;
  return figure(
    `The curve y = ${show(a)}x² + (${show(b)})x + (${show(c)}). ${seen.length ? `It meets the number line at ${names.join(" and ")}.` : "It never meets the number line."}`,
    Math.max(230, axis + 36),
    line([10, axis], [550, axis]),
    line([at(xs[0]), up(value(xs[0]))], [at(xs[1]), up(value(xs[1]))], { step: 1 }),
    { type: "line", at: xs.map((x): Point => [at(x), up(value(x))]), step: 1, ink: 0 },
    seen.map((r) => circle(at(r), axis, 7, { fill: 1, step: 2 })),
    seen.map((r, i) => words(at(r) + (seen.length === 1 ? 0 : i ? 14 : -14), axis + under, names[i], { side: seen.length === 1 ? "middle" : i ? "start" : "end", bold: true, step: 2 })),
  );
}

/** A curve from its coefficients, highest power first, with a dot at each root named (each is checked). */
export function polyCurve(coefficients: number[], roots: number[], { from, to }: { from: number; to: number }): FigurePicture {
  const value = (x: number) => coefficients.reduce((sum, c) => sum * x + c, 0);
  for (const r of roots) if (Math.abs(value(r)) > 1e-6) throw new Error(`${show(r)} is not a root`);
  const xs = Array.from({ length: 121 }, (_, i) => from + ((to - from) * i) / 120);
  const ys = [0, ...xs.map(value)];
  const [lo, hi] = [Math.min(...ys), Math.max(...ys)];
  const at = (x: number) => LEFT + ((x - from) / (to - from)) * (RIGHT - LEFT);
  const up = (y: number) => 36 + ((hi - y) / (hi - lo)) * 160;
  const axis = up(0);
  return figure(
    `The curve of a polynomial. It meets the number line at ${roots.map(show).join(", ")}.`,
    Math.max(230, axis + 36),
    line([10, axis], [550, axis]),
    { type: "line", at: xs.map((x): Point => [at(x), up(value(x))]), step: 1, ink: 0 },
    roots.map((r) => circle(at(r), axis, 7, { fill: 1, step: 2 })),
    roots.map((r) => words(at(r), axis + 20, show(r), { bold: true, step: 2 })),
  );
}

type Line = [a: number, b: number, c: number];

/** The lines ax + by = c on one plan, and the point they share. Both axes have the same stretch. */
export function meetingLines(first: Line, second: Line, { from, to, says }: { from: number; to: number; says?: [string, string] }): FigurePicture {
  const [left, top, size] = [170, 10, 210];
  const at = (x: number, y: number): Point => [left + ((x - from) / (to - from)) * size, top + ((to - y) / (to - from)) * size];
  const ends = ([a, b, c]: Line): Point[] => {
    const found: Point[] = [];
    for (const v of [from, to]) {
      if (b) found.push([v, (c - a * v) / b]);
      if (a) found.push([(c - b * v) / a, v]);
    }
    const inside = found.filter(([x, y]) => x >= from - 1e-9 && x <= to + 1e-9 && y >= from - 1e-9 && y <= to + 1e-9).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    if (inside.length < 2) throw new Error("A line does not cross the plan");
    return [at(...inside[0]), at(...inside[inside.length - 1])];
  };
  const [one, two] = [ends(first), ends(second)];
  const det = first[0] * second[1] - second[0] * first[1];
  const meet: Point | undefined = det ? [(first[2] * second[1] - second[2] * first[1]) / det, (first[0] * second[2] - second[0] * first[2]) / det] : undefined;
  const dot = meet && at(...meet);
  const names = says ?? ["", ""];
  const label = (p: Point[], text: string, step: number): Shape[] => {
    if (!text) return [];
    const end = p[1];
    return [words(end[0] + 10, Math.min(Math.max(end[1], 14), top + size - 4), text, { side: "start", step })];
  };
  const zero = at(0, 0);
  return figure(
    meet ? `Two lines meet at (${show(meet[0])}, ${show(meet[1])}).` : "Two lines that never meet.",
    top + size + 12,
    from <= 0 && to >= 0 ? [line([left, zero[1]], [left + size, zero[1]], { dashed: true }), line([zero[0], top], [zero[0], top + size], { dashed: true })] : [],
    line(one[0], one[1], { step: 1 }),
    label(one, names[0], 1),
    line(two[0], two[1], { step: 2 }),
    label(two, names[1], 2),
    meet && dot ? [circle(dot[0], dot[1], 7, { fill: 1, step: 3 }), words(left - 12, Math.min(Math.max(dot[1], 14), top + size - 4), `(${show(meet[0])}, ${show(meet[1])})`, { side: "end", bold: true, step: 3 })] : [],
  );
}

type End = "open" | "closed";
export type Span = [low: number, high: number, lowEnd: End, highEnd: End];

/** A number line with the answer set shaded: a full dot takes the end in, an empty dot leaves it out. */
export function shadedLine(from: number, to: number, spans: Span[], ticks: [value: number, says: string][] = []): FigurePicture {
  const at = (v: number) => LEFT + ((v - from) / (to - from)) * (RIGHT - LEFT);
  const shapes: Shape[] = [line([10, 40], [550, 40])];
  const named = new Map<number, string>(ticks);
  const dots: Shape[] = [];
  spans.forEach(([low, high, lowEnd, highEnd], i) => {
    if (low >= high) throw new Error(`Nothing lies from ${low} to ${high}`);
    const step = i + 1;
    const [a, b] = [Number.isFinite(low) ? at(low) : 10, Number.isFinite(high) ? at(high) : 550];
    shapes.push(box(a, 32, b - a, 16, { fill: 0, step }));
    for (const [v, end] of [[low, lowEnd], [high, highEnd]] as const) {
      if (!Number.isFinite(v)) continue;
      dots.push(circle(at(v), 40, 9, { fill: end === "closed" ? 1 : undefined, step }));
      if (!named.has(v)) named.set(v, show(v));
    }
  });
  const say = (v: number) => (Number.isFinite(v) ? show(v) : v < 0 ? "far left" : "far right");
  return figure(
    `A number line shaded ${spans.map(([l, h, le, he]) => `from ${say(l)}${Number.isFinite(l) ? ` (${le})` : ""} to ${say(h)}${Number.isFinite(h) ? ` (${he})` : ""}`).join(" and ")}.`,
    88,
    shapes,
    dots,
    [...named].map(([v, text]) => words(at(v), 70, text, { bold: true })),
  );
}
