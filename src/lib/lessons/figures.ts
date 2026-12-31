/**
 * Class slide pictures that are not a road, a bar or a race: shapes placed by
 * their numbers that come in one after another. `figure` takes any shapes; the
 * rest build the usual ones. Units are the drawing's own (PICTURE_WIDTH wide).
 */
import type { DialPicture, FigurePicture, Shape } from "./types";

type Point = [number, number];
type Look = { fill?: number; step?: number; dashed?: boolean };
type Counted = [name: string, count: number];

export const figure = (alt: string, height: number, ...shapes: (Shape | Shape[])[]): FigurePicture => ({ kind: "figure", alt, height, shapes: shapes.flat() });

export const poly = (at: Point[], look: Look = {}): Shape => ({ type: "poly", at, ...look });
export const line = (from: Point, to: Point, look: Look = {}): Shape => ({ type: "line", at: [from, to], ...look });
export const box = (x: number, y: number, width: number, height: number, look: Look = {}): Shape =>
  poly([[x, y], [x + width, y], [x + width, y + height], [x, y + height]], look);
export const circle = (x: number, y: number, r: number, look: Look = {}): Shape => ({ type: "circle", x, y, r, ...look });
/** Turns run clockwise from the top. */
export const sector = (x: number, y: number, r: number, from: number, to: number, look: Look = {}): Shape => ({ type: "sector", x, y, r, from, to, ...look });
/** `y` is the middle of the words. */
export const words = (x: number, y: number, text: string, look: { side?: "start" | "middle" | "end"; bold?: boolean; step?: number } = {}): Shape => ({ type: "words", x, y, text, ...look });
/** The small square in a right angle at `corner`, between the sides that go to a and b. */
export function rightAngle(corner: Point, a: Point, b: Point, look: Look = {}): Shape {
  const along = (p: Point): Point => {
    const d = Math.hypot(p[0] - corner[0], p[1] - corner[1]);
    return [((p[0] - corner[0]) / d) * 16, ((p[1] - corner[1]) / d) * 16];
  };
  const [u, v] = [along(a), along(b)];
  return poly([corner, [corner[0] + u[0], corner[1] + u[1]], [corner[0] + u[0] + v[0], corner[1] + u[1] + v[1]], [corner[0] + v[0], corner[1] + v[1]]], look);
}

/** Names with a patch of their colour, down the right of a picture. */
const key = (names: string[], x: number, middle: number): Shape[] =>
  names.flatMap((name, i) => {
    const y = middle + (i - (names.length - 1) / 2) * 38;
    return [box(x, y - 10, 20, 20, { fill: i, step: i + 1 }), words(x + 32, y, name, { side: "start", step: i + 1 })];
  });

/** A hundred squares, some of them shaded: [how many, for what]. */
export function grid(...list: [number, string][]): FigurePicture {
  const cell = 20;
  const owner = list.flatMap(([n], g) => Array<number>(n).fill(g));
  const left = 100 - owner.length;
  if (left < 0) throw new Error("more than 100 squares");
  return figure(
    `A square of 100 small squares: ${list.map(([n, what]) => `${n} for ${what}`).join(", ")}${left ? `, ${left} left` : ""}.`,
    208,
    Array.from({ length: 100 }, (_, i) => box(4 + (i % 10) * cell, 4 + Math.floor(i / 10) * cell, cell, cell, owner[i] === undefined ? {} : { fill: owner[i], step: owner[i] + 1 })),
    key(list.map(([n, what]) => `${n}%: ${what}`), 230, 104),
  );
}

export function pie(...parts: Counted[]): FigurePicture {
  const total = parts.reduce((sum, [, n]) => sum + n, 0);
  let done = 0;
  return figure(
    `A circle cut to scale: ${parts.map(([name]) => name).join(", ")}.`,
    208,
    parts.map(([, n], i) => {
      const from = done / total;
      done += n;
      return sector(104, 104, 98, from, done / total, { fill: i, step: i + 1 });
    }),
    key(parts.map(([name]) => name), 230, 104),
  );
}

