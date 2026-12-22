import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_QE_DISCRIMINANT_NOTE: SubtopicNote = {
  subtopicName: "Nature of Roots and the Discriminant",
  title: "The Discriminant and the Nature of the Roots",
  oneLineDefinition:
    "For ax² + bx + c = 0 the discriminant is b² − 4ac; its sign tells you whether the roots are two distinct real numbers, two equal real numbers, or not real at all.",
  whyItMatters:
    "4 questions. A one-mark discriminant in 2023, and a one-mark nature of roots in 2024 when the discriminant is zero. In 2025 and 2026 the two-mark OR asked for the discriminant and then the nature of the roots.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmqe-find-discriminant",
      name: "Working out b² − 4ac",
      intuition:
        "The discriminant is the part of the quadratic formula under the square root. You can find it without solving the equation, and it already tells you what kind of roots to expect.",
      definition:
        "- Write the equation in standard form and read \\(a\\), \\(b\\), \\(c\\) with their signs.\n" +
        "- Write the formula \\(D = b^2 - 4ac\\) on its own line, then substitute.\n" +
        "- \\(b^2\\) is never negative: \\((-5)^2 = 25\\).\n" +
        "- When \\(a\\) and \\(c\\) have opposite signs, \\(-4ac\\) is positive, so \\(D\\) is surely positive.\n" +
        "- Finish with one sentence on the nature of the roots if the question asks for it.",
      formula: {
        label: "Discriminant",
        latex: "D = b^2 - 4ac",
        symbols: [
          { symbol: "\\(D\\)", meaning: "the discriminant" },
          { symbol: "\\(a, b, c\\)", meaning: "the coefficients of the standard form, with their signs" },
        ],
      },
      authoredExample: {
        prompt: "Find the discriminant of \\(3x^2 - 5x + 4 = 0\\) and write the nature of its roots.",
        steps: [
          "\\(a = 3\\), \\(b = -5\\), \\(c = 4\\).",
          "\\(D = b^2 - 4ac = (-5)^2 - 4 \\times 3 \\times 4 = 25 - 48 = -23\\).",
          "\\(D < 0\\).",
        ],
        answer: "\\(D = -23\\), so the equation has no real roots.",
      },
      selfCheckExample: {
        prompt: "Find the discriminant of \\(x^2 - 6x + 9 = 0\\) and write the nature of its roots.",
        steps: [
          "\\(a = 1\\), \\(b = -6\\), \\(c = 9\\).",
          "\\(D = 36 - 36 = 0\\).",
        ],
        answer: "\\(D = 0\\), so the equation has two equal real roots (both are 3).",
      },
      practiceSet: [
        { prompt: "Find the discriminant of \\(4x^2 + 7x - 2 = 0\\) and write the nature of its roots.", answer: "\\(D = 49 + 32 = 81\\): two distinct real roots" },
        { prompt: "Find the discriminant of \\(5x^2 - 2x + 1 = 0\\) and write the nature of its roots.", answer: "\\(D = 4 - 20 = -16\\): no real roots" },
        { prompt: "Find the discriminant of \\(9x^2 + 12x + 4 = 0\\) and write the nature of its roots.", answer: "\\(D = 144 - 144 = 0\\): two equal real roots" },
      ],
      pyqExampleId: "e95e323e-0a7b-4880-a74a-9b24f1fb88aa",
      traps: [
        {
          title: "Squaring a negative b to a negative",
          body: "\\((-5)^2 = 25\\), not \\(-25\\). Put a negative \\(b\\) in brackets before you square it.",
        },
        {
          title: "Missing the sign change in −4ac",
          body: "When \\(c\\) is negative, \\(-4ac\\) turns positive. For \\(4x^2 + 7x - 2 = 0\\), \\(-4 \\times 4 \\times (-2) = +32\\).",
        },
        {
          title: "Stopping at the number",
          body: "If the question says \"and hence write the nature of the roots\", the number alone earns only part of the marks. End with the sentence: two distinct real roots, two equal real roots, or no real roots.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktmqe-nature-of-roots",
      name: "What the sign of the discriminant tells you",
      intuition:
        "The quadratic formula takes the square root of the discriminant. A positive number has two square roots, zero has only 0, and a negative number has no real square root. That is the whole story of the three cases.",
      definition:
        "- \\(b^2 - 4ac > 0\\): two distinct real roots.\n" +
        "- \\(b^2 - 4ac = 0\\): two equal real roots, each equal to \\(-\\dfrac{b}{2a}\\).\n" +
        "- \\(b^2 - 4ac < 0\\): no real roots.",
      table: {
        columns: ["Value of b² − 4ac", "Nature of the roots", "Why"],
        rows: [
          { cells: ["Positive", "Two distinct real roots", "\\(\\pm\\sqrt{D}\\) gives two different numbers."] },
          {
            cells: ["Zero", "Two equal real roots", "\\(\\sqrt{0} = 0\\), so both roots are \\(-\\dfrac{b}{2a}\\)."],
            noteAmber: "Board 2024 asked this case as a one-mark question.",
          },
          { cells: ["Negative", "No real roots", "No real number has a negative square."] },
        ],
      },
      practiceSet: [
        { prompt: "The discriminant of a quadratic equation is 49. How many real roots does it have, and are they equal?", answer: "Two real roots, and they are distinct (not equal)." },
        { prompt: "Find the positive value of \\(k\\) for which \\(x^2 + kx + 16 = 0\\) has two equal real roots.", answer: "\\(k^2 - 64 = 0\\), so \\(k = 8\\)" },
      ],
      pyqExampleId: "21637b95-6bdf-4f3a-87e8-62f1f4722ad9",
      traps: [
        {
          title: "Equal roots are still real",
          body: "When the discriminant is 0, the equation has two equal real roots. Writing \"no roots\" or \"no real roots\" for this case is wrong.",
        },
        {
          title: "No real roots does not mean the roots are 0",
          body: "A negative discriminant means no real number satisfies the equation. It does not mean the roots are zero.",
        },
      ],
    },
  ],
};
