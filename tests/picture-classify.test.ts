import { describe, it, expect } from "vitest";
import { classifyPicture, readFixManifest, readSolutionBatch, type Verdict, type PictureUse } from "../scripts/pictures/classify";

const use = (p: Partial<PictureUse>): PictureUse => ({ questionId: "q1", exam: "NEET", slot: "question", kind: "pyq", source: "x.pdf", ...p });
const none = { question: new Map<string, Verdict>(), solution: new Map<string, Verdict>() };

describe("classifyPicture", () => {
  it("knows a lane that only crops, and the Class 6 to 9 drawings", () => {
    expect(classifyPicture(use({}), none)?.origin).toBe("copied");
    expect(classifyPicture(use({ exam: "CBSE Class 7" }), none)?.origin).toBe("ours");
  });
  it("leaves a mixed lane unknown rather than guessing", () => {
    expect(classifyPicture(use({ exam: "Homi Bhabha Class 9" }), none)).toBeNull();
    expect(classifyPicture(use({ slot: "solution" }), none)).toBeNull();
  });
  it("lets a batch record outrank the lane", () => {
    const question = new Map<string, Verdict>();
    readFixManifest("b.json", { figures: { a: { file: "drawn/x.png" }, b: { page: 1, bbox: [] }, c: { file: "drawn/wm-rimc-2020-horse.png" }, d: { existing: "p.png" } }, rows: [{ id: "q1", figure: "a" }, { id: "q2", figure: "b" }, { id: "q3", figure: "c" }, { id: "q4", figure: "d" }, { id: "q5" }] }, question);
    expect(classifyPicture(use({}), { ...none, question })?.origin).toBe("ours");
    expect([...question].map(([k, v]) => [k, v.origin])).toEqual([["q1", "ours"], ["q2", "copied"], ["q3", "cleaned"]]);
  });
  it("takes the kind, the complicated tag and the maker a manifest gives its figure", () => {
    const question = new Map<string, Verdict>();
    readFixManifest("b.json", { figures: { a: { file: "drawn/x.png", kind: "biology", complicated: true, drawnWith: "Claude, SVG", differs: "Label moved." }, b: { file: "drawn/y.png", kind: "geometry" } }, rows: [{ id: "q1", figure: "a" }, { id: "q2", figure: "b" }] }, question);
    expect(question.get("q1")).toMatchObject({ kind: "biology", complicated: true, drawnWith: "Claude, SVG", differs: "Label moved." });
    expect(question.get("q2")?.complicated).toBeUndefined();
  });
  it("reads a solution batch: a spec is ours with its kind, a page box is a copy", () => {
    const solution = new Map<string, Verdict>();
    readSolutionBatch("w.json", { figures: [{ ids: ["q1"], draw: { kind: "plot" } }, { ids: ["q2"] }] }, solution);
    expect(solution.get("q1")).toMatchObject({ origin: "ours", kind: "plot" });
    expect(solution.get("q2")?.origin).toBe("copied");
  });
  it("does not apply the stem's record to an option's picture", () => {
    const question = new Map<string, Verdict>([["q1", { origin: "ours", recipe: "r" }]]);
    expect(classifyPicture(use({ slot: "option" }), { ...none, question })?.origin).toBe("copied");
  });

  it("knows an option's redrawn picture from its manifest, by question and letter", () => {
    const records = { question: new Map(), solution: new Map() };
    readFixManifest("b.json", { figures: { x: { file: "drawn/x.png", drawnWith: "SVG" } }, rows: [{ id: "q1", options: { B: "x" } }] }, records.question);
    const use = { questionId: "q1", exam: "Foundation Course", slot: "option" as const, kind: "practice" as const, source: "" };
    expect(classifyPicture({ ...use, label: "B" }, records)).toMatchObject({ origin: "ours", drawnWith: "SVG" });
    expect(classifyPicture({ ...use, label: "A" }, records)).toMatchObject({ origin: "copied" });
  });

  it("keeps a redraw over an older crop of the same picture, whichever file is read first", () => {
    const crop = { figures: { x: { page: 1 } }, rows: [{ id: "q1", figure: "x" }] }, drawn = { figures: { x: { file: "drawn/x.png" } }, rows: [{ id: "q1", figure: "x" }] };
    for (const order of [[crop, drawn], [drawn, crop]]) {
      const into = new Map();
      for (const m of order) readFixManifest("b.json", m, into);
      expect(into.get("q1").origin).toBe("ours");
    }
  });

  it("files a redrawn solution picture under the solution, and an older crop batch never undoes it", () => {
    const question = new Map<string, Verdict>(), solution = new Map<string, Verdict>();
    readFixManifest("b.json", { figures: { s: { file: "drawn/s.png", kind: "ray" } }, rows: [{ id: "q1", solutionFigure: "s" }] }, question, solution);
    readSolutionBatch("w.json", { figures: [{ ids: ["q1"] }] }, solution);
    expect(question.has("q1")).toBe(false);
    expect(solution.get("q1")).toMatchObject({ origin: "ours", kind: "ray" });
  });
});
