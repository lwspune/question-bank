/**
 * Class slide pictures for mechanics, liquids, heat and gases. Labels are
 * short plain text; the picture finds a clear place for each one and sets its
 * own height. Angles are in degrees, anticlockwise from the right.
 */
import { box, circle, figure, line, poly, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type P = [number, number];
type Look = { step?: number; ink?: number; dashed?: boolean; fill?: number };
const RAD = Math.PI / 180;
const CHAR = 13;
const round = (n: number) => +n.toFixed(2);
const go = ([x, y]: P, deg: number, far: number): P => [x + far * Math.cos(deg * RAD), y - far * Math.sin(deg * RAD)];
const mid = (a: P, b: P, t = 0.5): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const bearing = (a: P, b: P) => Math.atan2(a[1] - b[1], b[0] - a[0]) / RAD;
const span = (a: P, b: P) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const path = (n: number, f: (t: number) => P) => Array.from({ length: n + 1 }, (_, i) => f(i / n));

type Wanted = { at: P; text: string; bold?: boolean; step?: number };
/** A drawing in free coordinates: shapes first, then each label goes to the clear spot nearest the one asked for. */
function sheet() {
  const shapes: Shape[] = [];
  const wanted: Wanted[] = [];
  const add = (...s: Shape[]) => void shapes.push(...s);
  const seg = (a: P, b: P, look: Look = {}) => add(line(a, b, look));
  const run = (at: P[], look: Look = {}) => add({ type: "line", at, ...look });
  const head = (tip: P, deg: number, look: Look = {}) => add({ type: "poly", at: [tip, go(tip, deg + 155, 15), go(tip, deg - 155, 15)], step: look.step, ink: look.ink ?? 0, fill: look.ink === 1 ? "orange" : "blue" });
  /** An arrow; its label goes beyond the tip. */
  const arrow = (a: P, b: P, says?: string, look: Look = {}) => {
    const l = { ...look, ink: look.ink ?? 0 };
    const deg = bearing(a, b);
    seg(a, b, l);
    head(b, deg, l);
    if (says) tag(go(b, deg, 14 + Math.abs(Math.cos(deg * RAD)) * says.length * (CHAR / 2)), says, { step: look.step });
  };
  /** An arrow whose label belongs beside its middle. */
  const side = (a: P, b: P, says: string, look: Look & { off?: number } = {}) => {
    arrow(a, b, undefined, look);
    beside(a, b, says, look.off ?? 1, look.step);
  };
  /** Words beside the middle of a side: way 1 to its left, −1 to its right. */
  const beside = (a: P, b: P, says: string, way = 1, step?: number) => {
    const deg = bearing(a, b) + 90 * way;
    tag(go(mid(a, b), deg, 18 + Math.abs(Math.cos(deg * RAD)) * says.length * (CHAR / 2)), says, { step });
  };
  /** A length marked between two points, with ticks at the ends. */
  const measure = (a: P, b: P, says: string, way = 1, step?: number) => {
    const deg = bearing(a, b);
    seg(a, b, { dashed: true, step });
    for (const p of [a, b]) seg(go(p, deg + 90, 8), go(p, deg - 90, 8), { step });
    beside(a, b, says, way, step);
  };
  const tag = (at: P, text: string, look: { bold?: boolean; step?: number } = {}) => void (text && wanted.push({ at, text, ...look }));
  /** A curved mark for an angle, from one bearing to another. */
  const angle = (c: P, from: number, to: number, says: string, r = 34, step?: number) => {
    run(path(12, (t) => go(c, from + (to - from) * t, r)), { step });
    tag(go(c, (from + to) / 2, r + 14 + says.length * (CHAR / 2)), says, { step });
  };
  const ground = (x1: number, x2: number, y: number, step?: number) => {
    seg([x1, y], [x2, y], { step });
    for (let x = x1 + 8; x < x2; x += 24) seg([x, y], [x - 8, y + 9], { step });
  };

  const done = (alt: string): FigurePicture => {
    const sides: [P, P][] = shapes.flatMap((s): [P, P][] => {
      if (s.type === "line") return s.at.slice(1).map((b, i) => [s.at[i], b]);
      if (s.type === "poly") return s.at.map((a, i) => [a, s.at[(i + 1) % s.at.length]]);
      if (s.type !== "circle") return [];
      const ring = path(48, (t) => go([s.x, s.y], t * 360, s.r));
      return ring.slice(1).map((b, i) => [ring[i], b]);
    });
    const dots = sides.flatMap(([a, b]) => path(Math.ceil(span(a, b) / 3) + 1, (t) => mid(a, b, t)));
    const placed: { x: number; y: number; w: number }[] = [];
    const clear = (x: number, y: number, w: number) =>
      x - w / 2 >= 2 && x + w / 2 <= 558 &&
      !placed.some((o) => Math.abs(o.y - y) < 25 && Math.abs(o.x - x) < (o.w + w) / 2 + 2) &&
      !dots.some(([px, py]) => Math.abs(px - x) < w / 2 + 2 && Math.abs(py - y) < 13);
    const said = wanted.map(({ at, text, bold, step }) => {
      const w = text.length * CHAR;
      const x0 = Math.min(Math.max(at[0], w / 2 + 3), 557 - w / 2);
      let spot: P = [x0, at[1]];
      search: for (let r = 0; r <= 220; r += 4) {
        for (let k = 0; k < (r ? 24 : 1); k++) {
          const p = go([x0, at[1]], 90 + k * 15, r);
          if (clear(p[0], p[1], w)) {
            spot = p;
            break search;
          }
        }
      }
      placed.push({ x: spot[0], y: spot[1], w });
      return words(spot[0], spot[1], text, { bold, step });
    });
    const ys = [...dots.map((d) => d[1]), ...placed.flatMap((p) => [p.y - 13, p.y + 13])];
    const xs = [...dots.map((d) => d[0]), ...placed.flatMap((p) => [p.x - p.w / 2, p.x + p.w / 2])];
    const [top, foot] = [Math.min(...ys), Math.max(...ys)];
    const dx = round(280 - (Math.min(...xs) + Math.max(...xs)) / 2);
    const dy = round(6 - top);
    const moved = [...shapes, ...said].map((s): Shape => {
      if (s.type === "line" || s.type === "poly") return { ...s, at: s.at.map(([x, y]): P => [round(x + dx), round(y + dy)]) };
      return { ...s, x: round(s.x + dx), y: round(s.y + dy) };
    });
    return figure(alt, Math.ceil(foot - top + 12), moved);
  };
  return { add, seg, run, head, arrow, side, beside, measure, tag, angle, ground, done };
}
type Sheet = ReturnType<typeof sheet>;
/** A rectangle about a centre, turned by `deg`. */
const slab = (c: P, w: number, h: number, deg: number, look: Look = {}): Shape => {
  const [u, v] = [go([0, 0], deg, w / 2), go([0, 0], deg + 90, h / 2)];
  return poly([[c[0] - u[0] - v[0], c[1] - u[1] - v[1]], [c[0] + u[0] - v[0], c[1] + u[1] - v[1]], [c[0] + u[0] + v[0], c[1] + u[1] + v[1]], [c[0] - u[0] + v[0], c[1] - u[1] + v[1]]], look);
};
const ellipse = (c: P, rx: number, ry: number, from = 0, to = 360) => path(48, (t): P => [c[0] + rx * Math.cos((from + (to - from) * t) * RAD), c[1] - ry * Math.sin((from + (to - from) * t) * RAD)]);

/* ───────── forces ───────── */

/**
 * A body with its forces, arrows to scale: [direction in degrees, size, label].
 * forces([[90, 50, "N"], [270, 50, "mg"], [0, 30, "F = 30 N"], [180, 10, "f"]], { ground: true })
 */
export function forces(list: [deg: number, size: number, says: string][], o: { body?: "box" | "ball"; ground?: boolean; name?: string } = {}): FigurePicture {
  const s = sheet();
  const c: P = [280, 200];
  const most = Math.max(...list.map(([, n]) => n));
  if (o.body === "ball") s.add(circle(c[0], c[1], 28, { fill: 2 }));
  else s.add(slab(c, 84, 56, 0, { fill: 2 }));
  if (o.ground) s.ground(150, 410, c[1] + 28);
  list.forEach(([deg, n, says], i) => {
    const edge = o.body === "ball" ? 28 : Math.min(42 / Math.abs(Math.cos(deg * RAD) || 1e-9), 28 / Math.abs(Math.sin(deg * RAD) || 1e-9));
    const from = go(c, deg, edge);
    s.arrow(from, go(from, deg, (n / most) * 130), says, { step: i + 1, ink: i % 2 });
  });
  if (o.name) s.tag(c, o.name);
  return s.done(`A body with ${list.length} forces, arrows to scale: ${list.map(([deg, , says]) => `${says} at ${deg}°`).join(", ")}.`);
}

type SlopeForce = [way: "weight" | "normal" | "up" | "down" | number, size: number, says: string];
/**
 * A block, or a rolling ring, disc or sphere, on a slope; forces to scale from its middle
 * ("up"/"down" are along the slope). slope(30, { forces: [["weight", 100, "mg"], ["normal", 87, "N"], ["up", 50, "f"]], height: "h" })
 */
export function slope(angle: number, o: { body?: "block" | "ring" | "disc" | "sphere"; forces?: SlopeForce[]; height?: string; length?: string; base?: string } = {}): FigurePicture {
  const s = sheet();
  const run = Math.min(420, 230 / Math.tan(angle * RAD));
  const rise = run * Math.tan(angle * RAD);
  const foot: P = [280 - run / 2, 320];
  const top: P = [foot[0] + run, 320 - rise];
  const low: P = [top[0], 320];
  s.add(poly([foot, low, top]));
  s.angle(foot, 0, angle, `${angle}°`, Math.min(90, Math.max(40, 1100 / angle)));
  const body = o.body ?? "block";
  const on = mid(foot, top, o.forces ? 0.5 : 0.72);
  const c = go(on, angle + 90, body === "block" ? 22 : 28);
  if (body === "block") s.add(slab(c, 68, 44, angle, { fill: 0, step: 1 }));
  else s.add(circle(c[0], c[1], 28, { step: 1, fill: body === "ring" ? undefined : 0 }), ...(body === "ring" ? [circle(c[0], c[1], 21, { step: 1 })] : []));
  const most = Math.max(1, ...(o.forces ?? []).map(([, n]) => n));
  (o.forces ?? []).forEach(([way, n, says], i) => {
    const deg = way === "weight" ? 270 : way === "normal" ? angle + 90 : way === "up" ? angle : way === "down" ? angle + 180 : way;
    s.arrow(c, go(c, deg, (n / most) * 140), says, { step: i + 2, ink: i % 2 });
  });
  if (o.height) s.measure([low[0] + 22, low[1]], [top[0] + 22, top[1]], o.height, -1);
  if (o.base) s.measure([foot[0], 344], [low[0], 344], o.base, -1);
  if (o.length) s.beside(foot, mid(foot, top, o.forces ? 1 : 0.9), o.length, 1);
  return s.done(
    `A ${body} on a slope of ${angle}°.${o.forces ? ` Forces: ${o.forces.map((f) => f[2]).join(", ")}.` : ""}${[o.height, o.length, o.base].filter(Boolean).length ? ` Marked: ${[o.height, o.length, o.base].filter(Boolean).join(", ")}.` : ""}`,
  );
}

const mass = (m: string | number) => (typeof m === "number" ? `${m} kg` : m);
/** How wide and tall a block must be, turned by `deg`, to hold its mass written level. */
function blockSize(says: string, deg = 0): [w: number, h: number] {
  if (!deg) return [Math.max(58, says.length * CHAR + 14), 46];
  const [cos, sin, half] = [Math.cos(deg * RAD), Math.sin(deg * RAD), (says.length * CHAR) / 2];
  return [Math.max(58, 2 * (half * cos + 13 * sin) + 12), Math.max(46, 2 * (half * sin + 13 * cos) + 12)];
}
/** A block with its mass written inside. */
function block(s: Sheet, c: P, says: string, deg = 0, fill = 0) {
  const [w, h] = blockSize(says, deg);
  s.add(slab(c, w, h, deg, { fill }));
  s.tag(c, says);
  return w;
}

/**
 * Two blocks and a pulley: "hang" (both hang), "table" (first on a table), "slope" (first on a slope).
 * pulley("slope", [10, 5], { angle: 30, tension: "T", accel: "a" })
 */
export function pulley(kind: "hang" | "table" | "slope", masses: [string | number, string | number], o: { angle?: number; tension?: string; accel?: string } = {}): FigurePicture {
  const s = sheet();
  const [a, b] = masses.map(mass);
  const R = 24;
  if (kind === "hang") {
    const c: P = [280, 60];
    s.seg([200, 10], [360, 10]);
    s.seg([280, 10], c);
    s.add(circle(c[0], c[1], R, { fill: 2 }), circle(c[0], c[1], 3));
    const w = Math.max(58, a.length * CHAR + 14, b.length * CHAR + 14);
    const apart = Math.max(R, w / 2 + 12);
    const ends: P[] = [[c[0] - apart, 180], [c[0] + apart, 230]];
    s.run([[ends[0][0], ends[0][1]], [c[0] - R, c[1] + 24], [c[0] - R, c[1]]], { step: 1 });
    s.run(path(12, (t) => go(c, 180 - 180 * t, R)), { step: 1 });
    s.run([[c[0] + R, c[1]], [c[0] + R, c[1] + 24], ends[1]], { step: 1 });
    ends.forEach((e, i) => block(s, [e[0], e[1] + 23], masses.map(mass)[i], 0, i));
    if (o.tension) {
      s.tag([c[0] - apart - 30, 120], o.tension, { step: 2 });
      s.tag([c[0] + apart + 30, 150], o.tension, { step: 2 });
    }
    if (o.accel) {
      s.side([c[0] - apart - w / 2 - 22, 220], [c[0] - apart - w / 2 - 22, 160], o.accel, { step: 3, ink: 1, off: 1 });
      s.side([c[0] + apart + w / 2 + 22, 200], [c[0] + apart + w / 2 + 22, 262], o.accel, { step: 3, ink: 1, off: 1 });
    }
  } else {
    const angle = kind === "slope" ? (o.angle ?? 30) : 0;
    const run = kind === "slope" ? Math.min(280, 190 / Math.tan(angle * RAD)) : 290;
    const start: P = [390 - run, 260];
    const end: P = [390, 260 - run * Math.tan(angle * RAD)];
    if (kind === "table") {
      s.seg(start, end);
      s.seg([end[0] - 50, end[1]], [end[0] - 50, end[1] + 130]);
      s.seg([start[0] + 12, start[1]], [start[0] + 12, start[1] + 130]);
    } else s.add(poly([start, [end[0], start[1]], end]));
    const on = mid(start, end, 0.4);
    const [w, tall] = blockSize(a, angle);
    const c = go(on, angle + 90, tall / 2);
    block(s, c, a, angle);
    // Far enough past the top of a slope for the hanging block to clear its upright side.
    const out = angle ? Math.max(12, (blockSize(b)[0] / 2 - R + 10 + (tall / 2 - R) * Math.sin(angle * RAD)) / Math.cos(angle * RAD)) : 12;
    const wheel: P = go(go(end, angle, out), angle + 90, tall / 2 - R);
    s.add(circle(wheel[0], wheel[1], R, { fill: 2 }), circle(wheel[0], wheel[1], 3));
    s.seg(end, wheel);
    const from = go(c, angle, w / 2);
    const over = go(wheel, angle + 90, R);
    const hang: P = [wheel[0] + R, wheel[1] + (kind === "table" ? 90 : 100)];
    s.run([from, over, ...path(8, (t) => go(wheel, (angle + 90) * (1 - t), R)), hang], { step: 1 });
    block(s, [hang[0], hang[1] + 23], b, 0, 1);
    if (angle) s.angle(start, 0, angle, `${angle}°`, Math.max(44, 1100 / angle));
    if (o.tension) {
      s.beside(from, over, o.tension, 1, 2);
      s.tag([hang[0] + 34, (wheel[1] + hang[1]) / 2], o.tension, { step: 2 });
    }
    if (o.accel) {
      const up = go(c, angle + 90, tall / 2 + 29);
      s.side(go(up, angle + 180, 30), go(up, angle, 30), o.accel, { step: 3, ink: 1 });
      s.side([hang[0] + 70, hang[1] - 10], [hang[0] + 70, hang[1] + 50], o.accel, { step: 3, ink: 1, off: 1 });
    }
  }
  const where = kind === "hang" ? "both hanging" : kind === "table" ? "one on a table, one hanging" : `one on a slope of ${o.angle ?? 30}°, one hanging`;
  return s.done(`Two blocks, ${a} and ${b}, joined by a string over a pulley: ${where}.`);
}

/** Blocks in a row joined by strings and pulled to the right. train([2, 3, 5], "F = 20 N", { tensions: ["T₁", "T₂"] }) */
export function train(masses: (string | number)[], force: string, o: { tensions?: string[] } = {}): FigurePicture {
  const s = sheet();
  const names = masses.map(mass);
  const w = names.map((n) => Math.max(56, n.length * CHAR + 14));
  const gap = Math.min(70, (400 - w.reduce((a, b) => a + b, 0)) / Math.max(1, names.length - 1));
  let x = 20;
  names.forEach((n, i) => {
    block(s, [x + w[i] / 2, 100], n, 0, i % 2);
    x += w[i];
    if (i < names.length - 1) {
      s.seg([x, 100], [x + gap, 100], { step: 1 });
      if (o.tensions?.[i]) s.tag([x + gap / 2, 50], o.tensions[i], { step: 2 });
      x += gap;
    }
  });
  s.ground(10, x + 20, 123);
  s.arrow([x, 100], [x + 80, 100], undefined, { step: 1 });
  s.tag([x + 50, 55], force, { step: 1 });
  return s.done(`Blocks ${names.join(", ")} in a row, joined by strings, pulled by ${force}.`);
}

/* ───────── vectors and motion ───────── */

type Vec = [size: number, deg: number, says: string];
/**
 * Two vectors to scale, added head to tail; with `difference` both start at one point and
 * the arrow from the second tip to the first is a − b. vectors([3, 0, "3 N"], [4, 90, "4 N"], { sum: "5 N" })
 */
export function vectors(a: Vec, b: Vec, o: { sum?: string; difference?: string; angle?: string } = {}): FigurePicture {
  const s = sheet();
  const diff = o.difference !== undefined;
  const raw = (v: Vec, from: P): P => go(from, v[1], v[0]);
  const tipA = raw(a, [0, 0]);
  const tipB = raw(b, diff ? [0, 0] : tipA);
  const pts: P[] = [[0, 0], tipA, tipB];
  const size = (k: 0 | 1) => Math.max(...pts.map((p) => p[k])) - Math.min(...pts.map((p) => p[k]));
  const k = Math.min(300 / Math.max(size(0), 1e-9), 220 / Math.max(size(1), 1e-9));
  const [o0, A, B] = pts.map(([x, y]): P => [150 + k * x, 250 + k * y]);
  s.arrow(o0, A, undefined, { step: 1 });
  s.beside(o0, A, a[2], -1, 1);
  const startB = diff ? o0 : A;
  s.arrow(startB, B, undefined, { step: 2 });
  s.beside(startB, B, b[2], diff ? 1 : -1, 2);
  if (o.sum !== undefined && !diff && span(o0, B) > 4) {
    s.arrow(o0, B, undefined, { step: 3, ink: 1 });
    s.beside(o0, B, o.sum, 1, 3);
  }
  if (diff && span(B, A) > 4) {
    s.arrow(B, A, undefined, { step: 3, ink: 1 });
    s.beside(B, A, o.difference!, -1, 3);
  }
  if (o.angle) {
    const turn = (((b[1] - a[1]) % 360) + 540) % 360 - 180;
    if (!diff) s.seg(A, go(A, a[1], 55), { dashed: true, step: 2 });
    s.angle(diff ? o0 : A, a[1], a[1] + turn, o.angle, 30, 2);
  }
  const also = o.sum ? ` Their sum: ${o.sum}.` : o.difference ? ` Their difference: ${o.difference}.` : "";
  return s.done(`Two vectors drawn to scale, ${a[2]} at ${a[1]}° and ${b[2]} at ${b[1]}°.${also}`);
}

/**
 * The path of a projectile, both ways to one scale. Range and highest point are worked out
 * (g = 10) unless you give the words or false. `from`: height of the launch; `second`: another angle, same speed.
 * projectile(20, 45)  projectile(20, 0, { from: 45, range: "x = ?" })  projectile(20, 30, { second: 60 })
 */
export function projectile(u: number, angle: number, o: { g?: number; from?: number; range?: string | false; height?: string | false; second?: number; speed?: string } = {}): FigurePicture {
  const s = sheet();
  const g = o.g ?? 10;
  const h = o.from ?? 0;
  const shot = (deg: number) => {
    const [vx, vy] = [u * Math.cos(deg * RAD), u * Math.sin(deg * RAD)];
    const T = (vy + Math.sqrt(vy * vy + 2 * g * h)) / g;
    return { vx, vy, T, R: deg === 90 ? 0 : vx * T, H: h + (vy * vy) / (2 * g), at: (t: number): P => [vx * t, h + vy * t - (g * t * t) / 2] };
  };
  const list = [angle, ...(o.second === undefined ? [] : [o.second])].map(shot);
  const R = Math.max(...list.map((x) => x.R));
  const H = Math.max(...list.map((x) => x.H));
  const k = Math.min(420 / Math.max(R, 1e-9), 220 / H);
  const left = 280 - (k * R) / 2;
  const at = ([x, y]: P): P => [left + k * x, 300 - k * y];
  s.seg([left - 40, 300], [left + k * R + 40, 300]);
  if (h) s.add(box(left - 40, 300 - k * h, 40, k * h, { fill: 2 }));
  list.forEach((x, i) => s.run(path(48, (t) => at(x.at(t * x.T))), { ink: i, step: i + 1 }));
  const first = list[0];
  const start = at([0, h]);
  s.arrow(start, go(start, angle, 66), o.speed ?? `${round(u)} m/s`, { step: 1, ink: o.second === undefined ? 1 : 0 });
  if (angle > 0 && angle < 90) {
    s.seg(start, [start[0] + 52, start[1]], { dashed: true });
    s.angle(start, 0, angle, `${angle}°`, 30);
  }
  if (o.second !== undefined) s.tag(at(list[1].at(list[1].T / 2)), `${o.second}°`, { step: 2 });
  const wordR = o.range === false || o.second !== undefined ? "" : (o.range ?? (first.R ? `R = ${round(first.R)} m` : ""));
  const wordH = o.height === false || o.second !== undefined ? "" : (o.height ?? `H = ${round(first.H)} m`);
  if (wordR) s.measure([left, 326], at([first.R, -26 / k]), wordR, -1, 3);
  if (wordH && (angle > 0 || h)) {
    const top = at(first.at(Math.max(0, first.vy / g)));
    const x = angle === 90 ? top[0] + 24 : top[0];
    s.measure([x, 300], [x, top[1]], wordH, -1, 2);
  }
  return s.done(
    `A projectile thrown at ${round(u)} m/s, ${angle}° above the ground${h ? `, from ${h} m up` : ""}${o.second === undefined ? "" : `, and again at ${o.second}°`}, to scale.${wordR ? ` ${wordR}.` : ""}${wordH ? ` ${wordH}.` : ""}`,
  );
}

/**
 * A boat crossing a river, seen from above: speeds to scale, `aim` degrees upstream of straight across.
 * river({ boat: 5, stream: 3, width: "100 m" })  river({ boat: 5, stream: 3, aim: 37 })
 */
export function river(o: { boat: number; stream: number; aim?: number; width?: string; says?: [boat?: string, stream?: string, result?: string] }): FigurePicture {
  const s = sheet();
  const aim = o.aim ?? 0;
  const vx = o.stream - o.boat * Math.sin(aim * RAD);
  const vy = o.boat * Math.cos(aim * RAD);
  const wide = 190;
  // The drift across the whole river is to the same scale as the width.
  const drift = (vx / vy) * wide;
  const squeeze = Math.min(1, 240 / Math.max(Math.abs(drift), 1));
  const start: P = [280 - (drift * squeeze) / 2, 300];
  const far = 300 - wide * squeeze;
  s.seg([20, 300], [540, 300]);
  s.seg([20, far], [540, far]);
  const k = Math.min((wide * squeeze * 0.62) / vy, 150 / Math.max(o.boat, o.stream));
  const boatTip = go(start, 90 + aim, o.boat * k);
  const end: P = [boatTip[0] + o.stream * k, boatTip[1]];
  const [a, b, r] = o.says ?? [];
  s.side(start, boatTip, a ?? `boat ${o.boat}`, { step: 1 });
  s.side(boatTip, end, b ?? `river ${o.stream}`, { step: 2, off: 1 });
  s.arrow(start, end, undefined, { step: 3, ink: 1 });
  s.beside(start, end, r ?? "path", -1, 3);
  s.seg(end, [start[0] + drift * squeeze, far], { dashed: true, step: 3 });
  if (Math.abs(drift) > 4) {
    s.seg([start[0], 300], [start[0], far], { dashed: true });
    s.measure([start[0], far - 16], [start[0] + drift * squeeze, far - 16], "drift", 1, 3);
  }
  if (o.width) s.measure([530, 300], [530, far], o.width, 1);
  return s.done(`A river from above. The boat goes at ${o.boat} aimed ${aim ? `${aim}° upstream` : "straight across"}, the water at ${o.stream}; the real path is their sum.`);
}

type Ball = [mass: number, velocity: number, massSays?: string, speedSays?: string];
/**
 * Bodies before and after a collision, in a line: [mass, velocity (right +), mass words, speed words].
 * Arrows to scale, bigger mass bigger ball. collision([[2, 6], [1, 0]], [[2, 2], [1, 8]])
 */
export function collision(before: Ball[], after: Ball[]): FigurePicture {
  const s = sheet();
  const all = [...before, ...after];
  const heavy = Math.max(...all.map((b) => b[0]));
  const fast = Math.max(1e-9, ...all.map((b) => Math.abs(b[1])));
  [before, after].forEach((row, r) => {
    const y = 80 + r * 150;
    const step = r * 2 + 1;
    s.tag([36, y], r ? "after" : "before", { bold: true, step });
    row.forEach(([m, v, says, speed], i) => {
      const x = 100 + (450 * (i + 0.5)) / row.length;
      const radius = 18 + 16 * Math.cbrt(m / heavy);
      s.add(circle(x, y, radius, { fill: i, step }));
      s.tag([x, y + radius + 20], says ?? `${m} kg`, { step });
      if (v) {
        const long = Math.max(26, (Math.abs(v) / fast) * (row.length > 1 ? 80 : 130));
        const from: P = [x - (Math.sign(v) * long) / 2, y - radius - 14];
        s.arrow(from, [from[0] + Math.sign(v) * long, from[1]], undefined, { step: step + 1, ink: i % 2 });
        s.tag([x, from[1] - 20], speed ?? `${Math.abs(v)} m/s`, { step: step + 1 });
      } else s.tag([x, y - radius - 20], speed ?? "at rest", { step: step + 1 });
    });
  });
  s.seg([80, 154], [550, 154], { dashed: true });
  const row = (list: Ball[]) => list.map(([m, v, says, speed]) => `${says ?? `${m} kg`} ${speed ?? (v ? `at ${Math.abs(v)} ${v > 0 ? "right" : "left"}` : "at rest")}`).join(", ");
  return s.done(`A collision. Before: ${row(before)}. After: ${row(after)}.`);
}

/* ───────── circular motion ───────── */

/** A circle from above: velocity along the tangent, force to the centre. turn({ speed: "v", force: "friction", radius: "r" }) */
export function turn(o: { speed?: string; force?: string; radius?: string } = {}): FigurePicture {
  const s = sheet();
  const c: P = [280, 180];
  const r = 110;
  s.add(circle(c[0], c[1], r), circle(c[0], c[1], 4));
  const at = go(c, 0, r);
  s.add(circle(at[0], at[1], 15, { fill: 2 }));
  s.arrow(go(at, 90, 15), go(at, 90, 100), o.speed ?? "v", { step: 1 });
  s.side(go(at, 180, 15), go(at, 180, 80), o.force ?? "F", { step: 2, ink: 1, off: -1 });
  const edge = go(c, 225, r);
  s.seg(c, edge, { dashed: true, step: 3 });
  s.beside(c, edge, o.radius ?? "r", 1, 3);
  return s.done(`A body going round a circle, seen from above. Its velocity ${o.speed ?? "v"} is along the tangent; the force ${o.force ?? "F"} points to the centre.`);
}

/**
 * A car on a banked road, seen from behind, the centre of the turn on the left.
 * friction "in" points down the slope, "out" up it. banked(30, { friction: "in", radius: "r" })
 */
export function banked(angle: number, o: { friction?: "in" | "out"; radius?: string; normal?: string; weight?: string } = {}): FigurePicture {
  const s = sheet();
  const foot: P = [130, 300];
  const run = Math.min(320, 190 / Math.tan(angle * RAD));
  const top: P = [foot[0] + run, 300 - run * Math.tan(angle * RAD)];
  s.add(poly([foot, [top[0], 300], top]));
  s.angle(foot, 0, angle, `${angle}°`, Math.max(46, 1100 / angle));
  const on = mid(foot, top, 0.56);
  const c = go(on, angle + 90, 24);
  s.add(slab(c, 64, 48, angle, { fill: 2 }));
  const N = go(c, angle + 90, 140);
  s.arrow(c, N, o.normal ?? "N", { step: 1 });
  s.arrow(c, go(c, 270, 140 * Math.cos(angle * RAD)), o.weight ?? "mg", { step: 2, ink: 1 });
  s.seg(c, [c[0], N[1]], { dashed: true, step: 3 });
  s.angle(c, 90, 90 + angle, "θ", 60, 3);
  s.seg(N, [c[0], N[1]], { dashed: true, step: 3 });
  if (o.friction) s.arrow(c, go(c, o.friction === "in" ? angle + 180 : angle, 100), "f", { step: 4 });
  // Above the tip of the normal force, whatever the angle.
  if (o.radius) s.side([top[0], N[1] - 50], [foot[0], N[1] - 50], `to centre, ${o.radius}`, { step: 3, off: -1 });
  return s.done(`A car on a road banked at ${angle}°. Normal force, weight${o.friction ? `, friction ${o.friction === "in" ? "down the slope" : "up the slope"}` : ""}.`);
}

/** A conical pendulum: string at `angle` to the vertical, bob going round. conical(30, { length: "L = 1 m", radius: "r", height: "h" }) */
export function conical(angle: number, o: { length?: string; radius?: string; height?: string; tension?: string; weight?: string } = {}): FigurePicture {
  const s = sheet();
  const L = 220;
  const top: P = [280, 20];
  const bob = go(top, 270 + angle, L);
  const c: P = [top[0], bob[1]];
  const r = bob[0] - c[0];
  s.seg([230, 20], [330, 20]);
  s.run(ellipse(c, r, r * 0.28), { dashed: true });
  s.seg(top, c, { dashed: true });
  s.seg(top, bob);
  s.add(circle(bob[0], bob[1], 13, { fill: 0 }));
  s.angle(top, 270, 270 + angle, `${angle}°`, Math.max(48, 900 / angle));
  s.arrow(bob, mid(bob, top, 0.36), o.tension ?? "T", { step: 1 });
  s.arrow(go(bob, 270, 13), go(bob, 270, 85), o.weight ?? "mg", { step: 2, ink: 1 });
  s.seg(c, bob, { step: 3 });
  s.tag([c[0] + r / 2, c[1] + r * 0.28 + 20], o.radius ?? "r", { step: 3 });
  if (o.length) s.beside(mid(top, bob, 0.3), mid(top, bob, 0.75), o.length, 1, 3);
  if (o.height) s.beside(top, c, o.height, -1, 3);
  return s.done(`A conical pendulum: the string makes ${angle}° with the vertical and the bob goes round a level circle.`);
}

/**
 * A vertical circle. Words at the top, bottom and side (speeds or tensions); `angle` puts the body
 * that far round from the bottom. verticalCircle({ top: "v = √(rg)", bottom: "v = √(5rg)", tension: true })
 */
export function verticalCircle(o: { top?: string; bottom?: string; side?: string; angle?: number; point?: string; radius?: string; tension?: boolean } = {}): FigurePicture {
  const s = sheet();
  const c: P = [280, 180];
  const r = 120;
  s.add(circle(c[0], c[1], r), circle(c[0], c[1], 4));
  const dot = (deg: number, says: string | undefined, step: number) => {
    const p = go(c, deg, r);
    s.add(circle(p[0], p[1], 12, { fill: 0, step }));
    if (says) s.tag(go(c, deg, r + 30 + Math.abs(Math.cos(deg * RAD)) * says.length * (CHAR / 2)), says, { step });
    if (o.tension) s.arrow(go(p, deg + 180, 12), go(p, deg + 180, 62), "T", { step });
  };
  dot(270, o.bottom, 1);
  if (o.top !== undefined || o.angle === undefined) dot(90, o.top, 3);
  if (o.side !== undefined) dot(0, o.side, 2);
  if (o.angle !== undefined) {
    const deg = 270 + o.angle;
    dot(deg, o.point, 2);
    const reach = o.tension ? r - 66 : r - 12;
    s.seg(c, go(c, 270, reach), { dashed: true, step: 2 });
    s.seg(c, go(c, deg, reach), { step: 2 });
    s.angle(c, 270, deg, `${o.angle}°`, 30, 2);
  } else {
    const end = go(c, 150, r);
    s.seg(c, end, { dashed: true });
    s.beside(c, end, o.radius ?? "r", -1);
  }
  if (o.radius && o.angle !== undefined) s.beside(c, go(c, 270 + o.angle, r), o.radius, 1, 2);
  return s.done(`A body on a vertical circle.${[o.bottom && ` Bottom: ${o.bottom}.`, o.side && ` Side: ${o.side}.`, o.top && ` Top: ${o.top}.`].filter(Boolean).join("")}${o.angle === undefined ? "" : ` Shown ${o.angle}° from the lowest point.`}`);
}

/* ───────── rotation ───────── */

type Body = "ring" | "disc" | "rod" | "sphere" | "shell" | "cylinder";
/**
 * A ring, disc, rod, sphere, shell or cylinder with its axis: "centre", "diameter", "tangent" or
 * (rod) "end". `shift` adds a second, parallel axis with that distance written between them.
 * spin("disc", { axis: "centre", says: "I = MR²/2" })  spin("rod", { shift: "h = L/2" })
 */
export function spin(body: Body, o: { axis?: "centre" | "diameter" | "tangent" | "end"; says?: string; shift?: string } = {}): FigurePicture {
  const s = sheet();
  const c: P = [260, 170];
  const R = 100;
  const axis = o.axis ?? "centre";
  const flat = body === "ring" || body === "disc";
  // Seen at a slant, a flat body has its own axis standing up through it.
  const lie = flat && axis === "centre";
  const half = body === "rod" ? 160 : R;
  if (body === "rod") s.add(box(c[0] - 160, c[1] - 9, 320, 18, { fill: 0 }));
  else if (body === "cylinder") {
    s.run(ellipse([c[0], c[1] - 70], 70, 20));
    s.run(ellipse([c[0], c[1] + 70], 70, 20, 180, 360));
    for (const x of [-70, 70]) s.seg([c[0] + x, c[1] - 70], [c[0] + x, c[1] + 70]);
  } else if (lie) {
    s.run(ellipse(c, R, 38), { ink: 0 });
    if (body === "ring") s.run(ellipse(c, R - 12, 30));
    else s.add({ type: "poly", at: ellipse(c, R - 6, 33), fill: 0 });
  } else {
    s.add(circle(c[0], c[1], R, { fill: body === "disc" || body === "sphere" ? 0 : undefined }));
    if (body === "ring") s.add(circle(c[0], c[1], R - 12));
    if (body === "sphere" || body === "shell") s.run(ellipse(c, R, 28, 180, 360), { dashed: true });
  }
  const x = axis === "tangent" ? c[0] + (body === "cylinder" ? 70 : body === "rod" ? 160 : R) : axis === "end" ? c[0] - half : c[0];
  const top = c[1] - 140;
  const foot = c[1] + 140;
  const axisLine = (at: number, step: number, dashed = false) => {
    s.seg([at, top], [at, foot], { ink: 1, step, dashed });
    s.run(path(16, (t) => [at + 22 * Math.cos((200 + 320 * t) * RAD), top + 20 - 8 * Math.sin((200 + 320 * t) * RAD)]), { step });
    s.head([at + 22 * Math.cos(520 * RAD), top + 20 - 8 * Math.sin(520 * RAD)], 220, { step, ink: 1 });
  };
  axisLine(x, 1);
  s.add(circle(c[0], c[1], 4));
  if (o.shift) {
    const other = x > c[0] + 1 ? c[0] : x < c[0] - 1 ? c[0] : c[0] + (body === "cylinder" ? 70 : half);
    axisLine(other, 2, true);
    const y = foot + 10;
    s.measure([Math.min(x, other), y], [Math.max(x, other), y], o.shift, -1, 3);
  } else if (body !== "rod" && axis !== "tangent") {
    s.seg(c, [c[0] + (body === "cylinder" ? 70 : R), c[1]], { step: 2 });
    s.tag([c[0] + 45, c[1] - 18], "R", { step: 2 });
  }
  if (o.says) s.tag([c[0], foot + (o.shift ? 62 : 24)], o.says, { bold: true, step: 2 });
  return s.done(`A ${body} spinning about an axis: ${axis}.${o.shift ? ` A second axis parallel to it, ${o.shift} away.` : ""}${o.says ? ` ${o.says}.` : ""}`);
}

/** Perpendicular axes on a flat body: x and y in its plane, z out of it. perpendicular("disc") */
export function perpendicular(body: "disc" | "ring" | "plate" = "plate"): FigurePicture {
  const s = sheet();
  const c: P = [280, 200];
  if (body === "plate") s.add(poly([[150, 245], [360, 245], [410, 155], [200, 155]], { fill: 0 }));
  else {
    s.add({ type: "poly", at: ellipse(c, 120, 50), fill: body === "disc" ? 0 : undefined });
    if (body === "ring") s.run(ellipse(c, 106, 42));
  }
  s.arrow(c, [c[0] + 190, c[1]], "x", { step: 1 });
  s.arrow(c, go(c, 225, 120), "y", { step: 2 });
  s.arrow(c, [c[0], 50], "z", { step: 3, ink: 1 });
  s.tag([c[0], 320], "Iz = Ix + Iy", { bold: true, step: 3 });
  return s.done(`A flat ${body} with axes x and y in its plane and z at right angles to it: the z moment is the sum of the other two.`);
}

/**
 * A beam on a pivot with weights at their places: [place, weight (down +, up −), words].
 * Arrows to scale, distances from the pivot written below. seesaw([[-2, 30, "30 N"], [3, 20, "20 N"]])
 */
export function seesaw(loads: [at: number, weight: number, says: string][], o: { pivot?: number; ends?: [number, number]; unit?: string } = {}): FigurePicture {
  const s = sheet();
  const pivot = o.pivot ?? 0;
  const reach = Math.max(...loads.map(([x]) => Math.abs(x - pivot))) * 1.1 || 1;
  const [from, to] = o.ends ?? [pivot - reach, pivot + reach];
  const at = (v: number) => 60 + ((v - from) / (to - from)) * 440;
  const most = Math.max(...loads.map(([, w]) => Math.abs(w)));
  s.add(box(at(from), 150, 440, 14, { fill: 2 }));
  s.add(poly([[at(pivot), 164], [at(pivot) - 18, 196], [at(pivot) + 18, 196]], { fill: 0 }));
  const unit = o.unit ?? "m";
  let row = 0;
  loads.forEach(([x, w, says], i) => {
    const tall = Math.max(24, (Math.abs(w) / most) * 90);
    const tip: P = w > 0 ? [at(x), 164 + tall] : [at(x), 150 - tall];
    s.arrow([at(x), w > 0 ? 164 : 150], tip, undefined, { step: i + 1, ink: i % 2 });
    if (x === pivot) s.tag([at(x) + 20 + says.length * 6, tip[1]], says, { step: i + 1 });
    else {
      s.tag([at(x), w > 0 ? tip[1] + 22 : tip[1] - 22], says, { step: i + 1 });
      const y = 292 + 30 * row++;
      s.measure([at(pivot), y], [at(x), y], `${round(Math.abs(x - pivot))} ${unit}`, at(x) > at(pivot) ? -1 : 1, i + 1);
    }
  });
  return s.done(`A beam on a pivot with loads: ${loads.map(([x, , says]) => `${says} at ${round(x - pivot)} ${unit} from the pivot`).join(", ")}.`);
}

/** A force on a rod turning about a point, at `angle` to the rod, with the part that turns it. torque(30, { arm: "r", force: "F" }) */
export function torque(angle: number, o: { arm?: string; force?: string } = {}): FigurePicture {
  const s = sheet();
  const pivot: P = [120, 200];
  const end: P = [380, 200];
  s.add(box(pivot[0], 193, 260, 14, { fill: 2 }), circle(pivot[0], pivot[1], 12, { fill: 0 }));
  const tip = go(end, angle, 130);
  s.seg([end[0], 200], [end[0] + 110, 200], { dashed: true });
  s.arrow(end, tip, o.force ?? "F", { step: 1, ink: 1 });
  s.angle(end, 0, angle, `${angle}°`, 38, 2);
  s.measure([pivot[0], 250], [end[0], 250], o.arm ?? "r", -1);
  if (angle !== 90) {
    const up: P = [end[0], tip[1]];
    s.arrow(end, up, "F sin θ", { step: 3 });
    s.seg(up, tip, { dashed: true, step: 3 });
  }
  return s.done(`A rod turning about one end. A force ${o.force ?? "F"} acts at the other end at ${angle}° to the rod, ${o.arm ?? "r"} from the turning point.`);
}

/* ───────── gravity ───────── */

/** A planet and one or more orbits to scale: [height in planet radii, words]. orbit([[1, "h = R"]], { velocity: "v" }) */
export function orbit(list: [height: number, says: string][], o: { planet?: string; radius?: string; velocity?: string } = {}): FigurePicture {
  const s = sheet();
  const c: P = [280, 200];
  const R = 170 / (1 + Math.max(...list.map(([h]) => h)));
  s.add(circle(c[0], c[1], R, { fill: 0 }));
  list.forEach(([h, says], i) => {
    const r = R * (1 + h);
    const deg = 20 + 130 * i;
    const p = go(c, deg, r);
    s.add(circle(c[0], c[1], r, { dashed: true, step: i + 1 }), circle(p[0], p[1], 9, { fill: 1, step: i + 1 }));
    if (o.velocity) s.arrow(go(p, deg + 90, 9), go(p, deg + 90, 70), o.velocity, { step: i + 1 });
    // The height is marked from the ground of the planet to the satellite's orbit.
    const way = 270 - 55 * i;
    s.seg(go(c, way, R), go(c, way, r), { ink: 1, step: i + 1 });
    s.tag(go(c, way - 8, r + 26), says, { step: i + 1 });
  });
  const edge = go(c, 150, R);
  s.seg(c, edge);
  s.tag(go(c, 150, R + 18), o.radius ?? "R");
  s.tag(go(c, 330, R / 2), o.planet ?? "");
  return s.done(`A planet of radius ${o.radius ?? "R"} with ${list.length > 1 ? "orbits" : "an orbit"} to scale: ${list.map(([h, says]) => `${says}, height ${h} radii`).join("; ")}.`);
}

/** The graph of g against distance from the centre: straight inside the Earth, 1/r² outside. gravityGraph([[0.5, "g/2"], [2, "g/4"]]) */
export function gravityGraph(marks: [at: number, says: string][] = [[1, "g"]]): FigurePicture {
  const s = sheet();
  const most = Math.max(3, ...marks.map((m) => m[0] + 0.3));
  const g = (r: number) => (r <= 1 ? r : 1 / (r * r));
  const at = (r: number, v: number): P => [90 + (r / most) * 420, 250 - v * 200];
  s.arrow(at(0, 0), [540, 250], undefined, { ink: 0 });
  s.tag([530, 274], "r");
  s.arrow(at(0, 0), [90, 20], "g");
  s.run(path(20, (t) => at(t, g(t))), { ink: 0, step: 1 });
  s.run(path(40, (t) => at(1 + t * (most - 1), g(1 + t * (most - 1)))), { ink: 1, step: 2 });
  s.seg(at(1, 0), at(1, 1), { dashed: true, step: 1 });
  s.tag([at(1, 0)[0], 274], "R", { step: 1 });
  s.tag([66, 262], "0");
  marks.forEach(([r, says], i) => {
    const p = at(r, g(r));
    s.add(circle(p[0], p[1], 6, { fill: 0, step: i + 2 }));
    if (r !== 1) {
      s.seg(at(r, 0), p, { dashed: true, step: i + 2 });
      s.tag([p[0], 274], `${round(r)}R`, { step: i + 2 });
    }
    s.tag([p[0] + 24 + says.length * 6, p[1] - 18], says, { step: i + 2 });
  });
  return s.done(`g against distance from the centre of the Earth: it rises in a straight line up to R, then falls as 1/r². ${marks.map(([r, says]) => `At ${r}R: ${says}`).join(", ")}.`);
}

/* ───────── liquids ───────── */

/** An open tank with points at their depths (0 top, 1 bottom): deeper, more pressure. depthTank([[0.3, "P₁"], [0.9, "P₂"]], { liquid: "water" }) */
export function depthTank(points: [depth: number, says: string][], o: { liquid?: string; h?: string } = {}): FigurePicture {
  const s = sheet();
  s.add(box(160, 50, 240, 220, { fill: 0 }));
  s.run([[160, 20], [160, 270], [400, 270], [400, 20]]);
  points.forEach(([d, says], i) => {
    const y = 50 + Math.min(0.94, Math.max(0.06, d)) * 220;
    const x = 160 + (240 * (i + 1)) / (points.length + 1);
    s.seg([x, 50], [x, y], { dashed: true, step: i + 1 });
    s.add(circle(x, y, 6, { fill: 1, step: i + 1 }));
    s.tag([x + 20 + says.length * 6, y], says, { step: i + 1 });
    // The push on the wall grows with depth.
    s.arrow([400, y], [400 + 20 + d * 90, y], undefined, { step: i + 1, ink: 1 });
  });
  if (o.liquid) s.tag([280, 30], o.liquid);
  if (o.h) s.measure([135, 50], [135, 50 + 220 * Math.max(...points.map((p) => p[0]))], o.h, -1);
  return s.done(`An open tank${o.liquid ? ` of ${o.liquid}` : ""} with points at different depths: ${points.map((p) => p[1]).join(", ")}. The push on the wall grows with depth.`);
}

/** A tank of height H with a hole `depth` below the top; the jet lands to scale. leak(20, 5, { range: "x = ?" }) */
export function leak(H: number, depth: number, o: { height?: string; depth?: string; range?: string } = {}): FigurePicture {
  const s = sheet();
  const R = 2 * Math.sqrt(depth * (H - depth));
  const k = Math.min(220 / H, 250 / Math.max(R, H * 0.4));
  const [x, ground] = [260, 300];
  const top = ground - H * k;
  const hole = top + depth * k;
  s.add(box(x - 110, top, 110, H * k, { fill: 0 }));
  s.seg([20, ground], [540, ground]);
  s.run(path(30, (t) => [x + t * R * k, hole + t * t * (ground - hole)]), { ink: 1, step: 1 });
  s.add(circle(x, hole, 5, { fill: 1 }));
  s.measure([x - 130, ground], [x - 130, top], o.height ?? "H", 1);
  s.seg([x, top], [x + 46, top], { dashed: true, step: 2 });
  s.measure([x + 34, top], [x + 34, hole], o.depth ?? "h", 1, 2);
  s.measure([x, ground + 24], [x + R * k, ground + 24], o.range ?? "x", -1, 3);
  return s.done(`A tank of height ${H} with a hole ${depth} below the water level; the jet curves down and lands ${round(R)} away.`);
}

type Column = [height: number, liquid: string, says?: string];
/**
 * A U-tube; each arm is filled from the bottom up: [height, liquid name, words beside it]. Equal names share a colour.
 * utube([[6, "water", "10 cm"]], [[4, "water"], [3, "oil", "5 cm"]])
 */
export function utube(left: Column[], right: Column[]): FigurePicture {
  const s = sheet();
  const names = [...new Set([...left, ...right].map((c) => c[1]))];
  const total = (a: Column[]) => a.reduce((sum, c) => sum + c[0], 0);
  const k = 200 / Math.max(total(left), total(right), 1e-9);
  const floor = 270;
  s.add(box(210, floor, 140, 40, { fill: 0 }));
  [left, right].forEach((arm, i) => {
    const x = i ? 310 : 210;
    let y = floor;
    arm.forEach(([h, name, says], j) => {
      y -= h * k;
      s.add(box(x, y, 40, h * k, { fill: names.indexOf(name), step: j + 1 }));
      if (says) s.measure([i ? x + 58 : x - 18, y + h * k], [i ? x + 58 : x - 18, y], says, i ? -1 : 1, j + 1);
    });
    s.seg([x, floor - 225], [x, floor]);
    s.seg([x + 40, floor - 225], [x + 40, floor]);
  });
  // The key sits under the tube, one row, so a long name never runs into a measure.
  const wide = names.map((name) => 44 + name.length * CHAR);
  let from = 280 - wide.reduce((a, w) => a + w, 0) / 2;
  names.forEach((name, i) => {
    s.add(box(from, floor + 60, 22, 22, { fill: i }));
    s.tag([from + 32 + (name.length * CHAR) / 2, floor + 71], name);
    from += wide[i];
  });
  s.seg([210, floor], [210, floor + 40]);
  s.seg([210, floor + 40], [350, floor + 40]);
  s.seg([350, floor + 40], [350, floor]);
  const say = (a: Column[]) => a.map((c) => `${c[1]}${c[2] ? ` ${c[2]}` : ""}`).join(" under ");
  return s.done(`A U-tube drawn to scale. Left arm: ${say(left)}. Right arm: ${say(right)}.`);
}

/** A pipe that narrows from diameter d1 to d2, to scale, with words in each part. pipe(2, 1, { wide: ["v₁", "P₁"], narrow: ["v₂", "P₂"] }) */
export function pipe(d1: number, d2: number, o: { wide?: string[]; narrow?: string[] } = {}): FigurePicture {
  const s = sheet();
  const k = 130 / Math.max(d1, d2);
  const [a, b] = [(d1 * k) / 2, (d2 * k) / 2];
  const y = 150;
  s.run([[40, y - a], [230, y - a], [320, y - b], [520, y - b]]);
  s.run([[40, y + a], [230, y + a], [320, y + b], [520, y + b]]);
  // The same water a second goes through both, so it runs faster where the pipe is thin.
  const speed = Math.min((d1 / d2) ** 2, 3.5);
  s.arrow([70, y], [110, y], undefined, { step: 1 });
  s.arrow([360, y], [360 + 40 * speed, y], undefined, { step: 2, ink: 1 });
  (o.wide ?? []).forEach((t, i) => s.tag([130, y - a - 22 - 28 * i], t, { step: 1 }));
  (o.narrow ?? []).forEach((t, i) => s.tag([420, y - b - 22 - 28 * i], t, { step: 2 }));
  return s.done(`A pipe narrowing from diameter ${d1} to ${d2}. ${o.wide?.join(", ") ?? "Slow"} in the wide part, ${o.narrow?.join(", ") ?? "fast"} in the thin part.`);
}

/** Thin tubes dipped in a liquid: [rise (negative: falls), words]. The thinner the tube, the higher. capillary([[1, "h"], [2, "2h"]]) */
export function capillary(tubes: [rise: number, says: string][]): FigurePicture {
  const s = sheet();
  const most = Math.max(...tubes.map(([h]) => Math.abs(h)));
  const level = 240;
  s.add(box(60, level, 440, 70, { fill: 0 }));
  tubes.forEach(([h, says], i) => {
    const x = 60 + (440 * (i + 0.5)) / tubes.length;
    const w = Math.max(12, Math.min(46, (20 * most) / Math.abs(h || most)));
    const rise = (h / most) * (h < 0 ? 45 : 150);
    const y = level - rise;
    const bend = h < 0 ? -9 : 9;
    s.seg([x - w / 2, 60], [x - w / 2, level + 55], { step: i + 1 });
    s.seg([x + w / 2, 60], [x + w / 2, level + 55], { step: i + 1 });
    if (rise > 0) s.add(box(x - w / 2, y, w, rise, { fill: 0, step: i + 1 }));
    s.run(path(12, (t) => [x - w / 2 + w * t, y - bend + 2 * bend * (1 - (2 * t - 1) ** 2) * 0.9]), { ink: 1, step: i + 1 });
    s.measure([x + w / 2 + 14, level], [x + w / 2 + 14, y], says, -1, i + 1);
  });
  return s.done(`Thin tubes in a liquid. ${tubes.map(([h, says]) => `${says}: the liquid ${h < 0 ? "falls" : "rises"}`).join("; ")}.`);
}

/** A drop resting on a flat surface with its contact angle, measured inside the liquid. contact(140) */
export function contact(angle: number, says = `${angle}°`): FigurePicture {
  const s = sheet();
  const R = Math.min(130, 150 / (1 - Math.cos(angle * RAD)));
  const c: P = [280, 250 + R * Math.cos(angle * RAD)];
  const half = R * Math.sin(angle * RAD);
  s.add({ type: "poly", at: path(48, (t) => go(c, 90 - angle + 2 * angle * t, R)), fill: 0 });
  s.ground(60, 500, 250);
  const edge: P = [280 + half, 250];
  s.arrow(edge, go(edge, 180 - angle, 100), undefined, { ink: 1, step: 1 });
  s.angle(edge, 180 - angle, 180, says, 38, 2);
  return s.done(`A drop on a flat surface. The contact angle, measured inside the liquid, is ${angle}°: ${angle < 90 ? "the liquid wets the surface" : angle > 90 ? "the liquid does not wet it" : "the surface is flat at the edge"}.`);
}

/** n equal small drops joining into one, radii to scale (R = r × ∛n). drops(27, { small: "r", big: "R = 3r" }) */
export function drops(n: number, o: { small?: string; big?: string } = {}): FigurePicture {
  const s = sheet();
  const shown = Math.min(n, 27);
  const across = Math.ceil(Math.sqrt(shown));
  // Side by side without touching, so both sizes shrink when the small drops need the room.
  const R = Math.min(100, (240 / (2.2 * across)) * Math.cbrt(n));
  const r = R / Math.cbrt(n);
  const gap = 2.2 * r;
  const rows = Math.ceil(shown / across);
  for (let i = 0; i < shown; i++) s.add(circle(40 + gap * ((i % across) + 0.5), 150 + gap * (Math.floor(i / across) - (rows - 1) / 2), r, { fill: 0, step: 1 }));
  s.arrow([275, 150], [335, 150], undefined, { step: 2, ink: 1 });
  s.add(circle(450, 150, R, { fill: 0, step: 3 }));
  s.tag([40 + (gap * across) / 2, 285], `${n} × ${o.small ?? "r"}`, { bold: true, step: 1 });
  s.tag([450, 285], o.big ?? "R", { bold: true, step: 3 });
  return s.done(`${n} small drops of radius ${o.small ?? "r"} join into one drop, ${o.big ?? "R"}. Radii are to scale.`);
}

/** A ball falling in a thick liquid: weight down, up-thrust and drag up. drag({ drag: "6πηrv", speed: "v" }) */
export function drag(o: { weight?: string; up?: string; drag?: string; speed?: string } = {}): FigurePicture {
  const s = sheet();
  s.add(box(150, 20, 260, 310, { fill: 0 }));
  s.add(circle(280, 170, 30, { fill: 2 }));
  s.arrow([280, 200], [280, 290], o.weight ?? "mg", { step: 1, ink: 1 });
  s.arrow([262, 146], [262, 100], undefined, { step: 2 });
  s.tag([215, 100], o.up ?? "U", { step: 2 });
  s.arrow([298, 146], [298, 100], undefined, { step: 3 });
  s.tag([350, 100], o.drag ?? "F", { step: 3 });
  s.side([450, 140], [450, 220], o.speed ?? "v", { step: 1, off: 1 });
  return s.done(`A ball falling through a thick liquid: weight ${o.weight ?? "mg"} down, up-thrust ${o.up ?? "U"} and drag ${o.drag ?? "F"} up.`);
}

/* ───────── solids and heat ───────── */

/** A rod fixed at the left that grows longer, by a pull ("stretch") or by heating. rod("stretch", { length: "L", extra: "ΔL", force: "F" }) */
export function rod(mode: "stretch" | "heat", o: { length?: string; extra?: string; force?: string } = {}): FigurePicture {
  const s = sheet();
  s.seg([60, 40], [60, 200]);
  for (let y = 50; y < 200; y += 24) s.seg([60, y], [50, y + 9]);
  s.add(box(60, 70, 320, 30, { fill: 2 }));
  s.add(box(60, 140, 380, mode === "stretch" ? 24 : 32, { fill: mode === "heat" ? 1 : 0, step: 1 }));
  s.seg([380, 100], [380, 200], { dashed: true, step: 2 });
  s.seg([440, 172], [440, 200], { dashed: true, step: 2 });
  s.measure([60, 40], [380, 40], o.length ?? "L", 1);
  s.measure([380, 196], [440, 196], o.extra ?? "ΔL", -1, 2);
  if (mode === "stretch") s.arrow([440, 152], [510, 152], o.force ?? "F", { step: 1, ink: 1 });
  else for (const x of [130, 230, 330]) s.arrow([x, 250], [x, 206], undefined, { step: 1, ink: 1 });
  if (mode === "heat") s.tag([450, 240], o.force ?? "heat", { step: 1 });
  return s.done(`A rod of length ${o.length ?? "L"} ${mode === "stretch" ? "pulled" : "heated"}, longer by ${o.extra ?? "ΔL"}.`);
}

/**
 * Heat passing through slabs: [thickness, words inside]. In a row (series), or one over another (parallel).
 * slabs([[1, "k₁"], [2, "k₂"]], { hot: "100 °C", cold: "0 °C", middle: "θ" })
 */
export function slabs(layers: [thickness: number, says: string][], o: { hot?: string; cold?: string; middle?: string; parallel?: boolean } = {}): FigurePicture {
  const s = sheet();
  const total = layers.reduce((a, l) => a + l[0], 0);
  let x = 130;
  layers.forEach(([t, says], i) => {
    const w = o.parallel ? 300 : Math.max(says.length * CHAR + 16, (300 * t) / total);
    const h = o.parallel ? 160 / layers.length : 160;
    const y = o.parallel ? 60 + h * i : 60;
    s.add(box(x, y, w, h, { fill: i % 2 ? 2 : 0, step: i + 1 }));
    s.tag([x + w / 2, y + (o.parallel ? h / 2 : 30)], says, { step: i + 1 });
    if (!o.parallel) x += w;
    if (!o.parallel && o.middle && i === 0 && layers.length > 1) s.tag([x, 245], o.middle, { step: 3 });
  });
  const end = o.parallel ? 430 : x;
  if (o.parallel) for (let i = 0; i < layers.length; i++) {
    const y = 60 + (160 / layers.length) * (i + 0.72);
    s.arrow([150, y], [200, y], undefined, { step: i + 1, ink: 1 });
  }
  else s.arrow([145, 190], [end - 15, 190], undefined, { step: 1, ink: 1 });
  s.tag([120 - (o.hot ?? "hot").length * 6.5, 140], o.hot ?? "hot");
  s.tag([end + 10 + (o.cold ?? "cold").length * 6.5, 140], o.cold ?? "cold");
  return s.done(`Heat flows from ${o.hot ?? "the hot side"} to ${o.cold ?? "the cold side"} through ${layers.map((l) => l[1]).join(" and ")}, ${o.parallel ? "side by side" : "one after another"}.`);
}

/** Temperature of a hot body against time: fast at first, then slower, down to the room. cooling(80, 30, [[5, "60 °C"]]) (times in the marks place them). */
export function cooling(start: number, room: number, marks: [t: number, says: string][] = []): FigurePicture {
  const s = sheet();
  // The curve goes through the first mark when its words give a temperature.
  const first = marks[0] && parseFloat(marks[0][1]);
  const k = first && first > room && first < start && marks[0][0] > 0 ? Math.log((start - room) / (first - room)) / marks[0][0] : 0;
  const most = Math.max(k ? 2.5 / k : 10, ...marks.map((m) => m[0] * 1.2));
  const rate = k || 2.5 / most;
  const T = (t: number) => room + (start - room) * Math.exp(-rate * t);
  const at = (t: number, v: number): P => [120 + (t / most) * 380, 250 - ((v - room) / (start - room)) * 190 - 40];
  s.arrow([120, 250], [530, 250], "t");
  s.arrow([120, 250], [120, 20], "T");
  s.seg(at(0, room), at(most, room), { dashed: true, step: 2 });
  s.tag([at(most, room)[0] - 40, at(most, room)[1] + 20], `room ${room} °C`, { step: 2 });
  s.run(path(48, (t) => at(t * most, T(t * most))), { ink: 1, step: 1 });
  s.tag([80, at(0, start)[1]], `${start} °C`);
  marks.forEach(([t, says], i) => {
    const p = at(t, T(t));
    s.add(circle(p[0], p[1], 6, { fill: 0, step: i + 2 }));
    s.seg(p, [p[0], 250], { dashed: true, step: i + 2 });
    s.tag([p[0], 272], `${t}`, { step: i + 2 });
    s.tag([p[0] + 50, p[1] - 20], says, { step: i + 2 });
  });
  return s.done(`A cooling curve from ${start} °C towards the room at ${room} °C: steep at first, then flatter. ${marks.map(([t, says]) => `At ${t}: ${says}`).join(", ")}.`);
}

/** Blackbody curves for up to three temperatures in kelvin: hotter is higher everywhere and peaks at a shorter wavelength. blackbody([3000, 5000]) */
export function blackbody(temps: number[]): FigurePicture {
  const s = sheet();
  const b = 2.898e-3;
  const planck = (l: number, T: number) => 1 / (l ** 5 * (Math.exp(1.4388e-2 / (l * T)) - 1));
  const cold = Math.min(...temps);
  const hot = Math.max(...temps);
  const end = (b / cold) * 3.2;
  const most = planck(b / hot, hot);
  // Heights are squeezed so that the cooler curves can still be seen.
  const at = (l: number, T: number): P => [80 + (l / end) * 420, 270 - (planck(l, T) / most) ** 0.45 * 220];
  s.arrow([80, 270], [530, 270], "λ");
  s.arrow([80, 270], [80, 20], "E");
  [...temps].sort((a, z) => a - z).forEach((T, i) => {
    s.run(path(60, (t) => at(Math.max(t, 0.02) * end, T)), { ink: i % 2, step: i + 1, dashed: i === 2 });
    const peak = at(b / T, T);
    s.seg(peak, [peak[0], 270], { dashed: true, step: i + 1 });
    s.tag([peak[0] + 60, peak[1] - 14], `${T} K`, { step: i + 1 });
  });
  s.tag([300, 296], "peak: λT = constant", { step: temps.length });
  return s.done(`Blackbody curves at ${temps.join(" K and ")} K: the hotter curve is higher and its peak is at a shorter wavelength.`);
}

/* ───────── gases and heat engines ───────── */

/** Gas in cylinders with a piston: [how full (0 to 1), words below]; `heat` in or out. piston([[0.4, "V"], [0.8, "2V"]], { heat: "in" }) */
export function piston(states: [level: number, says: string][], o: { heat?: "in" | "out" } = {}): FigurePicture {
  const s = sheet();
  states.forEach(([level, says], i) => {
    const x = 280 + (i - (states.length - 1) / 2) * 220 - 60;
    const y = 240 - Math.min(1, Math.max(0.15, level)) * 160;
    const step = i * 2 + 1;
    s.add(box(x, y, 120, 240 - y, { fill: 0, step }), box(x, y - 18, 120, 18, { fill: 2, step }), box(x + 52, y - 60, 16, 42, { step }));
    s.run([[x, 40], [x, 240], [x + 120, 240], [x + 120, 40]], { step });
    for (let j = 0; j < 9; j++) s.add(circle(x + 18 + ((j * 47) % 88), y + 14 + ((j * 29) % 97) * ((240 - y - 28) / 97), 4, { fill: 1, step }));
    s.tag([x + 60, 266], says, { bold: true, step });
    if (o.heat && i === 0) for (const dx of [30, 90]) {
      const [a, b]: [P, P] = [[x + dx, 330], [x + dx, 284]];
      if (o.heat === "in") s.arrow(a, b, undefined, { ink: 1, step: 2 });
      else s.arrow(b, a, undefined, { ink: 1, step: 2 });
    }
    if (o.heat && i === 0) s.tag([x + 60, 308], "Q", { step: 2 });
  });
  return s.done(`Gas in a cylinder with a piston: ${states.map((x) => x[1]).join(", then ")}.${o.heat ? ` Heat goes ${o.heat}.` : ""}`);
}

/** Boxes of moving molecules; arrow length shows speed. molecules([{ n: 8, speed: 1, says: "300 K" }, { n: 8, speed: 2, says: "1200 K" }]) */
export function molecules(boxes: { n: number; speed: number; says?: string }[] = [{ n: 10, speed: 1 }]): FigurePicture {
  const s = sheet();
  const fast = Math.max(...boxes.map((b) => b.speed));
  boxes.forEach(({ n, speed, says }, i) => {
    const size = boxes.length > 2 ? 160 : 220;
    const x = 280 + (i - (boxes.length - 1) / 2) * (size + 30) - size / 2;
    s.add(box(x, 40, size, size));
    const side = Math.ceil(Math.sqrt(n));
    const cell = size / side;
    for (let j = 0; j < n; j++) {
      const p: P = [x + cell * ((j % side) + 0.5), 40 + cell * (Math.floor(j / side) + 0.5)];
      s.add(circle(p[0], p[1], 5, { fill: 0, step: i + 1 }));
      s.arrow(p, go(p, j * 137, Math.max(12, (speed / fast) * cell * 0.46)), undefined, { step: i + 1, ink: i % 2 });
    }
    if (says) s.tag([x + size / 2, 40 + size + 24], says, { bold: true, step: i + 1 });
  });
  return s.done(`Molecules moving every way in ${boxes.length > 1 ? "boxes" : "a box"}; longer arrows mean faster. ${boxes.map((b) => b.says).filter(Boolean).join(", ")}`);
}

/** How a leg of a p-V path goes: "T" isothermal, "Q" adiabatic, "P" isobaric, "V" isochoric, "line" straight. */
type Leg = "T" | "Q" | "P" | "V" | "line";
type State = [V: number, P: number | null, says: string];
const GAMMA = 5 / 3;
/** The points of one leg; a curve is p·Vⁿ = constant through both ends. */
function legPath(a: P, b: P, kind: Leg): P[] {
  if (kind !== "T" && kind !== "Q") return [a, b];
  const n = Math.log(a[1] / b[1]) / Math.log(b[0] / a[0]);
  return path(32, (t) => {
    const v = a[0] + (b[0] - a[0]) * t;
    return [v, a[1] * (a[0] / v) ** n];
  });
}
function axesPV(s: Sheet, most: P, wide = 380) {
  s.arrow([90, 280], [540, 280], "V");
  s.arrow([90, 280], [90, 30], "p");
  return ([v, p]: P): P => [90 + (v / most[0]) * wide, 280 - (p / most[1]) * 210];
}

/**
 * A p-V diagram: states [V, p, name] joined by legs in order (as many legs as states closes the cycle).
 * Give p as null to let an isothermal or adiabatic leg find it. `shade`: words inside the cycle; `under`: shade the area below, with words.
 * pv([[1, 1, "A"], [1, 3, "B"], [3, 3, "C"], [3, 1, "D"]], ["V", "P", "V", "P"], { shade: "W" })
 */
export function pv(states: State[], legs: Leg[], o: { shade?: string; under?: string; gamma?: number } = {}): FigurePicture {
  const s = sheet();
  const pts: P[] = [[states[0][0], states[0][1]!]];
  for (let i = 1; i < states.length; i++) {
    const [v, p] = states[i];
    const [v0, p0] = pts[i - 1];
    const kind = legs[i - 1];
    pts.push([v, p ?? (kind === "T" ? (p0 * v0) / v : kind === "Q" ? p0 * (v0 / v) ** (o.gamma ?? GAMMA) : p0)]);
  }
  const to = axesPV(s, [Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))]);
  const runs = legs.map((kind, i) => legPath(pts[i], pts[(i + 1) % pts.length], kind).map(to));
  if (o.shade !== undefined) s.add({ type: "poly", at: runs.flatMap((r) => r.slice(0, -1)), fill: 0, step: legs.length + 1 });
  if (o.under !== undefined) s.add({ type: "poly", at: [...runs.flat(), [runs.flat().slice(-1)[0][0], 280], [runs[0][0][0], 280]], fill: 0, step: legs.length + 1 });
  runs.forEach((r, i) => {
    s.run(r, { ink: i % 2, step: i + 1 });
    const m = r.length > 2 ? Math.floor(r.length / 2) : 0;
    const [a, b] = r.length > 2 ? [r[m - 1], r[m + 1]] : [r[0], r[1]];
    if (span(a, b) > 2) s.head(go(r.length > 2 ? r[m] : mid(a, b), bearing(a, b), 7), bearing(a, b), { step: i + 1, ink: i % 2 });
  });
  const centre = pts.map(to).reduce((sum, p): P => [sum[0] + p[0] / pts.length, sum[1] + p[1] / pts.length], [0, 0]);
  pts.map(to).forEach((p, i) => {
    s.add(circle(p[0], p[1], 5, { fill: 0, step: Math.max(1, i) }));
    const out = pts.length > 2 ? bearing(centre, p) : i ? 20 : 100;
    s.tag(go(p, out, 24), states[i][2], { bold: true, step: Math.max(1, i) });
  });
  if (o.shade) s.tag(centre, o.shade, { bold: true, step: legs.length + 1 });
  if (o.under) {
    const all = runs.flat();
    s.tag([(all[0][0] + all[all.length - 1][0]) / 2, 250], o.under, { bold: true, step: legs.length + 1 });
  }
  const names: Record<Leg, string> = { T: "isothermal", Q: "adiabatic", P: "at constant pressure", V: "at constant volume", line: "straight" };
  return s.done(`A p-V diagram: ${legs.map((k, i) => `${states[i][2]} to ${states[(i + 1) % states.length][2]} ${names[k]}`).join(", ")}.${o.shade ? ` The work, ${o.shade}, is shaded.` : ""}`);
}

