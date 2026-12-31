/** Class slide pictures for sets: three overlapping circles with the number in each part. */
import { circle, figure, words } from "./figures";
import type { FigurePicture } from "./types";

export type ThreeParts = { a: number; b: number; c: number; ab: number; ac: number; bc: number; all: number };

/** Each part holds only its own: `ab` is in A and B but not C. `none` is outside all three. */
export function venn3([A, B, C]: [string, string, string], n: ThreeParts, none?: number, unit = ""): FigurePicture {
  if (Object.values(n).some((v) => v < 0) || (none ?? 0) < 0) throw new Error("a part of a set picture cannot be negative");
  const say = (v: number) => `${v}${unit}`;
  const r = 86;
  const part = (x: number, y: number, v: number, step: number) => words(x, y, say(v), { step });
  return figure(
    `Three overlapping circles, ${A}, ${B} and ${C}. Only ${A} ${say(n.a)}, only ${B} ${say(n.b)}, only ${C} ${say(n.c)}. ${A} and ${B} alone ${say(n.ab)}, ${A} and ${C} alone ${say(n.ac)}, ${B} and ${C} alone ${say(n.bc)}, ${say(n.all)} in all three${none === undefined ? "" : `, ${say(none)} outside`}.`,
    272,
    circle(230, 104, r, { fill: 0, step: 1 }),
    circle(330, 104, r, { fill: 1, step: 1 }),
    circle(280, 170, r, { fill: 2, step: 1 }),
    words(136, 40, A, { side: "end", bold: true }),
    words(424, 40, B, { side: "start", bold: true }),
    words(374, 236, C, { side: "start", bold: true }),
    part(280, 128, n.all, 2),
    part(280, 66, n.ab, 3),
    part(222, 158, n.ac, 3),
    part(338, 158, n.bc, 3),
    part(184, 92, n.a, 4),
    part(376, 92, n.b, 4),
    part(280, 218, n.c, 4),
    none === undefined ? [] : words(515, 258, say(none), { step: 5 }),
  );
}
