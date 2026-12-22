import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_IN_SPECIAL_NOTE: SubtopicNote = {
  subtopicName: "Integrals of Special Forms",
  title: "A Linear Numerator over the Root of a Quadratic",
  oneLineDefinition:
    "Write the linear numerator as a multiple of the derivative of the quadratic plus a number: the multiple integrates to twice the root, and the number leaves a root form.",
  whyItMatters:
    "1 question, 2 marks on the 2020 paper: (2x + 5)/√(x² + 3x + 1). The same split, with no root, came in 2025 as (2x + 9)/(x² + 8x + 25) on the previous page, so learn the split once and use it for both.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmin-linroot",
      name: "Twice the root, plus a root form",
      intuition:
        "The derivative of √u is u′/(2√u). So when the top is the derivative of the quadratic under the root, the integral is simply twice that root. Any number left over in the numerator is one of the three root forms.",
      definition:
        "- For \\(\\int \\dfrac{px + q}{\\sqrt{ax^2 + bx + c}}\\,dx\\), write \\(px + q = A(2ax + b) + B\\).\n" +
        "- The A part: \\(A\\int \\dfrac{2ax + b}{\\sqrt{ax^2 + bx + c}}\\,dx = 2A\\sqrt{ax^2 + bx + c}\\).\n" +
        "- The B part: complete the square under the root and use \\(\\log\\left|t + \\sqrt{t^2 \\pm k^2}\\right|\\) or \\(\\sin^{-1}\\dfrac{t}{k}\\).\n" +
        "- Add the two parts and one constant.",
      formula: {
        label: "The A part",
        latex: "\\int \\frac{f'(x)}{\\sqrt{f(x)}}\\,dx = 2\\sqrt{f(x)} + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{x + 3}{\\sqrt{x^2 + 2x + 2}}\\,dx\\).",
        steps: [
          "The derivative of \\(x^2 + 2x + 2\\) is \\(2x + 2\\). Match: \\(x + 3 = \\dfrac{1}{2}(2x + 2) + 2\\).",
          "\\(\\dfrac{1}{2}\\int \\dfrac{2x + 2}{\\sqrt{x^2 + 2x + 2}}\\,dx = \\sqrt{x^2 + 2x + 2}\\).",
          "\\(2\\int \\dfrac{dx}{\\sqrt{(x + 1)^2 + 1}} = 2\\log\\left|x + 1 + \\sqrt{x^2 + 2x + 2}\\right|\\).",
        ],
        answer: "\\(\\sqrt{x^2 + 2x + 2} + 2\\log\\left|x + 1 + \\sqrt{x^2 + 2x + 2}\\right| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{2x - 1}{\\sqrt{5 + 4x - x^2}}\\,dx\\).",
        steps: [
          "The derivative of \\(5 + 4x - x^2\\) is \\(4 - 2x\\), so \\(2x - 1 = -(4 - 2x) + 3\\).",
          "\\(5 + 4x - x^2 = 9 - (x - 2)^2\\), so the 3 gives \\(3\\sin^{-1}\\dfrac{x - 2}{3}\\).",
        ],
        answer: "\\(-2\\sqrt{5 + 4x - x^2} + 3\\sin^{-1}\\left(\\dfrac{x - 2}{3}\\right) + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{6x + 5}{\\sqrt{3x^2 + 5x + 1}}\\,dx\\).",
          answer: "\\(2\\sqrt{3x^2 + 5x + 1} + C\\)",
        },
        {
          prompt: "Find \\(\\int \\dfrac{x}{\\sqrt{x^2 + 4x + 5}}\\,dx\\).",
          answer: "\\(\\sqrt{x^2 + 4x + 5} - 2\\log\\left|x + 2 + \\sqrt{x^2 + 4x + 5}\\right| + C\\)",
        },
      ],
      pyqExampleId: "adc33af2-1b2d-45a9-a4b4-f540a5758321",
      traps: [
        {
          title: "A log where twice the root belongs",
          body: "\\(\\int \\dfrac{2x + 4}{\\sqrt{x^2 + 4x + 7}}\\,dx = 2\\sqrt{x^2 + 4x + 7} + C\\). The log answer belongs to the fraction with no root, \\(\\int \\dfrac{2x + 4}{x^2 + 4x + 7}\\,dx\\).",
        },
        {
          title: "Getting the sign of A wrong",
          body: "When x² is negative, as in \\(5 + 4x - x^2\\), the derivative is \\(4 - 2x\\), so a top of \\(2x\\) needs \\(A = -1\\). Expand \\(A(\\ldots) + B\\) to check it gives back the numerator.",
        },
      ],
    },
  ],
};
