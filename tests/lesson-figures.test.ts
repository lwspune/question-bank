import { describe, expect, it } from "vitest";
import { balls, clock, columns, figure, grid, line, pie, poly, squares, venn, words } from "@/lib/lessons/figures";
import { labelsThatDoNotFit, pictureAlt } from "@/lib/lessons/pictures";

/** Pictures that are not a road or a bar: drawn from shapes that appear one after another. */
describe("a figure", () => {
  it("shades the right number of the hundred squares, group by group", () => {
    const g = grid([20, "tax"], [15, "rent"]);
    const shaded = g.shapes.filter((s) => s.type === "poly" && s.fill !== undefined && s.at[0][0] < 210);
    expect(shaded).toHaveLength(35);
    expect(new Set(shaded.map((s) => s.step))).toEqual(new Set([1, 2]));
    expect(pictureAlt(g)).toBe("A square of 100 small squares: 20 for tax, 15 for rent, 65 left.");
  });
  it("cuts a pie in the ratio of its parts, whole turn used up", () => {
    const cuts = pie(["rent", 30], ["food", 10]).shapes.flatMap((s) => (s.type === "sector" ? [[s.from, s.to]] : []));
    expect(cuts).toEqual([[0, 0.75], [0.75, 1]]);
  });
  it("draws columns to one scale, parts stacked from the ground up", () => {
    const c = columns(["now", [[30, "30"], [10, "10"]]], ["then", [[20, "20"]]]);
    const tall = c.shapes.flatMap((s) => (s.type === "poly" ? [Math.abs(s.at[0][1] - s.at[2][1])] : []));
    expect(tall[0] / tall[1]).toBeCloseTo(3);
    expect(tall[0] / tall[2]).toBeCloseTo(1.5);
  });
  it("puts each count in its own part of two circles", () => {
    expect(pictureAlt(venn(["Hindi", 28], 12, ["English", 20], 40))).toBe("Two overlapping circles, Hindi and English: 28 only in Hindi, 12 in both, 20 only in English, 40 outside.");
  });
  it("lays out squares in rows and columns, and shades those asked for", () => {
    const s = squares({ across: ["1", "2", "3"], down: ["1", "2"], shade: (a, d) => a === d });
    expect(s.shapes.filter((x) => x.type === "poly" && x.fill !== undefined)).toHaveLength(2);
  });
  it("draws the balls it is given, by name", () => {
    expect(pictureAlt(balls(["red", 3], ["blue", 2]))).toBe("3 red, 2 blue.");
  });
  it("points a clock's hands by the time, the hour hand moving on with the minutes", () => {
    const c = clock([[3, 0], [3, 30]]);
    expect(c.turners.map((t) => [t.hand, t.from, t.to])).toEqual([["hour", 0.25, 3.5 / 12], ["minute", 0, 0.5]]);
  });
  it("finds words outside the picture and words on top of each other", () => {
    expect(labelsThatDoNotFit(figure("x", 100, words(550, 50, "outside")))).toEqual(["outside"]);
    expect(labelsThatDoNotFit(figure("x", 100, words(100, 50, "one"), words(110, 55, "two")))).toEqual(["two"]);
    expect(labelsThatDoNotFit(figure("x", 100, poly([[0, 0], [9, 0], [9, 9]]), line([0, 0], [5, 5]), words(100, 50, "one"), words(300, 50, "two")))).toEqual([]);
  });
});
