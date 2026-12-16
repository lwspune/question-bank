import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_QE_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Solving by Formula and Completing the Square",
  title: "Completing the Square and the Formula",
  oneLineDefinition:
    "Completing the square turns x² + bx into a perfect square; done once with letters it gives the formula x = (−b ± √(b² − 4ac)) / 2a, which solves every quadratic equation.",
  whyItMatters:
    "35 questions, nine of them from board papers, in 2016, 2018 and every year from 2022 to 2026. The usual item is a 3-mark 'solve by formula method' (the same equation, x² + 10x + 2 = 0, in 2022 and 2023), and 2025 also set a 2-mark activity to solve x² + 8x − 48 = 0 by completing the square, the book's own example.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaqe-complete-square",
      name: "Completing the square",
      intuition:
        "When no pair of numbers splits the middle term, add and subtract the number that makes x² + bx a perfect square. The equation then becomes a square equal to a number.",
      definition:
        "- Make the coefficient of \\(x^2\\) equal to 1: divide every term by \\(a\\).\n" +
        "- For \\(x^2 + bx\\), add and subtract \\(\\left(\\dfrac{b}{2}\\right)^2\\), the square of half the coefficient of \\(x\\).\n" +
        "- Then \\(x^2 + bx + \\left(\\dfrac{b}{2}\\right)^2 = \\left(x + \\dfrac{b}{2}\\right)^2\\), and the equation reads \\(\\left(x + \\dfrac{b}{2}\\right)^2 = \\left(\\dfrac{b}{2}\\right)^2 - c\\).\n" +
        "- Take the square root **with both signs**: '\\(x + \\dfrac{b}{2} = \\ldots\\) or \\(x + \\dfrac{b}{2} = -\\ldots\\)'.\n" +
        "- The book's example: \\(x^2 + 10x + 2 = 0\\) gives \\((x + 5)^2 = 23\\), so \\(x = -5 + \\sqrt{23}\\) or \\(x = -5 - \\sqrt{23}\\).",
      formula: {
        label: "Completing the square",
        latex: "x^2 + bx + c = 0 \\;\\Rightarrow\\; \\left(x + \\frac{b}{2}\\right)^2 = \\left(\\frac{b}{2}\\right)^2 - c",
      },
      authoredExample: {
        prompt: "Solve \\(x^2 - 6x - 7 = 0\\) by completing the square.",
        steps: [
          "\\(\\left(\\dfrac{-6}{2}\\right)^2 = 9\\): add and subtract 9.",
          "\\(x^2 - 6x + 9 - 9 - 7 = 0\\)",
          "\\((x - 3)^2 - 16 = 0\\), so \\((x - 3)^2 = 16\\).",
          "\\(x - 3 = 4\\) or \\(x - 3 = -4\\)",
        ],
        answer: "\\(x = 7\\) or \\(x = -1\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(2x^2 + 3x - 2 = 0\\) by completing the square.",
        steps: [
          "Divide by 2: \\(x^2 + \\dfrac{3}{2}x - 1 = 0\\). Half of \\(\\dfrac{3}{2}\\) is \\(\\dfrac{3}{4}\\); its square is \\(\\dfrac{9}{16}\\).",
          "\\(\\left(x + \\dfrac{3}{4}\\right)^2 = \\dfrac{9}{16} + 1 = \\dfrac{25}{16}\\).",
          "\\(x + \\dfrac{3}{4} = \\dfrac{5}{4}\\) or \\(x + \\dfrac{3}{4} = -\\dfrac{5}{4}\\).",
        ],
        answer: "\\(x = \\dfrac{1}{2}\\) or \\(x = -2\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(x^2 + 4x - 1 = 0\\) by completing the square.", answer: "\\((x + 2)^2 = 5\\): \\(x = -2 + \\sqrt{5}\\) or \\(-2 - \\sqrt{5}\\)" },
        { prompt: "Solve \\(y^2 - 10y + 21 = 0\\) by completing the square.", answer: "\\((y - 5)^2 = 4\\): \\(y = 7\\) or 3" },
        { prompt: "What must be added to \\(x^2 + 12x\\) to make it a perfect square?", answer: "\\(\\left(\\dfrac{12}{2}\\right)^2 = 36\\)" },
        { prompt: "Solve \\((3x - 1)^2 = 16\\).", answer: "\\(3x - 1 = 4\\) or \\(-4\\): \\(x = \\dfrac{5}{3}\\) or \\(-1\\)" },
      ],
      pyqExampleId: "e2db8d35-f30c-4677-9ffe-94900858c8bb",
      traps: [
        {
          title: "Taking only the positive square root",
          body: "\\((y + 1)^2 = 25\\) gives \\(y + 1 = 5\\) or \\(y + 1 = -5\\), so \\(y = 4\\) or \\(-6\\). Dropping the negative sign loses a root.",
        },
        {
          title: "Completing the square before dividing by a",
          body: "Divide by the coefficient of the square term first. In \\(9y^2 - 12y + 2 = 0\\) the term to add comes from \\(y^2 - \\dfrac{4}{3}y\\): it is \\(\\left(\\dfrac{2}{3}\\right)^2 = \\dfrac{4}{9}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-formula",
      name: "The formula method",
      intuition:
        "Completing the square on ax² + bx + c = 0 once, with letters, gives a formula that solves every quadratic. Compare, find b² − 4ac, substitute.",
      definition:
        "- Compare the equation with \\(ax^2 + bx + c = 0\\) and write \\(a\\), \\(b\\), \\(c\\) with their signs.\n" +
        "- Find \\(b^2 - 4ac\\) on its own line.\n" +
        "- Write the formula, then substitute: \\(x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\).\n" +
        "- Split \\(\\pm\\) into two values. The book names the roots \\(\\alpha = \\dfrac{-b + \\sqrt{b^2 - 4ac}}{2a}\\) and \\(\\beta = \\dfrac{-b - \\sqrt{b^2 - 4ac}}{2a}\\).\n" +
        "- Clear fractions before comparing: \\(y^2 + \\dfrac{1}{3}y = 2\\) becomes \\(3y^2 + y - 6 = 0\\).\n" +
        "- Marks go to each step: \\(a, b, c\\), the value of \\(b^2 - 4ac\\), the substitution, and the two roots.",
      formula: {
        label: "Formula for solving a quadratic equation",
        latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
      },
      authoredExample: {
        prompt: "Solve \\(2x^2 + 5x - 3 = 0\\) by the formula method.",
        steps: [
          "\\(a = 2\\), \\(b = 5\\), \\(c = -3\\).",
          "\\(b^2 - 4ac = 25 - 4 \\times 2 \\times (-3) = 25 + 24 = 49\\).",
          "\\(x = \\dfrac{-5 \\pm \\sqrt{49}}{2 \\times 2} = \\dfrac{-5 \\pm 7}{4}\\).",
          "\\(x = \\dfrac{2}{4}\\) or \\(x = \\dfrac{-12}{4}\\).",
        ],
        answer: "\\(x = \\dfrac{1}{2}\\) or \\(x = -3\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(4m^2 - 4m - 3 = 0\\) by the formula method.",
        steps: [
          "\\(a = 4\\), \\(b = -4\\), \\(c = -3\\); \\(b^2 - 4ac = 16 + 48 = 64\\).",
          "\\(m = \\dfrac{4 \\pm 8}{8}\\).",
        ],
        answer: "\\(m = \\dfrac{3}{2}\\) or \\(m = -\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(x^2 + 7x + 12 = 0\\) by the formula.", answer: "\\(b^2 - 4ac = 1\\): \\(x = \\dfrac{-7 \\pm 1}{2}\\), so \\(-3\\) or \\(-4\\)" },
        { prompt: "Solve \\(6y^2 - y - 2 = 0\\) by the formula.", answer: "\\(b^2 - 4ac = 49\\): \\(y = \\dfrac{1 \\pm 7}{12}\\), so \\(\\dfrac{2}{3}\\) or \\(-\\dfrac{1}{2}\\)" },
        { prompt: "Solve \\(x^2 - \\dfrac{x}{2} - 3 = 0\\) by the formula.", answer: "\\(2x^2 - x - 6 = 0\\), \\(b^2 - 4ac = 49\\): \\(x = 2\\) or \\(-\\dfrac{3}{2}\\)" },
      ],
      pyqExampleId: "6a52f890-bfef-4631-88cb-bd68c448846e",
      traps: [
        {
          title: "Losing the sign of b",
          body: "When \\(b\\) is negative, \\(-b\\) is positive: for \\(b = -7\\) the formula starts with \\(+7\\).",
        },
        {
          title: "Dividing only part of the top by 2a",
          body: "The whole top, \\(-b \\pm \\sqrt{b^2 - 4ac}\\), is divided by \\(2a\\): \\(\\dfrac{-5 \\pm 7}{4}\\), not \\(-5 \\pm \\dfrac{7}{4}\\).",
        },
        {
          title: "Reading c before rearranging",
          body: "\\(3x^2 + 2x = 1\\) must become \\(3x^2 + 2x - 1 = 0\\) before you read \\(c = -1\\) (board 2018).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-surd-roots",
      name: "Simplifying roots with a square root",
      intuition:
        "When b² − 4ac is not a perfect square, the roots keep a square root. Take out any square factor, then cancel a factor common to every term on top and the bottom.",
      definition:
        "- Write \\(\\sqrt{b^2 - 4ac}\\) in its simplest form: \\(\\sqrt{56} = \\sqrt{4 \\times 14} = 2\\sqrt{14}\\).\n" +
        "- Cancel a factor only if it divides **every** term on top and the bottom: \\(\\dfrac{4 \\pm 2\\sqrt{14}}{10} = \\dfrac{2 \\pm \\sqrt{14}}{5}\\).\n" +
        "- If no square factor comes out, leave the root as it is: \\(\\dfrac{3 \\pm \\sqrt{17}}{2}\\).\n" +
        "- At the end write the two roots separately, one with \\(+\\) and one with \\(-\\).",
      formula: {
        label: "Taking a square factor out of a root",
        latex: "\\sqrt{k^2 m} = k\\sqrt{m}",
      },
      authoredExample: {
        prompt: "Solve \\(x^2 - 6x + 4 = 0\\) by the formula method.",
        steps: [
          "\\(a = 1\\), \\(b = -6\\), \\(c = 4\\); \\(b^2 - 4ac = 36 - 16 = 20\\).",
          "\\(\\sqrt{20} = \\sqrt{4 \\times 5} = 2\\sqrt{5}\\).",
          "\\(x = \\dfrac{6 \\pm 2\\sqrt{5}}{2} = 3 \\pm \\sqrt{5}\\).",
        ],
        answer: "\\(x = 3 + \\sqrt{5}\\) or \\(x = 3 - \\sqrt{5}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(2y^2 + 2y - 1 = 0\\) by the formula method.",
        steps: [
          "\\(b^2 - 4ac = 4 + 8 = 12\\), and \\(\\sqrt{12} = 2\\sqrt{3}\\).",
          "\\(y = \\dfrac{-2 \\pm 2\\sqrt{3}}{4} = \\dfrac{-1 \\pm \\sqrt{3}}{2}\\).",
        ],
        answer: "\\(y = \\dfrac{-1 + \\sqrt{3}}{2}\\) or \\(y = \\dfrac{-1 - \\sqrt{3}}{2}\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(x^2 + 4x + 1 = 0\\) by the formula.", answer: "\\(b^2 - 4ac = 12\\): \\(x = -2 \\pm \\sqrt{3}\\)" },
        { prompt: "Solve \\(m^2 - m - 3 = 0\\) by the formula.", answer: "\\(b^2 - 4ac = 13\\): \\(m = \\dfrac{1 \\pm \\sqrt{13}}{2}\\)" },
        { prompt: "Solve \\(3x^2 - 2x - 2 = 0\\) by the formula.", answer: "\\(b^2 - 4ac = 28\\): \\(x = \\dfrac{2 \\pm 2\\sqrt{7}}{6} = \\dfrac{1 \\pm \\sqrt{7}}{3}\\)" },
      ],
      pyqExampleId: "5926c569-1f3e-43a9-86ae-ab35ff5dd175",
      traps: [
        {
          title: "Cancelling one term only",
          body: "\\(\\dfrac{-8 \\pm 2\\sqrt{3}}{2}\\) is \\(-4 \\pm \\sqrt{3}\\): both terms on top are divided by 2, not just the first.",
        },
        {
          title: "A square root left unsimplified",
          body: "\\(\\sqrt{45} = 3\\sqrt{5}\\), so the roots of \\(5m^2 + 5m - 1 = 0\\) are \\(\\dfrac{-5 \\pm 3\\sqrt{5}}{10}\\) (board 2016). Nothing more cancels: 5, 3 and 10 have no common factor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-formula-cases",
      name: "When b² − 4ac is zero or negative",
      intuition:
        "The formula still works, but the square root tells the story: the root of 0 gives one value twice, and the root of a negative number is not a real number.",
      definition:
        "- If \\(b^2 - 4ac = 0\\): \\(x = \\dfrac{-b \\pm 0}{2a}\\), so both roots equal \\(-\\dfrac{b}{2a}\\). Write both and add 'that is, both the roots are equal'.\n" +
        "- If \\(b^2 - 4ac < 0\\): \\(\\sqrt{b^2 - 4ac}\\) is not a real number, so **the roots of the equation are not real**. That sentence is the full answer.\n" +
        "- The next page turns this into a rule: the value of \\(b^2 - 4ac\\) decides the nature of the roots.",
      formula: {
        label: "Equal roots",
        latex: "b^2 - 4ac = 0 \\;\\Rightarrow\\; x = -\\frac{b}{2a}",
      },
      authoredExample: {
        prompt: "Solve \\(x^2 + 2x + 6 = 0\\) by the formula method.",
        steps: [
          "\\(a = 1\\), \\(b = 2\\), \\(c = 6\\); \\(b^2 - 4ac = 4 - 24 = -20\\).",
          "\\(x = \\dfrac{-2 \\pm \\sqrt{-20}}{2}\\).",
          "\\(\\sqrt{-20}\\) is not a real number.",
        ],
        answer: "The roots of the equation are not real",
      },
      selfCheckExample: {
        prompt: "Solve \\(3m^2 - m + 2 = 0\\) by the formula method.",
        steps: [
          "\\(b^2 - 4ac = 1 - 24 = -23\\).",
          "\\(\\sqrt{-23}\\) is not a real number.",
        ],
        answer: "The roots are not real",
      },
      practiceSet: [
        { prompt: "Solve \\(x^2 - 2\\sqrt{5}x + 5 = 0\\) by the formula.", answer: "\\(b^2 - 4ac = 20 - 20 = 0\\): \\(x = \\sqrt{5}\\) and \\(\\sqrt{5}\\), equal roots" },
        { prompt: "Solve \\(y^2 + y + 1 = 0\\) by the formula.", answer: "\\(b^2 - 4ac = -3\\): the roots are not real" },
        { prompt: "Why does the formula give no real roots for \\(2x^2 + x + 3 = 0\\)?", answer: "\\(b^2 - 4ac = 1 - 24 = -23\\), and the square root of a negative number is not real" },
      ],
      pyqExampleId: "9e525cc4-8cf9-4d51-ac11-d749fe5a87a9",
      traps: [
        {
          title: "Writing only one root",
          body: "When \\(b^2 - 4ac = 0\\), write the root twice and say the roots are equal. One value alone reads as a lost root.",
        },
        {
          title: "Calling roots zero when they are not real",
          body: "\\(\\sqrt{-19}\\) is not a real number, so write 'the roots of the equation are not real' (the book's words). The roots are not 0.",
        },
      ],
    },
  ],
};
