import { describe, expect, it } from "vitest";
import { mapping } from "@/lib/lessons/ndaFunctionsFigures";
import { labelsThatDoNotFit, pictureAlt } from "@/lib/lessons/pictures";

const lines = (p: ReturnType<typeof mapping>) => p.shapes.flatMap((s) => (s.type === "line" ? [s.at] : []));

describe("arrows from one set to another", () => {
  const p = mapping(["1", "3", "5"], ["2", "4", "6", "8"], [[0, 2], [1, 0], [2, 0]]);
  it("draws one arrow for each pair, from the left element to the right one", () => {
    expect(lines(p)).toHaveLength(3);
    const at = (t: string) => p.shapes.find((s) => s.type === "words" && s.text === t) as { y: number };
    expect(lines(p)[0][0][1]).toBe(at("1").y);
    expect(lines(p)[0][1][1]).toBe(at("6").y);
  });
  it("says the pairs and keeps the labels apart", () => {
    expect(pictureAlt(p)).toBe("Arrows from the first set to the second: 1 to 6, 3 to 2, 5 to 2.");
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("refuses a pair that names no element", () => {
    expect(() => mapping(["1"], ["2"], [[1, 0]])).toThrow();
  });
});
