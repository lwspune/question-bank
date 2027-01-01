/**
 * Class slide pictures for electricity, magnetism and modern physics. Worked out
 * from numbers; every label finds its own clear place (off the lines, off other
 * labels, inside the picture). Labels are short: about 12 letters at most.
 * Ink: blue is the thing given, orange is the thing asked.
 */
import { figure } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Pt = [number, number];
type Look = { step?: number; ink?: number; fill?: number; dashed?: boolean };
/** Degrees anticlockwise from the x axis, on the screen's downward y. */
const dir = (deg: number): Pt => [Math.cos((deg * Math.PI) / 180), -Math.sin((deg * Math.PI) / 180)];
const add = (a: Pt, b: Pt, k = 1): Pt => [a[0] + b[0] * k, a[1] + b[1] * k];
const angleOf = (v: Pt) => (Math.atan2(-v[1], v[0]) * 180) / Math.PI;
const SUB = "₀₁₂₃₄₅₆₇₈₉";

/* ---------- the sheet of paper: shapes now, labels placed at the end ---------- */
type Box = { x: number; y: number; w: number };
type Tag = { at: Pt; text: string; toward: number; step?: number; bold?: boolean; gap: number };

function board() {
  const shapes: Shape[] = [];
  const segs: [Pt, Pt][] = [];
  const tags: Tag[] = [];
  const fixed: (Tag & { side?: "start" | "middle" | "end" })[] = [];
  const walk = (at: Pt[]) => at.slice(1).forEach((p, i) => segs.push([at[i], p]));
  const b = {
    line(at: Pt[], look: Look = {}) {
      shapes.push({ type: "line", at, ...look });
      walk(at);
    },
    poly(at: Pt[], look: Look = {}) {
      shapes.push({ type: "poly", at, ...look });
      walk([...at, at[0]]);
    },
    circle(x: number, y: number, r: number, look: Look = {}) {
      shapes.push({ type: "circle", x, y, r, ...look });
      walk(Array.from({ length: 25 }, (_, i) => add([x, y], dir(i * 15), r)));
    },
    /** A solid arrow head with its tip at `tip`, pointing `deg`. */
    head(tip: Pt, deg: number, look: Look = {}, size = 12) {
      const back = add(tip, dir(deg), -size);
      const side = dir(deg + 90);
      b.poly([tip, add(back, side, size * 0.45), add(back, side, -size * 0.45)], { fill: look.ink === 1 ? 1 : look.ink === 0 ? 0 : 2, ink: look.ink, step: look.step });
    },
    arrow(from: Pt, to: Pt, look: Look = {}) {
      const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
      if (len < 1) return;
      const deg = angleOf([to[0] - from[0], to[1] - from[1]]);
      const size = Math.min(13, Math.max(6, len * 0.5));
      b.line([from, add(to, dir(deg), -size * 0.8)], look);
      b.head(to, deg, look, size);
    },
    /** An arrow head half way along a curve. */
    along(at: Pt[], look: Look = {}, where = 0.5) {
      const i = Math.max(1, Math.min(at.length - 1, Math.round(at.length * where)));
      const a = at[i - 1];
      const deg = angleOf([at[i][0] - a[0], at[i][1] - a[1]]);
      b.head(add(at[i], dir(deg), 6), deg, look, 11);
    },
    curve(at: Pt[], look: Look = {}, where?: number) {
      b.line(at, look);
      if (where !== undefined) b.along(at, look, where);
    },
    /** A label near `at`, on the side `toward` (degrees) if that side is clear. */
    tag(at: Pt, text: string | undefined, toward = 90, step?: number, bold = false, gap = 8) {
      if (text) tags.push({ at, text, toward, step, bold, gap });
    },
    /** A label exactly here. */
    word(x: number, y: number, text: string | undefined, o: { side?: "start" | "middle" | "end"; step?: number; bold?: boolean } = {}) {
      if (text) fixed.push({ at: [x, y], text, toward: 0, gap: 0, ...o });
    },
    finish(alt: string): FigurePicture {
      const taken: Box[] = [];
      const words: Shape[] = [];
      const ys = segs.flatMap(([a, c]) => [a[1], c[1]]).concat(fixed.map((f) => f.at[1]));
      const [top, foot] = [Math.min(...ys) - 44, Math.max(...ys) + 44];
      const clear = (x: number, y: number, w: number) =>
        x - w / 2 >= 0 && x + w / 2 <= 560 && y >= top && y <= foot &&
        !taken.some((o) => Math.abs(o.y - y) < 23 && Math.abs(o.x - x) < (o.w + w) / 2 + 2) &&
        !segs.some(([a, c]) => crosses(a, c, x - w / 2 - 2, x + w / 2 + 2, y - 11, y + 11));
      for (const f of fixed) {
        const w = f.text.length * 12.5;
        const x = f.side === "start" ? f.at[0] + w / 2 : f.side === "end" ? f.at[0] - w / 2 : f.at[0];
        taken.push({ x, y: f.at[1], w });
        words.push({ type: "words", x: f.at[0], y: f.at[1], text: f.text, side: f.side, bold: f.bold, step: f.step });
      }
      for (const t of tags) {
        const w = t.text.length * 12.5;
        let found: Pt | undefined;
        search: for (const gap of [t.gap, t.gap + 10, t.gap + 22, t.gap + 36, t.gap + 54, t.gap + 76, t.gap + 104]) {
          for (const turn of [0, 30, -30, 60, -60, 90, -90, 125, -125, 160, -160, 180]) {
            const d = dir(t.toward + turn);
            const reach = gap + Math.min(Math.abs(d[0]) < 1e-6 ? 1e9 : w / 2 / Math.abs(d[0]), Math.abs(d[1]) < 1e-6 ? 1e9 : 11 / Math.abs(d[1]));
            const [x, y] = add(t.at, d, reach);
            const inX = Math.min(Math.max(x, w / 2 + 1), 559 - w / 2);
            if (Math.abs(inX - x) < 30 && clear(inX, y, w)) {
              found = [inX, y];
              break search;
            }
          }
        }
        const [x, y] = found ?? [Math.min(Math.max(t.at[0], w / 2 + 1), 559 - w / 2), t.at[1]];
        taken.push({ x, y, w });
        words.push({ type: "words", x, y, text: t.text, bold: t.bold, step: t.step });
      }
      // Fit the height to what was drawn.
      const all = segs.flatMap(([a, c]) => [a[1], c[1]]);
      const wy = words.map((s) => (s.type === "words" ? s.y : 0));
      const up = Math.min(...all.map((y) => y - 6), ...wy.map((y) => y - 14));
      const down = Math.max(...all.map((y) => y + 6), ...wy.map((y) => y + 14));
      const r = (n: number) => Math.round(n * 10) / 10;
      const moved = [...shapes, ...words].map((s): Shape => {
        if (s.type === "line" || s.type === "poly") return { ...s, at: s.at.map(([x, y]) => [r(x), r(y - up)] as Pt) };
        return { ...s, x: r(s.x), y: r(s.y - up) };
      });
      return figure(alt, Math.ceil(down - up), moved);
    },
  };
  return b;
}
type Board = ReturnType<typeof board>;

/** Does the segment pass through the rectangle? */
function crosses([ax, ay]: Pt, [bx, by]: Pt, x0: number, x1: number, y0: number, y1: number): boolean {
  let [lo, hi] = [0, 1];
  for (const [p, q] of [[ax - bx, ax - x0], [bx - ax, x1 - ax], [ay - by, ay - y0], [by - ay, y1 - ay]]) {
    if (p === 0) {
      if (q < 0) return false;
    } else if (p < 0) lo = Math.max(lo, q / p);
    else hi = Math.min(hi, q / p);
  }
  return lo <= hi;
}

const ball = (b: Board, at: Pt, q: number, r = 15, step?: number) => {
  b.circle(at[0], at[1], r, { fill: q > 0 ? 1 : q < 0 ? 0 : 2, step });
  const [x, y] = at;
  // The sign is drawn, not written, so it never counts as a label.
  if (q !== 0) b.line([[x - 7, y], [x + 7, y]], { step });
  if (q > 0) b.line([[x, y - 7], [x, y + 7]], { step });
};
/** A dot in a circle (out of the page) or a cross in a circle (into it). */
const page = (b: Board, [x, y]: Pt, out: boolean, r = 14, look: Look = {}) => {
  b.circle(x, y, r, { ink: look.ink, step: look.step });
  if (out) b.circle(x, y, 3, { fill: 2, step: look.step });
  else for (const k of [1, -1]) b.line([[x - r * 0.6, y - r * 0.6 * k], [x + r * 0.6, y + r * 0.6 * k]], { step: look.step });
};
/** Small crosses or dots filling a region: a field into or out of the page. */
const region = (b: Board, x0: number, x1: number, y0: number, y1: number, out: boolean, skip: (x: number, y: number) => boolean = () => false, gap = 52) => {
  for (let x = x0; x <= x1 + 1; x += gap)
    for (let y = y0; y <= y1 + 1; y += gap) {
      if (skip(x, y)) continue;
      if (out) b.circle(x, y, 2.5, { fill: 2 });
      else for (const k of [1, -1]) b.line([[x - 5, y - 5 * k], [x + 5, y + 5 * k]]);
    }
};

/* ---------- charges and fields ---------- */
export type Charge = [x: number, y: number, q: number, says?: string];

/**
 * Point charges placed to scale (y upward, any units) with the force on charge number `on`, or the field at
 * the point `on`: one arrow from each charge (length as q/r²) and the resultant in orange.
 * `arrows`: names of the single arrows and of the resultant. `join`: dashed sides [i, j, length], -1 is the point.
 * charges([[0,0,1,"+q"],[2,0,1,"+q"]], [1,1.7], { arrows: ["E₁","E₂","E"], join: [[0,1,"a"]] })
 */
