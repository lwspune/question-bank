/** Pictures for circles and flat shapes: a segment, a ring, touching circles, half circles, a rhombus. */
import { circle, figure, line, poly, rightAngle, sector, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];

/** A place `r` away, in turns clockwise from the top. */
const on = (x: number, y: number, r: number, turn: number): Point => [x + r * Math.sin(2 * Math.PI * turn), y - r * Math.cos(2 * Math.PI * turn)];
const arc = (x: number, y: number, r: number, from: number, to: number): Point[] => Array.from({ length: 49 }, (_, i) => on(x, y, r, from + ((to - from) * i) / 48));
const need = (ok: boolean, why: string) => {
  if (!ok) throw new Error(why);
};

/** A circle, the chord that makes `degrees` at the centre, and the part it cuts off shaded. */
export function segmentCut(degrees: number, radius = "r"): FigurePicture {
  need(degrees > 0 && degrees < 360, `No chord makes ${degrees} degrees at the centre.`);
  const [x, y, r] = [220, 112, 100];
  const half = degrees / 720;
  const [a, b] = [on(x, y, r, 0.5 - half), on(x, y, r, 0.5 + half)];
  const [wide, mid] = [on(x, y, 36, 0.5 - half), on(x, y, 52, 0.5)];
  return figure(
    `A circle of radius ${radius}. A chord makes ${degrees} degrees at the centre and the part below it is shaded.`,
    224,
    circle(x, y, r),
    poly(arc(x, y, r, 0.5 - half, 0.5 + half), { fill: 0, step: 2 }),
    line([x, y], a, { step: 1 }),
    line([x, y], b, { step: 1 }),
    line([x, y], wide, { step: 1 }),
    words(mid[0], degrees > 150 ? y - 24 : mid[1] - 14, `${degrees}°`, { step: 1 }),
    words(on(x, y, r / 2, 0.5 - half)[0] + 14, on(x, y, r / 2, 0.5 - half)[1] - 8, radius, { side: "start", bold: true, step: 1 }),
  );
}

/** Two circles with one centre, and a chord of the big one that just touches the small one. */
export function tangentRing(big: number, small: number, chord = ""): FigurePicture {
  need(small > 0 && small < big, "The inside circle must be smaller.");
  const [x, y, R] = [220, 116, 104];
  const r = (R * small) / big;
  const half = (R * Math.sqrt(big * big - small * small)) / big;
  const [o, t, end]: Point[] = [[x, y], [x, y + r], [x + half, y + r]];
  return figure(
    `A ring between two circles. A chord ${chord} of the big circle touches the small one.`,
    232,
    circle(x, y, R, { fill: 0 }),
    circle(x, y, r, { fill: 1 }),
    line([x - half, y + r], end, { step: 1 }),
    poly([o, t, end], { step: 2 }),
    rightAngle(t, o, end, { step: 2 }),
    words(x - 10, y + r / 2, "r", { side: "end", bold: true, step: 2 }),
    words(x + half / 2 + 14, y + r / 2 - 6, "R", { side: "start", bold: true, step: 2 }),
    chord ? words(x + R + 20, y + r, `chord ${chord}`, { side: "start", step: 1 }) : [],
  );
}

function coins(centres: Point[], radii: number[], alt: string, height: number, ...also: (Shape | Shape[])[]): FigurePicture {
  const n = centres.length;
  const pies = centres.map(([x, y], i) => {
    const turnTo = (p: Point) => (Math.atan2(p[0] - x, y - p[1]) / (2 * Math.PI) + 1) % 1;
    const [a, b] = [turnTo(centres[(i + n - 1) % n]), turnTo(centres[(i + 1) % n])];
    let [from, to] = [a, b];
    if ((b - a + 1) % 1 > 0.5) [from, to] = [b, a];
    if (to < from) to += 1;
    return sector(x, y, radii[i], from, to, { fill: 1, step: 3 });
  });
  return figure(alt, height, centres.map(([x, y], i) => circle(x, y, radii[i], { step: 1 })), poly(centres, { fill: 0, step: 2 }), pies, ...also);
}

