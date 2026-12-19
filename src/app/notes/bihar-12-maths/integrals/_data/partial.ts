import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IN_PARTIAL_NOTE: SubtopicNote = {
  subtopicName: "Integration by Partial Fractions",
  title: "Integration by Partial Fractions",
  oneLineDefinition:
    "Split a proper rational function into simple fractions over its factors, then integrate each fraction as a log, a power or a tan⁻¹.",
  whyItMatters:
    "3 questions, one a year from 2023 to 2025: two MCQs, (x + 2)/(x² − 4) in 2023 and 1/(x(x + 2)) in 2024, and a 5-mark answer in 2025 with a repeated factor, x/((x − 1)²(x + 2)). The 5-mark answer is all method marks: the form of the fractions, the constants, then the integral.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmin-linear",
      name: "Distinct linear factors",
      intuition:
        "A fraction over (x − a)(x − b) is the sum of A/(x − a) and B/(x − b). Each piece integrates to a log, so the work is finding A and B.",
      definition:
        "- The fraction must be proper (top degree lower than bottom). If not, divide first.\n" +
        "- Factor the denominator; cancel any common factor with the numerator before splitting.\n" +
        "- \\(\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}\\). Multiply through, then put \\(x = a\\) and \\(x = b\\) to find A and B.\n" +
        "- Each term gives \\(A\\log|x - a|\\); combine logs at the end if you wish.",
      formula: {
        label: "Two linear factors",
        latex: "\\frac{px + q}{(x - a)(x - b)} = \\frac{A}{x - a} + \\frac{B}{x - b}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{3x + 1}{(x - 1)(x + 2)}\\,dx\\).",
        steps: [
          "\\(3x + 1 = A(x + 2) + B(x - 1)\\).",
          "\\(x = 1\\): \\(4 = 3A\\), so \\(A = \\dfrac{4}{3}\\). \\(x = -2\\): \\(-5 = -3B\\), so \\(B = \\dfrac{5}{3}\\).",
          "\\(\\int \\left(\\dfrac{4/3}{x - 1} + \\dfrac{5/3}{x + 2}\\right)dx\\).",
        ],
        answer: "\\(\\dfrac{4}{3}\\log|x - 1| + \\dfrac{5}{3}\\log|x + 2| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{2x}{(x + 1)(x - 1)}\\,dx\\).",
        steps: ["\\(\\dfrac{2x}{(x + 1)(x - 1)} = \\dfrac{1}{x - 1} + \\dfrac{1}{x + 1}\\)."],
        answer: "\\(\\log|x^2 - 1| + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{x^2 + 1}{x^2 - 1}\\,dx\\).", answer: "\\(x + \\log\\left|\\dfrac{x - 1}{x + 1}\\right| + C\\)" },
        { prompt: "Find \\(\\int \\dfrac{x + 7}{(x + 1)(x + 4)}\\,dx\\).", answer: "\\(2\\log|x + 1| - \\log|x + 4| + C\\)" },
      ],
      pyqExampleId: "ab026330-6f41-4d9e-94b2-6aba68407af0",
      traps: [
        {
          title: "Splitting what should cancel",
          body: "\\(\\dfrac{x + 5}{x^2 - 25} = \\dfrac{1}{x - 5}\\). Cancel first; the answer is one log, \\(\\log|x - 5| + C\\).",
        },
        {
          title: "An improper fraction",
          body: "When the top's degree equals the bottom's, divide before splitting. Partial fractions of \\(\\dfrac{x^2}{x^2 - 1}\\) without dividing go wrong at once.",
        },
        {
          title: "The half that goes missing",
          body: "\\(\\dfrac{1}{x(x + 4)} = \\dfrac{1}{4}\\left(\\dfrac{1}{x} - \\dfrac{1}{x + 4}\\right)\\). Leaving out the quarter gives an option four times too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-repeated",
      name: "Repeated and quadratic factors",
      intuition:
        "A repeated factor needs one fraction for each power, and a factor like x² + 1 that will not split needs a linear numerator. Then the same substitute-and-compare method finds the constants.",
      definition:
        "- \\((x - a)^2\\) in the denominator gives \\(\\dfrac{A}{x - a} + \\dfrac{B}{(x - a)^2}\\).\n" +
        "- An irreducible \\(x^2 + bx + c\\) gives \\(\\dfrac{Bx + C}{x^2 + bx + c}\\).\n" +
        "- Put each root in to find some constants; compare the coefficients of \\(x^2\\) (or the constant terms) for the rest.\n" +
        "- \\(\\int \\dfrac{dx}{(x - a)^2} = -\\dfrac{1}{x - a} + C\\): it is a power, not a log.",
      formula: {
        label: "A repeated factor",
        latex: "\\frac{px^2 + qx + r}{(x - a)^2(x - b)} = \\frac{A}{x - a} + \\frac{B}{(x - a)^2} + \\frac{C}{x - b}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{(x + 1)(x^2 + 1)}\\).",
        steps: [
          "\\(\\dfrac{1}{(x + 1)(x^2 + 1)} = \\dfrac{A}{x + 1} + \\dfrac{Bx + C}{x^2 + 1}\\), so \\(1 = A(x^2 + 1) + (Bx + C)(x + 1)\\).",
          "\\(x = -1\\): \\(1 = 2A\\), \\(A = \\dfrac{1}{2}\\). Coefficient of \\(x^2\\): \\(0 = A + B\\), \\(B = -\\dfrac{1}{2}\\). Constant: \\(1 = A + C\\), \\(C = \\dfrac{1}{2}\\).",
          "\\(\\dfrac{1}{2}\\log|x + 1| - \\dfrac{1}{4}\\log(x^2 + 1) + \\dfrac{1}{2}\\tan^{-1}x + K\\).",
        ],
        answer: "\\(\\dfrac{1}{2}\\log|x + 1| - \\dfrac{1}{4}\\log(x^2 + 1) + \\dfrac{1}{2}\\tan^{-1}x + K\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{x^2(x + 1)}\\).",
        steps: [
          "\\(1 = Ax(x + 1) + B(x + 1) + Cx^2\\): \\(x = 0\\) gives \\(B = 1\\), \\(x = -1\\) gives \\(C = 1\\), and \\(x^2\\) gives \\(A = -1\\).",
        ],
        answer: "\\(\\log\\left|\\dfrac{x + 1}{x}\\right| - \\dfrac{1}{x} + K\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{2x}{(x - 1)^2}\\,dx\\).", answer: "\\(2\\log|x - 1| - \\dfrac{2}{x - 1} + C\\)" },
        {
          prompt: "Find \\(\\int \\dfrac{x}{(x + 1)(x^2 + 4)}\\,dx\\).",
          answer: "\\(-\\dfrac{1}{5}\\log|x + 1| + \\dfrac{1}{10}\\log(x^2 + 4) + \\dfrac{2}{5}\\tan^{-1}\\dfrac{x}{2} + C\\)",
        },
      ],
      pyqExampleId: "3f073543-6d29-422a-8411-67427ebd2420",
      traps: [
        {
          title: "Leaving out the squared term",
          body: "For \\((x - 2)^2\\) both \\(\\dfrac{A}{x - 2}\\) and \\(\\dfrac{B}{(x - 2)^2}\\) are needed. With only one of them the constants cannot be found.",
        },
        {
          title: "A constant over a quadratic",
          body: "Over \\(x^2 + 1\\) the numerator is \\(Bx + C\\), not just C. The x term is what gives the log part of the answer.",
        },
        {
          title: "Integrating 1/(x − a)² as a log",
          body: "\\(\\int \\dfrac{dx}{(x - 3)^2} = -\\dfrac{1}{x - 3} + C\\). Only the first power gives a log.",
        },
      ],
    },
  ],
};
