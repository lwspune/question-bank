import { describe, expect, it } from "vitest";
import { vennShade } from "@/lib/lessons/ndaSetsFigures";
import { labelsThatDoNotFit, pictureAlt } from "@/lib/lessons/pictures";

const polys = (p: ReturnType<typeof vennShade>) => p.shapes.flatMap((s) => (s.type === "poly" && s.fill !== undefined ? [s] : []));
/** Which of the two circles a point is strictly inside. */
const inside = ([x, y]: [number, number]) => [222, 318].map((cx) => Math.hypot(x - cx, y - 128) < 84);
const middle = (at: [number, number][]): [number, number] => [at.reduce((n, p) => n + p[0], 0) / at.length, at.reduce((n, p) => n + p[1], 0) / at.length];

describe("shaded parts of two circles", () => {
  it("shades only the parts named", () => {
    const p = vennShade(["A", "B"], ["a", "b"]);
    expect(polys(p)).toHaveLength(2);
    expect(pictureAlt(p)).toBe("Two overlapping circles, A and B. Shaded: only in A, only in B.");
  });
  it("draws each part inside exactly the circles it belongs to", () => {
    for (const [part, is] of [["a", [true, false]], ["b", [false, true]], ["both", [true, true]]] as const) {
      const [shape] = polys(vennShade(["A", "B"], [part]));
      // Every corner lies on or inside the circles of the part, and the lens's middle is in both.
      for (const at of shape.at) {
        const far = [222, 318].map((cx) => Math.hypot(at[0] - cx, at[1] - 128) - 84);
        is.forEach((wanted, i) => expect(wanted ? far[i] <= 0.5 : far[i] >= -0.5, `${part} ${at}`).toBe(true));
      }
      if (part === "both") expect(inside(middle(shape.at))).toEqual([true, true]);
    }
  });
  it("can write in each part and outside, without crowding", () => {
    const p = vennShade(["Cricket", "Football"], ["both"], { a: "19", both: "15", b: "11", out: "0" });
    expect(labelsThatDoNotFit(p)).toEqual([]);
    expect(pictureAlt(p)).toContain("15");
  });
});
