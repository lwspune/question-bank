import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_QE_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Nature of Roots and the Discriminant",
  title: "The Discriminant and the Nature of Roots",
  oneLineDefinition:
    "The discriminant D = b² − 4ac decides the roots of ax² + bx + c = 0 without solving it: two distinct real roots when D > 0, two equal real roots when D = 0, and no real roots when D < 0.",
  whyItMatters:
    "45 questions, thirty-four of them from the board papers. Every year from 2022 to 2026 the board asked for the value of k that gives equal roots, seven times in 2026 alone. Other items ask for the discriminant or the nature of the roots, and whether a situation is possible at all.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmqe-discriminant",
      name: "The discriminant and the quadratic formula",
      intuition:
        "The quadratic formula has √(b² − 4ac) in it. A positive number under the root gives two answers, zero gives one repeated answer, and a negative number gives none on the number line.",
      definition:
        "- **Discriminant:** \\(D = b^2 - 4ac\\) for \\(ax^2 + bx + c = 0\\).\n" +
        "- \\(D > 0\\): **two distinct real** roots. If the coefficients are rational and \\(D\\) is a **perfect square**, the roots are rational.\n" +
        "- \\(D = 0\\): **two equal real** roots, each \\(-\\dfrac{b}{2a}\\).\n" +
        "- \\(D < 0\\): **no real** roots.\n" +
        "- When real roots exist: \\(x = \\dfrac{-b \\pm \\sqrt{D}}{2a}\\).\n" +
        "- Read \\(a\\), \\(b\\), \\(c\\) by position: \\(a\\) is the coefficient of \\(x^2\\), whatever letter it is called.",
      formula: {
        label: "Discriminant",
        latex: "D = b^2 - 4ac, \\qquad x = \\frac{-b \\pm \\sqrt{D}}{2a}",
      },
      authoredExample: {
        prompt: "Find the nature of the roots of \\(3x^2 - 7x + 2 = 0\\), and the roots if they are real.",
        steps: [
          "\\(D = 49 - 24 = 25 > 0\\), a perfect square: two distinct rational roots.",
          "\\(x = \\dfrac{7 \\pm 5}{6}\\), so \\(x = 2\\) or \\(x = \\dfrac{1}{3}\\).",
        ],
        answer: "Two distinct real (rational) roots: 2 and 1/3",
      },
      selfCheckExample: {
        prompt: "Does \\(5x^2 - 2x + 1 = 0\\) have real roots?",
        steps: [
          "\\(D = 4 - 20 = -16 < 0\\).",
        ],
        answer: "No real roots",
      },
      practiceSet: [
        { prompt: "Find the nature of the roots of \\(9x^2 - 12x + 4 = 0\\).", answer: "D = 0: equal roots, each 2/3" },
        { prompt: "Solve \\(x^2 - 4x - 1 = 0\\) by the formula.", answer: "D = 20: x = 2 ± √5" },
        { prompt: "Find the discriminant of \\(3x^2 + x + 2 = 0\\).", answer: "1 − 24 = −23: no real roots" },
        { prompt: "Find the discriminant of \\(qx^2 + px + r = 0\\).", answer: "p² − 4qr" },
      ],
      pyqExampleId: "41e7eb67-af39-4f85-a6b9-73dd6d554c5f",
      traps: [
        {
          title: "Reading the letters instead of the positions",
          body: "For bx² + ax + c = 0 the discriminant is a² − 4bc: the coefficient of x² is b here (board 2025 MCQ).",
        },
        {
          title: "'Not real' confused with 'irrational'",
          body: "A negative discriminant means no real roots at all. Irrational roots need D > 0 that is not a perfect square (board 2024 MCQs).",
        },
        {
          title: "A missing term taken as 1",
          body: "In 4x² − 5 = 0 there is no x-term, so b = 0 and D = 0 − 4 × 4 × (−5) = 80 (board 2023).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmqe-equal-roots",
      name: "Finding k for equal or real roots",
      intuition:
        "Equal roots happen exactly when the discriminant is zero. Write D in terms of k, set it to zero, solve, then check each value against the question.",
      definition:
        "- **Equal roots:** \\(D = 0\\). **Real roots:** \\(D \\geq 0\\). **Distinct real roots:** \\(D > 0\\).\n" +
        "- Write \\(D\\) in terms of \\(k\\), set the condition, and solve.\n" +
        "- If \\(k\\) also sits in \\(a\\), **reject** any value that makes \\(a = 0\\): the equation would no longer be quadratic.\n" +
        "- Equations like \\(k^2 = 9\\) give **two** values; keep both unless the question rules one out.\n" +
        "- With equal roots the root is \\(-\\dfrac{b}{2a}\\); use it when the question asks for the roots too, or asks for them to be positive.",
      formula: {
        label: "Equal roots",
        latex: "b^2 - 4ac = 0 \\;\\Rightarrow\\; x = -\\frac{b}{2a}",
      },
      authoredExample: {
        prompt: "Find \\(k\\) so that \\(x^2 + 2(k + 1)x + 9 = 0\\) has equal roots.",
        steps: [
          "\\(D = 4(k + 1)^2 - 36 = 0\\), so \\((k + 1)^2 = 9\\).",
          "\\(k + 1 = 3\\) or \\(-3\\), so \\(k = 2\\) or \\(k = -4\\).",
          "Check: \\(k = 2\\) gives \\(x^2 + 6x + 9 = (x + 3)^2\\); \\(k = -4\\) gives \\(x^2 - 6x + 9 = (x - 3)^2\\).",
        ],
        answer: "k = 2 or k = −4",
      },
      selfCheckExample: {
        prompt: "For which values of \\(k\\) does \\(2x^2 - 5x + k = 0\\) have real roots?",
        steps: [
          "\\(D = 25 - 8k \\geq 0\\).",
          "So \\(k \\leq \\dfrac{25}{8}\\).",
        ],
        answer: "k ≤ 25/8",
      },
      practiceSet: [
        { prompt: "Find \\(k\\) so that \\(kx(x - 3) + 9 = 0\\) has two equal roots.", answer: "9k² − 36k = 0, k ≠ 0, so k = 4" },
        { prompt: "Find \\(k\\) so that \\(4x^2 - 2kx + 1 = 0\\) has equal roots.", answer: "4k² − 16 = 0: k = ±2" },
        { prompt: "Find \\(c\\) so that \\(x^2 - 6x + c = 0\\) has equal roots, and find the root.", answer: "c = 9; root 3" },
        { prompt: "For which \\(b\\) does \\(x^2 + bx + 4 = 0\\) have two distinct real roots?", answer: "b² > 16: b > 4 or b < −4" },
      ],
      pyqExampleId: "337aa689-aeaa-403b-a8f8-f4770c7fd3de",
      traps: [
        {
          title: "Keeping the value that makes a = 0",
          body: "px(x − 2) + 6 = 0 gives 4p² − 24p = 0, so p = 0 or 6; p = 0 leaves 6 = 0, not a quadratic, so p = 6 (board 2023).",
        },
        {
          title: "Dropping one of ± values",
          body: "k² = 9 gives k = 3 and k = −3, and both give equal roots for 9x² + 8kx + 16 = 0; likewise k = ±√24 for √3x² − kx + 2√3 = 0 (board 2026).",
        },
        {
          title: "Real roots taken as D > 0",
          body: "'Real roots' includes equal roots, so the condition is D ≥ 0; the smallest p comes from D = 0 (board 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmqe-possible",
      name: "Is the situation possible?",
      intuition:
        "Turn the story into a quadratic. If it has no real roots, no real numbers fit the story, so the situation is impossible.",
      definition:
        "- Form the quadratic from the situation.\n" +
        "- \\(D < 0\\): **not possible**, no real values fit.\n" +
        "- \\(D \\geq 0\\): possible; solve and check the roots fit the story (positive lengths, sensible ages).\n" +
        "- \\(D = 0\\) gives exactly one answer, such as a rectangle that must be a square.\n" +
        "- If the question asks for a **rational** value, \\(D\\) must also be a perfect square.",
      formula: {
        label: "Possible only if",
        latex: "b^2 - 4ac \\geq 0",
      },
      authoredExample: {
        prompt: "Is it possible to make a rectangle with perimeter 20 m and area 30 m²?",
        steps: [
          "\\(l + b = 10\\) and \\(lb = 30\\), so \\(l\\) and \\(b\\) are roots of \\(x^2 - 10x + 30 = 0\\).",
          "\\(D = 100 - 120 = -20 < 0\\): no real roots.",
        ],
        answer: "No; no real length and breadth fit",
      },
      selfCheckExample: {
        prompt: "Can two numbers have sum 12 and product 40?",
        steps: [
          "They would be roots of \\(x^2 - 12x + 40 = 0\\).",
          "\\(D = 144 - 160 < 0\\).",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Is a rectangle of perimeter 24 m and area 36 m² possible?", answer: "Yes, D = 0: a 6 m square" },
        { prompt: "Two friends' ages add to 18. Four years ago the product of their ages was 30. Is this possible?", answer: "x² − 18x + 86 = 0, D < 0: not possible" },
        { prompt: "Is a rectangle of perimeter 30 m and area 50 m² possible?", answer: "Yes: x² − 15x + 50 = 0, sides 10 m and 5 m" },
      ],
      pyqExampleId: "ce5da1a8-1eb3-4e32-87e5-5b64a4168e82",
      traps: [
        {
          title: "Real but not rational",
          body: "A positive discriminant that is not a perfect square gives real but irrational roots, so 'can any rational value of x do it?' is answered no (board 2023 photo case study).",
        },
        {
          title: "D = 0 read as impossible",
          body: "Zero discriminant means one answer, not none: perimeter 80 m with area 400 m² is possible, as a 20 m square.",
        },
      ],
    },
  ],
};
