/** Class slide pictures for circuits, logic gates, semiconductors and alternating current. Pictures are built from numbers and short labels. */
import { circle, figure as framed, line, poly, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
type Look = { step?: number; ink?: number; dashed?: boolean };
const CHAR = 12.5;
/** Parts are lists of lists here, so flatten them all the way. */
type Nested = Shape | Nested[];
const figure = (alt: string, height: number, ...shapes: Nested[]): FigurePicture => framed(alt, height, (shapes as unknown[]).flat(9) as Shape[]);
const long = (t: string) => t.length * CHAR;
const num = (x: number) => `${+x.toFixed(2)}`;
const path = (at: Point[], look: Look = {}): Shape => ({ type: "line", at, ...look });
/** A line with an open head at `to`. */
function arrow(from: Point, to: Point, look: Look = {}): Shape[] {
  return [line(from, to, look), head(from, to, look)];
}
function head(from: Point, to: Point, look: Look = {}): Shape {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const side = (turn: number): Point => [to[0] - 12 * Math.cos(a + turn), to[1] - 12 * Math.sin(a + turn)];
  return path([side(0.45), to, side(-0.45)], look);
}

/* ---------- symbols ---------- */

/** Half the length each part takes out of its wire. */
const HALF = { R: 24, C: 6, L: 30, cell: 5, battery: 16, ac: 17, lamp: 16, switch: 18, A: 17, V: 17, G: 17, diode: 11, zener: 11, LED: 11, wire: 0 };
type Kind = keyof typeof HALF;

/** One part centred at (x, y), lying along `turn` radians (0 is along a wire that runs right). */
function symbol(kind: Kind, x: number, y: number, look: Look = {}, turn = 0, closed = false): Shape[] {
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  const at = (u: number, v: number): Point => [x + u * c - v * s, y + u * s + v * c];
  const draw = (...p: [number, number][]) => path(p.map(([u, v]) => at(u, v)), look);
  const h = HALF[kind];
  const round = () => circle(x, y, h, look);
  switch (kind) {
    case "R":
      return [poly([at(-h, -9), at(h, -9), at(h, 9), at(-h, 9)], look)];
    case "C":
      return [draw([-h, -17], [-h, 17]), draw([h, -17], [h, 17])];
    case "L":
      return [path(Array.from({ length: 61 }, (_, i) => at(-h + i, -13 * Math.abs(Math.sin((i / 60) * 4 * Math.PI)))), look)];
    case "cell":
      return [draw([-5, -17], [-5, 17]), draw([5, -8], [5, 8])];
    case "battery":
      return [draw([-16, -17], [-16, 17]), draw([-8, -8], [-8, 8]), draw([-8, 0], [-3, 0]), draw([3, 0], [8, 0]), draw([8, -17], [8, 17]), draw([16, -8], [16, 8])];
    case "ac":
      return [round(), path(Array.from({ length: 21 }, (_, i) => [x - 10 + i, y - 6 * Math.sin((i / 20) * 2 * Math.PI)] as Point), look)];
    case "lamp":
      return [round(), draw([-11, -11], [11, 11]), draw([-11, 11], [11, -11])];
    case "switch":
      return [circle(...at(-h + 3, 0), 3, look), circle(...at(h - 3, 0), 3, look), draw([-h + 5, -1], closed ? [h - 5, -1] : [h - 6, -17])];
    case "A":
    case "V":
    case "G":
      return [round(), words(x, y, kind, { step: look.step })];
    case "diode":
    case "zener":
    case "LED":
      return [
        poly([at(-11, -12), at(11, 0), at(-11, 12)], look),
        kind === "zener" ? draw([17, -14], [11, -12], [11, 12], [5, 14]) : draw([11, -13], [11, 13]),
        ...(kind === "LED" ? [...arrow(at(-2, -13), at(7, -24), look), ...arrow(at(9, -11), at(18, -22), look)] : []),
      ];
    default:
      return [];
  }
}

/* ---------- circuits ---------- */

/** "R 4 Ω", "cell 6 V", "switch closed", "A"; or branches in parallel, each a list of items in series. */
export type Item = string | Item[][];
type Sized = { w: number; up: number; down: number; draw: (x: number, y: number, w: number, step?: number) => Shape[]; says: string };

const NAMES: Record<Kind, string> = { R: "resistor", C: "capacitor", L: "inductor", cell: "cell", battery: "battery", ac: "AC source", lamp: "lamp", switch: "switch", A: "ammeter", V: "voltmeter", G: "galvanometer", diode: "diode", zener: "zener diode", LED: "LED", wire: "wire" };

function one(item: string, below: boolean): Sized {
  const marked = item.endsWith("*");
  const [kind, ...rest] = item.replace(/\*$/, "").split(" ") as [Kind, ...string[]];
  if (!(kind in HALF)) throw new Error(`Unknown part "${item}". Use ${Object.keys(HALF).join(", ")}`);
  const closed = kind === "switch" && rest[0] === "closed";
  const says = closed || (kind === "switch" && rest[0] === "open") ? rest.slice(1).join(" ") : rest.join(" ");
  const far = says ? (kind === "LED" ? 54 : 46) : kind === "LED" ? 28 : 20;
  return {
    w: Math.max(2 * HALF[kind] + 24, long(says) + 14),
    up: below ? 20 : far,
    down: below ? (says ? 46 : 20) : 20,
    says: `${NAMES[kind]}${says ? ` ${says}` : ""}${kind === "switch" ? (closed ? " closed" : " open") : ""}`,
    draw: (x, y, w, step) => {
      const m = x + w / 2;
      const look = { step, ...(marked ? { ink: 1 } : {}) };
      return [
        line([x, y], [m - HALF[kind], y], { step }),
        line([m + HALF[kind], y], [x + w, y], { step }),
        ...symbol(kind, m, y, look, 0, closed),
        ...(says ? [words(m, below ? y + 33 : y - (kind === "LED" ? 39 : 31), says, { step })] : []),
      ];
    },
  };
}

function row(items: Item[], below: boolean): Sized {
  const parts = items.map((i) => (typeof i === "string" ? one(i, below) : group(i)));
  const w = parts.reduce((sum, p) => sum + p.w, 0);
  return {
    w,
    up: Math.max(20, ...parts.map((p) => p.up)),
    down: Math.max(20, ...parts.map((p) => p.down)),
    says: parts.map((p) => p.says).join(", then "),
    draw: (x, y, room, step) => {
      let at = x;
      const spare = (room - w) / Math.max(1, parts.length);
      return parts.flatMap((p) => {
        const wide = p.w + spare;
        const out = p.draw(at, y, wide, step);
        at += wide;
        return out;
      });
    },
  };
}

function group(branches: Item[][]): Sized {
  const rows = branches.map((b) => row(b, false));
  const inner = Math.max(...rows.map((r) => r.w));
  const tops: number[] = [];
  let y = 0;
  rows.forEach((r, i) => {
    if (i) y += rows[i - 1].down + r.up;
    tops.push(y);
  });
  const middle = y / 2;
  return {
    w: inner + 32,
    up: middle + rows[0].up,
    down: y - middle + rows[rows.length - 1].down,
    says: `in parallel (${rows.map((r) => r.says).join(" | ")})`,
    draw: (x, at, room, step) => {
      const [left, right] = [x + (room - inner) / 2, x + (room + inner) / 2];
      const ys = tops.map((t) => at + t - middle);
      return [
        line([x, at], [left, at], { step }),
        line([right, at], [x + room, at], { step }),
        line([left, ys[0]], [left, ys[ys.length - 1]], { step }),
        line([right, ys[0]], [right, ys[ys.length - 1]], { step }),
        ...rows.flatMap((r, i) => r.draw(left, ys[i], inner, step)),
      ];
    },
  };
}

/**
 * A one loop circuit. `source`: what is on the bottom wire. `parts`: what is on the top wire, in series, left to right;
 * a list of lists is branches in parallel. A part is "kind label"; kinds: R C L cell battery ac lamp switch A V G diode zener LED wire.
 * End a part with * to draw it in orange. Each top item comes in one after another.
 * circuit(["cell 6 V", "switch closed", "A"], ["R 2 Ω", [["R 3 Ω"], ["R 6 Ω"]]])
 */
export function circuit(source: string | string[], parts: Item[]): FigurePicture {
  const bottom = row(typeof source === "string" ? [source] : source, true);
  const top = parts.map((p) => row([p], false));
  const need = top.reduce((sum, p) => sum + p.w, 0);
  const wide = Math.max(need, bottom.w, 260);
  if (wide > 540) throw new Error(`Too wide for the picture: ${Math.round(wide)}. Use fewer parts or shorter labels`);
  const [left, right] = [280 - wide / 2, 280 + wide / 2];
  const high = 4 + Math.max(...top.map((p) => p.up), 20);
  const low = high + Math.max(...top.map((p) => p.down), 20) + bottom.up + 12;
  let x = left;
  const spare = (wide - need) / Math.max(1, top.length);
  return figure(
    `A circuit. Source side: ${bottom.says}. Across the top: ${top.map((p) => p.says).join(", then ") || "a wire"}.`,
    low + bottom.down + 4,
    line([left, high], [left, low]),
    line([right, high], [right, low]),
    top.length ? [] : line([left, high], [right, high]),
    bottom.draw(left, low, wide),
    top.flatMap((p, i) => {
      const w = p.w + spare;
      const out = p.draw(x, high, w, i + 1);
      x += w;
      return out;
    }),
  );
}

/** A wire from a to b with one part in the middle of it, lying along the wire. */
function arm(a: Point, b: Point, kind: Kind, look: Look = {}): Shape[] {
  const turn = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const [m, h]: [Point, number] = [[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], HALF[kind]];
  const end = (way: number): Point => [m[0] + way * h * Math.cos(turn), m[1] + way * h * Math.sin(turn)];
  const round = kind === "ac" || kind === "A" || kind === "V" || kind === "G";
  return [line(a, end(-1), { step: look.step }), line(end(1), b, { step: look.step }), ...symbol(kind, m[0], m[1], look, round ? 0 : turn)];
}

/**
 * Wheatstone bridge. Arms [P, Q, R, S]: P top left, Q top right, R bottom left, S bottom right, so balance is P/Q = R/S.
 * The middle is a galvanometer, or a resistor with the label `middle`. `balanced` says no current flows in the middle.
 * bridge(["10 Ω", "20 Ω", "15 Ω", "30 Ω"], { balanced: true })
 */
export function bridge(arms: [string, string, string, string], o: { middle?: string; balanced?: boolean; source?: string } = {}): FigurePicture {
  const [a, b, c, d]: Point[] = [[140, 126], [280, 34], [420, 126], [280, 218]];
  const [p, q, r, s] = arms;
  return figure(
    `A Wheatstone bridge with arms ${p}, ${q} on top and ${r}, ${s} below, ${o.middle ? `${o.middle} across the middle` : "a galvanometer across the middle"}${o.balanced ? ", balanced, so no current in the middle" : ""}.`,
    (o.source ? 316 : 292) + (o.balanced && !o.middle ? 24 : 0),
    arm(a, b, "R", { step: 1 }),
    arm(b, c, "R", { step: 1 }),
    arm(a, d, "R", { step: 1 }),
    arm(d, c, "R", { step: 1 }),
    [words(188, 64, p, { side: "end", step: 1 }), words(372, 64, q, { side: "start", step: 1 }), words(188, 190, r, { side: "end", step: 1 }), words(372, 190, s, { side: "start", step: 1 })],
    [words(280, 16, "B"), words(280, 240, "D"), words(122, 106, "A"), words(438, 106, "C")],
    arm(b, d, o.middle ? "R" : "G", { step: 2, ink: 1 }),
    o.middle ? words(296, 126, o.middle, { side: "start", step: 2 }) : [],
    line(a, [80, 126]),
    line([80, 126], [80, 272]),
    line(c, [480, 126]),
    line([480, 126], [480, 272]),
    arm([80, 272], [480, 272], "cell"),
    o.source ? words(280, 304, o.source) : [],
    o.balanced && o.middle ? words(268, 126, "I = 0", { side: "end", bold: true, step: 3 }) : [],
    o.balanced && !o.middle ? words(280, o.source ? 328 : 300, "no current in G", { bold: true, step: 3 }) : [],
  );
}

/**
 * Metre bridge, to scale: the wire is 100 cm, the balance point is `l` cm from the left end; the two gap resistances.
 * metreBridge(40, "X", "10 Ω")
 */
export function metreBridge(l: number, left: string, right: string): FigurePicture {
  if (!(l > 0 && l < 100)) throw new Error("The balance point is between 0 and 100 cm");
  const at = 30 + 5 * l;
  return figure(
    `A metre bridge: ${left} in the left gap, ${right} in the right gap, balance at ${num(l)} cm from the left end and ${num(100 - l)} cm from the right.`,
    262,
    arm([30, 52], [250, 52], "R"),
    arm([310, 52], [530, 52], "R"),
    line([250, 52], [310, 52]),
    [line([30, 52], [30, 170]), line([530, 52], [530, 170])],
    [words(140, 24, left), words(420, 24, right)],
    line([30, 170], [530, 170], { ink: 0 }),
    [line([30, 170], [30, 236]), line([530, 170], [530, 236]), arm([30, 236], [530, 236], "cell")],
    [line([280, 52], [280, 76], { step: 1 }), symbol("G", 280, 93, { step: 1 }), path([[280, 110], [280, 122], [at, 168]], { step: 1 }), head([280, 122], [at, 168], { step: 1 })],
    words(Math.max((30 + at) / 2, 40 + long(`${num(l)} cm`) / 2), 194, `${num(l)} cm`, { bold: true, step: 2 }),
    words(Math.min((530 + at) / 2, 520 - long(`${num(100 - l)} cm`) / 2), 194, `${num(100 - l)} cm`, { bold: true, step: 2 }),
    circle(at, 170, 6, { ink: 1, step: 1 }),
  );
}

/**
 * Potentiometer wire of length `total`, to scale, with the balance length of one cell, or of two to compare: [length, cell's name].
 * potentiometer(400, [[240, "E₁"], [180, "E₂"]])
 */
export function potentiometer(total: number, balances: [number, string][], unit = "cm"): FigurePicture {
  if (balances.length < 1 || balances.length > 2 || balances.some(([l]) => !(l > 0 && l <= total))) throw new Error("One or two balance lengths on the wire");
  const at = (l: number) => 40 + (l / total) * 500;
  const first = at(balances[0][0]);
  return figure(
    `A potentiometer wire ${num(total)} ${unit} long. ${balances.map(([l, name]) => `${name} balances at ${num(l)} ${unit}`).join(", ")}.`,
    264,
    [line([40, 30], [40, 136]), line([540, 30], [540, 136]), arm([40, 30], [300, 30], "battery"), arm([300, 30], [540, 30], "R")],
    line([40, 136], [540, 136], { ink: 0 }),
    [words(22, 156, "A"), words(540, 160, "B")],
    [line([40, 136], [40, 220], { step: 1 }), arm([40, 220], [150, 220], "cell", { step: 1 }), arm([150, 220], [280, 220], "G", { step: 1 }), path([[280, 220], [300, 220], [300, 180], [first, 140]], { step: 1 }), head([300, 180], [first, 140], { step: 1 })],
    words(95, 250, balances[0][1], { step: 1 }),
    balances.flatMap(([l, name], i) => {
      /* The longer length is marked higher, so its label clears the shorter one's upright line. */
      const other = balances[1 - i]?.[0];
      const higher = other !== undefined && (l > other || (l === other && i === 1));
      const [x, y, step] = [at(l), higher ? 66 : 104, i + 2];
      const says = `${name}: ${num(l)} ${unit}`;
      const mid = (b: number, t: string) => Math.max((40 + at(b)) / 2, 48 + long(t) / 2);
      /* The upright line breaks where it would cross the lower label. */
      const crosses = higher && Math.abs(x - mid(other, `${balances[1 - i][1]}: ${num(other)} ${unit}`)) < long(`${balances[1 - i][1]}: ${num(other)} ${unit}`) / 2 + 6;
      const upright = (from: number, to: number) => line([x, from], [x, to], { dashed: true, step });
      return [
        circle(x, 136, 6, { ink: 1, step }),
        /* The length from A, marked off above the wire. */
        line([40, y + 18], [x, y + 18], { step }),
        line([x, y + 16], [x, y + 18], { step }),
        ...(crosses ? [upright(y + 18, 89), upright(119, 130)] : [upright(y + 18, 130)]),
        words(mid(l, says), y, says, { bold: true, step }),
      ];
    }),
  );
}

/* ---------- logic gates ---------- */

type Op = "NOT" | "AND" | "OR" | "NAND" | "NOR" | "XOR";
export type Logic = string | [Op, Logic, Logic?];
type Bit = 0 | 1;

const OPS: Record<Op, (a: Bit, b: Bit) => number> = { NOT: (a) => 1 - a, AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b };

/** The gate's shape with its left edge at x and its middle at y; it is 56 wide with its bubble. */
function gate(op: Op, x: number, y: number, step: number): Shape[] {
  const look = { step, ink: 0 };
  /* A bent side, from a through near via to b, measured from (x, y). */
  const curve = (a: Point, via: Point, b: Point): Point[] =>
    Array.from({ length: 17 }, (_, i) => {
      const t = i / 16;
      const on = (k: 0 | 1) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * via[k] + t * t * b[k];
      return [x + on(0), y + on(1)];
    });
  const inverted = op === "NOT" || op === "NAND" || op === "NOR";
  const tip = op === "NOT" ? 40 : 46;
  const body =
    op === "NOT"
      ? poly([[x, y - 22], [x + 40, y], [x, y + 22]], look)
      : op === "AND" || op === "NAND"
        ? poly([[x, y - 24], ...Array.from({ length: 17 }, (_, i) => [x + 22 + 24 * Math.sin((i / 16) * Math.PI), y - 24 * Math.cos((i / 16) * Math.PI)] as Point), [x, y + 24]], look)
        : poly([...curve([0, -24], [30, -24], [46, 0]), ...curve([46, 0], [30, 24], [0, 24]), ...curve([0, 24], [18, 0], [0, -24])], look);
  return [body, ...(op === "XOR" ? [path(curve([-9, -24], [9, 0], [-9, 24]), look)] : []), ...(inverted ? [circle(x + tip + 5, y, 5, look)] : [])];
}

/**
 * One logic gate, or gates joined: ["OR", ["AND", "A", "B"], ["NOT", "C"]]. Gates: NOT AND OR NAND NOR XOR.
 * With `inputs` (each 0 or 1) every input and every gate's output shows its value. The same letter twice on one gate is one joined input.
 * gates(["NOR", "A", "B"], { A: 1, B: 0 })
 */
export function gates(logic: [Op, Logic, Logic?], inputs?: Record<string, Bit>, out = "Y"): FigurePicture {
  const depth = (n: Logic): number => (typeof n === "string" ? 0 : 1 + Math.max(depth(n[1]), n[2] === undefined ? 0 : depth(n[2])));
  const deep = depth(logic);
  if (deep > 3) throw new Error("Three gates deep is as far as the picture goes");
  const column = Math.min(140, (548 - 108 - long(`${out} = 1`) - 30) / deep);
  /* The whole net sits in the middle of the picture. */
  const start = 108 + Math.max(0, (560 - (108 + 14 + (deep - 1) * column + 78 + long(`${out} = 1`)) - 30) / 2);
  const shapes: Shape[] = [];
  let next = 40;
  type End = { x: number; y: number; bit?: Bit };
  const build = (n: Logic): End => {
    if (typeof n === "string") {
      const y = next;
      next += 80;
      const bit = inputs?.[n];
      if (inputs && bit === undefined) throw new Error(`No value for input ${n}`);
      shapes.push(words(start - 14, y, bit === undefined ? n : `${n} = ${bit}`, { side: "end", bold: true }));
      return { x: start - 8, y, bit };
    }
    const [op, first, second] = n;
    if ((op === "NOT") !== (second === undefined)) throw new Error(`${op} takes ${op === "NOT" ? "one input" : "two inputs"}`);
    const joined = typeof first === "string" && first === second;
    const a = build(first);
    const b = second === undefined || joined ? a : build(second);
    const level = depth(n);
    const x = start + 14 + (level - 1) * column;
    const y = (a.y + b.y) / 2;
    const bit = inputs ? (OPS[op](a.bit!, (b.bit ?? a.bit)!) as Bit) : undefined;
    /* The back of an OR gate is hollow, so its wires go a little further in. */
    const inset = op === "OR" || op === "NOR" ? 8 : 0;
    const wire = (from: End, to: number) => path([[from.x, from.y], [x - 14, from.y], [x - 14, to], [x + inset, to]], { step: level });
    if (op === "NOT") shapes.push(path([[a.x, a.y], [x, y]], { step: level }));
    else if (joined) shapes.push(path([[a.x, a.y], [x - 14, y]], { step: level }), wire({ x: x - 14, y }, y - 12), wire({ x: x - 14, y }, y + 12));
    else shapes.push(wire(a, y - 12), wire(b, y + 12));
    shapes.push(...gate(op, x, y, level), words(x + 22, y + 40, op, { step: level }));
    const end = x + (op === "NOT" ? 50 : op === "AND" || op === "OR" || op === "XOR" ? 46 : 56);
    if (bit !== undefined && level < deep) shapes.push(words(end + 12, y - 18, `${bit}`, { bold: true, step: level }));
    return { x: end, y, bit };
  };
  const last = build(logic);
  shapes.push(line([last.x, last.y], [last.x + 22, last.y], { step: deep }), words(last.x + 28, last.y, last.bit === undefined ? out : `${out} = ${last.bit}`, { side: "start", bold: true, step: deep }));
  const said = (n: Logic): string => (typeof n === "string" ? n : n[2] === undefined ? `NOT ${said(n[1])}` : `(${said(n[1])} ${n[0]} ${said(n[2])})`);
  return figure(
    `Logic gates: ${out} = ${said(logic)}${inputs ? `, with ${Object.entries(inputs).map(([k, v]) => `${k} = ${v}`).join(", ")}, giving ${out} = ${last.bit}` : ""}.`,
    next - 80 + 60,
    shapes,
  );
}

/* ---------- diodes and transistors ---------- */

/**
 * The rectifier circuit: "half" (one diode) or "full" (two diodes and a centre tapped secondary), with load RL.
 * rectifier("full")
 */
export function rectifier(kind: "half" | "full"): FigurePicture {
  const coil = (x: number, y: number) => symbol("L", x, y, {}, Math.PI / 2);
  const mirrored = (x: number, y: number) => symbol("L", x, y, {}, -Math.PI / 2);
  const core = (top: number, foot: number) => [line([107, top], [107, foot]), line([115, top], [115, foot])];
  const full = kind === "full";
  const [top, foot] = full ? [40, 220] : [50, 180];
  const middle = (top + foot) / 2;
  const primary = [
    symbol("ac", 40, middle),
    path([[40, middle - 17], [40, middle - 30], [88, middle - 30]]),
    path([[40, middle + 17], [40, middle + 30], [88, middle + 30]]),
    coil(88, middle),
    core(middle - 40, middle + 40),
  ];
  const secondary = [path([[134, middle - 30], [134, top]]), path([[134, middle + 30], [134, foot]]), mirrored(134, middle), words(40, middle + 56, "AC")];
  return figure(
    full ? "A full wave rectifier: a centre tapped secondary, two diodes D1 and D2, and the load RL from their joined ends to the centre tap." : "A half wave rectifier: an AC supply through a transformer, one diode in series with the load RL.",
    full ? 250 : 220,
    primary,
    secondary,
    full
      ? [
          arm([134, top], [420, top], "diode", { ink: 1, step: 1 }),
          arm([134, foot], [420, foot], "diode", { ink: 1, step: 2 }),
          line([420, top], [420, foot], { step: 3 }),
          circle(134, middle, 4),
          arm([134, middle], [420, middle], "R", { step: 3 }),
          words(277, top - 26, "D₁", { step: 1 }),
          words(277, foot - 28, "D₂", { step: 2 }),
          words(277, middle - 26, "RL", { step: 3 }),
          words(436, middle, "output", { side: "start", bold: true, step: 3 }),
        ]
      : [
          arm([134, top], [420, top], "diode", { ink: 1, step: 1 }),
          arm([420, top], [420, foot], "R", { step: 2 }),
          line([420, foot], [134, foot], { step: 2 }),
          words(277, top - 28, "D", { step: 1 }),
          words(404, middle, "RL", { side: "end", step: 2 }),
          words(440, middle, "output", { side: "start", bold: true, step: 2 }),
        ],
  );
}

const trace = (f: (t: number) => number, from: number, to: number, x0: number, x1: number, y: number, high: number, look: Look) =>
  path(Array.from({ length: 241 }, (_, i) => [x0 + ((x1 - x0) * i) / 240, y - high * f(from + ((to - from) * i) / 240)] as Point), look);

/**
 * Input and output voltage of a rectifier against time; `smooth` adds the capacitor filter's output.
 * rectified("full", true)
 */
export function rectified(kind: "half" | "full", smooth = false): FigurePicture {
  const out = (t: number) => (kind === "full" ? Math.abs(Math.sin(t)) : Math.max(0, Math.sin(t)));
  const [x0, x1, end] = [110, 540, 4 * Math.PI];
  let held = 0;
  const ripple = Array.from({ length: 241 }, (_, i): Point => {
    held = Math.max(out((end * i) / 240), held * Math.exp(-(end / 240) / (kind === "full" ? 7 : 14)));
    return [x0 + ((x1 - x0) * i) / 240, 210 - 60 * held];
  });
  return figure(
    `${kind === "full" ? "Full" : "Half"} wave rectification: the input is a sine wave and the output ${kind === "full" ? "has both halves on the same side" : "keeps only the positive halves"}${smooth ? ", smoothed by a capacitor" : ""}.`,
    226,
    [line([x0, 60], [x1, 60]), line([x0, 210], [x1, 210]), line([x0, 8], [x0, 112]), line([x0, 134], [x0, 216])],
    [words(x0 - 12, 60, "input", { side: "end" }), words(x0 - 12, 180, "output", { side: "end" })],
    trace(Math.sin, 0, end, x0, x1, 60, 48, { ink: 0, step: 1 }),
    trace(out, 0, end, x0, x1, 210, 60, { ink: 1, step: 2 }),
    smooth ? path(ripple, { ink: 0, dashed: true, step: 3 }) : [],
  );
}

/**
 * An npn transistor in common emitter form, with its three currents. Give your own labels for the resistors and batteries.
 * transistor({ rb: "100 kΩ", rc: "1 kΩ", vbb: "VBB = 2 V", vcc: "VCC = 10 V" })
 */
export function transistor(o: { rb?: string; rc?: string; vbb?: string; vcc?: string } = {}): FigurePicture {
  const { rb = "RB", rc = "RC", vbb = "VBB", vcc = "VCC" } = o;
  return figure(
    `An npn transistor in common emitter form: ${vbb} through ${rb} to the base, ${vcc} through ${rc} to the collector, the emitter common to both. IE = IB + IC.`,
    272,
    circle(284, 150, 36),
    [line([270, 128], [270, 172], { ink: 0 }), line([270, 138], [300, 116], { ink: 0 }), line([270, 162], [300, 184], { ink: 0 }), head([270, 162], [297, 182], { ink: 0 })],
    [arm([140, 150], [270, 150], "R"), words(205, 124, rb), arm([140, 260], [140, 150], "cell"), words(120, 205, vbb, { side: "end" })],
    [line([300, 116], [300, 100]), arm([300, 100], [300, 20], "R"), words(318, 60, rc, { side: "start" })],
    [line([300, 20], [392, 20]), arm([392, 260], [392, 20], "cell"), words(416, 140, vcc, { side: "start" })],
    [line([300, 184], [300, 260]), line([140, 260], [392, 260])],
    [head([230, 150], [252, 150], { ink: 1, step: 1 }), words(244, 174, "IB", { bold: true, step: 1 })],
    [head([300, 90], [300, 112], { ink: 1, step: 2 }), words(316, 101, "IC", { side: "start", bold: true, step: 2 })],
    [head([300, 200], [300, 226], { ink: 1, step: 3 }), words(316, 213, "IE", { side: "start", bold: true, step: 3 })],
  );
}

export type Band = "conductor" | "semiconductor" | "insulator" | "n-type" | "p-type";

/**
 * Energy bands side by side (up to three), with the gap wider for an insulator. A pair gives the gap a label; for n-type and p-type the label names the donor or acceptor gap.
 * bands("conductor", ["semiconductor", "1.1 eV"], "insulator")
 */
export function bands(...list: (Band | [Band, string])[]): FigurePicture {
  if (list.length < 1 || list.length > 3) throw new Error("One to three band pictures");
  const slot = 560 / list.length;
  return figure(
    `Energy bands, conduction band above valence band: ${list.map((b) => (typeof b === "string" ? b : b.join(" "))).join("; ")}.`,
    256,
    list.flatMap((b, i) => {
      const [kind, says] = typeof b === "string" ? [b, ""] : b;
      const gap = kind === "conductor" ? -22 : kind === "insulator" ? 108 : 66;
      const [m, w, step] = [slot * (i + 0.5), 110, i + 1];
      const [top, foot] = [112 - gap / 2, 112 + gap / 2];
      const band = (y: number, fill: number, name: string, at: number): Shape[] => [poly([[m - w / 2, y], [m + w / 2, y], [m + w / 2, y + 48], [m - w / 2, y + 48]], { fill, step }), words(m, at, name, { step })];
      const level = kind === "n-type" ? top + 12 : kind === "p-type" ? foot - 12 : undefined;
      return [
        ...band(top - 48, 0, "CB", top - (kind === "conductor" ? 35 : 24)),
        ...band(foot, 1, "VB", foot + (kind === "conductor" ? 35 : 24)),
        ...(level === undefined ? [] : [line([m - w / 2, level], [m + w / 2, level], { dashed: true, ink: 1, step })]),
        ...(says ? [words(m, kind === "n-type" ? 120 : kind === "p-type" ? 104 : 112, says, { bold: true, step })] : []),
        words(m, 240, kind, { bold: true, step }),
      ];
    }),
  );
}

/**
 * The current against voltage curve of a diode, forward on the right; "zener" adds the breakdown in reverse.
 * diodeCurve("zener", "0.7 V", "Vz = 6 V")
 */
export function diodeCurve(kind: "diode" | "zener", knee = "knee", breakdown = "Vz"): FigurePicture {
  const zener = kind === "zener";
  const forward = Array.from({ length: 61 }, (_, i): Point => [280 + i * 2, 130 - Math.min(110, 0.6 * (Math.exp(i / 11.5) - 1))]);
  const reverse: Point[] = zener ? [[280, 130], [270, 137], [130, 140], [118, 146], [113, 160], [110, 236]] : [[280, 130], [270, 137], [80, 142]];
  return figure(
    `Current against voltage for a ${zener ? "zener " : ""}diode: almost no current until the ${knee} voltage forward, a tiny current in reverse${zener ? `, then breakdown at ${breakdown} where the voltage stays fixed` : ""}.`,
    252,
    [arrow([40, 130], [520, 130]), arrow([280, 244], [280, 14])],
    [words(536, 130, "V"), words(292, 18, "I", { side: "start" })],
    path(forward, { ink: 0, step: 1 }),
    [line([354, 124], [354, 136], { step: 1 }), words(354, 156, knee, { step: 1 })],
    path(reverse, { ink: 1, step: 2 }),
    zener ? [line([112, 124], [112, 136], { step: 2 }), words(112, 104, breakdown, { bold: true, step: 2 })] : words(150, 168, "reverse", { step: 2 }),
    words(398, 104, "forward", { side: "start", step: 1 }),
  );
}

/* ---------- alternating current ---------- */

/**
 * The phasors of V and I for a pure resistor, inductor or capacitor, with I drawn along the level line.
 * phasors("L")
 */
export function phasors(element: "R" | "L" | "C"): FigurePicture {
  const o: Point = [220, element === "L" ? 190 : element === "C" ? 40 : 70];
  const v: Point = element === "R" ? [o[0] + 200, o[1]] : [o[0], o[1] + (element === "L" ? -150 : 150)];
  const i: Point = [o[0] + (element === "R" ? 130 : 150), o[1]];
  const says = element === "R" ? "V and I are in phase" : element === "L" ? "V leads I by 90°" : "V lags I by 90°";
  return figure(
    `Phasor diagram for ${element}: ${says}.`,
    element === "R" ? 160 : 240,
    arrow(o, v, { ink: 0, step: 1 }),
    arrow(o, i, { ink: 1, step: 2 }),
    element === "R" ? [] : path([[o[0] + 16, o[1]], [o[0] + 16, o[1] + (element === "L" ? -16 : 16)], [o[0], o[1] + (element === "L" ? -16 : 16)]], { step: 3 }),
    words(element === "R" ? v[0] + 14 : v[0] - 14, v[1], "V", { side: element === "R" ? "start" : "end", bold: true, step: 1 }),
    words(i[0], i[1] + (element === "C" ? -22 : 24), "I", { bold: true, step: 2 }),
    words(element === "R" ? 280 : 410, element === "R" ? 138 : 120, says, { step: 3 }),
    circle(o[0], o[1], 4),
  );
}

/**
 * The LCR phasor (or impedance) diagram to scale: R part level, L part up, C part down, and their sum with its angle φ.
 * lcr(3, 6, 2)  or  lcr(8, 6, 0, ["R", "XL", "XC", "Z"])
 */
export function lcr(r: number, xl: number, xc: number, names: [string, string, string, string] = ["VR", "VL", "VC", "V"]): FigurePicture {
  if (!(r > 0 && xl >= 0 && xc >= 0)) throw new Error("R is above 0; the others are 0 or more");
  const net = xl - xc;
  const k = Math.min(240 / r, 220 / Math.max(xl + xc, 1e-9), 220 / Math.max(xl, xc, 1e-9));
  const [up, down] = [Math.max(xl * k, 40), Math.max(xc * k, 40)];
  const o: Point = [170, 24 + up];
  const [x, y] = [o[0] + r * k, o[1] - net * k];
  const [nr, nl, nc, nz] = names;
  const angle = Math.atan2(net, r);
  const far = Math.max(52, 16 / Math.sin(Math.abs(angle) / 2 || 1));
  const level = Math.abs(net * k) < 30;
  return figure(
    `Phasor diagram: ${nr} = ${num(r)} level, ${nl} = ${num(xl)} up, ${nc} = ${num(xc)} down. Their sum ${nz} = ${num(Math.hypot(r, net))} at ${num((Math.abs(angle) * 180) / Math.PI)}° ${net > 0 ? "above" : net < 0 ? "below" : "along"} ${nr}.`,
    o[1] + down + 24,
    xl ? [arrow(o, [o[0], o[1] - xl * k], { ink: 0, step: 1 }), words(o[0] - 12, o[1] - Math.max(xl * k, 18), `${nl} = ${num(xl)}`, { side: "end", step: 1 })] : [],
    xc ? [arrow(o, [o[0], o[1] + xc * k], { ink: 0, step: 1 }), words(o[0] - 12, o[1] + Math.max(xc * k, 18), `${nc} = ${num(xc)}`, { side: "end", step: 1 })] : [],
    arrow(o, [o[0] + r * k, o[1]], { ink: 0, step: 1 }),
    words(o[0] + Math.max(r * k, 80) / 2 + 10, o[1] + (net < 0 ? -20 : 20), `${nr} = ${num(r)}`, { step: 1 }),
    net ? [line([o[0], y], [x, y], { dashed: true, step: 2 }), line([o[0] + r * k, o[1]], [x, y], { dashed: true, step: 2 })] : [],
    arrow(o, [x, y], { ink: 1, step: 3 }),
    words(x + 14, level && net >= 0 ? y - (net ? 10 : 20) : y + (level ? 10 : 0), `${nz} = ${num(Math.hypot(r, net))}`, { side: "start", bold: true, step: 3 }),
    Math.abs(angle) > 0.4 && far + 14 < r * k ? words(o[0] + far * Math.cos(angle / 2), o[1] - far * Math.sin(angle / 2), "φ", { step: 3 }) : [],
  );
}

/**
 * Voltage and current against time. `lead`: degrees by which the current is ahead of the voltage (+90 capacitor, −90 inductor, 0 resistor).
 * acCurves(-90)
 */
export function acCurves(lead: number, names: [string, string] = ["V", "I"]): FigurePicture {
  if (Math.abs(lead) > 180) throw new Error("The phase gap is between −180 and 180");
  const [x0, x1, y, end] = [40, 540, 138, 3 * Math.PI];
  const shift = (lead * Math.PI) / 180;
  const x = (t: number) => x0 + ((x1 - x0) * t) / end;
  /* The voltage's peak, and the current's peak nearest to it. */
  const peak = Math.PI / 2 + (Math.PI / 2 - shift < 0.3 ? 2 * Math.PI : 0);
  const [v, i] = [x(peak), x(peak - shift)];
  const second = 70 + long(names[0]) + 50;
  return figure(
    `${names[0]} and ${names[1]} against time: ${lead === 0 ? "in step" : `${names[1]} ${lead > 0 ? "leads" : "lags"} ${names[0]} by ${num(Math.abs(lead))}°`}.`,
    262,
    [line([x0, y], [x1, y]), line([x0, 40], [x0, 228]), words(x1 + 8, y + 18, "t")],
    [line([50, 18], [80, 18], { ink: 0 }), words(88, 18, names[0], { side: "start", bold: true })],
    [line([second + 20, 18], [second + 50, 18], { ink: 1 }), words(second + 58, 18, names[1], { side: "start", bold: true })],
    trace(Math.sin, 0, end, x0, x1, y, 88, { ink: 0, step: 1 }),
    trace((t) => Math.sin(t + shift), 0, end, x0, x1, y, 56, { ink: 1, step: 2 }),
    lead
      ? [
          line([v, y - 88], [v, 238], { dashed: true, step: 3 }),
          line([i, y - 56], [i, 238], { dashed: true, step: 3 }),
          line([v, 232], [i, 232], { step: 3 }),
          words((v + i) / 2, 251, `${num(Math.abs(lead))}°`, { bold: true, step: 3 }),
        ]
      : words(290, 248, "in step", { step: 3 }),
  );
}

/**
 * Current against frequency near resonance, one curve or two: [name, Q]. A small R is a large Q: a taller, sharper peak. `band` marks the band width of the first.
 * resonance([["small R", 8], ["large R", 2]])
 */
export function resonance(curves: [string, number][], band = false): FigurePicture {
  if (curves.length < 1 || curves.length > 2 || curves.some(([, q]) => !(q >= 0.5))) throw new Error("One or two curves, each with Q of 0.5 or more");
  const most = Math.max(...curves.map(([, q]) => q));
  const [x0, x1, ground, from, to] = [50, 530, 210, 0.4, 2];
  const x = (f: number) => x0 + ((x1 - x0) * (f - from)) / (to - from);
  const current = (q: number) => (f: number) => q / Math.sqrt(1 + q * q * (f - 1 / f) ** 2) / most;
  const q = curves[0][1];
  /* The two half power frequencies are 1/q apart. */
  const f1 = Math.sqrt(1 + 1 / (4 * q * q)) - 1 / (2 * q);
  const half = ground - (170 * (q / most)) / Math.SQRT2;
  return figure(
    `Current against frequency, highest at the resonant frequency f₀. ${curves.map(([name, v]) => `${name}: Q = ${num(v)}`).join(", ")}.${band ? " The band width is marked where the current is 0.707 of its peak." : ""}`,
    248,
    [arrow([x0, ground], [x1 + 16, ground]), arrow([x0, ground], [x0, 14])],
    [words(x0 + 12, 16, "I", { side: "start" }), words(x1 + 10, ground + 22, "f")],
    curves.map(([, v], i) => trace(current(v), from, to, x0, x1, ground, 170, { ink: i, step: i + 1 })),
    curves.flatMap(([name], i) => [line([356, 24 + 30 * i], [386, 24 + 30 * i], { ink: i, step: i + 1 }), words(394, 24 + 30 * i, name, { side: "start", step: i + 1 })]),
    [line([x(1), ground], [x(1), ground - 170 * (q / most)], { dashed: true, step: 1 }), words(x(1), ground + 22, "f₀", { bold: true, step: 1 })],
    band
      ? [
          line([x(f1), half], [x(f1 + 1 / q), half], { step: 3 }),
          line([x(f1), half], [x(f1), ground], { dashed: true, step: 3 }),
          line([x(f1 + 1 / q), half], [x(f1 + 1 / q), ground], { dashed: true, step: 3 }),
          words(Math.max(x(f1) - 6, 62 + long("f₁")), ground + 22, "f₁", { side: "end", step: 3 }),
          words(x(f1 + 1 / q) + 6, ground + 22, "f₂", { side: "start", step: 3 }),
        ]
      : [],
  );
}

/**
 * Growth 1 − e^(−t/τ), decay e^(−t/τ), "both", or "halves" (half life steps), against time. `top`: the largest value; `tau`: the time constant or half life; `y`: the quantity.
 * growthDecay("growth", { top: "q₀", tau: "RC", y: "q" })
 */
export function growthDecay(kind: "growth" | "decay" | "both" | "halves", o: { top?: string; tau?: string; y?: string } = {}): FigurePicture {
  const halves = kind === "halves";
  const { top = halves ? "N₀" : "max", tau = halves ? "T" : "τ", y = "" } = o;
  const left = Math.max(100, long(halves ? `${top}/2` : top) + 20, long("0.63") + 30);
  /* Half lives need a taller picture, or a quarter and an eighth touch. */
  const [ground, high, span] = halves ? [232, 204, 3.6] : [208, 180, 4];
  const x = (t: number) => left + ((530 - left) * t) / span;
  const at = (share: number) => ground - high * share;
  const curve = (f: (t: number) => number, ink: number, step: number) => trace(f, 0, span, left, 530, ground, high, { ink, step });
  const mark = (t: number, share: number, across: string, up: string, step: number, drop = true): Shape[] => [
    path([[left, at(share)], [x(t), at(share)], ...(drop ? [[x(t), ground] as Point] : [])], { dashed: true, step }),
    words(x(t), ground + 22, across, { step }),
    words(left - 10, at(share), up, { side: "end", step }),
  ];
  return figure(
    halves
      ? `Decay by half lives: ${top} falls to half in ${tau}, a quarter in 2${tau}, an eighth in 3${tau}.`
      : `${kind === "both" ? "Growth and decay" : kind === "growth" ? "Growth" : "Decay"} against time, with time constant ${tau}: after one time constant growth reaches 0.63 and decay falls to 0.37 of ${top}.`,
    ground + 40,
    [arrow([left, ground], [548, ground]), arrow([left, ground], [left, 10])],
    [words(540, ground + 22, "t"), y ? words(left + 12, 14, y, { side: "start" }) : []].flat(),
    line([left, at(1)], [530, at(1)], { dashed: true }),
    words(left - 10, at(1), top, { side: "end", bold: true }),
    halves
      ? [curve((t) => 0.5 ** t, 1, 1), ...mark(1, 0.5, tau, `${top}/2`, 2), ...mark(2, 0.25, `2${tau}`, `${top}/4`, 3), ...mark(3, 0.125, `3${tau}`, `${top}/8`, 4)]
      : [
          ...(kind !== "decay" ? [curve((t) => 1 - Math.exp(-t), 0, 1), ...mark(1, 1 - Math.exp(-1), tau, "0.63", 2)] : []),
          ...(kind !== "growth" ? [curve((t) => Math.exp(-t), 1, kind === "both" ? 3 : 1), ...mark(1, Math.exp(-1), tau, "0.37", kind === "both" ? 4 : 2, kind !== "both")] : []),
        ].filter((s, i, all) => !(s.type === "words" && s.text === tau && all.findIndex((o) => o.type === "words" && o.text === tau) !== i)),
  );
}
