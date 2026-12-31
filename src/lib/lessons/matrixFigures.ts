/** Class slide pictures for matrices and determinants. The numbers in them are worked out here, never typed in. */
import { box, circle, figure, line, poly, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
type Numbers = number[][];
/** `bars`: straight bars for a determinant. `mark`: which of the picture colours a cell has. */
export type Grid = { m: (string | number)[][]; bars?: boolean; mark?: (row: number, col: number) => number | undefined; stepBy?: "cell" | "row" };

const [WIDE, HIGH] = [560, 42];
const show = (x: string | number) => `${typeof x === "number" ? +x.toFixed(2) : x}`.replace(/^-/, "−");
const cell = (g: Grid) => Math.max(36, ...g.m.flat().map((x) => show(x).length * 15 + 8));
const wide = (part: string | Grid) => (typeof part === "string" ? part.length * 15 + 18 : cell(part) * part.m[0].length + 24);

/** One matrix with its brackets, its top left corner at (x, y). */
function grid(g: Grid, x: number, y: number, step?: number): Shape[] {
  const w = cell(g);
  const [left, right, foot] = [x + 6, x + 18 + w * g.m[0].length, y + HIGH * g.m.length];
  const side = (at: number, way: 1 | -1): Shape => ({ type: "line", at: g.bars ? [[at, y], [at, foot]] : [[at + 8 * way, y], [at, y], [at, foot], [at + 8 * way, foot]], step });
  const when = (r: number, c: number) => (step === undefined ? undefined : step + (g.stepBy === "cell" ? r * g.m[0].length + c : g.stepBy === "row" ? r : 0));
  return [
    side(left, 1),
    side(right, -1),
    ...g.m.flatMap((row, r) =>
      row.flatMap((v, c) => {
        const fill = g.mark?.(r, c);
        const [cx, cy] = [x + 12 + w * c, y + HIGH * r];
        return [...(fill === undefined ? [] : [box(cx + 2, cy + 3, w - 4, HIGH - 6, { fill, step: when(r, c) ?? 1 })]), words(cx + w / 2, cy + HIGH / 2, show(v), { step: when(r, c) })];
      }),
    ),
  ];
}

/** Matrices, signs and short words in one row. `step` is when a matrix opens; none: there from the start. */
export function written(alt: string, ...parts: (string | (Grid & { step?: number }))[]): FigurePicture {
  const total = parts.reduce((sum, p) => sum + wide(p), 0);
  if (total > WIDE) throw new Error(`Too wide for the picture: ${total}`);
  const tall = Math.max(...parts.map((p) => (typeof p === "string" ? 1 : p.m.length))) * HIGH;
  let x = (WIDE - total) / 2;
  return figure(
    alt,
    tall + 16,
    parts.flatMap((p) => {
      const at = x;
      x += wide(p);
      if (typeof p === "string") return [words(at + wide(p) / 2, 8 + tall / 2, p, { bold: true })];
      return grid(p, at, 8 + (tall - p.m.length * HIGH) / 2, p.step);
    }),
  );
}

/** A × B = AB: the first row, the first column and the number they make are marked; the answer fills in cell by cell. */
export function product(a: Numbers, b: Numbers): FigurePicture {
  if (a[0].length !== b.length) throw new Error("The columns of the first have to match the rows of the second");
  const ab = a.map((row) => b[0].map((_, c) => row.reduce((sum, v, k) => sum + v * b[k][c], 0)));
  return written(
    `Rows times columns: the product is ${ab.map((r) => r.join(", ")).join("; ")}.`,
    { m: a, mark: (r) => (r === 0 ? 0 : undefined) },
    "×",
    { m: b, mark: (_, c) => (c === 0 ? 1 : undefined) },
    "=",
    { m: ab, mark: (r, c) => (r + c === 0 ? 2 : undefined), step: 2, stepBy: "cell" },
  );
}

type Order = [rows: number, cols: number];
/** Two matrices as blocks of squares, to one scale, and the block their product makes. */
export function orders(first: Order, second: Order): FigurePicture {
  const fit = first[1] === second[0];
  const answer: Order = [first[0], second[1]];
  const blocks = fit ? [first, second, answer] : [first, second];
  const unit = Math.min(28, 150 / Math.max(...blocks.map(([r]) => r)), 400 / blocks.reduce((sum, [, c]) => sum + c, 0));
  const room = blocks.map(([, c]) => Math.max(c * unit, 80));
  const gap = 34;
  const tall = Math.max(...blocks.map(([r]) => r)) * unit;
  let x = (WIDE - room.reduce((s, w) => s + w, 0) - gap * (blocks.length - 1) - (fit ? 0 : gap + 180)) / 2;
  const shapes = blocks.flatMap(([r, c], i): Shape[] => {
    const [left, top, step] = [x + (room[i] - c * unit) / 2, 8 + (tall - r * unit) / 2, i === 2 ? 3 : i + 1];
    const middle = x + room[i] / 2;
    x += room[i] + gap;
    return [
      ...Array.from({ length: r * c }, (_, k) => box(left + (k % c) * unit, top + Math.floor(k / c) * unit, unit, unit, { fill: i, step })),
      words(middle, tall + 26, `${r} × ${c}`, { bold: true, step }),
    ];
  });
  return figure(
    fit ? `${first.join(" by ")} times ${second.join(" by ")} gives ${answer.join(" by ")}.` : `${first.join(" by ")} times ${second.join(" by ")} does not fit.`,
    tall + 42,
    shapes,
    fit ? [] : words(x, 8 + tall / 2, "does not fit", { side: "start", bold: true, step: 3 }),
  );
}

/** The 3 by 3 determinant by its diagonals: the first two columns again, three products down, three up. */
export function diagonals(m: Numbers): FigurePicture {
  const [left, top, w] = [60, 14, 62];
  const at = (r: number, c: number): Point => [left + w * c, top + 24 + 52 * r];
  const times = (...v: number[]) => v.reduce((p, x) => p * x, 1);
  const down = [0, 1, 2].map((c) => times(...[0, 1, 2].map((r) => m[r][(c + r) % 3])));
  const up = [0, 1, 2].map((c) => times(...[0, 1, 2].map((r) => m[2 - r][(c + r) % 3])));
  const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
  /** From number to number, stopping short of each, so that every number can be read. */
  const joined = (points: Point[], look: { step: number; dashed?: boolean }): Shape[] =>
    points.slice(1).map((b, i) => {
      const a = points[i];
      const cut = 17 / Math.hypot(b[0] - a[0], b[1] - a[1]);
      return line([a[0] + (b[0] - a[0]) * cut, a[1] + (b[1] - a[1]) * cut], [b[0] - (b[0] - a[0]) * cut, b[1] - (b[1] - a[1]) * cut], look);
    });
  return figure(
    `Three products going down add to ${sum(down)}, three going up add to ${sum(up)}: the determinant is ${sum(down) - sum(up)}.`,
    180,
    [0, 1, 2].flatMap((c) => joined([at(0, c), at(1, c + 1), at(2, c + 2)], { step: c + 1 })),
    [0, 1, 2].flatMap((c) => joined([at(2, c), at(1, c + 1), at(0, c + 2)], { step: c + 4, dashed: true })),
    line([left - 24, 14], [left - 24, 166]),
    line([left + w * 2.5, 14], [left + w * 2.5, 166], { dashed: true }),
    m.flatMap((row, r) => [...row, row[0], row[1]].map((v, c) => words(...at(r, c), show(v), { bold: c < 3 }))),
    words(left + w * 4 + 40, 66, `down: ${show(sum(down))}`, { side: "start", bold: true, step: 3 }),
    words(left + w * 4 + 40, 114, `up: ${show(sum(up))}`, { side: "start", bold: true, step: 6 }),
  );
}

/** Row and column of one number crossed out; the four numbers left are its minor. */
export function crossedOut(m: (string | number)[][], row: number, col: number): FigurePicture {
  const [left, top, w] = [120, 12, Math.max(52, cell({ m }))];
  const [cy, cx] = [top + HIGH * (row + 0.5), left + w * (col + 0.5)];
  return figure(
    `Row ${row + 1} and column ${col + 1} are crossed out. The four numbers left make the minor.`,
    HIGH * 3 + 24,
    m.flatMap((r, i) =>
      r.flatMap((v, j) => [
        ...(i !== row && j !== col ? [box(left + w * j + 2, top + HIGH * i + 3, w - 4, HIGH - 6, { fill: 0, step: 3 })] : []),
        words(left + w * (j + 0.5), top + HIGH * (i + 0.5), show(v), { bold: i === row && j === col }),
      ]),
    ),
    line([left - 8, cy], [left + w * 3 + 8, cy], { step: 1 }),
    line([cx, top - 4], [cx, top + HIGH * 3 + 4], { step: 2 }),
    words(left + w * 3 + 40, top + HIGH * 1.5, `sign ${(row + col) % 2 ? "−" : "+"}`, { side: "start", bold: true, step: 3 }),
  );
}

/** What a 2 by 2 matrix does to the unit square: the new area is the size of the determinant. */
export function squash([[a, b], [c, d]]: Numbers): FigurePicture {
  const corners: Point[] = [[0, 0], [a, c], [a + b, c + d], [b, d]];
  const xs = [0, 1, ...corners.map((p) => p[0])];
  const ys = [0, 1, ...corners.map((p) => p[1])];
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = Math.min(330 / (x1 - x0), 170 / (y1 - y0), 70);
  const at = ([x, y]: Point): Point => [40 + (x - x0) * k, 14 + (y1 - y) * k];
  const area = +Math.abs(a * d - b * c).toFixed(2);
  const right = at([x1, 0])[0] + 24;
  const middle = 14 + ((y1 - y0) * k) / 2;
  return figure(
    area ? `The unit square becomes a shape of area ${area}.` : "The unit square is pressed flat onto a line: area 0.",
    Math.max((y1 - y0) * k + 28, 80),
    poly([[0, 0], [1, 0], [1, 1], [0, 1]].map((p) => at(p as Point)), { dashed: true }),
    poly(corners.map(at), { fill: 0, step: 1 }),
    [corners[1], corners[3]].map((p, i) => circle(...at(p), 6, { fill: i + 1, step: 2 })),
    words(right, middle - 16, "square: 1", { side: "start" }),
    words(right, middle + 16, `area ${area}`, { side: "start", bold: true, step: 2 }),
  );
}

/** One turn after another by the same angle: powers of a rotation matrix. */
export function turns(degrees: number, times: number, says = ["A", "A²", "A³", "A⁴"]): FigurePicture {
  const [x, y, r] = [240, 128, 92];
  const at = (deg: number, far: number): Point => [x + far * Math.cos((deg * Math.PI) / 180), y - far * Math.sin((deg * Math.PI) / 180)];
  return figure(
    `${times} turns of ${degrees} degrees each.`,
    252,
    circle(x, y, r, { dashed: true }),
    line([x, y], at(0, r)),
    Array.from({ length: times }, (_, i) => [line([x, y], at(degrees * (i + 1), r), { step: i + 1 }), words(...at(degrees * (i + 1), r + 22), says[i], { bold: true, step: i + 1 })]).flat(),
  );
}

/** Three planes seen along their edges, so that each one is a line. */
export function planes(kind: "share a line" | "triangle" | "two parallel" | "all parallel" | "two the same"): FigurePicture {
  const lines: Record<typeof kind, [Point, Point][]> = {
    "share a line": [[[90, 20], [270, 150]], [[90, 150], [270, 20]], [[70, 85], [290, 85]]],
    triangle: [[[80, 140], [230, 10]], [[130, 10], [280, 140]], [[70, 120], [290, 120]]],
    "two parallel": [[[70, 50], [290, 50]], [[70, 120], [290, 120]], [[110, 15], [250, 155]]],
    "all parallel": [[[70, 30], [290, 30]], [[70, 85], [290, 85]], [[70, 140], [290, 140]]],
    "two the same": [[[70, 50], [290, 50]], [[70, 56], [290, 56]], [[70, 130], [290, 130]]],
  };
  const infinite = kind === "share a line";
  return figure(
    infinite ? "Three planes seen on edge share one line." : `Three planes seen on edge: ${kind}. No point is on all three.`,
    170,
    lines[kind].map(([a, b], i) => line(a, b, { step: i + 1 })),
    infinite ? circle(180, 85, 8, { fill: 1, step: 4 }) : [],
    kind === "two the same" ? words(320, 53, "same plane", { side: "start", step: 2 }) : [],
    words(320, kind === "two the same" ? 100 : 70, infinite ? "one shared line" : "no point is", { side: "start", bold: true, step: 4 }),
    words(320, kind === "two the same" ? 132 : 102, infinite ? "endless answers" : "on all three", { side: "start", bold: true, step: 4 }),
  );
}
