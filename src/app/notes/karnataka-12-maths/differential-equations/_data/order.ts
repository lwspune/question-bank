import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_DE_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Order and Degree of a Differential Equation",
  title: "Order and Degree of a Differential Equation",
  oneLineDefinition:
    "The order is the order of the highest derivative in the equation; the degree is the power of that highest derivative, and it exists only when the equation is a polynomial in its derivatives.",
  whyItMatters:
    "4 questions, all one-mark Part A items, one in each of the four papers. Three are fill in the blanks: the order of an equation with a third derivative and e raised to dy/dx in 2024, m + n for 2x²y″ − 3y′ + y = 0 (NCERT Exercise 9.1) in March 2026, and the degree of an equation with log x on the right in April 2026. The 2025 MCQ asked a degree whose right answer was not defined.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamde-order",
      name: "Finding the order",
      intuition:
        "Scan the equation for the derivative with the biggest number of d's on top. That one number is the order. It does not matter what power that term carries, what it is multiplied by, or whether some other derivative sits inside a function.",
      definition:
        "- **Order**: the order of the highest order derivative of the dependent variable with respect to the independent variable in the equation.\n" +
        "- \\(\\dfrac{dy}{dx}\\) or \\(y'\\) is of order 1, \\(\\dfrac{d^2y}{dx^2}\\) or \\(y''\\) is of order 2, \\(\\dfrac{d^3y}{dx^3}\\) or \\(y'''\\) is of order 3.\n" +
        "- The order is always found, even when the degree is not defined. A term such as \\(\\cos\\left(\\dfrac{dy}{dx}\\right)\\) still shows a first derivative.\n" +
        "- Order and degree (if defined) are always positive integers, so a blank on order never takes 0 or a fraction.",
      formula: {
        label: "Order",
        latex: "\\text{order} = n \\text{ when } \\frac{d^n y}{dx^n} \\text{ is the highest derivative present}",
      },
      authoredExample: {
        prompt: "Find the order of \\(5\\dfrac{d^4y}{dx^4} - x\\left(\\dfrac{dy}{dx}\\right)^3 + \\cos y = 0\\).",
        steps: [
          "The derivatives present are \\(\\dfrac{d^4y}{dx^4}\\) and \\(\\dfrac{dy}{dx}\\).",
          "The highest of them is \\(\\dfrac{d^4y}{dx^4}\\), a fourth derivative.",
          "The cube on \\(\\dfrac{dy}{dx}\\) and the term \\(\\cos y\\) do not change the order.",
        ],
        answer: "Order 4",
      },
      selfCheckExample: {
        prompt: "Find the order of \\(e^{x}\\dfrac{d^2y}{dx^2} + \\left(\\dfrac{dy}{dx}\\right)^7 = x^3\\).",
        steps: ["The highest derivative present is \\(\\dfrac{d^2y}{dx^2}\\). The power 7 is on a first derivative."],
        answer: "Order 2",
      },
      practiceSet: [
        { prompt: "Find the order of \\(\\dfrac{dy}{dx} = \\sqrt{x} + 2y\\).", answer: "Order 1" },
        { prompt: "Find the order of \\(y'' - 9y = e^{3x}\\).", answer: "Order 2" },
        {
          prompt: "Find the order of \\(\\dfrac{d^2y}{dx^2} + \\log\\left(\\dfrac{dy}{dx}\\right) = 0\\).",
          answer: "Order 2",
          method: "The log stops the degree from being defined, but the order is still read off the highest derivative.",
        },
      ],
      pyqExampleId: "de0272b5-aca3-4202-9919-29fc2fe6dd28",
      traps: [
        {
          title: "Writing \"not defined\" for the order",
          body: "Only the degree can fail to exist. \\(\\dfrac{d^2y}{dx^2} + \\sin\\left(\\dfrac{dy}{dx}\\right) = 0\\) has order 2 even though its degree is not defined.",
        },
        {
          title: "Reading a power as the order",
          body: "In \\(\\left(\\dfrac{dy}{dx}\\right)^4 + y = 0\\) the 4 is a power. The order is 1, because the only derivative is the first one.",
        },
        {
          title: "Picking 0 or a fraction from the bracket",
          body: "The fill in the blanks give a list of numbers that includes 0 and a half. Order and degree are positive integers, so neither of those can ever be the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamde-degree",
      name: "Finding the degree, or saying it is not defined",
      intuition:
        "First check that every derivative appears only as a plain power, never inside sin, cos, log or e. If one is trapped inside such a function, stop: the degree is not defined. If not, find the highest derivative and read its power.",
      definition:
        "- The degree is defined only when the equation is a **polynomial equation in its derivatives** \\(y', y'', y''', \\ldots\\).\n" +
        "- **Degree**: the highest power (a positive integer) of the highest order derivative in such an equation.\n" +
        "- A function of x or of y, such as \\(\\log x\\), \\(e^{x}\\) or \\(\\sin y\\), does not stop the degree being defined. Only a derivative inside a function does.\n" +
        "- If \\(\\dfrac{dy}{dx}\\) sits in a power of e, inside sin or cos, or inside log, the degree is **not defined**, while the order is still found.\n" +
        "- When a blank asks for \\(m + n\\), find the order m and the degree n separately and write their sum.",
      formula: {
        label: "Degree",
        latex: "\\left(\\frac{d^n y}{dx^n}\\right)^k + (\\text{terms in lower derivatives}) = 0 \\;\\Rightarrow\\; \\text{order } n,\\ \\text{degree } k",
      },
      authoredExample: {
        prompt: "Find the order and degree, if defined, of \\(\\left(\\dfrac{d^3y}{dx^3}\\right)^2 + 7\\left(\\dfrac{d^2y}{dx^2}\\right)^4 - xy = 0\\).",
        steps: [
          "The highest derivative is \\(\\dfrac{d^3y}{dx^3}\\), so the order is 3.",
          "Every derivative appears only as a power, so the equation is a polynomial in its derivatives and the degree is defined.",
          "The highest derivative carries the power 2. The power 4 belongs to the second derivative and is ignored.",
        ],
        answer: "Order 3, degree 2",
      },
      selfCheckExample: {
        prompt: "Find the order and degree, if defined, of \\(\\dfrac{d^2y}{dx^2} + \\tan\\left(\\dfrac{dy}{dx}\\right) = x\\).",
        steps: [
          "The highest derivative is \\(\\dfrac{d^2y}{dx^2}\\), so the order is 2.",
          "\\(\\dfrac{dy}{dx}\\) sits inside tan, so the equation is not a polynomial in its derivatives.",
        ],
        answer: "Order 2, degree not defined",
      },
      practiceSet: [
        { prompt: "Find the degree of \\(\\left(\\dfrac{dy}{dx}\\right)^3 + y^2 = \\cos x\\).", answer: "3" },
        {
          prompt: "If m and n are the order and degree of \\(\\left(\\dfrac{d^2y}{dx^2}\\right)^2 + x\\dfrac{dy}{dx} = 0\\), find \\(m + n\\).",
          answer: "4",
          method: "Order 2 and degree 2.",
        },
        {
          prompt: "Find the degree of \\(\\dfrac{dy}{dx} - e^{y} = x\\).",
          answer: "1",
          method: "\\(e^{y}\\) is a function of y, not of a derivative, so the degree is defined.",
        },
      ],
      pyqExampleId: "dbf748ae-dea2-44b7-9150-746373a82749",
      traps: [
        {
          title: "Taking the power of a lower derivative",
          body: "In \\(y''' + (y')^5 = 0\\) the degree is 1, the power of \\(y'''\\). A hurried student sees the 5 and writes 5.",
        },
        {
          title: "Picking the power when the degree does not exist",
          body: "If a derivative sits inside e, sin, cos or log, the answer is \"not defined\", even when the highest derivative looks like it has power 1. In an MCQ, the option \"not defined\" is there for exactly this case.",
        },
        {
          title: "Thinking a function of x blocks the degree",
          body: "\\(\\dfrac{d^2y}{dx^2} - y = \\log x\\) has degree 1. The log is of x, not of a derivative, so the equation is still a polynomial in its derivatives.",
        },
      ],
    },
  ],
};
