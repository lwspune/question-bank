import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_CG_SECTION_NOTE: SubtopicNote = {
  subtopicName: "Section Formula and Ratio of Division",
  title: "Section Formula: Mid-points, Dividing Points and the Ratio",
  oneLineDefinition:
    "The point that divides the join of two points in the ratio m₁ : m₂ is found by weighting each end's coordinates with the share of the other end; the ratio 1 : 1 gives the mid-point.",
  whyItMatters:
    "10 questions, more than any other part of the chapter, and every paper from 2023 to 2026 has one. Two are one-mark parts (a 2025 blank and a 2026 MCQ on a mid-point). The eight written ones ask for a mid-point (2023, 2026), the point dividing a segment in a ratio (2024), four equal parts (2025), the ratio in which the x-axis cuts a segment (2025), the far end of a diameter (2025) and the fourth vertex of a parallelogram, set in 2024 and again in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmcg-mid",
      name: "The mid-point of a segment",
      intuition:
        "The middle of a segment is the average of its ends: add the two x values and halve, then add the two y values and halve.",
      definition:
        "- Mid-point of \\((x_1, y_1)\\) and \\((x_2, y_2)\\): \\(\\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)\\).\n" +
        "- It is the section formula with the ratio \\(1 : 1\\).\n" +
        "- Add the coordinates, with their signs, then halve. An answer may be a fraction: leave it as one.",
      formula: {
        label: "Mid-point formula",
        latex: "M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)",
      },
      authoredExample: {
        prompt: "Find the mid-point of the line segment joining \\((-7, 2)\\) and \\((3, 10)\\).",
        steps: [
          "\\(x = \\dfrac{-7 + 3}{2} = \\dfrac{-4}{2} = -2\\).",
          "\\(y = \\dfrac{2 + 10}{2} = 6\\).",
        ],
        answer: "\\((-2, 6)\\)",
      },
      selfCheckExample: {
        prompt: "Is \\((1, 1)\\) the mid-point of the segment from \\((-2, 3)\\) to \\((4, -1)\\)?",
        steps: ["\\(\\left(\\dfrac{-2 + 4}{2}, \\dfrac{3 - 1}{2}\\right) = (1, 1)\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "For \\(A(2, -6)\\) and \\(B(-8, 0)\\), find the mid-point of AB and the length AB.", answer: "Mid-point \\((-3, -3)\\); \\(AB = \\sqrt{100 + 36} = \\sqrt{136} = 2\\sqrt{34}\\) units" },
        { prompt: "Find the mid-point of the join of \\((a, b)\\) and \\((3a, -b)\\).", answer: "\\((2a, 0)\\)" },
      ],
      pyqExampleId: "58e01fa2-998f-4ec2-934e-80b9b1ebcd7e",
      traps: [
        {
          title: "Subtracting instead of adding",
          body: "The distance formula subtracts; the mid-point formula adds. \\(\\dfrac{x_1 - x_2}{2}\\) is not a mid-point.",
        },
        {
          title: "Two negatives",
          body: "\\(-5 + (-3) = -8\\), so its half is \\(-4\\). Writing \\(-5 - (-3)\\) changes the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmcg-divide-in-ratio",
      name: "A dividing point from a given ratio",
      intuition:
        "In \\(AP : PB = 1 : 4\\), P is much nearer A. In the formula the numbers swap ends: the part touching A is used with B's coordinates, and the part touching B with A's.",
      definition:
        "- P divides AB with \\(AP : PB = m_1 : m_2\\), where \\(A(x_1, y_1)\\) and \\(B(x_2, y_2)\\).\n" +
        "- \\(x = \\dfrac{m_1 x_2 + m_2 x_1}{m_1 + m_2}\\), \\(y = \\dfrac{m_1 y_2 + m_2 y_1}{m_1 + m_2}\\).\n" +
        "- **Points of trisection:** the ratios \\(1 : 2\\) and \\(2 : 1\\).\n" +
        "- **Four equal parts:** three points, in the ratios \\(1 : 3\\), \\(1 : 1\\) (the mid-point) and \\(3 : 1\\).",
      formula: {
        label: "Section formula",
        latex: "P = \\left(\\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2},\\; \\frac{m_1 y_2 + m_2 y_1}{m_1 + m_2}\\right)",
      },
      authoredExample: {
        prompt: "P lies on AB with \\(AP : PB = 3 : 2\\), where \\(A(2, -5)\\) and \\(B(-8, 5)\\). Find P.",
        steps: [
          "\\(m_1 = 3\\), \\(m_2 = 2\\), \\(m_1 + m_2 = 5\\).",
          "\\(x = \\dfrac{3 \\times (-8) + 2 \\times 2}{5} = \\dfrac{-20}{5} = -4\\).",
          "\\(y = \\dfrac{3 \\times 5 + 2 \\times (-5)}{5} = \\dfrac{5}{5} = 1\\).",
        ],
        answer: "\\((-4, 1)\\)",
      },
      selfCheckExample: {
        prompt: "Two points cut the segment from \\((-3, 6)\\) to \\((6, -3)\\) into three equal pieces. Find both.",
        steps: [
          "Ratio \\(1 : 2\\): \\(\\left(\\dfrac{6 - 6}{3}, \\dfrac{-3 + 12}{3}\\right) = (0, 3)\\).",
          "Ratio \\(2 : 1\\): \\(\\left(\\dfrac{12 - 3}{3}, \\dfrac{-6 + 6}{3}\\right) = (3, 0)\\).",
        ],
        answer: "\\((0, 3)\\) and \\((3, 0)\\)",
      },
      practiceSet: [
        { prompt: "Find the points which divide the join of \\((-2, 2)\\) and \\((2, 10)\\) into four equal parts.", answer: "\\((-1, 4)\\), \\((0, 6)\\) and \\((1, 8)\\)" },
        { prompt: "P is one-fifth of the way from \\(A(0, 0)\\) to \\(B(10, 5)\\). Find P.", answer: "\\(AP : PB = 1 : 4\\), so \\(P = (2, 1)\\)" },
      ],
      pyqExampleId: "55f7e233-7447-48b7-a71e-1034bae19955",
      traps: [
        {
          title: "Weights not crossed",
          body: "\\(m_1\\) multiplies the SECOND point's coordinates. Writing \\(m_1 x_1 + m_2 x_2\\) lands the point near the wrong end.",
        },
        {
          title: "Four parts, four points",
          body: "Cutting a segment into four equal parts needs three points, not four. The ends are not dividing points.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmcg-which-ratio",
      name: "Finding the ratio in which a point or an axis divides a segment",
      intuition:
        "If you do not know the ratio, call it k : 1. One coordinate of the dividing point is known, so the section formula becomes a simple equation in k.",
      definition:
        "- Take the ratio as \\(k : 1\\); the point is \\(\\left(\\dfrac{k x_2 + x_1}{k + 1}, \\dfrac{k y_2 + y_1}{k + 1}\\right)\\).\n" +
        "- **Cut by the x-axis:** the point has \\(y = 0\\). **Cut by the y-axis:** it has \\(x = 0\\).\n" +
        "- Solve for k, then write the ratio in whole numbers (\\(k = \\tfrac{2}{5}\\) gives \\(2 : 5\\)).\n" +
        "- Use the other coordinate to find the point, or to check.",
      formula: {
        label: "Point dividing in the ratio k to 1",
        latex: "P = \\left(\\frac{k x_2 + x_1}{k + 1},\\; \\frac{k y_2 + y_1}{k + 1}\\right)",
      },
      authoredExample: {
        prompt: "The segment from \\((-4, 6)\\) to \\((8, -3)\\) crosses the y-axis. Find the ratio of the two pieces and the crossing point.",
        steps: [
          "On the y-axis \\(x = 0\\): \\(\\dfrac{8k - 4}{k + 1} = 0\\), so \\(k = \\dfrac{1}{2}\\).",
          "The ratio is \\(1 : 2\\).",
          "\\(y = \\dfrac{1 \\times (-3) + 2 \\times 6}{3} = \\dfrac{9}{3} = 3\\).",
        ],
        answer: "Ratio \\(1 : 2\\); the point is \\((0, 3)\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(1, 4)\\) lies on the segment from \\(A(-1, 2)\\) to \\(B(5, 8)\\). Find \\(AP : PB\\).",
        steps: [
          "\\(\\dfrac{5k - 1}{k + 1} = 1\\), so \\(4k = 2\\) and \\(k = \\tfrac{1}{2}\\).",
          "Check: \\(\\dfrac{8 + 2 \\times 2}{3} = 4\\).",
        ],
        answer: "\\(1 : 2\\)",
      },
      practiceSet: [
        { prompt: "In what ratio does the point \\((-3, k)\\) divide the join of \\((-5, -4)\\) and \\((-2, 3)\\)? Find k.", answer: "Ratio \\(2 : 1\\); \\(k = \\tfrac{2}{3}\\)" },
        { prompt: "In what ratio does the point \\((2, 1)\\) divide the join of \\((-4, -2)\\) and \\((6, 3)\\)?", answer: "\\(\\dfrac{6k - 4}{k + 1} = 2\\) gives \\(k = \\tfrac{3}{2}\\): the ratio \\(3 : 2\\)" },
      ],
      pyqExampleId: "06cd972d-5e43-4e69-bacf-ba90764e807a",
      traps: [
        {
          title: "The wrong coordinate set to zero",
          body: "A point on the x-axis has its y-coordinate 0, not its x. Mixing them up solves the wrong equation.",
        },
        {
          title: "A fraction left as the ratio",
          body: "\\(k = \\tfrac{5}{4}\\) means \\(5 : 4\\). Write the ratio in whole numbers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmcg-mid-reverse",
      name: "Using a known mid-point: diameters and parallelograms",
      intuition:
        "Here the middle is known and one end is missing. A circle's centre sits halfway along every diameter, and a parallelogram's two diagonals cross at their common middle.",
      definition:
        "- **Far end of a diameter:** the centre is the mid-point, so \\(\\dfrac{x + x_1}{2} = h\\) and \\(\\dfrac{y + y_1}{2} = k\\) for centre \\((h, k)\\).\n" +
        "- **Parallelogram ABCD (vertices in order):** AC and BD are the diagonals. They cut each other in half, so their mid-points are one and the same point.\n" +
        "- Equate x with x and y with y; each gives one unknown.",
      formula: {
        label: "Diagonals of a parallelogram bisect each other",
        latex: "\\frac{x_A + x_C}{2} = \\frac{x_B + x_D}{2}, \\quad \\frac{y_A + y_C}{2} = \\frac{y_B + y_D}{2}",
      },
      authoredExample: {
        prompt: "A diameter of a circle with centre \\((-1, 4)\\) starts at \\((3, 1)\\). Where does it end?",
        steps: [
          "Let the other end be \\((x, y)\\).",
          "\\(\\dfrac{x + 3}{2} = -1\\), so \\(x = -5\\).",
          "\\(\\dfrac{y + 1}{2} = 4\\), so \\(y = 7\\).",
        ],
        answer: "\\((-5, 7)\\)",
      },
      selfCheckExample: {
        prompt: "The point \\((3, 2)\\) is the mid-point of the join of \\(A(-1, y)\\) and \\(B(x, 6)\\). Find x and y.",
        steps: ["\\(\\dfrac{-1 + x}{2} = 3\\) and \\(\\dfrac{y + 6}{2} = 2\\)."],
        answer: "\\(x = 7\\), \\(y = -2\\)",
      },
      practiceSet: [
        { prompt: "The mid-point of the join of \\((2a, 4)\\) and \\((-2, 3b)\\) is \\((1, 2a + 1)\\). Find a and b.", answer: "\\(a = 2\\), \\(b = 2\\)" },
        { prompt: "A circle has centre \\((0, 0)\\) and one end of a diameter at \\((6, -8)\\). Find the other end and the radius.", answer: "\\((-6, 8)\\); radius 10 units" },
      ],
      pyqExampleId: "ccb5d1fd-0a8a-4d33-ac5a-4016e4e3a4d9",
      traps: [
        {
          title: "Sides used as diagonals",
          body: "With the vertices in the order A, B, C, D, the diagonals join A to C and B to D. AB and CD are sides, and their mid-points are different points.",
        },
        {
          title: "The centre taken as the far end",
          body: "The centre is halfway. To get the far end you double the centre and take away the known end: \\(x = 2h - x_1\\).",
        },
      ],
    },
  ],
};
