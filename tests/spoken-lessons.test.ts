import { describe, expect, it } from "vitest";
import { clipsOf, mainPath, splitClips, staleClips, type SpokenScene } from "../scripts/spoken-lessons/clips";

const scenes: SpokenScene[] = [
  { id: "a", lines: [["a1", "One. Two.", "1. 2.", 0]] },
  {
    id: "b",
    lines: [["b1", "Which one?", "Which?", 0]],
    ask: { options: [["x", false, "b2", "No. Try once more.", "No."], ["y", true, "b3", "Correct.", "Yes."]] },
  },
];

describe("spoken lesson clips", () => {
  it("keeps short sentences together and splits past 18 words", () => {
    expect(splitClips("One. Two.")).toEqual(["One. Two."]);
    const ten = "a b c d e f g h i j.";
    expect(splitClips(`${ten} ${ten}`)).toEqual([ten, ten]);
  });
  it("does not split inside a decimal", () => {
    expect(splitClips("It is 0.5 metres.")).toEqual(["It is 0.5 metres."]);
  });
  it("makes a clip for every line and every answer's reply", () => {
    expect(clipsOf(scenes).map((c) => c.key)).toEqual(["a1_0", "b1_0", "b2_0", "b3_0"]);
  });
  it("adds samples in another voice, unchecked", () => {
    expect(clipsOf([], [{ key: "hi", voice: "Divya", clips: ["क", "ख"] }])).toEqual([
      { key: "hi_0", text: "क", voice: "Divya", check: false },
      { key: "hi_1", text: "ख", voice: "Divya", check: false },
    ]);
  });
  it("refuses a repeated key, which would overwrite a recording", () => {
    expect(() => clipsOf([scenes[0], scenes[0]])).toThrow(/a1/);
  });
  it("counts only the right answers in the main path", () => {
    expect(mainPath(scenes)).toEqual(["a1", "b1", "b3"]);
  });
  it("finds recordings whose words or voice changed, or that are gone", () => {
    const old = clipsOf(scenes);
    const now = old.slice(0, 3).map((c) => (c.key === "a1_0" ? { ...c, text: "New." } : c));
    expect(staleClips(old, now)).toEqual(["a1_0", "b3_0"]);
  });
});
