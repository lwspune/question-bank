import { describe, expect, it } from "vitest";
import { angleTriangle, crossedPoles, smallTriangles, triangleABC, triangleCircle } from "@/lib/lessons/triangleFigures";
import { labelsThatDoNotFit, pictureAlt } from "@/lib/lessons/pictures";
import type { FigurePicture } from "@/lib/lessons/types";

const polys = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "poly" ? [s.at] : []));
const far = (a: [number, number], b: [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe("triangle pictures", () => {
  it("draws the triangle to its three sides", () => {
    const [[a, b, c]] = polys(triangleABC({ sides: [14, 15, 13] }));
    expect(far(b, c) / far(a, b)).toBeCloseTo(14 / 13);
    expect(far(c, a) / far(a, b)).toBeCloseTo(15 / 13);
    expect(() => triangleABC({ sides: [3, 4, 8] })).toThrow();
  });
  it("puts the foot of the altitude, bisector and median where each belongs", () => {
    const share = (foot: "altitude" | "bisector" | "median") => {
      const p = triangleABC({ sides: [25, 20, 15], foot });
      const [[, b, c]] = polys(p);
      const line = p.shapes.find((s) => s.type === "line")!;
      return (line as { at: [number, number][] }).at[1][0] === undefined ? 0 : ((line as { at: [number, number][] }).at[1][0] - b[0]) / (c[0] - b[0]);
    };
    expect(share("altitude")).toBeCloseTo(9 / 25);
    expect(share("bisector")).toBeCloseTo(15 / 35);
    expect(share("median")).toBeCloseTo(0.5);
  });
  it("cuts a small triangle off the top, true to its share of the side", () => {
    const [whole, small] = polys(triangleABC({ sides: [10, 9, 8], cut: 0.2 }));
    expect(far(small[1], small[2]) / far(whole[1], whole[2])).toBeCloseTo(0.2);
  });
  it("shades the square of the side count", () => {
    const p = smallTriangles(2, 3);
    expect(p.shapes.filter((s) => s.type === "poly" && s.fill !== undefined)).toHaveLength(4);
    expect(p.shapes.filter((s) => s.type === "poly")).toHaveLength(9);
  });
  it("crosses the lines between two poles at ab over a + b", () => {
    expect(pictureAlt(crossedPoles(10, 15))).toContain("cross at height 6");
  });
  it("lets the bisectors meet at 90 plus or minus half the third angle", () => {
    const at = (meet: "inside" | "outside") => {
      const p = angleTriangle(60, 40, { meet });
      const [, b, c] = polys(p)[0];
      const lines = p.shapes.flatMap((s) => (s.type === "line" ? [s.at] : [])).slice(-2);
      const e = lines[0][1];
      expect(far(e, lines[1][1])).toBeLessThan(0.01);
      const dot = (b[0] - e[0]) * (c[0] - e[0]) + (b[1] - e[1]) * (c[1] - e[1]);
      return (Math.acos(dot / far(b, e) / far(c, e)) * 180) / Math.PI;
    };
    expect(at("inside")).toBeCloseTo(130);
    expect(at("outside")).toBeCloseTo(50);
  });
  it("draws the circle inside and the circle around to size", () => {
    const r = (way: "inside" | "around") => {
      const p = triangleCircle([13, 12, 5], way);
      const [a, b] = polys(p)[0];
      const c = p.shapes.find((s) => s.type === "circle" && s.r > 10) as { r: number };
      return (c.r * 5) / far(a, b);
    };
    expect(r("inside")).toBeCloseTo(2);
    expect(r("around")).toBeCloseTo(6.5);
  });
  it("fits every label", () => {
    const list = [
      triangleABC({ sides: [25, 20, 15], says: ["25", "20", "15"], right: true }),
      triangleABC({ sides: [25, 20, 15], says: ["", "b", "c"], foot: "altitude", footSays: ["m", "n", "p"], right: true }),
      triangleABC({ sides: [10, 9, 8], cut: 0.4, cutSays: "DE" }),
      triangleABC({ sides: [10, 9, 8], medial: true }),
      smallTriangles(1, 2), angleTriangle(60, 40, { says: ["80°", "60°", "40°"], extend: "100°" }),
      angleTriangle(60, 40, { meet: "inside", meetSays: "130°" }), angleTriangle(60, 70, { meet: "outside", meetSays: "65°" }),
      triangleCircle([13, 12, 5], "inside", "r"), triangleCircle([20, 16, 12], "around", "R"), smallTriangles(4, 5), crossedPoles(10, 15),
    ];
    for (const p of list) expect(labelsThatDoNotFit(p), pictureAlt(p)).toEqual([]);
  });
});
