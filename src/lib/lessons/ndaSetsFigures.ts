/** Class slide pictures for NDA Sets: two overlapping circles with the named parts shaded. */
import { box, circle, figure, poly, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

export type Part = "a" | "b" | "both";

const [R, Y, AX, BX] = [84, 128, 222, 318];
const HALF = Math.acos((BX - AX) / 2 / R);
type Point = [number, number];
/** Points of the circle at (cx, Y) from one turn to another, in radians. */
const arc = (cx: number, from: number, to: number): Point[] =>
  Array.from({ length: 41 }, (_, i) => {
    const t = from + ((to - from) * i) / 40;
    return [cx + R * Math.cos(t), Y + R * Math.sin(t)];
  });

const OUTLINE: Record<Part, Point[]> = {
  a: [...arc(AX, HALF, 2 * Math.PI - HALF), ...arc(BX, Math.PI + HALF, Math.PI - HALF)],
  b: [...arc(BX, Math.PI + HALF, 3 * Math.PI - HALF), ...arc(AX, HALF, -HALF)],
  both: [...arc(AX, -HALF, HALF), ...arc(BX, Math.PI - HALF, Math.PI + HALF)],
};
const SAID: Record<Part, string> = { a: "only in A", both: "in both", b: "only in B" };

export function vennShade([a, b]: [string, string], shade: Part[], says: Partial<Record<Part | "out", string>> = {}): FigurePicture {
  const named = (p: Part) => SAID[p].replace(/A$/, a).replace(/B$/, b);
  const text = (x: number, y: number, t: string | undefined, step: number): Shape[] => (t ? [words(x, y, t, { step })] : []);
  const written = [says.a && `${says.a} only in ${a}`, says.both && `${says.both} in both`, says.b && `${says.b} only in ${b}`, says.out && `${says.out} outside`].filter(Boolean);
  return figure(
    `Two overlapping circles, ${a} and ${b}. Shaded: ${shade.map(named).join(", ") || "nothing"}${written.length ? `. ${written.join(", ")}` : ""}.`,
    222,
    box(3, 3, 554, 216),
    shade.map((part, i) => poly(OUTLINE[part], { fill: 0, step: i + 1 })),
    circle(AX, Y, R),
    circle(BX, Y, R),
    words(180, 24, a, { bold: true }),
    words(360, 24, b, { bold: true }),
    text(180, 128, says.a, 3),
    text(270, 128, says.both, 3),
    text(360, 128, says.b, 3),
    text(490, 196, says.out, 3),
  );
}