export function charges(list: Charge[], on: number | [number, number], o: { arrows?: string[]; join?: [number, number, string?][]; point?: string } = {}): FigurePicture {
  const force = typeof on === "number";
  const p: [number, number] = force ? [list[on][0], list[on][1]] : on;
  const pts = [...list.map(([x, y]) => [x, y]), p];
  const span = (i: number) => [Math.min(...pts.map((q) => q[i])), Math.max(...pts.map((q) => q[i]))];
  const [[x0, x1], [y0, y1]] = [span(0), span(1)];
  const k = Math.min(300 / (x1 - x0 || 1e-9), 190 / (y1 - y0 || 1e-9));
  const at = ([x, y]: number[]): Pt => [280 + (x - (x0 + x1) / 2) * k, 200 - (y - (y0 + y1) / 2) * k];
  const others = list.map((c, i) => ({ c, i })).filter(({ i }) => i !== on);
  const vectors = others.map(({ c: [x, y, q] }) => {
    const [dx, dy] = [p[0] - x, p[1] - y];
    const d = Math.hypot(dx, dy);
    if (d === 0) throw new Error("The point sits on a charge");
    const s = (q * (force ? list[on as number][2] : 1)) / d ** 3;
    return [s * dx, s * dy];
  });
  const net = vectors.reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
  const size = (v: number[]) => Math.hypot(v[0], v[1]);
  const most = Math.max(...vectors.map(size), size(net));
  const px = (v: number[]): Pt => [(v[0] / most) * 110, (-v[1] / most) * 110];
  const b = board();
  const letter = force ? "F" : "E";
  const names = o.arrows ?? [...vectors.map((_, i) => (vectors.length > 1 ? `${letter}${SUB[i + 1]}` : letter)), letter];
  const here = at(p);
  (o.join ?? []).forEach(([i, j, says]) => {
    const [a, c] = [i, j].map((n) => (n < 0 ? here : at([list[n][0], list[n][1]])));
    const len = Math.hypot(c[0] - a[0], c[1] - a[1]);
    const u: Pt = [(c[0] - a[0]) / len, (c[1] - a[1]) / len];
    b.line([add(a, u, 18), add(c, u, -18)], { dashed: true });
    const mid: Pt = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
    b.tag(mid, says, angleOf([mid[0] - 280, mid[1] - 200]));
  });
  list.forEach(([x, y, q, says]) => {
    const c = at([x, y]);
    ball(b, c, q);
    b.tag(c, says, angleOf([c[0] - here[0] || 0.01, c[1] - here[1] || 0.01]), undefined, false, 20);
  });
  if (!force) {
    b.circle(here[0], here[1], 4, { fill: 2 });
    b.tag(here, o.point ?? "P", -90);
  }
  // Arrows along one line are moved apart, so each can be seen.
  const used: number[] = [];
  const place = (v: number[], says: string | undefined, look: Look) => {
    if (size(v) < most * 1e-6) return;
    const d = px(v);
    const deg = angleOf(d);
    const line = ((deg % 180) + 180) % 180;
    const same = used.filter((u) => Math.min(Math.abs(u - line), 180 - Math.abs(u - line)) < 8).length;
    used.push(line);
    const shift = same === 0 ? 0 : (same % 2 ? 1 : -1) * Math.ceil(same / 2) * 18;
    const from = add(add(here, dir(line + 90), shift), dir(deg), force ? 17 : 5);
    const to = add(from, d);
    b.arrow(from, to, look);
    b.tag(to, says, deg, look.step, look.ink === 1);
  };
  vectors.forEach((v, i) => place(v, names[i], { step: i + 1, ink: 0 }));
  if (vectors.length > 1) place(net, names[vectors.length] ?? letter, { step: vectors.length + 1, ink: 1 });
  const zero = size(net) < most * 1e-6;
  return b.finish(
    `Point charges to scale, with ${force ? "the forces on one charge" : "the fields at a point"}: ${list.map((c) => c[3] ?? c[2]).join(", ")}. ${zero ? "The resultant is zero." : `The resultant points at ${Math.round((angleOf(px(net)) + 360) % 360)} degrees.`}`,
  );
}

/** Lines followed from each charge, through the field of all of them. Returns screen points. */
function traced(cs: { x: number; y: number; q: number }[], { r = 18, box = [20, 540, 10, 310], per = 12 } = {}): Pt[][] {
  const start = cs.some((c) => c.q > 0) ? 1 : -1;
  const most = Math.max(...cs.map((c) => Math.abs(c.q)));
  const out: Pt[][] = [];
  const from = (sign: number, skipTouching: boolean) => {
    for (const c of cs.filter((c) => Math.sign(c.q) === sign)) {
      const n = Math.max(4, Math.round((per * Math.abs(c.q)) / most));
      const other = cs.find((d) => d !== c);
      const base = other ? angleOf([other.x - c.x, other.y - c.y]) : 0;
      for (let i = 0; i < n; i++) {
        let p = add([c.x, c.y], dir(base + ((i + 0.5) * 360) / n), r);
        const path = [p];
        let hit = false;
        for (let s = 0; s < 400; s++) {
          let [ex, ey] = [0, 0];
          for (const d of cs) {
            const [dx, dy] = [p[0] - d.x, p[1] - d.y];
            const m = Math.hypot(dx, dy) ** 3;
            ex += (d.q * dx) / m;
            ey += (d.q * dy) / m;
          }
          const m = Math.hypot(ex, ey);
          if (m < 1e-12) break;
          p = [p[0] + (sign * 4 * ex) / m, p[1] + (sign * 4 * ey) / m];
          if (p[0] < box[0] || p[0] > box[1] || p[1] < box[2] || p[1] > box[3]) break;
          path.push(p);
          if (cs.some((d) => Math.sign(d.q) !== sign && Math.hypot(p[0] - d.x, p[1] - d.y) < r)) {
            hit = true;
            break;
          }
        }
        // The other end already drew the lines that join the two.
        if (path.length > 2 && !(skipTouching && hit)) out.push(sign > 0 ? path : path.reverse());
      }
    }
  };
  from(start, false);
  if (cs.some((c) => Math.sign(c.q) === -start)) from(-start, true);
  return out;
}

/**
 * Field lines of one charge, or of two (the sizes of q set the number of lines). Arrows leave + and enter −.
 * Like charges get the neutral point N. fieldLines([1], ["+q"])  fieldLines([1,-1], ["+q","−q"])  fieldLines([4,1], ["+4q","+q"])
 */
export function fieldLines(q: [number] | [number, number], says: string[] = [], o: { neutral?: string } = {}): FigurePicture {
  const b = board();
  const cs = q.length === 1 ? [{ x: 280, y: 150, q: q[0] }] : [{ x: 180, y: 150, q: q[0] }, { x: 380, y: 150, q: q[1]! }];
  const box = q.length === 1 ? [150, 410, 30, 270] : [40, 520, 20, 280];
  traced(cs, { box, per: q.length === 1 ? 10 : 12 }).forEach((path) => b.curve(path, { step: 2, ink: 0 }, path.length > 14 ? (cs[0].q > 0 ? 0.45 : 0.55) : 0.6));
  cs.forEach((c) => ball(b, [c.x, c.y], c.q, 18, 1));
  cs.forEach((c, i) => b.tag([c.x, c.y], says[i], q.length === 1 ? 45 : -90, 1, true, 22));
  let neutral = "";
  if (q.length === 2 && q[0] * q[1]! > 0) {
    const a = Math.sqrt(Math.abs(q[0]));
    const x = 180 + (200 * a) / (a + Math.sqrt(Math.abs(q[1]!)));
    b.circle(x, 150, 5, { fill: 1, ink: 1, step: 3 });
    b.tag([x, 150], o.neutral ?? "N", -90, 3, true);
    neutral = " There is a neutral point between them, nearer the smaller charge.";
  }
  return b.finish(`Field lines of ${q.length === 1 ? `a ${q[0] > 0 ? "positive" : "negative"} charge` : `two ${q[0] * q[1]! > 0 ? "like" : "unlike"} charges`}.${neutral}`);
}

/**
 * A dipole at `angle` degrees to a uniform field (0 = along the field): the two forces, the moment and θ.
 * kind "magnet" draws a bar magnet (N, S, m); "electric" a pair of charges.
 * dipoleInField(30)   dipoleInField(60, { kind: "magnet", field: "B", moment: "m" })
 */
export function dipoleInField(angle: number, o: { kind?: "electric" | "magnet"; field?: string; moment?: string; force?: [string, string]; theta?: string } = {}): FigurePicture {
  const magnet = o.kind === "magnet";
  const b = board();
  const c: Pt = [260, 150];
  const u = dir(angle);
  const [head, tail] = [add(c, u, 85), add(c, u, -85)];
  for (const y of [25, 275]) b.arrow([40, y], [500, y], {});
  b.tag([500, 25], o.field ?? (magnet ? "B" : "E"), -90, undefined, true);
  b.line([[c[0], c[1]], [430, c[1]]], { dashed: true, step: 2 });
  if (magnet) {
    const s = dir(angle + 90);
    b.poly([add(c, s, 14), add(head, s, 14), add(head, s, -14), add(c, s, -14)], { fill: 1, step: 1 });
    b.poly([add(tail, s, 14), add(c, s, 14), add(c, s, -14), add(tail, s, -14)], { fill: 0, step: 1 });
    b.word(...add(c, u, 60), "N", { step: 1, bold: true });
    b.word(...add(c, u, -60), "S", { step: 1, bold: true });
  } else {
    b.line([tail, head], { step: 1 });
    ball(b, head, 1, 15, 1);
    ball(b, tail, -1, 15, 1);
    b.tag(head, "+q", angle + 90, 1, false, 18);
    b.tag(tail, "−q", angle - 90, 1, false, 18);
  }
  b.arrow(add(c, dir(angle + 90), magnet ? 28 : 20), add(add(c, dir(angle + 90), magnet ? 28 : 20), u, 55), { step: 2, ink: 0 });
  b.tag(add(add(c, dir(angle + 90), magnet ? 28 : 20), u, 30), o.moment ?? (magnet ? "m" : "p"), angle + 90, 2, true);
  const push = magnet ? ["mB", "mB"] : ["qE", "qE"];
  const names = o.force ?? (push as [string, string]);
  const from = [add(head, [magnet ? 2 : 17, 0]), add(tail, [magnet ? -2 : -17, 0])];
  if (!magnet) {
    b.arrow(from[0], add(from[0], [80, 0]), { step: 3, ink: 1 });
    b.arrow(from[1], add(from[1], [-80, 0]), { step: 3, ink: 1 });
    b.tag(add(from[0], [80, 0]), names[0], 0, 3, true);
    b.tag(add(from[1], [-80, 0]), names[1], 180, 3, true);
  }
  const wrapped = ((angle % 360) + 540) % 360 - 180;
  if (Math.abs(wrapped) > 8) {
    const arc = Array.from({ length: 17 }, (_, i) => add(c, dir((wrapped * i) / 16), 46));
    b.line(arc, { step: 2 });
    b.tag(add(c, dir(wrapped / 2), 46), o.theta ?? "θ", wrapped / 2, 2, true);
  }
  return b.finish(`A ${magnet ? "bar magnet" : "dipole"} at ${angle} degrees to a uniform field. ${magnet ? "The field turns it" : "Equal and opposite forces make a couple that turns it"} towards the field.`);
}

/**
 * Field of a dipole at an axial point A and an equatorial point Q, the same distance from the centre:
 * axial is twice as long and along p, equatorial is against p. dipolePoints(["E axial","E equator"])
 */