/** Columns to one scale, each built up from the ground: [name, parts from the bottom up]. A single part may carry its label above. */
export function columns(...cols: [string, [number, string][]][]): FigurePicture {
  const [ground, room] = [196, 160];
  const most = Math.max(...cols.map(([, parts]) => parts.reduce((sum, [n]) => sum + n, 0)));
  const slot = 560 / cols.length;
  // A thin layer is labelled beside its column, which needs the narrower one.
  const thin = cols.some(([, parts]) => parts.length > 1 && parts.some(([n, label]) => label && (n / most) * room < 28));
  const width = Math.min(thin ? 120 : 150, slot * 0.72);
  return figure(
    `Columns drawn to scale. ${cols.map(([name, parts]) => `${name}: ${parts.map(([, label]) => label).filter(Boolean).join(", ")}.`).join(" ")}`,
    232,
    cols.flatMap(([name, parts], c) => {
      const middle = slot * (c + 0.5);
      let top = ground;
      return [
        ...parts.flatMap(([n, label], i): Shape[] => {
          const tall = (n / most) * room;
          top -= tall;
          const step = c + i + 1;
          const inside = tall >= 28 && label.length * 12.5 <= width;
          const beside = !inside && parts.length > 1;
          return [
            { ...box(middle - width / 2, top, width, tall, { fill: i, step }), grow: true } as Shape,
            ...(label ? [beside ? words(middle + width / 2 + 8, top + tall / 2, label, { side: "start", step }) : words(middle, inside ? top + tall / 2 : top - 16, label, { step })] : []),
          ];
        }),
        words(middle, 216, name, { bold: true }),
      ];
    }),
    line([0, ground], [560, ground]),
  );
}

/**
 * Rectangles on one ground line, so an amount that is one thing times another can be seen as an area:
 * [name, across, up, what the across says, what the up says]. "true shape" keeps one scale both ways, so a square looks square.
 */
export function areas(list: [name: string, across: number, up: number, acrossSays: string, upSays: string][], shape?: "true shape"): FigurePicture {
  const [ground, room] = [180, 150];
  const before = list.map(([, , , , says]) => says.length * 15 + 12);
  const free = 552 - before.reduce((a, b) => a + b, 0) - 16 * (list.length - 1);
  let across = Math.min(free / list.reduce((sum, [, a]) => sum + a, 0), 170 / Math.max(...list.map(([, a]) => a)));
  let up = room / Math.max(...list.map(([, , u]) => u));
  if (shape) across = up = Math.min(across, up);
  let x = 4;
  return figure(
    `Rectangles drawn to scale. ${list.map(([name, , , a, u]) => `${name ? `${name}: ` : ""}${a} across, ${u} up.`).join(" ")}`,
    210,
    list.flatMap(([name, a, u, aSays, uSays], i) => {
      const left = x + before[i];
      const [w, h] = [a * across, u * up];
      x = left + Math.max(w, aSays.length * 12.5) + 16;
      return [
        box(left, ground - h, w, h, { fill: i, step: i + 1 }),
        words(left - 8, ground - h / 2, uSays, { side: "end", step: i + 1 }),
        words(left + w / 2, ground + 18, aSays, { step: i + 1 }),
        name ? words(left + w / 2, ground - h / 2, name, { bold: true, step: i + 1 }) : [],
      ].flat();
    }),
  );
}

/** A tank that fills in layers from the bottom, drawn to scale: how much it holds, then [how much, what it says] for each layer. */
export function tank(holds: number, layers: [number, string][], leak?: string): FigurePicture {
  const [left, top, wide, tall] = [70, 24, 190, 180];
  let level = top + tall;
  return figure(
    `A tank drawn to scale, filling up. From the bottom: ${layers.map(([, says]) => says).filter(Boolean).join(", ")}.${leak ? ` Going out below: ${leak}.` : ""}`,
    232,
    line([20, top - 10], [left + 24, top - 10]),
    line([left + 24, top - 10], [left + 24, top + 12]),
    layers.flatMap(([n, says], i): Shape[] => {
      const high = (n / holds) * tall;
      level -= high;
      const step = i + 1;
      return [{ ...box(left, level, wide, high, { fill: i % 2, step }), grow: true } as Shape, ...(says ? [words(left + wide + 14, level + high / 2, says, { side: "start", step })] : [])];
    }),
    poly([[left, top], [left, top + tall], [left + wide, top + tall], [left + wide, top]]),
    leak ? [line([left + wide, top + tall - 6], [left + wide + 40, top + tall + 14], { dashed: true }), words(left + wide + 50, top + tall + 14, leak, { side: "start" })] : [],
  );
}

