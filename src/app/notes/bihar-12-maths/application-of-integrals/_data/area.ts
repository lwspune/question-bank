import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_AI_AREA_NOTE: SubtopicNote = {
  subtopicName: "Area Under Simple Curves",
  title: "Area Under Simple Curves",
  oneLineDefinition:
    "The area between a curve and the x-axis from x = a to x = b is the definite integral of y, taken as positive.",
  whyItMatters:
    "1 question, a 2025 2-mark answer: the area between y = sin x and the x-axis from 0 to π, which is 2 square units. Two marks for one definite integral is quick if the limits and the sign are right.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmai-area",
      name: "Area as a definite integral",
      intuition:
        "Slice the region into thin vertical strips of height y and width dx and add them up. Where the curve dips below the axis the integral comes out negative, but area never does.",
      definition:
        "- Area between \\(y = f(x)\\), the x-axis and \\(x = a\\), \\(x = b\\): \\(A = \\displaystyle\\int_a^b y\\,dx\\) when \\(f(x) \\geq 0\\) there.\n" +
        "- If the curve is below the axis, take \\(\\left|\\displaystyle\\int_a^b y\\,dx\\right|\\).\n" +
        "- If it crosses the axis, split at the crossing and add the absolute values.\n" +
        "- Area against the y-axis: \\(\\displaystyle\\int_c^d x\\,dy\\).\n" +
        "- Write the answer in square units.",
      formula: {
        label: "Area under a curve",
        latex: "A = \\int_a^b y\\,dx",
      },
      authoredExample: {
        prompt: "Find the area between \\(y = x^2\\), the x-axis and the lines \\(x = 1\\), \\(x = 3\\).",
        steps: [
          "\\(x^2 \\geq 0\\), so \\(A = \\displaystyle\\int_1^3 x^2\\,dx = \\left[\\dfrac{x^3}{3}\\right]_1^3\\).",
          "\\(9 - \\dfrac{1}{3} = \\dfrac{26}{3}\\).",
        ],
        answer: "\\(\\dfrac{26}{3}\\) square units",
      },
      selfCheckExample: {
        prompt: "Find the area between \\(y = \\cos x\\) and the x-axis from \\(x = 0\\) to \\(x = \\dfrac{\\pi}{2}\\).",
        steps: ["\\([\\sin x]_0^{\\pi/2}\\)."],
        answer: "1 square unit",
      },
      practiceSet: [
        { prompt: "Find the area between \\(y = 2x\\), the x-axis and \\(x = 4\\) (from \\(x = 0\\)).", answer: "16 square units" },
        { prompt: "Find the area between \\(y = \\sin x\\) and the x-axis from \\(x = 0\\) to \\(x = 2\\pi\\).", answer: "4 square units" },
      ],
      pyqExampleId: "36d8ba06-d3a6-4960-9270-1541c69e1a26",
      traps: [
        {
          title: "Integrating across a sign change",
          body: "\\(\\displaystyle\\int_0^{2\\pi} \\sin x\\,dx = 0\\), yet the area is 4. Split at \\(\\pi\\) and add the two areas of 2.",
        },
        {
          title: "Losing the sign of cos π",
          body: "\\([-\\cos x]_0^\\pi = -\\cos\\pi + \\cos 0 = 1 + 1 = 2\\). Taking \\(\\cos\\pi = 1\\) gives 0.",
        },
        {
          title: "No units",
          body: "An area is in square units. Write them, especially in a written answer.",
        },
      ],
    },
  ],
};
