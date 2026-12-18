import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_AD_TANGENTS_NOTE: SubtopicNote = {
  subtopicName: "Tangents and Normals",
  title: "Tangents and Normals",
  oneLineDefinition:
    "The slope of the tangent at a point is dy/dx there; the normal is perpendicular to it, with slope −1/(dy/dx).",
  whyItMatters:
    "15 questions: 8 in 2023, 3 in 2024 and 4 in 2025, none in 2026. Nine are about slopes: of the curve or its normal at a point, the point where y² = 4x has the slope of a given line (2024 and 2025, both MCQs), the point where the tangent is a given line, the points where the normal is parallel to the x-axis, and the derivative of a vector function. Six find equations: the curve x^(2/3) + y^(2/3) = 2 at (1, 1) (the normal in 2023, tangent and normal in 2025), ay² = x³ at (am², am³) (2023, with its slope again in 2024), a parametric curve, y = cos(x + y), and a normal to x^(2/3) + y^(2/3) = a^(2/3) written with its angle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmad-slope",
      name: "Slopes of the tangent and the normal",
      intuition:
        "dy/dx at a point is the steepness of the curve there, which is the slope of the tangent. The normal crosses the tangent at right angles, so its slope is the negative reciprocal.",
      definition:
        "- Slope of the tangent at \\((x_1, y_1)\\): \\(m = \\left.\\dfrac{dy}{dx}\\right|_{(x_1, y_1)}\\).\n" +
        "- Slope of the normal: \\(-\\dfrac{1}{m}\\), when \\(m \\ne 0\\).\n" +
        "- Tangent parallel to the x-axis: \\(\\dfrac{dy}{dx} = 0\\). Tangent parallel to the y-axis, so the normal parallel to the x-axis: \\(\\dfrac{dx}{dy} = 0\\).\n" +
        "- Tangent parallel to a line of slope k: solve \\(\\dfrac{dy}{dx} = k\\), then keep only the points that lie on the curve (and on the line, if the tangent is that line).\n" +
        "- For a vector function \\(\\vec{f}(t)\\), the tangent direction at t is \\(\\vec{f}'(t)\\).",
      formula: {
        label: "Tangent and normal slopes",
        latex: "m_T = \\frac{dy}{dx}, \\qquad m_N = -\\frac{1}{m_T}",
      },
      authoredExample: {
        prompt: "Find the points on \\(y = x^3 - 3x\\) where the tangent is parallel to the x-axis.",
        steps: [
          "\\(\\dfrac{dy}{dx} = 3x^2 - 3 = 0\\) gives \\(x = \\pm 1\\).",
          "At \\(x = 1\\), \\(y = -2\\). At \\(x = -1\\), \\(y = 2\\).",
        ],
        answer: "(1, −2) and (−1, 2)",
      },
      selfCheckExample: {
        prompt: "Find the slope of the normal to \\(y = x^2 + 4x\\) at \\(x = 1\\).",
        steps: ["\\(\\dfrac{dy}{dx} = 2x + 4 = 6\\), so the normal's slope is \\(-\\tfrac{1}{6}\\)."],
        answer: "−1/6",
      },
      practiceSet: [
        { prompt: "At which point on y² = 8x is the slope of the tangent 2?", answer: "(1/2, 2)" },
        { prompt: "Slope of the tangent to y = 3x² − 2 sin x at x = 0.", answer: "−2" },
      ],
      pyqExampleId: "80614a3d-284a-44fc-881e-cd3e2f0bcef6",
      traps: [
        {
          title: "Normal slope as 1/m",
          body: "Perpendicular slopes multiply to −1, so the normal's slope is −1/m, not 1/m.",
        },
        {
          title: "A point that is not on the curve",
          body: "A root of dy/dx = k gives x. Find y from the curve, and check the point lies on it (and on the given line, if the tangent is that line).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmad-equation",
      name: "Equations of the tangent and the normal",
      intuition:
        "A line is fixed by a point and a slope. The point is given or found, the slope comes from dy/dx, and the point-slope form does the rest.",
      definition:
        "- Tangent at \\((x_1, y_1)\\): \\(y - y_1 = m(x - x_1)\\).\n" +
        "- Normal: \\(y - y_1 = -\\dfrac{1}{m}(x - x_1)\\), or \\(x - x_1 + m(y - y_1) = 0\\), which also works when \\(m = 0\\).\n" +
        "- **Implicit curves:** differentiate both sides and solve for dy/dx. For example \\(x^{2/3} + y^{2/3} = c\\) gives \\(\\dfrac{dy}{dx} = -\\left(\\dfrac{y}{x}\\right)^{1/3}\\).\n" +
        "- **Parametric curves:** \\(m = \\dfrac{dy/dt}{dx/dt}\\) at the given t, and the point is \\((x(t), y(t))\\).\n" +
        "- If the tangent must be parallel to a line, equate dy/dx to that line's slope first, then find the point.",
      formula: {
        label: "Point-slope form",
        latex: "y - y_1 = m(x - x_1), \\qquad x - x_1 + m(y - y_1) = 0",
      },
      authoredExample: {
        prompt: "Find the tangent and the normal to \\(y = x^2 - 2x + 3\\) at (2, 3).",
        steps: [
          "\\(\\dfrac{dy}{dx} = 2x - 2 = 2\\) at \\(x = 2\\).",
          "Tangent: \\(y - 3 = 2(x - 2)\\), so \\(y = 2x - 1\\).",
          "Normal: \\(y - 3 = -\\tfrac{1}{2}(x - 2)\\), so \\(x + 2y = 8\\).",
        ],
        answer: "Tangent y = 2x − 1; normal x + 2y = 8",
      },
      selfCheckExample: {
        prompt: "Find the tangent to \\(x = t^2\\), \\(y = 2t\\) at \\(t = 1\\).",
        steps: ["Point (1, 2). Slope \\(\\dfrac{2}{2t} = 1\\). Line: \\(y - 2 = x - 1\\)."],
        answer: "y = x + 1",
      },
      practiceSet: [
        { prompt: "Find the normal to y = x³ at (1, 1).", answer: "x + 3y = 4" },
        { prompt: "Find the tangent to x² + y² = 25 at (3, 4).", answer: "3x + 4y = 25" },
      ],
      pyqExampleId: "b6f63623-8eae-4c6c-9a5b-e8597d548ff6",
      traps: [
        {
          title: "dy/dx left in x and y",
          body: "For an implicit curve, dy/dx contains both x and y. Put in both coordinates of the point before writing the line.",
        },
        {
          title: "Normal to a horizontal tangent",
          body: "If m = 0 the normal is the vertical line x = x₁. −1/m fails there, so use x − x₁ + m(y − y₁) = 0.",
        },
      ],
    },
  ],
};
