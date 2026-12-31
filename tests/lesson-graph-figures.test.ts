import { describe, expect, it } from "vitest";
import { graph, strips } from "@/lib/lessons/graphFigures";
import { labelsThatDoNotFit, pictureAlt } from "@/lib/lessons/pictures";
import type { FigurePicture, Shape } from "@/lib/lessons/types";

type Of<K extends Shape["type"]> = Extract<Shape, { type: K }>;
const all = <K extends Shape["type"]>(p: FigurePicture, type: K) => p.shapes.filter((s): s is Of<K> => s.type === type);
const fits = (p: FigurePicture) => expect(labelsThatDoNotFit(p)).toEqual([]);

/** Curves, tangents and areas on a pair of axes (CLASS_SLIDES.md section 5: drawn from numbers). */
describe("a graph", () => {
  const base = { from: -2, to: 2, low: -1, high: 4 };
  it("runs a curve in one piece and leaves the plan where the curve does", () => {
    expect(all(graph("x squared", { ...base, curves: [{ f: (x) => x * x }] }), "line").filter((l) => l.at.length > 2)).toHaveLength(1);
    // 1/x: two branches, none of them crossing the gap.
    expect(all(graph("one over x", { ...base, low: -4, curves: [{ f: (x) => 1 / x }] }), "line").filter((l) => l.at.length > 2)).toHaveLength(2);
    // [x] jumps: no upright joins.
    const jumps = all(graph("steps", { ...base, low: -3, curves: [{ f: Math.floor, breaks: [-1, 0, 1, 2] }] }), "line").filter((l) => l.at.length > 2);
    expect(jumps).toHaveLength(4);
    for (const j of jumps) expect(new Set(j.at.map((p) => p[1])).size).toBe(1);
  });
  it("gives curves their own colours in turn, a tangent the second, and leaves the axes plain", () => {
    const f = (x: number) => x * x;
    const lines = all(graph("g", { ...base, curves: [{ f, says: "a" }, { f: () => 1 }, { f: () => 2, dashed: true }], tangents: [{ f, at: 0 }] }), "line");
    expect(lines.map((l) => l.ink)).toEqual([undefined, undefined, 0, 1, undefined, 1]);
  });
  it("puts a tangent on the curve with the curve's own slope", () => {
    const p = graph("tangent", { ...base, curves: [{ f: (x) => x * x }], tangents: [{ f: (x) => x * x, at: 1 }], dots: [[1, 1, "(1, 1)"]] });
    const dot = all(p, "circle")[0];
    const t = all(p, "line").filter((l) => l.at.length === 2 && l.step === 2)[0];
    const slope = (t.at[1][1] - t.at[0][1]) / (t.at[1][0] - t.at[0][0]);
    expect(t.at[0][1] + slope * (dot.x - t.at[0][0])).toBeCloseTo(dot.y, 3);
    // One across is 120 units and one up is 36 here, so a slope of 2 is drawn as 2 x (up / across).
    const k = (v: number) => p.shapes.flatMap((s) => (s.type === "line" && s.at.length > 2 ? [s.at] : []))[0].at(v)!;
    expect(slope).toBeCloseTo((-2 * ((k(0)[1] - dot.y) / -3)) / ((dot.x - k(0)[0]) / 3), 1);
    fits(p);
  });
  it("shades the area between two curves, and refuses one that leaves the plan", () => {
    const p = graph("area", { from: 0, to: 2, low: 0, high: 4, curves: [{ f: (x) => x * x }], areas: [{ f: (x) => x * x, from: 0, to: 2, says: "8/3" }] });
    expect(all(p, "poly")).toHaveLength(1);
    fits(p);
    expect(() => graph("bad", { ...base, curves: [], dots: [[9, 9, "far"]] })).toThrow(/plan/);
  });
  it("uses one scale both ways when asked", () => {
    const p = graph("circle", { from: -3, to: 3, low: -2, high: 2, square: true, curves: [], dots: [[0, 0, ""], [1, 0, ""], [0, 1, ""]] });
    const [o, x, y] = all(p, "circle");
    expect(x.x - o.x).toBeCloseTo(o.y - y.y);
    expect(pictureAlt(p)).toBe("circle");
  });
});

describe("strips under a curve", () => {
  it("stands each strip on the axis, as tall as the curve at its middle", () => {
    const p = strips("strips", (x) => x, { from: 0, to: 4, n: 4 });
    const tall = all(p, "poly").map((b) => b.at[2][1] - b.at[0][1]);
    expect(tall).toHaveLength(4);
    expect(tall[3] / tall[0]).toBeCloseTo(7);
    expect(all(p, "poly").every((b) => b.grow)).toBe(true);
    fits(p);
  });
});
