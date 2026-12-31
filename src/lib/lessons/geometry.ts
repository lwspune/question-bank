/**
 * Class slide pictures for shapes, solids, heights and grouped data. All are
 * drawn from the numbers in the question, so the picture is always to scale.
 */
import { box, figure, line, poly, rightAngle, sector, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
type Look = { fill?: number; step?: number; dashed?: boolean };

/** The same shapes, moving in from a place `by` away. */
export const glide = (by: Point, ...shapes: (Shape | Shape[])[]): Shape[] => shapes.flat().map((s) => ({ ...s, away: by }));

/** Points on an oval, or on part of it: turns run clockwise from the top. */
const oval = (x: number, y: number, a: number, b: number, from = 0, to = 1): Point[] =>
  Array.from({ length: 41 }, (_, i) => {
    const turn = 2 * Math.PI * (from + ((to - from) * i) / 40);
    return [x + a * Math.sin(turn), y - b * Math.cos(turn)];
  });

/**
 * A plan `w` by `h` in the question's own units, y up from the bottom left.
 * `draw` gets `at` to place a point and `k`, how long one unit is.
 */
export function plan(alt: string, w: number, h: number, draw: (at: (x: number, y: number) => Point, k: number) => (Shape | Shape[])[], room = { left: 80, right: 80, up: 30, down: 32 }): FigurePicture {
  const k = Math.min((560 - room.left - room.right) / w, 180 / h);
  return figure(alt, h * k + room.up + room.down, ...draw((x, y) => [room.left + x * k, room.up + (h - y) * k], k));
}

/** What each side says, written just outside it. The points must go round clockwise or anticlockwise. */
export function sides(points: Point[], says: string[], step?: number): Shape[] {
  const [cx, cy] = [0, 1].map((i) => points.reduce((sum, p) => sum + p[i], 0) / points.length);
  return says.flatMap((text, i) => {
    if (!text) return [];
    const [a, b] = [points[i], points[(i + 1) % points.length]];
    const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let [nx, ny] = [(b[1] - a[1]) / long, (a[0] - b[0]) / long];
    if (nx * (mx - cx) + ny * (my - cy) < 0) [nx, ny] = [-nx, -ny];
    const flat = Math.abs(nx) < 0.3;
    return [words(mx + nx * (flat ? 0 : 10), my + ny * (flat ? 18 : 12), text, { side: flat ? "middle" : nx > 0 ? "start" : "end", bold: true, step })];
  });
}

/** One closed shape in the question's units with its sides named. `also` adds to it (a height, a diagonal). */
export function shape(alt: string, points: Point[], says: string[], also: (at: (x: number, y: number) => Point, k: number) => (Shape | Shape[])[] = () => []): FigurePicture {
  const [w, h] = [0, 1].map((i) => Math.max(...points.map((p) => p[i])));
  return plan(alt, w, h, (at, k) => {
    const placed = points.map(([x, y]) => at(x, y));
    return [poly(placed, { fill: 0 }), sides(placed, says), ...also(at, k)];
  });
}

export type Solid = { bottom: number; top: number; tall: number; round?: "ball" | "dome" | "bowl"; depth?: number; says: string[]; name?: string };
/** `says`: radius, height, slant. "" leaves one out. */
export const cylinder = (r: number, h: number, says: string[] = [`${r}`, `${h}`], name?: string): Solid => ({ bottom: r, top: r, tall: h, says, name });
export const cone = (r: number, h: number, says: string[] = [`${r}`, `${h}`], name?: string): Solid => ({ bottom: r, top: 0, tall: h, says, name });
/** Open or cut: the two radii, then the height and the slant. */
export const frustum = (bottom: number, top: number, h: number, says: string[], name?: string): Solid => ({ bottom, top, tall: h, says, name });
export const ball = (r: number, says: string[] = [`${r}`], name?: string): Solid => ({ bottom: r, top: r, tall: 2 * r, round: "ball", says, name });
export const dome = (r: number, says: string[] = [`${r}`], name?: string): Solid => ({ bottom: r, top: r, tall: r, round: "dome", says, name });
export const bowl = (r: number, says: string[] = [`${r}`], name?: string): Solid => ({ bottom: r, top: r, tall: r, round: "bowl", says, name });
/** A box among round solids: across, back, up. */
export const block = (l: number, b: number, h: number, says: string[] = [`${l}`, `${h}`], name?: string): Solid => ({ bottom: l / 2, top: l / 2, tall: h, depth: b, says, name });

const FLAT = 0.26;

function drawn(s: Solid, x: number, foot: number, k: number, step: number, fill: number): Shape[] {
  const [a, b, h] = [s.bottom * k, s.top * k, s.tall * k];
  const head = foot - h;
  const look: Look = { fill, step };
  const radius = (y: number, r: number): Shape[] => (r > 6 ? [line([x, y], [x + r, y], { dashed: true, step })] : []);
  if (s.round === "ball") {
    const mid = foot - a;
    return [poly(oval(x, mid, a, a), look), line2(oval(x, mid, a, a * FLAT, 0.25, 0.75), { step }), line2(oval(x, mid, a, a * FLAT, 0.75, 1.25), { step, dashed: true }), ...radius(mid, a)];
  }
  if (s.round === "dome") return [poly([...oval(x, foot, a, a, 0.75, 1.25), ...oval(x, foot, a, a * FLAT, 0.25, 0.75)], look), line2(oval(x, foot, a, a * FLAT, 0.75, 1.25), { step, dashed: true }), ...radius(foot, a)];
  if (s.round === "bowl") return [poly(oval(x, head, a, a, 0.25, 0.75), look), poly(oval(x, head, a, a * FLAT), { fill: fill + 1, step }), ...radius(head, a)];
  if (s.depth) {
    const [dx, dy] = [s.depth * k * 0.45, s.depth * k * 0.35];
    return [
      box(x - a, head, 2 * a, h, look),
      poly([[x - a, head], [x + a, head], [x + a + dx, head - dy], [x - a + dx, head - dy]], { fill: fill + 1, step }),
      poly([[x + a, foot], [x + a + dx, foot - dy], [x + a + dx, head - dy], [x + a, head]], { fill: fill + 2, step }),
    ];
  }
  const back = line2(oval(x, foot, a, a * FLAT, 0.75, 1.25), { step, dashed: true });
  const body: Point[] = b ? [[x + b, head], ...oval(x, foot, a, a * FLAT, 0.25, 0.75), [x - b, head], ...oval(x, head, b, b * FLAT, 0.75, 0.25)] : [[x, head], ...oval(x, foot, a, a * FLAT, 0.25, 0.75)];
  return [
    poly(body, look),
    back,
    ...(b ? [poly(oval(x, head, b, b * FLAT), { fill: fill + 1, step }), ...radius(head, b)] : [line([x, head], [x, foot], { dashed: true, step }), ...radius(foot, a)]),
  ];
}
const line2 = (at: Point[], look: Look = {}): Shape => ({ type: "line", at, ...look });

/** Solids side by side, all to one scale, each named below. A height stands on the left of its solid, a slant on the right. */
export function solids(...list: Solid[]): FigurePicture {
  const slot = (s: Solid) => {
    const height = s.round ? "" : (s.says[s.depth ? 1 : s.top && s.top !== s.bottom ? 2 : 1] ?? "");
    const slant = s.round || s.depth ? "" : (s.says[s.top && s.top !== s.bottom ? 3 : 2] ?? "");
    return { height, slant, before: height ? height.length * 13 + 34 : 8, after: slant ? slant.length * 13 + 14 : 8 };
  };
  const slots = list.map(slot);
  const names = list.some((s) => s.name);
  const wide = (s: Solid) => 2 * Math.max(s.bottom, s.top) + (s.depth ?? 0) * 0.45;
  // How far a solid reaches above and below its ground line, with the ovals of its ends.
  const over = (s: Solid) => s.tall + (s.depth ? s.depth * 0.35 : s.round === "ball" || s.round === "dome" ? 0 : FLAT * s.top);
  const below = (s: Solid) => (s.depth || s.round === "ball" || s.round === "bowl" ? 0 : FLAT * s.bottom);
  const [up, down] = [Math.max(...list.map(over)), Math.max(...list.map(below))];
  const k = Math.min((552 - slots.reduce((n, s) => n + s.before + s.after, 0) - 14 * (list.length - 1)) / list.reduce((n, s) => n + wide(s), 0), 172 / (up + down));
  const under = down * k;
  const ground = 14 + up * k;
  let x = 4;
  const say = ({ says, name, round, depth, top, bottom }: Solid) => {
    const what = round ?? (depth ? "box" : top === bottom ? "cylinder" : top ? "cut cone" : "cone");
    return `${name ? `${name}, ` : ""}${what} ${says.filter(Boolean).join(", ")}`.trim();
  };
  return figure(
    `Solids drawn to scale: ${list.map(say).join("; ")}.`,
    ground + under + 30 + (names ? 26 : 0),
    list.flatMap((s, i) => {
      const { height, slant, before, after } = slots[i];
      const most = Math.max(s.bottom, s.top) * k;
      const middle = x + before + most;
      const left = middle - most;
      const head = ground - s.tall * k;
      const step = i + 1;
      x = middle + most + (s.depth ?? 0) * k * 0.45 + after + 14;
      const open = s.top > s.bottom && s.says[1];
      return [
        ...drawn(s, middle, ground, k, step, i),
        ...(height ? [line([left - 14, head], [left - 14, ground], { step }), line([left - 20, head], [left - 8, head], { step }), line([left - 20, ground], [left - 8, ground], { step }), words(left - 24, (head + ground) / 2, height, { side: "end", bold: true, step })] : []),
        ...(slant ? [words(middle + ((s.bottom + s.top) / 2) * k + 12, (head + ground) / 2, slant, { side: "start", bold: true, step })] : []),
        ...(s.says[0] ? [words(middle, ground + under + 18, s.says[0], { bold: true, step })] : []),
        ...(open || (s.top && s.top !== s.bottom && s.says[1]) ? [words(middle + s.top * k + 10, head - 2, s.says[1], { side: "start", bold: true, step })] : []),
        ...(s.name ? [words(middle, ground + under + 44, s.name, { step })] : []),
      ];
    }),
  );
}

const rad = (deg: number) => (deg * Math.PI) / 180;
/** The angle mark at a point on the ground, opening towards the left or the right. */
/** `tight`: another line starts close by, so the name goes up between the two. */
const mark = ([x, y]: Point, deg: number, way: 1 | -1, says: string, step?: number, tight = false): Shape[] => {
  const turn = deg / 360;
  const half = rad(deg / 2);
  const far = 40 + (deg < 40 ? 26 : 12);
  return [
    sector(x, y, 34, way > 0 ? 0.25 - turn : 0.75, way > 0 ? 0.25 : 0.75 + turn, { fill: 1, step }),
    ...(says && tight ? [words(x + way * 68, y - 40, says, { bold: true, step })] : says ? [words(x + way * far * Math.cos(half), y - Math.max(12, far * Math.sin(half)), says, { side: way > 0 ? "start" : "end", bold: true, step })] : []),
  ];
};

/** A right triangle standing on its base, true to its angle: what the base, the height and the slant say. */
export function triangle(deg: number, [across, up, slant]: [string, string, string], says = `${+deg.toFixed(1)}°`): FigurePicture {
  const k = Math.min(330, 180 / Math.tan(rad(deg)));
  const [left, ground] = [110, 208];
  const at: [Point, Point, Point] = [[left, ground], [left + k, ground], [left + k, ground - k * Math.tan(rad(deg))]];
  return figure(
    `A right triangle with an angle of ${says}: across ${across || "not given"}, up ${up || "not given"}, slant ${slant || "not given"}.`,
    240,
    poly(at, { fill: 0 }),
    rightAngle(at[1], at[0], at[2]),
    mark(at[0], deg, 1, k > 130 ? says : "", 1),
    k > 130 ? [] : words(left - 8, ground - 14, says, { side: "end", bold: true, step: 1 }),
    sides(at, [across, up, slant], 2),
  );
}

type Seen = [angle: number, side: "left" | "right", distance: string];
/** Something tall seen from points on the ground, true to the angles. "from the top" marks the angles of depression as well. */
export function sight(tall: string, seen: Seen[], from: "ground" | "top" = "ground"): FigurePicture {
  const cot = (deg: number) => 1 / Math.tan(rad(deg));
  const reach = (side: string) => Math.max(0, ...seen.filter(([, s]) => s === side).map(([a]) => cot(a)));
  const [l, r] = [reach("left"), reach("right")];
  const spare = l && r ? 0 : tall.length * 13 + 14;
  const k = Math.min(172, (520 - spare) / (l + r));
  const [foot, ground] = [20 + (l ? l * k : spare), 26 + k];
  const top: Point = [foot, 26];
  const rows = { left: 0, right: 0 };
  const near = [...seen].sort((a, b) => b[0] - a[0]);
  const named = seen.filter(([, , d]) => d);
  const deep = Math.max(1, ...["left", "right"].map((s) => named.filter((x) => x[1] === s).length));
  return figure(
    `Something ${tall || "tall"} high, seen ${from === "top" ? "looking down " : ""}at ${seen.map(([a, s, d]) => `${a}° on the ${s}${d ? `, ${d} away` : ""}`).join(" and ")}.`,
    ground + 16 + deep * 28,
    line([4, ground], [556, ground]),
    from === "top" ? line([l ? foot - l * k : foot, 26], [r ? foot + r * k : foot, 26], { dashed: true, step: 1 }) : [],
    { ...box(foot - 6, 26, 12, k, { fill: 0, step: 1 }), grow: true } as Shape,
    tall ? words(foot + (l && !r ? 16 : -16), l && r ? ground - 14 : 26 + k / 2, tall, { side: l && !r ? "start" : "end", bold: true, step: 1 }) : [],
    near.flatMap(([a, side, says], i): Shape[] => {
      const way = side === "left" ? 1 : -1;
      const x = foot - way * cot(a) * k;
      const step = i + 2;
      const y = ground + 26 + 28 * rows[side];
      if (says) rows[side]++;
      return [
        line([x, ground], top, { step }),
        ...mark([x, ground], a, way, `${a}°`, step, near.slice(0, i).some(([b, s]) => s === side && (cot(a) - cot(b)) * k < 90)),
        ...(says ? [line([x, y - 14], [foot, y - 14], { step }), line([x, y - 20], [x, y - 8], { step }), words((x + foot) / 2, y + 2, says, { bold: true, step })] : []),
      ];
    }),
  );
}

/** Classes side by side with no gaps, each bar as tall as its count. `mark` shades one class; "polygon" joins the middles. */
export function histogram(bounds: number[], counts: number[], look: { mark?: number; polygon?: boolean } = {}): FigurePicture {
  const [ground, room, left] = [190, 150, 30];
  const x = (v: number) => left + ((v - bounds[0]) / (bounds[bounds.length - 1] - bounds[0])) * 500;
  const y = (n: number) => ground - (n / Math.max(...counts)) * room;
  const mids = counts.map((n, i): Point => [(x(bounds[i]) + x(bounds[i + 1])) / 2, y(n)]);
  return figure(
    `A histogram: ${counts.map((n, i) => `${bounds[i]} to ${bounds[i + 1]}: ${n}`).join(", ")}.${look.polygon ? " The middles of the tops are joined." : ""}`,
    222,
    counts.map((n, i): Shape => ({ ...box(x(bounds[i]), y(n), x(bounds[i + 1]) - x(bounds[i]), ground - y(n), { fill: i === look.mark ? 1 : 0, step: i + 1 }), grow: true }) as Shape),
    counts.map((n, i) => words(mids[i][0], look.polygon ? ground - 16 : y(n) - 16, `${n}`, { step: i + 1, bold: i === look.mark })),
    bounds.map((b) => words(x(b), 208, `${b}`)),
    look.polygon ? line2(mids, { step: counts.length + 1 }) : [],
  );
}

/** The running total against the upper end of each class, and the median read off it at half the total. */
export function ogive(bounds: number[], counts: number[]): FigurePicture {
  const totals = [0, ...counts.map((_, i) => counts.slice(0, i + 1).reduce((a, b) => a + b, 0))];
  const all = totals[totals.length - 1];
  const [ground, left] = [190, 80];
  const x = (v: number) => left + ((v - bounds[0]) / (bounds[bounds.length - 1] - bounds[0])) * 440;
  const y = (n: number) => ground - (n / all) * 160;
  const i = totals.findIndex((t) => t >= all / 2);
  const median = bounds[i - 1] + ((all / 2 - totals[i - 1]) / counts[i - 1]) * (bounds[i] - bounds[i - 1]);
  return figure(
    `A less than ogive climbing to ${all}. Half of it, ${all / 2}, is reached at ${+median.toFixed(1)}, the median.`,
    222,
    line([left, 20], [left, ground]),
    line([left, ground], [540, ground]),
    bounds.map((b) => words(x(b), 208, `${b}`)),
    words(left - 10, y(all), `${all}`, { side: "end" }),
    line2(bounds.map((b, j) => [x(b), y(totals[j])]), { step: 1 }),
    words(left - 10, y(all / 2), `${all / 2}`, { side: "end", bold: true, step: 2 }),
    line([left, y(all / 2)], [x(median), y(all / 2)], { dashed: true, step: 2 }),
    line([x(median), y(all / 2)], [x(median), ground], { dashed: true, step: 3 }),
    words(x(median) + 10, ground - 20, "median", { side: "start", bold: true, step: 3 }),
  );
}
