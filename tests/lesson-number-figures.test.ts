import { describe, expect, it } from "vitest";
import { pinwheel, sharedPrimes, swapDigits, twos } from "@/lib/lessons/numberFigures";
import { labelsThatDoNotFit, pictureAlt } from "@/lib/lessons/pictures";

const polys = (p: ReturnType<typeof pinwheel>) => p.shapes.flatMap((s) => (s.type === "poly" ? [s] : []));
const area = (at: [number, number][]) => Math.abs((at[2][0] - at[0][0]) * (at[2][1] - at[0][1]));

describe("number pictures", () => {
  it("slides each digit across to its place in the reversed number", () => {
    const p = swapDigits("752");
    const moved = polys(p).filter((s) => s.away);
    expect(moved).toHaveLength(3);
    // The first digit starts on the left of the top row and ends on the right.
    const [first] = moved;
    expect(first.away![0]).toBeLessThan(0);
    expect(polys(p)[0].at[0][0]).toBeCloseTo(first.at[0][0] + first.away![0]);
    expect(pictureAlt(p)).toBe("The digits of 752 change places and make 257.");
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
  it("cuts an odd square into one small square and four equal rectangles", () => {
    const [middle, ...four] = polys(pinwheel(7));
    expect(four).toHaveLength(4);
    for (const r of four) expect(area(r.at) / area(middle.at)).toBeCloseTo(12);
    expect(() => pinwheel(6)).toThrow();
  });
  it("puts dots in twos, with one left over when the number is odd", () => {
    const dots = (n: number, m: number) => twos(n, m).shapes.filter((s) => s.type === "circle").length;
    expect(dots(5, 3)).toBe(8);
    expect(pictureAlt(twos(5, 3))).toBe("5 dots in twos and 3 dots in twos come together: 8, none left over.");
    expect(pictureAlt(twos(4, 3))).toBe("4 dots in twos and 3 dots in twos come together: 7, one left over.");
  });
  it("puts the shared primes of two numbers in the middle", () => {
    expect(pictureAlt(sharedPrimes(12, 18))).toBe("Two overlapping circles of prime factors: only in 12: 2; in both: 2, 3; only in 18: 3.");
    expect(pictureAlt(sharedPrimes(8, 9))).toBe("Two overlapping circles of prime factors: only in 8: 2, 2, 2; in both: 1; only in 9: 3, 3.");
    expect(labelsThatDoNotFit(sharedPrimes(240, 420))).toEqual([]);
  });
});
