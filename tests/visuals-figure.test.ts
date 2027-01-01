import { describe, expect, it } from "vitest";
import { figureShapes, parseFigure, type Figure } from "@/lib/visuals/figure";
import type { Shape } from "@/lib/visuals/types";

// V's simple figures (owner, 2026-12-28): V sends numbers, this draws them, and
// refuses a figure whose labels disagree with what is drawn.
const ok = (raw: unknown): Figure => {
  const f = parseFigure(raw);
  if ("error" in f) throw new Error(f.error);
  return f;
};
const err = (raw: unknown): string => {
  const f = parseFigure(raw);
  return "error" in f ? f.error : "";
};
type T = Extract<Shape, { kind: "text" }>;
const texts = (f: Figure) => figureShapes(f).shapes.filter((s): s is T => s.kind === "text");
const words = (f: Figure) => texts(f).map((t) => t.text);
const box = (t: T) => {
  const size = t.size ?? 12;
  const w = t.text.length * size * 0.56;
  const l = t.anchor === "end" ? t.x - w : t.anchor === "middle" ? t.x - w / 2 : t.x;
  return { l, r: l + w, t: t.y - size, b: t.y + 3 };
};

const poles = {
  title: "Two poles and the wire",
  vars: { d: "8/tan(rad(30))" },
  points: { B: [0, 0], A: [0, 28], E: [0, 20], D: ["d", 0], C: ["d", 20] },
  items: [
    { kind: "segment", from: "A", to: "B", label: "28 m" },
    { kind: "segment", from: "C", to: "D", label: "20 m" },
    { kind: "segment", from: "A", to: "C" },
    { kind: "segment", from: "B", to: "D" },
    { kind: "segment", from: "C", to: "E", dash: true },
    { kind: "angle", at: "C", from: "E", to: "A", label: "30°" },
  ],
  check: ["AC = 16", "angle AEC = 90", "area AEC = 32*sqrt(3)"],
};
const line = {
  title: "x + 2y = 4",
  axes: true,
  points: { A: [-2, 3], B: [2, 1] },
  names: { A: "(-2, 3)", B: "(2, 1)" },
  items: [{ kind: "line", through: ["A", "B"], label: "x + 2y = 4" }],
};

