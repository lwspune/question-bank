import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_DE_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Order and Degree of a Differential Equation",
  title: "Order and Degree of a Differential Equation",
  oneLineDefinition:
    "The order is set by the highest derivative that appears; the degree is the power on that highest derivative, and it exists only when the equation is a polynomial in its derivatives.",
  whyItMatters:
    "2 questions, both one-mark parts of Section A. The 2025 paper asked, as a very short answer, the order and degree of xy·y″ + x(y′)² − y = 0, and the 2026 paper asked, as an MCQ, the order of 2x²y″ − 3y′ + y = 0. Each turns on spotting the second derivative and ignoring everything around it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmde-order",
      name: "Finding the order",
      intuition:
        "Scan the equation for the derivative taken the most times. That number of times is the order. A coefficient in front of it, a power on a smaller derivative or the length of the equation tells you nothing about the order.",
      definition:
        "- **Order**: the order of the highest order derivative of the dependent variable with respect to the independent variable in the equation.\n" +
        "- \\(y'\\) means first order, \\(y''\\) second order, \\(y'''\\) third order; \\(\\dfrac{d^4y}{dx^4}\\) is written \\(y^{(4)}\\).\n" +
        "- Every differential equation has an order, so an option such as \"not defined\" is never right for the order.\n" +
        "- A coefficient such as \\(x^2\\) or \\(\\sin x\\) in front of a derivative is a function of x, not a derivative.",
      formula: {
        label: "Order",
        latex: "\\text{highest derivative } \\frac{d^n y}{dx^n} \\;\\Rightarrow\\; \\text{order} = n",
      },
      authoredExample: {
        prompt: "Find the order of \\(\\dfrac{d^4y}{dx^4} - \\sin x\\left(\\dfrac{d^2y}{dx^2}\\right)^5 + y = 0\\).",
        steps: [
          "The derivatives present are \\(\\dfrac{d^4y}{dx^4}\\) and \\(\\dfrac{d^2y}{dx^2}\\).",
          "The highest is \\(\\dfrac{d^4y}{dx^4}\\), a fourth derivative.",
          "The fifth power on \\(\\dfrac{d^2y}{dx^2}\\) and the factor \\(\\sin x\\) do not affect the order.",
        ],
        answer: "Order 4",
      },
      selfCheckExample: {
        prompt: "Find the order of \\(\\left(\\dfrac{dy}{dx}\\right)^5 - 7y = \\cos x\\).",
        steps: ["The only derivative is \\(\\dfrac{dy}{dx}\\), a first derivative. The 5 is a power."],
        answer: "Order 1",
      },
      practiceSet: [
        { prompt: "Find the order of \\(\\dfrac{dy}{dx} + \\cos y = 0\\).", answer: "Order 1" },
        { prompt: "Find the order of \\(y''' - (y')^4 = 0\\).", answer: "Order 3" },
      ],
      pyqExampleId: "2b9bcbd7-ff71-4c71-b5ba-80c2e8799b99",
      traps: [
        {
          title: "Picking \"not defined\" for the order",
          body: "Only the degree can fail to exist. The order of any differential equation is a positive integer, so an option \"not defined\" or 0 is a distractor.",
        },
        {
          title: "Reading a coefficient as part of the order",
          body: "In \\(5x^3\\dfrac{dy}{dx} = y\\) the 3 belongs to \\(x^3\\), a coefficient. The order is 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmde-degree",
      name: "Finding the degree, and when it exists",
      intuition:
        "First pick out the highest derivative, then look only at the power it is raised to. A factor of y or x multiplying it does not change that power.",
      definition:
        "- The degree is defined only when the equation is a **polynomial equation in its derivatives**.\n" +
        "- **Degree**: the highest power (a positive integer only) of the highest order derivative.\n" +
        "- A product such as \\(xy\\,\\dfrac{d^2y}{dx^2}\\) still has \\(\\dfrac{d^2y}{dx^2}\\) to the first power: x and y are not derivatives.\n" +
        "- If a derivative sits inside sin, tan, log or an exponential, the degree is **not defined**. The order still is.\n" +
        "- Order and degree (if defined) of a differential equation are always positive integers.",
      formula: {
        label: "Degree",
        latex: "\\left(\\frac{d^n y}{dx^n}\\right)^m + (\\text{lower terms}) = 0 \\;\\Rightarrow\\; \\text{order } n,\\ \\text{degree } m",
      },
      authoredExample: {
        prompt:
          "Find the order and degree of \\(\\left(\\dfrac{d^3y}{dx^3}\\right)^2 + x\\left(\\dfrac{d^2y}{dx^2}\\right)^5 - y\\dfrac{dy}{dx} = 0\\).",
        steps: [
          "The highest derivative is \\(\\dfrac{d^3y}{dx^3}\\), so the order is 3.",
          "Every derivative appears as a whole number power, so the equation is a polynomial in them and the degree is defined.",
          "\\(\\dfrac{d^3y}{dx^3}\\) carries the power 2. The 5 is on a lower derivative and is not counted.",
        ],
        answer: "Order 3, degree 2",
      },
      selfCheckExample: {
        prompt: "Find the order and degree, if defined, of \\(\\dfrac{dy}{dx} - \\tan\\left(\\dfrac{dy}{dx}\\right) = 0\\).",
        steps: ["The highest derivative \\(\\dfrac{dy}{dx}\\) is inside tan, so the equation is not a polynomial in it."],
        answer: "Order 1, degree not defined",
      },
      practiceSet: [
        {
          prompt: "Find the order and degree of \\(y\\left(\\dfrac{d^3y}{dx^3}\\right)^4 + \\dfrac{dy}{dx} = 0\\).",
          answer: "Order 3, degree 4",
        },
        {
          prompt: "Find the order and degree of \\(\\left(\\dfrac{dy}{dx}\\right)^3 + 5y\\left(\\dfrac{dy}{dx}\\right)^4 = x\\).",
          answer: "Order 1, degree 4",
        },
      ],
      pyqExampleId: "edc70f88-0aa6-4bb2-bc88-56408252e1d7",
      traps: [
        {
          title: "Taking the square on y as the degree",
          body: "In \\(y^3\\dfrac{d^2y}{dx^2} + 5 = 0\\) the cube is on y, which is not a derivative. The degree is 1.",
        },
        {
          title: "Counting the power of a lower derivative",
          body: "In \\(\\dfrac{d^2y}{dx^2} + 3\\left(\\dfrac{dy}{dx}\\right)^4 = 0\\) the degree is 1. The 4 sits on the first derivative, and a quick reader writes 4.",
        },
        {
          title: "Giving only one of the two",
          body: "A question that asks for order and degree wants both numbers. Write both, each with its word (\"order 3, degree 2\"); one number alone answers only half the question.",
        },
      ],
    },
  ],
};
