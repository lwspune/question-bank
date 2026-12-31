import { describe, expect, it } from "vitest";
import { coords, dot, line, path, ring, seg, shape, slid, note } from "@/lib/lessons/coordinateFigures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture, Shape } from "@/lib/lessons/types";

type Of<K extends Shape["type"]> = Extract<Shape, { type: K }>;
const all = <K extends Shape["type"]>(p: FigurePicture, type: K) => p.shapes.filter((s): s is Of<K> => s.type === type);
const view = { x: [-4, 4] as [number, number], y: [-3, 3] as [number, number] };

/** Points, lines and curves on square axes: one unit is as long across as up. */
describe("a coordinate plan", () => {
  it("keeps one unit as long across as up, with y going up", () => {
    const [a, b, c] = all(coords("p", view, dot(0, 0), dot(1, 0), dot(0, 1)), "circle");
    expect(b.x - a.x).toBeCloseTo(a.y - c.y, 6);
    expect(c.y).toBeLessThan(a.y);
  });
  it("cuts a line to the plan, upright ones too, and it passes through its points", () => {
    for (const l of [line(1, -1, 0), line(1, 0, -2), line(0, 1, 1), line(3, 1, 0)]) {
      const p = coords("p", view, l, dot(0, 0));
      const drawn = all(p, "line").filter((s) => s.step === 1)[0];
      expect(drawn.at).toHaveLength(2);
    }
    const p = coords("p", view, line(1, -1, 0), dot(2, 2));
    const [u, v] = all(p, "line").filter((s) => s.step === 1)[0].at;
    const d = all(p, "circle")[0];
    expect((v[0] - u[0]) * (d.y - u[1]) - (v[1] - u[1]) * (d.x - u[0])).toBeCloseTo(0, 5);
  });
  it("colours curves in turn and pieces of a line in the second colour, never a dashed one", () => {
    const p = coords("p", view, line(1, -1, 0), ring(0, 0, 2), line(1, 1, 0, { dashed: true }), seg([0, 0], [1, 1]));
    expect(p.shapes.slice(2).map((s) => ("ink" in s ? s.ink : undefined))).toEqual([0, 1, undefined, 1]);
  });
  it("draws a circle of the true radius", () => {
    const p = coords("p", view, ring(0, 0, 2), dot(2, 0));
    expect(all(p, "circle")[0].r).toBeCloseTo(all(p, "circle")[1].x - all(p, "circle")[0].x, 6);
  });
  it("refuses a point or a circle off the plan", () => {
    expect(() => coords("p", view, dot(9, 0))).toThrow();
    expect(() => coords("p", view, ring(3, 0, 2))).toThrow();
  });
  it("cuts a curve where it leaves the plan", () => {
    const p = coords("p", view, path((t) => [t * t, t], -4, 4));
    const [piece] = all(p, "line").filter((s) => s.step === 1);
    expect(piece.at.length).toBeGreaterThan(20);
    expect(Math.max(...piece.at.map((q) => q[0]))).toBeLessThanOrEqual(560);
  });
  it("opens one item after another, a group together, and can slide one in", () => {
    const p = coords("p", view, [dot(0, 0), dot(1, 1)], seg([0, 0], [1, 1]), slid([1, 0], dot(2, 1)));
    expect(all(p, "circle").map((c) => c.step)).toEqual([1, 1, 3]);
    expect(all(p, "circle")[2].away?.[0]).toBeGreaterThan(0);
  });
  it("keeps names off each other and inside the picture", () => {
    const p = coords("p", view, dot(1, 1, "(1, 1)"), dot(1, 1, "P"), dot(4, 3, "(4, 3)"), dot(-4, -3, "(−4, −3)"), line(1, -1, 0, { says: "y = x" }), shape([[0, 0], [2, 0], [0, 2]], ["2", "", "2"]), note(-2, 2, "area 2"));
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("keeps names off lines, those drawn after them too", () => {
    const p = coords("p", view, line(1, -1, 0, { says: "y = x" }), dot(-1, 0, "(-1, 0)"), line(1, -1, 2), seg([-3, 2], [3, -2]));
    const strokes = all(p, "line").filter((l) => !l.dashed);
    for (const w of all(p, "words")) {
      const width = w.text.length * 11;
      const left = w.side === "start" ? w.x : w.side === "end" ? w.x - width : w.x - width / 2;
      const hit = strokes.some(({ at: [[x0, y0], [x1, y1]] }) =>
        Array.from({ length: 401 }, (_, i) => i / 400).some((u) => {
          const [x, y] = [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u];
          return x > left && x < left + width && y > w.y - 9 && y < w.y + 10;
        }),
      );
      expect(hit, w.text).toBe(false);
    }
  });
});
