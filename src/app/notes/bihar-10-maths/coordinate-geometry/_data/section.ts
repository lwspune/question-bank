import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_CG_SECTION_NOTE: SubtopicNote = {
  subtopicName: "Section Formula and Ratio of Division",
  title: "The Section Formula, the Mid-point and the Centroid",
  oneLineDefinition:
    "To find the point P that splits the segment from A(x₁, y₁) to B(x₂, y₂) so that AP : PB = m₁ : m₂, take x = (m₁x₂ + m₂x₁)/(m₁ + m₂) and y in the same pattern. Equal parts, 1 : 1, give the mid-point.",
  whyItMatters:
    "8 questions: three in 2024 and five in 2025, none in 2026. The two written ones find the point dividing a segment in the ratio 2 : 3 (2025) and the ratio in which a given point divides a segment (2024). The six MCQs ask for a mid-point, the other end of a segment from its mid-point, the centre from the ends of a diameter, an unknown from a mid-point, and twice the centroid of a triangle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmcg-divide",
      name: "The dividing point, and the ratio of division",
      intuition:
        "The dividing point lies nearer the end that has the smaller part of the ratio. In the formula the parts cross over: m₁, the part next to A, multiplies B's coordinates, and m₂ multiplies A's.",
      definition:
        "- \\(P\\) divides \\(AB\\) internally with \\(AP : PB = m_1 : m_2\\), where \\(A(x_1, y_1)\\) and \\(B(x_2, y_2)\\).\n" +
        "- \\(x = \\dfrac{m_1x_2 + m_2x_1}{m_1 + m_2}\\) and \\(y = \\dfrac{m_1y_2 + m_2y_1}{m_1 + m_2}\\).\n" +
        "- **To find the ratio:** call it \\(k : 1\\) and use the x-coordinate you know to get an equation in \\(k\\). Solve, check with y, then write the ratio in whole numbers: \\(\\tfrac{3}{4} : 1 = 3 : 4\\).\n" +
        "- **Points of trisection** divide the segment in the ratios \\(1 : 2\\) and \\(2 : 1\\).\n" +
        "- Where an axis cuts the segment, the cutting point has y = 0 (on the x-axis) or x = 0 (on the y-axis).",
      formula: {
        label: "Section formula",
        latex: "P = \\left(\\frac{m_1x_2 + m_2x_1}{m_1 + m_2},\\; \\frac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)",
      },
      authoredExample: {
        prompt: "Find the point \\(P\\) on the segment from \\(A(-5, 2)\\) to \\(B(11, 10)\\) with \\(AP : PB = 3 : 5\\).",
        steps: [
          "\\(m_1 = 3\\), \\(m_2 = 5\\), so \\(m_1 + m_2 = 8\\).",
          "\\(x = \\dfrac{3 \\times 11 + 5 \\times (-5)}{8} = \\dfrac{33 - 25}{8} = 1\\).",
          "\\(y = \\dfrac{3 \\times 10 + 5 \\times 2}{8} = \\dfrac{40}{8} = 5\\).",
        ],
        answer: "\\((1, 5)\\)",
      },
      selfCheckExample: {
        prompt: "In what ratio does the point \\((0, -5)\\) divide the join of \\((-10, 5)\\) and \\((5, -10)\\)?",
        steps: [
          "Take the ratio as \\(k : 1\\): \\(\\dfrac{5k - 10}{k + 1} = 0\\).",
          "\\(5k - 10 = 0\\), so \\(k = 2\\).",
          "Check with y: \\(\\dfrac{2 \\times (-10) + 1 \\times 5}{3} = \\dfrac{-15}{3} = -5\\).",
        ],
        answer: "\\(2 : 1\\)",
      },
      practiceSet: [
        { prompt: "Which point cuts the segment from \\((-2, 6)\\) to \\((10, 0)\\) in the ratio \\(1 : 2\\)?", answer: "\\((2, 4)\\)" },
        { prompt: "Find the two points that cut the segment from \\((-6, 2)\\) to \\((3, 8)\\) into three equal parts.", answer: "\\((-3, 4)\\) and \\((0, 6)\\)" },
        {
          prompt: "In what ratio does the x-axis divide the join of \\((3, -6)\\) and \\((-1, 2)\\)? Find the point of division.",
          answer: "\\(3 : 1\\), at the point \\((0, 0)\\)",
        },
      ],
      pyqExampleId: "00f8ac23-7fd4-4c8a-bde6-673e59c57776",
      traps: [
        {
          title: "Crossed weights",
          body: "\\(m_1\\) goes with the SECOND point's coordinates. Writing \\(m_1x_1 + m_2x_2\\) gives a point on the wrong side of the middle.",
        },
        {
          title: "Leaving the ratio as a fraction",
          body: "\\(k = \\tfrac{3}{5}\\) means the ratio is \\(3 : 5\\). Write it in whole numbers; \\(\\tfrac{3}{5} : 1\\) is not a finished answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmcg-midpoint",
      name: "The mid-point, and the centre of a circle",
      intuition:
        "The mid-point is the average of the two ends: halfway across and halfway up. Every diameter passes through the centre and is cut in half there, so the centre is the mid-point of a diameter's two ends.",
      definition:
        "- Mid-point of \\((x_1, y_1)\\) and \\((x_2, y_2)\\): \\(\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)\\), the section formula with equal parts, \\(1 : 1\\).\n" +
        "- **Centre of a circle:** it is the mid-point of the two ends of any diameter.\n" +
        "- **The other end from the mid-point:** if \\(M(h, k)\\) is the mid-point and \\(A(x_1, y_1)\\) is one end, the other end is \\((2h - x_1, 2k - y_1)\\).\n" +
        "- **An unknown inside a coordinate:** set that coordinate of the mid-point equal to the given value and solve.\n" +
        "- In a parallelogram \\(ABCD\\) the diagonals bisect each other: the mid-point of \\(AC\\) is also the mid-point of \\(BD\\).",
      formula: {
        label: "Mid-point",
        latex: "M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)",
      },
      authoredExample: {
        prompt: "A circle has its centre at \\((1, 3)\\). One end of a diameter is \\((-3, 8)\\). Where is the other end?",
        steps: [
          "Call the unknown end \\((x, y)\\). The centre sits exactly halfway along the diameter.",
          "\\(\\dfrac{-3 + x}{2} = 1\\), so \\(x = 2 + 3 = 5\\).",
          "\\(\\dfrac{8 + y}{2} = 3\\), so \\(y = 6 - 8 = -2\\).",
        ],
        answer: "\\((5, -2)\\)",
      },
      selfCheckExample: {
        prompt: "If \\(M(4, b)\\) is the mid-point of the join of \\((a, -3)\\) and \\((5, 9)\\), find \\(a\\) and \\(b\\).",
        steps: [
          "\\(\\dfrac{a + 5}{2} = 4\\), so \\(a = 3\\).",
          "\\(b = \\dfrac{-3 + 9}{2} = 3\\).",
        ],
        answer: "\\(a = 3\\) and \\(b = 3\\)",
      },
      practiceSet: [
        { prompt: "Find the mid-point of the join of \\((-9, 4)\\) and \\((3, -12)\\).", answer: "\\((-3, -4)\\)" },
        {
          prompt: "\\(ABCD\\) is a parallelogram with \\(A(2, 1)\\), \\(B(7, 3)\\) and \\(C(10, 8)\\), in that order. Find the fourth vertex \\(D\\).",
          answer: "\\((5, 6)\\)",
        },
        {
          prompt: "Write True or False: the mid-point of \\((3, 7)\\) and \\((9, 1)\\) is \\((3, 3)\\).",
          answer: "False. It is \\((6, 4)\\).",
        },
      ],
      pyqExampleId: "de968e06-ccdc-44b5-a07c-f6b74454df53",
      traps: [
        {
          title: "Halving the difference",
          body: "The mid-point of \\((1, 8)\\) and \\((7, 2)\\) is \\((4, 5)\\). Halving the differences gives \\((3, -3)\\), which is not even on the segment.",
        },
        {
          title: "Averaging the centre with the given end",
          body: "When the centre and one end are given, the centre is already the middle. The other end is \\((2h - x_1, 2k - y_1)\\), not the average of the two points you were given.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmcg-centroid",
      name: "The centroid of a triangle",
      intuition:
        "The centroid is where the three medians of a triangle meet. Its coordinates are the averages of the three vertices: add the three x values and divide by 3, then do the same for y.",
      definition:
        "- A **median** joins a vertex to the mid-point of the opposite side. The three medians meet at the **centroid** \\(G\\).\n" +
        "- For vertices \\((x_1, y_1)\\), \\((x_2, y_2)\\) and \\((x_3, y_3)\\): \\(G = \\left(\\dfrac{x_1 + x_2 + x_3}{3}, \\dfrac{y_1 + y_2 + y_3}{3}\\right)\\).\n" +
        "- \\(G\\) divides each median in the ratio \\(2 : 1\\), counted from the vertex.\n" +
        "- The present NCERT chapter does not teach the centroid, but Bihar Board asked it as an MCQ in 2024 and 2025. It is one short formula, so learn it.",
      formula: {
        label: "Centroid of a triangle",
        latex: "G = \\left(\\frac{x_1 + x_2 + x_3}{3},\\; \\frac{y_1 + y_2 + y_3}{3}\\right)",
      },
      authoredExample: {
        prompt: "Find the centroid of the triangle with vertices \\((-7, 2)\\), \\((1, 8)\\) and \\((9, -4)\\).",
        steps: [
          "\\(x = \\dfrac{-7 + 1 + 9}{3} = \\dfrac{3}{3} = 1\\).",
          "\\(y = \\dfrac{2 + 8 + (-4)}{3} = \\dfrac{6}{3} = 2\\).",
        ],
        answer: "\\((1, 2)\\)",
      },
      selfCheckExample: {
        prompt: "Two vertices of a triangle are \\((1, -9)\\) and \\((-7, 2)\\), and its centroid is \\((-1, 1)\\). Find the third vertex.",
        steps: [
          "Let the third vertex be \\((x, y)\\). \\(\\dfrac{1 - 7 + x}{3} = -1\\), so \\(x - 6 = -3\\) and \\(x = 3\\).",
          "\\(\\dfrac{-9 + 2 + y}{3} = 1\\), so \\(y - 7 = 3\\) and \\(y = 10\\).",
        ],
        answer: "\\((3, 10)\\)",
      },
      practiceSet: [
        { prompt: "Find the centroid of the triangle with vertices \\((0, 0)\\), \\((9, 0)\\) and \\((0, 6)\\).", answer: "\\((3, 2)\\)" },
        { prompt: "Find the centroid of the triangle with vertices \\((-3, -7)\\), \\((8, 1)\\) and \\((-2, 9)\\).", answer: "\\((1, 1)\\)" },
      ],
      pyqExampleId: "769709d4-2c9b-4760-8fcd-546ecfb42dd2",
      traps: [
        {
          title: "Dividing by 2",
          body: "The centroid averages THREE vertices, so divide each sum by 3. Dividing by 2 is the mid-point rule and gives a wrong point.",
        },
        {
          title: "Mixing x and y",
          body: "Add the three x-coordinates together, and separately the three y-coordinates. Adding the x and y of one vertex gives nothing useful.",
        },
      ],
    },
  ],
};
