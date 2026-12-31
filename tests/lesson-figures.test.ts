import { describe, expect, it } from "vitest";
import { angleAt, areas, balls, branches, clock, columns, cross, cuboid, figure, grid, level, line, mirror, nest, numberLine, numbers, pie, poly, ring, rootCut, squareCut, squares, tank, tiles, tree, venn, words } from "@/lib/lessons/figures";
import { beats, equalParts, labelsThatDoNotFit, pictureAlt, sale } from "@/lib/lessons/pictures";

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
  it("splits a number down to its primes", () => {
    const t = tree(360);
    expect(pictureAlt(t)).toBe("A factor tree: 360 = 2 × 2 × 2 × 3 × 3 × 5.");
    expect(labelsThatDoNotFit(t)).toEqual([]);
    expect(labelsThatDoNotFit(tree(720))).toEqual([]);
  });
  it("rounds a repeating list into a ring", () => {
    const c = ring(["3", "4", "2", "1"], "powers of 3 on 5");
    expect(c.shapes.filter((s) => s.type === "circle")).toHaveLength(4);
    expect(pictureAlt(c)).toBe("A ring that repeats, powers of 3 on 5: 3, 4, 2, 1, then 3 again.");
    expect(labelsThatDoNotFit(c)).toEqual([]);
  });
  it("lays out numbers in boxes and marks those asked for", () => {
    const n = numbers(["1", "2", "3", "4"], (x) => Number(x) % 2 === 0);
    expect(n.shapes.filter((x) => x.type === "poly" && x.fill !== undefined)).toHaveLength(2);
    expect(pictureAlt(n)).toBe("Numbers in boxes: 1, 2, 3, 4. Marked: 2, 4.");
  });
  it("marks values on a number line to scale", () => {
    const n = numberLine(0, 20, [5, "5"], [10, "10"], [20, "20"]);
    const at = (text: string) => n.shapes.flatMap((s) => (s.type === "words" && s.text === text ? [s.x] : []))[0];
    expect((at("20") - at("10")) / (at("10") - at("5"))).toBeCloseTo(2);
  });
  it("covers a floor with the square tiles it is given", () => {
    const t = tiles(12, 8, 4);
    expect(t.shapes.filter((s) => s.type === "poly")).toHaveLength(6);
    expect(pictureAlt(t)).toBe("A floor 12 by 8 covered by 6 square tiles of side 4.");
    expect(() => tiles(12, 8, 5)).toThrow();
  });
  it("cuts a square into a squared, two of ab, and b squared, or takes the small square away", () => {
    expect(squareCut(8, 2, "sum").shapes.filter((s) => s.type === "poly")).toHaveLength(4);
    expect(pictureAlt(squareCut(256, 144, "difference"))).toBe("A square of side 256 with a square of side 144 cut from its corner.");
    expect(labelsThatDoNotFit(squareCut(8.7, 1.3, "sum"))).toEqual([]);
  });
  it("puts boxes inside boxes and opens the inside one first", () => {
    const n = nest("√4 = 2", "√(7 + 2) = 3");
    expect(pictureAlt(n)).toBe("Boxes inside boxes, worked from the inside out: √4 = 2; √(7 + 2) = 3.");
    const [inner, outer] = n.shapes.filter((s) => s.type === "poly");
    expect([inner.step, outer.step]).toEqual([1, 2]);
    expect(inner.at[0][1]).toBeGreaterThan(outer.at[0][1]);
    expect(inner.at[2][1]).toBeLessThan(outer.at[2][1]);
    expect(labelsThatDoNotFit(n)).toEqual([]);
  });
  it("draws a box to scale, with its unit cubes when asked", () => {
    const c = cuboid(3, 2, 2, undefined, true);
    expect(pictureAlt(c)).toBe("A box 3 across, 2 back and 2 up, cut into 12 unit cubes.");
    const [front] = c.shapes.filter((s) => s.type === "poly");
    const [a, b, , d] = front.at;
    expect((b[0] - a[0]) / (a[1] - d[1])).toBeCloseTo(3 / 2);
    expect(c.shapes.filter((s) => s.type === "line")).toHaveLength(2 * (2 + 1 + 1));
    for (const p of [c, cuboid(1, 1, 1), cuboid(20, 5, 3, ["20 cm", "5 cm", "3 cm"])]) expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("shows a surd as the side of a square cut into equal squares", () => {
    const c = rootCut(4, 3);
    expect(pictureAlt(c)).toBe("A square of area 48 cut into 16 small squares of area 3. Its side is 4 small sides, so √48 = 4√3.");
    expect(labelsThatDoNotFit(c)).toEqual([]);
  });
  it("shades the angle between the hands of a clock, the short way or the long way", () => {
    const span = (p: ReturnType<typeof angleAt>) => p.shapes.flatMap((s) => (s.type === "sector" ? [(s.to - s.from) * 360] : []))[0];
    expect(span(angleAt(3, 30))).toBeCloseTo(75);
    expect(span(angleAt(11, 5))).toBeCloseTo(57.5);
    expect(span(angleAt(10, 40, "reflex"))).toBeCloseTo(280);
    expect(span(angleAt(1, 50, "reflex"))).toBeCloseTo(245);
    expect(pictureAlt(angleAt(3, 30))).toBe("A clock at 3:30. The angle between the hands is 75°.");
    for (const p of [angleAt(3, 30), angleAt(10, 40, "reflex")]) expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("turns the hands of a clock over in a mirror", () => {
    expect(pictureAlt(mirror(2, 15))).toBe("A clock at 2:15 and its mirror image, 9:45.");
    expect(pictureAlt(mirror(11, 25))).toBe("A clock at 11:25 and its mirror image, 12:35.");
    expect(labelsThatDoNotFit(mirror(11, 25))).toEqual([]);
  });
  it("draws two draws as branches and marks the ways that count", () => {
    const b = branches([["red", "5/8", [["red", "4/7"], ["blue", "3/7"]]], ["blue", "3/8", [["red", "5/7"], ["blue", "2/7"]]]], (x, y) => x !== y);
    expect(pictureAlt(b)).toBe("Two steps: red 5/8, then red 4/7 or blue 3/7; blue 3/8, then red 5/7 or blue 2/7.");
    expect(b.shapes.filter((s) => s.type === "poly")).toHaveLength(2);
    expect(b.shapes.filter((s) => s.type === "line")).toHaveLength(6);
    expect(labelsThatDoNotFit(b)).toEqual([]);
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
  it("repeats each interval until all of them meet", () => {
    const b = beats(12, 4, 6);
    expect(b.rows.map((r) => [r.name, r.parts.length, r.parts.reduce((s, x) => s + x.size, 0)])).toEqual([["every 4", 3, 12], ["every 6", 2, 12]]);
    expect(() => beats(12, 5)).toThrow();
  });
  it("draws the balls it is given, by name", () => {
    expect(pictureAlt(balls(["red", 3], ["blue", 2]))).toBe("3 red, 2 blue.");
    const looks = (p: ReturnType<typeof balls>) => [...new Set(p.shapes.flatMap((s) => (s.type === "circle" ? [s.fill] : [])))];
    expect(looks(balls(["red", 3], ["blue", 2]))).toEqual(["red", "blue"]);
    expect(looks(balls(["men", 3], ["women", 2]))).toEqual([0, 1]);
  });
  it("points a clock's hands by the time, the hour hand moving on with the minutes", () => {
    const c = clock([[3, 0], [3, 30]]);
    expect(c.turners.map((t) => [t.hand, t.from, t.to])).toEqual([["hour", 0.25, 3.5 / 12], ["minute", 0, 0.5]]);
  });
  it("keeps a table with a long row name inside the picture", () => {
    const right = Math.max(...squares({ across: ["0", "1/4", "1/2", "3/4", "1"], down: ["81 to the"], inside: () => "9" }).shapes.flatMap((s) => (s.type === "poly" ? s.at.map(([x]) => x) : [])));
    expect(right).toBeLessThanOrEqual(558);
  });
  it("finds words outside the picture and words on top of each other", () => {
    expect(labelsThatDoNotFit(figure("x", 100, words(550, 50, "outside")))).toEqual(["outside"]);
    expect(labelsThatDoNotFit(figure("x", 100, words(100, 50, "one"), words(110, 55, "two")))).toEqual(["two"]);
    expect(labelsThatDoNotFit(figure("x", 100, poly([[0, 0], [9, 0], [9, 9]]), line([0, 0], [5, 5]), words(100, 50, "one"), words(300, 50, "two")))).toEqual([]);
  });
});
