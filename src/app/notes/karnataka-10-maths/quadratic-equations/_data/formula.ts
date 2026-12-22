import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_QE_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Quadratic Formula",
  title: "The Quadratic Formula and Completing the Square",
  oneLineDefinition:
    "The roots of ax² + bx + c = 0 are x = (−b ± √(b² − 4ac)) / 2a when b² − 4ac is 0 or more; completing the square is the method the formula comes from.",
  whyItMatters:
    "3 questions, all of two marks at Q20. Two ask for the roots by the quadratic formula (2023 and 2024). The 2023 OR asked for the roots by completing the square, a method the present NCERT book no longer teaches.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmqe-formula-roots",
      name: "Roots by the quadratic formula",
      intuition:
        "Not every quadratic splits into neat brackets. The quadratic formula always works: put in a, b and c, and the two roots come out, surds and all.",
      definition:
        "- Write the equation in standard form and read \\(a\\), \\(b\\), \\(c\\) with their signs.\n" +
        "- Work out \\(b^2 - 4ac\\) first, on its own line.\n" +
        "- If it is 0 or more, substitute in the formula. The \\(+\\) sign gives one root and the \\(-\\) sign gives the other.\n" +
        "- If it is negative, stop: the equation has no real roots.\n" +
        "- Simplify the surd and cancel any factor common to every term, for example \\(\\sqrt{40} = 2\\sqrt{10}\\).",
      formula: {
        label: "Quadratic formula",
        latex: "x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "number in front of x squared" },
          { symbol: "\\(b\\)", meaning: "number in front of x, with its sign" },
          { symbol: "\\(c\\)", meaning: "the number term, with its sign" },
        ],
      },
      authoredExample: {
        prompt: "Find the roots of \\(3x^2 + 4x - 2 = 0\\) using the quadratic formula.",
        steps: [
          "\\(a = 3\\), \\(b = 4\\), \\(c = -2\\).",
          "\\(b^2 - 4ac = 16 - 4(3)(-2) = 16 + 24 = 40\\), and \\(\\sqrt{40} = 2\\sqrt{10}\\).",
          "\\(x = \\dfrac{-4 \\pm 2\\sqrt{10}}{6} = \\dfrac{-2 \\pm \\sqrt{10}}{3}\\).",
        ],
        answer: "\\(x = \\dfrac{-2 + \\sqrt{10}}{3}\\) or \\(x = \\dfrac{-2 - \\sqrt{10}}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the roots of \\(4x^2 - 12x + 9 = 0\\) using the quadratic formula.",
        steps: [
          "\\(a = 4\\), \\(b = -12\\), \\(c = 9\\).",
          "\\(b^2 - 4ac = 144 - 144 = 0\\).",
          "\\(x = \\dfrac{12 \\pm 0}{8} = \\dfrac{3}{2}\\).",
        ],
        answer: "Both roots are \\(\\dfrac{3}{2}\\).",
      },
      practiceSet: [
        { prompt: "Find the roots of \\(x^2 - 2x - 5 = 0\\) by the quadratic formula.", answer: "\\(x = 1 \\pm \\sqrt{6}\\)" },
        { prompt: "Find the roots of \\(2x^2 + x - 6 = 0\\) by the quadratic formula.", answer: "\\(x = \\dfrac{3}{2}\\) or \\(x = -2\\)" },
        { prompt: "Find the roots of \\(x^2 + 6x + 4 = 0\\) by the quadratic formula.", answer: "\\(x = -3 \\pm \\sqrt{5}\\)" },
      ],
      pyqExampleId: "a29c685e-c5d6-4eb1-b6d4-29786c746ec9",
      traps: [
        {
          title: "Losing the sign of c",
          body: "In \\(3x^2 + 4x - 2 = 0\\), \\(c = -2\\), so \\(-4ac = -4(3)(-2) = +24\\). Put a negative \\(c\\) in brackets when you substitute.",
        },
        {
          title: "Leaving the answer unsimplified",
          body: "\\(\\dfrac{-4 \\pm \\sqrt{40}}{6}\\) is not finished. Write \\(\\sqrt{40} = 2\\sqrt{10}\\) and cancel the common 2 from every term.",
        },
        {
          title: "Dividing only the square root by 2a",
          body: "The whole top line, \\(-b \\pm \\sqrt{b^2 - 4ac}\\), is divided by \\(2a\\). Draw one long fraction bar under all of it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmqe-complete-square",
      name: "Roots by completing the square",
      intuition:
        "If the left side were a perfect square like \\((x - 4)^2\\), a square root would finish the job. Completing the square adds just the right number to both sides to make that happen.",
      definition:
        "- The present NCERT book leaves this method out, but Karnataka's 2023 paper asked it as an OR, so learn the steps.\n" +
        "- Divide every term by \\(a\\), so the \\(x^2\\) term has coefficient 1.\n" +
        "- Move the number term to the right side.\n" +
        "- Add the square of half the coefficient of \\(x\\) to **both** sides.\n" +
        "- Write the left side as a square: \\(\\left(x + \\dfrac{p}{2}\\right)^2\\).\n" +
        "- Take the square root of both sides with \\(\\pm\\), then solve for \\(x\\).",
      formula: {
        label: "Making a perfect square",
        latex: "x^2 + px = \\left(x + \\dfrac{p}{2}\\right)^2 - \\left(\\dfrac{p}{2}\\right)^2",
        symbols: [
          { symbol: "\\(p\\)", meaning: "the coefficient of x after dividing by a" },
        ],
      },
      authoredExample: {
        prompt: "Find the roots of \\(x^2 - 8x + 13 = 0\\) by completing the square.",
        steps: [
          "Move the number term: \\(x^2 - 8x = -13\\).",
          "Half of \\(-8\\) is \\(-4\\), and \\((-4)^2 = 16\\). Add 16 to both sides: \\(x^2 - 8x + 16 = 3\\).",
          "\\((x - 4)^2 = 3\\), so \\(x - 4 = \\pm\\sqrt{3}\\).",
        ],
        answer: "\\(x = 4 + \\sqrt{3}\\) or \\(x = 4 - \\sqrt{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the roots of \\(2x^2 + 6x - 1 = 0\\) by completing the square.",
        steps: [
          "Divide by 2: \\(x^2 + 3x - \\dfrac{1}{2} = 0\\), so \\(x^2 + 3x = \\dfrac{1}{2}\\).",
          "Add \\(\\left(\\dfrac{3}{2}\\right)^2 = \\dfrac{9}{4}\\) to both sides: \\(\\left(x + \\dfrac{3}{2}\\right)^2 = \\dfrac{1}{2} + \\dfrac{9}{4} = \\dfrac{11}{4}\\).",
          "\\(x + \\dfrac{3}{2} = \\pm\\dfrac{\\sqrt{11}}{2}\\).",
        ],
        answer: "\\(x = \\dfrac{-3 + \\sqrt{11}}{2}\\) or \\(x = \\dfrac{-3 - \\sqrt{11}}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the roots of \\(x^2 + 10x + 18 = 0\\) by completing the square.", answer: "\\(x = -5 \\pm \\sqrt{7}\\)" },
        { prompt: "Find the roots of \\(3x^2 - 12x + 5 = 0\\) by completing the square.", answer: "\\(x = \\dfrac{6 \\pm \\sqrt{21}}{3}\\)" },
      ],
      pyqExampleId: "c58979f2-6f37-47c2-92f7-9e48b49dac61",
      traps: [
        {
          title: "Adding the square to one side only",
          body: "An equation stays true only if you do the same to both sides. When you add 16 to make \\((x - 4)^2\\), add 16 on the right as well.",
        },
        {
          title: "Not dividing by a first",
          body: "Half the coefficient of \\(x\\) works only when the \\(x^2\\) term has coefficient 1. For \\(2x^2 + 6x - 1 = 0\\), divide by 2 before you halve anything.",
        },
        {
          title: "Dropping ± at the square root",
          body: "\\((x - 4)^2 = 3\\) gives \\(x - 4 = \\sqrt{3}\\) or \\(x - 4 = -\\sqrt{3}\\). Without the \\(\\pm\\) you lose one root and a mark.",
        },
      ],
    },
  ],
};
