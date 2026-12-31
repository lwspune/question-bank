import { describe, expect, it } from "vitest";
import { ball, block, bowl, cone, cylinder, dome, frustum, glide, histogram, ogive, plan, shape, sight, solids, triangle } from "@/lib/lessons/geometry";
import { circle, line } from "@/lib/lessons/figures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture } from "@/lib/lessons/types";

const spread = (at: [number, number][], i: 0 | 1) => Math.max(...at.map((p) => p[i])) - Math.min(...at.map((p) => p[i]));
const inside = (p: FigurePicture) =>
  p.shapes.every((s) => (s.type === "poly" || s.type === "line" ? s.at.every(([x, y]) => x >= 0 && x <= 560 && y >= 0 && y <= p.height) : true));

describe("class slide geometry", () => {
  it("draws a shape to scale with its sides named outside it", () => {
    const p = shape("x", [[0, 0], [12, 0], [12, 5], [0, 5]], ["12", "5"]);
    const [body] = p.shapes;
    expect(body.type === "poly" && spread(body.at, 0) / spread(body.at, 1)).toBeCloseTo(12 / 5);
    expect(labelsThatDoNotFit(p)).toEqual([]);
    const five = p.shapes.find((s) => s.type === "words" && s.text === "5");
    expect(five?.type === "words" && body.type === "poly" && five.x > Math.max(...body.at.map((q) => q[0]))).toBe(true);
  });
  it("gives a plan one scale both ways", () => {
    let k = 0;
    const p = plan("x", 20, 10, (at, unit) => {
      k = unit;
      return [circle(...at(10, 5), 5 * unit), line(at(0, 0), at(20, 0))];
    });
    const base = p.shapes[1];
    expect(base.type === "line" && spread(base.at, 0)).toBeCloseTo(20 * k);
  });
  it("draws every solid to one scale, inside the picture", () => {
    const p = solids(cylinder(3, 6, ["3", "6"], "cylinder"), cone(3, 6, ["3", "6", "l"], "cone"), ball(3, ["3"], "ball"));
    const polys = p.shapes.flatMap((s) => (s.type === "poly" ? [spread(s.at, 0)] : []));
    expect(polys[0]).toBeCloseTo(polys[2]);
    expect(polys[2]).toBeCloseTo(polys[3]);
    for (const each of [p, solids(dome(3), bowl(3)), solids(frustum(6, 3, 9, ["6", "3", "9", "l"])), solids(frustum(14, 35, 40, ["14", "35", "40"])), solids(block(9, 9, 9), cylinder(2, 12)), solids(cone(7, 24, ["7", "24", "25"]))]) {
      expect(labelsThatDoNotFit(each)).toEqual([]);
      expect(inside(each)).toBe(true);
    }
  });
  it("keeps a right triangle true to its angle", () => {
    for (const deg of [30, 45, 60, 28.07]) {
      const p = triangle(deg, ["a", "b", "c"]);
      const [body] = p.shapes;
      expect(body.type === "poly" && Math.atan(spread(body.at, 1) / spread(body.at, 0)) * (180 / Math.PI)).toBeCloseTo(deg);
      expect(labelsThatDoNotFit(p)).toEqual([]);
      expect(inside(p)).toBe(true);
    }
  });
  it("puts each viewer where the angle says", () => {
    const p = sight("h", [[30, "left", "far"], [60, "left", "near"]]);
    const looks = p.shapes.flatMap((s) => (s.type === "line" && s.at[1][1] === 26 && s.at[0][1] > 26 ? [spread(s.at, 0)] : []));
    expect(looks[1] / looks[0]).toBeCloseTo(3);
    for (const each of [p, sight("100 m", [[30, "right", "?"]], "top"), sight("50 m", [[30, "left", "a"], [60, "right", "b"]]), sight("", [[45, "left", ""]])]) {
      expect(labelsThatDoNotFit(each)).toEqual([]);
      expect(inside(each)).toBe(true);
    }
  });
  it("keeps the angle of a far point clear of the next point's line", () => {
    const p = sight("h", [[45, "left", ""], [60, "left", ""]]);
    const label = p.shapes.find((s) => s.type === "words" && s.text === "45°");
    const next = p.shapes.find((s) => s.type === "line" && s.at[1][1] === 26 && Math.abs(spread(s.at, 0) / spread(s.at, 1) - 1 / Math.sqrt(3)) < 0.01);
    if (label?.type !== "words" || next?.type !== "line") throw new Error("not drawn");
    const [[x, ground]] = next.at;
    expect(label.at[0] + 20).toBeLessThan(x + (ground - label.at[1]) / Math.sqrt(3));
  });
  it("draws classes without gaps and reads the median at half the total", () => {
    const h = histogram([0, 10, 20, 30], [4, 10, 6], { polygon: true, mark: 1 });
    const bars = h.shapes.flatMap((s) => (s.type === "poly" ? [s.at] : []));
    expect(bars[0][1][0]).toBeCloseTo(bars[1][0][0]);
    expect(labelsThatDoNotFit(h)).toEqual([]);
    const o = ogive([0, 10, 20, 30], [4, 10, 6]);
    expect(o.alt).toContain("reached at 16, the median");
    expect(labelsThatDoNotFit(o)).toEqual([]);
  });
  it("moves shapes in from where it is told", () => {
    expect(glide([0, -80], circle(1, 2, 3), line([0, 0], [1, 1])).map((s) => s.away)).toEqual([[0, -80], [0, -80]]);
  });
});
