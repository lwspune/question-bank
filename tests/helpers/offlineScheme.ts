import type { Scheme } from "../../scripts/grading/offline/scheme";

/** A small Maharashtra-style unit test: Q1 all compulsory, Q2 "attempt any 2 of 3". Total 6. */
export function sampleScheme(): Scheme {
  return {
    title: "Unit Test 2, Science, Class 9",
    totalMarks: 6,
    questions: [
      { number: "1.1", section: "Q1", marks: 1, type: "mcq", question: "Pick the unit of force.", answer: "(b) newton", steps: [{ marks: 1, point: "Option (b)" }] },
      { number: "1.2", section: "Q1", marks: 1, type: "one_value", question: "Value of g?", answer: "9.8 m/s²", steps: [{ marks: 1, point: "9.8 m/s²" }] },
      { number: "2.1", section: "Q2", marks: 2, type: "calculation", question: "Find the work done.", answer: "W = Fs = 300 J", steps: [{ marks: 1, point: "W = F × s" }, { marks: 0.5, point: "Substitution" }, { marks: 0.5, point: "300 J" }] },
      { number: "2.2", section: "Q2", marks: 2, type: "descriptive", question: "Define mole.", answer: "Amount containing 6.022 × 10²³ particles.", steps: [{ marks: 1, point: "Amount of substance" }, { marks: 1, point: "6.022 × 10²³ particles" }] },
      { number: "2.3", section: "Q2", marks: 2, type: "descriptive", question: "Two uses of wood.", answer: "Furniture, paper.", steps: [{ marks: 1, point: "First use" }, { marks: 1, point: "Second use" }] },
    ],
    choices: [{ section: "Q2", attempt: 2, numbers: ["2.1", "2.2", "2.3"] }],
    judgmentCalls: ["Q1.1: only (b) is correct."],
  };
}