/** The alligation cross: the two values on top, the mean in the middle, each difference under the other value. */
export function cross([low, a]: [string, number], mean: number, [high, b]: [string, number], unit: "₹" | "%" | "" = ""): FigurePicture {
  const say = (n: number) => (unit === "₹" ? `₹${n}` : `${n}${unit}`);
  const gap = (from: number, to: number) => Number(Math.abs(to - from).toFixed(2));
  const [left, middle, right] = [110, 280, 450];
  const [ofLow, ofHigh] = [`${gap(mean, b)} parts`, `${gap(mean, a)} parts`];
  return figure(
    `The alligation cross. ${low} ${say(a)}, ${high} ${say(b)}, mean ${say(mean)}: ${ofLow} of ${low} to ${ofHigh} of ${high}.`,
    212,
    [words(left, 16, low, { bold: true }), words(left, 44, say(a)), words(right, 16, high, { bold: true }), words(right, 44, say(b))],
    [line([left + 24, 62], [middle - 30, 98], { step: 1 }), line([right - 24, 62], [middle + 30, 98], { step: 1 }), words(middle, 110, say(mean), { bold: true, step: 1 })],
    [line([middle + 30, 124], [right - 24, 166], { dashed: true, step: 2 }), words(right, 184, ofHigh, { bold: true, step: 2 })],
    [line([middle - 30, 124], [left + 24, 166], { dashed: true, step: 3 }), words(left, 184, ofLow, { bold: true, step: 3 })],
  );
}

/** A number split by its smallest prime again and again, until only primes are left. */
export function tree(n: number): FigurePicture {
  const primes: number[] = [];
  for (let left = n, p = 2; left > 1; p++) while (left % p === 0) { primes.push(p); left /= p; }
  const steps = primes.length - 1;
  const [dx, dy] = [Math.min(80, 420 / steps), Math.min(46, 200 / steps)];
  let left = n;
  return figure(
    `A factor tree: ${n} = ${primes.join(" × ")}.`,
    40 + dy * steps,
    words(70, 18, `${n}`, { bold: true }),
    primes.slice(0, -1).flatMap((p, i): Shape[] => {
      left /= p;
      const [x, y, step] = [70 + i * dx, 18 + i * dy, i + 1];
      return [
        line([x - 6, y + 10], [x - dx * 0.36, y + dy - 10], { step }),
        line([x + 8, y + 10], [x + dx - 26, y + dy - 8], { step }),
        words(x - dx * 0.45, y + dy, `${p}`, { bold: true, step }),
        words(x + dx, y + dy, `${left}`, { bold: i === steps - 1, step }),
      ];
    }),
  );
}

/** A list that comes round again, one bead at a time from the top, clockwise. */
export function ring(beads: string[], says: string): FigurePicture {
  const [cx, cy, r] = [150, 112, 84];
  const size = Math.min(24, (Math.PI * r) / beads.length - 2);
  return figure(
    `A ring that repeats, ${says}: ${beads.join(", ")}, then ${beads[0]} again.`,
    224,
    beads.flatMap((bead, i) => {
      const turn = (i / beads.length) * 2 * Math.PI;
      const [x, y] = [cx + r * Math.sin(turn), cy - r * Math.cos(turn)];
      return [circle(x, y, size, { fill: i === beads.length - 1 ? 1 : 0, step: i + 1 }), words(x, y, bead, { bold: true, step: i + 1 })];
    }),
    words(270, 92, says, { side: "start" }),
    words(270, 122, `${beads.length} steps, then again`, { side: "start" }),
  );
}

/** Numbers (or digits) in boxes, row by row, with some of them marked. */
export function numbers(list: string[], mark: (value: string, at: number) => boolean = () => false, across = 10): FigurePicture {
  const wide = Math.min(56, 552 / Math.min(across, list.length));
  const tall = list.length > 30 ? 23 : 36;
  const marked = list.filter(mark);
  return figure(
    `Numbers in boxes: ${list.length > 30 ? `${list[0]} to ${list[list.length - 1]}` : list.join(", ")}.${marked.length ? ` Marked: ${marked.join(", ")}.` : ""}`,
    8 + tall * Math.ceil(list.length / across),
    list.flatMap((value, i) => {
      const [x, y] = [4 + (i % across) * wide, 4 + Math.floor(i / across) * tall];
      const step = 1 + list.slice(0, i).filter(mark).length;
      return [box(x, y, wide, tall, mark(value, i) ? { fill: 0, step: Math.min(step, 8) } : {}), words(x + wide / 2, y + tall / 2, value)];
    }),
  );
}

/** Values marked on a number line, to scale, one after the other. */
export function numberLine(from: number, to: number, ...marks: [value: number, says: string][]): FigurePicture {
  const at = (v: number) => 34 + ((v - from) / (to - from)) * 492;
  return figure(
    `A number line from ${from} to ${to}. ${marks.map(([v, says]) => (says === `${v}` ? says : `${says} at ${v}`)).join(", ")}.`,
    84,
    line([10, 40], [550, 40]),
    marks.flatMap(([v, says], i) => [circle(at(v), 40, 7, { fill: i % 2, step: i + 1 }), words(at(v), 66, says, { step: i + 1 })]),
  );
}

