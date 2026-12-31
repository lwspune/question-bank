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
  const width = Math.min(120, slot * 0.72);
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
