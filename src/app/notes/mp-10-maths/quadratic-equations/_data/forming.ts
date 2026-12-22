import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_QE_FORMING_NOTE: SubtopicNote = {
  subtopicName: "Identifying and Forming Quadratic Equations",
  title: "Standard Form, and Telling a Quadratic Equation Apart",
  oneLineDefinition:
    "A quadratic equation in x can be brought to the standard form ax² + bx + c = 0, where a, b, c are real numbers and a is not 0.",
  whyItMatters:
    "4 questions, all short. The standard form was asked in 2023 as an MCQ and in 2025 as a one-sentence answer. A written question asking whether a given equation is quadratic was set in 2023 and again, word for word, in 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmqe-standard-form",
      name: "The standard form and its condition",
      intuition:
        "An equation is quadratic when the highest power of the unknown is 2. The standard form simply puts every term on the left side, from the highest power down, with 0 on the right.",
      definition:
        "- **Standard form:** \\(ax^2 + bx + c = 0\\), where \\(a, b, c\\) are real numbers and \\(a \\neq 0\\).\n" +
        "- \\(a\\) is the coefficient of \\(x^2\\), \\(b\\) is the coefficient of \\(x\\) and \\(c\\) is the constant term.\n" +
        "- If \\(a = 0\\) the \\(x^2\\) term vanishes and the equation becomes linear. That is why \\(a \\neq 0\\) belongs in the answer.\n" +
        "- \\(ax^2 + bx + c\\) alone is a quadratic polynomial. It becomes an equation only when it is set equal to 0.\n" +
        "- A real number \\(\\alpha\\) is a **root** if putting \\(x = \\alpha\\) makes the left side 0. A quadratic equation has at most two roots.",
      formula: {
        label: "Standard form of a quadratic equation",
        latex: "ax^2 + bx + c = 0, \\quad a \\neq 0",
        symbols: [
          { symbol: "\\(a\\)", meaning: "coefficient of x squared, never 0" },
          { symbol: "\\(b\\)", meaning: "coefficient of x" },
          { symbol: "\\(c\\)", meaning: "constant term" },
        ],
      },
      authoredExample: {
        prompt: "Write \\(5 - 3x^2 = 2x\\) in standard form and name \\(a\\), \\(b\\) and \\(c\\).",
        steps: [
          "Bring every term to the left: \\(5 - 3x^2 - 2x = 0\\).",
          "Arrange from the highest power down: \\(-3x^2 - 2x + 5 = 0\\).",
          "Multiply both sides by \\(-1\\) to make the first term positive: \\(3x^2 + 2x - 5 = 0\\).",
        ],
        answer: "\\(3x^2 + 2x - 5 = 0\\), so \\(a = 3\\), \\(b = 2\\), \\(c = -5\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(x = -2\\) a root of \\(2x^2 + 3x - 2 = 0\\)?",
        steps: [
          "Put \\(x = -2\\): \\(2(-2)^2 + 3(-2) - 2\\).",
          "\\(= 8 - 6 - 2 = 0\\).",
        ],
        answer: "Yes, the left side becomes 0, so \\(-2\\) is a root",
      },
      practiceSet: [
        { prompt: "Name \\(a\\), \\(b\\) and \\(c\\) in \\(4x^2 - 7 = 0\\).", answer: "\\(a = 4\\), \\(b = 0\\), \\(c = -7\\)" },
        { prompt: "Write \\(x(3x - 2) = 8\\) in standard form.", answer: "\\(3x^2 - 2x - 8 = 0\\)" },
        { prompt: "If \\(x = 3\\) is a root of \\(x^2 + kx - 12 = 0\\), find \\(k\\).", answer: "\\(9 + 3k - 12 = 0\\), so \\(k = 1\\)" },
      ],
      pyqExampleId: "4bfeeb0e-711e-41a8-9a9b-244f2113fcc0",
      traps: [
        {
          title: "Leaving out a ≠ 0",
          body: "The standard form is \\(ax^2 + bx + c = 0\\) together with the condition \\(a \\neq 0\\). Without the condition, the answer is not complete.",
        },
        {
          title: "Picking the expression instead of the equation",
          body: "An MCQ may offer \\(ax^2 + bx + c\\) without \"= 0\". That is a polynomial, not an equation. Choose the option that ends in \\(= 0\\).",
        },
        {
          title: "The square on the wrong letter",
          body: "In \\(a^2x + bx + c = 0\\) the square sits on \\(a\\), so \\(x\\) has power 1 and the equation is linear. The square must be on \\(x\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmqe-check-quadratic",
      name: "Checking whether an equation is quadratic",
      intuition:
        "An equation can look quadratic and turn out linear, or the other way round. You can only tell after opening every bracket and bringing all the terms to one side.",
      definition:
        "- Open every bracket on both sides.\n" +
        "- Bring all the terms to the left side so that the right side is 0, and collect like terms.\n" +
        "- Arrange the terms from the highest power of \\(x\\) down.\n" +
        "- If the highest power left is 2, it **is** a quadratic equation. If the \\(x^2\\) terms cancel, it is **not**.\n" +
        "- End with a sentence: \"It is of the form \\(ax^2 + bx + c = 0\\) with \\(a \\neq 0\\), so it is a quadratic equation.\"",
      formula: {
        label: "The test",
        latex: "\\text{after simplifying: } ax^2 + bx + c = 0 \\text{ with } a \\neq 0",
      },
      authoredExample: {
        prompt: "Check whether \\((x - 3)^2 + 1 = 2x - 5\\) is a quadratic equation.",
        steps: [
          "Left side: \\((x - 3)^2 + 1 = x^2 - 6x + 9 + 1 = x^2 - 6x + 10\\).",
          "So \\(x^2 - 6x + 10 = 2x - 5\\).",
          "Bring every term to the left: \\(x^2 - 8x + 15 = 0\\).",
          "This is of the form \\(ax^2 + bx + c = 0\\) with \\(a = 1 \\neq 0\\).",
        ],
        answer: "Yes, it is a quadratic equation",
      },
      selfCheckExample: {
        prompt: "Check whether \\((x + 4)^2 = x^2 + 3x\\) is a quadratic equation.",
        steps: [
          "Left side: \\(x^2 + 8x + 16\\).",
          "\\(x^2 + 8x + 16 = x^2 + 3x\\) gives \\(5x + 16 = 0\\).",
          "The \\(x^2\\) terms cancel, so the highest power left is 1.",
        ],
        answer: "No, it is a linear equation",
      },
      practiceSet: [
        { prompt: "Is \\(x^3 - 2x^2 = x^3 + 5\\) a quadratic equation?", answer: "Yes: it becomes \\(2x^2 + 5 = 0\\)" },
        { prompt: "Is \\((2x - 1)(x + 2) = 2x^2 + 1\\) a quadratic equation?", answer: "No: it becomes \\(3x - 3 = 0\\)" },
        { prompt: "Is \\(x(x + 5) = 2(x - 1)\\) a quadratic equation?", answer: "Yes: it becomes \\(x^2 + 3x + 2 = 0\\)" },
      ],
      pyqExampleId: "61f2cff7-96fc-48de-870f-003b565cd5dc",
      traps: [
        {
          title: "Judging by the cube",
          body: "An equation with \\(x^3\\) on both sides can still be quadratic, because the cubes may cancel. Decide only from the simplified form.",
        },
        {
          title: "A minus sign outside a bracket",
          body: "\\(-3(4 - x)\\) opens to \\(-12 + 3x\\), not \\(-12 - 3x\\). Multiply the minus into both terms of the bracket.",
        },
        {
          title: "No conclusion written",
          body: "Getting the simplified equation is not the end. State that it has the form \\(ax^2 + bx + c = 0\\) with \\(a \\neq 0\\), and say yes or no.",
        },
      ],
    },
  ],
};
