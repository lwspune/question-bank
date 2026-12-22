import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IN_FUNDAMENTAL_NOTE: SubtopicNote = {
  subtopicName: "Definite Integrals and the Fundamental Theorem",
  title: "Definite Integrals by the Fundamental Theorem",
  oneLineDefinition:
    "The integral of f from a to b is F(b) − F(a) for any antiderivative F of f: the constant cancels, so the answer is a number.",
  whyItMatters:
    "2 questions: the integral of 1/(1 + x²) from 1 to √3 for 2 marks (2024), and a 2025 fill-in-the-blank, the integral of 1 from 7 to 13, chosen from a printed list of numbers. The same F(b) − F(a) step finishes every Part E answer on the next page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamin-ftc",
      name: "Upper value minus lower value",
      intuition:
        "Find any antiderivative, work it out at the upper limit, work it out at the lower limit, and subtract. A constant C would appear in both values and cancel, so a definite integral never carries one.",
      definition:
        "- Second fundamental theorem: if \\(F'(x) = f(x)\\) on \\([a, b]\\), then \\(\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - F(a)\\).\n" +
        "- No C in a definite integral.\n" +
        "- \\(\\int_a^b 1\\,dx = [x]_a^b = b - a\\).\n" +
        "- Inverse trigonometric values are in radians: \\(\\tan^{-1}1 = \\dfrac{\\pi}{4}\\), \\(\\sin^{-1}\\dfrac{1}{2} = \\dfrac{\\pi}{6}\\).\n" +
        "- A 2-mark answer shows the antiderivative in square brackets with its limits, the two values, and the subtraction.",
      formula: {
        label: "Second fundamental theorem",
        latex: "\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad F'(x) = f(x)",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_0^1 (6x^2 + 2x)\\,dx\\).",
        steps: [
          "An antiderivative is \\(F(x) = 2x^3 + x^2\\).",
          "\\(F(1) = 2 + 1 = 3\\) and \\(F(0) = 0\\).",
          "\\(\\int_0^1 (6x^2 + 2x)\\,dx = 3 - 0\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_0^{\\pi/4} \\sec^2 x\\,dx\\).",
        steps: ["\\([\\tan x]_0^{\\pi/4} = \\tan\\dfrac{\\pi}{4} - \\tan 0 = 1 - 0\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\int_1^4 \\sqrt{x}\\,dx\\).", answer: "\\(\\dfrac{14}{3}\\)" },
        { prompt: "Evaluate \\(\\int_1^e \\dfrac{dx}{x}\\).", answer: "1" },
      ],
      pyqExampleId: "6e162bb7-bad1-4385-a8aa-aff411abd440",
      traps: [
        {
          title: "Lower minus upper",
          body: "\\(\\int_a^b f(x)\\,dx = F(b) - F(a)\\). Working out \\(F(a) - F(b)\\) gives the right size with the wrong sign.",
        },
        {
          title: "Degrees in place of radians",
          body: "\\(\\tan^{-1}1 = \\dfrac{\\pi}{4}\\), not 45. A definite integral of \\(\\dfrac{1}{1 + x^2}\\) is a multiple of \\(\\pi\\), written in radians.",
        },
        {
          title: "The integral of 1 is the length",
          body: "\\(\\int_2^9 1\\,dx = 9 - 2 = 7\\). In a fill-in-the-blank list, the sum of the limits or the value 1 is the hurried pick.",
        },
        {
          title: "A C after a number",
          body: "Writing \\(3 + C\\) for a definite integral is wrong: the constant has already cancelled.",
        },
      ],
    },
  ],
};
