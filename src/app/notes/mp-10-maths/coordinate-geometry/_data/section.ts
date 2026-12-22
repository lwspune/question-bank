import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_CG_SECTION_NOTE: SubtopicNote = {
  subtopicName: "Section Formula and Ratio of Division",
  title: "The Section Formula and the Mid-point",
  oneLineDefinition:
    "The point dividing the join of (x₁, y₁) and (x₂, y₂) internally in the ratio m₁ : m₂ is ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂)); the ratio 1 : 1 gives the mid-point.",
  whyItMatters:
    "4 questions, all written. 2023 asked for a mid-point, 2024 and 2026 set the same question on the far end of a diameter, and 2026 asked for the point dividing a segment in the ratio 3 : 1.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmcg-sectionpt",
      name: "The point dividing a segment in a given ratio",
      intuition:
        "The dividing point sits nearer the end with the smaller share of the ratio. The formula crosses over: m₁, the share beside A, goes with B's coordinates, and m₂ goes with A's.",
      definition:
        "- \\(P\\) divides \\(AB\\) internally with \\(AP : PB = m_1 : m_2\\), where \\(A(x_1, y_1)\\) and \\(B(x_2, y_2)\\).\n" +
        "- \\(x = \\dfrac{m_1x_2 + m_2x_1}{m_1 + m_2}\\) and \\(y = \\dfrac{m_1y_2 + m_2y_1}{m_1 + m_2}\\).\n" +
        "- **Points of trisection:** the two points that divide \\(AB\\) in \\(1 : 2\\) and \\(2 : 1\\).\n" +
        "- **To find the ratio:** take it as \\(k : 1\\), put the known x-coordinate into the formula, solve for \\(k\\), and check with the y-coordinate.",
      formula: {
        label: "Section formula",
        latex: "P = \\left(\\frac{m_1x_2 + m_2x_1}{m_1 + m_2},\\; \\frac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)",
      },
      authoredExample: {
        prompt: "Find the coordinates of the point which divides the join of \\(A(-1, 6)\\) and \\(B(9, 1)\\) in the ratio \\(2 : 3\\) internally.",
        steps: [
          "\\(m_1 = 2\\), \\(m_2 = 3\\), \\(m_1 + m_2 = 5\\).",
          "\\(x = \\dfrac{2 \\times 9 + 3 \\times (-1)}{5} = \\dfrac{15}{5} = 3\\).",
          "\\(y = \\dfrac{2 \\times 1 + 3 \\times 6}{5} = \\dfrac{20}{5} = 4\\).",
        ],
        answer: "\\((3, 4)\\)",
      },
      selfCheckExample: {
        prompt: "In what ratio does \\(P(2, 5)\\) divide the join of \\(A(-2, 1)\\) and \\(B(4, 7)\\)?",
        steps: [
          "Take the ratio as \\(k : 1\\): \\(\\dfrac{4k - 2}{k + 1} = 2\\).",
          "\\(4k - 2 = 2k + 2\\), so \\(k = 2\\).",
          "Check with y: \\(\\dfrac{7 \\times 2 + 1}{3} = 5\\).",
        ],
        answer: "\\(2 : 1\\)",
      },
      practiceSet: [
        { prompt: "Find the point dividing the join of \\((0, -4)\\) and \\((6, 8)\\) in the ratio \\(1 : 2\\).", answer: "\\((2, 0)\\)" },
        { prompt: "Find the point dividing the join of \\((5, 2)\\) and \\((-5, 7)\\) in the ratio \\(3 : 2\\).", answer: "\\((-1, 5)\\)" },
        { prompt: "Find the points of trisection of the join of \\((1, -3)\\) and \\((10, 3)\\).", answer: "\\((4, -1)\\) and \\((7, 1)\\)" },
      ],
      pyqExampleId: "022c92e6-0be2-43e5-8d2a-d42c065fd77a",
      traps: [
        {
          title: "Crossed weights",
          body: "\\(m_1\\) goes with the SECOND point and \\(m_2\\) with the first. Writing \\(m_1x_1 + m_2x_2\\) puts the point near the wrong end.",
        },
        {
          title: "Reading the ratio as AP : AB",
          body: "\\(AP : PB = 1 : 2\\) means \\(AP\\) is one third of \\(AB\\), not one half. The ratio compares the two pieces, not a piece with the whole.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmcg-midpt",
      name: "The mid-point, and the ends of a diameter",
      intuition:
        "The mid-point is halfway across and halfway up, so you add the two x values and halve, then do the same for y. The centre of a circle is halfway along every diameter.",
      definition:
        "- Mid-point of \\((x_1, y_1)\\) and \\((x_2, y_2)\\): \\(\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)\\). This is the section formula with \\(1 : 1\\).\n" +
        "- The **centre of a circle is the mid-point of every diameter**.\n" +
        "- Given the centre \\(C\\) and one end \\(B\\), let the other end be \\((x, y)\\), write the mid-point of \\((x, y)\\) and \\(B\\) equal to \\(C\\), and solve each coordinate.\n" +
        "- The **diagonals of a parallelogram bisect each other**, so both diagonals have the same mid-point.",
      formula: {
        label: "Mid-point",
        latex: "M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)",
      },
      authoredExample: {
        prompt: "The centre of a circle is \\((-1, 4)\\) and one end of a diameter is \\((3, 7)\\). Find the other end.",
        steps: [
          "Let the other end be \\((x, y)\\). The centre is the mid-point of the diameter.",
          "\\(\\dfrac{x + 3}{2} = -1\\), so \\(x + 3 = -2\\) and \\(x = -5\\).",
          "\\(\\dfrac{y + 7}{2} = 4\\), so \\(y + 7 = 8\\) and \\(y = 1\\).",
        ],
        answer: "\\((-5, 1)\\)",
      },
      selfCheckExample: {
        prompt: "Find the mid-point of \\((p, -q)\\) and \\((3p, 5q)\\).",
        steps: [
          "\\(x = \\dfrac{p + 3p}{2} = 2p\\).",
          "\\(y = \\dfrac{-q + 5q}{2} = 2q\\).",
        ],
        answer: "\\((2p, 2q)\\)",
      },
      practiceSet: [
        { prompt: "Find the mid-point of \\((-7, 2)\\) and \\((3, -8)\\).", answer: "\\((-2, -3)\\)" },
        { prompt: "The mid-point of \\((4, b)\\) and \\((a, 9)\\) is \\((1, 6)\\). Find \\(a\\) and \\(b\\).", answer: "\\(a = -2\\), \\(b = 3\\)" },
        {
          prompt: "\\(A(1, 2)\\), \\(B(5, 3)\\), \\(C(8, 7)\\) and \\(D(x, y)\\) are the vertices of the parallelogram \\(ABCD\\), taken in order. Find \\(D\\).",
          answer: "\\((4, 6)\\)",
        },
      ],
      pyqExampleId: "c94d2628-1b04-449e-b663-99d6d5b9e6ec",
      traps: [
        {
          title: "Halving the difference",
          body: "The mid-point adds the coordinates and halves the sum. For \\((2, 6)\\) and \\((10, 0)\\) it is \\((6, 3)\\), not \\((4, -3)\\).",
        },
        {
          title: "Averaging the centre with an end",
          body: "In a diameter question the centre is already the middle. Averaging the centre with the given end gives a point a quarter of the way along, not the other end.",
        },
      ],
    },
  ],
};
