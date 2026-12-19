import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IN_PARTICULAR_NOTE: SubtopicNote = {
  subtopicName: "Integrals of Some Particular Functions",
  title: "Integrals of Some Particular Functions",
  oneLineDefinition:
    "Six standard results for x² + a², x² − a², a² − x² and their square roots, used directly or after completing the square.",
  whyItMatters:
    "9 questions: 3 in 2023, 3 in 2024, 1 in 2025 and 2 in 2026, 7 of them MCQs. Six end in tan⁻¹: four MCQs, 1/(x² + 5), 1/(1 + 36x²), 1/(x² + 4) and the formula itself, and the two written answers, which divide (x² − 1)/(x² + 4) (2024) and complete the square in x² + 6x + 13 (2026). The other three are 3/√(1 − 9x²), 1/(x² − a²) and √(a² − x²).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmin-arctan",
      name: "The tan⁻¹ and sin⁻¹ forms",
      intuition:
        "x² + a² in a denominator gives tan⁻¹ and √(a² − x²) gives sin⁻¹. Every other case on this page is reduced to one of these by taking out a number, dividing or completing the square.",
      definition:
        "- \\(\\int \\dfrac{dx}{x^2 + a^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a} + C\\) and \\(\\int \\dfrac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\dfrac{x}{a} + C\\).\n" +
        "- With \\(b^2x^2\\) in place of \\(x^2\\), put \\(t = bx\\) (or take \\(b^2\\) out): \\(\\int \\dfrac{dx}{1 + 25x^2} = \\dfrac{1}{5}\\tan^{-1}5x + C\\).\n" +
        "- A quadratic: \\(x^2 + px + q = \\left(x + \\dfrac{p}{2}\\right)^2 + \\left(q - \\dfrac{p^2}{4}\\right)\\).\n" +
        "- A numerator of the same degree: divide first, then integrate the remainder.",
      formula: {
        label: "The tan⁻¹ form",
        latex: "\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a} + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{x^2 - 4x + 13}\\).",
        steps: [
          "Complete the square: \\(x^2 - 4x + 13 = (x - 2)^2 + 3^2\\).",
          "With \\(u = x - 2\\) and \\(a = 3\\): \\(\\dfrac{1}{3}\\tan^{-1}\\dfrac{x - 2}{3} + C\\).",
        ],
        answer: "\\(\\dfrac{1}{3}\\tan^{-1}\\dfrac{x - 2}{3} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{x^2 + 2}{x^2 + 1}\\,dx\\).",
        steps: ["\\(\\dfrac{x^2 + 2}{x^2 + 1} = 1 + \\dfrac{1}{x^2 + 1}\\)."],
        answer: "\\(x + \\tan^{-1}x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{2\\,dx}{\\sqrt{1 - 4x^2}}\\).", answer: "\\(\\sin^{-1}2x + C\\)" },
        { prompt: "Find \\(\\int \\dfrac{dx}{x^2 + 2x + 5}\\).", answer: "\\(\\dfrac{1}{2}\\tan^{-1}\\dfrac{x + 1}{2} + C\\)" },
      ],
      pyqExampleId: "7b071ddd-62a4-4909-9c41-360015cf187a",
      traps: [
        {
          title: "Forgetting the 1/a",
          body: "\\(\\int \\dfrac{dx}{x^2 + 9} = \\dfrac{1}{3}\\tan^{-1}\\dfrac{x}{3} + C\\). The bare \\(\\tan^{-1}\\dfrac{x}{3}\\) is always among the options.",
        },
        {
          title: "a is the square root",
          body: "In \\(x^2 + 7\\), \\(a = \\sqrt{7}\\), not 7: the answer is \\(\\dfrac{1}{\\sqrt{7}}\\tan^{-1}\\dfrac{x}{\\sqrt{7}} + C\\).",
        },
        {
          title: "A half-done square",
          body: "\\(x^2 + 8x + 20 = (x + 4)^2 + 4\\): the 16 that completes the square is taken from the 20, leaving 4, not 20.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-logroot",
      name: "The log forms and √(a² − x²)",
      intuition:
        "A difference of squares in a denominator splits into partial fractions, so its integral is a log. The square-root integrals are standard results to quote, each worked out by parts in the book.",
      definition:
        "- \\(\\int \\dfrac{dx}{x^2 - a^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{x - a}{x + a}\\right| + C\\) and \\(\\int \\dfrac{dx}{a^2 - x^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{a + x}{a - x}\\right| + C\\).\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{x^2 \\pm a^2}} = \\log\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C\\).\n" +
        "- \\(\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a} + C\\).\n" +
        "- \\(\\int \\sqrt{x^2 \\pm a^2}\\,dx = \\dfrac{x}{2}\\sqrt{x^2 \\pm a^2} \\pm \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C\\).",
      formula: {
        label: "Difference of squares",
        latex: "\\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\log\\left|\\frac{x - a}{x + a}\\right| + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{16 - x^2}\\).",
        steps: [
          "This is \\(\\dfrac{1}{a^2 - x^2}\\) with \\(a = 4\\).",
          "\\(\\dfrac{1}{2 \\cdot 4}\\log\\left|\\dfrac{4 + x}{4 - x}\\right| + C\\).",
        ],
        answer: "\\(\\dfrac{1}{8}\\log\\left|\\dfrac{4 + x}{4 - x}\\right| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\sqrt{9 - x^2}\\,dx\\).",
        steps: ["Use the \\(\\sqrt{a^2 - x^2}\\) result with \\(a = 3\\)."],
        answer: "\\(\\dfrac{x}{2}\\sqrt{9 - x^2} + \\dfrac{9}{2}\\sin^{-1}\\dfrac{x}{3} + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{x^2 + 25}}\\).", answer: "\\(\\log\\left|x + \\sqrt{x^2 + 25}\\right| + C\\)" },
        { prompt: "Find \\(\\int \\dfrac{dx}{4x^2 - 1}\\).", answer: "\\(\\dfrac{1}{4}\\log\\left|\\dfrac{2x - 1}{2x + 1}\\right| + C\\)" },
      ],
      pyqExampleId: "549c96d1-ddee-4b56-9902-c900e52cc76d",
      traps: [
        {
          title: "The order inside the log",
          body: "\\(x^2 - a^2\\) gives \\(\\dfrac{x - a}{x + a}\\); \\(a^2 - x^2\\) gives \\(\\dfrac{a + x}{a - x}\\). Swapping them changes the sign of the answer.",
        },
        {
          title: "1/(2a), not 1/a",
          body: "The log forms carry \\(\\dfrac{1}{2a}\\) because the partial fractions each carry \\(\\dfrac{1}{2a}\\). The tan⁻¹ form carries \\(\\dfrac{1}{a}\\).",
        },
        {
          title: "Half of the root result",
          body: "\\(\\int \\sqrt{a^2 - x^2}\\,dx\\) has two terms. Writing only the \\(\\sin^{-1}\\) term loses the mark.",
        },
      ],
    },
  ],
};