export function dipolePoints(says: [string, string] = ["2E", "E"]): FigurePicture {
  const b = board();
  const c: Pt = [200, 200];
  b.line([[150, 200], [250, 200]], { step: 1 });
  ball(b, [150, 200], -1, 13, 1);
  ball(b, [250, 200], 1, 13, 1);
  b.tag([150, 200], "−q", -90, 1, false, 18);
  b.tag([250, 200], "+q", -90, 1, false, 18);
  b.line([[265, 200], [380, 200]], { dashed: true, step: 2 });
  b.line([[200, 190], [200, 60]], { dashed: true, step: 3 });
  for (const p of [[380, 200], [200, 60]] as Pt[]) b.circle(p[0], p[1], 4, { fill: 2, step: 2 });
  b.tag([380, 200], "A", -90, 2, true);
  b.tag([200, 60], "Q", 0, 3, true);
  b.tag([315, 200], "r", 90, 2);
  b.tag([c[0], 130], "r", 180, 3);
  b.arrow([386, 200], [486, 200], { ink: 1, step: 2 });
  b.tag([456, 200], says[0], 90, 2, true);
  b.arrow([194, 60], [144, 60], { ink: 0, step: 3 });
  b.tag([144, 60], says[1], 180, 3, true);
  return b.finish(`A dipole with the field at an axial point, ${says[0]}, along the moment, and at an equatorial point, ${says[1]}, opposite to it.`);
}

/* ---------- graphs ---------- */
type Curve = { at: [number, number][]; ink?: number; dashed?: boolean; says?: string; toward?: number };
/** Axes with their names; curves in data units inside [x0, x1] × [y0, y1]. Returns the way from data to screen. */
function axes(b: Board, [left, top, w, h]: number[], [x0, x1, y0, y1]: number[], names: [string, string]) {
  const at = (x: number, y: number): Pt => [left + ((x - x0) / (x1 - x0)) * w, top + h - ((y - y0) / (y1 - y0)) * h];
  const zero = at(Math.max(x0, 0), Math.max(y0, 0));
  b.arrow([left, zero[1]], [left + w + 14, zero[1]]);
  b.arrow([zero[0], top + h], [zero[0], top - 14]);
  b.tag([left + w + 14, zero[1]], names[0], 0, undefined, true);
  b.tag([zero[0], top - 14], names[1], 90, undefined, true);
  const draw = (c: Curve, step?: number) => {
    const pts = c.at.map(([x, y]) => at(x, Math.min(y, y1)));
    b.line(pts, { ink: c.dashed ? undefined : c.ink, dashed: c.dashed, step });
    b.tag(pts[pts.length - 1], c.says, c.toward ?? 45, step, true);
  };
  return { at, draw };
}
const sample = (a: number, b: number, f: (x: number) => number, n = 40): [number, number][] => Array.from({ length: n + 1 }, (_, i) => { const x = a + ((b - a) * i) / n; return [x, f(x)]; });

/**
 * A charged body (left) with its field arrows, and the graph of E (or V) against distance r (right).
 * "shell" (also a conducting sphere): E = 0 inside; "solid": E ∝ r inside; "sheet": constant; "wire": ∝ 1/r.
 * charged("shell")   charged("solid", { size: "R" })   charged("shell", { show: "V" })
 */
export function charged(body: "shell" | "solid" | "sheet" | "wire", o: { show?: "E" | "V"; size?: string } = {}): FigurePicture {
  const b = board();
  const show = o.show ?? "E";
  const round = body === "shell" || body === "solid";
  if (show === "V" && !round) throw new Error("V is drawn for spheres only");
  const c: Pt = [110, 140];
  if (round) {
    b.circle(c[0], c[1], 48, { fill: body === "solid" ? 1 : undefined, ink: 1, step: 1 });
    for (let i = 0; i < 8; i++) b.arrow(add(c, dir(i * 45), 54), add(c, dir(i * 45), 96), { ink: 0, step: 2 });
    b.tag(c, "+", -90, 1, true, 4);
    b.line([c, add(c, dir(45), 48)], { step: 1 });
    b.tag(add(c, dir(45), 24), o.size ?? "R", 150, 1);
  } else if (body === "sheet") {
    b.poly([[104, 40], [116, 40], [116, 240], [104, 240]], { fill: 1, step: 1 });
    for (const y of [65, 115, 165, 215]) {
      b.arrow([122, y], [192, y], { ink: 0, step: 2 });
      b.arrow([98, y], [28, y], { ink: 0, step: 2 });
    }
  } else {
    b.poly([[104, 40], [116, 40], [116, 240], [104, 240]], { fill: 1, step: 1 });
    for (const y of [80, 140, 200]) for (const s of [1, -1]) b.arrow([110 + 12 * s, y], [110 + 85 * s, y], { ink: 0, step: 2 });
  }
  const g = axes(b, [300, 55, 200, 170], [0, 4, 0, 1.25], ["r", show]);
  if (body === "sheet") g.draw({ at: [[0, 0.7], [4, 0.7]], ink: 0 }, 3);
  else if (body === "wire") g.draw({ at: sample(0.4, 4, (r) => 0.45 / r), ink: 0 }, 3);
  else {
    if (show === "V") g.draw({ at: [[0, 1], [1, 1], ...sample(1, 4, (r) => 1 / r)], ink: 0 }, 3);
    else {
      if (body === "solid") g.draw({ at: [[0, 0], [1, 1]], ink: 0 }, 3);
      else g.draw({ at: [[0, 0], [1, 0]], ink: 0 }, 3);
      g.draw({ at: sample(1, 4, (r) => 1 / r ** 2), ink: 0 }, 3);
      if (body === "shell") b.line([g.at(1, 0), g.at(1, 1)], { dashed: true, step: 3 });
    }
    if (show === "V" || body === "solid") b.line([g.at(1, 0), g.at(1, 1)], { dashed: true, step: 3 });
    b.tag(g.at(1, 0), o.size ?? "R", -90, 3);
    b.tag(g.at(2, show === "V" ? 0.5 : 0.25), show === "V" ? "∝ 1/r" : "∝ 1/r²", 45, 3);
  }
  if (body === "wire") b.tag(g.at(1.4, 0.32), "∝ 1/r", 45, 3);
  if (body === "sheet") b.tag(g.at(2, 0.7), "same at all r", 90, 3);
  const what = { shell: "a hollow charged sphere: zero inside, falling outside", solid: "a solid charged sphere: rising to the surface, then falling", sheet: "a large charged sheet: the same at every distance", wire: "a long charged wire: falling as one over r" }[body];
  return b.finish(show === "V" ? "Potential of a charged sphere: constant inside, then falling as one over r." : `Field of ${what}.`);
}

/**
 * Equipotential surfaces (dashed) with field lines (blue), at equal steps of potential.
 * "point": circles, closer near the charge. "uniform": equally spaced planes. "dipole".
 * equipotentials("point", ["30 V","20 V","10 V"])
 */
export function equipotentials(kind: "point" | "uniform" | "dipole", says: string[] = []): FigurePicture {
  const b = board();
  if (kind === "uniform") {
    for (const y of [70, 150, 230]) b.arrow([60, y], [500, y], { ink: 0, step: 1 });
    b.tag([500, 70], "E", 90, 1, true);
    [140, 240, 340, 440].forEach((x, i) => {
      b.line([[x, 40], [x, 260]], { dashed: true, step: 2 });
      b.tag([x, 260], says[i], -90, 2);
    });
  } else if (kind === "point") {
    const c: Pt = [280, 170];
    const radii = [40, 60, 120];
    for (let i = 0; i < 8; i++) b.arrow(add(c, dir(i * 45 + 22.5), 20), add(c, dir(i * 45 + 22.5), 145), { ink: 0, step: 1 });
    radii.forEach((r, i) => b.circle(c[0], c[1], r, { dashed: true, step: 2 }));
    says.slice(0, 3).forEach((text, i) => {
      const y = 170 + (i - 1) * 55;
      b.line([add(c, dir(30 - 30 * i), radii[i]), [452, y]], { step: 2 });
      b.word(458, y, text, { side: "start", bold: true, step: 2 });
    });
    ball(b, c, 1, 16);
  } else {
    const cs = [{ x: 200, y: 160, q: 1 }, { x: 360, y: 160, q: -1 }];
    traced(cs, { box: [60, 500, 30, 290], per: 8 }).forEach((p) => b.curve(p, { ink: 0, step: 1 }, 0.5));
    const v = (x: number, y: number) => cs.reduce((s, c) => s + c.q / Math.max(Math.hypot(x - c.x, y - c.y), 8), 0);
    // Rings round each charge where V has one value, and the straight line where it is zero.
    for (const c of cs) for (const r of [32, 58]) {
      const level = v(c.x - c.q * r, 160);
      const ring = Array.from({ length: 49 }, (_, i): Pt => {
        const d = dir(i * 7.5);
        let [lo, hi] = [2, 300];
        for (let n = 0; n < 30; n++) {
          const m = (lo + hi) / 2;
          const p = add([c.x, c.y], d, m);
          if (c.q * (v(p[0], p[1]) - level) > 0) lo = m; else hi = m;
        }
        return add([c.x, c.y], d, lo);
      });
      b.line(ring, { dashed: true, step: 2 });
    }
    b.line([[280, 30], [280, 290]], { dashed: true, step: 2 });
    b.tag([280, 290], says[0] ?? "V = 0", -90, 2);
    ball(b, [200, 160], 1);
    ball(b, [360, 160], -1);
  }
  return b.finish(`Equipotentials of ${kind === "uniform" ? "a uniform field: equally spaced planes" : kind === "point" ? "a point charge: circles, farther apart farther out" : "a dipole: the middle line is at zero"}, crossing the field lines at right angles.`);
}

/* ---------- capacitors ---------- */
/**
 * Parallel plates with charges and field. `slab`: a dielectric of constant k filling `fills` of the gap
 * (1 = all, 0.5 = half the gap) or, with `side: true`, of the plate length. Fewer field lines inside it.
 * capacitor({ gap: "d", area: "A" })   capacitor({ slab: { k: 3, fills: 0.5, says: "K = 3" } })
 */
