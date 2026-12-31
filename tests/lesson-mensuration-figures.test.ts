import { describe, expect, it } from "vitest";
import { equalCoins, halfCircles, rhombus, sectorOf, segmentCut, tangentRing } from "@/lib/lessons/mensurationFigures";
import { labelsThatDoNotFit, pictureAlt } from "@/lib/lessons/pictures";
import type { FigurePicture } from "@/lib/lessons/types";

type Pt = [number, number];
const polys = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "poly" ? [s.at] : []));
const circles = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "circle" ? [s] : []));
const far = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe("mensuration pictures", () => {
  it("draws a segment whose chord is true to the angle", () => {
    const p = segmentCut(90);
    const [seg] = polys(p);
    const [c] = circles(p);
    expect(far(seg[0], seg[seg.length - 1]) / c.r).toBeCloseTo(Math.SQRT2);
    expect(() => segmentCut(0)).toThrow();
    expect(() => segmentCut(360)).toThrow();
  });
  it("lays the chord of the big circle on the small one", () => {
    const p = tangentRing(25, 24);
    const [outer, inner] = circles(p);
    expect(inner.r / outer.r).toBeCloseTo(24 / 25);
    const [tri] = polys(p);
    expect(far(tri[1], tri[2]) / outer.r).toBeCloseTo(7 / 25);
    expect(() => tangentRing(5, 5)).toThrow();
  });
  it("lets equal coins just touch", () => {
    for (const n of [3, 4] as const) {
      const c = circles(equalCoins(n));
      expect(c).toHaveLength(n);
      expect(far([c[0].x, c[0].y], [c[1].x, c[1].y])).toBeCloseTo(2 * c[0].r);
    }
  });
  it("opens a sector by its angle and names it", () => {
    const p = sectorOf(150, "20", "arc");
    const s = p.shapes.find((x) => x.type === "sector")!;
    expect(s.type === "sector" && s.to - s.from).toBeCloseTo(150 / 360);
    expect(pictureAlt(p)).toContain("150");
    expect(() => sectorOf(400, "1")).toThrow();
  });
  it("draws half circles on the pieces of a diameter", () => {
    const p = halfCircles(18, [[0, 18, "up"], [6, 18, "up"], [0, 6, "down"]], ["6", "6", "6"]);
    const [big, , small] = polys(p);
    const wide = (q: Pt[]) => Math.max(...q.map((v) => v[0])) - Math.min(...q.map((v) => v[0]));
    expect(wide(small) / wide(big)).toBeCloseTo(1 / 3);
    expect(() => halfCircles(6, [[0, 7, "up"]])).toThrow();
  });
  it("crosses the diagonals of a rhombus at the middle", () => {
    const [[l, b, r, t]] = polys(rhombus(48, 14));
    expect(far(l, r) / far(t, b)).toBeCloseTo(48 / 14);
    expect(far(l, b)).toBeCloseTo(far(b, r));
    expect(() => rhombus(0, 4)).toThrow();
  });
  it("keeps every label inside the picture and apart", () => {
    const all = [
      segmentCut(90, "r"),
      segmentCut(120, "2.1"),
      tangentRing(25, 24, "14"),
      equalCoins(3, "4"),
      equalCoins(4, "7"),
      sectorOf(30, "105", "55"),
      sectorOf(150, "20", "arc"),
      sectorOf(340, "30", ""),
      halfCircles(18, [[0, 18, "up"]], ["6", "6", "6"]),
      rhombus(48, 14, ["48", "14", "25"]),
      rhombus(8, 6, ["8", "6", ""]),
    ];
    for (const p of all) expect(labelsThatDoNotFit(p)).toEqual([]);
  });
});
