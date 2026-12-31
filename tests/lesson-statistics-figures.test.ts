import { describe, expect, it } from "vitest";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import { gaps, spread } from "@/lib/lessons/statisticsFigures";
import type { FigurePicture, Shape } from "@/lib/lessons/types";

const circles = (p: FigurePicture) => p.shapes.filter((s): s is Extract<Shape, { type: "circle" }> => s.type === "circle");
const texts = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "words" ? [s.text] : []));

describe("spread: values as dots on one scale", () => {
  it("places rows on a shared scale and stacks a repeated value", () => {
    const p = spread(["x", [1, 1, 3]], ["2x", [2, 2, 6]]);
    const c = circles(p);
    expect(c).toHaveLength(6);
    const [a, b, three, two, , six] = c;
    expect(a.x).toBe(b.x);
    expect(a.y).not.toBe(b.y);
    // 1 -> 3 is two units, 2 -> 6 is four: twice as far on the same scale.
    expect(six.x - two.x).toBeCloseTo(2 * (three.x - a.x), 4);
    expect(p.alt).toContain("2x: 2, 2, 6 (mean 3.33)");
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("starts the dots clear of a long row name", () => {
    const [first] = circles(spread(["wrong, right", [53, 83]]));
    expect(first.x - 8).toBeGreaterThan(8 + 12 * "wrong, right".length);
  });
  it("names each value and each mean", () => {
    const p = spread(["", [2, 4, 9]]);
    expect(texts(p)).toEqual(expect.arrayContaining(["2", "4", "9", "mean 5"]));
  });
});

describe("gaps: each value's distance from a centre", () => {
  it("draws one line a value, as long as its distance, and writes it", () => {
    const p = gaps([2, 4, 9], 5);
    const bars = p.shapes.filter((s): s is Extract<Shape, { type: "poly" }> => s.type === "poly");
    const len = bars.map((b) => Math.abs(b.at[1][0] - b.at[0][0]));
    expect(len[0]).toBeCloseTo(3 * len[1], 4);
    expect(len[2]).toBeCloseTo(4 * len[1], 4);
    expect(texts(p)).toEqual(expect.arrayContaining(["3", "1", "4"]));
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
});
