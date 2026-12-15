import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_AD_RATES_NOTE: SubtopicNote = {
  subtopicName: "Rates of Change, Tangents and Normals",
  title: "Rates of Change, Tangents and Normals",
  oneLineDefinition:
    "The derivative as a rate of change of one quantity with respect to another, and as the slope of a curve: tangents, normals and the angle at which two curves cut.",
  whyItMatters:
    "This page has 6 questions, four of them from 2023. Three ask for a rate of change: of an area with respect to an angle, of a surface area with respect to the radius, and of one measurement with respect to another. Three are on slopes: the slope of a curve given by a parameter, a tangent at a point, and the angle at which two curves cut.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmad-rates",
      name: "Rate of change of a quantity",
      intuition:
        "The derivative dy/dx says how fast y changes as x changes. A rate of change question names two quantities: write the first as a formula in the second, differentiate, and put in the value. When both are given in terms of a third quantity, such as a radius, divide their derivatives with respect to it.",
      definition:
        "- The rate of change of y with respect to x at \\(x = x_0\\) is \\(\\dfrac{dy}{dx}\\) at \\(x_0\\).\n" +
        "- If y and x both depend on r: \\(\\dfrac{dy}{dx} = \\dfrac{dy/dr}{dx/dr}\\).\n" +
        "- Formulas that come up: circle area \\(\\pi r^2\\), circumference \\(2\\pi r\\); sphere surface \\(4\\pi r^2\\), volume \\(\\dfrac{4}{3}\\pi r^3\\); hemisphere total surface (curved part plus base) \\(3\\pi r^2\\); triangle with sides a, b and angle θ between them, area \\(\\dfrac{1}{2}ab\\sin\\theta\\).\n" +
        "- The unit is the unit of y per unit of x: square centimetres per centimetre, or per radian when x is an angle.",
      formula: {
        label: "Rate of change through a third variable",
        latex: "\\frac{dy}{dx} = \\frac{dy/dr}{dx/dr}",
      },
      authoredExample: {
        prompt: "Find the rate of change of the area of a circle with respect to its radius when r = 5 cm.",
        steps: [
          "\\(A = \\pi r^2\\), so \\(\\dfrac{dA}{dr} = 2\\pi r\\).",
          "Put in r = 5.",
        ],
        answer: "\\(10\\pi\\) cm² per cm",
      },
      selfCheckExample: {
        prompt: "Find the rate of change of the volume of a sphere with respect to its radius when r = 3 cm.",
        steps: [
          "\\(V = \\dfrac{4}{3}\\pi r^3\\), so \\(\\dfrac{dV}{dr} = 4\\pi r^2\\).",
        ],
        answer: "\\(36\\pi\\) cm³ per cm",
      },
      practiceSet: [
        { prompt: "Rate of change of the area of a square with respect to its side, when the side is 7 cm.", answer: "14 cm² per cm" },
        { prompt: "Rate of change of the area of a circle with respect to its circumference, when r = 6 cm.", answer: "6 cm² per cm" },
        { prompt: "Rate of change of the curved surface \\(2\\pi r^2\\) of a hemisphere with respect to r, at r = 2 cm.", answer: "\\(8\\pi\\) cm² per cm" },
      ],
      pyqExampleId: "c4e22612-0ebf-4493-87be-fdf6f9ab44f1",
      traps: [
        {
          title: "With respect to what?",
          body: "Read which quantity is in the denominator. The rate of an area with respect to the circumference is not its rate with respect to the radius: divide by the rate of the circumference.",
        },
        {
          title: "Total surface includes the base",
          body: "A hemisphere's total surface is its curved part 2πr² plus the flat circle πr², which is 3πr². Using the curved part alone gives two thirds of the right rate.",
        },
        {
          title: "Angles in radians",
          body: "When the variable is an angle, the derivative of sin θ is cos θ only with θ in radians, and the rate comes out per radian.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmad-tangents",
      name: "Tangents, normals and curves that cut",
      intuition:
        "At a point of a curve, dy/dx is the slope of the tangent line there. The normal is the line through the same point at right angles to the tangent, so its slope is the negative reciprocal. Two curves meeting at a point cut at the angle between their tangents there, so comparing two slopes answers every question about how curves meet.",
      definition:
        "- Slope of the tangent at \\((x_1, y_1)\\): \\(m = \\dfrac{dy}{dx}\\) at that point. For a curve given by a parameter t, \\(m = \\dfrac{dy/dt}{dx/dt}\\).\n" +
        "- Tangent: \\(y - y_1 = m(x - x_1)\\). Normal: slope \\(-\\dfrac{1}{m}\\) through the same point.\n" +
        "- m = 0: the tangent is horizontal, the line y = y₁. dx/dt = 0 with dy/dt not 0: the tangent is vertical, the line x = x₁.\n" +
        "- Two curves through a common point with slopes m₁ and m₂ **cut at right angles** when \\(m_1 m_2 = -1\\), and **touch** when \\(m_1 = m_2\\).\n" +
        "- For a curve given implicitly, differentiate both sides and solve for dy/dx in terms of x and y.",
      formula: {
        label: "Tangent and normal at a point",
        latex: "y - y_1 = m(x - x_1), \\qquad \\text{normal: } y - y_1 = -\\frac{1}{m}(x - x_1)",
      },
      authoredExample: {
        prompt: "Find the tangent and the normal to \\(y = x^2 - 2x\\) at the point (3, 3).",
        steps: [
          "\\(\\dfrac{dy}{dx} = 2x - 2\\), which is 4 at x = 3.",
          "Tangent: \\(y - 3 = 4(x - 3)\\), that is \\(y = 4x - 9\\).",
          "Normal: slope \\(-\\dfrac{1}{4}\\), so \\(y - 3 = -\\dfrac{1}{4}(x - 3)\\), that is \\(x + 4y = 15\\).",
        ],
        answer: "Tangent y = 4x − 9, normal x + 4y = 15",
      },
      selfCheckExample: {
        prompt: "Find the slope of the normal to \\(y = x^3\\) at x = 2.",
        steps: [
          "Tangent slope: \\(3x^2 = 12\\).",
          "The normal's slope is the negative reciprocal.",
        ],
        answer: "\\(-\\dfrac{1}{12}\\)",
      },
      practiceSet: [
        { prompt: "Slope of the tangent to x = t², y = t³ at t = 1.", answer: "\\(\\dfrac{3}{2}\\)" },
        { prompt: "At which point does y = x² − 6x + 1 have a horizontal tangent?", answer: "(3, −8)" },
        { prompt: "Do y = x and y = −x cut at right angles at the origin?", answer: "Yes: 1 × (−1) = −1" },
      ],
      pyqExampleId: "5b361f3a-4b4b-4e54-81d0-b3d79f9a1a13",
      traps: [
        {
          title: "The normal's slope is not just negative",
          body: "The normal's slope is −1/m, not −m. Only for m = 1 or m = −1 do the two agree.",
        },
        {
          title: "Right angles multiply, touching matches",
          body: "Curves cut at right angles when the product of their slopes is −1 at the common point. Equal slopes mean they touch, not that they are perpendicular.",
        },
      ],
    },
  ],
};
