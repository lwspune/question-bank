/**
 * A still figure from numbers (owner, 2026-12-28): what V draws when we hold no
 * drawing. V sends points, lengths and angles; everything about the look is
 * worked out here: the window, the scales, the grid and where each label goes.
 *
 * The items are the sketch scene's (lib/visuals/scenes/sketch.ts), read by its
 * own parser. What differs is trust: nobody looks at this figure before the
 * student does, so a label that disagrees with the drawing refuses it. Side
 * lengths must be in proportion, an angle's label must be its size, coordinates
 * in a name must be the point's, an equation must be true of its line or curve,
 * and every stated `check` must hold.
 *
 * Pure, and safe in the browser: the chat window parses it again before drawing.
 * Spec: tests/visuals-figure.test.ts.
 */
import { compileExpr } from "./expr";
import { arcPath, arrowHead, dot, line, num, text } from "./geometry";
import { parseVars, value } from "./namedVars";
import { obj, ParamError, plainLabel, safely } from "./params";
import { clipLine, sketch, type SketchParams } from "./scenes/sketch";
import type { Shape, Tone } from "./types";

type Pt = [number, number];
type Item = SketchParams["items"][number];
type Box = { l: number; r: number; t: number; b: number };
type Range = [number, number];

export interface Figure {
  title: string;
  view: { x: Range; y: Range };
  axes: { x: string; y: string; ticks: boolean; pi: boolean } | null;
  points: { at: Pt; name: string }[];
  items: Item[];
  /** A circle's own label: the sketch scene has none. */
  circleLabels: (string | undefined)[];
}

export const FIGURE_MAX_CHARS = 3000;
const W = 340;
const MARGIN = 26;
const TONE: Partial<Record<Item["kind"], Tone>> = { curve: "brand", line: "brand", circle: "brand", arrow: "brand", angle: "amber" };
const TONES = new Set<Tone>(["fg", "muted", "brand", "amber", "good", "bad"]);
const FULL = 1e7;

