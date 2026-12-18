import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_PL_ELIMINATION_NOTE: SubtopicNote = {
  subtopicName: "Elimination Method",
  title: "The Elimination Method and Word Problems",
  oneLineDefinition:
    "Multiply the equations so one variable has equal coefficients, then add or subtract to remove it.",
  whyItMatters:
    "17 questions, the busiest page of the chapter. Ten are word problems: a fraction that changes, a two-digit number and its reverse, the area of a rectangle, two numbers from their sum and difference. The rest ask you to solve a given pair, some with fractional answers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmpl-elimination",
      name: "Solving by elimination",
      intuition:
        "If both equations hold, so does their sum and their difference. Choose multipliers that make one variable's coefficients match, and adding or subtracting wipes that variable out.",
      definition:
        "- Write both equations as \\(ax + by = c\\).\n" +
        "- Multiply one or both so that the coefficients of one variable become **equal** (or equal and opposite).\n" +
        "- **Subtract** if the coefficients have the same sign, **add** if they have opposite signs.\n" +
        "- Solve for the remaining variable, substitute back, and check in the other equation.\n" +
        "- **Swapped coefficients** (like \\(7x - 8y\\) and \\(8x - 7y\\)): add and subtract the equations to get \\(x + y\\) and \\(x - y\\) first.\n" +
        "- Equations in \\(\\dfrac{1}{x}\\) and \\(\\dfrac{1}{y}\\): add or subtract them as they stand, then invert at the end.",
      formula: {
        label: "Add when signs are opposite, subtract when they match",
        latex: "\\begin{aligned} 2x + 3y &= 13 \\\\ 2x - y &= 1 \\end{aligned} \\;\\Rightarrow\\; 4y = 12",
      },
      authoredExample: {
        prompt: "Solve \\(4x + 3y = 18\\) and \\(5x - 2y = 11\\).",
        steps: [
          "Multiply the first by 2 and the second by 3: \\(8x + 6y = 36\\) and \\(15x - 6y = 33\\).",
          "The y terms are equal and opposite, so add: \\(23x = 69\\), \\(x = 3\\).",
          "From the first: \\(12 + 3y = 18\\), \\(y = 2\\). Check: \\(15 - 4 = 11\\).",
        ],
        answer: "\\(x = 3, y = 2\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(x + y = 9\\) and \\(x - y = 3\\).", answer: "\\(x = 6, y = 3\\)" },
        { prompt: "Solve \\(2x + 5y = 1\\) and \\(3x + 2y = 7\\).", answer: "\\(x = 3, y = -1\\)" },
        { prompt: "Solve \\(9x + 8y = 26\\) and \\(8x + 9y = 25\\).", answer: "\\(x = 2, y = 1\\)" },
      ],
      pyqExampleId: "beb4cbab-dcfb-414e-876c-8eaab94ea160",
      traps: [
        {
          title: "Adding when you should subtract",
          body: "Equal coefficients with the same sign cancel only on subtraction. Look at the signs of the matched terms before choosing.",
        },
        {
          title: "Multiplying one side only",
          body: "Multiply every term, the right side included. Forgetting the constant changes the equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmpl-word-problems",
      name: "Word problems: two sentences, two equations",
      intuition:
        "Each fact in the question becomes one equation. Once you have named the unknowns and written both equations, the rest is the same elimination as any other pair.",
      definition:
        "- **Name the unknowns** clearly: the fraction is \\(\\dfrac{x}{y}\\); the digits are \\(x\\) (tens) and \\(y\\) (units); the sides are \\(x\\) and \\(y\\).\n" +
        "- **Fraction:** \"add 1 to both, it becomes \\(\\dfrac{4}{5}\\)\" gives \\(\\dfrac{x + 1}{y + 1} = \\dfrac{4}{5}\\); cross-multiply to a linear equation.\n" +
        "- **Digits:** sum of the number and its reverse is \\(11(x + y)\\). \"Digits differ by 5\" gives **two cases**, \\(x - y = 5\\) or \\(y - x = 5\\), so two numbers.\n" +
        "- **Rectangle:** new area \\((x + 2)(y - 2) = xy - 28\\); the \\(xy\\) terms cancel and leave a linear equation.\n" +
        "- **Check** the answer against the words, not just the equations.",
      formula: {
        label: "Number with digits x and y, and its reverse",
        latex: "10x + y, \\qquad 10y + x",
      },
      authoredExample: {
        prompt: "The sum of a two-digit number and the number with its digits reversed is 132. The digits differ by 2. Find the number.",
        steps: [
          "\\(11(x + y) = 132\\), so \\(x + y = 12\\).",
          "Case 1: \\(x - y = 2\\). Adding, \\(2x = 14\\): \\(x = 7, y = 5\\), number 75.",
          "Case 2: \\(y - x = 2\\): \\(y = 7, x = 5\\), number 57.",
          "Check: \\(75 + 57 = 132\\).",
        ],
        answer: "75 or 57 (two numbers)",
      },
      selfCheckExample: {
        prompt: "A fraction becomes \\(\\dfrac{2}{3}\\) when 1 is added to its numerator, and \\(\\dfrac{1}{2}\\) when 1 is subtracted from its numerator. Find the fraction.",
        steps: [
          "\\(\\dfrac{x + 1}{y} = \\dfrac{2}{3}\\) gives \\(3x - 2y = -3\\); \\(\\dfrac{x - 1}{y} = \\dfrac{1}{2}\\) gives \\(2x - y = 2\\).",
          "Double the second, \\(4x - 2y = 4\\), and subtract the first: \\(x = 7\\), then \\(y = 12\\).",
          "Check: \\(\\dfrac{8}{12} = \\dfrac{2}{3}\\), \\(\\dfrac{6}{12} = \\dfrac{1}{2}\\).",
        ],
        answer: "\\(\\dfrac{7}{12}\\)",
      },
      practiceSet: [
        { prompt: "The sum of two numbers is 12 and their difference is 6. Find them.", answer: "9 and 3" },
        { prompt: "If the length of a rectangle is increased by 1 m and the breadth decreased by 1 m, the area falls by 5 m²; if the length is decreased by 1 m and the breadth increased by 2 m, the area rises by 10 m². Find the length and breadth.", answer: "Length 8 m, breadth 4 m" },
        { prompt: "A fraction becomes \\(\\dfrac{2}{3}\\) when 2 is added to both numerator and denominator, and \\(\\dfrac{1}{2}\\) when 1 is subtracted from both. Find it.", answer: "\\(\\dfrac{4}{7}\\)" },
      ],
      pyqExampleId: "b49b9b40-f04f-4b16-a84c-8baeb25560d3",
      traps: [
        {
          title: "Only one case for the digits",
          body: "\"Differ by 4\" does not say which digit is larger. Solve both cases; the question often asks how many such numbers there are.",
        },
        {
          title: "Changing only the numerator",
          body: "Read whether the change is to the numerator, the denominator or both. Adding 1 to both gives (x + 1)/(y + 1), not (x + 1)/y.",
        },
      ],
    },
  ],
};
