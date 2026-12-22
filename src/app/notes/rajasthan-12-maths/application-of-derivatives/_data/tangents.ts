import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_AD_TANGENTS_NOTE: SubtopicNote = {
  subtopicName: "Tangents and Normals",
  title: "Tangents and Normals",
  oneLineDefinition:
    "The slope of the tangent to a curve at a point is dy/dx there; the tangent is the line through the point with that slope, and the normal is the line through it at right angles.",
  whyItMatters:
    "2 questions, one in 2020 and one in 2023. The 2023 paper asked for the slope of the tangent to y = 3x⁴ − 4x at x = 4 as a fill in the blank. The 2020 paper, set on the old RBSE syllabus, asked for the normals to 2x² − y² = 14 that are parallel to the line x + 3y = 6. The present NCERT book has dropped the Tangents and Normals section, and the 2025 and 2026 papers asked nothing from it, so give this page less time than the others.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmad-slope",
      name: "Slope of the tangent and of the normal",
      intuition:
        "Zoom in far enough on a smooth curve and it looks like a straight line. The slope of that line is the derivative at the point. The normal stands at right angles to it, so its slope is the negative reciprocal.",
      definition:
        "- Slope of the tangent at \\((x_1, y_1)\\): \\(m = \\left.\\dfrac{dy}{dx}\\right|_{(x_1, y_1)}\\).\n" +
        "- Slope of the normal: \\(-\\dfrac{1}{m}\\) (when \\(m \\ne 0\\)).\n" +
        "- Tangent parallel to the x-axis: \\(\\dfrac{dy}{dx} = 0\\) at that point.\n" +
        "- For a curve not solved for y, differentiate every term with respect to x and use \\(\\dfrac{d}{dx}(y^2) = 2y\\dfrac{dy}{dx}\\).\n" +
        "- The present NCERT book dropped this section; the 2023 Rajasthan paper still asked a slope, a one-mark blank.",
      formula: {
        label: "Slopes at a point",
        latex: "m_{\\text{tangent}} = \\left.\\frac{dy}{dx}\\right|_{x = x_1}, \\qquad m_{\\text{normal}} = -\\frac{1}{m_{\\text{tangent}}}",
      },
      authoredExample: {
        prompt: "Find the slope of the tangent to the curve \\(y = x^3 - 5x + 2\\) at \\(x = -1\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = 3x^2 - 5\\).",
          "At \\(x = -1\\): \\(3 \\times 1 - 5 = -2\\).",
        ],
        answer: "\\(-2\\)",
      },
      selfCheckExample: {
        prompt: "Find the slope of the normal to the curve \\(y = 2x^2 + 5x\\) at \\(x = 1\\).",
        steps: ["Tangent slope \\(= 4x + 5 = 9\\) at \\(x = 1\\).", "Normal slope \\(= -\\dfrac{1}{9}\\)."],
        answer: "\\(-\\dfrac{1}{9}\\)",
      },
      practiceSet: [
        {
          prompt: "Find the point on the curve \\(y = x^2 - 6x + 1\\) at which the tangent is parallel to the x-axis.",
          answer: "\\(2x - 6 = 0\\) gives \\(x = 3\\), \\(y = -8\\): the point \\((3, -8)\\)",
        },
        { prompt: "Find the slope of the tangent to the circle \\(x^2 + y^2 = 13\\) at \\((2, 3)\\).", answer: "\\(\\dfrac{dy}{dx} = -\\dfrac{x}{y} = -\\dfrac{2}{3}\\)" },
      ],
      pyqExampleId: "7f952036-cf68-4187-ac25-9cbe2a813d18",
      traps: [
        {
          title: "The height for the slope",
          body: "On \\(y = x^4 - 5x\\) at \\(x = 2\\) the height is \\(16 - 10 = 6\\), but the slope is \\(4x^3 - 5 = 27\\). A blank that asks for the slope wants the derivative's value.",
        },
        {
          title: "The normal's slope with the wrong sign",
          body: "If the tangent slope is 5, the normal slope is \\(-\\dfrac{1}{5}\\), not \\(\\dfrac{1}{5}\\) and not \\(-5\\). The two slopes must multiply to \\(-1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmad-normalline",
      name: "Equations of the tangent and the normal, and lines parallel to a given line",
      intuition:
        "A line needs a point and a slope. When the question gives the point, the derivative gives the slope. When it gives only a direction (parallel to some line), turn it round: fix the slope first, then find the points on the curve that have it.",
      definition:
        "- Tangent at \\((x_1, y_1)\\): \\(y - y_1 = m(x - x_1)\\). Normal: \\(y - y_1 = -\\dfrac{1}{m}(x - x_1)\\).\n" +
        "- The slope of \\(ax + by + c = 0\\) is \\(-\\dfrac{a}{b}\\). Parallel lines have equal slopes; perpendicular slopes multiply to \\(-1\\).\n" +
        "- **Parallel to a given line:** set the tangent slope (or the normal slope) equal to the line's slope, solve together with the curve to get the point or points, then write a line through each one.\n" +
        "- A curve such as \\(ax^2 - by^2 = c\\) often gives two points, so two lines: write both.\n" +
        "- This was asked on the 2020 paper (old RBSE syllabus); the present NCERT book drops it.",
      formula: {
        label: "Point-slope form",
        latex: "y - y_1 = m(x - x_1)",
      },
      authoredExample: {
        prompt: "Find the equation of the tangent to the curve \\(y = x^2 - 5x + 8\\) which is parallel to the line \\(5x - y + 1 = 0\\).",
        steps: [
          "The line \\(5x - y + 1 = 0\\) is \\(y = 5x + 1\\), with slope 5.",
          "\\(\\dfrac{dy}{dx} = 2x - 5\\). Setting \\(2x - 5 = 5\\) gives \\(x = 5\\).",
          "On the curve, \\(y = 25 - 25 + 8 = 8\\), so the point is \\((5, 8)\\).",
          "Tangent: \\(y - 8 = 5(x - 5)\\), that is \\(y = 5x - 17\\).",
        ],
        answer: "\\(5x - y - 17 = 0\\)",
      },
      selfCheckExample: {
        prompt: "Find the equation of the normal to the curve \\(y = x^2 - x\\) at the point \\((4, 12)\\).",
        steps: [
          "Tangent slope \\(= 2x - 1 = 7\\) at \\(x = 4\\), so the normal slope is \\(-\\dfrac{1}{7}\\).",
          "\\(y - 12 = -\\dfrac{1}{7}(x - 4)\\), so \\(7y - 84 = -x + 4\\).",
        ],
        answer: "\\(x + 7y = 88\\)",
      },
      practiceSet: [
        { prompt: "Find the equation of the tangent to the curve \\(y = x^2 + 1\\) at the point \\((1, 2)\\).", answer: "Slope 2: \\(y - 2 = 2(x - 1)\\), that is \\(y = 2x\\)" },
        {
          prompt: "Find the point on the curve \\(y = x^2\\) at which the tangent is perpendicular to the line \\(x + 4y = 1\\).",
          answer: "The line's slope is \\(-\\dfrac{1}{4}\\), so the tangent slope is 4: \\(2x = 4\\), the point \\((2, 4)\\)",
        },
      ],
      pyqExampleId: "350e2c06-a98b-4933-a1b8-117fa5c59af4",
      traps: [
        {
          title: "Setting the tangent slope when the normal is parallel",
          body: "For a NORMAL parallel to \\(2x + y = 3\\), set the normal slope \\(-\\dfrac{1}{m} = -2\\), which makes the tangent slope \\(m = \\dfrac{1}{2}\\). Setting \\(m = -2\\) finds the wrong points.",
        },
        {
          title: "Differentiating y² as 2y",
          body: "In an implicit curve, \\(\\dfrac{d}{dx}(y^2) = 2y\\dfrac{dy}{dx}\\). Writing only 2y loses the slope altogether.",
        },
        {
          title: "Stopping at one point",
          body: "Solving for \\(x^2\\) gives \\(x = \\pm\\) a value. Each sign gives its own point and its own line, and the question asks for normals in the plural.",
        },
      ],
    },
  ],
};
