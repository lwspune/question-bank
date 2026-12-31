/** Pictures of triangles, true to their sides: a line from the top, a line across, midpoints, areas as small triangles. */
import { circle, figure, line, poly, rightAngle, sector, words } from "./figures";
import { glide, sides as sideWords } from "./geometry";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
type Three<T> = [T, T, T];
const between = (a: Point, b: Point, share: number): Point => [a[0] + (b[0] - a[0]) * share, a[1] + (b[1] - a[1]) * share];

type Triangle = {
  /** BC, CA, AB. BC lies along the bottom, B on the left. */
  sides: Three<number>;
  /** What is written on BC, CA, AB. */
  says?: Three<string>;
  names?: Three<string>;
  /** A line from A down to BC, or how far along BC it lands. */
  foot?: "altitude" | "bisector" | "median" | number;
  /** Beside BD, DC and AD. */
  footSays?: Three<string>;
  footName?: string;
  /** A line across, parallel to BC, this share of the way down from A. */
  cut?: number;
  cutSays?: string;
  /** Join the three midpoints. */
  medial?: boolean;
  /** Mark the right angle, wherever the sides put one. */
  right?: boolean;
};

export function triangleABC({ sides: [a, b, c], says = ["", "", ""], names = ["A", "B", "C"], foot, footSays = ["", "", ""], footName = "D", cut, cutSays = "", medial, right }: Triangle): FigurePicture {
  if (a >= b + c || b >= c + a || c >= a + b) throw new Error(`No triangle has the sides ${a}, ${b}, ${c}`);
  const x = (a * a + c * c - b * b) / (2 * a);
  const y = Math.sqrt(c * c - x * x);
  const [low, high] = [Math.min(0, x), Math.max(a, x)];
  const k = Math.min(360 / (high - low), 158 / y);
  const left = 280 - ((high - low) * k) / 2 - low * k;
  const floor = 34 + y * k;
  const [A, B, C]: Three<Point> = [[left + x * k, 34], [left, floor], [left + a * k, floor]];
  const middle: Point = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const name = (p: Point, text: string): Shape => {
    const d = Math.hypot(p[0] - middle[0], p[1] - middle[1]);
    return words(p[0] + ((p[0] - middle[0]) / d) * 17, p[1] + ((p[1] - middle[1]) / d) * 17, text, { bold: true });
  };
  const out: (Shape | Shape[])[] = [poly([A, B, C], { fill: 0 }), name(A, names[0]), name(B, names[1]), name(C, names[2])];
  const told = [`Triangle ${names.join("")}`];
  const base = foot === undefined ? says[0] : "";
  out.push(sideWords([A, B, C], [says[2], base, says[1]]));
  if (says.some(Boolean)) told.push(`sides marked ${says.filter(Boolean).join(", ")}`);
  if (right) {
    const at = ([[A, B, C, b * b + c * c - a * a], [B, A, C, a * a + c * c - b * b], [C, A, B, a * a + b * b - c * c]] as [Point, Point, Point, number][]).find((v) => Math.abs(v[3]) < 0.01 * a * a);
    if (!at) throw new Error(`No right angle in ${a}, ${b}, ${c}`);
    out.push(rightAngle(at[0], at[1], at[2]));
    told.push("a right angle");
  }
  if (foot !== undefined) {
    const share = typeof foot === "number" ? foot : foot === "median" ? 0.5 : foot === "bisector" ? c / (b + c) : x / a;
    const D = between(B, C, share);
    out.push(line(A, D, { step: 1 }), words(D[0], floor + 17, footName, { bold: true, step: 1 }));
    if (foot === "altitude") out.push(rightAngle(D, A, C, { step: 1 }));
    if (footSays[0]) out.push(words((B[0] + D[0]) / 2, floor + 17, footSays[0], { step: 2 }));
    if (footSays[1]) out.push(words((D[0] + C[0]) / 2, floor + 17, footSays[1], { step: 2 }));
    if (footSays[2]) out.push(words((A[0] + D[0]) / 2 + 9, (A[1] + D[1]) / 2 + 22, footSays[2], { side: "start", step: 2 }));
    told.push(`the ${typeof foot === "number" ? "line" : foot} ${names[0]}${footName}${footSays.some(Boolean) ? ` with ${footSays.filter(Boolean).join(", ")}` : ""}`);
  }
  if (cut !== undefined) {
    const [D, E] = [between(A, B, cut), between(A, C, cut)];
    out.push(poly([A, D, E], { fill: 1, step: 1 }), words(D[0] - 14, D[1], "D", { bold: true, step: 1 }), words(E[0] + 14, E[1], "E", { bold: true, step: 1 }));
    if (cutSays) out.push(words((D[0] + E[0]) / 2, D[1] + 16, cutSays, { step: 2 }));
    told.push(`DE parallel to ${names[1]}${names[2]}, ${+(cut * 100).toFixed(0)}% of the way down${cutSays ? `, marked ${cutSays}` : ""}`);
  }
  if (medial) {
    const [P, Q, R] = [between(A, B, 0.5), between(B, C, 0.5), between(C, A, 0.5)];
    // Each corner triangle is the middle one moved along, so the middle one slides into each.
    out.push(poly([P, Q, R], { fill: 1, step: 1 }));
    [[A, P, R], [B, P, Q], [C, Q, R]].forEach(([v, p, q], i) => {
      const small: Point[] = [v, p, q];
      const by: Point = [(P[0] + Q[0] + R[0] - v[0] - p[0] - q[0]) / 3, (P[1] + Q[1] + R[1] - v[1] - p[1] - q[1]) / 3];
      out.push(glide(by, poly(small, { fill: 2, step: i + 2 })));
    });
    told.push("its midpoints joined to make four equal triangles");
  }
  return figure(`${told.join(", ")}.`, floor + 34, ...out);
}

