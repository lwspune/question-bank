import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_QE_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Nature of Roots (Discriminant)",
  title: "The Discriminant and the Nature of Roots",
  oneLineDefinition:
    "The discriminant Δ = b² − 4ac decides the roots without solving the equation: real and unequal if Δ > 0, real and equal if Δ = 0, and not real if Δ < 0.",
  whyItMatters:
    "28 questions, five of them from board papers: the value of Δ (2017), a 2-mark activity on the nature of the roots (2023, 2024), a 4-mark item asking m for real and equal roots (2025), and one equation for each sign of Δ (2025). The rest are the book's examples and exercises, and the board copies them: x² + 2x − 9 = 0 (2023) is a solved example, m² + 2m + 9 = 0 (2024) is from Practice Set 2.5, and the 2025 item on m is Problem Set 2, Q.8.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssaqe-discriminant",
      name: "The discriminant Δ = b² − 4ac",
      intuition:
        "The number under the square root in the formula decides everything about the roots, so it gets its own name and symbol.",
      definition:
        "- \\(b^2 - 4ac\\) is called the **discriminant** of \\(ax^2 + bx + c = 0\\) and is denoted by the Greek letter \\(\\Delta\\) (Delta).\n" +
        "- **Method:** compare with \\(ax^2 + bx + c = 0\\), write \\(a, b, c\\), then work out \\(\\Delta = b^2 - 4ac\\).\n" +
        "- Put a negative \\(b\\) or \\(c\\) in brackets: \\((-5)^2 = 25\\), and \\(-4 \\times 1 \\times (-7) = +28\\).\n" +
        "- With surds, multiply them out: \\(4 \\times \\sqrt{2} \\times 2\\sqrt{2} = 4 \\times 4 = 16\\).",
      formula: {
        label: "Discriminant",
        latex: "\\Delta = b^2 - 4ac",
      },
      authoredExample: {
        prompt: "Find the value of the discriminant of \\(3x^2 - 4x - 2 = 0\\).",
        steps: [
          "\\(a = 3\\), \\(b = -4\\), \\(c = -2\\).",
          "\\(\\Delta = (-4)^2 - 4 \\times 3 \\times (-2) = 16 + 24\\).",
        ],
        answer: "\\(\\Delta = 40\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\Delta\\) for \\(\\sqrt{3}y^2 - 4y + \\sqrt{3} = 0\\).",
        steps: [
          "\\(a = \\sqrt{3}\\), \\(b = -4\\), \\(c = \\sqrt{3}\\).",
          "\\(\\Delta = 16 - 4 \\times \\sqrt{3} \\times \\sqrt{3} = 16 - 12\\).",
        ],
        answer: "\\(\\Delta = 4\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\Delta\\) for \\(x^2 - 6x + 2 = 0\\).", answer: "\\(36 - 8 = 28\\)" },
        { prompt: "Find \\(\\Delta\\) for \\(4m^2 + m = 0\\).", answer: "\\(1 - 0 = 1\\)" },
        { prompt: "Find \\(\\Delta\\) for \\(2x^2 + 3x + 4 = 0\\).", answer: "\\(9 - 32 = -23\\)" },
      ],
      pyqExampleId: "cd090337-26d3-4895-a50f-b91cd077e860",
      traps: [
        {
          title: "Squaring a negative b",
          body: "\\((-6)^2 = 36\\), not \\(-36\\). Put \\(b\\) in brackets before squaring.",
        },
        {
          title: "A missing constant term",
          body: "In \\(5m^2 - m = 0\\), \\(c = 0\\), so \\(\\Delta = 1 - 0 = 1\\). Do not invent a constant.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-nature",
      name: "Nature of roots from the value of Δ",
      intuition:
        "Δ sits under the square root. Positive gives two different real numbers, zero gives one real number twice, and negative gives no real number at all.",
      definition:
        "- If \\(\\Delta = 0\\), the roots of the quadratic equation are **real and equal**.\n" +
        "- If \\(\\Delta > 0\\), the roots are **real and unequal**.\n" +
        "- If \\(\\Delta < 0\\), the roots are **not real**.\n" +
        "- Write the answer in three lines: the value of \\(\\Delta\\), its sign, and the nature in the book's words.\n" +
        "- **Writing your own example** (board 2025): give an equation and show its \\(\\Delta\\). \\(x^2 - 6x + 9 = 0\\) has \\(\\Delta = 0\\); \\(x^2 - 1 = 0\\) has \\(\\Delta = 4 > 0\\); \\(x^2 + 1 = 0\\) has \\(\\Delta = -4 < 0\\).",
      formula: {
        label: "Nature of roots",
        latex: "\\Delta > 0: \\text{real and unequal}; \\quad \\Delta = 0: \\text{real and equal}; \\quad \\Delta < 0: \\text{not real}",
      },
      authoredExample: {
        prompt: "Determine the nature of the roots of \\(4x^2 - 3x + 1 = 0\\).",
        steps: [
          "\\(a = 4\\), \\(b = -3\\), \\(c = 1\\).",
          "\\(\\Delta = (-3)^2 - 4 \\times 4 \\times 1 = 9 - 16 = -7\\).",
          "\\(\\Delta < 0\\).",
        ],
        answer: "The roots are not real",
      },
      selfCheckExample: {
        prompt: "Determine the nature of the roots of \\(9y^2 - 12y + 4 = 0\\).",
        steps: [
          "\\(\\Delta = 144 - 4 \\times 9 \\times 4 = 144 - 144 = 0\\).",
        ],
        answer: "The roots are real and equal",
      },
      practiceSet: [
        { prompt: "Find the nature of the roots of \\(x^2 - 5x + 3 = 0\\).", answer: "\\(\\Delta = 25 - 12 = 13 > 0\\): real and unequal" },
        { prompt: "Find the nature of the roots of \\(m^2 + m + 3 = 0\\).", answer: "\\(\\Delta = 1 - 12 = -11 < 0\\): not real" },
        { prompt: "For a quadratic equation \\(\\Delta = -5\\). What is the nature of its roots?", answer: "Not real" },
        { prompt: "Write a quadratic equation whose roots are real and unequal, and show its \\(\\Delta\\).", answer: "For example \\(x^2 - 3x + 2 = 0\\): \\(\\Delta = 9 - 8 = 1 > 0\\)" },
      ],
      pyqExampleId: "599e7102-8a2e-48a0-ae25-7d56d6c1a6e5",
      traps: [
        {
          title: "Mixing up equal and unequal",
          body: "\\(\\Delta = 0\\) means real and **equal**; \\(\\Delta > 0\\) means real and **unequal**. Learn them in the book's words.",
        },
        {
          title: "A verdict with no value",
          body: "The nature of the roots without the working of \\(b^2 - 4ac\\) loses most of the marks. Show the substitution, the value and its sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssaqe-equal-roots",
      name: "Finding k when the roots are real and equal",
      intuition:
        "Equal roots means Δ = 0. Write Δ with the unknown in it, set it equal to zero, and solve for the unknown.",
      definition:
        "- Real and equal roots \\(\\Rightarrow b^2 - 4ac = 0\\).\n" +
        "- Write \\(a, b, c\\) in terms of \\(k\\), form \\(b^2 - 4ac = 0\\), and solve it.\n" +
        "- If \\(k\\) is in \\(a\\), reject a value that makes \\(a = 0\\), because then the equation is not quadratic. \\(kx(x - 2) + 6 = 0\\) gives \\(k = 0\\) or 6, and only \\(k = 6\\) works.\n" +
        "- If \\(k\\) is only in \\(b\\), you get \\(k^2\\) equal to a number, and both signs are answers: \\(3y^2 + ky + 12 = 0\\) gives \\(k = 12\\) or \\(k = -12\\).",
      formula: {
        label: "Condition for real and equal roots",
        latex: "b^2 - 4ac = 0",
      },
      authoredExample: {
        prompt: "Find \\(k\\) if the roots of \\(x^2 + kx + 16 = 0\\) are real and equal.",
        steps: [
          "\\(a = 1\\), \\(b = k\\), \\(c = 16\\).",
          "\\(k^2 - 4 \\times 1 \\times 16 = 0\\), so \\(k^2 = 64\\).",
        ],
        answer: "\\(k = 8\\) or \\(k = -8\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(k\\) if \\(kx^2 - 6x + 3 = 0\\) has real and equal roots.",
        steps: [
          "\\(a = k\\), \\(b = -6\\), \\(c = 3\\).",
          "\\(36 - 12k = 0\\), so \\(k = 3\\), which keeps \\(a \\neq 0\\).",
        ],
        answer: "\\(k = 3\\)",
      },
      practiceSet: [
        { prompt: "Find \\(k\\) if \\(4x^2 + kx + 9 = 0\\) has real and equal roots.", answer: "\\(k^2 = 144\\): \\(k = 12\\) or \\(-12\\)" },
        { prompt: "Find \\(p\\) if \\(px^2 + 4x + 1 = 0\\) has real and equal roots.", answer: "\\(16 - 4p = 0\\): \\(p = 4\\)" },
        { prompt: "Find \\(k\\) if \\(kx^2 - 2x + k = 0\\) has real and equal roots.", answer: "\\(4 - 4k^2 = 0\\): \\(k = 1\\) or \\(-1\\)" },
      ],
      pyqExampleId: "3be39b57-46c0-4db2-9bc7-a49702657454",
      traps: [
        {
          title: "Keeping the value that makes a zero",
          body: "If \\(k\\) is part of the coefficient of the square term, reject a value that makes that coefficient 0, and give the reason: the equation would not be quadratic.",
        },
        {
          title: "Dropping the negative value",
          body: "\\(k^2 = 64\\) gives \\(k = 8\\) or \\(k = -8\\). Keep both unless the question rules one out.",
        },
      ],
    },
  ],
};
