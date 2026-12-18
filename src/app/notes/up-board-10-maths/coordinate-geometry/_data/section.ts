import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_CG_SECTION_NOTE: SubtopicNote = {
  subtopicName: "Section Formula and Ratio of Division",
  title: "The Section Formula and the Mid-point",
  oneLineDefinition:
    "The point dividing the join of (x₁, y₁) and (x₂, y₂) in the ratio m₁ : m₂ has coordinates ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂)).",
  whyItMatters:
    "15 questions. The written ones find a point dividing a segment in a ratio, the points of trisection or the points that cut it into four equal parts, or the ratio in which a point or an axis divides it. The rest use the mid-point, including where the diagonals of a parallelogram or rhombus meet.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmcg-section",
      name: "The point dividing a segment in a ratio",
      intuition:
        "The dividing point is a weighted average of the two end points. Each end is weighted by the part of the ratio next to the OTHER end, which is why m₁ multiplies x₂.",
      definition:
        "- P divides AB with \\(AP : PB = m_1 : m_2\\):\n" +
        "- \\(P = \\left(\\dfrac{m_1x_2 + m_2x_1}{m_1 + m_2}, \\dfrac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)\\).\n" +
        "- **Trisection:** the two points divide AB in \\(1 : 2\\) and \\(2 : 1\\).\n" +
        "- **Four equal parts:** \\(1 : 3\\), the mid-point (\\(1 : 1\\)) and \\(3 : 1\\).",
      formula: {
        label: "Section formula",
        latex: "P = \\left(\\frac{m_1x_2 + m_2x_1}{m_1 + m_2},\\; \\frac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)",
      },
      authoredExample: {
        prompt: "Find the point dividing the join of \\(A(1, -2)\\) and \\(B(7, 4)\\) in the ratio \\(1 : 2\\).",
        steps: [
          "\\(m_1 = 1\\), \\(m_2 = 2\\).",
          "\\(x = \\dfrac{1 \\times 7 + 2 \\times 1}{3} = 3\\), \\(y = \\dfrac{1 \\times 4 + 2 \\times (-2)}{3} = 0\\).",
        ],
        answer: "\\((3, 0)\\)",
      },
      practiceSet: [
        { prompt: "Find the point dividing \\((2, 1)\\) and \\((8, 7)\\) in the ratio \\(2 : 1\\).", answer: "\\((6, 5)\\)" },
        { prompt: "Find the points of trisection of the join of \\((0, 0)\\) and \\((9, 6)\\).", answer: "\\((3, 2)\\) and \\((6, 4)\\)" },
      ],
      pyqExampleId: "534347ee-491b-45d7-937d-fba0ea663e03",
      traps: [
        {
          title: "Crossed weights",
          body: "m₁ goes with the SECOND point and m₂ with the first. Writing m₁x₁ + m₂x₂ puts the point at the wrong end.",
        },
        {
          title: "Only one point of trisection",
          body: "Trisection means two points, at 1 : 2 and 2 : 1. Four equal parts means three points.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmcg-ratio",
      name: "Finding the ratio of division",
      intuition:
        "Call the ratio k : 1, so there is only one unknown. One coordinate of the section formula then gives k, and the other coordinate is a check.",
      definition:
        "- Let the point divide the segment in \\(k : 1\\): its x-coordinate is \\(\\dfrac{kx_2 + x_1}{k + 1}\\).\n" +
        "- Set this equal to the known x-coordinate and solve for k; check with the y-coordinate.\n" +
        "- Write the answer as a ratio of whole numbers: \\(k = \\dfrac{2}{7}\\) gives \\(2 : 7\\).\n" +
        "- **Divided by the y-axis:** the point has \\(x = 0\\). **By the x-axis:** \\(y = 0\\).",
      formula: {
        label: "Ratio k : 1",
        latex: "\\frac{kx_2 + x_1}{k + 1} = x",
      },
      authoredExample: {
        prompt: "In what ratio does the x-axis divide the join of \\((2, -3)\\) and \\((5, 6)\\)?",
        steps: [
          "On the x-axis, \\(y = 0\\): \\(\\dfrac{6k - 3}{k + 1} = 0\\).",
          "\\(6k = 3\\), so \\(k = \\dfrac{1}{2}\\).",
        ],
        answer: "\\(1 : 2\\)",
      },
      practiceSet: [
        { prompt: "In what ratio does \\((2, 3)\\) divide the join of \\((1, 2)\\) and \\((4, 5)\\)?", answer: "\\(1 : 2\\)" },
        { prompt: "In what ratio does the y-axis divide the join of \\((-4, 1)\\) and \\((2, 7)\\)?", answer: "\\(2 : 1\\)" },
      ],
      pyqExampleId: "cd1973b5-4c28-45dc-a3a4-5959c6b7105a",
      traps: [
        {
          title: "Using the wrong coordinate for an axis",
          body: "Every point on the y-axis has x = 0, so use the x-coordinate equation when a segment is divided by the y-axis.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmcg-midpoint",
      name: "The mid-point",
      intuition:
        "The mid-point is halfway in x and halfway in y, so each coordinate is the average of the two ends.",
      definition:
        "- Mid-point of \\((x_1, y_1)\\) and \\((x_2, y_2)\\): \\(\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)\\), the section formula with \\(1 : 1\\).\n" +
        "- **Diagonals of a parallelogram (or rhombus, rectangle, square) bisect each other**, so they meet at the mid-point of either diagonal.\n" +
        "- If the mid-point is given with an unknown, equate coordinates and solve.",
      formula: {
        label: "Mid-point",
        latex: "M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)",
      },
      authoredExample: {
        prompt: "ABCD is a parallelogram with \\(A(1, 2)\\), \\(B(4, 3)\\), \\(C(6, 6)\\) and \\(D(3, 5)\\). Where do its diagonals meet?",
        steps: [
          "The diagonals bisect each other, so use the mid-point of AC.",
          "\\(\\left(\\dfrac{1 + 6}{2}, \\dfrac{2 + 6}{2}\\right)\\).",
          "Check with BD: \\(\\left(\\dfrac{4 + 3}{2}, \\dfrac{3 + 5}{2}\\right)\\), the same point.",
        ],
        answer: "\\(\\left(\\dfrac{7}{2}, 4\\right)\\)",
      },
      practiceSet: [
        { prompt: "Find the mid-point of \\((-2, 5)\\) and \\((6, -1)\\).", answer: "\\((2, 2)\\)" },
        { prompt: "The mid-point of \\((a, 4)\\) and \\((6, 8)\\) is \\((5, 6)\\). Find a.", answer: "4" },
      ],
      pyqExampleId: "e89f145b-de76-4e82-bbe9-989310e3524f",
      traps: [
        {
          title: "Using adjacent vertices",
          body: "The diagonals join opposite vertices, A with C and B with D. The mid-point of AB is not where the diagonals meet.",
        },
      ],
    },
  ],
};
