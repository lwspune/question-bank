import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_CG_SECTION_NOTE: SubtopicNote = {
  subtopicName: "Section Formula and Ratio of Division",
  title: "Section Formula, Ratio of Division and Mid-point",
  oneLineDefinition:
    "The point dividing a segment in the ratio m₁ : m₂ is a weighted average of the two end points, and the mid-point is the case where the ratio is 1 : 1.",
  whyItMatters:
    "8 questions, the busiest page of the chapter. Mid-points: a one-mark question in 2023, an MCQ in 2026, a two-mark parallelogram in 2025 and a two-mark diameter of a circle in 2026. The section formula: a two-mark dividing point in 2024, and three-mark dividing points in 2025 and 2026. In 2023 a three-mark question asked for the ratio itself.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmcg-section-formula",
      name: "The point that divides a segment in a given ratio",
      intuition:
        "The dividing point sits closer to the end with the bigger share of the ratio. In the formula, each end point is multiplied by the part of the ratio next to the OTHER end, so m₁ goes with the second point and m₂ with the first.",
      definition:
        "- For \\(A(x_1, y_1)\\), \\(B(x_2, y_2)\\) and the ratio \\(m_1 : m_2\\) (internally): \\(P = \\left(\\dfrac{m_1x_2 + m_2x_1}{m_1 + m_2}, \\dfrac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)\\).\n" +
        "- \\(m_1\\) is the part next to A, but it multiplies B's coordinates. Cross over.\n" +
        "- **Points of trisection** divide the segment in \\(1 : 2\\) and \\(2 : 1\\).\n" +
        "- **Answer layout:** write \\(m_1 : m_2\\), the formula, each coordinate on its own line, and the point.",
      formula: {
        label: "Section formula (internal division)",
        latex: "P = \\left(\\frac{m_1x_2 + m_2x_1}{m_1 + m_2}, \\frac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)",
      },
      authoredExample: {
        prompt: "Find the point which divides the join of \\(A(-2, 5)\\) and \\(B(8, -5)\\) internally in the ratio \\(3 : 2\\).",
        steps: [
          "\\(m_1 = 3\\), \\(m_2 = 2\\).",
          "\\(x = \\dfrac{3(8) + 2(-2)}{3 + 2} = \\dfrac{24 - 4}{5} = 4\\).",
          "\\(y = \\dfrac{3(-5) + 2(5)}{3 + 2} = \\dfrac{-15 + 10}{5} = -1\\).",
        ],
        answer: "\\((4, -1)\\)",
      },
      selfCheckExample: {
        prompt: "Find the point which divides the join of \\((1, 9)\\) and \\((7, 3)\\) internally in the ratio \\(1 : 2\\).",
        steps: [
          "\\(x = \\dfrac{1(7) + 2(1)}{3} = \\dfrac{9}{3} = 3\\).",
          "\\(y = \\dfrac{1(3) + 2(9)}{3} = \\dfrac{21}{3} = 7\\).",
        ],
        answer: "\\((3, 7)\\)",
      },
      practiceSet: [
        { prompt: "Find the point which divides the join of \\((0, -4)\\) and \\((10, 6)\\) internally in the ratio \\(4 : 1\\).", answer: "\\(\\left(\\dfrac{40 + 0}{5}, \\dfrac{24 - 4}{5}\\right) = (8, 4)\\)" },
        { prompt: "Find the points of trisection of the join of \\((-3, 0)\\) and \\((6, 9)\\).", answer: "Ratio \\(1 : 2\\) gives \\((0, 3)\\); ratio \\(2 : 1\\) gives \\((3, 6)\\)" },
      ],
      pyqExampleId: "1dce5f06-61bf-42fe-8f47-08384a8576f2",
      traps: [
        {
          title: "Multiplying straight across",
          body: "m₁ multiplies the SECOND point. Writing m₁x₁ + m₂x₂ puts the point nearer the wrong end; check that your answer sits closer to the end with the larger share.",
        },
        {
          title: "Dividing by the wrong total",
          body: "The bottom is m₁ + m₂ for both coordinates. For the ratio 4 : 1, divide by 5, not by 4 or by 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmcg-find-ratio",
      name: "Finding the ratio of division",
      intuition:
        "When the dividing point is given and the ratio is not, call the ratio k : 1. Then one unknown is enough: use one coordinate of the section formula to find k, and the other to check.",
      definition:
        "- Take the ratio as \\(k : 1\\), so the point is \\(\\left(\\dfrac{kx_2 + x_1}{k + 1}, \\dfrac{ky_2 + y_1}{k + 1}\\right)\\).\n" +
        "- Set the x-coordinate equal to the given x, and solve for k.\n" +
        "- Check with the y-coordinate. A full answer shows this check.\n" +
        "- Write the answer as whole numbers: \\(k = \\dfrac{3}{2}\\) gives \\(3 : 2\\).\n" +
        "- If the dividing point is on the x-axis, its y is 0; on the y-axis, its x is 0.",
      formula: {
        label: "Ratio taken as k : 1",
        latex: "x = \\frac{kx_2 + x_1}{k + 1}, \\quad y = \\frac{ky_2 + y_1}{k + 1}",
      },
      authoredExample: {
        prompt: "In what ratio does the point \\((1, 2)\\) divide the join of \\(A(-2, 5)\\) and \\(B(3, 0)\\)?",
        steps: [
          "Let the ratio be \\(k : 1\\). Then \\(1 = \\dfrac{3k - 2}{k + 1}\\).",
          "\\(k + 1 = 3k - 2\\), so \\(2k = 3\\) and \\(k = \\dfrac{3}{2}\\).",
          "Check with y: \\(\\dfrac{0 \\cdot k + 5}{k + 1} = \\dfrac{5}{\\frac{5}{2}} = 2\\). It matches.",
        ],
        answer: "\\(3 : 2\\)",
      },
      selfCheckExample: {
        prompt: "In what ratio does the x-axis divide the join of \\((1, -4)\\) and \\((6, 2)\\)? Find the point of division.",
        steps: [
          "On the x-axis \\(y = 0\\): \\(\\dfrac{2k - 4}{k + 1} = 0\\), so \\(k = 2\\). The ratio is \\(2 : 1\\).",
          "\\(x = \\dfrac{2(6) + 1}{3} = \\dfrac{13}{3}\\).",
        ],
        answer: "\\(2 : 1\\), at \\(\\left(\\dfrac{13}{3}, 0\\right)\\)",
      },
      practiceSet: [
        { prompt: "In what ratio does \\((5, 3)\\) divide the join of \\((2, 0)\\) and \\((11, 9)\\)?", answer: "\\(\\dfrac{11k + 2}{k + 1} = 5\\) gives \\(k = \\dfrac{1}{2}\\), so \\(1 : 2\\)" },
        { prompt: "In what ratio does the y-axis divide the join of \\((-6, 1)\\) and \\((2, 5)\\)?", answer: "\\(2k - 6 = 0\\) gives \\(k = 3\\), so \\(3 : 1\\)" },
      ],
      pyqExampleId: "dd128f7e-61e2-426c-943e-760609205b8b",
      traps: [
        {
          title: "Leaving k as a fraction",
          body: "k = 1/2 means the ratio is 1/2 : 1, which is written 1 : 2. Give the ratio in whole numbers, not k alone.",
        },
        {
          title: "Skipping the check",
          body: "A k found from x must also give the y of the point. If it does not, a sign has slipped; the check line also earns a mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmcg-midpoint",
      name: "Mid-points, diameters and parallelograms",
      intuition:
        "The mid-point is just the average of the two x's and the average of the two y's. Two kinds of question use it backwards: the centre of a circle is the mid-point of a diameter, and the diagonals of a parallelogram share one mid-point.",
      definition:
        "- Mid-point of \\((x_1, y_1)\\) and \\((x_2, y_2)\\) is \\(\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)\\).\n" +
        "- **Diameter:** the centre is the mid-point of its two ends. Equate each coordinate and solve for the unknown end.\n" +
        "- **Parallelogram ABCD** (vertices in order): the diagonals AC and BD bisect each other, so mid-point of AC = mid-point of BD.\n" +
        "- The length of a diameter comes from the distance formula once both ends are known.",
      formula: {
        label: "Mid-point formula",
        latex: "M = \\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)",
      },
      authoredExample: {
        prompt: "\\(C(3, -1)\\) is the centre of a circle and \\(A(7, 2)\\) is one end of a diameter AB. Find B and the length of the diameter.",
        steps: [
          "\\(\\dfrac{7 + x}{2} = 3\\) gives \\(x = -1\\); \\(\\dfrac{2 + y}{2} = -1\\) gives \\(y = -4\\). So \\(B(-1, -4)\\).",
          "\\(AB = \\sqrt{(7 + 1)^2 + (2 + 4)^2} = \\sqrt{64 + 36} = \\sqrt{100}\\).",
          "\\(AB = 10\\) units.",
        ],
        answer: "\\(B(-1, -4)\\), diameter 10 units",
      },
      selfCheckExample: {
        prompt: "\\(A(-2, 1)\\), \\(B(3, 2)\\) and \\(C(5, 6)\\) are three vertices of parallelogram ABCD, in order. Find D.",
        steps: [
          "Mid-point of AC \\(= \\left(\\dfrac{3}{2}, \\dfrac{7}{2}\\right)\\).",
          "Mid-point of BD \\(= \\left(\\dfrac{3 + x}{2}, \\dfrac{2 + y}{2}\\right)\\). Equate: \\(x = 0\\), \\(y = 5\\).",
        ],
        answer: "\\(D(0, 5)\\)",
      },
      practiceSet: [
        { prompt: "Find the mid-point of the join of \\((-5, 8)\\) and \\((9, -2)\\).", answer: "\\(\\left(\\dfrac{4}{2}, \\dfrac{6}{2}\\right) = (2, 3)\\)" },
        { prompt: "The mid-point of \\((a, 1)\\) and \\((7, b)\\) is \\((4, 3)\\). Find a and b.", answer: "\\(a + 7 = 8\\) and \\(1 + b = 6\\), so \\(a = 1\\), \\(b = 5\\)" },
      ],
      pyqExampleId: "77e93767-3727-4c08-9b93-54b85ea26f42",
      traps: [
        {
          title: "Pairing the wrong vertices",
          body: "In parallelogram ABCD the diagonals are AC and BD. Equating the mid-points of AB and CD gives nonsense, since those are sides.",
        },
        {
          title: "Radius for diameter",
          body: "If a question asks for the diameter, give the full length between the two ends. Half of it is the radius; read the last word of the question.",
        },
      ],
    },
  ],
};