/** A triangle with `whole` parts on each side cut into small equal ones, the top one with `part` on a side shaded: areas are squares. */
export function smallTriangles(part: number, whole: number): FigurePicture {
  const [side, tall] = [232 / whole, 196 / whole];
  const at = (row: number, i: number): Point => [150 + (i - row / 2) * side, 10 + row * tall];
  const all = Array.from({ length: whole }, (_, row) => {
    const look = row < part ? { fill: 1, step: row + 1 } : {};
    return [
      ...Array.from({ length: row + 1 }, (_, i) => poly([at(row, i), at(row + 1, i), at(row + 1, i + 1)], look)),
      ...Array.from({ length: row }, (_, i) => poly([at(row, i), at(row, i + 1), at(row + 1, i + 1)], look)),
    ];
  });
  return figure(
    `A triangle with ${whole} equal parts on each side holds ${whole * whole} small ones. The top one with ${part} on a side holds ${part * part}.`,
    216,
    ...all,
    words(300, 60, `sides ${part} : ${whole}`, { side: "start" }),
    words(300, 98, `areas ${part * part} : ${whole * whole}`, { side: "start", step: part + 1 }),
  );
}

/** Two poles and the lines from each top to the other foot. */
export function crossedPoles(first: number, second: number, says = [`${first}`, `${second}`]): FigurePicture {
  const k = 170 / Math.max(first, second);
  const [l, m, floor] = [130, 430, 186];
  const cross = (first * second) / (first + second);
  const x = l + ((m - l) * first) / (first + second);
  return figure(
    `Two poles, ${says[0]} and ${says[1]} high. The lines from each top to the other foot cross at height ${+cross.toFixed(2)}.`,
    204,
    line([90, floor], [470, floor]),
    line([l, floor], [l, floor - first * k]), line([m, floor], [m, floor - second * k]),
    words(l - 12, floor - (first * k) / 2, says[0], { side: "end" }), words(m + 12, floor - (second * k) / 2, says[1], { side: "start" }),
    line([l, floor - first * k], [m, floor], { step: 1 }), line([m, floor - second * k], [l, floor], { step: 2 }),
    line([x, floor - cross * k], [x, floor], { dashed: true, step: 3 }), words(x + 10, floor - (cross * k) / 2 + 8, "h", { side: "start", bold: true, step: 3 }),
  );
}

type AngleLook = {
  /** What is written at A, B, C. */
  says?: Three<string>;
  /** BC runs on to D: what the outside angle at C says. */
  extend?: string;
  /** The bisectors of B and C (or of the angles outside them) and where they meet. */
  meet?: "inside" | "outside";
  meetSays?: string;
};
const rad = (deg: number) => (deg * Math.PI) / 180;

