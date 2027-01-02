import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// A tall solution drawing is squeezed to max-h-60 on the results page, so every
// picture there must open full size on a tap. A source scan: no jsdom here.
describe("mock review pictures", () => {
  const src = readFileSync("src/app/mock/_components/AttemptReviewList.tsx", "utf8");
  it("shows the question and the solution picture through ZoomableImage, never a bare img", () => {
    expect(src).not.toMatch(/<img\b/);
    expect(src.match(/<ZoomableImage\b/g)?.length).toBe(2);
  });
});
