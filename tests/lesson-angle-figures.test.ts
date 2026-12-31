import { describe, expect, it } from "vitest";
import { anglesAt, fanCut, intercepts, outsideAngles, parallels } from "@/lib/lessons/angleFigures";
import { labelsThatDoNotFit, pictureAlt } from "@/lib/lessons/pictures";
import type { FigurePicture } from "@/lib/lessons/types";

const sectors = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "sector" ? [s] : []));
const degrees = (p: FigurePicture) => sectors(p).map((s) => Math.round((s.to - s.from) * 3600) / 10);

describe("angle pictures", () => {
  it("draws each angle at a point true to its size, one after the other", () => {
    const p = anglesAt([15, "x"], [90, "6x"], [75, "5x"]);
    expect(degrees(p)).toEqual([15, 90, 75]);
    expect(sectors(p)[1].from).toBeCloseTo(sectors(p)[0].to);
    expect(pictureAlt(p)).toBe("Angles side by side on a straight line: x, 6x, 5x.");
    expect(() => anglesAt([100, "a"], [50, "b"])).toThrow();
  });
  it("slides the equal angle from one parallel line to the other", () => {
    const p = parallels(70);
    expect(degrees(p)).toEqual([70, 70, 110]);
    const [first, second] = sectors(p);
    expect(second.x + second.away![0]).toBeCloseTo(first.x);
    expect(second.y + second.away![1]).toBeCloseTo(first.y);
  });
  it("brings the outside angles of a polygon together into one full turn", () => {
    const p = outsideAngles(6);
    const wheel = sectors(p).filter((s) => s.away);
    expect(wheel).toHaveLength(6);
    expect(wheel.reduce((sum, s) => sum + s.to - s.from, 0)).toBeCloseTo(1);
    for (const s of wheel) expect(sectors(p).some((o) => !o.away && Math.abs(o.x - s.x - s.away![0]) < 0.01)).toBe(true);
  });
  it("cuts a polygon into two triangles fewer than its sides", () => {
    expect(fanCut(6).shapes.filter((s) => s.type === "poly")).toHaveLength(4);
  });
  it("spaces three parallel lines by the pieces they cut", () => {
    const levels = intercepts([3, "3", "?"], [9, "9", "10.5"]).shapes.flatMap((s) => (s.type === "line" && s.at[0][1] === s.at[1][1] ? [s.at[0][1]] : []));
    expect((levels[2] - levels[1]) / (levels[1] - levels[0])).toBeCloseTo(3);
  });
  it("fits every label", () => {
    for (const p of [anglesAt([18, "18°"], [72, "72°"]), anglesAt([30, "30°"], [150, "150°"], [30, "30°"], [150, "150°"]), parallels(70), parallels(110), outsideAngles(5), outsideAngles(9), fanCut(5), intercepts([3, "3", "?"], [9, "9", "10.5"])]) expect(labelsThatDoNotFit(p), pictureAlt(p)).toEqual([]);
  });
});
