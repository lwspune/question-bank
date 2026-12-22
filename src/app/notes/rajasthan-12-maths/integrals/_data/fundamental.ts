import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_IN_FUNDAMENTAL_NOTE: SubtopicNote = {
  subtopicName: "Definite Integrals and the Fundamental Theorem",
  title: "Definite Integrals: F(b) − F(a) and New Limits",
  oneLineDefinition:
    "A definite integral from a to b equals F(b) − F(a) for any antiderivative F; after a substitution, the limits change with the variable, so the old ones are never used again.",
  whyItMatters:
    "3 questions: 5x⁴√(x⁵ + 1) from −1 to 1 for 4 marks (2023), an MCQ on sin⁻¹x + cos⁻¹x from 0 to 1 (2025), and 1/(x² − 1) from 2 to 3 for 4 marks (2026). Two of the three are 4-mark answers, and both are won by a clean final substitution of the limits.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmin-ftc",
      name: "Evaluating with the second fundamental theorem",
      intuition:
        "Find the indefinite integral as usual, then put in the top limit and the bottom limit and subtract. The constant C would appear in both values and cancel, so it is never written.",
      definition:
        "- If \\(F'(x) = f(x)\\) on \\([a, b]\\), then \\(\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - F(a)\\).\n" +
        "- No C in a definite integral: the answer is a number.\n" +
        "- Simplify the integrand first when an identity helps: \\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\) and \\(\\tan^{-1}x + \\cot^{-1}x = \\dfrac{\\pi}{2}\\) turn the integrand into a constant.\n" +
        "- With a log answer, use \\(\\log m - \\log n = \\log\\dfrac{m}{n}\\) to write one log at the end.",
      formula: {
        label: "Second fundamental theorem",
        latex: "\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad F'(x) = f(x)",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_1^4 \\left(\\sqrt{x} + \\dfrac{1}{x^2}\\right)dx\\).",
        steps: [
          "An antiderivative is \\(F(x) = \\dfrac{2}{3}x^{3/2} - \\dfrac{1}{x}\\).",
          "\\(F(4) = \\dfrac{2}{3} \\cdot 8 - \\dfrac{1}{4} = \\dfrac{16}{3} - \\dfrac{1}{4} = \\dfrac{61}{12}\\).",
          "\\(F(1) = \\dfrac{2}{3} - 1 = -\\dfrac{1}{3} = -\\dfrac{4}{12}\\).",
          "\\(F(4) - F(1) = \\dfrac{61}{12} + \\dfrac{4}{12}\\).",
        ],
        answer: "\\(\\dfrac{65}{12}\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_0^1 \\dfrac{dx}{1 + x^2}\\).",
        steps: ["\\([\\tan^{-1}x]_0^1 = \\tan^{-1}1 - \\tan^{-1}0 = \\dfrac{\\pi}{4} - 0\\)."],
        answer: "\\(\\dfrac{\\pi}{4}\\)",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\int_0^2 (3x^2 - 2x)\\,dx\\).", answer: "4" },
        { prompt: "Evaluate \\(\\int_1^2 e^{2x}\\,dx\\).", answer: "\\(\\dfrac{e^4 - e^2}{2}\\)" },
      ],
      pyqExampleId: "fa257f7c-f7ee-477a-8494-800d9b12455b",
      traps: [
        {
          title: "Lower minus upper",
          body: "The rule is upper limit first: \\(F(b) - F(a)\\). \\(\\int_1^3 2x\\,dx = 9 - 1 = 8\\); the other order gives \\(-8\\).",
        },
        {
          title: "A constant on a definite answer",
          body: "Writing \\(\\dfrac{65}{12} + C\\) is wrong. A definite integral is one number.",
        },
        {
          title: "Using an identity outside its range",
          body: "\\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\) holds only for \\(-1 \\le x \\le 1\\), so it can be used only when both limits lie in that interval.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmin-newlimits",
      name: "Substitution with new limits",
      intuition:
        "When you change the variable from x to t, the limits must change too, because they were values of x. Work out t at each old limit, and you can finish entirely in t without ever going back to x.",
      definition:
        "- Choose \\(t = g(x)\\), find \\(dt = g'(x)\\,dx\\).\n" +
        "- New limits: \\(t = g(a)\\) at the bottom and \\(t = g(b)\\) at the top.\n" +
        "- Integrate in t and put in the new limits; do not return to x.\n" +
        "- If the new limits come out with the bottom larger than the top, keep them as they are, or swap them and put a minus sign in front.",
      formula: {
        label: "Changing the limits",
        latex: "\\int_a^b f(g(x))\\,g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(t)\\,dt",
      },
      authoredExample: {
        prompt: "Evaluate \\(\\int_0^1 x e^{x^2}\\,dx\\).",
        steps: [
          "Put \\(t = x^2\\), so \\(dt = 2x\\,dx\\) and \\(x\\,dx = \\dfrac{dt}{2}\\).",
          "New limits: \\(x = 0 \\Rightarrow t = 0\\); \\(x = 1 \\Rightarrow t = 1\\).",
          "\\(\\dfrac{1}{2}\\int_0^1 e^t\\,dt = \\dfrac{1}{2}[e^t]_0^1 = \\dfrac{1}{2}(e - 1)\\).",
        ],
        answer: "\\(\\dfrac{e - 1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Evaluate \\(\\int_0^{\\pi/2} \\sin x\\cos^3 x\\,dx\\).",
        steps: [
          "Put \\(t = \\cos x\\), \\(dt = -\\sin x\\,dx\\); \\(x = 0 \\Rightarrow t = 1\\), \\(x = \\dfrac{\\pi}{2} \\Rightarrow t = 0\\).",
          "\\(\\int_1^0 -t^3\\,dt = \\int_0^1 t^3\\,dt = \\dfrac{1}{4}\\).",
        ],
        answer: "\\(\\dfrac{1}{4}\\)",
      },
      practiceSet: [
        { prompt: "Evaluate \\(\\int_1^2 \\dfrac{2x}{1 + x^2}\\,dx\\).", answer: "\\(\\log\\dfrac{5}{2}\\)" },
        { prompt: "Evaluate \\(\\int_0^3 x\\sqrt{x^2 + 16}\\,dx\\).", answer: "\\(\\dfrac{61}{3}\\)" },
      ],
      pyqExampleId: "7e622101-91d9-45be-a837-866c9bbaa6b0",
      traps: [
        {
          title: "Old limits on the new variable",
          body: "After \\(t = x^2 + 16\\), the limits 0 and 3 become 16 and 25. Putting 0 and 3 into a function of t gives a wrong number.",
        },
        {
          title: "A zero limit is still a limit",
          body: "A new limit can come out as 0, as \\(t = x^3 + 8\\) does at \\(x = -2\\). Keep it and evaluate there: it is not a sign that the term vanishes.",
        },
      ],
    },
  ],
};
