import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_DE_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Order and Degree of a Differential Equation",
  title: "Order and Degree",
  oneLineDefinition:
    "The order of a differential equation is the order of its highest derivative; the degree is the power of that derivative once the equation is a polynomial in its derivatives.",
  whyItMatters:
    "18 questions, 13 of them MCQs: 4 in 2023, 6 each in 2024 and 2025, and 2 in 2026. One shape came five times (2023, twice in 2024, 2025 and 2026): (d³y/dx³)², plus a term in (d²y/dx²)³ or (dy/dx)³, plus y, equal to sin x, log x or cos x, asking for the order. The degree questions hide the answer behind a fractional power, (y + dy/dx)^(1/5), a fourth root or a cube root, to be cleared first. In 2026 the degree was asked with sin(dy/dx) in the equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmde-order",
      name: "Order of a differential equation",
      intuition:
        "Order asks one thing: what is the highest derivative present? Powers, coefficients and the right-hand side do not matter.",
      definition:
        "- The **order** is the order of the highest derivative in the equation: if \\(\\dfrac{d^3y}{dx^3}\\) is present and nothing higher, the order is 3.\n" +
        "- Powers do not change it: \\(\\left(\\dfrac{d^2y}{dx^2}\\right)^4\\) is still a second derivative.\n" +
        "- Coefficients in x (such as x², log x, sin x) and the right side do not change it either.\n" +
        "- The order is a positive integer, and it equals the number of arbitrary constants in the general solution.",
      formula: {
        label: "Order",
        latex: "\\text{order} = n, \\text{ where } \\frac{d^n y}{dx^n} \\text{ is the highest derivative present}",
      },
      authoredExample: {
        prompt: "Find the order of \\(x\\left(\\dfrac{d^2y}{dx^2}\\right)^5 + \\left(\\dfrac{dy}{dx}\\right)^3 - y = e^x\\).",
        steps: ["The highest derivative is \\(\\dfrac{d^2y}{dx^2}\\); its power 5 does not matter."],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Find the order of \\(\\dfrac{d^4y}{dx^4} + \\sin\\left(\\dfrac{d^2y}{dx^2}\\right) = 0\\).",
        steps: ["The highest derivative is the fourth."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Find the order of \\(\\left(\\dfrac{dy}{dx}\\right)^4 + y = x\\).", answer: "1" },
        { prompt: "Find the order of \\(\\dfrac{d^2y}{dx^2} + 3\\left(\\dfrac{dy}{dx}\\right)^2 + y = 0\\).", answer: "2" },
      ],
      pyqExampleId: "736c99fd-4d79-4bbb-bf74-4be4ca2383a3",
      traps: [
        {
          title: "Taking the largest power",
          body: "(dy/dx)⁵ has power 5 but order 1. Order counts derivatives, not powers.",
        },
        {
          title: "Counting a coefficient",
          body: "x³ in front of a term is not a derivative. Ignore it when finding the order.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmde-degree",
      name: "Degree of a differential equation",
      intuition:
        "Degree is the power of the highest derivative, but only after the equation is cleared of roots and fractional powers in its derivatives. If a derivative sits inside sin, log or e, the degree is not defined.",
      definition:
        "- First write the equation as a polynomial in its derivatives: raise both sides to clear any root or fractional power.\n" +
        "- The **degree** is then the power of the highest-order derivative.\n" +
        "- If a derivative appears inside a function, as in \\(\\sin\\left(\\dfrac{dy}{dx}\\right)\\), \\(e^{y'}\\) or \\(\\log y''\\), the degree is **not defined**; the order still is.\n" +
        "- For example \\(\\dfrac{d^2y}{dx^2} = \\left(1 + \\dfrac{dy}{dx}\\right)^{1/2}\\) becomes \\(\\left(\\dfrac{d^2y}{dx^2}\\right)^2 = 1 + \\dfrac{dy}{dx}\\), of degree 2.",
      formula: {
        label: "Clearing a fractional power",
        latex: "\\left(\\frac{d^2y}{dx^2}\\right)^{k} = f\\left(x, y, \\frac{dy}{dx}\\right) \\Rightarrow \\text{degree} = k",
      },
      authoredExample: {
        prompt: "Find the degree of \\(\\dfrac{d^2y}{dx^2} = \\sqrt{1 + \\dfrac{dy}{dx}}\\).",
        steps: ["Square both sides: \\(\\left(\\dfrac{d^2y}{dx^2}\\right)^2 = 1 + \\dfrac{dy}{dx}\\)."],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Find the degree of \\(\\left(\\dfrac{d^2y}{dx^2}\\right)^3 + \\left(\\dfrac{d^3y}{dx^3}\\right)^4 + y = 0\\).",
        steps: ["The highest derivative is the third, raised to the power 4."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Find the degree of \\(\\dfrac{d^3y}{dx^3} + 2\\left(\\dfrac{d^2y}{dx^2}\\right)^5 + y = 0\\).", answer: "1" },
        { prompt: "Find the degree of \\(\\dfrac{d^2y}{dx^2} + e^{dy/dx} = 0\\).", answer: "Not defined" },
      ],
      pyqExampleId: "84d3e199-7df5-43d7-83fc-33814e3e73e0",
      traps: [
        {
          title: "The largest power instead of the highest derivative",
          body: "In (d³y/dx³)² + (dy/dx)⁵ = 0 the degree is 2, the power of the third derivative, not 5.",
        },
        {
          title: "Reading the degree before clearing the root",
          body: "Remove fractional powers first. Before that, a power such as 1/5 is not a degree.",
        },
      ],
    },
  ],
};
