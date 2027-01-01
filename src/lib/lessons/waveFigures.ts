/**
 * Class slide pictures for waves, sound, oscillations, wave optics and ray optics.
 * Everything is placed from the numbers given. Lengths on screen are the drawing's
 * own units; each function says what is to scale.
 */
import { box, circle, figure, line, poly, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
type Look = { fill?: number; step?: number; dashed?: boolean; ink?: number; away?: Point };

const RAD = Math.PI / 180;
const num = (n: number, places = 2) => `${+n.toFixed(places)}`.replace(/^-/, "−");
const path = (at: Point[], look: Look = {}): Shape => ({ type: "line", at, ...look });
const curve = (f: (u: number) => Point, look: Look = {}, n = 160): Shape => path(Array.from({ length: n + 1 }, (_, i) => f(i / n)), look);
const dot = (x: number, y: number, look: Look = {}, r = 6): Shape => circle(x, y, r, { fill: 2, ...look });
const text = (x: number, y: number, t: string, side: "start" | "middle" | "end" = "middle", step?: number): Shape => words(x, y, t, { side, step });
const bold = (x: number, y: number, t: string, side: "start" | "middle" | "end" = "middle", step?: number): Shape => words(x, y, t, { side, step, bold: true });
/** A line with a head at `to`. */
function arrow(from: Point, to: Point, look: Look = {}, head = 11): Shape[] {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const wing = (s: number): Point => [to[0] - head * Math.cos(a + s), to[1] - head * Math.sin(a + s)];
  return [path([from, to], look), path([wing(0.45), to, wing(-0.45)], { ...look, dashed: false })];
}
/** A head half way along a ray. */
const onWay = (from: Point, to: Point, look: Look = {}): Shape => {
  const mid: Point = [(from[0] + to[0]) / 2 + (to[0] - from[0]) * 0.04, (from[1] + to[1]) / 2 + (to[1] - from[1]) * 0.04];
  return arrow(from, mid, look)[1];
};
const ray = (from: Point, to: Point, look: Look = { ink: 0 }): Shape[] => [path([from, to], look), onWay(from, to, look)];
/** A measuring line with a tick at each end. */
function span(a: Point, b: Point, look: Look = {}): Shape[] {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [nx, ny] = [(-(b[1] - a[1]) / d) * 7, ((b[0] - a[0]) / d) * 7];
  return [path([a, b], look), ...[a, b].map(([x, y]) => path([[x - nx, y - ny], [x + nx, y + ny]], look))];
}

/* ---------- travelling and standing waves ---------- */

/** One wave with λ and A marked. `cycles` 1.5 to 5. travellingWave({ wavelength: "λ = 40 cm", amplitude: "A = 2 cm", moves: "right" }) */
export function travellingWave(o: { cycles?: number; wavelength?: string; amplitude?: string; moves?: "left" | "right"; says?: string } = {}): FigurePicture {
  const cycles = Math.min(5, Math.max(1.5, o.cycles ?? 2.5));
  const [left, wide, mid, amp] = [30, 500, 130, 58];
  const lambda = wide / cycles;
  const y = (x: number) => mid - amp * Math.sin((2 * Math.PI * (x - left)) / lambda);
  const crest = left + lambda / 4;
  const trough = left + (3 * lambda) / 4;
  const way = o.moves ?? "right";
  return figure(
    `A wave ${cycles} wavelengths long, moving ${way}. One wavelength is marked from crest to crest and the amplitude from the middle line down to a trough.${o.says ? ` ${o.says}.` : ""}`,
    o.says ? 292 : 258,
    path([[left - 10, mid], [left + wide + 10, mid]], { dashed: true }),
    curve((u) => [left + u * wide, y(left + u * wide)], { ink: 0, step: 1 }),
    span([crest, mid - amp - 16], [crest + lambda, mid - amp - 16], { step: 2 }),
    bold(crest + lambda / 2, mid - amp - 40, o.wavelength ?? "λ", "middle", 2),
    arrow([trough, mid], [trough, mid + amp - 2], { ink: 1, step: 3 }),
    bold(trough, mid + amp + 24, o.amplitude ?? "A", "middle", 3),
    arrow(way === "right" ? [430, 236] : [530, 236], way === "right" ? [530, 236] : [430, 236], { step: 1 }),
    text(way === "right" ? 420 : 420, 236, "wave", "end", 1),
    o.says ? bold(280, 272, o.says) : [],
  );
}

/** Two waves of one frequency and their sum. addWaves(3, 4, 90) gives amplitude 5. */
export function addWaves(a1: number, a2: number, phaseDeg: number, says?: string): FigurePicture {
  const phase = phaseDeg * RAD;
  const total = Math.sqrt(Math.max(0, a1 * a1 + a2 * a2 + 2 * a1 * a2 * Math.cos(phase)));
  const k = 36 / Math.max(Math.abs(a1), Math.abs(a2), 1e-9);
  const [left, wide] = [110, 440];
  const wave = (mid: number, f: (t: number) => number, look: Look) => [path([[left, mid], [left + wide, mid]], { dashed: true }), curve((u) => [left + u * wide, mid - k * f(u * 4 * Math.PI)], look)];
  const one = (t: number) => a1 * Math.sin(t);
  const two = (t: number) => a2 * Math.sin(t + phase);
  const end = says ?? `amplitude of the sum = ${num(total)}`;
  return figure(
    `Two waves of amplitudes ${num(a1)} and ${num(a2)}, ${num(phaseDeg)}° apart in phase, and their sum of amplitude ${num(total)}.`,
    362,
    wave(44, one, { ink: 0, step: 1 }),
    text(8, 44, `A = ${num(a1)}`, "start", 1),
    wave(128, two, { ink: 0, step: 2 }),
    text(8, 128, `A = ${num(a2)}`, "start", 2),
    wave(250, (t) => one(t) + two(t), { ink: 1, step: 3 }),
    bold(8, 250, "sum", "start", 3),
    bold(280, 344, end, "middle", 3),
  );
}

/** Beats: two near notes add to a swelling and fading sound. Drawn schematically, two beats wide. beatsWave(256, 260) */
export function beatsWave(f1: number, f2: number, says?: string): FigurePicture {
  const n = +Math.abs(f1 - f2).toFixed(2);
  const [left, wide, mid, amp] = [30, 500, 138, 68];
  const env = (u: number) => amp * Math.abs(Math.cos(2 * Math.PI * u));
  const x = (u: number) => left + u * wide;
  const end = says ?? `beats per second = ${num(n)}`;
  return figure(
    `Notes of ${num(f1)} Hz and ${num(f2)} Hz together: the loudness swells and fades ${num(n)} times a second. Two beats are drawn.`,
    266,
    curve((u) => [x(u), mid - env(u) * Math.cos(2 * Math.PI * 26 * u)], { ink: 0, step: 1 }, 520),
    [1, -1].map((s) => curve((u) => [x(u), mid - s * env(u)], { ink: 1, dashed: true, step: 2 })),
    span([x(0.25), 46], [x(0.75), 46], { step: 3 }),
    bold(280, 22, n ? `one beat: ${num(1 / n, 3)} s` : "no beat", "middle", 3),
    bold(280, 244, end, "middle", 3),
    text(30, 244, `${num(f1)} Hz`, "start"),
    text(530, 244, `${num(f2)} Hz`, "end"),
  );
}

/** A string fixed at both ends in `loops` loops (harmonic = loops), N and A marked. stringWave(3, "L = 3λ/2") */
export function stringWave(loops: number, says?: string): FigurePicture {
  const p = Math.max(1, Math.min(12, Math.round(loops)));
  const [left, wide, mid, amp] = [40, 480, 100, 50];
  const at = (u: number, s: number): Point => [left + u * wide, mid - s * amp * Math.sin(p * Math.PI * u)];
  const end = says ?? (p === 1 ? "L = λ/2" : p % 2 ? `L = ${p}λ/2` : `L = ${p === 2 ? "" : p / 2}λ`);
  return figure(
    `A string fixed at both ends vibrating in ${p} loops: ${p + 1} nodes and ${p} antinodes. ${end}.`,
    232,
    [left, left + wide].map((x) => box(x === left ? x - 14 : x, mid - 46, 14, 92, { fill: 2 })),
    curve((u) => at(u, 1), { ink: 0, step: 1 }),
    curve((u) => at(u, -1), { ink: 0, dashed: true, step: 1 }),
    Array.from({ length: p + 1 }, (_, i) => [dot(left + (i * wide) / p, mid, { step: 2 }), bold(left + (i * wide) / p, mid + 74, "N", "middle", 2)]).flat(),
    Array.from({ length: p }, (_, i) => bold(left + ((i + 0.5) * wide) / p, mid - 74, "A", "middle", 3)),
    bold(280, 212, end),
  );
}

/**
 * Standing wave in a pipe. `harmonic` is the frequency as a multiple of the fundamental: a pipe closed at one end
 * takes only 1, 3, 5...; an open pipe takes any. pipeWave("closed", 3)
 */
export function pipeWave(kind: "open" | "closed", harmonic: number, says?: string): FigurePicture {
  const n = Math.max(1, Math.min(11, Math.round(harmonic)));
  if (kind === "closed" && n % 2 === 0) throw new Error("A closed pipe has only odd harmonics");
  const [left, wide, mid, amp] = [50, 460, 100, 40];
  const shape = (u: number) => (kind === "closed" ? Math.sin((n * Math.PI * u) / 2) : Math.cos(n * Math.PI * u));
  const at = (u: number, s: number): Point => [left + u * wide, mid - s * amp * shape(u)];
  const nodes = kind === "closed" ? Array.from({ length: (n + 1) / 2 }, (_, i) => (2 * i) / n) : Array.from({ length: n }, (_, i) => (2 * i + 1) / (2 * n));
  const anti = kind === "closed" ? Array.from({ length: (n + 1) / 2 }, (_, i) => (2 * i + 1) / n) : Array.from({ length: n + 1 }, (_, i) => i / n);
  const end = says ?? (kind === "closed" ? (n === 1 ? "L = λ/4" : `L = ${n}λ/4`) : n === 1 ? "L = λ/2" : n % 2 ? `L = ${n}λ/2` : `L = ${n === 2 ? "" : n / 2}λ`);
  return figure(
    `A pipe ${kind === "closed" ? "closed at one end" : "open at both ends"}, harmonic ${n}: ${nodes.length} node${nodes.length > 1 ? "s" : ""} and ${anti.length} antinode${anti.length > 1 ? "s" : ""}. ${end}.`,
    232,
    path([[left, mid - 50], [left + wide, mid - 50]]),
    path([[left, mid + 50], [left + wide, mid + 50]]),
    kind === "closed" ? box(left - 14, mid - 50, 14, 100, { fill: 2 }) : [],
    curve((u) => at(u, 1), { ink: 0, step: 1 }),
    curve((u) => at(u, -1), { ink: 0, dashed: true, step: 1 }),
    nodes.map((u) => [dot(left + u * wide, mid, { step: 2 }), bold(left + u * wide, mid + 74, "N", "middle", 2)]).flat(),
    anti.map((u) => bold(left + u * wide, mid - 74, "A", "middle", 3)),
    bold(280, 212, end),
  );
}

/** Resonance tube with its end correction, water levels to scale. resonanceTube({ l1: 16, l2: 50, e: 1 }) */
export function resonanceTube(o: { l1: number; l2?: number; e?: number; unit?: string; says?: string }): FigurePicture {
  const unit = o.unit ?? "cm";
  const e = o.e ?? 0;
  const longest = Math.max(o.l1, o.l2 ?? 0);
  const [top, deep] = [56, 200];
  const k = deep / (longest * 1.08);
  const foot = top + deep + 16;
  const tube = (cx: number, l: number, quarters: number, name: string, step: number): Shape[] => {
    const level = top + l * k;
    const mouth = top - Math.max(e * k, 0);
    const side = (s: number) => curve((u) => [cx + s * 26 * Math.sin((u * quarters * Math.PI) / 2), level - u * (level - mouth)], { ink: 0, dashed: s < 0, step });
    return [
      box(cx - 34, level, 68, foot - level, { fill: 0 }),
      path([[cx - 34, top], [cx - 34, foot], [cx + 34, foot], [cx + 34, top]]),
      side(1),
      side(-1),
      e ? path([[cx - 44, mouth], [cx + 44, mouth]], { dashed: true, ink: 1, step: step + 1 }) : path([[cx - 34, top], [cx - 34, top]]),
      ...span([cx + 52, top], [cx + 52, level], { step }),
      bold(cx + 64, (top + level) / 2, `${name} = ${num(l)} ${unit}`, "start", step),
    ];
  };
  const end = o.says ?? (e ? `end correction e = ${num(e)} ${unit}` : "antinode at the open end, node at the water");
  return figure(
    `A resonance tube. ${o.l2 ? `The first two resonances are at air column lengths ${num(o.l1)} and ${num(o.l2)} ${unit}` : `Resonance at an air column of ${num(o.l1)} ${unit}`}${e ? `, with an end correction of ${num(e)} ${unit}` : ""}.`,
    foot + 40,
    o.l2 ? [tube(80, o.l1, 1, "l₁", 1), tube(340, o.l2, 3, "l₂", 2)].flat() : tube(210, o.l1, 1, "l₁", 1),
    bold(280, foot + 22, end),
  );
}

/* ---------- oscillations ---------- */

const zig = (from: Point, to: Point, look: Look = {}, turns = 8, half = 12): Shape => {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const d = Math.hypot(dx, dy) || 1;
  const [nx, ny] = [(-dy / d) * half, (dx / d) * half];
  const at = (u: number, s: number): Point => [from[0] + dx * u + nx * s, from[1] + dy * u + ny * s];
  return path([from, at(0.08, 0), ...Array.from({ length: turns * 2 }, (_, i) => at(0.08 + (0.84 * (i + 0.5)) / (turns * 2), i % 2 ? -1 : 1)), at(0.92, 0), to], look);
};
const ceiling = (x1: number, x2: number, y: number): Shape[] => [box(x1, y - 12, x2 - x1, 12, { fill: 2 })];

/**
 * A mass on springs. x from −1 to 1 is how far it is displaced (right, or down): it slides there from rest.
 * `k` labels the springs (two for series and parallel). spring("horizontal", { x: 1, k: ["k"], m: "m", x_says: "x = A" })
 */
export function spring(kind: "horizontal" | "vertical" | "series" | "parallel", o: { x?: number; k?: string[]; m?: string; says?: string; shift?: string } = {}): FigurePicture {
  const x = Math.max(-1, Math.min(1, o.x ?? 0));
  const m = o.m ?? "m";
  const two = kind === "series" || kind === "parallel";
  const k = o.k ?? (two ? ["k₁", "k₂"] : ["k"]);
  const name = m.length * 13 + 24;
  const wide = Math.min(150, Math.max(70, name));
  const end = o.says ?? "";
  const alt = `A mass ${m} on ${two ? `two springs in ${kind}, ${k.join(" and ")}` : `a ${kind} spring, ${k[0]}`}${x ? `, displaced ${kind === "horizontal" ? (x > 0 ? "right" : "left") : x > 0 ? "down" : "up"} from rest` : ", at rest"}.${end ? ` ${end}.` : ""}`;
  if (kind === "horizontal") {
    const rest = 320;
    const far = 80;
    const cx = rest + x * far;
    return figure(
      alt,
      end ? 250 : 210,
      box(26, 46, 14, 114, { fill: 2 }),
      path([[40, 160], [540, 160]]),
      zig([40, 124], [cx - wide / 2, 124], { step: 1 }),
      { ...box(cx - wide / 2, 90, wide, 68, { fill: 0, step: 1 }), ...(x ? { away: [-x * far, 0] as Point } : {}) } as Shape,
      words(cx, 124, m, { bold: true, step: 1 }),
      bold((40 + cx - wide / 2) / 2, 82, k[0], "middle", 1),
      path([[rest, 40], [rest, 86]], { dashed: true }),
      path([[rest, 162], [rest, 178]], { dashed: true }),
      text(rest, 192, "rest", "middle"),
      x ? [...arrow([rest, 40], [cx, 40], { ink: 1, step: 2 }), bold(x > 0 ? cx + 14 : cx - 14, 40, o.shift ?? "x", x > 0 ? "start" : "end", 2)] : [],
      end ? bold(280, 232, end) : [],
    );
  }
  const far = 36;
  const restTop = kind === "series" ? 210 : 160;
  const top = restTop + x * far;
  const cx = 250;
  const springs: Shape[] =
    kind === "vertical"
      ? [zig([cx, 24], [cx, top], { step: 1 }, 7), bold(cx - 28, (24 + top) / 2, k[0], "end", 1)]
      : kind === "series"
        ? [
            zig([cx, 24], [cx, (24 + top) / 2], { step: 1 }, 5),
            zig([cx, (24 + top) / 2], [cx, top], { step: 2 }, 5),
            bold(cx - 28, 24 + (top - 24) / 4, k[0], "end", 1),
            bold(cx - 28, 24 + (3 * (top - 24)) / 4, k[1] ?? k[0], "end", 2),
          ]
        : [zig([cx - 40, 24], [cx - 40, top], { step: 1 }, 7), zig([cx + 40, 24], [cx + 40, top], { step: 2 }, 7), bold(cx - 68, (24 + top) / 2, k[0], "end", 1), bold(cx + 68, (24 + top) / 2, k[1] ?? k[0], "start", 2)];
  const bw = kind === "parallel" ? Math.max(wide, 120) : wide;
  const foot = restTop + far + 60;
  return figure(
    alt,
    foot + (end ? 44 : 12),
    ceiling(cx - 90, cx + 90, 24),
    springs,
    { ...box(cx - bw / 2, top, bw, 56, { fill: 0, step: 1 }), ...(x ? { away: [0, -x * far] as Point } : {}) } as Shape,
    words(cx, top + 28, m, { bold: true, step: 1 }),
    path([[cx + bw / 2 + 12, restTop], [470, restTop]], { dashed: true }),
    text(478, restTop, "rest", "start"),
    x ? [...arrow([420, restTop], [420, top], { ink: 1, step: 3 }), bold(420, top + (x > 0 ? 22 : -22), o.shift ?? "x", "middle", 3)] : [],
    end ? bold(280, foot + 24, end) : [],
  );
}

/**
 * A simple pendulum pulled to `angle` degrees (drawn at least 18° so it can be seen; the label says the true one).
 * `forces` adds mg and its two parts. pendulum({ angle: 30, length: "L = 1 m", forces: true })
 */
export function pendulum(o: { angle?: number; length?: string; bob?: string; angleSays?: string; forces?: boolean; says?: string } = {}): FigurePicture {
  const true_ = o.angle ?? 20;
  const a = Math.min(50, Math.max(18, Math.abs(true_))) * RAD;
  const [px, py, L] = [220, 30, 190];
  const B: Point = [px + L * Math.sin(a), py + L * Math.cos(a)];
  const along = (p: Point, deg: Point, d: number): Point => [p[0] + deg[0] * d, p[1] + deg[1] * d];
  const out: Point = [Math.sin(a), Math.cos(a)];
  const back: Point = [-Math.cos(a), Math.sin(a)];
  const G = 100;
  const bottom = o.forces ? B[1] + G + 30 : py + L + 30;
  const angle = o.angleSays ?? `θ = ${num(true_)}°`;
  return figure(
    `A simple pendulum${o.length ? `, ${o.length}` : ""}, pulled ${num(true_)}° from the vertical.${o.forces ? " Its weight mg is split into mg cos θ along the string and mg sin θ back towards the middle." : ""}${o.says ? ` ${o.says}.` : ""}`,
    bottom + (o.says ? 36 : 0),
    ceiling(px - 70, px + 70, py),
    path([[px, py], [px, py + (o.forces ? L - 70 : L + 12)]], { dashed: true }),
    o.forces ? [] : curve((u) => [px + L * Math.sin(-a + 2 * a * u), py + L * Math.cos(-a + 2 * a * u)], { dashed: true }),
    path([[px, py], B], { step: 1 }),
    circle(B[0], B[1], 16, { fill: 0, step: 1 }),
    curve((u) => [px + 46 * Math.sin(a * u), py + 46 * Math.cos(a * u)], { ink: 1, step: 2 }),
    bold(px - 16, py + 44, angle, "end", 2),
    o.length ? bold(px + (L / 2) * Math.sin(a) + 22, py + (L / 2) * Math.cos(a) - 10, o.length, "start", 1) : [],
    o.bob ? text(B[0] + 26, B[1] - 4, o.bob, "start", 1) : [],
    o.forces
      ? [
          ...arrow(B, [B[0], B[1] + G], { ink: 1, step: 3 }),
          bold(B[0] - 10, B[1] + G + 4, "mg", "end", 3),
          ...arrow(B, along(B, out, G * Math.cos(a)), { ink: 0, step: 4 }),
          bold(along(B, out, G * Math.cos(a))[0] + 14, along(B, out, G * Math.cos(a))[1], "mg cos θ", "start", 4),
          ...arrow(B, along(B, back, G * Math.sin(a)), { ink: 0, step: 5 }),
          bold(along(B, back, G * Math.sin(a))[0] - 12, along(B, back, G * Math.sin(a))[1] + 10, "mg sin θ", "end", 5),
        ]
      : [],
    o.says ? bold(280, bottom + 16, o.says) : [],
  );
}

/**
 * The reference circle: a point on a circle and its shadow on a diameter, which does the SHM.
 * axis "x" gives x = A cos θ, axis "y" gives y = A sin θ. shmCircle(60, { lines: ["θ = 60°", "x = A/2"] })
 */
export function shmCircle(angleDeg: number, o: { axis?: "x" | "y"; lines?: string[] } = {}): FigurePicture {
  const axis = o.axis ?? "x";
  const a = angleDeg * RAD;
  const [cx, cy, r] = [150, 150, 100];
  const P: Point = [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  // The letter stands clear of the two axes.
  const near = Math.round(angleDeg / 90) * 90;
  const b = (Math.abs(angleDeg - near) < 14 ? near + 14 : angleDeg) * RAD;
  const S: Point = axis === "x" ? [P[0], cy] : [cx, P[1]];
  const value = axis === "x" ? Math.cos(a) : Math.sin(a);
  const lines = o.lines ?? [`θ = ${num(angleDeg)}°`, `${axis} = ${num(value)} A`];
  return figure(
    `The reference circle of radius A. The point P is at ${num(angleDeg)}°, and its shadow on the ${axis === "x" ? "horizontal" : "vertical"} diameter is ${num(value)} of the amplitude from the middle.`,
    300,
    circle(cx, cy, r),
    path([[cx - r - 20, cy], [cx + r + 20, cy]]),
    path([[cx, cy - r - 20], [cx, cy + r + 20]]),
    path([[cx, cy], P], { ink: 0, step: 1 }),
    dot(P[0], P[1], { step: 1, fill: 0 }),
    bold(cx + (r + 24) * Math.cos(b), cy - (r + 24) * Math.sin(b), "P", "middle", 1),
    path([P, S], { dashed: true, step: 2 }),
    path([[cx, cy], S], { ink: 1, step: 3 }),
    dot(S[0], S[1], { step: 3, fill: 1 }, 8),
    lines.map((t, i) => bold(310, 110 + i * 40, t, "start", i + 1)),
  );
}

const WAVES = {
  x: (t: number) => Math.sin(t),
  v: (t: number) => Math.cos(t),
  a: (t: number) => -Math.sin(t),
};
const NAMES = { x: "displacement", v: "velocity", a: "acceleration" };

/** x, v and a against time over one period, one under another, from x = A sin ωt. shmCurves(["x", "v"]) */
export function shmCurves(show: ("x" | "v" | "a")[] = ["x", "v", "a"], o: { phaseDeg?: number; mark?: number } = {}): FigurePicture {
  const [left, wide, row, amp] = [60, 470, 92, 32];
  const phase = (o.phaseDeg ?? 0) * RAD;
  const foot = 8 + row * show.length;
  const x = (u: number) => left + u * wide;
  return figure(
    `${show.map((s) => NAMES[s]).join(", ")} against time over one period of SHM.`,
    foot + 40,
    [0.25, 0.5, 0.75, 1].map((u) => path([[x(u), 8], [x(u), foot]], { dashed: true })),
    show.map((name, i) => {
      const mid = 8 + row * i + row / 2;
      return [
        path([[left, mid], [left + wide, mid]]),
        path([[left, mid - amp - 6], [left, mid + amp + 6]]),
        curve((u) => [x(u), mid - amp * WAVES[name](2 * Math.PI * u + phase)], { ink: i % 2, step: i + 1 }),
        bold(left - 18, mid, name, "end", i + 1),
      ];
    }).flat(),
    ["T/4", "T/2", "3T/4", "T"].map((t, i) => text(x((i + 1) / 4), foot + 22, t)),
    o.mark === undefined ? [] : path([[x(o.mark), 8], [x(o.mark), foot]], { ink: 1, step: show.length + 1 }),
  );
}

/** Kinetic, potential and total energy, against displacement or against time. `at` marks x/A (or t/T). shmEnergy("x", 0.5) */
export function shmEnergy(against: "x" | "t", at?: number): FigurePicture {
  const [left, wide, top, foot] = [50, 390, 44, 220];
  const high = foot - top;
  const x = (u: number) => left + u * wide;
  const pe = (u: number) => (against === "x" ? (2 * u - 1) ** 2 : Math.sin(2 * Math.PI * u) ** 2);
  const U = at === undefined ? undefined : against === "x" ? (at + 1) / 2 : at;
  const ticks = against === "x" ? ["−A", "0", "+A"] : ["0", "T/2", "T"];
  const right = against === "x" ? ["PE", "KE"] : ["KE", "PE"];
  return figure(
    `Energy in SHM against ${against === "x" ? "displacement" : "time"}: potential and kinetic energy change into each other and their total stays the same.`,
    270,
    path([[left, foot], [left + wide, foot]]),
    path([[against === "x" ? x(0.5) : left, foot], [against === "x" ? x(0.5) : left, top - 20]]),
    path([[left, top], [x(1), top]], { dashed: true, step: 3 }),
    curve((u) => [x(u), foot - high * pe(u)], { ink: 0, step: 1 }),
    curve((u) => [x(u), foot - high * (1 - pe(u))], { ink: 1, step: 2 }),
    ticks.map((t, i) => text(x(i / 2), foot + 26, t)),
    bold(x(1) + 14, top, "total E", "start", 3),
    bold(x(1) + 14, top + 34, right[0], "start", against === "x" ? 1 : 2),
    bold(x(1) + 14, foot - 16, right[1], "start", against === "x" ? 2 : 1),
    U === undefined
      ? []
      : [path([[x(U), top], [x(U), foot]], { dashed: true, step: 4 }), dot(x(U), foot - high * pe(U), { step: 4, fill: 0 }), dot(x(U), foot - high * (1 - pe(U)), { step: 4, fill: 1 })],
  );
}

/* ---------- sound: Doppler ---------- */

/**
 * A source S on the left and an observer O on the right. For each, 1 moves towards the other, −1 moves away, 0 rests.
 * The wavefronts crowd ahead of a moving source. doppler(1, 0, { source: "20 m/s" })
 */
export function doppler(source: 1 | 0 | -1, observer: 1 | 0 | -1, o: { source?: string; observer?: string; says?: string } = {}): FigurePicture {
  const [S, O, mid, r] = [190, 430, 116, 28];
  const v = 0.45 * source;
  const moving = (m: number) => (m === 1 ? "moves towards" : m === -1 ? "moves away from" : "rests, facing");
  const motion = (x: number, m: number, towards: 1 | -1, says: string | undefined, name: string): Shape[] => {
    const label = says ?? (m ? "moving" : "at rest");
    const dir = m * towards;
    return [bold(x, 246, name), ...(m ? arrow([x - 34 * dir, 272], [x + 34 * dir, 272], { ink: 1, step: 5 }) : []), text(x, 300, label)];
  };
  return figure(
    `The source ${moving(source)} the observer, and the observer ${moving(observer)} the source.${source ? " The wavefronts are crowded ahead of the source and spread out behind it." : ""}${o.says ? ` ${o.says}.` : ""}`,
    o.says ? 350 : 318,
    [4, 3, 2, 1].map((k) => circle(S - k * r * v, mid, k * r, { step: 5 - k })),
    dot(S, mid, { fill: 0 }, 10),
    dot(O, mid, { fill: 1 }, 10),
    motion(S, source, 1, o.source, "S"),
    motion(O, observer, -1, o.observer, "O"),
    o.says ? bold(280, 334, o.says) : [],
  );
}

/* ---------- wave optics ---------- */

/** Young's two slits with the fringes on the screen. doubleSlit({ d: "d = 1 mm", D: "D = 1 m", beta: "β = 0.5 mm", order: 2 }) */
export function doubleSlit(o: { d?: string; D?: string; beta?: string; order?: number; says?: string } = {}): FigurePicture {
  const [slit, screen, mid, gap, b] = [180, 360, 130, 30, 30];
  const order = o.order === undefined ? undefined : Math.max(-3, Math.min(3, Math.round(o.order)));
  const P: Point = [screen, mid - (order ?? 1) * b];
  return figure(
    `Young's double slit: two slits ${o.d ?? "d"} apart, a screen ${o.D ?? "D"} away with evenly spaced bright and dark fringes.${order === undefined ? "" : ` The point P is on bright fringe ${Math.abs(order)}.`}`,
    o.says ? 316 : 282,
    [20, 40, 60].map((x) => path([[x, mid - 60], [x, mid + 60]], { step: 1 })),
    path([[slit, 20], [slit, mid - gap - 7]]),
    path([[slit, mid - gap + 7], [slit, mid + gap - 7]]),
    path([[slit, mid + gap + 7], [slit, 240]]),
    path([[screen, 20], [screen, 240]]),
    Array.from({ length: 7 }, (_, i) => box(screen + 4, mid + (i - 3) * b - 8, 30, 16, { fill: 0, step: 3 })),
    ray([slit, mid - gap], P, { ink: 0, step: 2 }),
    ray([slit, mid + gap], P, { ink: 1, step: 2 }),
    bold(slit - 12, mid - gap, "S₁", "end"),
    bold(slit - 12, mid + gap, "S₂", "end"),
    o.d ? text(slit - 12, mid, o.d, "end") : [],
    span([slit, 252], [screen, 252]),
    bold((slit + screen) / 2, 268, o.D ?? "D"),
    order === undefined ? [] : bold(screen - 8, P[1] + ((order ?? 1) < 0 ? 20 : -18), "P", "end", 2),
    text(screen + 44, mid, "n = 0", "start", 3),
    text(screen + 44, mid - 2 * b, "n = 2", "start", 3),
    o.beta ? [...span([screen + 44, mid + b], [screen + 44, mid + 2 * b], { step: 4 }), bold(screen + 58, mid + 1.5 * b, o.beta, "start", 4)] : [],
    o.says ? bold(280, 300, o.says) : [],
  );
}

/**
 * Brightness across the screen, with the bands under it. "double": equal bright fringes. "single": a central
 * maximum twice as wide as the others, which fade. fringePattern("single", { says: "width = 2λD/a" })
 */
export function fringePattern(kind: "double" | "single", o: { says?: string; ticks?: string[] } = {}): FigurePicture {
  const [left, wide, base, high] = [20, 520, 150, 125];
  // u runs −3..3 in units of the fringe width (double) or of λD/a (single).
  const I = (u: number) => {
    if (kind === "double") return Math.cos(Math.PI * u) ** 2;
    const t = Math.PI * u;
    return Math.abs(t) < 1e-6 ? 1 : (Math.sin(t) / t) ** 2;
  };
  // The side peaks of one slit are lifted so a class can see them.
  const tall = (u: number) => (kind === "single" ? Math.sqrt(I(u)) : I(u));
  const x = (u: number) => left + ((u + 3) / 6) * wide;
  const ticks = o.ticks ?? (kind === "double" ? ["−2β", "−β", "0", "β", "2β"] : ["−2λD/a", "−λD/a", "0", "λD/a", "2λD/a"]);
  const bands = kind === "double" ? [-2, -1, 0, 1, 2].map((c) => [c - 0.22, c + 0.22]) : [[-0.7, 0.7], [1.2, 1.75], [-1.75, -1.2], [2.25, 2.7], [-2.7, -2.25]];
  return figure(
    kind === "double"
      ? "Double slit: bright fringes of equal brightness and equal width, evenly spaced."
      : "Single slit: a wide, bright central maximum and much fainter side maxima half as wide, with dark minima between.",
    o.says ? 282 : 248,
    path([[left, base], [left + wide, base]]),
    curve((u) => [x(6 * u - 3), base - high * tall(6 * u - 3)], { ink: 0, step: 1 }, 300),
    bands.map(([a, b], i) => box(x(a), 162, x(b) - x(a), 36, { fill: kind === "single" && i ? 2 : 0, step: 2 })),
    ticks.map((t, i) => text(x(i - 2), 222, t, "middle", 3)),
    o.says ? bold(280, 264, o.says) : [],
  );
}

/** Two parallel rays leaving two slits at `angle` to the straight-ahead line: the extra path is d sin θ. pathDifference({ angle: 30 }) */
export function pathDifference(o: { angle?: number; d?: string; says?: string; angleSays?: string } = {}): FigurePicture {
  const true_ = o.angle ?? 30;
  const t = Math.min(45, Math.max(18, Math.abs(true_))) * RAD;
  const [x, y1, y2] = [110, 110, 230];
  const u: Point = [Math.cos(t), -Math.sin(t)];
  const along = (p: Point, s: number): Point => [p[0] + u[0] * s, p[1] + u[1] * s];
  const F = along([x, y2], (y2 - y1) * Math.sin(t));
  return figure(
    `Two parallel rays from slits ${o.d ?? "d"} apart, at ${num(true_)}° to the straight-ahead direction. A perpendicular from the upper slit cuts off the extra path d sin θ of the lower ray.`,
    o.says ? 312 : 278,
    path([[x, 30], [x, y1 - 7]]),
    path([[x, y1 + 7], [x, y2 - 7]]),
    path([[x, y2 + 7], [x, 260]]),
    [y1, y2].map((y) => path([[x, y], [x + 120, y]], { dashed: true })),
    ray([x, y1], along([x, y1], 140), { ink: 0, step: 1 }),
    ray(F, along([x, y2], 260), { ink: 0, step: 1 }),
    path([[x, y1], F], { dashed: true, step: 2 }),
    path([[x, y2], F], { ink: 1, step: 3 }),
    bold(x - 14, (y1 + y2) / 2, o.d ?? "d", "end"),
    bold(x + 14, y2 + 24, "d sin θ", "start", 3),
    curve((k) => [x + 44 * Math.cos(k * t), y1 - 44 * Math.sin(k * t)], { ink: 1, step: 1 }),
    text(x - 12, y1 - 40, o.angleSays ?? `θ = ${num(true_)}°`, "end", 1),
    o.says ? bold(280, 294, o.says) : [],
  );
}

/** Light through a polariser and then an analyser turned by `angle`. polaroids(60, { after: "I₀/8" }) */
export function polaroids(angle: number, o: { before?: string; between?: string; after?: string; says?: string } = {}): FigurePicture {
  const [mid, r] = [112, 52];
  const disc = (cx: number, deg: number, step: number): Shape[] => {
    const a = deg * RAD;
    const d: Point = [Math.sin(a), -Math.cos(a)];
    return [
      circle(cx, mid, r, { fill: 2, step }),
      ...[-30, -10, 10, 30].map((off) => {
        const h = Math.sqrt(r * r - off * off);
        const c: Point = [cx - d[1] * off, mid + d[0] * off];
        return path([[c[0] - d[0] * h, c[1] - d[1] * h], [c[0] + d[0] * h, c[1] + d[1] * h]], { step });
      }),
    ];
  };
  const cos2 = Math.cos(angle * RAD) ** 2;
  return figure(
    `Unpolarised light passes a polariser, then an analyser turned ${num(angle)}° from it. Half the light passes the first, and the fraction cos² of the angle, ${num(cos2)}, of that passes the second.`,
    o.says ? 272 : 236,
    arrow([16, mid], [106, mid], { ink: 1, step: 1 }),
    disc(170, 0, 1),
    arrow([234, mid], [316, mid], { ink: 1, step: 2 }),
    disc(380, angle, 3),
    arrow([444, mid], [540, mid], { ink: 1, step: 4 }),
    bold(60, 196, o.before ?? "I₀", "middle", 1),
    bold(276, 196, o.between ?? "I₀/2", "middle", 2),
    bold(495, 196, o.after ?? "I", "middle", 4),
    bold(380, 32, `${num(angle)}°`, "middle", 3),
    text(170, 32, "0°", "middle", 1),
    o.says ? bold(280, 250, o.says) : [],
  );
}

/* ---------- rays at a surface ---------- */

const REACH = 118;
const angles = (lines: string[], x = 384): Shape[] => lines.map((t, i) => bold(x, 96 + i * 36, t, "start", i + 1));

/**
 * A ray going from medium n1 into n2 at angle i to the normal: reflected and refracted rays, or total internal
 * reflection past the critical angle. Total internal reflection: refraction(1.5, 1, 60)
 */
export function refraction(n1: number, n2: number, i: number, o: { lines?: string[] } = {}): FigurePicture {
  const [x, y] = [190, 136];
  const a = Math.min(85, Math.max(0, i)) * RAD;
  const s = (n1 / n2) * Math.sin(a);
  const tir = s > 1;
  const r = tir ? 0 : Math.asin(Math.min(1, s));
  const from: Point = [x - REACH * Math.sin(a), y - REACH * Math.cos(a)];
  const lines = o.lines ?? [`i = ${num(i, 1)}°`, tir ? `C = ${num(Math.asin(n2 / n1) / RAD, 1)}°` : `r = ${num(r / RAD, 1)}°`];
  return figure(
    `A ray meets the boundary between a medium of index ${num(n1)} and one of ${num(n2)} at ${num(i)}° to the normal. ${tir ? "This is past the critical angle, so it is totally reflected." : `It refracts at ${num(r / RAD, 1)}°.`}`,
    tir ? 304 : 280,
    box(20, y, 340, 128, n2 > n1 ? { fill: 2 } : {}),
    n1 > n2 ? box(20, 8, 340, y - 8, { fill: 2 }) : path([[20, y], [360, y]]),
    path([[x, 16], [x, 256]], { dashed: true }),
    ray(from, [x, y], { ink: 0, step: 1 }),
    ray([x, y], [x + REACH * Math.sin(a), y - REACH * Math.cos(a)], tir ? { ink: 1, step: 2 } : { dashed: true, step: 2 }),
    tir ? [] : ray([x, y], [x + 112 * Math.sin(r), y + 112 * Math.cos(r)], { ink: 1, step: 2 }),
    text(28, 30, `n = ${num(n1)}`, "start"),
    text(28, 246, `n = ${num(n2)}`, "start"),
    angles(lines),
    tir ? bold(190, 286, "total reflection", "middle", 3) : [],
  );
}

/** A ray through a parallel glass slab: it leaves parallel to how it entered, shifted sideways. glassSlab(1.5, 45) */
export function glassSlab(n: number, i: number, o: { lines?: string[] } = {}): FigurePicture {
  const a = Math.min(65, Math.max(5, i)) * RAD;
  const r = Math.asin(Math.sin(a) / n);
  const [x, top, bottom, h] = [170, 86, 206, 70];
  const x2 = x + (bottom - top) * Math.tan(r);
  const end: Point = [x2 + h * Math.tan(a), bottom + h];
  const straight: Point = [x + (bottom + h - top) * Math.tan(a), bottom + h];
  return figure(
    `A ray enters a parallel slab of index ${num(n)} at ${num(i)}°, refracts at ${num(r / RAD, 1)}° and leaves parallel to its first direction, shifted sideways.`,
    288,
    box(10, top, 400, bottom - top, { fill: 2 }),
    path([[x, 14], [x, 150]], { dashed: true }),
    path([[x, top], straight[0] > 550 ? [x + (550 - x), top + (550 - x) / Math.tan(a)] : straight], { dashed: true, step: 3 }),
    ray([x - h * Math.tan(a), top - h], [x, top], { ink: 0, step: 1 }),
    ray([x, top], [x2, bottom], { ink: 1, step: 2 }),
    ray([x2, bottom], end, { ink: 0, step: 3 }),
    (o.lines ?? [`i = ${num(i, 1)}°`, `r = ${num(r / RAD, 1)}°`, `n = ${num(n)}`]).map((t, k) => bold(424, 110 + k * 36, t, "start", k + 1)),
  );
}

/** A prism of angle A: the path of a ray meeting the first face at i, with the deviation. prism(60, 1.5, 48.6) */
export function prism(A: number, n: number, i: number, o: { lines?: string[] } = {}): FigurePicture {
  const h = (Math.min(75, Math.max(20, A)) / 2) * RAD;
  const a = Math.min(85, Math.max(0, i)) * RAD;
  const [ax, ay, side] = [200, 30, 200];
  const apex: Point = [ax, ay];
  const B: Point = [ax - side * Math.sin(h), ay + side * Math.cos(h)];
  const C: Point = [ax + side * Math.sin(h), ay + side * Math.cos(h)];
  const P: Point = [ax - 100 * Math.sin(h), ay + 100 * Math.cos(h)];
  const r1 = Math.asin(Math.sin(a) / n);
  const r2 = 2 * h - r1;
  // Screen angles, downwards positive.
  const inside = h - r1;
  const d: Point = [Math.cos(inside), Math.sin(inside)];
  const face: Point = [C[0] - apex[0], C[1] - apex[1]];
  const cross = d[0] * face[1] - d[1] * face[0];
  const t = ((apex[0] - P[0]) * face[1] - (apex[1] - P[1]) * face[0]) / cross;
  const Q: Point = [P[0] + d[0] * t, P[1] + d[1] * t];
  const s = n * Math.sin(r2);
  const out = s <= 1;
  const e = out ? Math.asin(s) : 0;
  const going = out ? -h + e : Math.PI - h - r2;
  const R: Point = [Q[0] + (out ? 105 : 60) * Math.cos(going), Q[1] + (out ? 105 : 60) * Math.sin(going)];
  const first = h - a;
  const S: Point = [P[0] - 105 * Math.cos(first), P[1] - 105 * Math.sin(first)];
  const dev = (a + e) / RAD - (2 * h) / RAD;
  const lines = o.lines ?? [`A = ${num(A)}°`, `i = ${num(i, 1)}°`, out ? `e = ${num(e / RAD, 1)}°` : "no way out", out ? `δ = ${num(dev, 1)}°` : "reflected"];
  // The first direction carried on, stopped below the letter at the apex.
  const carry = Math.min(210, Math.sin(first) < 0 ? (P[1] - 38) / -Math.sin(first) : 210);
  const onward: Point = [P[0] + carry * Math.cos(first), P[1] + carry * Math.sin(first)];
  const height = Math.max(B[1], S[1], R[1], out ? onward[1] : 0) + 30;
  return figure(
    `A prism of angle ${num(A)}° and index ${num(n)}. A ray meets it at ${num(i)}°${out ? ` and leaves at ${num(e / RAD, 1)}°, deviated by ${num(dev, 1)}°` : " and is totally reflected at the second face"}.`,
    height,
    poly([apex, C, B], { fill: 2 }),
    ray(S, P, { ink: 0, step: 1 }),
    ray(P, Q, { ink: 1, step: 2 }),
    ray(Q, R, { ink: 0, step: 3 }),
    out ? path([P, onward], { dashed: true, step: 4 }) : [],
    bold(ax, 16, "A"),
    angles(lines, 398),
  );
}

/** Brewster's angle: the reflected ray is fully polarised and at 90° to the refracted ray. brewster(1.5) */
export function brewster(n: number, o: { lines?: string[] } = {}): FigurePicture {
  const a = Math.atan(n);
  const r = Math.PI / 2 - a;
  const [x, y] = [190, 136];
  const R: Point = [x + REACH * Math.sin(a), y - REACH * Math.cos(a)];
  const T: Point = [x + 112 * Math.sin(r), y + 112 * Math.cos(r)];
  const u: Point = [Math.sin(a) * 20, -Math.cos(a) * 20];
  const v: Point = [Math.sin(r) * 20, Math.cos(r) * 20];
  return figure(
    `Light meets a surface of index ${num(n)} at the Brewster angle ${num(a / RAD, 1)}°. The reflected ray is plane polarised and makes 90° with the refracted ray.`,
    280,
    box(20, y, 340, 128, { fill: 2 }),
    path([[x, 16], [x, 256]], { dashed: true }),
    ray([x - REACH * Math.sin(a), y - REACH * Math.cos(a)], [x, y], { ink: 0, step: 1 }),
    ray([x, y], R, { ink: 1, step: 2 }),
    [0.45, 0.75].map((k) => dot(x + (R[0] - x) * k, y + (R[1] - y) * k, { step: 3 }, 5)),
    ray([x, y], T, { ink: 0, step: 2 }),
    poly([[x, y], [x + u[0], y + u[1]], [x + u[0] + v[0], y + u[1] + v[1]], [x + v[0], y + v[1]]], { step: 4 }),
    text(28, 246, `n = ${num(n)}`, "start"),
    angles(o.lines ?? [`i = ${num(a / RAD, 1)}°`, `r = ${num(r / RAD, 1)}°`, "tan i = n"]),
  );
}

/** Wavefronts (lines) with the rays that cross them at right angles. wavefronts("spherical") */
export function wavefronts(kind: "plane" | "spherical" | "converging"): FigurePicture {
  const name = { plane: "plane wavefronts: source far away", spherical: "spherical wavefronts: point source", converging: "converging wavefronts: after a convex lens" }[kind];
  const [mid, arc] = [110, 40 * RAD];
  const fronts: Shape[] =
    kind === "plane"
      ? [150, 210, 270, 330, 390].map((x, i) => path([[x, mid - 85], [x, mid + 85]], { ink: 0, step: i + 1 }))
      : [60, 110, 160, 210, 260].map((rad, i) =>
          curve((u) => {
            const t = -arc + 2 * arc * u;
            const R = kind === "spherical" ? rad : 320 - rad;
            return [kind === "spherical" ? 100 + R * Math.cos(t) : 450 - R * Math.cos(t), mid + R * Math.sin(t)];
          }, { ink: 0, step: i + 1 }),
        );
  const rays =
    kind === "plane"
      ? [-55, 0, 55].map((dy) => ray([90, mid + dy], [460, mid + dy], { step: 1 }))
      : [-30, 0, 30].map((deg) => {
          const t = deg * RAD;
          return kind === "spherical" ? ray([100, mid], [100 + 310 * Math.cos(t), mid + 310 * Math.sin(t)], { step: 1 }) : ray([450 - 310 * Math.cos(t), mid + 310 * Math.sin(t)], [450, mid], { step: 1 });
        });
  const height = kind === "plane" ? 252 : 392;
  const shift = kind === "plane" ? 0 : 70;
  const drawn = [rays.flat(), fronts].flat().map((s): Shape => (s.type === "line" ? { ...s, at: s.at.map(([x, y]) => [x, y + shift]) } : s));
  return figure(
    `${name[0].toUpperCase()}${name.slice(1)}. The rays cross every wavefront at right angles.`,
    height,
    drawn,
    kind === "plane" ? [] : dot(kind === "spherical" ? 100 : 450, mid + shift, { fill: 0 }, 8),
    bold(280, height - 20, name),
  );
}

/** Huygens: a plane wavefront AB turning into CD as it refracts from medium 1 to medium 2 (index n). wavefrontRefraction(1.5, 45) */
export function wavefrontRefraction(n: number, i: number, o: { lines?: string[] } = {}): FigurePicture {
  const a = Math.min(65, Math.max(20, i)) * RAD;
  const r = Math.asin(Math.min(1, Math.sin(a) / n));
  const [y, AC] = [140, 170];
  const A: Point = [130, y];
  const C: Point = [A[0] + AC, y];
  const d1: Point = [Math.sin(a), Math.cos(a)];
  const d2: Point = [Math.sin(r), Math.cos(r)];
  const B: Point = [C[0] - d1[0] * AC * Math.sin(a), C[1] - d1[1] * AC * Math.sin(a)];
  const D: Point = [A[0] + d2[0] * AC * Math.sin(r), A[1] + d2[1] * AC * Math.sin(r)];
  const back = (p: Point, len: number): Point => [p[0] - d1[0] * len, p[1] - d1[1] * len];
  const on = (p: Point, len: number): Point => [p[0] + d2[0] * len, p[1] + d2[1] * len];
  return figure(
    `A plane wavefront AB meets a surface at ${num(i)}° and becomes the wavefront CD in the second medium, bent to ${num(r / RAD, 1)}°. The wave goes from B to C in the time it goes from A to D.`,
    320,
    box(20, y, 360, 150, n > 1 ? { fill: 2 } : {}),
    ray(back(A, 90), A, { step: 1 }),
    ray(B, C, { step: 2 }),
    path([A, B], { ink: 0, step: 1 }),
    path([C, D], { ink: 1, step: 3 }),
    ray(D, on(D, 60), { step: 4 }),
    ray(C, on(C, 80), { step: 4 }),
    bold(A[0] - 14, y + 20, "A", "end", 1),
    bold(B[0] + 12, B[1] - 14, "B", "start", 1),
    bold(C[0] + 16, y - 16, "C", "start", 2),
    bold(D[0] - 14, D[1] + 12, "D", "end", 3),
    angles(o.lines ?? [`i = ${num(i, 1)}°`, `r = ${num(r / RAD, 1)}°`, "BC = v₁t", "AD = v₂t"], 420),
  );
}

/* ---------- mirrors and lenses ---------- */

type Optic = "concave mirror" | "convex mirror" | "convex lens" | "concave lens";
/** Keeps a ray inside the drawing. */
function clip(a: Point, b: Point, height: number): Point {
  let t = 1;
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  if (b[0] > 552) t = Math.min(t, (552 - a[0]) / dx);
  if (b[0] < 8) t = Math.min(t, (8 - a[0]) / dx);
  if (b[1] > height) t = Math.min(t, (height - a[1]) / dy);
  if (b[1] < 8) t = Math.min(t, (8 - a[1]) / dy);
  return [a[0] + dx * t, a[1] + dy * t];
}

/**
 * A spherical mirror or a thin lens with the image placed by the formula, to scale along the axis. `u` (object
 * distance) and `f` (focal length) are plain positive sizes. rayImage("concave mirror", 30, 10) gives v = 15.
 * Labels: O object, I image, F focus, C centre (2F). `says` is a line underneath.
 */
export function rayImage(kind: Optic, u: number, f: number, o: { says?: string } = {}): FigurePicture {
  const lens = kind.endsWith("lens");
  const F = kind === "concave mirror" || kind === "convex lens" ? Math.abs(f) : -Math.abs(f);
  const obj = Math.abs(u);
  const inv = 1 / F - 1 / obj;
  const v = Math.abs(inv) < 1e-9 ? Infinity : 1 / inv;
  const far = Math.abs(v) > 5 * Math.max(obj, Math.abs(F));
  const m = far ? 0 : -v / obj;
  // Places along the axis from the optic, right positive, in the units of u and f. Light comes from the left.
  const xo = -obj;
  const xi = far ? 0 : lens ? v : -v;
  const focus = lens ? [F, -F] : [-F];
  const centre = lens ? [] : [-2 * F];
  const places = [0, xo, xi, ...focus, ...centre];
  let [low, high] = [Math.min(...places), Math.max(...places)];
  const room = (high - low) * 0.12;
  if (high < room) high = room;
  if (low > -room) low = -room;
  const k = 490 / (high - low);
  const X = (z: number) => 35 + (z - low) * k;
  const P = X(0);
  const [axis, bottom] = [150, 278];
  const h = far ? 55 : Math.min(55, 105 / Math.max(Math.abs(m), 1e-9));
  const tip: Point = [X(xo), axis - h];
  const image: Point = [X(xi), axis - m * h];
  const real = v > 0;
  // Ray 1 runs parallel to the axis and then through a focus; ray 2 goes to the middle of the optic.
  const out = lens ? 1 : -1;
  const hits: Point[] = [[P, tip[1]], [P, axis]];
  const rays = hits.flatMap((Q, n): Shape[] => {
    const ink = { ink: n, step: n + 2 };
    let dir: Point;
    if (far) dir = lens ? [P - tip[0], axis - tip[1]] : [tip[0] - P, axis - tip[1]];
    else {
      dir = [image[0] - Q[0], image[1] - Q[1]];
      if (dir[0] * out < 0) dir = [-dir[0], -dir[1]];
    }
    const len = Math.hypot(...dir) || 1;
    const reach = !far && real ? Math.hypot(image[0] - Q[0], image[1] - Q[1]) + 60 : 170;
    const end = clip(Q, [Q[0] + (dir[0] / len) * reach, Q[1] + (dir[1] / len) * reach], bottom);
    return [...ray(tip, Q, ink), ...ray(Q, end, ink), ...(!far && !real ? [path([Q, clip(Q, image, bottom)], { ink: n, dashed: true, step: n + 2 })] : [])];
  });
  const bulge = kind === "convex lens" ? 1 : -1;
  const shape: Shape[] = lens
    ? kind === "convex lens"
      ? [poly([...Array.from({ length: 21 }, (_, i): Point => [P + 13 * Math.sin((Math.PI * i) / 20), axis - 110 + 11 * i]), ...Array.from({ length: 21 }, (_, i): Point => [P - 13 * Math.sin((Math.PI * i) / 20), axis + 110 - 11 * i])], { fill: 2 })]
      : [poly([...Array.from({ length: 21 }, (_, i): Point => [P + 15 - 11 * Math.sin((Math.PI * i) / 20), axis - 110 + 11 * i]), ...Array.from({ length: 21 }, (_, i): Point => [P - 15 + 11 * Math.sin((Math.PI * i) / 20), axis + 110 - 11 * i])], { fill: 2 })]
    : [
        curve((t) => [P + bulge * 0 + (kind === "concave mirror" ? -1 : 1) * 16 * (2 * t - 1) ** 2, axis - 110 + 220 * t], {}),
        ...Array.from({ length: 10 }, (_, i) => {
          const t = (i + 0.5) / 10;
          const x = P + (kind === "concave mirror" ? -1 : 1) * 16 * (2 * t - 1) ** 2;
          return path([[x, axis - 110 + 220 * t], [x + 9, axis - 110 + 220 * t - 9]]);
        }),
      ];
  // Names along the bottom, each under its own place, on a second line when crowded.
  const names: [number, string][] = [
    [X(xo), "O"],
    ...(far ? [] : [[X(xi), "I"] as [number, string]]),
    ...focus.map((z): [number, string] => [X(z), "F"]),
    ...(lens ? [] : [[X(-2 * F), "C"] as [number, string]]),
    [P, lens ? "lens" : "mirror"],
  ];
  const placed: { x: number; row: number; half: number }[] = [];
  const labels = names.flatMap(([x, name]): Shape[] => {
    const half = (name.length * 12.5) / 2;
    const row = [0, 1, 2, 3].find((r) => !placed.some((p) => p.row === r && Math.abs(p.x - x) < p.half + half + 4)) ?? 3;
    placed.push({ x, row, half });
    return [bold(x, 300 + row * 28, name)];
  });
  const rows = Math.max(...placed.map((p) => p.row)) + 1;
  const marks = [...focus, ...centre].map((z) => dot(X(z), axis, {}, 5));
  const what = far ? "the image is at infinity" : `the image is ${real ? "real" : "virtual"}, ${m < 0 ? "inverted" : "upright"}, ${num(Math.abs(m))} times the size, at distance ${num(Math.abs(v))}`;
  const foot = 300 + rows * 28;
  return figure(
    `A ${kind} with focal length ${num(Math.abs(f))} and an object at ${num(obj)}: ${what}.${o.says ? ` ${o.says}.` : ""}`,
    foot + (o.says ? 28 : 0),
    path([[8, axis], [552, axis]]),
    shape,
    marks,
    arrow([tip[0], axis], tip, { ink: 1, step: 1 }),
    rays,
    far ? [] : arrow([image[0], axis], image, { step: 4 }).map((s) => ({ ...s, ink: 1, dashed: !real && s.type === "line" && s.at.length === 2 }) as Shape),
    far ? bold(lens ? 550 : 10, 20, "image at ∞", lens ? "end" : "start", 4) : [],
    labels,
    o.says ? bold(280, foot + 8, o.says) : [],
  );
}

/** A plane mirror: the image is as far behind as the object is in front. planeMirror("30 cm") */
export function planeMirror(distance = "u"): FigurePicture {
  const [M, ox, ix, top, base] = [280, 110, 450, 70, 200];
  const eye: [number, number] = [120, 250];
  const hit = (from: Point): Point => [M, from[1] + ((M - from[0]) / (ix - from[0])) * (top - from[1])];
  const H1: Point = [M, top];
  const H2 = hit(eye);
  return figure(
    `An object ${distance} in front of a plane mirror. Its virtual image is the same distance behind, and the same size.`,
    306,
    path([[M, 30], [M, 260]]),
    Array.from({ length: 10 }, (_, i) => path([[M, 42 + i * 22], [M + 11, 31 + i * 22]])),
    path([[60, base], [500, base]]),
    arrow([ox, base], [ox, top], { ink: 1, step: 1 }),
    ray([ox, top], H1, { ink: 0, step: 2 }),
    ray([ox, top], H2, { ink: 0, step: 2 }),
    ray(H2, eye, { ink: 0, step: 2 }),
    path([H2, [ix, top], H1], { dashed: true, ink: 0, step: 3 }),
    arrow([ix, base], [ix, top], { dashed: true, ink: 1, step: 3 }),
    span([ox, 270], [M, 270], { step: 4 }),
    span([M, 270], [ix, 270], { step: 4 }),
    bold((ox + M) / 2, 290, distance, "middle", 4),
    bold((ix + M) / 2, 290, distance, "middle", 4),
    bold(ox - 14, top, "O", "end", 1),
    bold(ix + 14, top, "I", "start", 3),
  );
}

const lensMark = (x: number, y: number, h: number): Shape =>
  poly([...Array.from({ length: 13 }, (_, i): Point => [x + 10 * Math.sin((Math.PI * i) / 12), y - h + (h * i) / 6]), ...Array.from({ length: 13 }, (_, i): Point => [x - 10 * Math.sin((Math.PI * i) / 12), y + h - (h * i) / 6])], { fill: 2 });

/** An astronomical telescope in normal adjustment: length fo + fe, magnification fo/fe. telescope({ fo: "100 cm", fe: "5 cm" }) */
export function telescope(o: { fo?: string; fe?: string; says?: string } = {}): FigurePicture {
  const [O, E, F, mid, h] = [90, 450, 360, 130, 34];
  const rays = [-40, 0, 40].flatMap((y0, n) => {
    const atO: Point = [O, mid + y0];
    const focus: Point = [F, mid + h];
    const atE: Point = [E, mid + y0 + ((h - y0) * (E - O)) / (F - O)];
    const slope = -h / (E - F);
    return [...ray([20, mid + y0 - 18], atO, { ink: n === 1 ? 1 : 0, step: 1 }), path([atO, focus, atE], { ink: n === 1 ? 1 : 0, step: 2 }), ...ray(atE, [540, atE[1] + slope * 90], { ink: n === 1 ? 1 : 0, step: 3 })];
  });
  return figure(
    "An astronomical telescope in normal adjustment: parallel rays from a far object form an image at the common focus, and leave the eyepiece parallel. The tube length is fo plus fe.",
    o.says ? 318 : 282,
    path([[10, mid], [550, mid]], { dashed: true }),
    lensMark(O, mid, 80),
    lensMark(E, mid, 80),
    rays,
    arrow([F, mid], [F, mid + h], { step: 2 }),
    span([O, 232], [F, 232], { step: 4 }),
    span([F, 232], [E, 232], { step: 4 }),
    bold((O + F) / 2, 254, o.fo ?? "fo", "middle", 4),
    bold((F + E) / 2 + 12, 254, o.fe ?? "fe", "middle", 4),
    bold(O, 24, "objective"),
    bold(E, 24, "eyepiece"),
    o.says ? bold(280, 298, o.says) : [],
  );
}

/** A compound microscope: the objective makes a real, enlarged image; the eyepiece magnifies that. microscope({ says: "M = mo × me" }) */
export function microscope(o: { says?: string } = {}): FigurePicture {
  const [O, E, xo, h, xi, mid] = [150, 430, 80, 15, 360, 130];
  const hi = (h * (xi - O)) / (O - xo);
  const fe = 100;
  const ue = E - xi;
  const ve = 1 / (1 / fe - 1 / ue);
  const xf = E + ve;
  const hf = (hi * -ve) / ue;
  const tip: Point = [xo, mid - h];
  const first: Point = [xi, mid + hi];
  const last: Point = [xf, mid + hf];
  const onE = (a: Point, b: Point): Point => [E, a[1] + ((E - a[0]) / (b[0] - a[0])) * (b[1] - a[1])];
  // Through the middle of the objective, and parallel to the axis then on to the image tip.
  const out = [
    [tip, [O, mid] as Point],
    [tip, [O, mid - h] as Point],
  ].flatMap(([a, atO], n) => {
    const atE = onE(atO as Point, first);
    const d: Point = [atE[0] - last[0], atE[1] - last[1]];
    const end: Point = [540, atE[1] + ((540 - E) / d[0]) * d[1]];
    return [...ray(a as Point, atO as Point, { ink: n, step: 1 }), path([atO as Point, atE], { ink: n, step: 2 }), ...ray(atE, end, { ink: n, step: 3 }), path([last, atE], { ink: n, dashed: true, step: 4 })];
  });
  return figure(
    "A compound microscope: the objective forms a real, inverted, enlarged image, and the eyepiece turns it into a much larger virtual image.",
    o.says ? 362 : 326,
    path([[10, mid], [550, mid]], { dashed: true }),
    lensMark(O, mid, 85),
    lensMark(E, mid, 100),
    arrow([xo, mid], tip, { step: 1 }),
    arrow([xi, mid], first, { step: 2 }),
    arrow([xf, mid], last, { step: 4, dashed: true }),
    out,
    bold(O, 24, "objective"),
    bold(E, 16, "eyepiece"),
    text(xo, mid + 24, "object", "middle", 1),
    bold(280, 308, o.says ?? "final image: virtual, inverted", "middle", 4),
    o.says ? text(280, 340, "final image: virtual, inverted", "middle", 4) : [],
  );
}