/** Three or four equal coins, each touching the next: join the centres and cut the slices out. */
export function equalCoins(n: 3 | 4, radius = "r"): FigurePicture {
  const r = n === 3 ? 62 : 55;
  const centres: Point[] =
    n === 3
      ? [[220, r + 6], [220 + r, r + 6 + r * Math.sqrt(3)], [220 - r, r + 6 + r * Math.sqrt(3)]]
      : [[220 - r, r + 6], [220 + r, r + 6], [220 + r, 3 * r + 6], [220 - r, 3 * r + 6]];
  const height = Math.max(...centres.map((c) => c[1])) + r + 8;
  return coins(
    centres,
    centres.map(() => r),
    `${n === 3 ? "Three" : "Four"} equal circles of radius ${radius} touching, their centres joined and a slice shaded at each corner.`,
    height,
    line(centres[0], [centres[0][0] - r, centres[0][1]], { step: 4 }),
    words(centres[0][0] - r - 10, centres[0][1], radius, { side: "end", bold: true, step: 4 }),
  );
}

/** A sector that opens by its own angle, with its radius and its arc named. */
export function sectorOf(degrees: number, radius: string, arcSays = ""): FigurePicture {
  need(degrees > 0 && degrees <= 360, `A sector cannot open ${degrees} degrees.`);
  const [x, y, r] = [220, 112, 100];
  const half = degrees / 720;
  const edge = on(x, y, r / 2, half);
  const out = on(x, y, r + 22, 0);
  return figure(
    `A sector of radius ${radius} and angle ${degrees} degrees${arcSays ? `, arc ${arcSays}` : ""}.`,
    250,
    circle(x, y + 24, r, { dashed: true }),
    sector(x, y + 24, r, -half, half, { fill: 0, step: 1 }),
    words(edge[0] + 12, edge[1] + (degrees > 170 && degrees < 190 ? 8 : 24), radius, { side: "start", bold: true, step: 1 }),
    arcSays ? words(out[0], out[1] + 24, arcSays, { bold: true, step: 2 }) : [],
    words(x + r + 24, y + 24, `${degrees}°`, { side: "start", step: 1 }),
  );
}

/** Half circles standing on pieces of one line: [from, to, above or below], and what each piece of the line says. */
export function halfCircles(total: number, halves: [from: number, to: number, way: "up" | "down"][], says: string[] = []): FigurePicture {
  need(halves.every(([a, b]) => a >= 0 && b <= total && a < b), "A half circle leaves the line.");
  const k = 440 / total;
  const at = (v: number) => 60 + v * k;
  const size = (way: "up" | "down") => Math.max(0, ...halves.filter((h) => h[2] === way).map(([a, b]) => (b - a) / 2)) * k;
  const fit = Math.min(1, 210 / (size("up") + size("down")));
  const [up, down] = [size("up") * fit, size("down") * fit];
  const base = up + 10;
  const x = (v: number) => 280 + (at(v) - 280) * fit;
  return figure(
    `A line cut into pieces ${says.join(", ")} with half circles drawn on the pieces.`,
    base + down + 44,
    halves.map(([a, b, way], i) => {
      const [cx, r] = [(x(a) + x(b)) / 2, (x(b) - x(a)) / 2];
      return poly(way === "up" ? arc(cx, base, r, -0.25, 0.25) : arc(cx, base, r, 0.25, 0.75), { fill: i % 3, step: i + 1 });
    }),
    line([x(0), base], [x(total), base]),
    says.map((t, i) => words(x((total * (i + 0.5)) / says.length), base + down + 26, t, { bold: true })),
    says.length ? Array.from({ length: says.length + 1 }, (_, i) => line([x((total * i) / says.length), base - 6], [x((total * i) / says.length), base + 6])) : [],
  );
}

/** A rhombus by its two diagonals: says each diagonal and the side. */
export function rhombus(d1: number, d2: number, says: [string, string, string] = [`${d1}`, `${d2}`, ""]): FigurePicture {
  need(d1 > 0 && d2 > 0, "A diagonal must be more than 0.");
  const k = Math.min(360 / d1, 190 / d2);
  const [x, y, a, b] = [240, (d2 * k) / 2 + 12, (d1 * k) / 2, (d2 * k) / 2];
  const points: Point[] = [[x - a, y], [x, y + b], [x + a, y], [x, y - b]];
  return figure(
    `A rhombus with diagonals ${says[0]} and ${says[1]}${says[2] ? ` and side ${says[2]}` : ""}, crossing at right angles.`,
    d2 * k + 26,
    poly(points, { fill: 0 }),
    line(points[0], points[2], { step: 1 }),
    line(points[3], points[1], { step: 2 }),
    rightAngle([x, y], points[2], points[3], { step: 2 }),
    words(x + a + 12, y, says[0], { side: "start", bold: true, step: 1 }),
    words(x - 10, y + b / 2, says[1], { side: "end", bold: true, step: 2 }),
    says[2] ? words(x + a / 2 + 10, y - b / 2 - 12, says[2], { side: "start", bold: true, step: 2 }) : [],
  );
}