describe("a figure from numbers", () => {
  it("works out its own window: every point and label is inside the picture", () => {
    for (const raw of [poles, line]) {
      const f = ok(raw);
      const { w, h } = figureShapes(f);
      for (const t of texts(f)) {
        const b = box(t);
        expect(b.l).toBeGreaterThanOrEqual(0);
        expect(b.r).toBeLessThanOrEqual(w);
        expect(b.t).toBeGreaterThanOrEqual(0);
        expect(b.b).toBeLessThanOrEqual(h);
      }
    }
  });
  it("names every point by its letter, or as given, or not at all", () => {
    expect(words(ok(poles))).toEqual(expect.arrayContaining(["A", "B", "C", "D", "E", "28 m", "20 m", "30°"]));
    expect(words(ok(line))).toEqual(expect.arrayContaining(["(−2, 3)", "(2, 1)", "x + 2y = 4"]));
    expect(words(ok({ ...poles, names: { E: "" } }))).not.toContain("E");
  });
  it("no two labels overlap", () => {
    for (const raw of [poles, line]) {
      const bs = texts(ok(raw)).map(box);
      for (let i = 0; i < bs.length; i++)
        for (let j = i + 1; j < bs.length; j++) expect(bs[i].l < bs[j].r && bs[j].l < bs[i].r && bs[i].t < bs[j].b && bs[j].t < bs[i].b, `${i} and ${j}`).toBe(false);
    }
  });
  it("numbers its axes and draws a grid, unless the graph has no scale", () => {
    expect(words(ok(line))).toEqual(expect.arrayContaining(["−2", "1", "O", "x", "y"]));
    const vt = { title: "v and t", axes: { x: "t", y: "v", ticks: false }, points: { O1: [0, 0], P: [4, 3] }, names: { O1: "", P: "" }, items: [{ kind: "segment", from: "O1", to: "P" }] };
    const w = words(ok(vt));
    expect(w).toEqual(expect.arrayContaining(["t", "v"]));
    expect(w).not.toContain("1");
  });
  it("marks a sine graph in π", () => {
    expect(words(ok({ title: "sine", axes: true, items: [{ kind: "curve", f: "sin(x)", x: ["-2*pi", "2*pi"], label: "y = sin x" }] }))).toEqual(expect.arrayContaining(["π", "2π", "−π"]));
  });
  it("counts in whole numbers on a graph a few units wide, in fractions on a smaller one", () => {
    const texts = (f: ReturnType<typeof ok>) => JSON.stringify(figureShapes(f).shapes);
    const wide = texts(ok({ title: "line", axes: true, points: { A: [0, 3], B: [3, 0] }, names: { A: "", B: "" }, items: [{ kind: "line", through: ["A", "B"], label: "x + y = 3" }] }));
    expect(wide).toContain('"2"');
    expect(wide).not.toContain('"0.5"');
    const small = texts(ok({ title: "small", axes: true, items: [{ kind: "curve", f: "x^2", x: [0, 1] }] }));
    expect(small).toMatch(/"0\.[1-9]"/);
  });

  it("gives a steep graph its own y scale, never one with a circle or an angle", () => {
    const steep = ok({ title: "cubic", axes: true, items: [{ kind: "curve", f: "x^3", x: [-4, 4] }] });
    expect(figureShapes(steep).scale.x).toBeGreaterThan(figureShapes(steep).scale.y * 3);
    const withCircle = ok({ title: "c", axes: true, points: { C: [0, 0] }, items: [{ kind: "circle", center: "C", r: 2 }, { kind: "curve", f: "x^3", x: [-3, 3] }] });
    expect(figureShapes(withCircle).scale.x).toBeCloseTo(figureShapes(withCircle).scale.y, 6);
  });
  it("breaks a curve at its asymptote", () => {
    const f = ok({ title: "1/x", axes: true, items: [{ kind: "curve", f: "1/x", x: [-5, 5] }] });
    expect(figureShapes(f).shapes.filter((s) => s.kind === "polyline")).toHaveLength(2);
  });
  it("draws a mirror whose centre is far outside the picture", () => {
    const f = ok({ title: "mirror", points: { P: [0, 0], F: [-10, 0] }, items: [{ kind: "arc", center: [-60, 0], r: 60, from: -12, to: 12 }, { kind: "segment", from: [-35, 0], to: "P" }] });
    expect(f.view.x[0]).toBeGreaterThan(-50);
  });
});

describe("a figure that contradicts itself is refused", () => {
  it("side labels must be in proportion", () => {
    expect(err({ ...poles, items: [...poles.items.slice(1), { kind: "segment", from: "A", to: "B", label: "38 m" }] })).toMatch(/38 m/);
    const surd = { title: "t", points: { A: [0, 0], B: ["8*sqrt(3)", 0], C: [0, 8] }, items: [{ kind: "segment", from: "A", to: "B", label: "8√3 m" }, { kind: "segment", from: "A", to: "C", label: "8 m" }] };
    expect(err(surd)).toBe("");
    expect(err({ ...surd, points: { ...surd.points, B: [8, 0] } })).toMatch(/8√3 m|8 m/);
  });
  it("different units have their own scale", () => {
    expect(err({ title: "f", points: { O: [0, 0], A: [3, 0], B: [0, 4] }, items: [{ kind: "arrow", from: "O", to: "A", label: "30 N" }, { kind: "segment", from: "O", to: "B", label: "2 m" }] })).toBe("");
  });
  it("an angle's label must be its size", () => {
    expect(err({ ...poles, items: poles.items.map((i) => (i.kind === "angle" ? { ...i, label: "60°" } : i)) })).toMatch(/60°/);
  });
  it("coordinates in a name must be the point's", () => {
    expect(err({ ...line, names: { A: "(-2, 4)", B: "(2, 1)" } })).toMatch(/A/);
    expect(err({ ...line, names: { A: "P(-2, 3)" } })).toBe("");
  });
  it("an equation must be true of its line or curve", () => {
    expect(err({ ...line, items: [{ kind: "line", through: ["A", "B"], label: "x + 2y = 6" }] })).toMatch(/x \+ 2y = 6/);
    const quad = (label: string) => ({ title: "q", axes: true, items: [{ kind: "curve", f: "x^2-4*x+3", x: [-1, 5], label }] });
    expect(err(quad("y = x² − 4x + 3"))).toBe("");
    expect(err(quad("y = x² + 4x + 3"))).toMatch(/4x/);
    expect(err(quad("parabola"))).toBe("");
  });
  it("a stated length, angle, area or formula must hold", () => {
    expect(err({ ...poles, check: ["AC = 20"] })).toMatch(/AC = 20/);
    expect(err({ ...poles, check: ["angle ACE = 45"] })).toMatch(/45/);
    expect(err({ ...poles, check: ["d = 8*sqrt(3)"] })).toBe("");
    expect(err({ ...poles, check: ["AC > 20"] })).not.toBe("");
  });
  it("a check in letters proves nothing, so it does not refuse a good figure (V wrote OA = R)", () => {
    expect(err({ ...poles, check: ["AC = R", "angle AEC = theta"] })).toBe("");
  });
  it("refuses the malformed, the empty and the huge, and never throws", () => {
    for (const raw of [null, 3, "x", [], {}, { title: "t" }, { title: "t", items: [] }, { title: "t", items: [{ kind: "blob" }] }, { title: "t", points: { A: [0, 0] }, items: [{ kind: "segment", from: "A", to: "Z" }] }]) expect(err(raw)).not.toBe("");
    expect(err({ ...line, title: "x".repeat(4000) })).not.toBe("");
    expect(err({ ...line, title: "<b>x</b>" })).not.toBe("");
  });
});

