import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IT_BRANCHES_NOTE: SubtopicNote = {
  subtopicName: "Domains, Ranges and Principal Value Branches",
  title: "Principal Value Branches",
  oneLineDefinition:
    "Each inverse trigonometric function returns one angle from a fixed interval, its principal value branch; the principal value is the angle in that interval with the given ratio.",
  whyItMatters:
    "6 questions, 2 in 2024, 3 in 2025 and 1 in 2026, all asking for one principal value. Five of the six are of a negative number: cot⁻¹(−1/√3) twice in 2024, then cosec⁻¹(−√2), cos⁻¹(−1/√2) and sec⁻¹(−√2) in 2025. They are 1 or 2 marks, and the only way to lose them is to give an angle outside the branch.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upmit-branches",
      name: "The six principal value branches",
      intuition:
        "sin x takes the value 1/2 at infinitely many angles, so \"the angle whose sine is 1/2\" needs a rule to pick one. The rule is a fixed interval for each function, chosen so that every allowed value appears exactly once. Learn the six intervals and every principal value is a lookup.",
      definition:
        "The **principal value** of an inverse trigonometric function at x is the angle in its **principal value branch** whose ratio is x. The domains and branches are in the table. The branches for sin⁻¹, tan⁻¹ and cosec⁻¹ sit around 0; those for cos⁻¹, sec⁻¹ and cot⁻¹ sit between 0 and π.",
      table: {
        columns: ["Function", "Domain", "Principal value branch"],
        rows: [
          { cells: ["sin⁻¹ x", "[−1, 1]", "[−π/2, π/2]"], pyqExampleId: "fccfa2d6-b416-4951-b902-bfafb56e9670" },
          { cells: ["cos⁻¹ x", "[−1, 1]", "[0, π]"] },
          { cells: ["tan⁻¹ x", "R", "(−π/2, π/2)"] },
          { cells: ["cot⁻¹ x", "R", "(0, π)"] },
          { cells: ["sec⁻¹ x", "|x| ≥ 1", "[0, π] without π/2"] },
          { cells: ["cosec⁻¹ x", "|x| ≥ 1", "[−π/2, π/2] without 0"] },
        ],
      },
      practiceSet: [
        { prompt: "Principal value of tan⁻¹(1)?", answer: "π/4" },
        { prompt: "Principal value of sec⁻¹(2)?", answer: "π/3" },
      ],
      pyqExampleId: "fccfa2d6-b416-4951-b902-bfafb56e9670",
      traps: [
        {
          title: "A correct ratio outside the branch",
          body: "sin(5π/6) = 1/2, but sin⁻¹(1/2) is π/6: 5π/6 is outside [−π/2, π/2]. Always check the answer lies in the branch.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmit-negative",
      name: "Principal value of a negative number",
      intuition:
        "For the functions whose branch sits around 0, a negative input just flips the sign of the angle. For those whose branch runs from 0 to π there are no negative angles, so a negative input sends the angle past π/2 into the second quadrant: π minus the angle for the positive input.",
      definition:
        "- **Odd functions:** \\(\\sin^{-1}(-x) = -\\sin^{-1}x\\), \\(\\tan^{-1}(-x) = -\\tan^{-1}x\\), \\(\\operatorname{cosec}^{-1}(-x) = -\\operatorname{cosec}^{-1}x\\).\n" +
        "- **Second-quadrant ones:** \\(\\cos^{-1}(-x) = \\pi - \\cos^{-1}x\\), \\(\\sec^{-1}(-x) = \\pi - \\sec^{-1}x\\), \\(\\cot^{-1}(-x) = \\pi - \\cot^{-1}x\\).\n" +
        "- Method: find the angle for the positive number first, then apply the rule.",
      formula: {
        label: "Negative arguments",
        latex: "\\sin^{-1}(-x) = -\\sin^{-1}x, \\qquad \\cos^{-1}(-x) = \\pi - \\cos^{-1}x, \\qquad \\cot^{-1}(-x) = \\pi - \\cot^{-1}x",
      },
      authoredExample: {
        prompt: "Find the principal value of \\(\\cos^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)\\).",
        steps: [
          "\\(\\cos^{-1}\\dfrac{\\sqrt{3}}{2} = \\dfrac{\\pi}{6}\\).",
          "\\(\\cos^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right) = \\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}\\).",
        ],
        answer: "5π/6",
      },
      selfCheckExample: {
        prompt: "Find the principal value of \\(\\operatorname{cosec}^{-1}(-2)\\).",
        steps: ["\\(\\operatorname{cosec}^{-1}2 = \\dfrac{\\pi}{6}\\), and cosec⁻¹ is odd."],
        answer: "−π/6",
      },
      practiceSet: [
        { prompt: "Principal value of cot⁻¹(−1)?", answer: "3π/4" },
        { prompt: "Principal value of sec⁻¹(−2/√3)?", answer: "5π/6" },
        { prompt: "Principal value of tan⁻¹(−√3)?", answer: "−π/3" },
      ],
      pyqExampleId: "6996a603-e80b-473c-bf4a-52e8600ffe8d",
      traps: [
        {
          title: "A negative angle for cos⁻¹, sec⁻¹ or cot⁻¹",
          body: "These branches lie in [0, π], so their values are never negative. −π/3 for cot⁻¹(−1/√3) is wrong; the answer is π − π/3 = 2π/3.",
        },
      ],
    },
  ],
};
