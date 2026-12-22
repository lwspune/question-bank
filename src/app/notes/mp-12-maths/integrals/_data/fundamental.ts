import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_IN_FUNDAMENTAL_NOTE: SubtopicNote = {
  subtopicName: "Definite Integrals and the Fundamental Theorem",
  title: "Definite Integrals by the Fundamental Theorem",
  oneLineDefinition:
    "A definite integral from a to b is F(b) − F(a), where F is any antiderivative of the integrand: the constant C cancels and the answer is a number.",
  whyItMatters:
    "1 question, a one-line answer of 2026: the integral of 1 over an interval. It is the quickest mark in the chapter, and the same F(b) − F(a) step finishes every 4-mark definite integral on the next page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmin-ftc",
      name: "Evaluating with F(b) − F(a)",
      intuition:
        "Find any antiderivative, put in the upper limit, put in the lower limit, and subtract. A C would appear in both values and cancel, so it is left out.",
      definition:
        "- Second fundamental theorem: if \\(F'(x) = f(x)\\) on \\([a, b]\\), then \\(\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - F(a)\\).\n" +
        "- No constant C in a definite integral: it cancels in the subtraction.\n" +
        "- \\(\\int_a^b dx = [x]_a^b = b - a\\), the length of the interval.\n" +
        "- Upper limit first, then subtract the value at the lower limit.",
      formula: {
        label: "Second fundamental theorem",
        latex: "\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad F'(x) = f(x)",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_1^2 (4x^3 - 2x)\\,dx\\).",
        steps: [
          "An antiderivative is \\(F(x) = x^4 - x^2\\).",
          "\\(F(2) = 16 - 4 = 12\\) and \\(F(1) = 1 - 1 = 0\\).",
          "\\(\\int_1^2 (4x^3 - 2x)\\,dx = 12 - 0 = 12\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_0^{\\pi/2} \\cos x\\,dx\\).",
        steps: ["\\([\\sin x]_0^{\\pi/2} = \\sin\\dfrac{\\pi}{2} - \\sin 0 = 1 - 0\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\int_0^1 e^{3x}\\,dx\\).", answer: "\\(\\dfrac{e^3 - 1}{3}\\)" },
        { prompt: "Evaluate \\(\\int_0^{1/2} \\dfrac{dx}{\\sqrt{1 - x^2}}\\).", answer: "\\(\\dfrac{\\pi}{6}\\)" },
      ],
      pyqExampleId: "d490acbe-38f7-4824-88dd-45208cf8b093",
      traps: [
        {
          title: "Subtracting the wrong way round",
          body: "\\(\\int_a^b f(x)\\,dx = F(b) - F(a)\\), upper minus lower. \\(F(a) - F(b)\\) gives the right size with the wrong sign.",
        },
        {
          title: "Writing + C after a definite integral",
          body: "A definite integral is a number, so no C goes with it. Writing \\(12 + C\\) for a definite integral is wrong.",
        },
        {
          title: "The integral of 1",
          body: "\\(\\int_a^b dx\\) is \\(b - a\\), not b and not 1: the antiderivative of 1 is x, and both limits go into it.",
        },
      ],
    },
  ],
};
