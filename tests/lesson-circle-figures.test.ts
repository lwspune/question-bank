import { describe, expect, it } from "vitest";
import { inCircle, twoCircles } from "@/lib/lessons/circleFigures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture } from "@/lib/lessons/types";

const circles = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "circle" ? [s] : []));
const lines = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "line" ? [s.at] : []));
const gap = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe("circle pictures", () => {
  it("puts points on the circle at their angles and draws the joins", () => {
    const p = inCircle({ A: 180, B: 0, C: 60 }, ["AC", "BC", "AB"], { right: ["ACB"], says: [["AB", "d"]] });
    const c = circles(p)[0];
    for (const [a, b] of lines(p).slice(0, 3)) for (const at of [a, b]) expect(gap(at, [c.x, c.y])).toBeCloseTo(c.r);
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("takes a point off the circle in units of the radius", () => {
    const p = inCircle({ O: [0, 0], P: [2, 0], T: 60 }, ["PT", "OT"], { angles: [["OPT", "30°"]] });
    const c = circles(p)[0];
    const [pt] = lines(p);
    expect(gap(pt[0], [c.x, c.y])).toBeCloseTo(2 * c.r);
    expect(labelsThatDoNotFit(p)).toEqual([]);
    expect(() => inCircle({ A: 0 }, ["AB"])).toThrow();
  });
  it("draws two circles to scale with a common tangent that touches both", () => {
    for (const kind of ["direct", "transverse"] as const) {
      const p = twoCircles(4.5, 3.5, 10, { tangent: kind, says: ["4.5", "3.5", "10", "?"] });
      const [a, b] = circles(p);
      expect(a.r / b.r).toBeCloseTo(4.5 / 3.5);
      expect((b.x - a.x) / a.r).toBeCloseTo(10 / 4.5);
      const t = lines(p)[0];
      const len = gap(t[0], t[1]) / (a.r / 4.5);
      expect(len).toBeCloseTo(Math.sqrt(100 - (kind === "direct" ? 1 : 64)));
      expect(labelsThatDoNotFit(p)).toEqual([]);
    }
  });
  it("draws touching and crossing circles and refuses impossible ones", () => {
    expect(labelsThatDoNotFit(twoCircles(10, 6, 4, { says: ["10", "6", "4"] }))).toEqual([]);
    expect(labelsThatDoNotFit(twoCircles(10, 10, 10, { chord: true }))).toEqual([]);
    expect(() => twoCircles(9, 4, 12, { tangent: "transverse" })).toThrow();
    expect(() => twoCircles(9, 4, 30, { chord: true })).toThrow();
  });
});