export function capacitor(o: { gap?: string; area?: string; battery?: string; slab?: { k: number; fills?: number; side?: boolean; says?: string } } = {}): FigurePicture {
  const b = board();
  const [x0, x1, y0, y1] = [120, 440, 60, 220];
  const fills = Math.min(1, Math.max(0.1, o.slab?.fills ?? 1));
  const side = !!o.slab?.side;
  for (const [y, q] of [[y0, 1], [y1, -1]] as const) {
    b.poly([[x0, y - 7], [x1, y - 7], [x1, y + 7], [x0, y + 7]], { fill: q > 0 ? 1 : 0, step: 1 });
    for (let x = x0 + 24; x < x1; x += 45) {
      b.line([[x - 6, y - q * 20], [x + 6, y - q * 20]], { step: 1 });
      if (q > 0) b.line([[x, y - 26], [x, y - 14]], { step: 1 });
    }
  }
  const [sx1, sy0, sy1] = o.slab ? (side ? [x0 + (x1 - x0) * fills, y0 + 9, y1 - 9] : [x1, (y0 + y1) / 2 - ((y1 - y0 - 18) * fills) / 2, (y0 + y1) / 2 + ((y1 - y0 - 18) * fills) / 2]) : [x0, 0, 0];
  if (o.slab) b.poly([[x0, sy0], [sx1, sy0], [sx1, sy1], [x0, sy1]], { fill: 2, step: 3 });
  const n = 7;
  const inside = Math.max(1, Math.round(n / (o.slab?.k ?? 1)));
  for (let i = 0; i < n; i++) {
    const x = x0 + 30 + (i * (x1 - x0 - 60)) / (n - 1);
    const here = o.slab && !side;
    // A line ends on the slab's face unless it is one of those that go through.
    const through = !here || Math.floor(((i + 1) * inside) / n) > Math.floor((i * inside) / n);
    if (side && Math.abs(x - sx1) < 8) continue;
    if (side || through) b.arrow([x, y0 + 10], [x, y1 - 10], { ink: 0, step: 2 });
    else {
      if (sy0 - y0 > 18) b.arrow([x, y0 + 10], [x, sy0 - 1], { ink: 0, step: 2 });
      if (y1 - sy1 > 18) b.arrow([x, sy1 + 1], [x, y1 - 10], { ink: 0, step: 2 });
    }
  }
  if (o.slab) b.tag([x0, (sy0 + sy1) / 2], o.slab.says ?? `K = ${o.slab.k}`, 180, 3, true);
  if (o.gap) {
    b.line([[470, y0], [470, y1]], {});
    for (const y of [y0, y1]) b.line([[460, y], [480, y]], {});
    b.tag([470, (y0 + y1) / 2], o.gap, 0, undefined, true);
  }
  b.tag([x0, y0], o.area, 180, 1, true);
  if (o.battery) b.word(280, y1 + 44, o.battery, { bold: true });
  return b.finish(`A parallel plate capacitor: + charge on one plate, − on the other, a field between${o.slab ? `, and a dielectric slab of constant ${o.slab.k} with a weaker field inside` : ""}.`);
}

/**
 * Capacitors in series and parallel across a cell. Each item is one in series; an array inside it is a
 * parallel bank. capacitorNet(["2 µF","3 µF"], "10 V")  capacitorNet([["2 µF","3 µF"]])  capacitorNet(["6 µF", ["1 µF","2 µF"]])
 */
export function capacitorNet(items: (string | string[])[], source = "V"): FigurePicture {
  const b = board();
  const n = items.length;
  const slot = 440 / n;
  const y = 110;
  const rows = Math.max(...items.map((i) => (Array.isArray(i) ? i.length : 1)));
  const gap = 66;
  let prev = 40;
  items.forEach((item, k) => {
    const bank = Array.isArray(item) ? item : [item];
    const x = 60 + slot * (k + 0.5);
    const half = Math.min(slot / 2 - 8, Math.max(56, ...bank.map((t) => t.length * 6.5 + 8)));
    const ys = bank.map((_, i) => y + (i - (bank.length - 1) / 2) * gap);
    b.line([[prev, y], [x - half, y]], { step: 1 });
    prev = x + half;
    if (bank.length > 1) for (const e of [x - half, x + half]) b.line([[e, ys[0]], [e, ys[ys.length - 1]]], { step: 1 });
    bank.forEach((says, i) => {
      const yy = ys[i];
      b.line([[x - half, yy], [x - 7, yy]], { step: 1 });
      b.line([[x + 7, yy], [x + half, yy]], { step: 1 });
      for (const e of [x - 7, x + 7]) b.line([[e, yy - 18], [e, yy + 18]], { ink: 0, step: 2 });
      b.word(x, yy - 31, says, { step: 2, bold: true });
    });
  });
  const foot = y + ((rows - 1) / 2) * gap + 70;
  b.line([[prev, y], [520, y], [520, foot], [292, foot]], { step: 1 });
  b.line([[268, foot], [40, foot], [40, y]], { step: 1 });
  b.line([[268, foot - 22], [268, foot + 22]], { step: 1 });
  b.line([[292, foot - 11], [292, foot + 11]], { step: 1 });
  b.word(280, foot + 40, source, { step: 1, bold: true });
  return b.finish(`Capacitors across a cell: ${items.map((i) => (Array.isArray(i) ? `${i.join(" and ")} in parallel` : i)).join(", then ")}.`);
}

/* ---------- currents and their fields ---------- */
/** An arc from `a` to `c` degrees round (x, y), anticlockwise. */
const arcPts = (x: number, y: number, r: number, a: number, c: number, n = 48): Pt[] => Array.from({ length: n + 1 }, (_, i) => add([x, y], dir(a + ((c - a) * i) / n), r));

/**
 * A long straight wire seen end on, current `out` of the page or into it: circular field lines and the
 * field at points, length as 1/r (radii to scale). wireField("out", [[1,"B"],[2,"B/2"]])
 */
export function wireField(current: "out" | "in", points: [r: number, says?: string][] = [[1, "B"], [2, "B/2"]], o: { says?: string } = {}): FigurePicture {
  const b = board();
  const c: Pt = [280, 180];
  const out = current === "out";
  const unit = 140 / Math.max(...points.map((p) => p[0]));
  const near = Math.min(...points.map((p) => p[0]));
  points.forEach(([r], i) => {
    const ring = arcPts(c[0], c[1], r * unit, out ? 100 : 460, out ? 460 : 100, 72);
    b.curve(ring, { ink: 0, step: 2 }, 0.04);
    b.along(ring, { ink: 0, step: 2 }, 0.62);
    b.line([c, add(c, dir(-35 - i * 25), r * unit)], { dashed: true, step: 3 });
    b.tag(add(c, dir(-35 - i * 25), r * unit * 0.75), points.length > 1 ? `${+r.toFixed(2) === 1 ? "" : +r.toFixed(2)}r` : "r", -35 - i * 25 + 90, 3);
  });
  points.forEach(([r, says], i) => {
    const p = add(c, [r * unit, 0]);
    const len = (80 * near) / r;
    b.circle(p[0], p[1], 4, { fill: 1, step: 3 });
    const tip = add(p, [0, out ? -len : len]);
    b.arrow(p, tip, { ink: 1, step: 3 });
    b.tag(tip, says, out ? 45 : -45, 3, true);
  });
  page(b, c, out, 15, { step: 1 });
  b.tag(c, o.says ?? "I", 160, 1, true, 20);
  return b.finish(`A straight wire with current ${out ? "out of" : "into"} the page: field lines are circles ${out ? "anticlockwise" : "clockwise"}, weaker farther out.`);
}

/**
 * Two long parallel wires seen end on. The sign of each current is its direction: + out of the page, − into it.
 * Orange: the force on each (equal, together or apart). `at`: a point this share of the way from wire 1 to 2
 * (may be outside 0..1), with the field of each and their sum. twoWires(2, 2)   twoWires(1, -3, { at: 0.5, says: ["I₁","I₂"], gap: "d" })
 */
export function twoWires(i1: number, i2: number, o: { at?: number; says?: [string, string]; gap?: string; force?: string } = {}): FigurePicture {
  const b = board();
  const y = 150;
  const t = o.at;
  if (t === 0 || t === 1) throw new Error("The point sits on a wire");
  const [lo, hi] = [Math.min(0, t ?? 0), Math.max(1, t ?? 1)];
  const unit = 260 / (hi - lo);
  const X = (s: number) => 150 + (s - lo) * unit;
  const same = i1 * i2 > 0;
  b.line([[X(0) + 18, y], [X(1) - 18, y]], { dashed: true });
  [i1, i2].forEach((i, k) => {
    const c: Pt = [X(k), y];
    page(b, c, i > 0, 15, { step: 1 });
    b.tag(c, o.says?.[k] ?? `I${SUB[k + 1]}`, 90, 1, true, 20);
    if (t === undefined) {
      const way = (k === 0 ? 1 : -1) * (same ? 1 : -1);
      const from = add(c, [way * 20, 0]);
      b.arrow(from, add(from, [way * 60, 0]), { ink: 1, step: 2 });
      b.tag(add(from, [way * 35, 0]), o.force ?? "F", -90, 2, true);
    }
  });
  b.tag([(X(0) + X(1)) / 2, y], o.gap, -90, undefined, true);
  if (t !== undefined) {
    const p: Pt = [X(t), y];
    const B = [i1 / t, i2 / (t - 1)];
    const net = B[0] + B[1];
    const k = 100 / Math.max(...B.map(Math.abs), Math.abs(net));
    b.circle(p[0], p[1], 4, { fill: 2, step: 2 });
    b.tag(p, "P", -135, 2);
    B.forEach((v, n) => {
      const from = add(p, [n === 0 ? -9 : 9, 0]);
      const tip = add(from, [0, -v * k]);
      b.arrow(from, tip, { ink: 0, step: 3 + n });
      b.tag(tip, `B${SUB[n + 1]}`, n === 0 ? 180 : 0, 3 + n);
    });
    if (Math.abs(net * k) > 2) {
      const from = add(p, [30, 0]);
      b.arrow(from, add(from, [0, -net * k]), { ink: 1, step: 5 });
      b.tag(add(from, [0, -net * k]), "B", 0, 5, true);
    } else b.tag(p, "B = 0", -60, 5, true);
    return b.finish(`Two parallel wires, currents ${same ? "the same way" : "opposite ways"}, and the field of each at a point ${t > 0 && t < 1 ? "between them" : "outside them"}.`);
  }
  return b.finish(`Two parallel wires with currents ${same ? "the same way: they attract" : "opposite ways: they repel"}.`);
}

/**
 * A current arc of `angle` degrees (360 = a full loop) about O, with the field at the centre.
 * `leads`: straight radial wires in and out. arcField(360)   arcField(90, { radius: "R", current: "I", field: "B = ?" })
 */
export function arcField(angle: number, o: { radius?: string; current?: string; clockwise?: boolean; field?: string; theta?: string } = {}): FigurePicture {
  const b = board();
  const c: Pt = [280, 170];
  const full = angle >= 360;
  const a0 = full ? 90 : 90 - angle / 2;
  const a1 = full ? 450 : 90 + angle / 2;
  const pts = o.clockwise ? arcPts(c[0], c[1], 110, a1, a0, 72) : arcPts(c[0], c[1], 110, a0, a1, 72);
  b.curve(pts, { ink: 0, step: 1 }, 0.35);
  b.along(pts, { ink: 0, step: 1 }, 0.75);
  if (!full) for (const a of [a0, a1]) b.line([add(c, dir(a), 110), add(c, dir(a), 28)], { dashed: true, step: 2 });
  const r = full ? -30 : (a0 + a1) / 2 + Math.min(angle / 4, 25);
  b.line([c, add(c, dir(r), 110)], { dashed: true, step: 2 });
  b.tag(add(c, dir(r), 70), o.radius ?? "R", r + 90, 2, true);
  if (!full) {
    b.line(arcPts(c[0], c[1], 36, a0, a1, 24), { step: 2 });
    b.tag(add(c, dir((a0 + a1) / 2), 36), o.theta ?? `${+angle.toFixed(1)}°`, (a0 + a1) / 2, 2);
  }
  page(b, c, !o.clockwise, 13, { ink: 1, step: 3 });
  b.tag(c, o.field ?? "B", 200, 3, true, 20);
  const mid = (a0 + a1) / 2 + (full ? 0 : angle / 5);
  b.tag(add(c, dir(full ? 45 : mid), 110), o.current ?? "I", full ? 45 : mid, 1, true);
  return b.finish(`A current ${full ? "loop" : `arc of ${angle} degrees`}, ${o.clockwise ? "clockwise: the field at the centre is into the page" : "anticlockwise: the field at the centre is out of the page"}.`);
}

