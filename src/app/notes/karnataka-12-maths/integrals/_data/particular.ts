import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IN_PARTICULAR_NOTE: SubtopicNote = {
  subtopicName: "Integrals of Some Particular Functions",
  title: "Deriving the Particular Standard Integrals",
  oneLineDefinition:
    "Six standard results for 1 over x² ± a², a² − x² and their square roots: the board asks you to derive one by substitution or partial fractions, then use it on a new integral.",
  whyItMatters:
    "4 questions, all 5-mark answers, one in every paper: derive the integral of 1/(x² + a²) and hence integrate 1/(x² + 2x + 2) (2024) and 1/(x² − 6x + 13) (2025); derive 1/(a² − x²) and hence 1/(25 − x²) (March 2026); derive 1/√(a² − x²) and hence 1/√(9 − 25x²) (April 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamin-derive",
      name: "Deriving a standard form, then using it",
      intuition:
        "Each result comes from one idea. A sum of squares under 1 suggests x = a tan θ, because 1 + tan²θ = sec²θ. A difference of squares splits into two linear factors, so partial fractions work. A root of a² − x² suggests x = a sin θ. Learn the idea, and the derivation writes itself.",
      definition:
        "- \\(\\int \\dfrac{dx}{x^2 + a^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a} + C\\): put \\(x = a\\tan\\theta\\), \\(dx = a\\sec^2\\theta\\,d\\theta\\), and \\(x^2 + a^2 = a^2\\sec^2\\theta\\).\n" +
        "- \\(\\int \\dfrac{dx}{x^2 - a^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{x - a}{x + a}\\right| + C\\): write \\(\\dfrac{1}{x^2 - a^2} = \\dfrac{1}{2a}\\left[\\dfrac{1}{x - a} - \\dfrac{1}{x + a}\\right]\\).\n" +
        "- \\(\\int \\dfrac{dx}{a^2 - x^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{a + x}{a - x}\\right| + C\\): write \\(\\dfrac{1}{a^2 - x^2} = \\dfrac{1}{2a}\\left[\\dfrac{1}{a - x} + \\dfrac{1}{a + x}\\right]\\).\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\dfrac{x}{a} + C\\): put \\(x = a\\sin\\theta\\), \\(dx = a\\cos\\theta\\,d\\theta\\).\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{x^2 + a^2}} = \\log\\left|x + \\sqrt{x^2 + a^2}\\right| + C\\) and \\(\\int \\dfrac{dx}{\\sqrt{x^2 - a^2}} = \\log\\left|x + \\sqrt{x^2 - a^2}\\right| + C\\).\n" +
        "- For the \"hence\" part with \\(px^2\\), take p out first so the coefficient of \\(x^2\\) is 1, then read off a.",
      formula: {
        label: "Sum of squares",
        latex: "\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a} + C",
      },
      authoredExample: {
        prompt: "Find the integral of \\(\\dfrac{1}{x^2 - a^2}\\) and hence find \\(\\int \\dfrac{dx}{x^2 - 16}\\).",
        steps: [
          "\\(\\dfrac{1}{x^2 - a^2} = \\dfrac{1}{(x - a)(x + a)} = \\dfrac{1}{2a}\\left[\\dfrac{1}{x - a} - \\dfrac{1}{x + a}\\right]\\).",
          "\\(\\int \\dfrac{dx}{x^2 - a^2} = \\dfrac{1}{2a}\\left[\\log|x - a| - \\log|x + a|\\right] + C\\).",
          "\\(= \\dfrac{1}{2a}\\log\\left|\\dfrac{x - a}{x + a}\\right| + C\\).",
          "Hence, with \\(a = 4\\): \\(\\int \\dfrac{dx}{x^2 - 16} = \\dfrac{1}{8}\\log\\left|\\dfrac{x - 4}{x + 4}\\right| + C\\).",
        ],
        answer: "\\(\\dfrac{1}{8}\\log\\left|\\dfrac{x - 4}{x + 4}\\right| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{x^2 + 36}}\\).",
        steps: ["This is \\(\\dfrac{1}{\\sqrt{x^2 + a^2}}\\) with \\(a = 6\\)."],
        answer: "\\(\\log\\left|x + \\sqrt{x^2 + 36}\\right| + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{dx}{9x^2 + 4}\\).", answer: "\\(\\dfrac{1}{6}\\tan^{-1}\\dfrac{3x}{2} + C\\)" },
        {
          prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{4x^2 - 1}}\\).",
          answer: "\\(\\dfrac{1}{2}\\log\\left|2x + \\sqrt{4x^2 - 1}\\right| + C\\)",
        },
      ],
      pyqExampleId: "1b3bdb51-ee2c-4343-a43c-0bab6ded2b83",
      traps: [
        {
          title: "1/(2a) in front of the logs",
          body: "Both log forms carry \\(\\dfrac{1}{2a}\\); only the \\(\\tan^{-1}\\) form carries \\(\\dfrac{1}{a}\\). For \\(\\int \\dfrac{dx}{x^2 - 64}\\) the factor in front is \\(\\dfrac{1}{16}\\), not \\(\\dfrac{1}{8}\\).",
        },
        {
          title: "The coefficient of x² comes out first",
          body: "\\(\\sqrt{16 - 9x^2} = 3\\sqrt{\\frac{16}{9} - x^2}\\), so \\(\\int \\dfrac{dx}{\\sqrt{16 - 9x^2}} = \\dfrac{1}{3}\\sin^{-1}\\dfrac{3x}{4} + C\\). Using \\(a = 4\\) straight away gives the wrong angle and loses the \\(\\dfrac{1}{3}\\).",
        },
        {
          title: "A derivation that skips the substitution",
          body: "The derive part carries most of the 5 marks. Write the substitution, the new dx, the simplified integrand, the integral in \\(\\theta\\) and the return to x. Quoting the result alone earns only the \"hence\" marks.",
        },
        {
          title: "The fraction inside the log",
          body: "For \\(a^2 - x^2\\) the log holds \\(\\dfrac{a + x}{a - x}\\); for \\(x^2 - a^2\\) it holds \\(\\dfrac{x - a}{x + a}\\). Turning one upside down changes the sign of the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamin-square",
      name: "Completing the square in ax² + bx + c",
      intuition:
        "A quadratic with an x term is a standard form in disguise. Completing the square turns it into (x + k)² ± a², and then t = x + k (or t = px + k) brings it back to the table.",
      definition:
        "- \\(x^2 + bx + c = \\left(x + \\dfrac{b}{2}\\right)^2 + c - \\dfrac{b^2}{4}\\): half the x coefficient, squared, is added and taken away.\n" +
        "- If \\(c - \\dfrac{b^2}{4} > 0\\), it is a sum of squares (the \\(\\tan^{-1}\\) form); if negative, a difference (a log form).\n" +
        "- If the coefficient of \\(x^2\\) is not 1, take it out first, or write the quadratic as \\((px + k)^2 \\pm a^2\\) and put \\(t = px + k\\), \\(dt = p\\,dx\\).\n" +
        "- Write the completed square as a separate line; it is a step that carries a mark.",
      formula: {
        label: "Completing the square",
        latex: "x^2 + bx + c = \\left(x + \\frac{b}{2}\\right)^2 + \\left(c - \\frac{b^2}{4}\\right)",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{4x^2 + 4x + 5}\\).",
        steps: [
          "\\(4x^2 + 4x + 5 = (2x + 1)^2 + 4 = (2x + 1)^2 + 2^2\\).",
          "Put \\(t = 2x + 1\\), \\(dt = 2\\,dx\\): \\(\\dfrac{1}{2}\\int \\dfrac{dt}{t^2 + 2^2} = \\dfrac{1}{2} \\cdot \\dfrac{1}{2}\\tan^{-1}\\dfrac{t}{2}\\).",
          "Put t back.",
        ],
        answer: "\\(\\dfrac{1}{4}\\tan^{-1}\\dfrac{2x + 1}{2} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{x^2 - 4x + 3}\\).",
        steps: ["\\(x^2 - 4x + 3 = (x - 2)^2 - 1^2\\), a difference of squares, so use the \\(x^2 - a^2\\) form with \\(t = x - 2\\)."],
        answer: "\\(\\dfrac{1}{2}\\log\\left|\\dfrac{x - 3}{x - 1}\\right| + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{x^2 + 2x + 10}}\\).",
          answer: "\\(\\log\\left|x + 1 + \\sqrt{x^2 + 2x + 10}\\right| + C\\)",
        },
        { prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{8 + 2x - x^2}}\\).", answer: "\\(\\sin^{-1}\\dfrac{x - 1}{3} + C\\)" },
      ],
      pyqExampleId: "fbb112c9-79c7-4f2d-bd60-281855708355",
      traps: [
        {
          title: "Half the x coefficient, then square it",
          body: "\\(x^2 + 10x = (x + 5)^2 - 25\\). Adding 10 or 100 instead of 25 breaks the identity: expand your square to check it.",
        },
        {
          title: "a is the square root of what is left",
          body: "In \\((x + 1)^2 + 7\\), \\(a = \\sqrt{7}\\), so the answer carries \\(\\dfrac{1}{\\sqrt{7}}\\tan^{-1}\\dfrac{x + 1}{\\sqrt{7}}\\), not \\(\\dfrac{1}{7}\\).",
        },
        {
          title: "A minus x² term",
          body: "\\(8 + 2x - x^2 = 9 - (x - 1)^2\\). Take the minus sign out of the x terms before completing the square, or the result comes out as a sum when it is a difference.",
        },
      ],
    },
  ],
};
