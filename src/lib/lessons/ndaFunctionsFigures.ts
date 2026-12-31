/** Class slide pictures for NDA Functions: arrows from one set to another. */
import { box, figure, line, poly, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

const [LEFT, RIGHT, ROW] = [150, 410, 44];

/** `pairs` name an element of the first list and one of the second, counted from 0. */
export function mapping(from: string[], to: string[], pairs: [number, number][]): FigurePicture {
  const rows = Math.max(from.length, to.length);
  const y = (i: number, n: number) => 24 + ((rows - n) * ROW) / 2 + i * ROW;
  const column = (x: number, list: string[]): Shape[] => [box(x - 50, 2, 100, rows * ROW), ...list.map((t, i) => words(x, y(i, list.length), t, { bold: true }))];
  const arrows = pairs.flatMap(([a, b], i): Shape[] => {
    if (!(a in from) || !(b in to)) throw new Error(`no element for the pair ${a}, ${b}`);
    const [x0, y0, x1, y1] = [LEFT + 26, y(a, from.length), RIGHT - 26, y(b, to.length)];
    const d = Math.hypot(x1 - x0, y1 - y0);
    const [ux, uy] = [(x1 - x0) / d, (y1 - y0) / d];
    const head: [number, number][] = [[x1, y1], [x1 - 14 * ux - 7 * uy, y1 - 14 * uy + 7 * ux], [x1 - 14 * ux + 7 * uy, y1 - 14 * uy - 7 * ux]];
    return [line([x0, y0], [x1, y1], { step: i + 1 }), poly(head, { fill: 1, step: i + 1 })];
  });
  return figure(`Arrows from the first set to the second: ${pairs.map(([a, b]) => `${from[a]} to ${to[b]}`).join(", ")}.`, rows * ROW + 6, column(LEFT, from), column(RIGHT, to), arrows);
}
