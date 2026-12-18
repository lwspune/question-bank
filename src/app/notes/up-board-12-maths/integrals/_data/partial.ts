import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_PARTIAL_NOTE: SubtopicNote = {
  subtopicName: "Integration by Partial Fractions",
  title: "Integration by Partial Fractions",
  oneLineDefinition:
    "A proper fraction with a factorised denominator splits into simpler fractions, one for each factor, and each piece integrates to a log or a tan⁻¹.",
  whyItMatters:
    "9 questions: 4 in 2024, 3 in 2025 and 2 in 2026, none in 2023. (3x + 5)/(x³ − x² − x + 1), with a repeated factor, came in 2024 and twice in 2025, and (x² + x + 1)/((x + 2)(x² + 1)) twice in 2024. The others: x/((x − a)(x − b)(x − c)) in 2024, 1/((x + 1)(x + 2)) in 2025, and two improper fractions in 2026, (x² + 1)/(x² − 5x + 6) and x⁴/((x − 1)(x² + 1)), where you divide first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-linear",
      name: "Distinct linear factors",
      intuition:
        "Each linear factor (x − a) contributes one term A/(x − a). Cover that factor, put x = a in what is left, and the constant falls out.",
      definition:
        "- \\(\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}\\).\n" +
        "- **Cover-up:** A is the fraction with (x − a) covered, evaluated at \\(x = a\\).\n" +
        "- **Improper fraction** (degree on top at least the degree below): divide first, then split the remainder.\n" +
        "- Each term integrates to \\(A\\log|x - a|\\).",
      formula: {
        label: "Two linear factors",
        latex: "\\frac{1}{(x - a)(x - b)} = \\frac{1}{a - b}\\left(\\frac{1}{x - a} - \\frac{1}{x - b}\\right)",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{(x - 1)(x + 3)}\\).",
        steps: [
          "\\(\\dfrac{1}{(x - 1)(x + 3)} = \\dfrac{1}{4}\\left(\\dfrac{1}{x - 1} - \\dfrac{1}{x + 3}\\right)\\).",
          "Integrate: \\(\\dfrac{1}{4}\\left(\\log|x - 1| - \\log|x + 3|\\right)\\).",
        ],
        answer: "¼ log|(x − 1)/(x + 3)| + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{x}{(x - 1)(x - 2)}\\,dx\\).",
        steps: ["Cover-up: at x = 1 the constant is −1, at x = 2 it is 2."],
        answer: "−log|x − 1| + 2 log|x − 2| + C",
      },
      practiceSet: [
        { prompt: "Find ∫ (x² + 2)/(x² − 1) dx.", answer: "x + (3/2) log|(x − 1)/(x + 1)| + C" },
        { prompt: "Find ∫ dx/(x(x + 2)).", answer: "½ log|x/(x + 2)| + C" },
      ],
      pyqExampleId: "72e6fd00-4b1e-466b-8738-550615aa0e36",
      traps: [
        {
          title: "Splitting an improper fraction",
          body: "If the top's degree is not less than the bottom's, divide first. Otherwise the constants cannot be matched.",
        },
        {
          title: "Sign in the cover-up",
          body: "For 1/((x − a)(x − b)) at x = a the covered value is 1/(a − b). Check the sign of a − b.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-repeated",
      name: "Repeated and quadratic factors",
      intuition:
        "A repeated factor (x − a)² needs two terms, A/(x − a) and B/(x − a)². A quadratic that does not factorise needs a linear top, (Bx + C)/(x² + k).",
      definition:
        "- \\(\\dfrac{px + q}{(x - a)^2(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{(x - a)^2} + \\dfrac{C}{x - b}\\).\n" +
        "- \\(\\dfrac{\\text{(degree} \\le 2)}{(x - a)(x^2 + k)} = \\dfrac{A}{x - a} + \\dfrac{Bx + C}{x^2 + k}\\).\n" +
        "- Factorise a cubic by grouping, e.g. \\(x^3 + x^2 - x - 1 = x^2(x + 1) - (x + 1) = (x + 1)^2(x - 1)\\).\n" +
        "- Find constants by putting convenient x values, then compare coefficients for the rest.\n" +
        "- \\(\\int \\dfrac{dx}{(x - a)^2} = -\\dfrac{1}{x - a}\\); \\(\\int \\dfrac{x\\,dx}{x^2 + k} = \\tfrac{1}{2}\\log(x^2 + k)\\).",
      formula: {
        label: "A repeated factor",
        latex: "\\frac{1}{(x - a)^2(x - b)} = \\frac{A}{x - a} + \\frac{B}{(x - a)^2} + \\frac{C}{x - b}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{(x - 1)^2(x + 1)}\\).",
        steps: [
          "\\(1 = A(x - 1)(x + 1) + B(x + 1) + C(x - 1)^2\\).",
          "x = 1: \\(B = \\tfrac{1}{2}\\). x = −1: \\(C = \\tfrac{1}{4}\\). Coefficient of \\(x^2\\): \\(A + C = 0\\), so \\(A = -\\tfrac{1}{4}\\).",
          "Integrate: \\(-\\tfrac{1}{4}\\log|x - 1| - \\dfrac{1}{2(x - 1)} + \\tfrac{1}{4}\\log|x + 1|\\).",
        ],
        answer: "¼ log|(x + 1)/(x − 1)| − 1/(2(x − 1)) + C",
      },
      selfCheckExample: {
        prompt: "Write the form of the partial fractions of \\(\\dfrac{x + 3}{(x + 1)(x^2 + 4)}\\).",
        steps: ["One linear factor and one quadratic factor."],
        answer: "A/(x + 1) + (Bx + C)/(x² + 4)",
      },
      practiceSet: [
        { prompt: "Find ∫ dx/(x(x² + 1)).", answer: "log|x| − ½ log(x² + 1) + C" },
        { prompt: "Find ∫ x/(x − 1)² dx.", answer: "log|x − 1| − 1/(x − 1) + C" },
      ],
      pyqExampleId: "85f1d42b-3a65-4e1a-b8b6-7981078a5c71",
      traps: [
        {
          title: "One term for a repeated factor",
          body: "(x − a)² needs both A/(x − a) and B/(x − a)². With one term the constants cannot all be found.",
        },
        {
          title: "A constant over a quadratic",
          body: "Over x² + k the top must be Bx + C, not a single constant.",
        },
      ],
    },
  ],
};
