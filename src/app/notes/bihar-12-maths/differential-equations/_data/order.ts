import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_DE_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Order and Degree of a Differential Equation",
  title: "Order and Degree of a Differential Equation",
  oneLineDefinition:
    "The order is the highest derivative in the equation; the degree is the power of that highest derivative once the equation is a polynomial in its derivatives.",
  whyItMatters:
    "2 questions, both MCQs with the same four options: in 2024 the answer is order 2, degree 1, and in 2026 order 2, degree 2. Both equations carry a first derivative raised to a higher power, which is there to pull you to the wrong degree.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmde-orderdegree",
      name: "Finding order and degree",
      intuition:
        "Find the highest derivative first: its number of dashes is the order. Then read only that derivative's power for the degree, ignoring the powers on lower derivatives.",
      definition:
        "- **Order**: the order of the highest derivative present.\n" +
        "- **Degree**: the highest power of that highest-order derivative, after clearing radicals and fractions in the derivatives.\n" +
        "- The degree is **not defined** when a derivative sits inside sin, log, e or a similar function, as in \\(\\sin\\left(\\dfrac{dy}{dx}\\right)\\).\n" +
        "- Order and degree are always positive whole numbers.",
      formula: {
        label: "Order and degree",
        latex: "\\left(\\frac{d^n y}{dx^n}\\right)^m + \\ldots = 0 \\;\\Rightarrow\\; \\text{order } n,\\ \\text{degree } m",
      },
      authoredExample: {
        prompt: "Find the order and degree of \\(\\dfrac{d^3y}{dx^3} + 5\\left(\\dfrac{d^2y}{dx^2}\\right)^3 + y = 0\\).",
        steps: [
          "The highest derivative is the third, so the order is 3.",
          "It appears to the first power; the cube belongs to the second derivative.",
        ],
        answer: "Order 3, degree 1",
      },
      selfCheckExample: {
        prompt: "Find the order and degree of \\(\\left(\\dfrac{dy}{dx}\\right)^5 + 3y = x\\).",
        steps: ["Only the first derivative appears, to the fifth power."],
        answer: "Order 1, degree 5",
      },
      practiceSet: [
        { prompt: "Find the order and degree of \\(\\dfrac{d^2y}{dx^2} + \\sin\\left(\\dfrac{dy}{dx}\\right) = 0\\).", answer: "Order 2, degree not defined" },
        { prompt: "Find the order and degree of \\(\\dfrac{d^3y}{dx^3} = e^x\\).", answer: "Order 3, degree 1" },
      ],
      pyqExampleId: "03e7a31b-9360-4c0f-b06a-8de88a1a498f",
      traps: [
        {
          title: "Taking the biggest power anywhere",
          body: "In \\(\\left(\\dfrac{d^2s}{dt^2}\\right)^2 + \\left(\\dfrac{ds}{dt}\\right)^3 + 4 = 0\\) the 3 is on the first derivative. The degree is the power of the second derivative: 2.",
        },
        {
          title: "Degree from a lower derivative",
          body: "In 2024 \\(\\left(\\dfrac{dy}{dx}\\right)^2\\) appears, but \\(\\dfrac{d^2y}{dx^2}\\) is to the first power, so the degree is 1, not 2.",
        },
      ],
    },
  ],
};