/** A floor, to scale, laid with square tiles that fit it exactly. */
export function tiles(across: number, down: number, side: number): FigurePicture {
  const [cols, rows] = [across / side, down / side];
  if (!Number.isInteger(cols) || !Number.isInteger(rows)) throw new Error(`${side} does not fit ${across} by ${down}`);
  const cell = Math.min(400 / cols, 180 / rows);
  return figure(
    `A floor ${across} by ${down} covered by ${cols * rows} square tiles of side ${side}.`,
    36 + cell * rows,
    words(4 + (cell * cols) / 2, 14, `${across}`, { bold: true }),
    words(16 + cell * cols, 28 + (cell * rows) / 2, `${down}`, { side: "start", bold: true }),
    Array.from({ length: cols * rows }, (_, i) => box(4 + (i % cols) * cell, 28 + Math.floor(i / cols) * cell, cell, cell, { fill: ((i % cols) + Math.floor(i / cols)) % 2, step: Math.min(i + 1, 8) })),
  );
}

/** (a + b)² cut into its four parts, or a² with b² taken from the corner. Both to scale. */
export function squareCut(a: number, b: number, kind: "sum" | "difference"): FigurePicture {
  const [left, top, size] = [70, 8, 196];
  if (kind === "difference") {
    const k = (b / a) * size;
    return figure(
      `A square of side ${a} with a square of side ${b} cut from its corner.`,
      234,
      poly([[left, top], [left + size - k, top], [left + size - k, top + k], [left + size, top + k], [left + size, top + size], [left, top + size]], { fill: 0, step: 2 }),
      poly([[left + size - k, top], [left + size, top], [left + size, top + k], [left + size - k, top + k]], { dashed: true, step: 1 }),
      words(left - 10, top + size / 2, `${a}`, { side: "end", bold: true }),
      words(left + size / 2, top + size + 18, `${a}`, { bold: true }),
      words(left + size + 10, top + k / 2, `${b}`, { side: "start", bold: true, step: 1 }),
    );
  }
  const k = (a / (a + b)) * size;
  return figure(
    `A square of side ${a} + ${b}, cut into ${a} squared, ${b} squared and two rectangles ${a} by ${b}.`,
    234,
    box(left, top, k, k, { fill: 0, step: 1 }),
    box(left + k, top, size - k, k, { fill: 1, step: 2 }),
    box(left, top + k, k, size - k, { fill: 1, step: 2 }),
    box(left + k, top + k, size - k, size - k, { fill: 2, step: 3 }),
    words(left - 10, top + k / 2, `${a}`, { side: "end", bold: true }),
    words(left + k / 2, top + size + 18, `${a}`, { bold: true }),
    words(left + size + 10, top + k + (size - k) / 2, `${b}`, { side: "start", bold: true }),
  );
}

/** Boxes inside boxes, the innermost first: brackets in brackets, roots in roots. */
export function nest(...inside: string[]): FigurePicture {
  const n = inside.length;
  return figure(
    `Boxes inside boxes, worked from the inside out: ${inside.join("; ")}.`,
    42 * n + 4,
    inside.map((_, at) => n - 1 - at).flatMap((deep, at) => {
      const step = at + 1;
      return [
        box(4 + 18 * deep, 4 + 34 * deep, 552 - 50 * deep, 34 * (n - deep) + 8 * (n - 1 - deep), { step, fill: at === 0 ? 0 : undefined }),
        words(16 + 18 * deep, 21 + 34 * deep, inside[at], { side: "start", step }),
      ];
    }),
  );
}

/** Single values as columns, and their average as a dashed level line across them: [name, value]. */
export function level(values: Counted[], says?: string): FigurePicture {
  const [ground, room, right] = [196, 160, 446];
  const mean = values.reduce((sum, [, n]) => sum + n, 0) / values.length;
  const most = Math.max(...values.map(([, n]) => n));
  const slot = right / values.length;
  const width = Math.min(84, slot * 0.76);
  const high = ground - (mean / most) * room;
  return figure(
    `Columns drawn to scale: ${values.map(([name, n]) => `${name ? `${name} ` : ""}${n}`).join(", ")}. A level line marks the average, ${says ?? Number(mean.toFixed(2))}.`,
    232,
    values.flatMap(([name, n], i) => {
      const tall = (n / most) * room;
      const middle = slot * (i + 0.5);
      return [
        { ...box(middle - width / 2, ground - tall, width, tall, { fill: i % 2, step: 1 }), grow: true } as Shape,
        words(middle, ground - 16, String(n), { step: 1 }),
        ...(name ? [words(middle, 216, name, { bold: true })] : []),
      ];
    }),
    line([0, ground], [right, ground]),
    line([0, high], [right, high], { dashed: true, step: 3 }),
    words(right + 8, high, says ?? `avg ${Number(mean.toFixed(2))}`, { side: "start", bold: true, step: 3 }),
  );
}

