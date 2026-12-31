import { describe, expect, it } from "vitest";
import { areaGrid, differenceMove, meetingLines, parabola, polyCurve, shadedLine } from "@/lib/lessons/algebraFigures";
import { labelsThatDoNotFit, pictureAlt } from "@/lib/lessons/pictures";
import type { FigurePicture } from "@/lib/lessons/types";

type Point = [number, number];
const polys = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "poly" ? [s] : []));
const circles = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "circle" ? [s] : []));
const wide = (at: Point[]) => Math.max(...at.map((q) => q[0])) - Math.min(...at.map((q) => q[0]));
const tall = (at: Point[]) => Math.max(...at.map((q) => q[1])) - Math.min(...at.map((q) => q[1]));
const fits = (p: FigurePicture) => expect(labelsThatDoNotFit(p)).toEqual([]);

describe("algebra pictures", () => {
  it("cuts a rectangle into parts true to their sides", () => {
    const p = areaGrid([[3, "x"], [1, "2"]], [[2, "x"], [1, "3"]], [["x²", "2x"], ["3x", "6"]]);
    const cells = polys(p).map((s) => s.at);
    expect(cells).toHaveLength(4);
    expect(wide(cells[0]) / wide(cells[1])).toBeCloseTo(3);
    expect(tall(cells[0]) / tall(cells[2])).toBeCloseTo(2);
    expect(wide(cells[0]) / tall(cells[0])).toBeCloseTo(3 / 2);
    expect(() => areaGrid([[0, "x"]], [[1, "y"]])).toThrow();
    fits(p);
  });
  it("moves the top piece so a² − b² becomes (a + b) by (a − b)", () => {
    const p = differenceMove(5, 2);
    const [bottom, moved] = polys(p).filter((s) => !s.dashed).map((s) => s.at);
    expect((wide(bottom) + wide(moved)) / tall(bottom)).toBeCloseTo(7 / 3);
    expect(polys(p).some((s) => s.away)).toBe(true);
    expect(() => differenceMove(2, 5)).toThrow();
    fits(p);
  });
  it("crosses the number line at the roots", () => {
    const p = parabola(1, -5, 6, { from: 0, to: 5 });
    const at = (v: number) => 30 + (v / 5) * 500;
    expect(circles(p).map((c) => c.x)).toEqual([at(2), at(3)]);
    expect(pictureAlt(p)).toContain("2 and 3");
    expect(circles(parabola(1, -4, 4, { from: 0, to: 4 }))).toHaveLength(1);
    expect(circles(parabola(1, 0, 1, { from: -2, to: 2 }))).toHaveLength(0);
    expect(() => parabola(0, 1, 1, { from: 0, to: 1 })).toThrow();
    fits(p);
    fits(parabola(-1, 5, -6, { from: 0, to: 5 }));
  });
  it("puts the meeting point of two lines where both are true", () => {
    const p = meetingLines([1, 1, 5], [1, -1, 1], { from: 0, to: 6 });
    expect(circles(p)).toHaveLength(1);
    expect(pictureAlt(p)).toContain("(3, 2)");
    expect(circles(meetingLines([1, 1, 5], [2, 2, 4], { from: 0, to: 6 }))).toHaveLength(0);
    fits(p);
  });
  it("shades a number line with open and closed ends", () => {
    const p = shadedLine(0, 10, [[2, 5, "open", "closed"]]);
    const [a, b] = circles(p);
    expect(b.x - a.x).toBeCloseTo((3 / 10) * 500);
    expect(a.fill).toBeUndefined();
    expect(b.fill).toBeDefined();
    expect(circles(shadedLine(0, 10, [[-Infinity, 3, "open", "open"]]))).toHaveLength(1);
    expect(() => shadedLine(0, 10, [[5, 2, "open", "open"]])).toThrow();
    fits(p);
  });
  it("draws a longer curve and dots only its true roots", () => {
    const p = polyCurve([1, -2, -5, 6], [-2, 1, 3], { from: -3, to: 4 });
    const at = (v: number) => 30 + ((v + 3) / 7) * 500;
    expect(circles(p).map((c) => c.x)).toEqual([-2, 1, 3].map(at));
    expect(() => polyCurve([1, -2, -5, 6], [2], { from: -3, to: 4 })).toThrow();
    fits(p);
  });
});
