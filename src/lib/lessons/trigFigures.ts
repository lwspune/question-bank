/** Class slide pictures for trigonometry, drawn from the numbers. */
import { circle, figure, line, rightAngle, sector, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
const rad = (deg: number) => (deg * Math.PI) / 180;

/** A quarter circle of radius 1: the point at `deg`, its height (sin) and its distance across (cos). */
export function quarterTurn(deg: number, says: [up: string, across: string, angle: string] = ["sin θ", "cos θ", "θ"]): FigurePicture {
  if (!(deg > 0 && deg < 90)) throw new Error(`${deg} is not inside the first quarter`);
  const [ox, oy, r] = [150, 200, 176];
  const at = (d: number): Point => [ox + r * Math.cos(rad(d)), oy - r * Math.sin(rad(d))];
  const [x, y] = at(deg);
  const arc = Array.from({ length: 30 }, (_, i) => line(at(i * 3), at(i * 3 + 3), { dashed: true }));
  return figure(
    `A quarter circle of radius 1. At ${says[2] || deg} the point is ${says[0]} up and ${says[1]} across.`,
    234,
    line([ox, oy], [ox + r, oy]),
    line([ox, oy], [ox, oy - r]),
    arc,
    sector(ox, oy, 30, 0.25 - deg / 360, 0.25, { fill: 1, step: 1 }),
    line([ox, oy], [x, y], { step: 1 }),
    words(ox - 12, oy - 14, says[2], { side: "end", bold: true, step: 1 }),
    line([x, y], [x, oy], { step: 2 }),
    rightAngle([x, oy], [ox, oy], [x, y], { step: 2 }),
    words(ox + r + 30, Math.max(24, Math.min((y + oy) / 2, oy - 14)), says[0], { side: "start", bold: true, step: 2 }),
    line([x, (y + oy) / 2], [ox + r + 22, Math.max(24, Math.min((y + oy) / 2, oy - 14))], { dashed: true, step: 2 }),
    words((ox + x) / 2, 220, says[1], { bold: true, step: 3 }),
    circle(x, y, 7, { fill: 0, step: 1 }),
  );
}

/** The value of `f` as the angle (or a plain number) runs from `from` to `to`, to scale, with some angles marked. */
export function curve(f: (deg: number) => number, from: number, to: number, marks: [deg: number, says: string][], name = "θ"): FigurePicture {
  if (!(to > from)) throw new Error(`no run from ${from} to ${to}`);
  const values = Array.from({ length: 61 }, (_, i) => f(from + ((to - from) * i) / 60));
  if (values.some((v) => !Number.isFinite(v))) throw new Error("the curve runs off the picture");
  if (marks.some(([d]) => d < from || d > to)) throw new Error("a mark outside the curve");
  const [low, high] = [Math.min(...values), Math.max(...values)];
  const span = high - low || 1;
  const x = (d: number) => 60 + ((d - from) / (to - from)) * 440;
  const y = (v: number) => (high === low ? 100 : 160 - ((v - low) / span) * 120);
  const point = (i: number): Point => [x(from + ((to - from) * i) / 60), y(values[i])];
  // An angle runs along the bottom only when it is named θ; any other letter is a plain number.
  const unit = name === "θ" ? "°" : "";
  return figure(
    `A curve as ${name} runs from ${from} to ${to}. ${marks.map(([d, says]) => `${says} at ${d}${unit}`).join(", ")}.`,
    230,
    line([40, 196], [540, 196]),
    words(x(from), 216, `${from}${unit}`),
    words(x(to), 216, `${to}${unit}`),
    words(280, 216, name),
    values.slice(1).map((_, i): Shape => line(point(i), point(i + 1), { step: 1 })),
    marks.flatMap(([d, says], i): Shape[] => {
      const v = f(d);
      return [
        circle(x(d), y(v), 7, { fill: i % 2, step: i + 2 }),
        words(x(d), v - low >= span / 2 ? y(v) - 22 : y(v) + 22, says, { bold: true, step: i + 2 }),
      ];
    }),
  );
}
