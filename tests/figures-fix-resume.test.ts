import { describe, expect, it } from "vitest";
import { alreadyUploaded, type PictureState } from "../scripts/figures-fix/resume";

const rows = [{ id: "q1", figure: "b1", solutionFigure: "b2", options: { A: "b3" } }, { id: "q2", figure: "b4" }];
const before: PictureState[] = [
  { id: "q1", image_url: "old1", solution_image_url: "old2", options: [{ label: "A", image_url: "old3" }] },
  { id: "q2", image_url: "old4", options: [] },
];

describe("alreadyUploaded", () => {
  it("finds the pictures a stopped run had already put on a question", () => {
    const now: PictureState[] = [{ ...before[0], image_url: "new1", options: [{ label: "A", image_url: "new3" }] }, before[1]];
    expect([...alreadyUploaded(rows, before, now)]).toEqual([["b1", "new1"], ["b3", "new3"]]);
  });
  it("finds nothing before the first run", () => expect(alreadyUploaded(rows, before, before).size).toBe(0));
  it("ignores a question with no saved state or an emptied picture", () => {
    expect(alreadyUploaded(rows, [before[1]], [before[0], { ...before[1], image_url: null }]).size).toBe(0);
  });
});