/** A loop seen from the side with a point P on its axis: radius, distance x and the field there. loopAxis({ x: "x", radius: "R" }) */
export function loopAxis(o: { radius?: string; x?: string; field?: string; at?: number } = {}): FigurePicture {
  const b = board();
  const [cx, y, R] = [140, 150, 90];
  const px = cx + Math.min(3, Math.max(0.5, o.at ?? 2)) * R;
  b.curve(Array.from({ length: 49 }, (_, i): Pt => [cx + 26 * Math.cos((i * Math.PI) / 24), y - R * Math.sin((i * Math.PI) / 24)]), { ink: 0, step: 1 }, 0.4);
  b.line([[cx - 100, y], [px + 130, y]], { dashed: true, step: 2 });
  b.line([[cx, y], [cx, y - R]], { step: 2 });
  b.tag([cx, y - R / 2], o.radius ?? "R", 180, 2, true);
  b.line([[cx, y - R], [px, y]], { dashed: true, step: 3 });
  b.tag([(cx + px) / 2, y], o.x ?? "x", -90, 2, true);
  b.circle(px, y, 5, { fill: 2, step: 3 });
  b.tag([px, y], "P", -90, 3);
  b.arrow([px + 8, y], [px + 100, y], { ink: 1, step: 4 });
  b.tag([px + 70, y], o.field ?? "B", 90, 4, true);
  return b.finish("A current loop seen from the side, with the field along its axis at point P.");
}

/** A solenoid cut along its length: wires out on top and in below, uniform field inside. solenoid({ turns: 10, length: "L" }) */
export function solenoid(o: { turns?: number; field?: string; length?: string; current?: string } = {}): FigurePicture {
  const b = board();
  const n = Math.round(Math.min(14, Math.max(4, o.turns ?? 10)));
  const xs = Array.from({ length: n }, (_, i) => 120 + (320 * i) / (n - 1));
  xs.forEach((x) => {
    page(b, [x, 60], true, 11, { step: 1 });
    page(b, [x, 200], false, 11, { step: 1 });
  });
  for (const y of [95, 130, 165]) b.arrow([70, y], [490, y], { ink: 0, step: 2 });
  b.tag([490, 130], o.field ?? "B", 0, 2, true);
  b.tag([120, 60], o.current ?? "I", 180, 1, true, 14);
  if (o.length) {
    b.line([[120, 235], [440, 235]]);
    for (const x of [120, 440]) b.line([[x, 226], [x, 244]]);
    b.tag([280, 235], o.length, -90, undefined, true);
  }
  return b.finish("A long solenoid cut along its length: the field inside is uniform and along the axis, and almost zero outside.");
}

/** A toroid seen from above: turns round a ring, the field circle of radius r inside it. toroid({ radius: "r" }) */
export function toroid(o: { radius?: string; field?: string } = {}): FigurePicture {
  const b = board();
  const c: Pt = [280, 160];
  for (const r of [80, 135]) b.circle(c[0], c[1], r, { step: 1 });
  for (let i = 0; i < 20; i++) {
    const a = i * 18;
    b.line([add(c, dir(a), 72), add(c, dir(a + 7), 143)], { ink: 1, step: 2 });
  }
  const loop = arcPts(c[0], c[1], 108, 90, 450, 72);
  b.line(loop, { ink: 0, dashed: true, step: 3 });
  for (const w of [0.14, 0.4, 0.64, 0.89]) b.along(loop, { ink: 0, step: 3 }, w);
  b.line([c, add(c, dir(-27), 108)], { step: 3 });
  b.tag(add(c, dir(-27), 45), o.radius ?? "r", -117, 3, true);
  // The label stands outside the turns, on a thin line from the dashed circle.
  b.line([add(c, dir(150), 108), add(c, dir(150), 172)], { ink: 0, step: 3 });
  b.tag(add(c, dir(150), 172), o.field ?? "B", 150, 3, true);
  return b.finish("A toroid: the field is a circle inside the ring, and zero in the hole and outside.");
}

/* ---------- moving charges ---------- */
/**
 * Circles in a uniform field into the page (or out): each particle [radius (any units, to scale), charge sign, says].
 * All enter at the same point going right; orange is the force, towards the centre.
 * inField([[1, 1, "proton"]])   inField([[1,1,"p"],[2,1,"α"]])   inField([[1,-1,"e⁻"]], { out: true })
 */
export function inField(list: [r: number, q: 1 | -1, says?: string][], o: { out?: boolean; field?: string; v?: string; force?: string; radius?: string } = {}): FigurePicture {
  const b = board();
  const most = Math.max(...list.map((p) => p[0]));
  const both = new Set(list.map((p) => p[1])).size > 1;
  const R = (both ? 75 : 125) / most;
  const start: Pt = [280, both ? 180 : list[0][1] * (o.out ? -1 : 1) > 0 ? 290 : 40];
  const circles = list.map(([r, q, says]) => {
    // A positive charge going right in a field into the page is pushed up.
    const up = q * (o.out ? -1 : 1);
    return { c: [start[0], start[1] - up * r * R] as Pt, r: r * R, up, says };
  });
  region(b, 60, 530, 40, 300, !!o.out, (x, y) => circles.some((k) => Math.abs(Math.hypot(x - k.c[0], y - k.c[1]) - k.r) < 18) || (Math.abs(x - 280) < 90 && Math.abs(y - start[1]) < 30) || circles.some((k) => Math.hypot(x - k.c[0], y - k.c[1]) < 40), 65);
  circles.forEach((k, i) => {
    const a0 = k.up > 0 ? 270 : 90;
    const pts = arcPts(k.c[0], k.c[1], k.r, a0, a0 + k.up * 360, 72);
    b.curve(pts, { ink: 0, step: i + 2 }, 0.3);
    const side = k.up < 0 ? -40 : i % 2 ? 140 : 40;
    b.tag(add(k.c, dir(side), k.r), k.says, side, i + 2, true);
  });
  b.arrow([start[0] - 100, start[1]], start, { step: 1 });
  b.tag([start[0] - 60, start[1]], o.v ?? "v", 90, 1, true);
  const k = circles[0];
  // Force at the far side of the first circle, pointing in.
  const p = add(k.c, [k.r, 0]);
  ball(b, p, list[0][1], 11, 2);
  b.arrow(add(p, [-12, 0]), add(p, [-Math.min(k.r * 0.7, 70) - 12, 0]), { ink: 1, step: 2 });
  b.tag(add(p, [-Math.min(k.r * 0.7, 70) - 5, 0]), o.force ?? "F", 90, 2, true);
  if (o.radius) {
    b.line([k.c, add(k.c, dir(205), k.r)], { dashed: true, step: 2 });
    b.tag(add(k.c, dir(205), k.r * 0.5), o.radius, 100, 2, true);
  }
  b.word(30, 14, o.field ?? (o.out ? "B out" : "B in"), { side: "start", bold: true });
  return b.finish(`Charged particles moving in circles in a magnetic field ${o.out ? "out of" : "into"} the page, radii to scale; the force points to the centre.`);
}

/** A helix: velocity at `angle` degrees to the field, so the pitch is to scale with the radius (2πr / tan θ). helix(60) */
export function helix(angle: number, o: { pitch?: string; radius?: string; field?: string; v?: string } = {}): FigurePicture {
  if (!(angle > 0 && angle < 90)) throw new Error("The angle is between 0 and 90");
  const b = board();
  const natural = (2 * Math.PI) / Math.tan((angle * Math.PI) / 180);
  const r = Math.min(70, 400 / (2.2 * natural));
  const R = Math.max(r, 22);
  const pitch = Math.min(220, natural * R);
  const turns = Math.max(1.6, Math.min(4, Math.floor(380 / pitch)));
  const [x0, y] = [80, 160];
  // How far the circle is seen sideways: enough to show loops when the turns are close.
  const skew = (pitch < 2.5 * R ? 0.35 : 0.14) * R;
  const pts = Array.from({ length: Math.round(turns * 48) + 1 }, (_, i): Pt => {
    const t = i / 48;
    return [x0 + pitch * t + skew * (Math.cos(2 * Math.PI * t) - 1), y - R * Math.sin(2 * Math.PI * t)];
  });
  b.arrow([40, y], [520, y]);
  b.tag([520, y], o.field ?? "B", 90, undefined, true);
  b.curve(pts, { ink: 0, step: 1 }, 0.4);
  const v = add([x0, y], dir(angle), 90);
  b.arrow([x0, y], v, { ink: 1, step: 2 });
  b.tag(v, o.v ?? "v", 120, 2, true);
  const [a, c] = [x0 + pitch * 0.25 - skew, x0 + pitch * 1.25 - skew];
  b.line([[a, y + R + 20], [c, y + R + 20]], { step: 3 });
  for (const x of [a, c]) b.line([[x, y - R], [x, y + R + 28]], { dashed: true, step: 3 });
  b.tag([(a + c) / 2, y + R + 20], o.pitch ?? "pitch", -90, 3, true);
  if (o.radius) {
    const x = x0 + pitch * 0.75 - skew;
    b.line([[x, y], [x, y + R]], { step: 3 });
    b.tag([x, y + R / 2], o.radius, 0, 3, true);
  }
  return b.finish(`A charge entering a magnetic field at ${angle} degrees moves in a helix: a circle across the field and a steady drift along it.`);
}

