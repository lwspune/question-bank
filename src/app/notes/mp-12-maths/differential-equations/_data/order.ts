import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_DE_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Order and Degree of a Differential Equation",
  title: "Order and Degree of a Differential Equation",
  oneLineDefinition:
    "The order counts the highest derivative in the equation; the degree is the power that highest derivative carries, defined only when the equation is a polynomial in its derivatives.",
  whyItMatters:
    "4 questions, all one-mark objective parts. One equation, xy·y″ + x(y′)² − y·y′ = 0 (NCERT's Example 1(ii)), was set three times: a true or false line on its order in 2023, a one-word answer on its degree in 2024 and a blank on its degree in 2026. The 2026 paper added a true or false line: order and degree, when defined, are always positive integers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmde-highest",
      name: "Reading the order",
      intuition:
        "Look along the equation for the derivative with the most d's on top. Its order is the order of the whole equation. Powers, products and the number of terms do not matter here.",
      definition:
        "- **Order**: the order of the highest order derivative of the dependent variable with respect to the independent variable in the equation.\n" +
        "- \\(\\dfrac{dy}{dx}\\) (or \\(y'\\)) is first order, \\(\\dfrac{d^2y}{dx^2}\\) (or \\(y''\\)) is second order, \\(\\dfrac{d^3y}{dx^3}\\) is third order.\n" +
        "- A product such as \\(y\\dfrac{dy}{dx}\\) or a power such as \\(\\left(\\dfrac{dy}{dx}\\right)^4\\) is still a first order term.",
      formula: {
        label: "Order",
        latex: "\\text{order} = n, \\text{ where } \\frac{d^n y}{dx^n} \\text{ is the highest derivative present}",
      },
      authoredExample: {
        prompt: "Find the order of \\(\\left(\\dfrac{dy}{dx}\\right)^4 + x^2\\dfrac{d^3y}{dx^3} - 7y = \\cos x\\).",
        steps: [
          "The derivatives present are \\(\\dfrac{dy}{dx}\\) and \\(\\dfrac{d^3y}{dx^3}\\).",
          "The highest of them is \\(\\dfrac{d^3y}{dx^3}\\), a third derivative.",
          "The fourth power on \\(\\dfrac{dy}{dx}\\) does not change the order.",
        ],
        answer: "Order 3",
      },
      selfCheckExample: {
        prompt: "Find the order of \\(y''' + 5(y'')^2 + y = 0\\).",
        steps: ["The highest derivative is \\(y'''\\)."],
        answer: "Order 3",
      },
      practiceSet: [
        { prompt: "Find the order of \\(\\dfrac{dy}{dx} = 3x^2 + y\\).", answer: "Order 1" },
        { prompt: "Find the order of \\(\\dfrac{d^2y}{dx^2} + \\left(\\dfrac{dy}{dx}\\right)^5 = 0\\).", answer: "Order 2" },
      ],
      pyqExampleId: "fdc7c652-4b98-48dd-8617-876487ba6c50",
      traps: [
        {
          title: "Reading the biggest power as the order",
          body: "In \\(y'' + (y')^3 = 0\\) the 3 is a power, not an order. The order is 2, because \\(y''\\) is the highest derivative.",
        },
        {
          title: "Counting terms",
          body: "An equation with four derivative terms is not of order 4. Only the highest derivative decides the order.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmde-power",
      name: "Reading the degree, and when it is defined",
      intuition:
        "Find the highest derivative first, then read only its power. Lower derivatives can carry any power they like; they do not set the degree.",
      definition:
        "- The degree is defined only when the equation is a **polynomial equation in the derivatives** \\(y', y'', y''', \\ldots\\).\n" +
        "- **Degree**: the highest power (a positive whole number) of the highest order derivative in it.\n" +
        "- If a derivative sits inside sin, cos, log or e, as in \\(y' + \\sin(y') = 0\\), the degree is **not defined**.\n" +
        "- A function of y itself, such as \\(\\sin^2 y\\), does not stop the degree being defined; only a derivative inside a function does.\n" +
        "- Order and degree (if defined) of a differential equation are always positive integers. So a true or false line saying this is **True**.",
      formula: {
        label: "Degree",
        latex: "\\left(\\frac{d^n y}{dx^n}\\right)^m + (\\text{lower derivatives}) = 0 \\;\\Rightarrow\\; \\text{order } n,\\ \\text{degree } m",
      },
      authoredExample: {
        prompt: "Find the order and degree of \\(\\left(\\dfrac{d^2y}{dx^2}\\right)^3 + 4\\left(\\dfrac{dy}{dx}\\right)^5 - y = 0\\).",
        steps: [
          "The highest derivative is \\(\\dfrac{d^2y}{dx^2}\\), so the order is 2.",
          "The equation is a polynomial in \\(y'\\) and \\(y''\\), so the degree is defined.",
          "\\(\\dfrac{d^2y}{dx^2}\\) is raised to the power 3. The 5 belongs to the first derivative and is ignored.",
        ],
        answer: "Order 2, degree 3",
      },
      selfCheckExample: {
        prompt: "Find the order and degree, if defined, of \\(\\dfrac{d^2y}{dx^2} + \\cos\\left(\\dfrac{dy}{dx}\\right) = 0\\).",
        steps: ["\\(\\dfrac{dy}{dx}\\) sits inside cos, so the equation is not a polynomial in its derivatives."],
        answer: "Order 2, degree not defined",
      },
      practiceSet: [
        { prompt: "Find the degree of \\(\\left(\\dfrac{dy}{dx}\\right)^2 + y = e^x\\).", answer: "2" },
        { prompt: "Find the order and degree of \\(y''' + 2y'' + y' = 0\\).", answer: "Order 3, degree 1" },
        { prompt: "True or false: the degree of \\(y'' + \\log(y') = 0\\) is 1.", answer: "False: \\(y'\\) is inside log, so the degree is not defined" },
      ],
      pyqExampleId: "6b5c9479-f120-4f81-915b-3609c6b8a051",
      traps: [
        {
          title: "Taking the power of a lower derivative",
          body: "In \\(y''' + (y')^6 = 0\\) the degree is 1, the power of \\(y'''\\). The 6 is on the first derivative, and a hurried student writes 6.",
        },
        {
          title: "Giving a degree that does not exist",
          body: "For \\(y'' + e^{y'} = 0\\) write \"not defined\", not 1. The order is still 2.",
        },
        {
          title: "Calling the positive-integer statement false",
          body: "Order and degree, when defined, can never be 0, a fraction or negative. The statement in the 2026 paper is True.",
        },
      ],
    },
  ],
};
