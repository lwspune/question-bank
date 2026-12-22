import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_QE_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Quadratic Formula",
  title: "The Quadratic (Sridharacharya) Formula",
  oneLineDefinition:
    "The roots of ax² + bx + c = 0 are x = (−b ± √(b² − 4ac)) ÷ 2a, provided b² − 4ac is not negative; it works even when the quadratic will not factorise.",
  whyItMatters:
    "1 question: the 2023 paper asked, for one mark, to write the Sridharacharya formula for the roots of ax² + bx + c = 0. Learn it with its condition, and use it to solve any quadratic that does not split easily.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmqe-formula",
      name: "Writing and using the formula",
      intuition:
        "Completing the square on ax² + bx + c = 0 once, with letters instead of numbers, gives a recipe for the roots of every quadratic. The Indian mathematician Sridharacharya (C.E. 1025) derived it that way, which is why it is also called the Sridharacharya formula.",
      definition:
        "- **Quadratic formula:** for \\(ax^2 + bx + c = 0\\) with \\(a \\neq 0\\), \\(x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\), provided \\(b^2 - 4ac \\geq 0\\).\n" +
        "- Read off \\(a\\), \\(b\\) and \\(c\\) **with their signs** after writing the equation in standard form.\n" +
        "- Work out \\(b^2 - 4ac\\) first. Then put it under the root and simplify the surd.\n" +
        "- The \\(\\pm\\) gives the two roots: one with \\(+\\), one with \\(-\\).\n" +
        "- The whole of \\(-b \\pm \\sqrt{b^2 - 4ac}\\) is divided by \\(2a\\).",
      formula: {
        label: "Sridharacharya (quadratic) formula",
        latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\quad b^2 - 4ac \\geq 0",
      },
      authoredExample: {
        prompt: "Solve \\(2x^2 - 7x + 3 = 0\\) by the quadratic formula.",
        steps: [
          "\\(a = 2\\), \\(b = -7\\), \\(c = 3\\). \\(b^2 - 4ac = 49 - 24 = 25\\).",
          "\\(x = \\dfrac{7 \\pm \\sqrt{25}}{4} = \\dfrac{7 \\pm 5}{4}\\).",
          "\\(x = \\dfrac{12}{4} = 3\\) or \\(x = \\dfrac{2}{4} = \\dfrac{1}{2}\\).",
        ],
        answer: "\\(x = 3, \\dfrac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(x^2 - 2x - 2 = 0\\) by the quadratic formula.",
        steps: [
          "\\(a = 1\\), \\(b = -2\\), \\(c = -2\\). \\(b^2 - 4ac = 4 + 8 = 12\\).",
          "\\(x = \\dfrac{2 \\pm \\sqrt{12}}{2} = \\dfrac{2 \\pm 2\\sqrt{3}}{2}\\).",
          "\\(x = 1 \\pm \\sqrt{3}\\).",
        ],
        answer: "\\(x = 1 + \\sqrt{3}, 1 - \\sqrt{3}\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(3x^2 - 5x + 2 = 0\\) by the quadratic formula.", answer: "\\(b^2 - 4ac = 1\\), so \\(x = \\dfrac{5 \\pm 1}{6}\\): \\(x = 1, \\dfrac{2}{3}\\)" },
        { prompt: "Solve \\(x^2 + 4x + 1 = 0\\) by the quadratic formula.", answer: "\\(b^2 - 4ac = 12\\), so \\(x = -2 \\pm \\sqrt{3}\\)" },
      ],
      pyqExampleId: "cc95fd7a-5272-4b73-8937-ae8f73c34430",
      traps: [
        {
          title: "Minus b written wrongly when b is negative",
          body: "For \\(2x^2 - 7x + 3\\), \\(b = -7\\), so \\(-b = +7\\). Writing \\(-7\\) on top gives roots with the wrong sign.",
        },
        {
          title: "Only part of the top divided by 2a",
          body: "The \\(2a\\) divides the whole numerator: \\(\\dfrac{2 \\pm 2\\sqrt{3}}{2} = 1 \\pm \\sqrt{3}\\). Dividing only the 2 and leaving \\(2\\sqrt{3}\\) is wrong.",
        },
        {
          title: "The condition left out",
          body: "When asked to write the formula, add the condition \\(b^2 - 4ac \\geq 0\\) and \\(a \\neq 0\\). Without real roots the formula has no real answer.",
        },
      ],
    },
  ],
};