/** A triangle true to its angles at B and C, with the outside angle or the point where two bisectors meet. */
export function angleTriangle(B: number, C: number, { says = ["", "", ""], extend, meet, meetSays = "" }: AngleLook): FigurePicture {
  const A = 180 - B - C;
  if (A <= 0) throw new Error(`No triangle has the angles ${B} and ${C}`);
  // Meeting height for lines that leave B and C at these angles to BC, for BC = 1.
  const rise = (p: number, q: number) => 1 / (1 / Math.tan(rad(p)) + 1 / Math.tan(rad(q)));
  const up = rise(B, C);
  const down = meet === "outside" ? rise(90 - B / 2, 90 - C / 2) : 0;
  const base = Math.min(extend !== undefined ? 250 : 300, (meet === "outside" ? 216 : 164) / (up + down));
  const floor = 32 + up * base;
  const b: Point = [280 - base / 2 - (extend !== undefined ? 40 : 0), floor];
  const c: Point = [b[0] + base, floor];
  const a: Point = [b[0] + (up * base) / Math.tan(rad(B)), 32];
  const out: (Shape | Shape[])[] = [poly([a, b, c], { fill: 0 })];
  const wedge = (at: Point, from: number, to: number, r: number, text: string, fill: number, step?: number): Shape[] => {
    const [t, far] = [2 * Math.PI * ((from + to) / 2), r + 24];
    return [sector(at[0], at[1], r, from, to, { fill, step }), ...(text ? [words(at[0] + far * Math.sin(t), at[1] - far * Math.cos(t), text, { bold: true, step })] : [])];
  };
  const told = [`Triangle ABC with angles ${A}°, ${B}°, ${C}°`];
  if (says[0]) out.push(wedge(a, 0.5 + (90 - C) / 360 - A / 360, 0.5 + (90 - C) / 360 - 0, 26, says[0], 2));
  if (says[1]) out.push(wedge(b, 0.25 - B / 360, 0.25, 28, says[1], 1));
  if (says[2]) out.push(wedge(c, 0.75, 0.75 + C / 360, 28, says[2], 3));
  const deep = meet === "outside";
  out.push(words(a[0], 14, "A", { bold: true }), words(b[0] - 16, floor + (deep ? -8 : 12), "B", { bold: true }), words(c[0] + (extend !== undefined ? 0 : 16), floor + (deep ? -8 : extend !== undefined ? 17 : 12), "C", { bold: true }));
  if (extend !== undefined) {
    out.push(line(c, [c[0] + 110, floor], { step: 1 }), words(c[0] + 124, floor, "D", { bold: true, step: 1 }));
    // The far angles make up the outside one: A turns over beside CA, B slides along to CD.
    out.push(sector(c[0], c[1], 34, 0.75 + C / 360, 0.75 + (C + A) / 360, { fill: 2, step: 2 }));
    out.push(glide([b[0] - c[0], 0], sector(c[0], c[1], 34, 0.25 - B / 360, 0.25, { fill: 1, step: 3 })));
    if (extend) {
      const t = 2 * Math.PI * (0.75 + (C + 180) / 720);
      out.push(words(c[0] + 66 * Math.sin(t), floor - 58 * Math.cos(t), extend, { bold: true, step: 4 }));
    }
    told.push(`BC runs on to D and the outside angle is ${A + B}°`);
  }
  if (meet) {
    const [p, q] = deep ? [90 - B / 2, 90 - C / 2] : [B / 2, C / 2];
    const h = rise(p, q) * base;
    const at: Point = [b[0] + h / Math.tan(rad(p)), floor + (deep ? h : -h)];
    if (deep) {
      const on = (from: Point, to: Point): Point => [to[0] + ((to[0] - from[0]) / Math.hypot(to[0] - from[0], to[1] - from[1])) * 60, to[1] + ((to[1] - from[1]) / Math.hypot(to[0] - from[0], to[1] - from[1])) * 60];
      out.push(line(b, on(a, b), { dashed: true }), line(c, on(a, c), { dashed: true }));
    }
    out.push(line(b, at, { step: 1 }), line(c, at, { step: 2 }));
    if (meetSays) out.push(words(at[0], at[1] + (deep ? -34 : -16), meetSays, { bold: true, step: 3 }));
    told.push(`the bisectors ${deep ? "outside" : "of"} B and C meet at ${deep ? 90 - A / 2 : 90 + A / 2}°`);
  }
  return figure(`${told.join(", ")}.`, 32 + (up + down) * base + 30, ...out);
}

/** A triangle true to its sides BC, CA, AB with the circle inside it or the circle around it. */
export function triangleCircle([a, b, c]: Three<number>, way: "inside" | "around", says = ""): FigurePicture {
  const x = (a * a + c * c - b * b) / (2 * a);
  const y = Math.sqrt(c * c - x * x);
  const area = (a * y) / 2;
  const [inner, outer] = [(2 * area) / (a + b + c), (a * b * c) / (4 * area)];
  const [mid, r]: [Point, number] = way === "inside"
    ? [[(a * x + c * a) / (a + b + c), (a * y) / (a + b + c)], inner]
    : [[a / 2, (outer * outer - (a * a) / 4 > 1e-9 ? Math.sqrt(outer * outer - (a * a) / 4) : 0) * (b * b + c * c < a * a ? -1 : 1)], outer];
  const [low, high] = way === "around" ? [mid[1] - r, mid[1] + r] : [0, y];
  const k = Math.min(196 / (high - low), 380 / a);
  const at = ([px, py]: Point): Point => [280 + (px - a / 2) * k, 34 + (high - py) * k];
  const [A, B, C] = [at([x, y]), at([0, 0]), at([a, 0])];
  const m = at(mid);
  const end: Point = way === "inside" ? [m[0], B[1]] : A;
  return figure(
    `Triangle ABC with the circle ${way} it${says ? `, radius ${says}` : ""}.`,
    34 + (high - low) * k + 30,
    poly([A, B, C], { fill: 0 }),
    circle(m[0], m[1], r * k, { step: 1 }),
    circle(m[0], m[1], 3, { fill: 1, step: 1 }),
    line(m, end, { step: 2 }),
    says ? words((m[0] + end[0]) / 2 + 12, (m[1] + end[1]) / 2, says, { side: "start", bold: true, step: 2 }) : [],
    words(A[0], A[1] - 16, "A", { bold: true }), words(B[0] - 16, B[1] + 8, "B", { bold: true }), words(C[0] + 16, C[1] + 8, "C", { bold: true }),
  );
}
