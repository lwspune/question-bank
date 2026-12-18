import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_IT_SPECIFIC_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Ratios of Specific Angles",
  title: "Ratios of 0°, 30°, 45°, 60° and 90°",
  oneLineDefinition:
    "The ratios of 0°, 30°, 45°, 60° and 90° have exact values that you learn as a table and use to evaluate expressions or find an angle.",
  whyItMatters:
    "22 questions. Most are one-mark MCQs: evaluate an expression like 2tan²45° + sec²30° − 2cos²0°, or find an angle from sin 2A = √3/2 or sin θ = cos θ. Two written questions find angles from given ratios.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utmit-standard-values",
      name: "The table of standard values",
      intuition:
        "Write sin for 0°, 30°, 45°, 60°, 90° as √0/2, √1/2, √2/2, √3/2, √4/2. That gives 0, 1/2, 1/√2, √3/2, 1. Cos is the same row read backwards, and tan is sin divided by cos.",
      definition:
        "- **sin** rises from 0 to 1 as the angle goes from \\(0^\\circ\\) to \\(90^\\circ\\); **cos** falls from 1 to 0.\n" +
        "- \\(\\tan = \\dfrac{\\sin}{\\cos}\\); \\(\\tan 90^\\circ\\) is **not defined**.\n" +
        "- cosec, sec and cot are the reciprocals: \\(\\sec 45^\\circ = \\sqrt{2}\\), \\(\\operatorname{cosec} 60^\\circ = \\dfrac{2}{\\sqrt{3}}\\).\n" +
        "- \\(\\tan\\theta \\times \\cot\\theta = 1\\) for any angle where both are defined.\n" +
        "- \\(\\sin^2 45^\\circ\\) means \\((\\sin 45^\\circ)^2 = \\dfrac{1}{2}\\).",
      table: {
        columns: ["Angle", "sin", "cos", "tan"],
        rows: [
          { cells: ["0°", "0", "1", "0"] },
          { cells: ["30°", "1/2", "√3/2", "1/√3"] },
          { cells: ["45°", "1/√2", "1/√2", "1"] },
          { cells: ["60°", "√3/2", "1/2", "√3"] },
          { cells: ["90°", "1", "0", "not defined"] },
        ],
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\sin 60^\\circ \\cos 30^\\circ + \\sin 30^\\circ \\cos 60^\\circ\\).", answer: "\\(\\dfrac{3}{4} + \\dfrac{1}{4} = 1\\)" },
        { prompt: "Evaluate \\(\\dfrac{1 - \\tan^2 45^\\circ}{1 + \\tan^2 45^\\circ}\\).", answer: "0" },
        { prompt: "Evaluate \\(\\cos^2 30^\\circ - \\sin^2 30^\\circ\\).", answer: "\\(\\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "8d0dbb73-0356-4353-a82f-3802f8468ebf",
      traps: [
        {
          title: "sin and cos rows swapped",
          body: "sin 30° = 1/2 but cos 30° = √3/2. If unsure, remember sin grows with the angle, so sin 60° is the larger, √3/2.",
        },
        {
          title: "Squaring the angle",
          body: "sec² 30° means (sec 30°)² = 4/3, not sec 900°. Find the ratio first, then square it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmit-find-angle",
      name: "Finding the angle from a value",
      intuition:
        "Read the table backwards: if a ratio of something equals a standard value, that something is the standard angle. Then solve for θ or A.",
      definition:
        "- Match the value to the table: \\(\\cos 3\\theta = \\dfrac{1}{2} = \\cos 60^\\circ\\) gives \\(3\\theta = 60^\\circ\\).\n" +
        "- \\(\\sin\\theta = \\cos\\theta\\) or \\(\\tan\\theta = \\cot\\theta\\) means \\(\\tan\\theta = 1\\), so \\(\\theta = 45^\\circ\\).\n" +
        "- \\(\\cos\\theta = 1\\) gives \\(\\theta = 0^\\circ\\); \\(\\cos\\theta = 0\\) gives \\(\\theta = 90^\\circ\\).\n" +
        "- **Two equations:** from \\(\\tan(A + B)\\) and \\(\\tan(A - B)\\) get \\(A + B\\) and \\(A - B\\) as standard angles, then add and subtract.",
      formula: {
        label: "Match the value, then solve",
        latex: "\\sin 2A = \\frac{1}{2} = \\sin 30^\\circ \\;\\Rightarrow\\; 2A = 30^\\circ",
      },
      authoredExample: {
        prompt: "If \\(\\sin(A + B) = 1\\) and \\(\\cos(A - B) = \\dfrac{\\sqrt{3}}{2}\\), with \\(A > B\\) and \\(A + B \\le 90^\\circ\\), find A and B.",
        steps: [
          "\\(\\sin(A + B) = 1 = \\sin 90^\\circ\\), so \\(A + B = 90^\\circ\\).",
          "\\(\\cos(A - B) = \\dfrac{\\sqrt{3}}{2} = \\cos 30^\\circ\\), so \\(A - B = 30^\\circ\\).",
          "Adding: \\(2A = 120^\\circ\\), \\(A = 60^\\circ\\); then \\(B = 30^\\circ\\).",
        ],
        answer: "\\(A = 60^\\circ\\), \\(B = 30^\\circ\\)",
      },
      practiceSet: [
        { prompt: "If \\(2\\sin\\theta = 1\\), find θ.", answer: "\\(30^\\circ\\)" },
        { prompt: "If \\(\\tan 3A = \\sqrt{3}\\), find A.", answer: "\\(20^\\circ\\)" },
        { prompt: "If \\(\\sqrt{2}\\cos\\theta = 1\\), find θ.", answer: "\\(45^\\circ\\)" },
      ],
      pyqExampleId: "8f152cad-e256-4d2d-9269-81301d19e9b5",
      traps: [
        {
          title: "Stopping at 3θ",
          body: "cos 3θ = cos 60° gives 3θ = 60°, so θ = 20°. Divide by the multiple before you choose an option.",
        },
      ],
    },
  ],
};