describe("points our code works out", () => {
  const at = (raw: unknown, name: string) => ok(raw).points.find((p) => p.name === name)!.at;
  it("the foot of a perpendicular, a point between two, where a tangent touches", () => {
    const tri = { title: "t", points: { F: { foot: ["A", "B", "C"] }, M: { between: ["B", "C", 0.25] }, A: [2, 5], B: [0, 0], C: [8, 0] }, items: [{ kind: "segment", from: "A", to: "F" }] };
    expect(at(tri, "F")).toEqual([2, 0]);
    expect(at(tri, "M")).toEqual([2, 0]);
    const tan = { title: "t", points: { O: [0, 0], P: [13, 0], A: { touch: ["P", "O", 5] }, B: { touch: ["P", "O", 5, 2] } }, items: [{ kind: "circle", center: "O", r: 5 }, { kind: "segment", from: "P", to: "A", label: "12 cm" }, { kind: "segment", from: "O", to: "A", label: "5 cm" }, { kind: "segment", from: "P", to: "B" }], check: ["PA = 12", "PB = 12", "angle OAP = 90"] };
    expect(err(tan)).toBe("");
    expect(at(tan, "A")[1]).toBeCloseTo(-at(tan, "B")[1], 6);
  });
  it("refuses one that cannot be worked out", () => {
    const p = (points: unknown) => err({ title: "t", points, items: [{ kind: "segment", from: "A", to: "B" }] });
    expect(p({ A: { foot: ["B", "A", "C"] }, B: [0, 1], C: [1, 1] })).not.toBe("");
    expect(p({ A: [0, 0], B: { touch: ["A", "A", 5] } })).not.toBe("");
    expect(p({ A: [0, 0], B: { nonsense: 1 } })).not.toBe("");
    expect(p({ A: [0, 0], B: { between: ["A", "Z", 0.5] } })).toMatch(/Z/);
  });
  it("a side that nearly touches a circle is refused; a chord and a true tangent are not", () => {
    const c = (from: number[], to: number[]) => err({ title: "t", points: { O: [0, 0], A: from, B: to }, items: [{ kind: "circle", center: "O", r: 3 }, { kind: "segment", from: "A", to: "B" }] });
    expect(c([-4, 3.2], [4, 3.2])).toMatch(/touch/);
    expect(c([-4, 3], [4, 3])).toBe("");
    expect(c([-1.077, 2.8], [1.077, 2.8])).toBe("");
    expect(c([-4, 1], [4, 1])).toBe("");
  });
});