/** The same gas from one state to volume V1 in different ways, for comparing work. pvFrom(1, 8, 3, ["P", "T", "Q"]) */
export function pvFrom(V0: number, P0: number, V1: number, kinds: ("P" | "T" | "Q")[], gamma = GAMMA): FigurePicture {
  const s = sheet();
  const end = (k: string): P => [V1, k === "P" ? P0 : P0 * (V0 / V1) ** (k === "T" ? 1 : gamma)];
  const to = axesPV(s, [Math.max(V0, V1), Math.max(P0, ...kinds.map((k) => end(k)[1]))], 290);
  const names = { P: "isobaric", T: "isothermal", Q: "adiabatic" };
  kinds.forEach((k, i) => {
    const r = legPath([V0, P0], end(k), k).map(to);
    s.run(r, { ink: i % 2, step: i + 1, dashed: i === 2 });
    const tip = to(end(k));
    s.tag([tip[0] + (V1 > V0 ? 20 : -20) + (V1 > V0 ? 1 : -1) * names[k].length * 6.5, tip[1]], names[k], { step: i + 1 });
  });
  const a = to([V0, P0]);
  s.add(circle(a[0], a[1], 5, { fill: 0 }));
  s.seg(to(end(kinds[0])), [to([V1, 0])[0], 280], { dashed: true });
  s.tag([a[0], 302], "V₁");
  s.seg(a, [a[0], 280], { dashed: true });
  s.tag([to([V1, 0])[0], 302], "V₂");
  return s.done(`One gas taken from volume ${V0} to ${V1} in these ways: ${kinds.map((k) => names[k]).join(", ")}.`);
}

