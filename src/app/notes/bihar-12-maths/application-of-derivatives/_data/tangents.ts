import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_AD_TANGENTS_NOTE: SubtopicNote = {
  subtopicName: "Tangents and Normals",
  title: "Tangents and Normals",
  oneLineDefinition:
    "The slope of the tangent at a point is dy/dx there; the tangent line passes through the point with that slope, and the normal is perpendicular to it.",
  whyItMatters:
    "5 questions, the most in this chapter: 1 in 2023, 1 in 2024, 1 in 2025 and 2 in 2026, two MCQs and three 2-mark answers. Four ask only for a slope, two of them on a circle x² + y² = r² by implicit differentiation. The 2026 MCQ wants the tangent line to y = x² + 4x + 1 at x = 3.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmad-slope",
      name: "Slope of the tangent",
      intuition:
        "The derivative at a point is the slope of the curve there. For y given directly, differentiate and substitute x; for a curve like a circle, differentiate both sides and solve for dy/dx.",
      definition:
        "- Slope of the tangent at \\((x_1, y_1)\\): \\(m = \\left.\\dfrac{dy}{dx}\\right|_{(x_1, y_1)}\\).\n" +
        "- Slope of the normal: \\(-\\dfrac{1}{m}\\).\n" +
        "- Implicit curve: differentiate every term with respect to x, writing \\(\\dfrac{d}{dx}(y^2) = 2y\\dfrac{dy}{dx}\\).\n" +
        "- For \\(x^2 + y^2 = r^2\\): \\(\\dfrac{dy}{dx} = -\\dfrac{x}{y}\\).",
      formula: {
        label: "Slope on a circle",
        latex: "x^2 + y^2 = r^2 \\;\\Rightarrow\\; \\frac{dy}{dx} = -\\frac{x}{y}",
      },
      authoredExample: {
        prompt: "Find the slope of the tangent to \\(x^2 + y^2 = 25\\) at \\((3, 4)\\).",
        steps: [
          "\\(2x + 2y\\dfrac{dy}{dx} = 0\\), so \\(\\dfrac{dy}{dx} = -\\dfrac{x}{y}\\).",
          "At \\((3, 4)\\): \\(-\\dfrac{3}{4}\\).",
        ],
        answer: "\\(-\\dfrac{3}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Find the slope of the tangent to \\(y = x^2 + 5x\\) at \\(x = 1\\).",
        steps: ["\\(2x + 5\\) at \\(x = 1\\)."],
        answer: "7",
      },
      practiceSet: [
        { prompt: "Find the slope of the normal to \\(y = x^3\\) at \\(x = 1\\).", answer: "\\(-\\dfrac{1}{3}\\)" },
        { prompt: "Find the slope of the tangent to \\(y = \\cos x\\) at \\(x = \\dfrac{\\pi}{2}\\).", answer: "\\(-1\\)" },
      ],
      pyqExampleId: "e6069938-7e82-47f0-9625-f2a998b89730",
      traps: [
        {
          title: "Slope of the normal for the tangent",
          body: "For \\(y = 2x^2 + 3\\sin x\\) at \\(x = 0\\) the tangent slope is 3. The printed \\(-\\dfrac{1}{3}\\) is the normal's slope.",
        },
        {
          title: "Dropping the minus in −x/y",
          body: "From \\(2x + 2y\\dfrac{dy}{dx} = 0\\), \\(\\dfrac{dy}{dx} = -\\dfrac{x}{y}\\). At \\((1, \\sqrt{2})\\) on \\(x^2 + y^2 = 3\\) the slope is \\(-\\dfrac{1}{\\sqrt{2}}\\), negative.",
        },
        {
          title: "Substituting before differentiating",
          body: "Put x in after finding \\(\\dfrac{dy}{dx}\\). Putting \\(x = 2\\) into \\(y = x^3 - x + 1\\) first gives the height 7, not the slope 11.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmad-tangentline",
      name: "Equation of the tangent and the normal",
      intuition:
        "A line needs a point and a slope. Get the point from the curve, the slope from the derivative, and use the point-slope form.",
      definition:
        "- Find \\(y_1\\) by putting \\(x_1\\) into the curve.\n" +
        "- Tangent: \\(y - y_1 = m(x - x_1)\\).\n" +
        "- Normal: \\(y - y_1 = -\\dfrac{1}{m}(x - x_1)\\).\n" +
        "- Rearrange to match the options, keeping track of signs.",
      formula: {
        label: "Tangent at (x₁, y₁)",
        latex: "y - y_1 = \\left.\\frac{dy}{dx}\\right|_{(x_1, y_1)}(x - x_1)",
      },
      authoredExample: {
        prompt: "Find the tangent to \\(y = x^2 - 2x + 5\\) at \\(x = 2\\).",
        steps: [
          "\\(y_1 = 4 - 4 + 5 = 5\\); slope \\(2x - 2 = 2\\).",
          "\\(y - 5 = 2(x - 2)\\), so \\(y = 2x + 1\\).",
        ],
        answer: "\\(2x - y + 1 = 0\\)",
      },
      selfCheckExample: {
        prompt: "Find the normal to \\(y = x^2\\) at \\((1, 1)\\).",
        steps: ["Tangent slope 2, so normal slope \\(-\\dfrac{1}{2}\\): \\(y - 1 = -\\dfrac{1}{2}(x - 1)\\)."],
        answer: "\\(x + 2y = 3\\)",
      },
      practiceSet: [
        { prompt: "Find the tangent to \\(y = x^3\\) at \\((2, 8)\\).", answer: "\\(y = 12x - 16\\)" },
        { prompt: "Find the tangent to \\(y = e^x\\) at \\(x = 0\\).", answer: "\\(y = x + 1\\)" },
      ],
      pyqExampleId: "d5aec78c-3278-44a1-9909-013b839fc0d9",
      traps: [
        {
          title: "Using x₁ for y₁",
          body: "At \\(x = 3\\) on \\(y = x^2 + 4x + 1\\) the point is \\((3, 22)\\). Its y-value must come from the curve.",
        },
        {
          title: "Sign slips when rearranging",
          body: "\\(y = 10x - 8\\) is \\(10x - y = 8\\). The options \\(10x + y = 8\\) and \\(x - 10y = 8\\) are both printed to catch a slip.",
        },
        {
          title: "Normal with the same slope",
          body: "The normal's slope is \\(-\\dfrac{1}{m}\\), the negative reciprocal, not \\(m\\) and not \\(\\dfrac{1}{m}\\).",
        },
      ],
    },
  ],
};
