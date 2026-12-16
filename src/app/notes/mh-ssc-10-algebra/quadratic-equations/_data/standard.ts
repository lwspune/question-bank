import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_QE_STANDARD_NOTE: SubtopicNote = {
  subtopicName: "Standard Form of a Quadratic Equation",
  title: "Standard Form of a Quadratic Equation",
  oneLineDefinition:
    "A quadratic equation has one variable, whole-number indices and 2 as the maximum index of the variable; its general form is ax² + bx + c = 0, where a, b, c are real numbers and a ≠ 0.",
  whyItMatters:
    "27 questions, two of them from board papers: the values of a, b and c of an equation (2017) and an MCQ on those values (2019). The rest are the book's exercise items: decide whether an equation is quadratic, and write it in the form ax² + bx + c = 0. The board's MCQ on these skills (2020 and every year from 2022 to 2026) sits on the next page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaqe-identify",
      name: "Deciding whether an equation is quadratic",
      intuition:
        "Open every bracket and clear every fraction first, then look at the highest index of the variable. If it is 2, and the square term has not cancelled, the equation is quadratic.",
      definition:
        "- A **quadratic equation** is an equation in **one variable**, with all indices **whole numbers**, and **2 as the maximum index** of the variable.\n" +
        "- **General form:** \\(ax^2 + bx + c = 0\\), where \\(a, b, c\\) are real numbers and \\(a \\neq 0\\).\n" +
        "- **Open brackets first.** \\((l + 2)(l - 5) = 0\\) becomes \\(l^2 - 3l - 10 = 0\\): one variable, maximum index 2, so it is quadratic.\n" +
        "- **A variable in a denominator:** multiply every term by it, then look at the index again.\n" +
        "- If the square terms **cancel**, what is left is linear: not quadratic.\n" +
        "- If the maximum index is 3, as in \\(m^3 - 5m^2 + 4 = 0\\), it is not quadratic.",
      formula: {
        label: "General form of a quadratic equation",
        latex: "ax^2 + bx + c = 0, \\quad a \\neq 0",
      },
      authoredExample: {
        prompt: "Is \\(x(2x - 3) = 2x^2 + 7\\) a quadratic equation?",
        steps: [
          "Open the bracket: \\(2x^2 - 3x = 2x^2 + 7\\).",
          "Take every term to the left: \\(2x^2 - 2x^2 - 3x - 7 = 0\\), so \\(-3x - 7 = 0\\).",
          "The square terms cancel, so the maximum index of \\(x\\) is 1.",
        ],
        answer: "No: it is a linear equation",
      },
      selfCheckExample: {
        prompt: "Is \\((p - 3)^2 = 4p\\) a quadratic equation?",
        steps: [
          "Expand: \\(p^2 - 6p + 9 = 4p\\).",
          "So \\(p^2 - 10p + 9 = 0\\): one variable \\(p\\), maximum index 2, \\(a = 1 \\neq 0\\).",
        ],
        answer: "Yes, it is a quadratic equation",
      },
      practiceSet: [
        { prompt: "Is \\(y^3 - 4y = y^3 + y^2\\) a quadratic equation?", answer: "Yes: the cubes cancel and \\(y^2 + 4y = 0\\) is left" },
        { prompt: "Is \\(m^2 + \\dfrac{3}{m} = 4\\) a quadratic equation?", answer: "No: multiplying by \\(m\\) gives \\(m^3 - 4m + 3 = 0\\), index 3" },
        { prompt: "Is \\(5x^2 = 0\\) a quadratic equation?", answer: "Yes: \\(a = 5\\), \\(b = 0\\), \\(c = 0\\), and \\(a \\neq 0\\)" },
        { prompt: "Is \\(2n - 7 = n + 1\\) a quadratic equation?", answer: "No: it is linear, \\(n - 8 = 0\\)" },
      ],
      pyqExampleId: "158047a8-edb0-430f-ae7b-72a6385db9b1",
      traps: [
        {
          title: "Judging before simplifying",
          body: "\\(x^2 + 4x = 11 + x^2\\) looks quadratic, but the square terms cancel and \\(4x - 11 = 0\\) is linear. Simplify first, then decide.",
        },
        {
          title: "Missing a hidden cube",
          body: "\\(\\dfrac{5}{x} - 3 = x^2\\) has \\(x\\) in a denominator. Multiplied by \\(x\\) it becomes \\(5 - 3x = x^3\\), so the index is 3 and it is not quadratic.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-general-form",
      name: "Writing the general form and reading a, b, c",
      intuition:
        "Move every term to one side so that the other side is 0, arrange the terms by index, and read a, b and c with their signs.",
      definition:
        "- Bring all terms to the left and arrange them: the square term, then the first-power term, then the number. The equation now reads \\(ax^2 + bx + c = 0\\).\n" +
        "- \\(a\\) is the coefficient of \\(x^2\\), \\(b\\) the coefficient of \\(x\\), and \\(c\\) the constant term, each **with its sign**.\n" +
        "- A **missing term has coefficient 0**: \\(x^2 - 4 = 0\\) is \\(x^2 + 0x - 4 = 0\\), so \\(b = 0\\); in \\(x^2 + 2x = 0\\), \\(c = 0\\).\n" +
        "- The letter of the variable does not matter: \\(y^2 = 2y - 7\\) becomes \\(y^2 - 2y + 7 = 0\\), so \\(a = 1\\), \\(b = -2\\), \\(c = 7\\).",
      formula: {
        label: "Comparing with the general form",
        latex: "ax^2 + bx + c = 0: \\; a = \\text{coefficient of } x^2,\\; b = \\text{coefficient of } x,\\; c = \\text{constant term}",
      },
      authoredExample: {
        prompt: "Write \\(3m(m - 2) = 5 - m\\) in the form \\(am^2 + bm + c = 0\\) and write \\(a, b, c\\).",
        steps: [
          "Open the bracket: \\(3m^2 - 6m = 5 - m\\).",
          "Take every term to the left: \\(3m^2 - 6m + m - 5 = 0\\).",
          "\\(3m^2 - 5m - 5 = 0\\).",
        ],
        answer: "\\(3m^2 - 5m - 5 = 0\\): \\(a = 3\\), \\(b = -5\\), \\(c = -5\\)",
      },
      selfCheckExample: {
        prompt: "Write \\((x + 4)^2 = 3x + 10\\) in the form \\(ax^2 + bx + c = 0\\) and write \\(a, b, c\\).",
        steps: [
          "Expand: \\(x^2 + 8x + 16 = 3x + 10\\).",
          "\\(x^2 + 8x - 3x + 16 - 10 = 0\\), so \\(x^2 + 5x + 6 = 0\\).",
        ],
        answer: "\\(x^2 + 5x + 6 = 0\\): \\(a = 1\\), \\(b = 5\\), \\(c = 6\\)",
      },
      practiceSet: [
        { prompt: "Write \\(4y^2 = 9\\) in the general form and give \\(a, b, c\\).", answer: "\\(4y^2 + 0y - 9 = 0\\): \\(a = 4\\), \\(b = 0\\), \\(c = -9\\)" },
        { prompt: "Give \\(a, b, c\\) for \\(x^2 = 6x\\).", answer: "\\(x^2 - 6x + 0 = 0\\): \\(a = 1\\), \\(b = -6\\), \\(c = 0\\)" },
        { prompt: "Give \\(a, b, c\\) for \\(5x = 3 - 2x^2\\).", answer: "\\(2x^2 + 5x - 3 = 0\\): \\(a = 2\\), \\(b = 5\\), \\(c = -3\\)" },
        { prompt: "Write \\(p(p + 1) = 12\\) in the general form.", answer: "\\(p^2 + p - 12 = 0\\)" },
      ],
      pyqExampleId: "62551dcd-5286-42e2-b965-161d6092e27f",
      traps: [
        {
          title: "Dropping a sign when a term crosses over",
          body: "In \\(4y^2 = 7y - 1\\), moving \\(7y\\) to the left makes it \\(-7y\\): \\(4y^2 - 7y + 1 = 0\\), so \\(b = -7\\), not 7.",
        },
        {
          title: "Taking a missing term as 1",
          body: "A missing term has coefficient 0, not 1: \\(m^2 + 9 = 0\\) is \\(m^2 + 0m + 9 = 0\\), so \\(b = 0\\).",
        },
      ],
    },
  ],
};