/** Two overlapping groups: [name, how many are only in it], both, the other, and how many are in neither. */
export function venn([a, onlyA]: Counted, both: number, [b, onlyB]: Counted, neither?: number, unit = ""): FigurePicture {
  const say = (n: number) => `${n}${unit}`;
  return figure(
    `Two overlapping circles, ${a} and ${b}: ${say(onlyA)} only in ${a}, ${say(both)} in both, ${say(onlyB)} only in ${b}${neither === undefined ? "" : `, ${say(neither)} outside`}.`,
    222,
    box(3, 3, 554, 216),
    circle(222, 128, 84, { fill: 0, step: 1 }),
    circle(318, 128, 84, { fill: 1, step: 1 }),
    words(180, 24, a, { bold: true }),
    words(360, 24, b, { bold: true }),
    words(184, 128, say(onlyA), { step: 3 }),
    words(270, 128, say(both), { step: 2 }),
    words(356, 128, say(onlyB), { step: 3 }),
    neither === undefined ? [] : words(490, 196, say(neither), { step: 4 }),
  );
}

/** A table of small squares (two dice, two coins), the ones asked for shaded. `shade` gets the column and the row, from 0. */
export function squares(o: { across: string[]; down: string[]; shade?: (a: number, d: number) => boolean; inside?: (a: number, d: number) => string; note?: string }): FigurePicture {
  const height = Math.min(34, 180 / o.down.length);
  const width = Math.min(o.inside ? 90 : 46, 420 / o.across.length);
  const left = 12 + Math.max(...o.down.map((t) => t.length)) * 13;
  const count = o.across.reduce((sum, _, a) => sum + o.down.filter((__, d) => o.shade?.(a, d)).length, 0);
  return figure(
    `A table of ${o.across.length} by ${o.down.length} squares${count ? `, ${count} of them shaded` : ""}${o.note ? `. ${o.note}` : ""}.`,
    34 + height * o.down.length + 4,
    o.across.map((t, a) => words(left + (a + 0.5) * width, 16, t, { bold: true })),
    o.down.map((t, d) => words(left - 8, 34 + (d + 0.5) * height, t, { side: "end", bold: true })),
    o.across.flatMap((_, a) =>
      o.down.flatMap((__, d) => [
        box(left + a * width, 34 + d * height, width, height, o.shade?.(a, d) ? { fill: 0, step: a + d + 1 } : {}),
        ...(o.inside ? [words(left + (a + 0.5) * width, 34 + (d + 0.5) * height, o.inside(a, d))] : []),
      ]),
    ),
    o.note ? words(left + width * o.across.length + 14, 34 + (height * o.down.length) / 2, o.note, { side: "start", step: 1 }) : [],
  );
}

/** Balls, coins or people in rows by kind: [name, how many]. */
export function balls(...kinds: Counted[]): FigurePicture {
  const left = 14 + Math.max(...kinds.map(([name]) => name.length)) * 13;
  const gap = Math.min(40, (548 - left) / Math.max(...kinds.map(([, n]) => n)));
  return figure(
    `${kinds.map(([name, n]) => `${n} ${name}`).join(", ")}.`,
    kinds.length * 46 + 4,
    kinds.flatMap(([name, n], k) => [
      words(2, 25 + k * 46, name, { side: "start", bold: true }),
      ...Array.from({ length: n }, (_, i) => circle(left + (i + 0.5) * gap, 25 + k * 46, gap * 0.4, { fill: k, step: k + 1 })),
    ]),
  );
}

/** A clock face; with a second time the hands run on to it. */
export function clock(times: [hour: number, minute: number][], says = ["hour hand", "minute hand"]): DialPicture {
  const at = times.map(([h, m]) => h * 60 + m);
  const [from, to] = [at[0], at[at.length - 1]];
  const start = from % 60;
  return {
    kind: "dial",
    marks: [[0, "12"], [0.25, "3"], [0.5, "6"], [0.75, "9"]].map(([turn, label]) => ({ at: turn as number, label: label as string })),
    turners: [
      { label: says[0], hand: "hour", from: from / 720, to: to / 720 },
      { label: says[1], hand: "minute", from: start / 60, to: (start + to - from) / 60 },
    ],
  };
}
