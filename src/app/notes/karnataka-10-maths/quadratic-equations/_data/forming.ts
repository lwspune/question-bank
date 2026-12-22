import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_QE_FORMING_NOTE: SubtopicNote = {
  subtopicName: "Identifying and Forming Quadratic Equations",
  title: "Spotting a Quadratic Equation and Writing It in Standard Form",
  oneLineDefinition:
    "A quadratic equation in x can be written as ax² + bx + c = 0, where a, b and c are real numbers and a is not 0.",
  whyItMatters:
    "3 questions, all of one mark. In 2023 you had to rewrite an equation with a bracket in standard form. The 2025 and 2026 MCQs gave four choices and asked which one is a quadratic equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmqe-standard-form",
      name: "Getting an equation into standard form",
      intuition:
        "An equation is easiest to read when every term sits on the left and 0 sits on the right. Then the x squared term, the x term and the number line up, and you can read a, b and c straight off.",
      definition:
        "- Open every bracket and clear any fraction first.\n" +
        "- Move every term to the left side, so the right side is 0. A term changes its sign when it crosses the = sign.\n" +
        "- Write the terms in falling powers: the \\(x^2\\) term, then the \\(x\\) term, then the number.\n" +
        "- Read \\(a\\), \\(b\\) and \\(c\\) together with their signs. \\(a\\) must not be 0, but \\(b\\) or \\(c\\) may be 0.\n" +
        "- If the \\(x^2\\) term comes out negative, you may multiply every term by \\(-1\\). The roots stay the same.",
      formula: {
        label: "Standard form of a quadratic equation",
        latex: "ax^2 + bx + c = 0, \\quad a \\neq 0",
        symbols: [
          { symbol: "\\(a\\)", meaning: "the number in front of x squared, never 0" },
          { symbol: "\\(b\\)", meaning: "the number in front of x, with its sign" },
          { symbol: "\\(c\\)", meaning: "the term with no x, with its sign" },
        ],
      },
      authoredExample: {
        prompt: "Write \\((x - 3)(x + 4) = 2x\\) in the standard form of a quadratic equation.",
        steps: [
          "Open the bracket: \\((x - 3)(x + 4) = x^2 + 4x - 3x - 12 = x^2 + x - 12\\).",
          "So \\(x^2 + x - 12 = 2x\\).",
          "Move \\(2x\\) to the left: \\(x^2 + x - 2x - 12 = 0\\).",
        ],
        answer: "\\(x^2 - x - 12 = 0\\), with \\(a = 1\\), \\(b = -1\\), \\(c = -12\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(3x^2 = 5 - 2x(x - 1)\\) in standard form and name \\(a\\), \\(b\\) and \\(c\\).",
        steps: [
          "Open the bracket: \\(3x^2 = 5 - 2x^2 + 2x\\).",
          "Move every term to the left: \\(3x^2 + 2x^2 - 2x - 5 = 0\\).",
          "Collect like terms: \\(5x^2 - 2x - 5 = 0\\).",
        ],
        answer: "\\(5x^2 - 2x - 5 = 0\\), so \\(a = 5\\), \\(b = -2\\), \\(c = -5\\)",
      },
      practiceSet: [
        { prompt: "Write \\((2x + 1)^2 = x + 6\\) in standard form.", answer: "\\(4x^2 + 3x - 5 = 0\\)" },
        { prompt: "Write \\(\\dfrac{x^2}{2} - 3 = x\\) in standard form with whole-number coefficients.", answer: "\\(x^2 - 2x - 6 = 0\\)" },
        { prompt: "Name \\(a\\), \\(b\\) and \\(c\\) in \\(7 - 4x^2 + x = 0\\).", answer: "Rearranged, \\(-4x^2 + x + 7 = 0\\): \\(a = -4\\), \\(b = 1\\), \\(c = 7\\)" },
      ],
      pyqExampleId: "6049c9e5-5aaa-4bfb-8ab6-626ddb4ea4cf",
      traps: [
        {
          title: "A term left on the right side",
          body: "Standard form needs 0 on one side. \\(x^2 + x - 12 = 2x\\) is not yet in standard form; move \\(2x\\) across first and collect the \\(x\\) terms.",
        },
        {
          title: "Reading b or c without its sign",
          body: "In \\(x^2 - x - 12 = 0\\), \\(b = -1\\) and \\(c = -12\\). Writing \\(b = 1\\) here gives wrong roots later in the formula and the discriminant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktmqe-which-is-quadratic",
      name: "Which equation is quadratic",
      intuition:
        "The MCQ gives four look-alikes and only one is a quadratic equation. Simplify each one and ask two things: is there an = sign, and is the highest power of x exactly 2?",
      definition:
        "- After you simplify both sides, the highest power of \\(x\\) must be exactly 2.\n" +
        "- Every power of \\(x\\) must be a whole number. A term like \\(x^{-1}\\) or \\(\\sqrt{x}\\) rules it out.\n" +
        "- It must be an equation with an = sign. An expression such as \\(x^2 + 4x\\), or a polynomial \\(p(x)\\), is not an equation.\n" +
        "- Simplify before you judge: an \\(x^2\\) on both sides can cancel and leave a linear equation.",
      table: {
        columns: ["Given", "Quadratic equation?", "Reason"],
        rows: [
          { cells: ["\\(4x^2 - 9 = 0\\)", "Yes", "Highest power is 2. Here \\(b = 0\\), which is allowed."] },
          { cells: ["\\(5x - 1 = 0\\)", "No", "Highest power is 1, so it is linear."] },
          {
            cells: ["\\(x^3 - x^2 + 2 = 0\\)", "No", "Highest power is 3, so it is cubic."],
            noteAmber: "Board 2025 and 2026 both put a cubic among the wrong choices.",
          },
          { cells: ["\\(x^2 + 4x\\)", "No", "No = sign, so it is an expression, not an equation."] },
          { cells: ["\\(\\sqrt{x} + x^2 = 1\\)", "No", "\\(\\sqrt{x}\\) is not a whole-number power of \\(x\\)."] },
          { cells: ["\\((x + 1)^2 = x^2 + 3\\)", "No", "The \\(x^2\\) terms cancel and leave \\(2x - 2 = 0\\), a linear equation."] },
        ],
      },
      practiceSet: [
        { prompt: "Is \\(x(x + 3) = x^2 - 5\\) a quadratic equation? Give a reason.", answer: "No. The \\(x^2\\) terms cancel and leave \\(3x + 5 = 0\\), which is linear." },
        { prompt: "Is \\(2x^2 = 8\\) a quadratic equation? Give a reason.", answer: "Yes. It is \\(2x^2 - 8 = 0\\), with \\(a = 2\\), \\(b = 0\\), \\(c = -8\\)." },
      ],
      pyqExampleId: "9ec055df-5e6e-419c-b0ba-e374e489015b",
      traps: [
        {
          title: "A polynomial is not an equation",
          body: "\\(p(x) = x^2 + 4x\\) only names a polynomial. A quadratic equation sets a quadratic polynomial equal to 0, as in \\(x^2 + 4x = 0\\).",
        },
        {
          title: "A negative power hiding in the choice",
          body: "\\(x^{-1}\\) means \\(\\dfrac{1}{x}\\). An equation with a negative power of \\(x\\) is not a quadratic equation as written, even if an \\(x^2\\) or a 2 appears in it.",
        },
      ],
    },
  ],
};
