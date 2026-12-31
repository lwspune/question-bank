import { describe, expect, it } from "vitest";
import { crossedOut, diagonals, orders, planes, product, squash, turns, written } from "@/lib/lessons/matrixFigures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture, Shape } from "@/lib/lessons/types";

type Of<K extends Shape["type"]> = Extract<Shape, { type: K }>;
const all = <K extends Shape["type"]>(p: FigurePicture, type: K) => p.shapes.filter((s): s is Of<K> => s.type === type);
const said = (p: FigurePicture) => all(p, "words").map((w) => w.text);
const fits = (p: FigurePicture) => expect(labelsThatDoNotFit(p)).toEqual([]);

/** Matrices and determinants, worked out by the picture itself (CLASS_SLIDES.md section 5). */
describe("matrix pictures", () => {
  it("multiplies rows by columns and marks the row, the column and the answer they give", () => {
    const p = product([[1, 2], [3, 4]], [[5, 6], [7, 8]]);
    expect(said(p)).toEqual(["1", "2", "3", "4", "×", "5", "6", "7", "8", "=", "19", "22", "43", "50"]);
    // Row 1, column 1 and the answer cell.
    expect(all(p, "poly").filter((s) => s.fill !== undefined)).toHaveLength(5);
    expect(() => product([[1, 2]], [[1, 2]])).toThrow(/columns/);
    fits(p);
    fits(product([[1, 2, 2], [2, 1, 2], [2, 2, 1]], [[1, 2, 2], [2, 1, 2], [2, 2, 1]]));
  });
  it("draws orders to scale and gives the outside numbers, or says they do not fit", () => {
    const p = orders([3, 5], [5, 3]);
    expect(said(p)).toEqual(["3 × 5", "5 × 3", "3 × 3"]);
    fits(p);
    const no = orders([2, 2], [3, 2]);
    expect(said(no)).toContain("does not fit");
    fits(no);
    fits(orders([2, 3], [3, 5]));
  });
  it("adds the three products going down and takes away the three going up", () => {
    const p = diagonals([[1, 2, 3], [0, 1, 4], [5, 6, 0]]);
    // 0 + 40 + 0 down, 15 + 24 + 0 up: 1.
    expect(said(p).slice(-2)).toEqual(["down: 40", "up: 39"]);
    expect(all(p, "line").filter((l) => l.step)).toHaveLength(12);
    fits(p);
  });
  it("crosses out a row and a column and leaves the four numbers of the minor", () => {
    const p = crossedOut([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 0, 1);
    expect(all(p, "poly").filter((s) => s.fill === 0)).toHaveLength(4);
    expect(said(p)).toContain("sign −");
    expect(said(crossedOut([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1, 1))).toContain("sign +");
    fits(p);
  });
  it("turns the unit square into a shape whose area is the determinant, a line when it is 0", () => {
    const p = squash([[2, 1], [1, 3]]);
    const [square, shape] = all(p, "poly");
    const area = (at: [number, number][]) => Math.abs(at.reduce((s, [x, y], i) => s + x * at[(i + 1) % at.length][1] - at[(i + 1) % at.length][0] * y, 0) / 2);
    expect(area(shape.at) / area(square.at)).toBeCloseTo(5, 6);
    expect(said(p)).toContain("area 5");
    const flat = squash([[2, 4], [1, 2]]);
    expect(area(all(flat, "poly")[1].at)).toBeCloseTo(0, 6);
    for (const x of [p, flat, squash([[0, 1], [1, 0]]), squash([[-1, 0], [0, -1]]), squash([[3, 0], [0, 3]])]) fits(x);
  });
  it("turns by the same angle again and again", () => {
    const p = turns(30, 3);
    expect(all(p, "line").filter((l) => l.step)).toHaveLength(3);
    expect(said(p)).toEqual(["A", "A²", "A³"]);
    fits(p);
    fits(turns(40, 2, ["θ", "2θ"]));
  });
  it("stands planes on edge: one line shared, a triangle, or parallel", () => {
    for (const kind of ["share a line", "triangle", "two parallel", "all parallel", "two the same"] as const) {
      const p = planes(kind);
      expect(all(p, "line")).toHaveLength(3);
      fits(p);
    }
    expect(all(planes("share a line"), "circle")).toHaveLength(1);
    expect(all(planes("triangle"), "circle")).toHaveLength(0);
    expect(said(planes("two the same"))).toContain("same plane");
  });
  it("writes matrices and signs in one row, a mark where asked", () => {
    const p = written("a matrix and its transpose", { m: [[1, 2], [3, 4]], mark: (r, c) => (r < c ? 0 : r > c ? 1 : undefined) }, "flip", { m: [[1, 3], [2, 4]], mark: (r, c) => (r < c ? 1 : r > c ? 0 : undefined) });
    expect(all(p, "poly").map((s) => s.fill)).toEqual([0, 1, 1, 0]);
    fits(p);
    expect(() => written("too wide", ...Array.from({ length: 6 }, () => ({ m: [[1, 2, 3]] })))).toThrow(/wide/);
  });
});