/** Crossed fields: E down, B into the page. Only v = E/B goes straight; faster bends up, slower down. */
export function velocitySelector(o: { straight?: string; faster?: string; slower?: string } = {}): FigurePicture {
  const b = board();
  for (const [y, q] of [[50, 1], [250, -1]]) {
    b.poly([[110, y - 7], [390, y - 7], [390, y + 7], [110, y + 7]], { fill: q > 0 ? 1 : 0, step: 1 });
    b.word(90, y, q > 0 ? "+" : "−", { bold: true, step: 1 });
  }
  region(b, 150, 360, 95, 205, false, (_, y) => Math.abs(y - 150) < 25, 70);
  b.arrow([135, 65], [135, 130], { step: 1 });
  b.tag([135, 95], "E", 180, 1, true);
  b.word(375, 225, "B in", { bold: true, step: 1 });
  b.arrow([30, 150], [110, 150], { step: 2 });
  ball(b, [25, 150], 1, 11, 2);
  b.line([[110, 150], [470, 150]], { ink: 1, step: 3 });
  b.head([482, 150], 0, { ink: 1, step: 3 });
  const bend = (k: number) => sample(110, 470, (x) => 150 - k * ((x - 110) / 360) ** 2) as Pt[];
  b.curve(bend(75), { ink: 0, step: 4 }, 1);
  b.curve(bend(-75), { ink: 0, dashed: true, step: 5 }, 1);
  b.tag([470, 150], o.straight ?? "v = E/B", 0, 3, true);
  b.tag([470, 75], o.faster ?? "faster", 0, 4);
  b.tag([470, 225], o.slower ?? "slower", 0, 5);
  return b.finish("A velocity selector: with crossed electric and magnetic fields only a charge with speed E over B goes straight.");
}

/** A cyclotron: two D shaped halves, a spiral of half circles whose radius grows as √n, the a.c. supply across the gap. */
export function cyclotron(halves = 6, o: { supply?: string; field?: string } = {}): FigurePicture {
  const b = board();
  const [cx, cy, R, g] = [280, 170, 145, 16];
  for (const s of [-1, 1]) {
    const x = cx + s * g;
    b.poly(arcPts(x, cy, R, s > 0 ? -90 : 90, s > 0 ? 90 : 270, 36), { fill: 2, step: 1 });
  }
  const n = Math.round(Math.min(8, Math.max(3, halves)));
  let y = 0;
  const raw: Pt[] = [[0, 0]];
  for (let i = 1; i <= n; i++) {
    const r = Math.sqrt(i);
    const right = i % 2 === 1;
    const c = right ? y - r : y + r;
    raw.push(...arcPts(0, c, r, right ? -90 : 90, right ? 90 : 270, 24).map(([x, v]): Pt => [x, v]));
    y = right ? c - r : c + r;
    raw.push([0, y]);
  }
  // One scale both ways, centred, so the last turn stays inside the dees.
  const ys = raw.map((q) => q[1]);
  const mid = (Math.max(...ys) + Math.min(...ys)) / 2;
  const k = Math.min(126 / Math.max(...ys.map((v) => Math.abs(v - mid))), 118 / Math.max(...raw.map((q) => Math.abs(q[0]))));
  // The flat piece across the gap shifts each half of the spiral sideways.
  let side = 0;
  const path = raw.map(([x, v]): Pt => {
    if (x !== 0) side = Math.sign(x);
    else side = -side;
    return [cx + x * k + side * g, cy + (v - mid) * k];
  });
  path[0] = [cx, cy - mid * k];
  b.curve(path, { ink: 0, step: 2 }, 0.98);
  ball(b, path[0], 1, 9, 2);
  b.line([[cx - g - 20, cy + R], [cx - g - 20, cy + R + 30], [cx - 13, cy + R + 30]], { step: 3 });
  b.line([[cx + g + 20, cy + R], [cx + g + 20, cy + R + 30], [cx + 13, cy + R + 30]], { step: 3 });
  b.circle(cx, cy + R + 30, 13, { step: 3 });
  b.line(sample(-8, 8, (t) => cy + R + 30 - 6 * Math.sin((t * Math.PI) / 8), 16).map(([t, v]) => [cx + t, v] as Pt), { step: 3 });
  b.tag([cx + g + 20, cy + R + 30], o.supply ?? "a.c.", 0, 3, true);
  b.tag([cx - R - g, cy], o.field ?? "B", 180, 1, true);
  return b.finish("A cyclotron: the charge spirals outwards, speeding up each time it crosses the gap between the two D shaped halves.");
}

/* ---------- magnets and materials ---------- */
/** Field lines of a bar magnet: out of N, into S. barMagnet()  barMagnet({ points: ["A","Q"] }) names an axial and an equatorial point. */
export function barMagnet(o: { points?: [axial: string, equator: string]; moment?: string } = {}): FigurePicture {
  const b = board();
  const cs = [{ x: 335, y: 160, q: 1 }, { x: 225, y: 160, q: -1 }];
  const inside = ([x, y]: Pt) => x > 193 && x < 367 && y > 140 && y < 180;
  for (const path of traced(cs, { r: 16, per: 12, box: [60, 500, 35, 285] })) {
    const pieces: Pt[][] = [[]];
    for (const p of path) {
      if (!inside(p)) pieces[pieces.length - 1].push(p);
      else if (pieces[pieces.length - 1].length) pieces.push([]);
    }
    for (const p of pieces) if (p.length > 5) b.curve(p, { ink: 0, step: 2 }, 0.5);
  }
  b.poly([[195, 142], [280, 142], [280, 178], [195, 178]], { fill: 0, step: 1 });
  b.poly([[280, 142], [365, 142], [365, 178], [280, 178]], { fill: 1, step: 1 });
  b.word(215, 160, "S", { bold: true, step: 1 });
  b.word(345, 160, "N", { bold: true, step: 1 });
  if (o.moment) {
    b.arrow([250, 160], [315, 160], { ink: 1, step: 3 });
    b.tag([280, 178], o.moment, -90, 3, true);
  }
  if (o.points) {
    b.circle(470, 160, 5, { fill: 2, step: 3 });
    b.tag([470, 160], o.points[0], -90, 3, true);
    b.circle(280, 55, 5, { fill: 2, step: 3 });
    b.tag([280, 55], o.points[1], 90, 3, true);
  }
  return b.finish("A bar magnet with its field lines, out of the north pole and back into the south pole.");
}

export type Material = "para" | "dia" | "ferro";
/** A slab of each material in a uniform field: lines crowd into para (a little) and ferro (a lot), and are pushed out of dia. materials("dia","para","ferro") */
export function materials(...kinds: Material[]): FigurePicture {
  const b = board();
  const W = 560 / kinds.length;
  const squeeze = { dia: 1.3, para: 0.75, ferro: 0.3 };
  const name = { dia: "diamagnetic", para: "paramagnetic", ferro: "ferromagnetic" };
  kinds.forEach((kind, k) => {
    const cx = W * (k + 0.5);
    const half = Math.min(W / 2 - 8, 130);
    const rx = Math.min(half * 0.45, 52);
    b.circle(cx, 140, rx, { fill: 2, step: 1 });
    for (const dy of [-75, -45, -15, 15, 45, 75]) {
      const pts = Array.from({ length: 41 }, (_, i): Pt => {
        const x = -half + (2 * half * i) / 40;
        const near = Math.exp(-((x / (rx * 1.1)) ** 2));
        // Lines near the middle are drawn in or pushed away; the outer ones only a little.
        const pull = Math.abs(dy) < 60 ? 1 : 0.45;
        return [cx + x, 140 + dy * (1 + (squeeze[kind] - 1) * near * pull)];
      });
      b.curve(pts, { ink: 0, step: 2 }, 0.93);
    }
    b.word(cx, 250, name[kind], { bold: true, step: 1 });
  });
  return b.finish(`Field lines near ${kinds.map((k) => `a ${name[k]} body: ${k === "dia" ? "pushed out" : k === "para" ? "drawn in a little" : "crowded in strongly"}`).join("; ")}.`);
}

/**
 * The B against H loop of a ferromagnet with retentivity and coercivity marked. `soft` and `hard` draw
 * the two kinds side by side. hysteresis()   hysteresis({ compare: ["soft iron","steel"] })
 */
export function hysteresis(o: { retentivity?: string; coercivity?: string; compare?: [soft: string, hard: string] } = {}): FigurePicture {
  const b = board();
  // `coerc` and `steep` shape tanh(steep (H ± coerc)), followed out to H = `far`, where the two branches meet.
  const loop = (cx: number, w: number, h: number, [coerc, steep, far]: [number, number, number], says: { br?: string; hc?: string }, title?: string) => {
    const y = 160;
    b.arrow([cx - w - 20, y], [cx + w + 20, y]);
    b.arrow([cx, y + h + 30], [cx, y - h - 30]);
    b.tag([cx + w + 20, y], "H", 0, undefined, true);
    b.tag([cx, y - h - 30], "B", 180, undefined, true);
    // Upper (s = 1) and lower branch. H falls along the upper one and rises along the lower.
    const f = (x: number, s: 1 | -1) => Math.tanh(steep * (x + s * coerc));
    const branch = (s: 1 | -1) => sample(-far, far, (x) => f(x, s), 80).map(([x, v]): Pt => [cx + (x / far) * w, y - v * h]);
    b.curve(branch(1).reverse(), { ink: 0, step: 2 }, 0.62);
    b.curve(branch(-1), { ink: 0, step: 3 }, 0.62);
    const br = f(0, 1) * h;
    b.circle(cx, y - br, 5, { fill: 1, ink: 1, step: 4 });
    b.tag([cx, y - br], says.br, 150, 4, true);
    b.circle(cx - (coerc / far) * w, y, 5, { fill: 1, ink: 1, step: 4 });
    b.tag([cx - (coerc / far) * w, y], says.hc, -50, 4, true);
    if (title) b.word(cx, y + h + 56, title, { bold: true });
  };
  if (o.compare) {
    loop(145, 100, 100, [0.25, 6, 2.8], {}, o.compare[0]);
    loop(415, 100, 100, [0.75, 1.1, 2.8], {}, o.compare[1]);
  } else loop(280, 170, 110, [0.4, 2.2, 1.4], { br: o.retentivity ?? "retentivity", hc: o.coercivity ?? "coercivity" });
  return b.finish(o.compare ? `Two hysteresis loops: a narrow one for ${o.compare[0]} and a wide one for ${o.compare[1]}.` : "A hysteresis loop: the field left at zero H is the retentivity, the reverse H that removes it is the coercivity.");
}

/* ---------- induction ---------- */
/**
 * A flat coil seen edge on in a uniform field, its normal at `theta` degrees to B. Lines are equally spaced,
 * so the number through the coil goes as cos θ. flux(0)   flux(60, { says: "θ = 60°" })
 */
export function flux(theta: number, o: { says?: string; normal?: string; field?: string } = {}): FigurePicture {
  const b = board();
  const c: Pt = [270, 160];
  const L = 92;
  const along = dir(theta + 90);
  const half = L * Math.abs(Math.cos((theta * Math.PI) / 180));
  for (let i = -3; i <= 3; i++) {
    const y = 160 + i * 30;
    const through = Math.abs(y - 160) < half - 1;
    b.arrow([60, y], [450, y], through ? { ink: 0, step: 2 } : { step: 1 });
  }
  b.tag([450, 70], o.field ?? "B", 0, 1, true);
  b.line([add(c, along, -L), add(c, along, L)], { ink: 1, step: 2 });
  const n = add(c, dir(theta), 105);
  if (Math.abs(theta) % 360 > 8) {
    b.arrow(c, n, { step: 3 });
    b.line(arcPts(c[0], c[1], 44, 0, theta, 20), { step: 3 });
    b.tag(add(c, dir(theta / 2), 44), o.says ?? "θ", theta / 2, 3, true);
    b.tag(n, o.normal ?? "normal", theta, 3);
  } else b.tag(add(c, along, L), o.says ?? "θ = 0", 90, 3, true);
  b.circle(c[0], c[1], 5, { fill: 2, step: 2 });
  return b.finish(`A coil seen edge on, its normal at ${theta} degrees to the field: ${half < 2 ? "no lines pass through it" : "the lines through it are shown in blue"}.`);
}

