import { describe, expect, it } from "vitest";
import { domeFlag, raised, twoHeights } from "@/lib/lessons/heightFigures";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";
import type { FigurePicture } from "@/lib/lessons/types";

const lines = (p: FigurePicture) => p.shapes.flatMap((s) => (s.type === "line" && !s.dashed ? [s.at] : []));
const slope = ([[x1, y1], [x2, y2]]: [number, number][]) => (Math.atan2(y1 - y2, x2 - x1) * 180) / Math.PI;

describe("height pictures", () => {
  it("sees the top and the foot of a tower from a raised eye at the true angles", () => {
    const p = raised(1, 4, Math.sqrt(3), ["h", "4h", "", "60°", "30°"]);
    const slopes = lines(p).map(slope);
    expect(slopes.some((a) => Math.abs(a - 60) < 0.01)).toBe(true);
    expect(slopes.some((a) => Math.abs(a + 30) < 0.01)).toBe(true);
    expect(labelsThatDoNotFit(p)).toEqual([]);
    expect(labelsThatDoNotFit(raised(90, 90 - 30 * Math.sqrt(3), 90, ["90 m", "?", "90 m", "30°", "45°"]))).toEqual([]);
    expect(() => raised(0, 4, 2, ["", "", "", "", ""])).toThrow();
  });
  it("writes both angles under the level line for something lower than the eye", () => {
    const p = raised(90, 90 - 30 * Math.sqrt(3), 90, ["90 m", "?", "90 m", "30°", "45°"]);
    const level = p.shapes.flatMap((s) => (s.type === "line" && s.dashed ? [s.at[0][1]] : []))[0];
    for (const s of p.shapes) if (s.type === "words" && (s.text === "30°" || s.text === "45°")) expect(s.y).toBeGreaterThan(level);
  });
  it("puts two things above one spot at their two angles", () => {
    const p = twoHeights(45, 60, ["lower", "300 m"]);
    expect(lines(p).map(slope).filter((a) => Math.abs(a - 45) < 0.01 || Math.abs(a - 60) < 0.01)).toHaveLength(2);
    expect(labelsThatDoNotFit(p)).toEqual([]);
    expect(() => twoHeights(60, 45, ["a", "b"])).toThrow();
  });
  it("draws the flag on a dome so the 45 degree line just touches the dome", () => {
    const p = domeFlag();
    const near = lines(p).find((l) => Math.abs(slope(l) - 45) < 0.01)!;
    const radius = p.shapes.flatMap((s) => (s.type === "line" && s.dashed ? [s.at] : []))[0];
    const dome = { x: radius[0][0], y: radius[0][1], r: radius[0][1] - radius[1][1] };
    const [[x1, y1], [x2, y2]] = near;
    const away = Math.abs((y2 - y1) * dome.x - (x2 - x1) * dome.y + x2 * y1 - y2 * x1) / Math.hypot(x2 - x1, y2 - y1);
    expect(away).toBeCloseTo(dome.r);
    expect(labelsThatDoNotFit(p)).toEqual([]);
  });
});
