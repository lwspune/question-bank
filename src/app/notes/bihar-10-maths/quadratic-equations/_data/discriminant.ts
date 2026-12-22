import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_QE_DISCRIMINANT_NOTE: SubtopicNote = {
  subtopicName: "Nature of Roots and the Discriminant",
  title: "The Discriminant, the Nature of Roots and Equal Roots",
  oneLineDefinition:
    "The discriminant D = b² − 4ac decides the roots without solving: D > 0 gives two distinct real roots, D = 0 two equal real roots, D < 0 no real roots.",
  whyItMatters:
    "11 questions, the biggest page of the chapter, with questions every year from 2024 to 2026. Bihar asks for the value of the discriminant (MCQs in 2025 and 2026, including one where the letters are swapped), the nature of the roots (an MCQ every year, and written answers in 2024 and 2025), and the value of an unknown that makes the roots equal (two MCQs and a written answer, 2024 and 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmqe-value-of-d",
      name: "Working out the discriminant",
      intuition:
        "Inside the square root of the quadratic formula sits \\(b^2 - 4ac\\). Its sign settles what kind of roots the equation has, so it is worked out first and given its own name.",
      definition:
        "- **Discriminant:** \\(D = b^2 - 4ac\\) for \\(ax^2 + bx + c = 0\\).\n" +
        "- Write the equation in the general form before you read \\(a\\), \\(b\\), \\(c\\).\n" +
        "- \\(b^2\\) is never negative: \\((-7)^2 = 49\\).\n" +
        "- When \\(a\\) and \\(c\\) have opposite signs, \\(-4ac\\) is positive, so \\(D\\) is a sum.\n" +
        "- The letters may not be \\(a\\), \\(b\\), \\(c\\) in order. The discriminant is always (number with \\(x\\))² minus 4 times (number with \\(x^2\\)) times (number alone).",
      formula: {
        label: "Discriminant",
        latex: "D = b^2 - 4ac",
      },
      authoredExample: {
        prompt: "Find the discriminant of \\(3x^2 + 5x - 4 = 0\\).",
        steps: [
          "\\(a = 3\\), \\(b = 5\\), \\(c = -4\\).",
          "\\(D = 5^2 - 4(3)(-4)\\).",
          "\\(D = 25 + 48\\).",
        ],
        answer: "\\(D = 73\\)",
      },
      selfCheckExample: {
        prompt: "Find the discriminant of \\(4x^2 - 9x + 5 = 0\\).",
        steps: [
          "\\(a = 4\\), \\(b = -9\\), \\(c = 5\\).",
          "\\(D = 81 - 80\\).",
        ],
        answer: "\\(D = 1\\)",
      },
      practiceSet: [
        { prompt: "Find the discriminant of \\(x^2 - 7x - 8 = 0\\).", answer: "\\(49 + 32 = 81\\)" },
        { prompt: "Find the discriminant of \\(3x^2 - 2 = 5x\\).", answer: "General form \\(3x^2 - 5x - 2 = 0\\), so \\(D = 25 + 24 = 49\\)" },
        { prompt: "Write the discriminant of \\(mx^2 - nx + k = 0\\), \\(m \\neq 0\\).", answer: "\\(n^2 - 4mk\\)" },
      ],
      pyqExampleId: "81eba256-06e5-4c2f-8632-394a6da68f9b",
      traps: [
        {
          title: "A negative square",
          body: "\\((-9)^2 = 81\\), not \\(-81\\). Put a negative \\(b\\) in brackets before squaring it.",
        },
        {
          title: "Losing the plus when c is negative",
          body: "In \\(3x^2 + 5x - 4 = 0\\), \\(-4ac = -4(3)(-4) = +48\\). Two minus signs make a plus.",
        },
        {
          title: "Swapped letters",
          body: "In \\(qx^2 + px + r = 0\\), the number with \\(x\\) is \\(p\\), so \\(D = p^2 - 4qr\\), not \\(q^2 - 4pr\\). Go by position, not by letter.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btmqe-kind-of-roots",
      name: "What the sign of D says about the roots",
      intuition:
        "The roots are \\(\\dfrac{-b \\pm \\sqrt{D}}{2a}\\). A positive \\(D\\) gives two different answers, a zero \\(D\\) gives the same answer twice, and a negative \\(D\\) has no real square root at all.",
      definition:
        "- \\(D > 0\\): **two distinct real roots** (MCQs say \"real and unequal\").\n" +
        "- \\(D = 0\\): **two equal real roots**, each \\(-\\dfrac{b}{2a}\\).\n" +
        "- \\(D < 0\\): **no real roots** (MCQs say \"not real\" or \"non-real\").\n" +
        "- A written answer has three lines: \\(a\\), \\(b\\), \\(c\\); the working of \\(D\\); and the sentence \"Since \\(D\\) ... , the roots are ...\".",
      table: {
        columns: ["Value of D", "Nature of the roots", "How the MCQ words it"],
        rows: [
          {
            cells: ["\\(D > 0\\)", "Two distinct real roots", "Real and unequal"],
            noteAmber: "Bihar asked this in 2025 and 2026 as MCQs, and in 2025 as a written answer.",
            pyqExampleId: "6140e555-912c-4f2e-a380-ac5523fcbece",
          },
          {
            cells: ["\\(D = 0\\)", "Two equal real roots, each \\(-\\dfrac{b}{2a}\\)", "Real and equal"],
            noteAmber: "Bihar 2024 asked a written answer that comes out at D = 0.",
          },
          {
            cells: ["\\(D < 0\\)", "No real roots", "Not real, or non-real"],
            noteAmber: "Bihar 2024 MCQ: the answer was not real.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What is the nature of the roots of \\(4x^2 - 12x + 9 = 0\\)?", answer: "\\(D = 144 - 144 = 0\\): two equal real roots, each \\(\\dfrac{3}{2}\\)" },
        { prompt: "What is the nature of the roots of \\(2x^2 + x + 1 = 0\\)?", answer: "\\(D = 1 - 8 = -7 < 0\\): no real roots" },
        { prompt: "What is the nature of the roots of \\(3x^2 - 7x + 2 = 0\\)?", answer: "\\(D = 49 - 24 = 25 > 0\\): two distinct real roots" },
      ],
      pyqExampleId: "6140e555-912c-4f2e-a380-ac5523fcbece",
      traps: [
        {
          title: "Equal roots called not real",
          body: "\\(D = 0\\) still gives real roots; they are just the same number. Only \\(D < 0\\) means no real roots.",
        },
        {
          title: "Stopping at the number",
          body: "A question that says \"and hence find the nature of the roots\" wants the sentence too. Write \"Since \\(D > 0\\), the roots are real and unequal.\"",
        },
        {
          title: "Picking none of these",
          body: "Every quadratic equation falls into exactly one of the three cases. Work out \\(D\\); one of the first three options will fit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmqe-make-equal",
      name: "Finding an unknown for equal roots",
      intuition:
        "Equal roots happen only when \\(D\\) is exactly 0. Write \\(D\\) with the unknown in it, set it equal to 0, and solve that smaller equation.",
      definition:
        "- **Equal roots (real and equal):** \\(b^2 - 4ac = 0\\).\n" +
        "- The unknown may sit in \\(a\\), in \\(b\\) or in \\(c\\). Copy each one in full with brackets, such as \\(a = k + 2\\).\n" +
        "- If \\(D = 0\\) gives \\(k^2 = \\) a number, write both values, \\(\\pm\\).\n" +
        "- If \\(D = 0\\) gives a quadratic in \\(k\\), solve it by factorising.\n" +
        "- Reject a value of \\(k\\) that makes the \\(x^2\\) coefficient 0, because then the equation is not quadratic.\n" +
        "- **Real roots** (not necessarily equal): \\(b^2 - 4ac \\geq 0\\), which gives a range of values.",
      formula: {
        label: "Condition for equal roots",
        latex: "b^2 - 4ac = 0",
      },
      authoredExample: {
        prompt: "Find \\(k\\) so that \\(x^2 + kx + 16 = 0\\) has equal roots.",
        steps: [
          "\\(a = 1\\), \\(b = k\\), \\(c = 16\\).",
          "Equal roots: \\(k^2 - 4(1)(16) = 0\\).",
          "\\(k^2 = 64\\).",
        ],
        answer: "\\(k = 8\\) or \\(k = -8\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(p\\) so that \\(3x^2 - 5x + p = 0\\) has real and equal roots.",
        steps: [
          "\\(a = 3\\), \\(b = -5\\), \\(c = p\\).",
          "\\(25 - 12p = 0\\).",
        ],
        answer: "\\(p = \\dfrac{25}{12}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(k\\) so that \\((k - 2)x^2 + 4x + 1 = 0\\) has equal roots.", answer: "\\(16 - 4(k - 2) = 0\\), so \\(k = 6\\)" },
        { prompt: "Find \\(k\\) so that \\(x^2 - 2kx + 9 = 0\\) has equal roots.", answer: "\\(4k^2 - 36 = 0\\), so \\(k = \\pm 3\\)" },
        { prompt: "Find the values of \\(k\\) for which \\(x^2 - 4x + k = 0\\) has real roots.", answer: "\\(16 - 4k \\geq 0\\), so \\(k \\leq 4\\)" },
      ],
      pyqExampleId: "82eab52a-d0fb-4154-91bd-3cfa90012127",
      traps: [
        {
          title: "One value instead of two",
          body: "\\(k^2 = 64\\) gives \\(k = 8\\) and \\(k = -8\\). Both make \\(D = 0\\), so write both.",
        },
        {
          title: "Squaring a bracket in b",
          body: "If \\(b = -2(k - 1)\\), then \\(b^2 = 4(k - 1)^2 = 4(k^2 - 2k + 1)\\). Square the 2 as well as the bracket.",
        },
        {
          title: "A value that kills the x² term",
          body: "For \\((k - 2)x^2 + 4x + 1 = 0\\), \\(k = 2\\) would leave a linear equation. Check that your value keeps the \\(x^2\\) coefficient non-zero.",
        },
      ],
    },
  ],
};
