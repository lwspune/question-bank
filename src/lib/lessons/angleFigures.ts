/** Pictures of angles, true to size: at a point, across parallel lines, and around a polygon. */
import { figure, line, poly, sector, words } from "./figures";
import { glide } from "./geometry";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
/** The place `r` away in a direction given in turns, clockwise from the top. */
const away = ([x, y]: Point, turn: number, r: number): Point => [x + r * Math.sin(2 * Math.PI * turn), y - r * Math.cos(2 * Math.PI * turn)];

const TOTAL: Record<number, { start: number; at: Point; height: number; says: string }> = {
  90: { start: 0, at: [220, 140], height: 160, says: "in a right angle" },
  180: { start: 0.75, at: [280, 146], height: 166, says: "on a straight line" },
  360: { start: 0.75, at: [280, 136], height: 272, says: "around a point" },
};

/** Angles next to each other at one point: together 90, 180 or 360 degrees. */
export function anglesAt(...parts: [degrees: number, says: string][]): FigurePicture {
  const total = parts.reduce((sum, [d]) => sum + d, 0);
  const place = TOTAL[total];
  if (!place) throw new Error(`These angles add to ${total}`);
  let turn = place.start;
  const drawn = parts.flatMap(([degrees, says], i): Shape[] => {
    const [from, to] = [turn, turn + degrees / 360];
    turn = to;
    const [x, y] = away(place.at, (from + to) / 2, 112);
    return [sector(...place.at, 66, from, to, { fill: i % 3, step: i + 1 }), line(place.at, away(place.at, to, 96), { step: i + 1 }), words(x, y, says, { step: i + 1 })];
  });
  return figure(`Angles side by side ${place.says}: ${parts.map(([, says]) => says).join(", ")}.`, place.height, line(place.at, away(place.at, place.start, 96)), drawn);
}

/** Two parallel lines and one that crosses both: the equal angle slides down, and the angle that fills it up to 180. */
export function parallels(degrees: number, says = [`${degrees}°`, `${degrees}°`, `${180 - degrees}°`]): FigurePicture {
  const lean = 110 / Math.tan((degrees * Math.PI) / 180);
  const [top, foot]: Point[] = [[270 + lean / 2, 72], [270 - lean / 2, 182]];
  const up = (90 - degrees) / 360;
  const angle = (at: Point, from: number, to: number, text: string, fill: number, step: number): Shape[] => {
    const [x, y] = away(at, (from + to) / 2, 58);
    return [sector(...at, 34, from, to, { fill, step }), words(x, y, text, { step })];
  };
  return figure(
    `Two parallel lines cut by a third. Equal angles ${says[0]} and ${says[1]} in the same place, and ${says[2]} beside them.`,
    236,
    line([90, top[1]], [450, top[1]]), line([90, foot[1]], [450, foot[1]]),
    line(away(top, up, 60), away(foot, up + 0.5, 46)),
    angle(top, up, 0.25, says[0], 0, 1),
    glide([top[0] - foot[0], top[1] - foot[1]], angle(foot, up, 0.25, says[1], 0, 2)),
    angle(top, 0.25, up + 0.5, says[2], 1, 3),
  );
}

const corners = (n: number, centre: Point, r: number): Point[] => Array.from({ length: n }, (_, i) => away(centre, i / n, r));

/** Walk around a regular polygon: the turn at each corner, then all the turns together. */
export function outsideAngles(n: number): FigurePicture {
  const [at, wheel]: Point[] = [[150, 120], [430, 100]];
  const list = corners(n, at, 74);
  const r = n > 8 ? 22 : 30;
  // The way along a side, in turns; it swings by one n-th of a turn at each corner.
  const way = (i: number) => i / n - 1 / (2 * n) + 0.25;
  const one = +(360 / n).toFixed(1);
  return figure(
    `A regular shape with ${n} sides. Its ${n} outside angles of ${one}° come together and make one full turn.`,
    240,
    poly(list),
    list.flatMap((v, i) => [line(v, away(v, way(i), 36), { dashed: true }), sector(...v, r, way(i), way(i + 1), { fill: i % 2, step: 1 })]),
    list.flatMap((v, i) => glide([v[0] - wheel[0], v[1] - wheel[1]], sector(...wheel, r, way(i), way(i + 1), { fill: i % 2, step: i + 2 }))),
    words(wheel[0], 164, `${n} × ${one}° = 360°`, { step: n + 1 }),
  );
}

/** A polygon cut into triangles from one corner. */
export function fanCut(n: number): FigurePicture {
  const list = corners(n, [150, 112], 98);
  return figure(
    `A shape with ${n} sides cut from one corner into ${n - 2} triangles.`,
    226,
    Array.from({ length: n - 2 }, (_, i) => poly([list[0], list[i + 1], list[i + 2]], { fill: i % 3, step: i + 1 })),
    words(290, 70, `${n} sides`, { side: "start" }),
    words(290, 108, `${n - 2} triangles`, { side: "start", step: n - 2 }),
    words(290, 146, `${n - 2} × 180° = ${(n - 2) * 180}°`, { side: "start", step: n - 2 }),
  );
}

/** Parallel lines, to scale, and the pieces they cut from two lines: [size, on the first, on the second]. */
export function intercepts(...pieces: [size: number, first: string, second: string][]): FigurePicture {
  const k = 170 / pieces.reduce((sum, [n]) => sum + n, 0);
  const levels = pieces.reduce((list, [n]) => [...list, list[list.length - 1] + n * k], [22]);
  const slant = (y: number) => 330 + (y - 22) * 0.6;
  return figure(
    `${levels.length} parallel lines cut two others into pieces: ${pieces.map(([, a, b]) => `${a} beside ${b}`).join(", ")}.`,
    214,
    levels.map((y) => line([90, y], [500, y])),
    line([190, 8], [190, 206]), line([slant(8), 8], [slant(206), 206]),
    pieces.flatMap(([, a, b], i) => {
      const y = (levels[i] + levels[i + 1]) / 2;
      return [words(178, y, a, { side: "end", step: i + 1 }), words(slant(y) + 14, y, b, { side: "start", step: i + 1 })];
    }),
  );
}
