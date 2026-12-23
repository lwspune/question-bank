import { describe, expect, it } from "vitest";
import { hintProblems, type HintQuestion } from "@/lib/questions/hintCheck";

const glass: HintQuestion = {
  format: "mcq",
  text: "The refractive index of glass is 1.5. What is the speed of light in glass? (Speed of light in air = \\(3 \\times 10^8\\) m/s)",
  context: null,
  options: [
    { label: "A", text: "\\(1 \\times 10^8\\) m/s", isCorrect: false },
    { label: "B", text: "\\(2 \\times 10^8\\) m/s", isCorrect: true },
    { label: "C", text: "\\(3 \\times 10^8\\) m/s", isCorrect: false },
    { label: "D", text: "\\(4.5 \\times 10^8\\) m/s", isCorrect: false },
  ],
  numericAnswer: null,
};

const good =
  "The refractive index links the speed of light in air (c) to its speed in glass (v). Which way round do you divide: c by v, or v by c?";

describe("hintProblems", () => {
  it("passes a nudge that names no answer", () => {
    expect(hintProblems(good, glass)).toEqual([]);
  });

  it("refuses a hint that names the correct option's letter", () => {
    expect(hintProblems("Work it out and you land on (B).", glass).join(" | ")).toContain("names an option letter");
    expect(hintProblems("Option B is the one to check.", glass).join(" | ")).toContain("names an option letter");
  });

  it("does not take P(A) or f(x) for an option letter", () => {
    const prob: HintQuestion = { ...glass, text: "Find \\(P(A \\cup B)\\).", options: [{ label: "A", text: "0.4", isCorrect: true }, { label: "B", text: "0.7", isCorrect: false }] };
    expect(hintProblems("Start from P(A) and P(B): add them, then take away the overlap.", prob).join(" | ")).not.toContain("names an option letter");
  });

  it("refuses a hint that contains the correct option's text, in LaTeX or plain", () => {
    expect(hintProblems("Divide c by n to get \\(2 \\times 10^8\\) m/s, then check.", glass).join(" | ")).toContain("gives the correct option");
    expect(hintProblems("Divide c by n and you get 2 x 10^8 m/s.", glass).join(" | ")).toContain("gives the correct option");
  });

  it("allows a wrong option's text (c itself is in the stem anyway)", () => {
    expect(hintProblems("Light is slower than \\(3 \\times 10^8\\) m/s in any glass, so divide.", glass).join(" | ")).not.toContain("gives the correct option");
  });

  it("does not count correct-option text the stem already prints", () => {
    const q: HintQuestion = {
      ...glass,
      text: "Argon is a noble gas. Which of these is a noble gas?",
      options: [
        { label: "A", text: "Argon", isCorrect: true },
        { label: "B", text: "Nitrogen", isCorrect: false },
      ],
    };
    expect(hintProblems("Look at which group of the periodic table argon sits in and which one these share.", q).join(" | ")).not.toContain("gives the correct option");
  });

  it("matches a short numeric option only as a whole number", () => {
    const q: HintQuestion = {
      ...glass,
      text: "How many sides has a hexagon?",
      options: [
        { label: "A", text: "6", isCorrect: true },
        { label: "B", text: "8", isCorrect: false },
      ],
    };
    expect(hintProblems("Think of the prefix hexa- and what number it stands for, as in 16 or 26? No: just the prefix.", q).join(" | ")).not.toContain("gives the correct option");
    expect(hintProblems("Hexa means 6, so count again.", q).join(" | ")).toContain("gives the correct option");
  });

  it("refuses a numeric hint that holds the answer, unless the stem prints it", () => {
    const q: HintQuestion = { format: "numeric", text: "Find the number of moles in 36 g of water.", context: null, options: [], numericAnswer: 2 };
    expect(hintProblems("Divide the mass by the molar mass of water; you should get 2 moles.", q).join(" | ")).toContain("gives the numeric answer");
    expect(hintProblems("Divide the given mass by the molar mass of water, 18 g per mole.", q)).toEqual([]);
    const q2: HintQuestion = { ...q, text: "A 2 kg block ... find x.", numericAnswer: 2 };
    expect(hintProblems("Start from the 2 kg block's free-body diagram.", q2).join(" | ")).not.toContain("gives the numeric answer");
  });

  it("refuses answer-announcing phrases", () => {
    expect(hintProblems("The answer is the one with the smallest value here.", glass).join(" | ")).toContain("announces the answer");
    expect(hintProblems("The correct option comes from dividing c by n.", glass).join(" | ")).toContain("announces the answer");
  });

  it("holds the shape the database CHECK holds, and the house style", () => {
    expect(hintProblems("Too short", glass).join(" | ")).toContain("length");
    expect(hintProblems("x".repeat(401), glass).join(" | ")).toContain("length");
    expect(hintProblems("Start here.\nThen divide c by v to find the speed.", glass).join(" | ")).toContain("more than one paragraph");
    expect(hintProblems("Use n = c / v — then rearrange it for the speed v.", glass).join(" | ")).toContain("dash");
    expect(hintProblems("Start from \\(n = c/v and rearrange for the speed v.", glass).join(" | ")).toContain("unbalanced math");
    expect(hintProblems("Start from the stored solution: rearrange n = c/v for v.", glass).join(" | ")).toContain("says stored");
  });

  it("leaves written questions to the shape and phrase rules only", () => {
    const q: HintQuestion = { format: "subjective", text: "State and explain Ohm's law.", context: null, options: [], numericAnswer: null };
    expect(hintProblems("Begin with the relation between current and voltage across a conductor at fixed temperature, then say when it holds.", q)).toEqual([]);
    expect(hintProblems("Answer part (a) first, then part (b).", q).join(" | ")).not.toContain("names an option letter");
  });
});