const GREEK: Record<string, string> = { alpha: "α", beta: "β", gamma: "γ", theta: "θ", phi: "φ", lambda: "λ", mu: "μ", omega: "ω", pi: "π" };
/** A label as a book prints it: x², −3, θ. */
const printed = (s: string) =>
  s
    .replace(/\^\(?([234])\)?(?![\d.])/g, (_, d: string) => ({ 2: "²", 3: "³", 4: "⁴" })[d]!)
    .replace(/\b(alpha|beta|gamma|theta|phi|lambda|mu|omega|pi)\b/g, (g) => GREEK[g])
    .replace(/(^|[\s(=,])-(?=[\d.a-zA-Z√])/g, "$1−")
    .replace(/ - /g, " − ");
const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol * (1 + Math.max(Math.abs(a), Math.abs(b)));
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function degrees(at: Pt, a: Pt, b: Pt): number {
  const d = Math.abs(Math.atan2(a[1] - at[1], a[0] - at[0]) - Math.atan2(b[1] - at[1], b[0] - at[0]));
  return ((d > Math.PI ? 2 * Math.PI - d : d) * 180) / Math.PI;
}
function areaOf(ps: readonly Pt[]): number {
  return Math.abs(ps.reduce((s, p, i) => s + p[0] * ps[(i + 1) % ps.length][1] - ps[(i + 1) % ps.length][0] * p[1], 0)) / 2;
}

// ---- What a label claims -------------------------------------------------

/** "28 m", "8√3 cm", "AB = 5": its number and unit; null for a letter or anything else. */
function measure(label: string): { n: number; unit: string } | null {
  const m = /^(?:[^=+−–-]*=\s*)?(\d+(?:\.\d+)?)?(?:√(\d+))?\s*([a-zA-Zμ/°²³]*)$/.exec(label.trim());
  if (!m || (!m[1] && !m[2])) return null;
  return { n: Number(m[1] ?? 1) * Math.sqrt(Number(m[2] ?? 1)), unit: m[3] };
}

const UP: Record<string, string> = { "²": "^2", "³": "^3", "⁴": "^4", ˣ: "^x", "½": "(1/2)" };

/** lhs - rhs of an equation in x and y as printed ("x + 2y = 4"), or null when it is not one we can read. */
function equation(label: string): ((x: number, y: number) => number | null) | null {
  const s = label
    .replace(/[−–]/g, "-")
    .replace(/[²³⁴ˣ½]/g, (c) => UP[c])
    .replace(/[·×]/g, "*")
    .replace(/√\(/g, "sqrt(")
    .replace(/√(\d+|x)/g, "sqrt($1)")
    .replace(/\b(sin|cos|tan|log|ln)\s+(\d*[xy])\b/g, "$1($2)")
    .replace(/(\d|\))\s*(?=[a-z(])/g, "$1*")
    .replace(/\b([xy])\s*(?=\()/g, "$1*");
  const m = /^([^=]+)=([^=]+)$/.exec(s);
  if (!m) return null;
  const src = `(${m[1]})-(${m[2]})`;
  if ("error" in compileExpr(src, { y: 1 })) return null;
  return (x, y) => {
    const r = compileExpr(src, { y });
    const v = "fn" in r ? r.fn(x) : NaN;
    return Number.isFinite(v) ? v : null;
  };
}

/** Points V names by what they are, worked out here: a foot, a share of the way, where a tangent touches. */
function solvePoints(raw: unknown, vars: Record<string, number>): Record<string, Pt> {
  const src = raw === undefined ? {} : obj(raw);
  const out: Record<string, Pt> = {};
  const names = Object.keys(src);
  if (names.length > 26) throw new ParamError("at most 26 points");
  const need = (k: unknown, of: string): Pt | null => {
    if (typeof k !== "string" || !(k in src)) throw new ParamError(`point ${of}: no point named ${String(k)}`);
    return out[k] ?? null;
  };
  // Key order is not kept in the database, so a point may come before the ones it is made of.
  let left = names;
  while (left.length) {
    const waiting: string[] = [];
    for (const n of left) {
      const v = src[n];
      if (Array.isArray(v)) {
        if (v.length !== 2) throw new ParamError(`point ${n} must be [x, y]`);
        out[n] = [value(v[0], vars, `point ${n}`), value(v[1], vars, `point ${n}`)];
        continue;
      }
      const o = obj(v);
      const [how, args] = Object.entries(o)[0] ?? [];
      if (!how || !Array.isArray(args)) throw new ParamError(`point ${n} must be [x, y], or foot, between or touch`);
      if (how === "foot" && args.length === 3) {
        const [p, a, b] = args.map((k) => need(k, n));
        if (!p || !a || !b) waiting.push(n);
        else {
          const d = dist(a, b);
          if (!(d > 0)) throw new ParamError(`point ${n}: the line has no length`);
          const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (d * d);
          out[n] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        }
      } else if (how === "between" && args.length === 3) {
        const [a, b] = [need(args[0], n), need(args[1], n)];
        const t = value(args[2], vars, `point ${n}`);
        if (!a || !b) waiting.push(n);
        else out[n] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      } else if (how === "touch" && (args.length === 3 || args.length === 4)) {
        const [p, c] = [need(args[0], n), need(args[1], n)];
        const r = value(args[2], vars, `point ${n}`);
        if (!p || !c) waiting.push(n);
        else {
          const d = dist(p, c);
          if (!(d > r) || !(r > 0)) throw new ParamError(`point ${n}: a tangent needs a point outside the circle`);
          const a = Math.atan2(p[1] - c[1], p[0] - c[0]) + (args[3] === 2 ? -1 : 1) * Math.acos(r / d);
          out[n] = [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
        }
      } else throw new ParamError(`point ${n}: write foot [P, A, B], between [A, B, share] or touch [P, centre, radius]`);
    }
    if (waiting.length === left.length) throw new ParamError(`points ${waiting.join(", ")} depend on each other`);
    left = waiting;
  }
  return out;
}

/** A side that all but touches a circle was meant to touch it. A chord ends on the circle, so it is not one. */
function checkTouching(f: Figure): void {
  for (const c of f.items) {
    if (c.kind !== "circle") continue;
    for (const s of f.items) {
      if (s.kind !== "segment" && s.kind !== "line") continue;
      const [a, b] = "through" in s ? s.through : [s.from, s.to];
      const len = dist(a, b);
      if (!(len > 0) || [a, b].some((p) => dist(p, c.center) < c.r * 1.03)) continue;
      const t = ((c.center[0] - a[0]) * (b[0] - a[0]) + (c.center[1] - a[1]) * (b[1] - a[1])) / (len * len);
      if (s.kind === "segment" && (t < 0 || t > 1)) continue;
      const away = Math.abs((b[0] - a[0]) * (a[1] - c.center[1]) - (a[0] - c.center[0]) * (b[1] - a[1])) / len / c.r;
      if (away > 0.88 && away < 1.12 && Math.abs(away - 1) > 0.015) {
        throw new ParamError(`the line from (${num(a[0])}, ${num(a[1])}) to (${num(b[0])}, ${num(b[1])}) nearly touches the circle but does not: move it so its distance from the centre is ${num(c.r)}, or clearly away`);
      }
    }
  }
}

function checkLabels(f: Figure, rawPoints: Record<string, Pt>): void {
  const lengths = new Map<string, { label: string; ratio: number }>();
  const scaled = f.axes?.ticks ?? false;
  f.items.forEach((it, i) => {
    const label = it.kind === "circle" ? f.circleLabels[i] : "label" in it ? it.label : undefined;
    if (!label) return;
    // On a graph "x + y = 3" along a segment is that line's equation, never a length of 3.
    const eq = (f.axes && it.kind === "segment") || it.kind === "line" || it.kind === "curve" || it.kind === "circle" ? equation(label) : null;
    const m = eq ? null : it.kind === "segment" || it.kind === "arrow" || it.kind === "circle" ? measure(label) : null;
    if ((it.kind === "segment" && !eq) || it.kind === "arrow" || (it.kind === "circle" && m)) {
      const len = it.kind === "circle" ? it.r : dist(it.from, it.to);
      if (!m || !(m.n > 0) || !(len > 0)) return;
      const key = `${it.kind === "arrow" ? "arrow" : "length"} ${m.unit}`;
      const first = lengths.get(key) ?? (scaled && !m.unit ? { label: "the axes", ratio: 1 } : undefined);
      const ratio = m.n / len;
      if (first && Math.abs(ratio / first.ratio - 1) > 0.02) throw new ParamError(`the length labelled "${label}" is not drawn to the same scale as "${first.label}": fix the points or the label`);
      if (!first) lengths.set(key, { label, ratio });
    } else if (it.kind === "angle") {
      const m = /^(?:[^=]*=\s*)?(\d+(?:\.\d+)?)\s*°$/.exec(label);
      const real = degrees(it.at, it.from, it.to);
      if (m && Math.abs(Number(m[1]) - real) > 0.6) throw new ParamError(`the angle labelled "${label}" is drawn as ${num(real, 1)}°: fix the points or the label`);
    } else if (it.kind === "segment" || it.kind === "line" || it.kind === "curve" || it.kind === "circle") {
      if (!eq) return;
      const on: Pt[] =
        it.kind === "curve"
          ? [0.13, 0.37, 0.61, 0.88].map((t) => it.x[0] + (it.x[1] - it.x[0]) * t).map((x) => [x, it.fn(x)] as Pt).filter((p) => Number.isFinite(p[1]))
          : it.kind === "circle"
            ? [0.3, 1.9, 4].map((a) => [it.center[0] + it.r * Math.cos(a), it.center[1] + it.r * Math.sin(a)])
            : it.kind === "line"
              ? [...it.through]
              : [it.from, it.to];
      for (const [x, y] of on) {
        const v = eq(x, y);
        if (v !== null && Math.abs(v) > 0.02 * (1 + Math.abs(x) + Math.abs(y))) throw new ParamError(`the ${it.kind} labelled "${label}" does not satisfy it at (${num(x)}, ${num(y)})`);
      }
    }
  });
  for (const p of f.points) {
    const m = /\(\s*([−-]?\d+(?:\.\d+)?)\s*,\s*([−-]?\d+(?:\.\d+)?)\s*\)\s*$/.exec(p.name);
    if (!m) continue;
    const [x, y] = [m[1], m[2]].map((s) => Number(s.replace("−", "-")));
    if (!near(x, p.at[0], 0.006) || !near(y, p.at[1], 0.006)) {
      const key = Object.entries(rawPoints).find(([, at]) => at === p.at)?.[0] ?? "";
      throw new ParamError(`point ${key} is named "${p.name}" but stands at (${num(p.at[0])}, ${num(p.at[1])})`);
    }
  }
}

/** One stated fact: "AC = 16", "angle ABC = 90", "area ABC = 14", or a formula of the vars. */
function checkFact(fact: unknown, vars: Record<string, number>, points: Record<string, Pt>): void {
  if (typeof fact !== "string") throw new ParamError("each check must be text");
  const seen: Record<string, number> = { ...vars };
  let n = 0;
  const put = (v: number) => {
    const name = `zq${n++}`;
    seen[name] = v;
    return name;
  };
  const P = "[A-Z][0-9']?";
  const end = "(?![A-Za-z0-9'(])";
  const all = (s: string) => (s.match(new RegExp(P, "g")) ?? []).map((k) => points[k]);
  const s = fact
    .replace(/°/g, "")
    .replace(new RegExp(`(?:angle|∠)\\s*((?:${P}){3})${end}`, "g"), (whole, ps: string) => {
      const [a, b, c] = all(ps);
      return a && b && c ? put(degrees(b, a, c)) : whole;
    })
    .replace(new RegExp(`area\\s*((?:${P}){3,8})${end}`, "g"), (whole, ps: string) => (all(ps).every(Boolean) ? put(areaOf(all(ps))) : whole))
    .replace(new RegExp(`(?<![A-Za-z0-9])((?:${P}){2})${end}`, "g"), (whole: string) => {
      const [a, b] = all(whole);
      return !(whole in vars) && a && b ? put(dist(a, b)) : whole;
    });
  // "a = b", or a chain of them. A side we cannot read (words, or letters with no value: "OA = R")
  // proves nothing, so it is passed over: refusing it lost good figures.
  const parts = s.split(/([=<>])/);
  const read = (side: string): number | null => {
    const c = compileExpr(side.trim(), seen);
    const v = "fn" in c ? c.fn(0) : NaN;
    return Number.isFinite(v) ? v : null;
  };
  for (let i = 0; i + 2 < parts.length; i += 2) {
    const [l, r] = [read(parts[i]), read(parts[i + 2])];
    if (l === null || r === null) continue;
    const holds = parts[i + 1] === "=" ? near(l, r, 0.006) : parts[i + 1] === "<" ? l < r : l > r;
    if (!holds) throw new ParamError(`check "${fact}" does not hold: it works out as ${num(l)} and ${num(r)}`);
  }
}

// ---- The window ----------------------------------------------------------

const samples = (it: Extract<Item, { kind: "curve" }>, n = 400): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = it.x[0] + ((it.x[1] - it.x[0]) * i) / n;
    return [x, it.fn(x)];
  });

/** A curve's own height; one that runs off to infinity keeps to where most of it lies. */
function curveHeight(it: Extract<Item, { kind: "curve" }>): Range {
  const ys = samples(it).map((p) => p[1]).filter(Number.isFinite).sort((a, b) => a - b);
  if (ys.length === 0) throw new ParamError("a curve has no values in its x range");
  const q = (t: number) => ys[Math.round(t * (ys.length - 1))];
  const [lo, hi, a, b] = [ys[0], ys[ys.length - 1], q(0.12), q(0.88)];
  const usual = b - a || hi - lo;
  return [Math.max(lo, a - 1.5 * usual), Math.min(hi, b + 1.5 * usual)];
}

function windowOf(f: Omit<Figure, "view">, yGiven: Range | null): Figure["view"] {
  const xs: number[] = [];
  const ys: number[] = [];
  const add = (p: Pt) => {
    xs.push(p[0]);
    ys.push(p[1]);
  };
  f.points.forEach((p) => add(p.at));
  let lines = false;
  for (const it of f.items) {
    if (it.kind === "segment" || it.kind === "arrow") [it.from, it.to].forEach(add);
    else if (it.kind === "line") {
      lines = true;
      it.through.forEach(add);
    } else if (it.kind === "polygon") it.points.forEach(add);
    else if (it.kind === "label" || it.kind === "point") add(it.at);
    else if (it.kind === "circle" || it.kind === "arc") {
      const [a, b] = it.kind === "circle" ? [0, 360] : [it.from, it.to];
      for (let i = 0; i <= 24; i++) {
        const t = ((a + ((b - a) * i) / 24) * Math.PI) / 180;
        add([it.center[0] + it.r * Math.cos(t), it.center[1] + it.r * Math.sin(t)]);
      }
    } else if (it.kind === "curve") {
      const [lo, hi] = curveHeight(it);
      add([it.x[0], lo]);
      add([it.x[1], hi]);
    }
  }
  const span = (v: number[]): Range => {
    let [lo, hi] = [Math.min(...v), Math.max(...v)];
    // The origin belongs on a graph, unless it is far from everything drawn.
    if (f.axes) {
      if (lo > 0 && lo <= 2 * (hi - lo) + 1e-9) lo = 0;
      if (hi < 0 && -hi <= 2 * (hi - lo) + 1e-9) hi = 0;
    }
    return [lo, hi];
  };
  const [x, y] = [span(xs), yGiven ?? span(ys)];
  const size = Math.max(x[1] - x[0], y[1] - y[0]);
  if (!(size > 0)) throw new ParamError("everything is at one point");
  const pad = (r: Range, share: number): Range => {
    const d = (r[1] - r[0]) * share || size * 0.15;
    // A graph drawn from 0 keeps a sliver below it, so the axis is not on the edge.
    return [r[0] - d, r[1] + d];
  };
  const share = lines ? 0.3 : f.axes ? 0.1 : 0;
  const view = { x: share ? pad(x, share) : x, y: share && !yGiven ? pad(y, share) : y };
  // A flat figure still needs some height.
  for (const k of ["x", "y"] as const) {
    if (view[k][1] - view[k][0] < size * 1e-3) view[k] = [view[k][0] - size * 0.12, view[k][1] + size * 0.12];
  }
  return view;
}

/** Words stay as written; everything else in a figure may be a formula. */
const WORDS = new Set(["title", "names", "label", "text", "kind", "axes", "tone"]);
/** "Let the distance be x" is what a question says, but x is a graph's own letter: with no graph here, x is a var like any other. */
function freeX(o: Record<string, unknown>): Record<string, unknown> {
  const has = o.vars && typeof o.vars === "object" && "x" in o.vars;
  if (!has || (Array.isArray(o.items) && o.items.some((it) => (it as { kind?: unknown } | null)?.kind === "curve"))) return o;
  const walk = (v: unknown): unknown =>
    typeof v === "string" ? v.replace(/\bx\b/g, "xx")
    : Array.isArray(v) ? v.map(walk)
    : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, w]) => [k === "x" ? "xx" : k, WORDS.has(k) ? w : walk(w)]))
    : v;
  return walk(o) as Record<string, unknown>;
}