/** A rod sliding at speed v on two rails joined by a resistor, field into the page; the induced current goes round. rails() */
export function rails(o: { v?: string; length?: string; field?: string; resistor?: string; current?: string } = {}): FigurePicture {
  const b = board();
  const [x0, rod, y0, y1] = [100, 330, 80, 240];
  region(b, 150, 500, 110, 210, false, (x, y) => Math.abs(x - rod) < 45 || Math.abs(y - 160) < 20, 55);
  b.line([[500, y0], [x0, y0], [x0, 135]], { step: 1 });
  b.line([[x0, 185], [x0, y1], [500, y1]], { step: 1 });
  b.poly([[x0 - 10, 135], [x0 + 10, 135], [x0 + 10, 185], [x0 - 10, 185]], { step: 1 });
  b.tag([x0 - 10, 160], o.resistor ?? "R", 180, 1, true);
  b.poly([[rod - 6, y0 - 14], [rod + 6, y0 - 14], [rod + 6, y1 + 14], [rod - 6, y1 + 14]], { fill: 1, step: 2 });
  b.arrow([rod + 8, 160], [rod + 100, 160], { ink: 1, step: 3 });
  b.tag([rod + 100, 160], o.v ?? "v", 0, 3, true);
  // v to the right, B into the page: the current runs up the rod, then left along the top.
  b.head([rod - 110, y0], 180, { ink: 0, step: 4 }, 16);
  b.head([rod - 110, y1], 0, { ink: 0, step: 4 }, 16);
  b.tag([rod - 118, y0], o.current ?? "I", 90, 4, true);
  b.line([[rod + 130, y0], [rod + 130, y1]]);
  for (const y of [y0, y1]) b.line([[rod + 120, y], [rod + 140, y]]);
  b.tag([rod + 130, 120], o.length ?? "L", 0, undefined, true);
  b.word(x0, 45, o.field ?? "B in", { side: "start", bold: true });
  return b.finish("A rod sliding on two rails in a field into the page: an emf Blv drives a current round the loop.");
}

/**
 * A coil turning in a field: how it stands (edge on, field to the right) above each quarter turn, and the
 * emf against time. Starts with the coil face on to B (flux most, emf zero). generator({ peak: "NBAω" })
 */
export function generator(o: { peak?: string; curve?: "emf" | "both" } = {}): FigurePicture {
  const b = board();
  const X = (t: number) => 90 + t * 400;
  [0, 0.25, 0.5, 0.75, 1].forEach((t, i) => {
    const c: Pt = [X(t), 60];
    const a = dir(90 + t * 360);
    b.line([add(c, a, -30), add(c, a, 30)], { ink: 1, step: i + 1 });
    b.circle(...add(c, a, 30), 6, { fill: 1, step: i + 1 });
  });
  b.arrow([20, 60], [60, 60]);
  b.tag([20, 60], "B", 90, undefined, true);
  const y = 220;
  b.arrow([X(0), y], [X(1) + 30, y]);
  b.arrow([X(0), y + 80], [X(0), y - 90]);
  b.tag([X(1) + 30, y], "t", 0, undefined, true);
  b.tag([X(0), y - 90], "e", 180, undefined, true);
  b.curve(sample(0, 1, (t) => Math.sin(2 * Math.PI * t), 80).map(([t, v]) => [X(t), y - 65 * v]), { ink: 0, step: 6 });
  if (o.curve === "both") {
    const pts = sample(0, 1, (t) => Math.cos(2 * Math.PI * t), 80).map(([t, v]) => [X(t), y - 45 * v] as Pt);
    b.curve(pts, { dashed: true, step: 7 });
    b.tag(pts[pts.length - 1], "flux", 45, 7);
  }
  b.tag([X(0.25), y - 65], o.peak ?? "e₀", 90, 6, true);
  ["T/4", "T/2", "3T/4", "T"].forEach((s, i) => {
    const x = X((i + 1) / 4);
    b.line([[x, y - 5], [x, y + 5]]);
    b.tag([x, y + (i === 0 ? 5 : 0)], s, -90);
  });
  return b.finish("A coil turning in a magnetic field. The emf is zero when the coil faces the field and largest when it is edge on to it.");
}

/** Loops of wire drawn round a bar from x0 to x1. */
const winding = (b: Board, x: number, y0: number, y1: number, turns: number, look: Look) => {
  const step = (y1 - y0) / turns;
  for (let i = 0; i < turns; i++) {
    const y = y0 + i * step;
    b.line([[x - 32, y], [x + 32, y + step * 0.6]], look);
    if (i < turns - 1) b.line([[x + 32, y + step * 0.6], [x - 32, y + step]], { ...look, dashed: true });
  }
};

/** Two coils side by side sharing flux: a current changing in the first induces an emf in the second. twoCoils({ says: ["P","S"] }) */
export function twoCoils(o: { says?: [string, string]; current?: string; emf?: string } = {}): FigurePicture {
  const b = board();
  const names = o.says ?? ["coil 1", "coil 2"];
  [150, 390].forEach((x, k) => {
    for (let i = 0; i < 6; i++) {
      const cx = x - 50 + i * 20;
      b.curve(Array.from({ length: 33 }, (_, n): Pt => [cx + 13 * Math.cos((n * Math.PI) / 16), 140 - 55 * Math.sin((n * Math.PI) / 16)]), { ink: k === 0 ? 0 : 1, step: k === 0 ? 1 : 3 });
    }
    b.line([[x - 63, 140], [x - 63, 240], [x - 20, 240]], { step: k === 0 ? 1 : 3 });
    b.line([[x + 63, 140], [x + 63, 240], [x + 20, 240]], { step: k === 0 ? 1 : 3 });
    b.circle(x, 240, 20, { step: k === 0 ? 1 : 3 });
    b.tag([x, 260], k === 0 ? o.current ?? "I changes" : o.emf ?? "emf", -90, k === 0 ? 1 : 3, true);
    b.tag([x, 85], names[k], 90, k === 0 ? 1 : 3, true);
  });
  for (const dy of [-22, 22]) b.arrow([75, 140 + dy], [485, 140 + dy], { dashed: true, step: 2 });
  b.tag([270, 118], "Φ", 90, 2, true);
  return b.finish("Two coils side by side: the changing flux of the first passes through the second and induces an emf in it.");
}

/** A transformer: primary and secondary turns on one iron core, drawn in the ratio (up to 14 turns). transformer(100, 200, ["Vp","Vs"]) */
export function transformer(np: number, ns: number, says: [string, string] = ["Vp", "Vs"], o: { turns?: [string, string] } = {}): FigurePicture {
  const b = board();
  b.poly([[170, 40], [390, 40], [390, 260], [170, 260]], { fill: 2, step: 1 });
  b.poly([[215, 85], [345, 85], [345, 215], [215, 215]], { step: 1 });
  const k = Math.min(12 / Math.max(np, ns), 1);
  const counts = [np, ns].map((n) => Math.max(2, Math.round(n * k)));
  [192, 368].forEach((x, i) => {
    const s = i === 0 ? -1 : 1;
    winding(b, x, 90, 205, counts[i], { ink: i, step: 2 + i });
    const turn = 115 / counts[i];
    const y1 = 205 - 0.4 * turn;
    const look = { step: 2 + i };
    const behind = { ink: i, step: 2 + i, dashed: true };
    // Each end of the winding comes out on the coil's own side, going round behind the core if need be.
    if (i === 0) {
      b.line([[x - 32, 90], [x - 100, 90]], look);
      b.line([[x + 32, y1], [x - 32, 205]], behind);
      b.line([[x - 32, 205], [x - 32, 210], [x - 100, 210]], look);
    } else {
      b.line([[x - 32, 90], [x + 32, 90]], behind);
      b.line([[x + 32, 90], [x + 100, 90]], look);
      b.line([[x + 32, y1], [x + 32, 210], [x + 100, 210]], look);
    }
    for (const y of [90, 210]) b.circle(x + 106 * s, y, 5, { step: 2 + i });
    b.tag([x + 106 * s, 150], says[i], s > 0 ? 0 : 180, 2 + i, true, 0);
    b.tag([x, 260], o.turns?.[i] ?? `${i === 0 ? np : ns} turns`, -90, 2 + i);
  });
  return b.finish(`A ${ns > np ? "step up" : ns < np ? "step down" : "one to one"} transformer: ${np} turns in the primary, ${ns} in the secondary.`);
}

/* ---------- photons and atoms ---------- */
/** The photoelectric set up: light on the emitter, collector, ammeter, voltmeter and a variable supply. */
export function photoSetup(o: { light?: string } = {}): FigurePicture {
  const b = board();
  b.poly([[110, 50], [450, 50], [470, 80], [470, 150], [450, 180], [110, 180], [90, 150], [90, 80]], { step: 1 });
  b.poly([[140, 75], [154, 75], [154, 160], [140, 160]], { fill: 1, step: 1 });
  b.poly([[406, 75], [420, 75], [420, 160], [406, 160]], { fill: 0, step: 1 });
  b.tag([147, 180], "emitter", -90, 1);
  b.tag([413, 180], "collector", -90, 1);
  for (const x of [215, 255, 295]) b.arrow([x, 5], [x - 55, 95], { ink: 1, step: 2 });
  b.tag([295, 5], o.light ?? "light", 0, 2, true);
  for (const y of [110, 140]) {
    ball(b, [230, y], -1, 9, 3);
    b.arrow([243, y], [330, y], { ink: 0, step: 3 });
  }
  b.tag([290, 140], "e⁻", -90, 3, true);
  b.line([[140, 118], [50, 118], [50, 290], [150, 290]], { step: 4 });
  b.circle(170, 290, 20, { step: 4 });
  b.word(170, 290, "A", { bold: true, step: 4 });
  b.line([[190, 290], [300, 290]], { step: 4 });
  b.line([[300, 268], [300, 312]], { step: 4 });
  b.line([[318, 279], [318, 301]], { step: 4 });
  b.line([[318, 290], [510, 290], [510, 118], [420, 118]], { step: 4 });
  b.arrow([282, 318], [340, 264], { step: 4 });
  b.tag([310, 318], "supply V", -90, 4);
  return b.finish("The photoelectric set up: light frees electrons from the emitter, they reach the collector and the ammeter shows a current.");
}