describe("what V really writes (Haiku agents playing V, 2026-12-28)", () => {
  it("a check in words, an empty label or an unknown tone never loses a good figure", () => {
    for (const check of ["R lies on AB between A and B", "line passes through (0, 2) and (4, 0)", "P(3, 1)", "OA = OB = r", "sin x = 0 and cos x = 1 at x = 0"]) expect(err({ ...poles, check: [check] })).toBe("");
    expect(err({ ...poles, items: poles.items.map((i) => ({ label: "", ...i, tone: "blue" })) })).toBe("");
    expect(words(ok({ ...poles, items: poles.items.map((i) => ({ label: "", ...i })) }))).not.toContain("");
  });
  it("a var named x is fine while nothing is a graph of x", () => {
    const f = { title: "t", vars: { x: "8/tan(rad(30))" }, points: { E: [0, 20], A: [0, 28], C: ["x", 20] }, items: [{ kind: "segment", from: "C", to: "E", label: "x" }, { kind: "segment", from: "E", to: "A", label: "8 m" }, { kind: "angle", at: "C", from: "E", to: "A", label: "30°" }], check: ["CE = x"] };
    expect(err(f)).toBe("");
    expect(words(ok(f))).toContain("x");
    expect(err({ ...f, items: [...f.items, { kind: "curve", f: "x^2", x: [0, 1] }] })).toMatch(/var name/);
  });
  it("a graph sent without axes gets them, a plain figure does not", () => {
    const line = { title: "Graph of x + 2y = 4", points: { A: [-2, 3], B: [4, 0] }, names: { A: "(-2, 3)", B: "(4, 0)" }, items: [{ kind: "segment", from: "A", to: "B", label: "x + 2y = 4" }] };
    expect(ok(line).axes).not.toBeNull();
    expect(ok({ ...line, title: "The line AB" }).axes).not.toBeNull();
    expect(ok({ ...line, title: "Graph", axes: false }).axes).toBeNull();
    expect(ok(poles).axes).toBeNull();
  });
  it("an equation on a segment of a graph is an equation, not a length", () => {
    const g = (label: string, B: number[]) => ({ title: "Graph", axes: true, points: { A: [0, 3], B }, items: [{ kind: "segment", from: "A", to: "B", label }] });
    expect(err(g("x + y = 3", [3, 0]))).toBe("");
    expect(err(g("x + y = 3", [4, 0]))).toMatch(/does not satisfy/);
    expect(err(g("x = 0", [0, 9]))).toBe("");
    expect(err(g("AB = 7", [4, 0]))).toMatch(/scale/);
  });
  it("a title that names a circle needs one in the drawing", () => {
    const f = { title: "Quadrilateral ABCD around a circle", points: { A: [-3, 3], B: [3, 3], C: [3, -3], D: [-3, -3] }, items: [{ kind: "polygon", points: ["A", "B", "C", "D"] }] };
    expect(err(f)).toMatch(/circle/);
    expect(err({ ...f, items: [...f.items, { kind: "circle", center: [0, 0], r: 3 }] })).toBe("");
  });
  it("a shaded side of a line can go without an edge: it has no other end", () => {
    const side = (edge?: boolean) => {
      const f = ok({ title: "One side of x + y = 5", axes: true, items: [{ kind: "polygon", points: [[-1, -1], [6, -1], [-1, 6]], ...(edge === undefined ? {} : { edge }) }, { kind: "line", through: [[5, 0], [0, 5]], label: "x + y = 5" }] });
      return figureShapes(f).shapes.find((s) => s.kind === "path" && s.fill === "goodSoft")!;
    };
    expect(side()).toHaveProperty("stroke", "good");
    expect((side(false) as { stroke?: string }).stroke).toBeUndefined();
  });
  it("a chain of equals is checked link by link", () => {
    expect(err({ ...poles, check: ["AC = 2*AE = 16"] })).toBe("");
    expect(err({ ...poles, check: ["AC = 2*AE = 17"] })).not.toBe("");
  });
  it("prints powers, minus signs and Greek letters as a book does", () => {
    const w = words(ok({ title: "y = x^2 - 4x", axes: true, points: { O: [0, 0], A: [4, 0], B: [0, 4] }, items: [{ kind: "curve", f: "x^2-4*x", x: [-1, 5], label: "y = x^2 - 4x" }, { kind: "angle", at: "O", from: "A", to: "B", label: "theta" }] }));
    expect(w).toEqual(expect.arrayContaining(["y = x² − 4x", "θ"]));
    // One O at the origin, not the axes' and the point's.
    expect(w.filter((t) => t === "O")).toHaveLength(1);
  });
  it("a circle's bare length is its radius, and must be to scale", () => {
    const c = (label: string) => ({ title: "t", points: { O: [0, 0], P: [13, 0] }, items: [{ kind: "circle", center: "O", r: 5, label }, { kind: "segment", from: "O", to: "P", label: "13 cm" }] });
    expect(words(ok(c("5 cm")))).toContain("r = 5 cm");
    expect(err(c("6 cm"))).toMatch(/cm/);
  });
});
