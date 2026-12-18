import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_QE_DISCRIMINANT_NOTE: SubtopicNote = {
  subtopicName: "Nature of Roots and the Discriminant",
  title: "The Discriminant and the Nature of Roots",
  oneLineDefinition:
    "The discriminant D = b² − 4ac decides the roots without solving: two different real roots if D > 0, two equal roots if D = 0, no real roots if D < 0.",
  whyItMatters:
    "10 questions. Half ask you to work out a discriminant or say what kind of roots an equation has. The other half give equal roots and ask for an unknown, including a written question set in both years.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmqe-discriminant",
      name: "Working out D and reading the roots",
      intuition:
        "In the quadratic formula the roots are (−b ± √D)/2a. A positive D gives two different values, D = 0 makes the ± vanish so both roots are the same, and a negative D has no real square root.",
      definition:
        "- **Discriminant:** \\(D = b^2 - 4ac\\), from the standard form \\(ax^2 + bx + c = 0\\).\n" +
        "- \\(D > 0\\): **two distinct real** roots.\n" +
        "- \\(D = 0\\): **two equal real** roots, each \\(-\\dfrac{b}{2a}\\).\n" +
        "- \\(D < 0\\): **no real** roots.\n" +
        "- A quadratic never has more than two roots.\n" +
        "- The letter of the variable does not matter: \\(at^2 + bt + c = 0\\) has the same D.",
      formula: {
        label: "Discriminant",
        latex: "D = b^2 - 4ac",
      },
      authoredExample: {
        prompt: "Find the nature of the roots of \\(2x^2 - 3x + 5 = 0\\).",
        steps: [
          "\\(a = 2\\), \\(b = -3\\), \\(c = 5\\).",
          "\\(D = 9 - 40 = -31\\).",
          "\\(D < 0\\).",
        ],
        answer: "No real roots",
      },
      practiceSet: [
        { prompt: "Find the discriminant of \\(x^2 - 6x + 9 = 0\\).", answer: "0" },
        { prompt: "What kind of roots has \\(x^2 + x - 6 = 0\\)?", answer: "\\(D = 25 > 0\\): two distinct real roots" },
        { prompt: "Find the discriminant of \\(2x^2 - 2\\sqrt{2}x + 1 = 0\\).", answer: "\\(8 - 8 = 0\\)" },
      ],
      pyqExampleId: "c215462d-51f9-41ea-8d20-d9ec7fff5c92",
      traps: [
        {
          title: "Squaring a negative b",
          body: "For b = −4, b² = 16, not −16. Square the whole of b, sign and surd included: (−4√3)² = 48.",
        },
        {
          title: "Equal roots are still real",
          body: "D = 0 gives real and equal roots. Only D < 0 means no real roots.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmqe-equal-roots",
      name: "An unknown from equal roots",
      intuition:
        "Equal roots happen only when D is exactly 0. So write D using the unknown, set it to 0, and solve that equation.",
      definition:
        "- **Equal roots** means \\(b^2 - 4ac = 0\\).\n" +
        "- **Real roots** means \\(b^2 - 4ac \\geq 0\\); **distinct** real roots means \\(b^2 - 4ac > 0\\).\n" +
        "- Identify a, b and c carefully when they contain the unknown: in \\(x^2 + 2(m - 1)x + (m + 5) = 0\\), \\(b = 2(m - 1)\\).\n" +
        "- Setting D = 0 can itself give a quadratic in the unknown, with two answers.",
      formula: {
        label: "Condition for equal roots",
        latex: "b^2 - 4ac = 0",
      },
      authoredExample: {
        prompt: "Find k if \\(kx^2 - 6x + 1 = 0\\) has equal roots.",
        steps: [
          "\\(a = k\\), \\(b = -6\\), \\(c = 1\\).",
          "\\(D = 36 - 4k = 0\\).",
        ],
        answer: "\\(k = 9\\)",
      },
      practiceSet: [
        { prompt: "Find k if \\(x^2 + kx + 16 = 0\\) has equal roots.", answer: "\\(k = \\pm 8\\)" },
        { prompt: "Find p if \\(px^2 - 4x + 2 = 0\\) has equal roots.", answer: "\\(p = 2\\)" },
        { prompt: "Find k if \\(x^2 + 2(k + 1)x + 9 = 0\\) has equal roots.", answer: "\\((k + 1)^2 = 9\\): \\(k = 2\\) or \\(k = -4\\)" },
      ],
      pyqExampleId: "ac0fb8e2-37e3-4291-a8ea-33203be3c7cc",
      traps: [
        {
          title: "Dropping the factor 2 in b",
          body: "When b = 2(m − 1), b² = 4(m − 1)². Divide the whole equation by 4 only after writing it out in full.",
        },
        {
          title: "Keeping only one value",
          body: "If D = 0 turns into a quadratic in the unknown, both of its roots are answers unless the question rules one out.",
        },
      ],
    },
  ],
};
