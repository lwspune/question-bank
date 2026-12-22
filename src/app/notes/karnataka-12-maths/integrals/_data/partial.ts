import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IN_PARTIAL_NOTE: SubtopicNote = {
  subtopicName: "Integration by Partial Fractions",
  title: "Integration by Partial Fractions",
  oneLineDefinition:
    "Split a fraction with two linear factors below into A over one factor plus B over the other, find A and B by putting in the zeros, and integrate each part to a log.",
  whyItMatters:
    "4 questions, one in every paper, each a fraction over two different linear factors: 2 marks in 2024 and 3 marks in 2025 and both 2026 papers. Three had x on top (x/((x + 1)(x + 2)) in 2024, 2x/(x² + 3x + 2) in 2025 and x/((x − 1)(x − 2)) in April 2026); March 2026 had 1 on top.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamin-pfsetup",
      name: "Setting up A and B for two linear factors",
      intuition:
        "A fraction over (x − a)(x − b) is the sum of two simpler fractions, one over each factor. Clear the denominators, then put x equal to each zero in turn: one unknown vanishes each time, and the other drops out at once.",
      definition:
        "- The fraction must be proper (degree of the top below the degree of the bottom). If not, divide first.\n" +
        "- Factorise the denominator, then write \\(\\dfrac{px + q}{(x - a)(x - b)} = \\dfrac{A}{x - a} + \\dfrac{B}{x - b}\\), with \\(a \\neq b\\).\n" +
        "- Multiply through: \\(px + q = A(x - b) + B(x - a)\\). Put \\(x = a\\) to find A and \\(x = b\\) to find B.\n" +
        "- Then \\(\\int \\left(\\dfrac{A}{x - a} + \\dfrac{B}{x - b}\\right)dx = A\\log|x - a| + B\\log|x - b| + C\\).\n" +
        "- A 3-mark answer shows the split, the values of A and B, and the integral; combining the logs is optional.",
      formula: {
        label: "Two distinct linear factors",
        latex: "\\frac{px + q}{(x - a)(x - b)} = \\frac{A}{x - a} + \\frac{B}{x - b}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{(x - 3)(x + 5)}\\).",
        steps: [
          "\\(\\dfrac{1}{(x - 3)(x + 5)} = \\dfrac{A}{x - 3} + \\dfrac{B}{x + 5}\\), so \\(1 = A(x + 5) + B(x - 3)\\).",
          "\\(x = 3\\): \\(1 = 8A\\), \\(A = \\dfrac{1}{8}\\). \\(x = -5\\): \\(1 = -8B\\), \\(B = -\\dfrac{1}{8}\\).",
          "\\(\\int \\left(\\dfrac{1/8}{x - 3} - \\dfrac{1/8}{x + 5}\\right)dx = \\dfrac{1}{8}\\log|x - 3| - \\dfrac{1}{8}\\log|x + 5| + C\\).",
        ],
        answer: "\\(\\dfrac{1}{8}\\log\\left|\\dfrac{x - 3}{x + 5}\\right| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{5}{x^2 + x - 6}\\,dx\\).",
        steps: [
          "\\(x^2 + x - 6 = (x + 3)(x - 2)\\), and \\(5 = A(x - 2) + B(x + 3)\\) gives \\(A = -1\\), \\(B = 1\\).",
        ],
        answer: "\\(\\log\\left|\\dfrac{x - 2}{x + 3}\\right| + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{dx}{x^2 - 5x + 4}\\).",
          answer: "\\(\\dfrac{1}{3}\\log\\left|\\dfrac{x - 4}{x - 1}\\right| + C\\)",
        },
        { prompt: "Find \\(\\int \\dfrac{2}{x(x + 2)}\\,dx\\).", answer: "\\(\\log\\left|\\dfrac{x}{x + 2}\\right| + C\\)" },
      ],
      pyqExampleId: "97c600d4-3de1-4509-984a-416086914177",
      traps: [
        {
          title: "Not factorising the denominator first",
          body: "\\(x^2 - 5x + 4\\) must become \\((x - 1)(x - 4)\\) before the split. The zeros you put in are the zeros of the factors, so they come from the factorised form.",
        },
        {
          title: "A fraction for A is still a right answer",
          body: "A and B need not be whole numbers. \\(A = \\dfrac{1}{8}\\) is fine; rounding it, or forcing the split to give integers, changes the integral.",
        },
        {
          title: "Combining the logs the wrong way",
          body: "\\(\\log|x - 4| - \\log|x - 1| = \\log\\left|\\dfrac{x - 4}{x - 1}\\right|\\): the term with the plus sign goes on top. Leaving the two logs separate is safer than combining them wrongly.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamin-pfnumer",
      name: "x on the top, and improper fractions",
      intuition:
        "An x in the numerator changes nothing in the method; it only changes the numbers you get when you put in the zeros. If the top has the same degree as the bottom, divide first: a whole-number part comes out, and the leftover is a proper fraction.",
      definition:
        "- For \\(\\dfrac{x}{(x - a)(x - b)}\\), \\(x = A(x - b) + B(x - a)\\): put \\(x = a\\) and \\(x = b\\) as before, and the left side becomes a or b, not 1.\n" +
        "- If a quadratic is given unfactorised, such as \\(x^2 + 3x + 2\\), factorise it as \\((x + 1)(x + 2)\\) first.\n" +
        "- If the top is \\(x^2\\) over a quadratic, divide: \\(\\dfrac{x^2}{x^2 + px + q} = 1 - \\dfrac{px + q}{x^2 + px + q}\\), then split the proper fraction.\n" +
        "- Check A and B by putting a third value, such as \\(x = 0\\), into the identity.",
      formula: {
        label: "x over two linear factors",
        latex: "\\frac{x}{(x - a)(x - b)} = \\frac{A}{x - a} + \\frac{B}{x - b}, \\qquad A = \\frac{a}{a - b},\\; B = \\frac{b}{b - a}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{4x - 2}{(x + 1)(x - 3)}\\,dx\\).",
        steps: [
          "\\(4x - 2 = A(x - 3) + B(x + 1)\\).",
          "\\(x = -1\\): \\(-6 = -4A\\), \\(A = \\dfrac{3}{2}\\). \\(x = 3\\): \\(10 = 4B\\), \\(B = \\dfrac{5}{2}\\).",
          "Check at \\(x = 0\\): \\(\\dfrac{3}{2}(-3) + \\dfrac{5}{2}(1) = -2\\), which matches \\(4(0) - 2\\).",
          "\\(\\int \\left(\\dfrac{3/2}{x + 1} + \\dfrac{5/2}{x - 3}\\right)dx\\).",
        ],
        answer: "\\(\\dfrac{3}{2}\\log|x + 1| + \\dfrac{5}{2}\\log|x - 3| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{x}{x^2 - 9}\\,dx\\) by partial fractions.",
        steps: ["\\(x = A(x + 3) + B(x - 3)\\) gives \\(A = B = \\dfrac{1}{2}\\)."],
        answer: "\\(\\dfrac{1}{2}\\log|x - 3| + \\dfrac{1}{2}\\log|x + 3| + C = \\dfrac{1}{2}\\log|x^2 - 9| + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{x^2}{(x + 2)(x + 3)}\\,dx\\).",
          answer: "\\(x + 4\\log|x + 2| - 9\\log|x + 3| + C\\)",
        },
        {
          prompt: "Find \\(\\int \\dfrac{x + 5}{x^2 + 4x + 3}\\,dx\\).",
          answer: "\\(2\\log|x + 1| - \\log|x + 3| + C\\)",
        },
      ],
      pyqExampleId: "d081b7f9-1db0-43d8-90a1-1f7f23749c39",
      traps: [
        {
          title: "Splitting an improper fraction",
          body: "\\(\\dfrac{x^2}{(x + 2)(x + 3)}\\) has top and bottom of degree 2. Split it as it stands and A and B cannot be found; divide first to take out the 1.",
        },
        {
          title: "A sign slip when putting in the zero",
          body: "Putting \\(x = -1\\) into \\(A(x - 3)\\) gives \\(-4A\\), not \\(4A\\). Write the bracket's value before you solve for A, and check with \\(x = 0\\).",
        },
        {
          title: "The number in front stays in front",
          body: "\\(\\int \\dfrac{5/2}{x - 3}\\,dx = \\dfrac{5}{2}\\log|x - 3|\\). The coefficient multiplies the log; it does not go inside it unless you write \\(\\log|x - 3|^{5/2}\\) on purpose.",
        },
      ],
    },
  ],
};
