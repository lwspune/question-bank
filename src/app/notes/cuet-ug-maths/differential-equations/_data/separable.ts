import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_DE_SEPARABLE_NOTE: SubtopicNote = {
  subtopicName: "Order, Degree and Separable Equations",
  title: "Order, Degree and Separable Equations",
  oneLineDefinition:
    "Reading the order and degree of a differential equation, and solving one whose variables can be separated, with or without a starting value.",
  whyItMatters:
    "This page has 9 questions, at least one every year and four in 2026. Four ask for the order and degree, three of them with a fraction or a fractional power to clear first. Five separate the variables: two name the family of curves, one matches four equations with their solutions, one asks for the general solution and one has a starting value.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmde-order-degree",
      name: "Order and degree",
      intuition:
        "The order is the highest derivative that appears: a second derivative makes the equation second order. The degree is the power of that highest derivative, but only once the equation is a polynomial in the derivatives. Roots, fractional powers and derivatives in a denominator must be cleared first, and if a derivative sits inside a sine, a log or an exponential, the degree is not defined at all.",
      definition:
        "- **Order:** the order of the highest derivative in the equation.\n" +
        "- **Degree:** the highest power of that highest derivative, after the equation is made a polynomial in the derivatives.\n" +
        "- To make it a polynomial: raise both sides to a power that clears every fractional power and root, and multiply through by any derivative in a denominator.\n" +
        "- If a derivative appears inside sin, cos, log or an exponential, the degree is **not defined**. The order still is.\n" +
        "- Order and degree are always positive whole numbers when defined: a degree like 3/2 is never the answer.",
      formula: {
        label: "Order and degree",
        latex: "\\text{order} = \\text{highest } n \\text{ with } \\frac{d^n y}{dx^n} \\text{ present}, \\qquad \\text{degree} = \\text{its highest power, as a polynomial}",
      },
      authoredExample: {
        prompt: "Find the order and degree of \\(\\Big(\\dfrac{d^3y}{dx^3}\\Big)^2 + \\Big(\\dfrac{d^2y}{dx^2}\\Big)^4 + y = x\\).",
        steps: [
          "The highest derivative is the third: order 3.",
          "It appears squared, and the equation is already a polynomial in the derivatives.",
        ],
        answer: "Order 3, degree 2",
      },
      selfCheckExample: {
        prompt: "Find the order and degree of \\(\\dfrac{d^2y}{dx^2} + \\sin\\Big(\\dfrac{dy}{dx}\\Big) = 0\\).",
        steps: [
          "Highest derivative: the second, so order 2.",
          "A derivative sits inside sin, so the equation is not a polynomial in the derivatives.",
        ],
        answer: "Order 2, degree not defined",
      },
      practiceSet: [
        { prompt: "Order and degree of \\(\\Big(\\dfrac{d^2y}{dx^2}\\Big)^3 + \\Big(\\dfrac{dy}{dx}\\Big)^4 = 0\\).", answer: "Order 2, degree 3" },
        { prompt: "Order and degree of \\(\\dfrac{dy}{dx} = \\Big(1 + \\dfrac{d^2y}{dx^2}\\Big)^{1/2}\\).", answer: "Order 2, degree 1 (square both sides)" },
        { prompt: "Order of \\(\\dfrac{d^4y}{dx^4} + \\sin\\Big(\\dfrac{d^3y}{dx^3}\\Big) = 0\\).", answer: "4 (degree not defined)" },
      ],
      pyqExampleId: "7f5bed1a-9862-4baa-96c0-7566e60891c2",
      traps: [
        {
          title: "Degree belongs to the highest derivative",
          body: "A first derivative raised to the power 4 does not make the degree 4. Read the power of the highest-order derivative only.",
        },
        {
          title: "A derivative in the denominator",
          body: "When a derivative divides another term, multiply the whole equation by it first. Its power can then rise, and that changes the degree.",
        },
        {
          title: "Inside a function, no degree",
          body: "sin(y′) or e raised to y″ cannot be written as a polynomial in the derivatives, so the degree is not defined, however simple the rest looks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmde-separable",
      name: "Separating the variables",
      intuition:
        "If the equation can be rearranged so that every y sits with dy on one side and every x with dx on the other, each side can be integrated on its own. One constant on one side is enough. With a starting value, put it in at the end to find that constant. The shape of the final equation names the family of curves.",
      definition:
        "- Rearrange to \\(f(y)\\,dy = g(x)\\,dx\\), then integrate both sides and add one constant C.\n" +
        "- A sum in an exponent splits into a product: \\(e^{x + y} = e^x e^y\\). A log of dy/dx equal to something means dy/dx is e to that power.\n" +
        "- Logs on both sides: write the constant as log c, so log|y| = log|x| + log c gives y = cx.\n" +
        "- \\(x\\,dy + y\\,dx = d(xy)\\), so x dy + y dx = 0 gives xy = c.\n" +
        "- **Starting value** \\(y(x_0) = y_0\\): put it into the general solution to find C.\n" +
        "- Families: y = cx are lines through the origin, \\(x^2 + y^2 = c\\) circles, \\(x^2 - y^2 = c\\) or xy = c hyperbolas, \\(y^2 = cx\\) parabolas.",
      formula: {
        label: "Variables separable",
        latex: "f(y)\\,dy = g(x)\\,dx \\ \\Rightarrow \\ \\int f(y)\\,dy = \\int g(x)\\,dx + C",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} = e^{x - y}\\).",
        steps: [
          "Split the exponent: \\(\\dfrac{dy}{dx} = e^x e^{-y}\\), so \\(e^y\\,dy = e^x\\,dx\\).",
          "Integrate both sides.",
        ],
        answer: "\\(e^y = e^x + C\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\((1 + x^2)\\,dy = (1 + y^2)\\,dx\\).",
        steps: [
          "Separate: \\(\\dfrac{dy}{1 + y^2} = \\dfrac{dx}{1 + x^2}\\).",
        ],
        answer: "\\(\\tan^{-1} y = \\tan^{-1} x + C\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(\\dfrac{dy}{dx} = 2xy\\).", answer: "\\(y = Ce^{x^2}\\)" },
        { prompt: "What family does \\(\\dfrac{dy}{dx} = -\\dfrac{x}{y}\\) give?", answer: "Circles x² + y² = C, centred at the origin" },
        { prompt: "Solve \\(\\dfrac{dy}{dx} = 2x\\) with y(0) = 3.", answer: "\\(y = x^2 + 3\\)" },
      ],
      pyqExampleId: "21092669-214e-4f10-91e5-aa33aa446a2d",
      traps: [
        {
          title: "Starting value last",
          body: "Integrate first and keep the constant, then put in the starting value. Putting it in before integrating loses the constant you need.",
        },
        {
          title: "Every y goes with dy",
          body: "Before integrating, check that no x is left on the dy side and no y on the dx side. A stray factor makes both integrals wrong.",
        },
        {
          title: "Name the curve from the final form",
          body: "x² − y² = c is a hyperbola, not a circle; only a plus sign with equal coefficients gives a circle.",
        },
      ],
    },
  ],
};
