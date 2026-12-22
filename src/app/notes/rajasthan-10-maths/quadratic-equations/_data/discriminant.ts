import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_QE_DISCRIMINANT_NOTE: SubtopicNote = {
  subtopicName: "Nature of Roots and the Discriminant",
  title: "The Discriminant: What Kind of Roots, Without Solving",
  oneLineDefinition:
    "The number b² − 4ac, called the discriminant, tells whether ax² + bx + c = 0 has two distinct real roots, two equal real roots or no real roots.",
  whyItMatters:
    "4 questions. Three came in 2023: an MCQ for the discriminant of an equation with surd coefficients, an MCQ for k when the roots are equal, and a 2-mark question on the nature of the roots. The 2026 paper set a fill in the blank on the condition for two equal real roots.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmqe-find-d",
      name: "Working out the discriminant and the nature of roots",
      intuition:
        "In the quadratic formula, b² − 4ac sits under the square root. A positive number has two square roots, zero has one, and a negative number has none among the real numbers. That single number decides the roots before you solve anything.",
      definition:
        "- Write the equation as \\(ax^2 + bx + c = 0\\) and note \\(a\\), \\(b\\), \\(c\\) **with their signs**.\n" +
        "- **Discriminant** \\(D = b^2 - 4ac\\).\n" +
        "- With surds, multiply them first: \\(4 \\times 2\\sqrt{5} \\times \\sqrt{5} = 4 \\times 10 = 40\\).\n" +
        "- Compare \\(D\\) with 0 and finish with a sentence naming the kind of roots.\n" +
        "- When \\(D = 0\\), each root is \\(-\\dfrac{b}{2a}\\).",
      formula: {
        label: "Discriminant",
        latex: "D = b^2 - 4ac",
      },
      authoredExample: {
        prompt: "Find the discriminant of \\(2x^2 - 6x + 5 = 0\\) and state the nature of its roots.",
        steps: [
          "\\(a = 2\\), \\(b = -6\\), \\(c = 5\\).",
          "\\(D = (-6)^2 - 4 \\times 2 \\times 5 = 36 - 40 = -4\\).",
          "\\(D < 0\\), so the equation has no real roots.",
        ],
        answer: "\\(D = -4\\): no real roots",
      },
      selfCheckExample: {
        prompt: "Find the nature of the roots of \\(4x^2 - 20x + 25 = 0\\), and find them if they are real.",
        steps: [
          "\\(D = 400 - 4 \\times 4 \\times 25 = 400 - 400 = 0\\).",
          "So the roots are real and equal, each \\(-\\dfrac{b}{2a} = \\dfrac{20}{8} = \\dfrac{5}{2}\\).",
        ],
        answer: "Two equal real roots, \\(\\dfrac{5}{2}\\) and \\(\\dfrac{5}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the discriminant of \\(\\sqrt{2}x^2 + 7x + 5\\sqrt{2} = 0\\).", answer: "\\(49 - 4 \\times \\sqrt{2} \\times 5\\sqrt{2} = 49 - 40 = 9\\)" },
        { prompt: "State the nature of the roots of \\(5x^2 - 3x - 2 = 0\\).", answer: "\\(D = 9 + 40 = 49 > 0\\): two distinct real roots" },
      ],
      pyqExampleId: "f756ac0f-af78-4704-be38-535773d76ebe",
      traps: [
        {
          title: "A negative c losing its sign",
          body: "When \\(c\\) is negative, \\(-4ac\\) becomes positive: for \\(5x^2 - 3x - 2\\), \\(D = 9 + 40\\), not \\(9 - 40\\).",
        },
        {
          title: "b squared without its sign in brackets",
          body: "For \\(b = -6\\), \\(b^2 = (-6)^2 = 36\\). Writing \\(-6^2 = -36\\) changes the whole answer.",
        },
        {
          title: "The number given without the nature",
          body: "\"Find the nature of the roots\" needs a sentence at the end, such as \"two distinct real roots\". The value of \\(D\\) alone does not answer it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtmqe-cases",
      name: "The three cases, and finding k",
      intuition:
        "The three signs of the discriminant give the three possible answers. Turn the case the question names into a statement about D, such as D = 0 for equal roots, and it becomes a small equation for the unknown k.",
      definition:
        "- \\(b^2 - 4ac > 0\\): **two distinct real roots**.\n" +
        "- \\(b^2 - 4ac = 0\\): **two equal real roots** (also called coincident roots).\n" +
        "- \\(b^2 - 4ac < 0\\): **no real roots**.\n" +
        "- **Real roots** (distinct or equal) means \\(b^2 - 4ac \\geq 0\\).\n" +
        "- To find \\(k\\): write \\(D\\) with \\(k\\) in it, set it to the case asked (\\(= 0\\), \\(> 0\\) or \\(< 0\\)) and solve. A \\(k^2\\) gives **two** values, \\(\\pm\\).",
      table: {
        columns: ["Discriminant b² − 4ac", "Roots of ax² + bx + c = 0", "Example"],
        rows: [
          { cells: ["Greater than 0", "Two distinct real roots", "x² − 5x + 6 = 0: D = 1"] },
          {
            cells: ["Equal to 0", "Two equal real roots, each −b ÷ 2a", "x² − 6x + 9 = 0: D = 0, roots 3 and 3"],
            noteAmber: "Board 2026 asked this condition as a fill in the blank, and 2023 asked for k when the roots are equal.",
          },
          { cells: ["Less than 0", "No real roots", "x² + x + 1 = 0: D = −3"] },
        ],
      },
      selfCheckExample: {
        prompt: "Find \\(k\\) so that \\(4x^2 + kx + 9 = 0\\) has two equal roots.",
        steps: [
          "Equal roots: \\(k^2 - 4 \\times 4 \\times 9 = 0\\), so \\(k^2 = 144\\).",
          "\\(k = 12\\) or \\(k = -12\\).",
        ],
        answer: "\\(k = \\pm 12\\)",
      },
      practiceSet: [
        { prompt: "Find \\(k\\) if \\(kx^2 + 6x + 1 = 0\\) has two equal roots.", answer: "\\(36 - 4k = 0\\), so \\(k = 9\\)" },
        { prompt: "For which values of \\(k\\) does \\(x^2 + 4x + k = 0\\) have no real roots?", answer: "\\(16 - 4k < 0\\), so \\(k > 4\\)" },
      ],
      pyqExampleId: "48d679f8-3819-47d2-afe7-ec35b6061299",
      traps: [
        {
          title: "Only one value of k",
          body: "\\(k^2 = 144\\) gives \\(k = 12\\) and \\(k = -12\\). An MCQ lists the answer as \\(\\pm 12\\); choosing a single sign loses it.",
        },
        {
          title: "Equal roots confused with no roots",
          body: "\\(D = 0\\) still gives real roots, both the same. Only a negative discriminant means no real roots.",
        },
        {
          title: "\"Real roots\" read as distinct roots",
          body: "Real roots include the equal case, so the condition is \\(b^2 - 4ac \\geq 0\\), with the equals sign kept.",
        },
      ],
    },
  ],
};
