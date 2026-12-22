import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_QE_DISCRIMINANT_NOTE: SubtopicNote = {
  subtopicName: "Nature of Roots and the Discriminant",
  title: "The Discriminant and What It Says About the Roots",
  oneLineDefinition:
    "The discriminant D = b² − 4ac tells the kind of roots without solving: two distinct real roots if D > 0, two equal real roots if D = 0, no real roots if D < 0.",
  whyItMatters:
    "8 questions, the most of any page, with at least one every year. The paper asked for the formula of the discriminant (2023 and 2026), the discriminant of one given equation (a written answer in 2023 and an MCQ in 2026), which sign of b² − 4ac gives no real roots or equal roots (2024, 2025 and a 2026 true or false), and an unknown that makes the roots equal (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmqe-find-d",
      name: "Working out the discriminant",
      intuition:
        "In the quadratic formula, everything under the square root is \\(b^2 - 4ac\\). That one number decides whether the roots are real, so it gets its own name: the discriminant.",
      definition:
        "- **Discriminant:** \\(D = b^2 - 4ac\\), read from the standard form \\(ax^2 + bx + c = 0\\).\n" +
        "- Bring the equation to standard form first, then read \\(a\\), \\(b\\) and \\(c\\) with their signs.\n" +
        "- Put brackets round a negative value when you substitute: \\((-5)^2 = 25\\).\n" +
        "- A written answer has three lines: the values of \\(a\\), \\(b\\), \\(c\\); the working of \\(D\\); and what its sign says about the roots.",
      formula: {
        label: "Discriminant",
        latex: "D = b^2 - 4ac",
      },
      authoredExample: {
        prompt: "Find the discriminant of \\(4x^2 - 3x - 1 = 0\\) and say what kind of roots it has.",
        steps: [
          "\\(a = 4\\), \\(b = -3\\), \\(c = -1\\).",
          "\\(D = (-3)^2 - 4 \\times 4 \\times (-1) = 9 + 16 = 25\\).",
          "\\(D > 0\\).",
        ],
        answer: "\\(D = 25\\): two distinct real roots",
      },
      selfCheckExample: {
        prompt: "Find the discriminant of \\(x^2 + 3x + 5 = 0\\).",
        steps: [
          "\\(a = 1\\), \\(b = 3\\), \\(c = 5\\).",
          "\\(D = 9 - 20 = -11\\).",
        ],
        answer: "\\(D = -11\\), so there are no real roots",
      },
      practiceSet: [
        { prompt: "Find the discriminant of \\(5x^2 - 2x - 3 = 0\\).", answer: "\\(4 + 60 = 64\\)" },
        { prompt: "Find the discriminant of \\(x^2 - 10x + 25 = 0\\).", answer: "\\(100 - 100 = 0\\)" },
        { prompt: "Find the discriminant of \\(2x^2 + 6x - 1 = 0\\).", answer: "\\(36 + 8 = 44\\)" },
      ],
      pyqExampleId: "bd24cec0-1e74-4dbb-b2a8-b4638a6c432d",
      traps: [
        {
          title: "Squaring a negative b",
          body: "When \\(b = -5\\), \\(b^2 = 25\\), not \\(-25\\). A square is never negative.",
        },
        {
          title: "Losing the sign of c",
          body: "When \\(c\\) is negative, \\(-4ac\\) becomes positive. In \\(4x^2 - 3x - 1 = 0\\), \\(-4ac = -4 \\times 4 \\times (-1) = +16\\).",
        },
        {
          title: "Reading b and c before standard form",
          body: "In \\(3x^2 = 2x - 5\\), first write \\(3x^2 - 2x + 5 = 0\\). Then \\(b = -2\\) and \\(c = 5\\), not \\(2\\) and \\(-5\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtmqe-nature-roots",
      name: "Reading the nature of the roots",
      intuition:
        "The roots are \\(\\dfrac{-b \\pm \\sqrt{D}}{2a}\\). A positive D gives two different values, D = 0 makes the ± add nothing so both roots are the same, and a negative D has no real square root.",
      definition:
        "- \\(b^2 - 4ac > 0\\): **two distinct real roots**.\n" +
        "- \\(b^2 - 4ac = 0\\): **two equal real roots**, each \\(-\\dfrac{b}{2a}\\).\n" +
        "- \\(b^2 - 4ac < 0\\): **no real roots**, because no real number has a negative square.\n" +
        "- \"Real roots\" without the word distinct means \\(b^2 - 4ac \\geq 0\\).",
      table: {
        columns: ["Discriminant", "Nature of the roots", "The roots"],
        rows: [
          {
            cells: ["\\(b^2 - 4ac > 0\\)", "Two distinct real roots", "\\(\\dfrac{-b + \\sqrt{D}}{2a}\\) and \\(\\dfrac{-b - \\sqrt{D}}{2a}\\)"],
            noteAmber: "Board 2026 true or false: a positive discriminant does NOT mean no real roots.",
          },
          {
            cells: ["\\(b^2 - 4ac = 0\\)", "Two equal real roots", "Both equal to \\(-\\dfrac{b}{2a}\\)"],
            noteAmber: "Board 2025 MCQ asked the condition for real and equal roots.",
          },
          {
            cells: ["\\(b^2 - 4ac < 0\\)", "No real roots", "None: the square root of a negative number is not real"],
            noteAmber: "Board 2024 MCQ asked the condition for no real roots.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What kind of roots does \\(x^2 - 3x + 4 = 0\\) have?", answer: "\\(D = 9 - 16 = -7 < 0\\): no real roots" },
        { prompt: "What kind of roots does \\(9x^2 + 12x + 4 = 0\\) have?", answer: "\\(D = 144 - 144 = 0\\): two equal real roots, each \\(-\\dfrac{2}{3}\\)" },
        { prompt: "True or false: an equation with discriminant 0 has no real roots.", answer: "False: it has two equal real roots" },
      ],
      pyqExampleId: "76828286-bd7c-4b0f-9482-3988d9f84af7",
      traps: [
        {
          title: "Equal roots are still real",
          body: "\\(D = 0\\) gives real roots that are equal. Only \\(D < 0\\) means no real roots.",
        },
        {
          title: "Mixing up greater and less",
          body: "Two distinct real roots need \\(D > 0\\); no real roots need \\(D < 0\\). A true or false part may swap the two signs, so read the inequality twice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmqe-unknown-equal",
      name: "Finding an unknown so the roots are equal",
      intuition:
        "Equal roots happen only when D is exactly 0. So write D using the unknown, set it equal to 0, and solve the small equation that results.",
      definition:
        "- **Equal roots:** \\(b^2 - 4ac = 0\\).\n" +
        "- Read \\(a\\), \\(b\\) and \\(c\\) carefully: the unknown can sit in any of them.\n" +
        "- Setting \\(D = 0\\) often gives \\(k^2 = \\) a number. Then \\(k\\) has **two** values, \\(+\\) and \\(-\\).\n" +
        "- Simplify a surd in the answer: \\(\\sqrt{32} = 4\\sqrt{2}\\).\n" +
        "- **Real roots:** \\(b^2 - 4ac \\geq 0\\), which gives a range of values instead of exact ones.",
      formula: {
        label: "Condition for two equal roots",
        latex: "b^2 - 4ac = 0",
      },
      authoredExample: {
        prompt: "Find \\(k\\) so that \\(2x^2 - 8x + k = 0\\) has two equal roots.",
        steps: [
          "\\(a = 2\\), \\(b = -8\\), \\(c = k\\).",
          "Equal roots: \\((-8)^2 - 4 \\times 2 \\times k = 0\\).",
          "\\(64 - 8k = 0\\).",
        ],
        answer: "\\(k = 8\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(p\\) so that \\(px^2 - 12x + 4 = 0\\) has two equal roots.",
        steps: [
          "\\(a = p\\), \\(b = -12\\), \\(c = 4\\).",
          "\\(144 - 16p = 0\\).",
        ],
        answer: "\\(p = 9\\)",
      },
      practiceSet: [
        { prompt: "Find \\(k\\) so that \\(kx^2 + 6x + 3 = 0\\) has two equal roots.", answer: "\\(36 - 12k = 0\\), so \\(k = 3\\)" },
        { prompt: "Find \\(k\\) so that \\(9x^2 + 3kx + 4 = 0\\) has two equal roots.", answer: "\\(9k^2 = 144\\), so \\(k = \\pm 4\\)" },
        { prompt: "Find the values of \\(k\\) for which \\(x^2 - 5x + k = 0\\) has real roots.", answer: "\\(25 - 4k \\geq 0\\), so \\(k \\leq \\dfrac{25}{4}\\)" },
      ],
      pyqExampleId: "b5711beb-9585-4b3f-98df-bba8410ff88a",
      traps: [
        {
          title: "Keeping only the positive value",
          body: "\\(k^2 = 36\\) gives \\(k = 6\\) and \\(k = -6\\). Both make the roots equal, so write \\(k = \\pm 6\\).",
        },
        {
          title: "Using > 0 for equal roots",
          body: "Equal roots need the discriminant to be exactly 0. \\(b^2 - 4ac > 0\\) gives two distinct roots.",
        },
        {
          title: "Leaving the surd unsimplified",
          body: "\\(k^2 = 32\\) gives \\(k = \\pm\\sqrt{32} = \\pm 4\\sqrt{2}\\). Take the square factor out of the root in the final answer.",
        },
      ],
    },
  ],
};
