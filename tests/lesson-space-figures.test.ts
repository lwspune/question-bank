import { describe, expect, it } from "vitest";
import { arc, arrow, ball, dot, face, flat, rightAt, seg, space } from "@/lib/lessons/spaceFigures";
import { labelsThatDoNotFit, PICTURE_WIDTH } from "@/lib/lessons/pictures";
import type { FigurePicture } from "@/lib/lessons/types";

const lines = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "line" ? [s.at] : []));
const circles = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "circle" ? [s] : []));
const gap = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const inside = (p: FigurePicture) =>
  p.shapes.every((s) => (s.type === "line" || s.type === "poly" ? s.at.every(([x, y]) => x >= 0 && x <= PICTURE_WIDTH && y >= 0 && y <= p.height) : true));

describe("arrows on a plane", () => {
  it("keeps one scale both ways, with y going up", () => {
    const p = flat("two arrows", [arrow([0, 0], [4, 0], "a"), arrow([0, 0], [0, 3], "b"), seg([4, 0], [0, 3])]);
    const [a, b, c] = lines(p);
    expect(gap(a[0], a[1]) / 4).toBeCloseTo(gap(b[0], b[1]) / 3);
    expect(gap(c[0], c[1]) / 5).toBeCloseTo(gap(a[0], a[1]) / 4);
    expect(b[1][1]).toBeLessThan(b[0][1]);
    expect(inside(p)).toBe(true);
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("draws an arrow head at the far end", () => {
    const p = flat("one arrow", [arrow([0, 0], [2, 1])]);
    const head = p.shapes.find((s) => s.type === "poly")!;
    expect(head.type === "poly" && head.at[0]).toEqual(lines(p)[0][1]);
  });
  it("marks a right angle and an angle at a point", () => {
    const p = flat("angles", [arrow([0, 0], [4, 0]), arrow([0, 0], [0, 4]), rightAt([0, 0], [4, 0], [0, 4]), arc([0, 0], [4, 0], [4, 4], "45°")]);
    expect(inside(p)).toBe(true);
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
});

describe("pictures in space", () => {
  it("draws the three axes and fits them", () => {
    const p = space("axes and a point", [dot([1, 2, 3], "P")], { axes: 4 });
    expect(p.shapes.filter((s) => s.type === "words").map((s) => (s.type === "words" ? s.text : ""))).toEqual(expect.arrayContaining(["x", "y", "z", "P"]));
    expect(inside(p)).toBe(true);
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("draws a ball of true radius up the page", () => {
    const p = space("a ball", [ball([0, 0, 0], 2), seg([0, 0, 0], [0, 0, 2])]);
    const [c] = circles(p);
    const up = lines(p).at(-1)!;
    expect(gap(up[0], up[1])).toBeCloseTo(c.r);
    expect(inside(p)).toBe(true);
  });
  it("shades a face", () => {
    const p = space("a plane", [face([[2, 0, 0], [0, 2, 0], [0, 0, 2]])], { axes: 3 });
    expect(p.shapes.some((s) => s.type === "poly" && s.at.length === 3 && s.fill !== undefined)).toBe(true);
    expect(inside(p)).toBe(true);
  });
});
