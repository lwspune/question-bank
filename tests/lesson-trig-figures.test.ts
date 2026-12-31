import { describe, expect, it } from "vitest";
import { curve, quarterTurn } from "@/lib/lessons/trigFigures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture } from "@/lib/lessons/types";

const lines = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "line" ? [s.at] : []));
const dots = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "circle" ? [s] : []));

describe("trigonometry pictures", () => {
  it("puts the point of the quarter circle at its angle, with its two legs", () => {
    for (const deg of [20, 30, 45, 60, 75]) {
      const p = quarterTurn(deg);
      const [dot] = dots(p);
      const axis = lines(p)[0];
      const [ox, oy] = axis[0];
      const r = axis[1][0] - ox;
      expect((dot.x - ox) / r).toBeCloseTo(Math.cos((deg * Math.PI) / 180));
      expect((oy - dot.y) / r).toBeCloseTo(Math.sin((deg * Math.PI) / 180));
      expect(labelsThatDoNotFit(p), `${deg}`).toEqual([]);
    }
    expect(() => quarterTurn(0)).toThrow();
    expect(() => quarterTurn(90)).toThrow();
  });
  it("draws a curve to scale and marks the values asked for", () => {
    const p = curve((d) => 3 + 2 * Math.sin((d * Math.PI) / 180) ** 2, 0, 90, [[0, "3"], [90, "5"], [45, "4"]]);
    const [low, high, mid] = dots(p);
    expect(mid.y).toBeCloseTo((low.y + high.y) / 2);
    expect(mid.x).toBeCloseTo((low.x + high.x) / 2);
    expect(high.y).toBeLessThan(low.y);
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("puts degrees on the ends only for an angle", () => {
    const said = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "words" ? [s.text] : []));
    expect(said(curve((d) => d, 0, 90, []))).toContain("90°");
    expect(said(curve((v) => v + 1 / v, 0.4, 3, [[1, "2"]], "t"))).toContain("3");
  });
  it("refuses a curve that runs off or a mark outside it", () => {
    expect(() => curve((d) => 1 / d, 0, 90, [])).toThrow();
    expect(() => curve((d) => d, 0, 90, [[100, "x"]])).toThrow();
    expect(() => curve(() => 1, 90, 0, [])).toThrow();
  });
});
