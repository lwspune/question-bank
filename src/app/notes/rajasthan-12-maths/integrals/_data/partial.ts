import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_IN_PARTIAL_NOTE: SubtopicNote = {
  subtopicName: "Integration by Partial Fractions",
  title: "Integration by Partial Fractions",
  oneLineDefinition:
    "A proper rational function with a factorised denominator is split into simple fractions, one for each linear factor and one for each power of a repeated factor, and each piece integrates to a log or a power.",
  whyItMatters:
    "3 questions, all written: (x² + 1)/(x² − 5x + 6) for 3 marks (2023, the OR, NCERT's Example 12), 1/(x²(x + 1)) from 1 to 3 for 4 marks (2025), and 1/(x² − 9) by partial fractions for 3 marks (2026, the OR). The marks come from three lines: the split, the constants, and the logs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmin-distinct",
      name: "Distinct linear factors, and dividing first",
      intuition:
        "One awkward fraction becomes a sum of fractions like A/(x − 2), and each of those integrates to A times a log. Putting x equal to a root of the denominator kills every term but one, so each constant drops out in a single line.",
      definition:
        "- The fraction must be proper (degree of the top less than the bottom). If it is not, divide first: improper = polynomial + proper.\n" +
        "- \\(\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}\\), with \\(a \\ne b\\).\n" +
        "- Clear the denominators, then put \\(x = a\\) to find A and \\(x = b\\) to find B.\n" +
        "- \\(\\int \\dfrac{A}{x - a}\\,dx = A\\log|x - a|\\).\n" +
        "- Three distinct factors get three fractions, found the same way.",
      formula: {
        label: "Distinct linear factors",
        latex: "\\frac{px + q}{(x - a)(x - b)} = \\frac{A}{x - a} + \\frac{B}{x - b}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{x + 7}{(x - 1)(x + 2)}\\,dx\\).",
        steps: [
          "Let \\(\\dfrac{x + 7}{(x - 1)(x + 2)} = \\dfrac{A}{x - 1} + \\dfrac{B}{x + 2}\\), so \\(x + 7 = A(x + 2) + B(x - 1)\\).",
          "\\(x = 1\\): \\(8 = 3A\\), so \\(A = \\dfrac{8}{3}\\).",
          "\\(x = -2\\): \\(5 = -3B\\), so \\(B = -\\dfrac{5}{3}\\).",
          "Integrate each fraction to a log.",
        ],
        answer: "\\(\\dfrac{8}{3}\\log|x - 1| - \\dfrac{5}{3}\\log|x + 2| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{x^2}{(x + 1)(x + 4)}\\,dx\\).",
        steps: [
          "Improper, so divide: \\(\\dfrac{x^2}{x^2 + 5x + 4} = 1 - \\dfrac{5x + 4}{(x + 1)(x + 4)}\\).",
          "\\(\\dfrac{5x + 4}{(x + 1)(x + 4)} = \\dfrac{-1/3}{x + 1} + \\dfrac{16/3}{x + 4}\\).",
        ],
        answer: "\\(x + \\dfrac{1}{3}\\log|x + 1| - \\dfrac{16}{3}\\log|x + 4| + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{2x}{(x - 1)(x - 3)}\\,dx\\).",
          answer: "\\(-\\log|x - 1| + 3\\log|x - 3| + C\\)",
        },
        {
          prompt: "Find \\(\\int \\dfrac{3}{(x + 1)(x + 2)(x + 3)}\\,dx\\).",
          answer: "\\(\\dfrac{3}{2}\\log|x + 1| - 3\\log|x + 2| + \\dfrac{3}{2}\\log|x + 3| + C\\)",
        },
      ],
      pyqExampleId: "7aeb119b-db14-4873-990d-711d4208b066",
      traps: [
        {
          title: "Splitting before dividing",
          body: "\\(\\dfrac{x^2 + 4}{x^2 - 1}\\) has equal degrees top and bottom. Divide first: \\(1 + \\dfrac{5}{x^2 - 1}\\). Splitting it straight away leaves the 1 out of the answer.",
        },
        {
          title: "A sign slip in the cover-up",
          body: "For the factor \\(x + 2\\), put \\(x = -2\\), not \\(x = 2\\). The value that makes the factor zero is the one to use.",
        },
        {
          title: "Dropping the modulus",
          body: "\\(\\int \\dfrac{dx}{x - 4} = \\log|x - 4| + C\\). Without the modulus the answer fails for every \\(x < 4\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmin-repeated",
      name: "A repeated linear factor",
      intuition:
        "A squared factor such as (x + 1)² needs two fractions: one over x + 1 and one over (x + 1)². The second integrates to a power, not a log. Putting in the roots gives most constants; the last one comes from matching the x² terms.",
      definition:
        "- \\(\\dfrac{px + q}{(x - a)^2(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{(x - a)^2} + \\dfrac{D}{x - b}\\) (D, so it is not confused with the constant of integration).\n" +
        "- A factor \\(x^2\\) is the repeated factor \\((x - 0)^2\\): it gets \\(\\dfrac{A}{x} + \\dfrac{B}{x^2}\\).\n" +
        "- Put \\(x = a\\) for B and \\(x = b\\) for D; compare the \\(x^2\\) terms for A.\n" +
        "- \\(\\int \\dfrac{B}{(x - a)^2}\\,dx = -\\dfrac{B}{x - a}\\).\n" +
        "- For a definite integral, put the limits in at the end and combine the logs into one.",
      formula: {
        label: "Repeated factor",
        latex: "\\frac{px + q}{(x - a)^2(x - b)} = \\frac{A}{x - a} + \\frac{B}{(x - a)^2} + \\frac{D}{x - b}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{3x + 1}{(x + 1)^2(x - 2)}\\,dx\\).",
        steps: [
          "\\(3x + 1 = A(x + 1)(x - 2) + B(x - 2) + D(x + 1)^2\\).",
          "\\(x = -1\\): \\(-2 = -3B\\), so \\(B = \\dfrac{2}{3}\\). \\(x = 2\\): \\(7 = 9D\\), so \\(D = \\dfrac{7}{9}\\).",
          "\\(x^2\\) terms: \\(0 = A + D\\), so \\(A = -\\dfrac{7}{9}\\).",
          "\\(\\int \\dfrac{2/3}{(x + 1)^2}\\,dx = -\\dfrac{2}{3(x + 1)}\\); the other two are logs.",
        ],
        answer: "\\(-\\dfrac{7}{9}\\log|x + 1| - \\dfrac{2}{3(x + 1)} + \\dfrac{7}{9}\\log|x - 2| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{x(x - 2)^2}\\).",
        steps: [
          "\\(1 = A(x - 2)^2 + Bx(x - 2) + Dx\\): \\(x = 0\\) gives \\(A = \\dfrac{1}{4}\\), \\(x = 2\\) gives \\(D = \\dfrac{1}{2}\\), and \\(A + B = 0\\) gives \\(B = -\\dfrac{1}{4}\\).",
        ],
        answer: "\\(\\dfrac{1}{4}\\log\\left|\\dfrac{x}{x - 2}\\right| - \\dfrac{1}{2(x - 2)} + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{x + 2}{(x + 1)^2}\\,dx\\).",
          answer: "\\(\\log|x + 1| - \\dfrac{1}{x + 1} + C\\)",
        },
        {
          prompt: "Find \\(\\int \\dfrac{2x}{(x - 3)^2}\\,dx\\).",
          answer: "\\(2\\log|x - 3| - \\dfrac{6}{x - 3} + C\\)",
        },
      ],
      pyqExampleId: "714b7c1d-1985-40dd-b1b3-6641bd93c1df",
      traps: [
        {
          title: "One fraction for a squared factor",
          body: "Writing \\(\\dfrac{1}{x^2(x - 5)} = \\dfrac{A}{x^2} + \\dfrac{B}{x - 5}\\) cannot work for every x. A squared factor needs both \\(\\dfrac{A}{x}\\) and \\(\\dfrac{B}{x^2}\\).",
        },
        {
          title: "A log for the squared term",
          body: "\\(\\int \\dfrac{dx}{(x - a)^2} = -\\dfrac{1}{x - a}\\), a power, not \\(\\log(x - a)^2\\).",
        },
        {
          title: "Leaving two logs in a definite answer",
          body: "Combine logs at the end: \\(\\log 5 - \\log 3 = \\log\\dfrac{5}{3}\\). A final answer left as a long string of logs looks unfinished.",
        },
      ],
    },
  ],
};
