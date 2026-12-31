import { describe, expect, it } from "vitest";
import { areas, balls, clock, columns, cross, figure, grid, level, line, pie, poly, squares, tank, venn, words } from "@/lib/lessons/figures";
import { equalParts, labelsThatDoNotFit, pictureAlt, sale } from "@/lib/lessons/pictures";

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
  it("stands rectangles side by side, to one scale each way, and to the same scale both ways when shapes matter", () => {
    const sizes = (p: ReturnType<typeof areas>) => p.shapes.flatMap((s) => (s.type === "poly" ? [[s.at[1][0] - s.at[0][0], Math.abs(s.at[2][1] - s.at[0][1])]] : []));
    const money = sizes(areas([["A", 12, 2000, "12 months", "2000"], ["B", 6, 4000, "6 months", "4000"]]));
    expect(money[0][0] / money[1][0]).toBeCloseTo(2);
    expect(money[0][1] / money[1][1]).toBeCloseTo(0.5);
    const [square] = sizes(areas([["", 6, 6, "6", "6"], ["", 4, 9, "4", "9"]], "true shape"));
    expect(square[0]).toBeCloseTo(square[1]);
    expect(labelsThatDoNotFit(areas([["A", 12, 2000, "12 months", "2000"], ["B", 6, 4000, "6 months", "4000"]]))).toEqual([]);
  });
  it("fills a tank from the bottom, each layer as tall as its share", () => {
    const t = tank(12, [[4, "2 hours"], [8, "4 more hours"]], "leak");
    const layers = t.shapes.flatMap((s) => (s.type === "poly" && s.fill !== undefined ? [s.at] : []));
    const high = layers.map((at) => Math.abs(at[0][1] - at[2][1]));
    expect(high[1] / high[0]).toBeCloseTo(2);
    expect(high[0] + high[1]).toBeCloseTo(180);
    expect(layers[1][2][1]).toBeCloseTo(layers[0][0][1]);
    expect(pictureAlt(t)).toBe("A tank drawn to scale, filling up. From the bottom: 2 hours, 4 more hours. Going out below: leak.");
    expect(labelsThatDoNotFit(t)).toEqual([]);
  });
  it("writes each difference of the alligation cross under the other value", () => {
    const c = cross(["cheap", 14], 16.5, ["dear", 20], "₹");
    const at = (text: string) => c.shapes.flatMap((s) => (s.type === "words" && s.text === text ? [s.x] : []))[0];
    expect(at("3.5 parts")).toBe(at("cheap"));
    expect(at("2.5 parts")).toBe(at("dear"));
    expect(pictureAlt(c)).toBe("The alligation cross. cheap ₹14, dear ₹20, mean ₹16.5: 3.5 parts of cheap to 2.5 parts of dear.");
    expect(labelsThatDoNotFit(c)).toEqual([]);
  });
  it("draws the average as a level line at the right height", () => {
    const p = level([["A", 10], ["B", 30], ["C", 20]]);
    const tall = p.shapes.flatMap((s) => (s.type === "poly" ? [Math.abs(s.at[0][1] - s.at[2][1])] : []));
    const line = p.shapes.find((s) => s.type === "line" && s.dashed);
    expect(line?.type === "line" && 196 - line.at[0][1]).toBeCloseTo(tall[2]);
    expect(p.shapes.some((s) => s.type === "words" && s.text === "avg 20")).toBe(true);
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("draws a gain on the end of the cost and a loss as an empty box", () => {
    expect(sale(500, 750).rows[1]).toEqual({ name: "sold for ₹750", parts: [{ size: 500, label: "₹500", note: undefined, idle: false }, { size: 250, label: "+₹250", note: "", idle: false }] });
    expect(sale(100, 80).rows[1].parts[1]).toMatchObject({ size: 20, label: "−₹20", idle: true });
    expect(labelsThatDoNotFit(sale(1800, 1755))).toEqual([]);
  });

  it("writes a ratio as rows of equal parts", () => {
    expect(equalParts(["a", 2, "5"], ["b", 3, "5"]).rows.map((r) => r.parts.map((x) => x.label))).toEqual([["5", "5"], ["5", "5", "5"]]);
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
