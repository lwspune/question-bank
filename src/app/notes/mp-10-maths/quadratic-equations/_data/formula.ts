import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_QE_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Quadratic Formula",
  title: "The Quadratic Formula, and Who Found It",
  oneLineDefinition:
    "The roots of ax² + bx + c = 0 are x = (−b ± √(b² − 4ac)) / 2a, provided b² − 4ac is not negative.",
  whyItMatters:
    "2 questions, both fill-in-the-blank parts of one mark. In 2023 the blank was the name of the formula Sridharacharya derived; in 2024 it was the formula itself.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmqe-formula-roots",
      name: "Roots straight from a, b and c",
      intuition:
        "Some quadratics do not split into neat factors. The quadratic formula gives the roots of any quadratic equation from its three coefficients, so you never get stuck.",
      definition:
        "- For \\(ax^2 + bx + c = 0\\) with \\(a \\neq 0\\), the roots are \\(x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\), provided \\(b^2 - 4ac \\geq 0\\).\n" +
        "- The \\(+\\) sign gives one root and the \\(-\\) sign gives the other.\n" +
        "- Read \\(a\\), \\(b\\) and \\(c\\) with their signs from the standard form before you substitute.\n" +
        "- Work out \\(b^2 - 4ac\\) first. Then take its square root, and divide the whole top line by \\(2a\\).\n" +
        "- Simplify the surd: \\(\\sqrt{12} = 2\\sqrt{3}\\).\n" +
        "- The formula comes from a method called completing the square. The present NCERT book leaves that method out, so learn the formula itself.",
      formula: {
        label: "Quadratic formula",
        latex: "x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "coefficient of x squared" },
          { symbol: "\\(b\\)", meaning: "coefficient of x, with its sign" },
          { symbol: "\\(c\\)", meaning: "constant term, with its sign" },
        ],
      },
      authoredExample: {
        prompt: "Solve \\(x^2 - 4x + 1 = 0\\) by the quadratic formula.",
        steps: [
          "\\(a = 1\\), \\(b = -4\\), \\(c = 1\\).",
          "\\(b^2 - 4ac = 16 - 4 = 12\\), and \\(\\sqrt{12} = 2\\sqrt{3}\\).",
          "\\(x = \\dfrac{4 \\pm 2\\sqrt{3}}{2}\\).",
        ],
        answer: "\\(x = 2 + \\sqrt{3}\\) or \\(x = 2 - \\sqrt{3}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(2x^2 + 5x - 3 = 0\\) by the quadratic formula.",
        steps: [
          "\\(a = 2\\), \\(b = 5\\), \\(c = -3\\).",
          "\\(b^2 - 4ac = 25 + 24 = 49\\), and \\(\\sqrt{49} = 7\\).",
          "\\(x = \\dfrac{-5 \\pm 7}{4}\\).",
        ],
        answer: "\\(x = \\dfrac{1}{2}\\) or \\(x = -3\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(x^2 + 2x - 4 = 0\\) by the quadratic formula.", answer: "\\(x = -1 \\pm \\sqrt{5}\\)" },
        { prompt: "Solve \\(3x^2 - 5x + 1 = 0\\) by the quadratic formula.", answer: "\\(x = \\dfrac{5 \\pm \\sqrt{13}}{6}\\)" },
        { prompt: "Solve \\(x^2 - 6x + 7 = 0\\) by the quadratic formula.", answer: "\\(x = 3 \\pm \\sqrt{2}\\)" },
      ],
      pyqExampleId: "64dd025d-0ed6-4f34-b0f7-8011b960af94",
      traps: [
        {
          title: "Losing the minus on b",
          body: "The formula begins with \\(-b\\). In \\(x^2 - 4x + 1 = 0\\), \\(b = -4\\), so \\(-b = 4\\). Put brackets round a negative \\(b\\) when you substitute.",
        },
        {
          title: "Dividing only part of the top",
          body: "The whole of \\(-b \\pm \\sqrt{b^2 - 4ac}\\) is divided by \\(2a\\), not just the square root. Write the fraction bar under the full top line.",
        },
        {
          title: "Writing the formula without ±",
          body: "A blank asking for the quadratic formula wants \\(\\pm\\), not \\(+\\). The \\(\\pm\\) is what gives the two roots.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtmqe-history",
      name: "Who worked on quadratic equations",
      intuition:
        "The NCERT chapter opens with a short history of quadratic equations. A one-mark blank can come straight from it, so link each name to what that person did.",
      definition:
        "- **Sridharacharya** (C.E. 1025) derived the formula now known as the **quadratic formula**, by the method of completing the square.\n" +
        "- **Brahmagupta** gave an earlier explicit formula, but only for equations of the form \\(ax^2 + bx = c\\).\n" +
        "- Solving quadratic equations in general form is often credited to ancient Indian mathematicians.",
      table: {
        columns: ["Mathematician", "What the book says about them"],
        rows: [
          { cells: ["Babylonians", "Many people believe they were the first to solve quadratic equations: they found two positive numbers with a given sum and a given product."] },
          { cells: ["Euclid (Greek)", "Found such lengths by a geometrical method."] },
          { cells: ["Brahmagupta (C.E. 598 to 665)", "Gave an explicit formula to solve a quadratic equation of the form \\(ax^2 + bx = c\\)."] },
          {
            cells: ["Sridharacharya (C.E. 1025)", "Derived the formula now known as the quadratic formula, by completing the square (as quoted by Bhaskara II)."],
            noteAmber: "Board 2023 asked this as a fill in the blank: the answer is \"quadratic formula\".",
          },
          { cells: ["Al-Khwarizmi (about C.E. 800)", "An Arab mathematician who studied quadratic equations of different types."] },
          { cells: ["Abraham bar Hiyya Ha-Nasi", "Gave complete solutions of different quadratic equations in his book Liber embadorum, published in Europe in C.E. 1145."] },
        ],
      },
      practiceSet: [
        { prompt: "Which Arab mathematician studied quadratic equations of different types?", answer: "Al-Khwarizmi (about C.E. 800)" },
        { prompt: "For which form of equation did Brahmagupta give a formula?", answer: "\\(ax^2 + bx = c\\)" },
      ],
      pyqExampleId: "c54ef82d-a052-4fbe-9acc-7f2c48a010ee",
      traps: [
        {
          title: "Brahmagupta or Sridharacharya",
          body: "Brahmagupta's formula was for \\(ax^2 + bx = c\\). The formula now called the quadratic formula is credited to Sridharacharya.",
        },
      ],
    },
  ],
};
