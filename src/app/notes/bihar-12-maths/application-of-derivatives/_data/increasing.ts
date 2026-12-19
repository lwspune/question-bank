import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_AD_INCREASING_NOTE: SubtopicNote = {
  subtopicName: "Increasing and Decreasing Functions",
  title: "Increasing and Decreasing Functions",
  oneLineDefinition:
    "A function is increasing where its derivative is positive and decreasing where its derivative is negative.",
  whyItMatters:
    "2 questions, both 2-mark answers: in 2023, prove sin x is increasing on (0, π/2), and in 2025, decide whether x² − 4x + 3 is increasing or decreasing at x = 1 and at x = 3. Both come down to the sign of f′(x).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmad-increasing",
      name: "The sign of the derivative",
      intuition:
        "The derivative is the slope of the graph. A positive slope means the graph is climbing as x grows; a negative slope means it is falling.",
      definition:
        "- \\(f'(x) > 0\\) on an interval: f is **strictly increasing** there.\n" +
        "- \\(f'(x) < 0\\) on an interval: f is **strictly decreasing** there.\n" +
        "- At a single point, the sign of \\(f'(a)\\) says whether f is increasing or decreasing at a.\n" +
        "- To find the intervals: solve \\(f'(x) = 0\\), split the line at those points and test the sign of \\(f'\\) in each piece.",
      formula: {
        label: "Test for increasing",
        latex: "f'(x) > 0 \\text{ on } (a, b) \\;\\Rightarrow\\; f \\text{ strictly increasing on } (a, b)",
      },
      authoredExample: {
        prompt: "Find the intervals where \\(f(x) = x^2 - 6x + 5\\) is increasing and decreasing.",
        steps: [
          "\\(f'(x) = 2x - 6\\), zero at \\(x = 3\\).",
          "For \\(x < 3\\), \\(f'(x) < 0\\); for \\(x > 3\\), \\(f'(x) > 0\\).",
        ],
        answer: "Decreasing on \\((-\\infty, 3)\\), increasing on \\((3, \\infty)\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(f(x) = \\cos x\\) increasing or decreasing on \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\)?",
        steps: ["\\(f'(x) = -\\sin x < 0\\) there."],
        answer: "Decreasing",
      },
      practiceSet: [
        { prompt: "Show that \\(f(x) = e^x\\) is increasing on R.", answer: "\\(f'(x) = e^x > 0\\) for all x" },
        { prompt: "Is \\(f(x) = x^3 - 12x\\) increasing or decreasing at \\(x = 1\\)?", answer: "Decreasing, \\(f'(1) = -9\\)" },
      ],
      pyqExampleId: "8b92399c-6590-4e51-9b8f-25a242ce327f",
      traps: [
        {
          title: "Reading the sign of f instead of f′",
          body: "At \\(x = 3\\), \\(f(3) = 0\\) for \\(x^2 - 4x + 3\\), yet f is increasing there because \\(f'(3) = 2 > 0\\). The sign of the function says nothing about its direction.",
        },
        {
          title: "Stating the result without the interval",
          body: "\\(\\cos x > 0\\) holds on \\(\\left(0, \\dfrac{\\pi}{2}\\right)\\), which is why sin x increases there. On \\(\\left(\\dfrac{\\pi}{2}, \\pi\\right)\\) it decreases. Say where the sign holds.",
        },
        {
          title: "Testing only one side of a turning point",
          body: "After solving \\(f'(x) = 0\\), test a point on each side. One test cannot tell you both intervals.",
        },
      ],
    },
  ],
};
