import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_AI_LINE_NOTE: SubtopicNote = {
  subtopicName: "Area Bounded by a Curve and a Line",
  title: "Area Bounded by a Curve and a Line",
  oneLineDefinition:
    "A curve and a straight line enclose a region between their meeting points; its area is the integral of the upper boundary minus the lower one.",
  whyItMatters:
    "2 questions, both in 2025: the region of y = x² cut off by the line y = 16, and the region of the parabola y² = 4ax cut off by its latus rectum.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmai-line",
      name: "Area between a curve and a line",
      intuition:
        "Between the two meeting points, one boundary is above the other. Integrate the top minus the bottom, or the right minus the left if it is easier in y.",
      definition:
        "- Find where the curve and the line meet.\n" +
        "- Area \\(= \\int (\\text{upper} - \\text{lower})\\,dx\\) between those x values, or \\(\\int (\\text{right} - \\text{left})\\,dy\\) in y.\n" +
        "- The **latus rectum** of \\(y^2 = 4ax\\) is the line \\(x = a\\), through the focus (a, 0).\n" +
        "- Use symmetry about an axis: integrate over half the region and double.",
      formula: {
        label: "Upper minus lower",
        latex: "\\text{Area} = \\int_{x_1}^{x_2}\\left[f(x) - g(x)\\right]dx",
      },
      authoredExample: {
        prompt: "Find the area enclosed by \\(y = x^2\\) and the line \\(y = 9\\).",
        steps: [
          "They meet where \\(x^2 = 9\\), at \\(x = \\pm 3\\). The line is on top.",
          "\\(\\int_{-3}^{3}(9 - x^2)\\,dx = 2\\left[9x - \\tfrac{x^3}{3}\\right]_0^3 = 2(27 - 9)\\).",
        ],
        answer: "36 square units",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y = x^2\\) and \\(y = x\\).",
        steps: ["They meet at 0 and 1, with \\(y = x\\) on top: \\(\\int_0^1 (x - x^2)\\,dx\\)."],
        answer: "1/6 square unit",
      },
      practiceSet: [
        { prompt: "Find the area enclosed by y² = x and the line x = 1.", answer: "4/3 square units" },
        { prompt: "Find the area enclosed by x² = 4y and the line y = 4.", answer: "64/3 square units" },
      ],
      pyqExampleId: "5b615421-7310-4d74-b258-bb71e5401479",
      traps: [
        {
          title: "Upper and lower swapped",
          body: "A negative result means the curves were taken the wrong way round. Sketch first to see which one is on top.",
        },
        {
          title: "Half the region",
          body: "When you integrate from 0 by symmetry, remember to double. The region runs from −x₁ to x₁.",
        },
      ],
    },
  ],
};