export function parseFigure(raw: unknown): Figure | { error: string } {
  return safely(() => {
    const o = freeX(obj(raw));
    if (JSON.stringify(o).length > FIGURE_MAX_CHARS) throw new ParamError(`the figure is longer than ${FIGURE_MAX_CHARS} characters`);
    const title = plainLabel(o.title, "title", 60);
    const vars = parseVars(o.vars, 30);
    // An empty label is no label, and an unknown colour is the usual one: neither is worth losing the figure for.
    const rawItems: Record<string, unknown>[] = (Array.isArray(o.items) ? o.items.map(obj) : []).map((it) => ({
      ...it,
      label: it.label === null || (typeof it.label === "string" && it.label.trim() === "") ? undefined : it.label,
      tone: TONES.has(it.tone as Tone) ? it.tone : undefined,
    }));
    if (/circle/i.test(title) && !rawItems.some((it) => it.kind === "circle" || it.kind === "arc")) throw new ParamError("the title names a circle but none is drawn: add the circle");
    const at = solvePoints(o.points, vars);
    // The sketch scene reads the items; its own window check is not wanted here (a mirror's centre is far away).
    const read = sketch.parse({
      vars: o.vars,
      points: at,
      view: { x: [-FULL, FULL], y: [-FULL, FULL] },
      items: rawItems.map((it) => ({ ...it, step: "s1", tone: it.tone ?? TONE[it.kind as Item["kind"]], pos: undefined, labelAt: undefined })),
      answer: 0,
    });
    if ("error" in read) throw new ParamError(read.error);

    const names = o.names === undefined ? {} : obj(o.names);
    for (const k of Object.keys(names)) if (!at[k]) throw new ParamError(`names.${k}: no point named ${k}`);
    const points = Object.entries(at).flatMap(([k, p]) => {
      const n = names[k];
      return n === "" || n === null ? [] : [{ at: p, name: printed(n === undefined ? k.replace("'", "′") : plainLabel(n, `names.${k}`, 30)) }];
    });

    let axes: Figure["axes"] = null;
    // A graph with no axes is no graph, and V left them off twice in 7 tests: a curve, "graph" in the title, or points named by their coordinates.
    const graph = /\bgraph\b/i.test(title) || rawItems.some((it) => it.kind === "curve") || Object.values(names).filter((v) => /\(\s*[-−]?[\d.]+\s*,\s*[-−]?[\d.]+\s*\)/.test(String(v))).length > 1;
    if (o.axes === undefined && graph) o.axes = true;
    if (o.axes) {
      const a = o.axes === true ? {} : obj(o.axes);
      const waves = rawItems.filter((it) => it.kind === "curve" && /\b(sin|cos|tan)\s*\(/.test(String(it.f)) && !/rad\(/.test(String(it.f)));
      axes = {
        x: a.x === undefined ? "x" : plainLabel(a.x, "axes.x", 24),
        y: a.y === undefined ? "y" : plainLabel(a.y, "axes.y", 24),
        ticks: a.ticks !== false,
        pi: waves.length > 0,
      };
    }
    const tidy = <T extends Item>(it: T): T => ("label" in it && it.label ? { ...it, label: printed(it.label) } : it.kind === "label" ? { ...it, text: printed(it.text) } : it);
    const base = {
      title: printed(title),
      axes,
      points,
      items: read.items.map(tidy),
      circleLabels: rawItems.map((it) => {
        if (it.kind !== "circle" || it.label === undefined) return undefined;
        const s = printed(plainLabel(it.label, "a circle's label", 40));
        return measure(s) && !s.includes("=") ? `r = ${s}` : s;
      }),
    };
    let yGiven: Range | null = null;
    if (o.y !== undefined) {
      if (!Array.isArray(o.y) || o.y.length !== 2) throw new ParamError("y must be two values");
      yGiven = [value(o.y[0], vars, "y"), value(o.y[1], vars, "y")];
      if (!(yGiven[1] > yGiven[0])) throw new ParamError("y must run upwards");
    }
    const f: Figure = { ...base, view: windowOf(base, yGiven) };
    checkLabels(f, at);
    checkTouching(f);
    const checks = o.check === undefined ? [] : Array.isArray(o.check) ? o.check : [o.check];
    if (checks.length > 12) throw new ParamError("at most 12 checks");
    checks.forEach((c) => checkFact(c, vars, at));
    return f;
  });
}

// ---- Drawing -------------------------------------------------------------

function tickStep(span: number, room: number): number {
  const rough = span / Math.max(2, room);
  if (rough < 1 && span >= 3) return 1; // a graph a few units wide counts 1, 2, 3, not 0.5, 1, 1.5
  const p = Math.pow(10, Math.floor(Math.log10(rough)));
  return [1, 2, 5, 10].map((m) => m * p).find((s) => s >= rough * 0.999)!;
}
function piText(k: number): string {
  // k halves of π.
  const s = k < 0 ? "−" : "";
  const n = Math.abs(k);
  return n % 2 === 0 ? `${s}${n === 2 ? "" : n / 2}π` : `${s}${n === 1 ? "" : n}π/2`;
}

export function figureShapes(f: Figure): { shapes: Shape[]; w: number; h: number; scale: { x: number; y: number } } {
  const [xa, xb] = f.view.x;
  const [ya, yb] = f.view.y;
  const [sx, sy] = [xb - xa, yb - ya];
  const trueShape = f.items.some((it) => it.kind === "circle" || it.kind === "arc" || it.kind === "angle" || it.kind === "polygon");
  // One unit is as long both ways, so lengths and angles are true, unless a graph would come out as a needle.
  const free = !!f.axes && !trueShape && (sy / sx > 1.7 || sx / sy > 3.2 || !f.axes.ticks || f.axes.x !== "x");
  const inner = W - 2 * MARGIN;
  let kx = inner / sx;
  let ky = kx;
  if (free) ky = 200 / sy;
  else if (sy * ky > 270) kx = ky = 270 / sy;
  const H = Math.round(Math.max(130, sy * ky + 2 * MARGIN));
  const ox = (W - sx * kx) / 2;
  const oy = (H - sy * ky) / 2;
  const X = (x: number) => ox + (x - xa) * kx;
  const Y = (y: number) => H - oy - (y - ya) * ky;
  const S = (p: Pt): Pt => [X(p[0]), Y(p[1])];

  const fills: Shape[] = [];
  const grid: Shape[] = [];
  const mid: Shape[] = [];
  const dots: Shape[] = [];
  const labels: Shape[] = [];
  /** Ink a label should keep off, as points along every stroke. */
  const ink: Pt[] = [];
  const taken: Box[] = [];
  const trace = (a: Pt, b: Pt) => {
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3));
    for (let i = 0; i <= n; i++) ink.push([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
  };
  const boxAt = (x: number, y: number, s: string, size: number, anchor: "start" | "middle" | "end"): Box => {
    const w = s.length * size * 0.56;
    const l = anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x;
    return { l, r: l + w, t: y - size, b: y + 3 };
  };
  const meets = (a: Box, b: Box) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
  /** The best of the places a label may go: inside the picture, off other labels, off the ink, then the earliest. */
  const place = (s: string, tone: Tone, spots: [number, number][], size = 12) => {
    const w = s.length * size * 0.56;
    let best: { score: number; x: number; y: number; b: Box } | null = null;
    spots.forEach(([cx, cy], i) => {
      const x = Math.max(3 + w / 2, Math.min(W - 3 - w / 2, cx));
      const y = Math.max(size + 2, Math.min(H - 5, cy + size * 0.36));
      const b = boxAt(x, y, s, size, "middle");
      const hits = taken.filter((q) => meets(b, q)).length;
      const under = ink.filter(([px, py]) => px > b.l - 5 && px < b.r + 5 && py > b.t - 2 && py < b.b + 2).length;
      const score = hits * 1000 + under * 4 + Math.hypot(x - cx, y - cy - size * 0.36) * 2 + i * 0.4;
      if (!best || score < best.score) best = { score, x, y, b };
    });
    const b = best as { x: number; y: number; b: Box } | null;
    if (!b) return;
    taken.push(b.b);
    labels.push(text(b.x, b.y, s, { tone, size, weight: 600, anchor: "middle" }));
  };

  if (f.axes) {
    const { ticks, pi } = f.axes;
    const [ax, ay] = [Math.max(xa, Math.min(xb, 0)), Math.max(ya, Math.min(yb, 0))];
    const origin = ax === 0 && ay === 0 && !f.points.some((p) => p.at[0] === 0 && p.at[1] === 0);
    const tick = (x: number, y: number, s: string, anchor: "middle" | "end") => {
      const b = boxAt(x, y, s, 9.5, anchor);
      if (b.l < 1 || b.b > H || taken.some((q) => meets(b, q))) return;
      taken.push(b);
      labels.push(text(x, y, s, { tone: "muted", size: 9.5, anchor }));
    };
    const [tx, ty] = [text(X(xb) + 3, Y(ay) - 6, f.axes.x, { tone: "muted", size: 11, anchor: "end", italic: true }), text(X(ax) + 6, Y(yb) - 4, f.axes.y, { tone: "muted", size: 11, italic: true })];
    for (const t of [tx, ty]) if (t.kind === "text") taken.push(boxAt(t.x, t.y, t.text, 11, t.anchor ?? "start"));
    labels.push(tx, ty);
    if (ticks) {
      const marks = (lo: number, hi: number, step: number) => {
        const out: number[] = [];
        for (let k = Math.ceil(lo / step - 1e-9); k * step <= hi + 1e-9 * step && out.length < 40; k++) out.push(k);
        return out;
      };
      const halfPi = Math.PI / 2;
      const stepX = pi ? halfPi * Math.max(1, Math.ceil(tickStep(sx / halfPi, 9))) : tickStep(sx, (sx * kx) / 27);
      const stepY = !free && !pi ? stepX : tickStep(sy, (sy * ky) / 24);
      if (origin) tick(X(0) - 5, Y(0) + 12, "O", "end");
      for (const k of marks(xa, xb, stepX)) {
        grid.push(line(X(k * stepX), Y(ya), X(k * stepX), Y(yb), { stroke: "line", width: 0.8 }));
        if (k * stepX !== ax) tick(X(k * stepX), Y(ay) + 12, pi ? piText(Math.round((k * stepX) / halfPi)) : num(k * stepX, 4), "middle");
      }
      for (const k of marks(ya, yb, stepY)) {
        grid.push(line(X(xa), Y(k * stepY), X(xb), Y(k * stepY), { stroke: "line", width: 0.8 }));
        if (k * stepY !== ay) tick(X(ax) - 5, Y(k * stepY) + 3.5, num(k * stepY, 4), "end");
      }
    } else if (origin) tick(X(0) - 5, Y(0) + 12, "O", "end");
    grid.push(
      line(X(xa), Y(ay), X(xb), Y(ay), { stroke: "muted", width: 1.3 }),
      arrowHead(X(xb) + 4, Y(ay), 0, "muted", 6),
      line(X(ax), Y(ya), X(ax), Y(yb), { stroke: "muted", width: 1.3 }),
      arrowHead(X(ax), Y(yb) - 4, -Math.PI / 2, "muted", 6)
    );
    trace([X(xa), Y(ay)], [X(xb), Y(ay)]);
    trace([X(ax), Y(ya)], [X(ax), Y(yb)]);
  }

  /** Labels wait until all the ink is down. */
  const wait: { rank: number; go: () => void }[] = [];
  const along = (a: Pt, b: Pt, s: string, tone: Tone, ts: readonly number[]) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const [nx, ny] = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
    const half = (s.length * 12 * 0.56) / 2;
    const off = Math.abs(nx) * half + Math.abs(ny) * 7 + 6;
    place(s, tone, ts.flatMap((t) => [-1, 1].map((side): Pt => [a[0] + (b[0] - a[0]) * t + nx * off * side, a[1] + (b[1] - a[1]) * t + ny * off * side])));
  };
  const seen: Pt[] = [];

  f.items.forEach((it, i) => {
    const stroke = it.tone;
    switch (it.kind) {
      case "point":
        dots.push(dot(...S(it.at), 4, stroke, { stroke: "card", width: 1.5 }));
        if (it.label) wait.push({ rank: 0, go: () => around(S(it.at), it.label!, stroke) });
        break;
      case "segment":
      case "arrow": {
        const [a, b] = [S(it.from), S(it.to)];
        const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const back = it.kind === "arrow" ? 5 : 0;
        mid.push(line(a[0], a[1], b[0] - Math.cos(ang) * back, b[1] - Math.sin(ang) * back, { stroke, width: 2.2, dash: it.dash ? "5 4" : undefined }));
        if (it.kind === "arrow") mid.push(arrowHead(b[0], b[1], ang, stroke, 9));
        trace(a, b);
        if (it.label) wait.push({ rank: 2, go: () => along(a, b, it.label!, stroke, [0.5, 0.42, 0.58, 0.34, 0.66, 0.25, 0.75]) });
        break;
      }
      case "line": {
        const ends = clipLine(it.through[0], it.through[1], f.view);
        if (!ends) break;
        const [a, b] = [S(ends[0]), S(ends[1])];
        mid.push(line(a[0], a[1], b[0], b[1], { stroke, width: 2.2, dash: it.dash ? "5 4" : undefined }));
        trace(a, b);
        if (it.label) wait.push({ rank: 3, go: () => along(a, b, it.label!, stroke, [0.85, 0.15, 0.75, 0.25, 0.65, 0.35, 0.92, 0.08, 0.5]) });
        break;
      }
      case "polygon": {
        const pts = it.points.map(S);
        fills.push({ kind: "path", d: `M${pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(" L")} Z`, fill: "goodSoft", ...(it.edge === false ? {} : { stroke, width: 1.6 }) });
        if (it.edge !== false) pts.forEach((p, k) => trace(p, pts[(k + 1) % pts.length]));
        break;
      }
      case "circle":
      case "arc": {
        const [cx, cy] = S(it.center);
        const [a, b] = it.kind === "circle" ? [0, 2 * Math.PI] : [(it.from * Math.PI) / 180, (it.to * Math.PI) / 180];
        const r = it.r * kx;
        mid.push({ kind: "path", d: arcPath(cx, cy, r, a, b), stroke, width: 2.2, dash: it.kind === "circle" && it.dash ? "5 4" : undefined });
        const n = Math.ceil((r * (b - a)) / 3);
        for (let k = 0; k <= Math.min(n, 2000); k++) ink.push([cx + r * Math.cos(a + ((b - a) * k) / n), cy - r * Math.sin(a + ((b - a) * k) / n)]);
        const label = f.circleLabels[i];
        if (label) {
          const half = (label.length * 12 * 0.56) / 2;
          wait.push({ rank: 3, go: () => place(label, stroke, [0.8, 2.3, 3.9, 5.5, 1.57, 4.71].map((t): Pt => [cx + (r + 8 + half * Math.abs(Math.cos(t))) * Math.cos(t), cy - (r + 12) * Math.sin(t)])) });
        }
        break;
      }
      case "angle": {
        const [v, p, q] = [S(it.at), S(it.from), S(it.to)];
        let a = Math.atan2(v[1] - p[1], p[0] - v[0]);
        let sweep = Math.atan2(v[1] - q[1], q[0] - v[0]) - a;
        while (sweep <= -Math.PI) sweep += 2 * Math.PI;
        while (sweep > Math.PI) sweep -= 2 * Math.PI;
        if (sweep < 0) [a, sweep] = [a + sweep, -sweep];
        // Inside its arms, and wider for a sharp angle, so its size has room.
        const arm = Math.min(Math.hypot(p[0] - v[0], p[1] - v[1]), Math.hypot(q[0] - v[0], q[1] - v[1]));
        const r = Math.min(sweep < 0.7 ? 26 : 18, arm * 0.45);
        const dir = (t: number): Pt => [Math.cos(t), -Math.sin(t)];
        // A right angle drawn only to stand for a letter ("θ") stays an arc.
        const square = Math.abs(sweep - Math.PI / 2) < 1e-4 && (!it.label || it.label === "90°");
        if (square) {
          const s = Math.min(11, arm * 0.3);
          const [u, w] = [dir(a), dir(a + sweep)];
          const c = [u, [u[0] + w[0], u[1] + w[1]], w].map(([dx, dy]) => `${(v[0] + dx * s).toFixed(2)} ${(v[1] + dy * s).toFixed(2)}`);
          mid.push({ kind: "path", d: `M${c.join(" L")}`, stroke, width: 1.6 });
        } else mid.push({ kind: "path", d: arcPath(v[0], v[1], r, a, a + sweep), stroke, width: 1.8 });
        for (let k = 0; k <= 8; k++) ink.push([v[0] + r * dir(a + (sweep * k) / 8)[0], v[1] + r * dir(a + (sweep * k) / 8)[1]]);
        if (it.label && !square) {
          const m = dir(a + sweep / 2);
          const need = r + 6 + (it.label.length * 11 * 0.56) / 2;
          wait.push({ rank: 1, go: () => place(it.label!, stroke, [0, 6, 12, 20, 30].map((d): Pt => [v[0] + m[0] * (need + d), v[1] + m[1] * (need + d)]), 11) });
        }
        break;
      }
      case "curve": {
        let run: Pt[] = [];
        const runs: Pt[][] = [];
        const flush = () => {
          if (run.length > 1) runs.push(run);
          run = [];
        };
        let prev: Pt | null = null;
        for (const p of samples(it)) {
          const inside = Number.isFinite(p[1]) && p[1] >= ya - 1e-9 * sy && p[1] <= yb + 1e-9 * sy;
          const cut = (from: Pt, to: Pt): Pt => {
            const edge = to[1] > yb ? yb : ya;
            const t = (edge - from[1]) / (to[1] - from[1]);
            return [from[0] + (to[0] - from[0]) * t, edge];
          };
          if (inside) {
            if (run.length === 0 && prev && Number.isFinite(prev[1])) run.push(S(cut(p, prev)));
            run.push(S(p));
          } else {
            if (run.length > 0 && prev && Number.isFinite(p[1])) run.push(S(cut(prev, p)));
            flush();
          }
          prev = p;
        }
        flush();
        for (const r of runs) {
          mid.push({ kind: "polyline", points: r.map(([x, y]): Pt => [Math.round(x * 100) / 100, Math.round(y * 100) / 100]), stroke, width: 2.5 });
          r.slice(1).forEach((p, k) => trace(r[k], p));
        }
        const all = runs.flat();
        if (it.label && all.length > 0) {
          const half = (it.label.length * 12 * 0.56) / 2;
          wait.push({
            rank: 3,
            go: () =>
              place(
                it.label!,
                stroke,
                [0.93, 0.07, 0.82, 0.18, 0.7, 0.3, 0.5].flatMap((t) => {
                  const [px, py] = all[Math.round(t * (all.length - 1))];
                  return ([[half + 9, 0], [-half - 9, 0], [0, -14], [0, 14], [half, -14], [-half, -14], [half, 14], [-half, 14]] as Pt[]).map(([dx, dy]): Pt => [px + dx, py + dy]);
                })
              ),
          });
        }
        break;
      }
      case "label":
        wait.push({
          rank: 4,
          go: () => {
            const [x, y] = S(it.at);
            place(it.text, stroke, [[0, 0], [0, -14], [0, 14], [0, -28], [0, 28], [30, 0], [-30, 0]].map(([dx, dy]): Pt => [x + dx, y + dy]));
          },
        });
        break;
    }
  });

  // A point's name goes to the side away from the middle of the figure first.
  const centre: Pt = f.points.length ? [f.points.reduce((s, p) => s + X(p.at[0]), 0) / f.points.length, f.points.reduce((s, p) => s + Y(p.at[1]), 0) / f.points.length] : [W / 2, H / 2];
  function around(p: Pt, s: string, tone: Tone) {
    const half = (s.length * 12 * 0.56) / 2;
    const out = Math.atan2(p[1] - centre[1], p[0] - centre[0]);
    const turns = [0, 0.5, -0.5, 1, -1, 1.57, -1.57, 2.2, -2.2, 3.14];
    place(s, tone, [0, 7].flatMap((far) => turns.map((d): Pt => [p[0] + Math.cos(out + d) * (half + 8 + far), p[1] + Math.sin(out + d) * (13 + far)])));
  }
  for (const p of f.points) {
    const s = S(p.at);
    // Two names for one spot draw one dot.
    if (!seen.some((q) => Math.hypot(q[0] - s[0], q[1] - s[1]) < 0.5)) dots.push(dot(s[0], s[1], 3.8, "fg", { stroke: "card", width: 1.5 }));
    seen.push(s);
    for (let k = 0; k < 8; k++) ink.push([s[0] + 5 * Math.cos((k * Math.PI) / 4), s[1] + 5 * Math.sin((k * Math.PI) / 4)]);
    wait.push({ rank: 0, go: () => around(s, p.name, "fg") });
  }
  wait.sort((a, b) => a.rank - b.rank).forEach((w) => w.go());
  return { shapes: [...fills, ...grid, ...mid, ...dots, ...labels], w: W, h: H, scale: { x: kx, y: ky } };
}