/**
 * Energy flow of a heat engine or a refrigerator; the widths are to scale (W = qh − qc).
 * engine("engine", { qh: 100, qc: 60, hot: "500 K", cold: "300 K", says: ["Q₁", "Q₂", "W"] })
 */
export function engine(kind: "engine" | "fridge", o: { qh: number; qc: number; hot?: string; cold?: string; says?: [qh: string, qc: string, w: string] }): FigurePicture {
  const s = sheet();
  const W = o.qh - o.qc;
  const k = 90 / o.qh;
  const [h, c, w] = [o.qh, o.qc, W].map((v) => Math.max(8, v * k));
  const [qh, qc, work] = o.says ?? [`Q₁ = ${o.qh}`, `Q₂ = ${o.qc}`, `W = ${round(W)}`];
  const name = (t: string | undefined, word: string) => (t ? `${word} ${t}` : word);
  s.add(box(130, 10, 220, 46, { fill: 1 }), box(130, 324, 220, 46, { fill: 0 }), circle(240, 190, 55, { fill: 2 }));
  s.tag([240, 33], name(o.hot, "hot"), { bold: true });
  s.tag([240, 347], name(o.cold, "cold"), { bold: true });
  s.tag([240, 190], kind === "engine" ? "engine" : "fridge");
  /** A thick flow from one end to the other. */
  const flow = (a: P, b: P, wide: number, step: number, fill: number) => {
    const deg = bearing(a, b);
    const neck = go(b, deg + 180, 20);
    const side = (p: P, way: number, far: number) => go(p, deg + way * 90, far);
    s.add({ type: "poly", at: [side(a, 1, wide / 2), side(neck, 1, wide / 2), side(neck, 1, wide / 2 + 9), b, side(neck, -1, wide / 2 + 9), side(neck, -1, wide / 2), side(a, -1, wide / 2)], fill, step, ink: 0 });
  };
  const down = kind === "engine";
  if (down) {
    flow([240, 60], [240, 132], h, 1, 1);
    flow([240, 248], [240, 320], c, 2, 0);
    flow([298, 190], [430, 190], w, 3, 2);
  } else {
    flow([240, 320], [240, 248], c, 1, 0);
    flow([430, 190], [298, 190], w, 2, 2);
    flow([240, 132], [240, 60], h, 3, 1);
  }
  s.tag([322 + qh.length * 6, 96], qh, { step: down ? 1 : 3 });
  s.tag([322 + qc.length * 6, 284], qc, { step: down ? 2 : 1 });
  s.tag([440, 150 - w / 4], work, { step: down ? 3 : 2 });
  return s.done(`A ${down ? "heat engine" : "refrigerator"}: ${down ? `${qh} comes from the hot body, ${work} comes out as work, ${qc} goes to the cold body` : `${qc} is taken from the cold body, ${work} is done on it, ${qh} goes to the hot body`}.`);
}