/**
 * Photocurrent against collector voltage. Each curve: stopping potential `stop` (V, positive number),
 * saturation current `sat` (any unit, to scale) and its name.
 * photoCurrent([{ stop: 1, sat: 2, says: "2I" }, { stop: 1, sat: 1, says: "I" }], ["−V₀"])
 */
export function photoCurrent(curves: { stop: number; sat: number; says?: string }[], marks: (string | undefined)[] = []): FigurePicture {
  const b = board();
  const vmax = Math.max(...curves.map((c) => c.stop));
  const top = Math.max(...curves.map((c) => c.sat));
  const g = axes(b, [60, 50, 390, 190], [-vmax * 1.35, vmax * 2.6, 0, top * 1.15], ["V", "I"]);
  const done: number[] = [];
  curves.forEach((c, i) => {
    const pts = sample(-c.stop, vmax * 2.5, (v) => c.sat * (1 - Math.exp((-2.6 * (v + c.stop)) / vmax)), 60);
    // Curves that end together are named where they rise, apart.
    const shared = curves.some((d) => d !== c && d.sat === c.sat);
    g.draw({ at: pts, ink: i % 2, dashed: i > 1, says: shared ? undefined : c.says, toward: 0 }, i + 1);
    if (shared) b.tag(g.at(-c.stop + vmax * 0.35, c.sat * (1 - Math.exp(-2.6 * 0.35))), c.says, 150, i + 1, true);
    if (!done.includes(c.stop)) {
      b.circle(...g.at(-c.stop, 0), 5, { fill: 2, step: i + 1 });
      b.tag(g.at(-c.stop, 0), marks[done.length] ?? (new Set(curves.map((d) => d.stop)).size > 1 ? `−V${SUB[done.length + 1]}` : "−V₀"), -90, i + 1, true);
      done.push(c.stop);
    }
  });
  return b.finish(`Photocurrent against voltage for ${curves.length} case${curves.length > 1 ? "s" : ""}: each rises from its stopping potential to a steady saturation value.`);
}

/**
 * Stopping potential against frequency: parallel lines of slope h/e, one for each metal, cutting the axis at
 * its threshold frequency f0 (any units, to scale). stoppingPotential([{ f0: 4, says: "A" }, { f0: 6, says: "B" }])
 */
export function stoppingPotential(metals: { f0: number; says?: string; at?: string }[]): FigurePicture {
  const b = board();
  const most = Math.max(...metals.map((m) => m.f0));
  const end = most * 2;
  const g = axes(b, [80, 40, 380, 240], [0, end, -most * 1.05, end * 0.8], ["ν", "V₀"]);
  metals.forEach((m, i) => {
    g.draw({ at: [[m.f0, 0], [Math.min(end, m.f0 + end * 0.75), Math.min(end * 0.75, end - m.f0)]], ink: i % 2, says: m.says, toward: 45 }, i + 1);
    b.line([g.at(0, -m.f0), g.at(m.f0, 0)], { dashed: true, step: i + 1 });
    b.circle(...g.at(m.f0, 0), 5, { fill: 2, step: i + 1 });
    b.tag(g.at(m.f0, 0), m.at ?? (metals.length > 1 ? `ν${SUB[i + 1]}` : "ν₀"), -45, i + 1, true);
    b.tag(g.at(0, -m.f0), metals.length > 1 ? `−φ${SUB[i + 1]}/e` : "−φ/e", 180, i + 1);
  });
  return b.finish(`Stopping potential against frequency: ${metals.length > 1 ? "parallel straight lines" : "a straight line"} of slope h over e, starting at the threshold frequency.`);
}

/**
 * Hydrogen's energy levels (gaps not to scale, but shrinking upward) with jumps as arrows:
 * [from n, to n, name]. Down is emission (orange), up is absorption (blue).
 * hydrogen([[3,2,"Hα"],[2,1]], 4)
 */
export function hydrogen(jumps: [from: number, to: number, says?: string][] = [], levels = 4): FigurePicture {
  const b = board();
  const top = Math.round(Math.min(6, Math.max(levels, ...jumps.flat().filter((v): v is number => typeof v === "number"))));
  // Where each line is, and where its labels stand: labels are kept 28 apart.
  const ys = Array.from({ length: top }, (_, i) => 40 + 240 / (i + 1));
  const at: number[] = [];
  ys.forEach((y, i) => at.push(i === 0 ? y : Math.min(y, at[i - 1] - 28)));
  ys.forEach((y, i) => {
    const n = i + 1;
    b.line([[95, at[i]], [110, y], [440, y], [455, at[i]]], { step: 1 });
    b.word(90, at[i], `n = ${n}`, { side: "end", bold: true, step: 1 });
    b.word(461, at[i], `${(-13.6 / n ** 2).toFixed(n === 1 ? 1 : 2).replace("-", "−")} eV`, { side: "start", step: 1 });
  });
  const slot = 300 / Math.max(jumps.length, 1);
  jumps.forEach(([from, to, says], i) => {
    const x = 125 + slot * (i + 0.5);
    b.arrow([x, ys[from - 1]], [x, ys[to - 1]], { ink: from > to ? 1 : 0, step: i + 2 });
    if (says) b.word(x, ys[0] + 26, says, { step: i + 2, bold: true });
  });
  return b.finish(`Energy levels of hydrogen up to n = ${top}${jumps.length ? `, with the jumps ${jumps.map(([f, t]) => `${f} to ${t}`).join(", ")}` : ""}.`);
}

/** Bohr orbits to scale (radius ∝ n²) with their radii. bohr(3)  bohr(3, ["r","4r","9r"]) */
export function bohr(orbits = 3, says?: string[]): FigurePicture {
  const n = Math.round(Math.min(4, Math.max(2, orbits)));
  const b = board();
  const c: Pt = [210, 180];
  const unit = 150 / n ** 2;
  b.circle(c[0], c[1], Math.min(7, unit * 0.6), { fill: 1, ink: 1, step: 1 });
  for (let i = 1; i <= n; i++) {
    const r = unit * i * i;
    b.circle(c[0], c[1], r, { ink: 0, step: i });
    const y = 180 + (i - (n + 1) / 2) * 44;
    const p = add(c, dir(((n + 1) / 2 - i) * (80 / n)), r);
    b.circle(p[0], p[1], 5, { fill: 2, step: i });
    b.line([p, [390, y]], { dashed: true, step: i });
    b.word(396, y, says?.[i - 1] ?? `n = ${i}: ${i === 1 ? "" : i * i}r`, { side: "start", bold: true, step: i });
  }
  return b.finish(`The first ${n} Bohr orbits of hydrogen to scale: radii in the ratio ${Array.from({ length: n }, (_, i) => (i + 1) ** 2).join(" : ")}.`);
}

/* ---------- nuclei ---------- */
/**
 * Number left against time, halving every half life; `halves` of them drawn. `labels`: the time of each.
 * `mark`: a time in half lives picked out in orange. decay(3, ["5 d","10 d","15 d"])   decay(4, [], { mark: 2.5 })
 */
export function decay(halves = 3, labels: string[] = [], o: { start?: string; across?: string; up?: string; mark?: number; says?: string } = {}): FigurePicture {
  const b = board();
  const n = Math.round(Math.min(5, Math.max(1, halves)));
  const g = axes(b, [90, 40, 390, 220], [0, n + 0.3, 0, 1.08], [o.across ?? "t", o.up ?? "N"]);
  b.curve(sample(0, n + 0.2, (t) => 0.5 ** t, 80).map(([x, y]) => g.at(x, y)), { ink: 0, step: 1 });
  b.tag(g.at(0, 1), o.start ?? "N₀", 180, 1, true);
  const ups = ["N₀/2", "N₀/4", "N₀/8"];
  for (let i = 1; i <= n; i++) {
    const y = 0.5 ** i;
    b.line([g.at(0, y), g.at(i, y), g.at(i, 0)], { dashed: true, step: i + 1 });
    b.tag(g.at(0, y), i <= (n > 3 ? 2 : 3) ? ups[i - 1] : undefined, 180, i + 1);
    b.tag(g.at(i, 0), labels[i - 1] ?? `${i === 1 ? "" : i}T`, -90, i + 1);
  }
  if (o.mark !== undefined) {
    const p = g.at(o.mark, 0.5 ** o.mark);
    b.line([p, g.at(o.mark, 0)], { ink: 1, step: n + 2 });
    b.circle(p[0], p[1], 6, { fill: 1, ink: 1, step: n + 2 });
    b.tag(p, o.says ?? "?", 45, n + 2, true);
  }
  return b.finish(`Radioactive decay: the number left halves in every half life, ${n} half lives shown.`);
}

/** Binding energy per nucleon against mass number, through the measured values; `regions` adds fusion and fission arrows. */
export function bindingEnergy(o: { regions?: boolean; mark?: [a: number, says: string][] } = {}): FigurePicture {
  const b = board();
  const data: [number, number][] = [[2, 1.11], [3, 2.6], [4, 7.07], [6, 5.33], [9, 6.46], [12, 7.68], [16, 7.98], [28, 8.45], [40, 8.55], [56, 8.79], [84, 8.72], [120, 8.5], [160, 8.18], [200, 7.87], [238, 7.57]];
  const g = axes(b, [70, 45, 420, 220], [0, 250, 0, 10], ["A", "MeV"]);
  b.curve(data.map(([a, e]) => g.at(a, e)), { ink: 0, step: 1 });
  for (const v of [2, 4, 6, 8]) {
    b.line([[g.at(0, v)[0] - 5, g.at(0, v)[1]], g.at(0, v)]);
    b.tag(g.at(0, v), `${v}`, 180);
  }
  for (const a of [100, 200]) {
    b.line([g.at(a, 0), [g.at(a, 0)[0], g.at(a, 0)[1] + 5]]);
    b.tag(g.at(a, 0), `${a}`, -90);
  }
  (o.mark ?? [[4, "He"], [56, "Fe"], [238, "U"]]).forEach(([a, says], i) => {
    const next = data.findIndex(([x]) => x >= a);
    const [[x0, y0], [x1, y1]] = [data[Math.max(0, next - 1)], data[next < 0 ? data.length - 1 : next]];
    const e = x1 === x0 ? y1 : y0 + ((y1 - y0) * (a - x0)) / (x1 - x0);
    b.circle(...g.at(a, e), 5, { fill: 1, ink: 1, step: i + 2 });
    b.tag(g.at(a, e), says, 90, i + 2, true);
  });
  if (o.regions) {
    b.arrow(g.at(18, 4), g.at(55, 4), { ink: 1, step: 5 });
    b.tag(g.at(36, 4), "fusion", -90, 5, true);
    b.arrow(g.at(230, 4), g.at(150, 4), { ink: 1, step: 6 });
    b.tag(g.at(190, 4), "fission", -90, 6, true);
  }
  return b.finish("Binding energy per nucleon against mass number: it rises steeply, is greatest near iron, then falls slowly.");
}
