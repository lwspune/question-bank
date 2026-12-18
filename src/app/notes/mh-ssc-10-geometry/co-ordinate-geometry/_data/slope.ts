import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GE_CG_SLOPE_NOTE: SubtopicNote = {
  subtopicName: "Slope of a Line",
  title: "Slope of a Line: From an Angle, From Two Points, and Its Uses",
  oneLineDefinition:
    "The slope of a line is the ratio (y₂ − y₁)/(x₂ − x₁) for any two of its points, equal to tan θ where θ is the angle the line makes with the positive direction of the X-axis; parallel lines have equal slopes.",
  whyItMatters:
    "52 questions, twenty of them from board papers. The slope from an angle of 30° or 45° came in 2016 and every year from 2024 to 2026, the slope through two points in 2017, 2019 and 2024, and collinear points or a parallelogram by slopes in 2020 and 2024. The 2017 and 2018 papers also asked the equation of a line five times, which the present book no longer teaches.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssgcg-slope-angle",
      name: "Slope as tan θ, and the slopes of the axes",
      intuition:
        "Slope measures steepness. A line making an angle θ with the positive X-axis rises tan θ for every unit it moves right.",
      definition:
        "- The tan ratio of the angle \\(\\theta\\) made by a line with the positive direction of the X-axis is the **slope** of the line: \\(m = \\tan\\theta\\).\n" +
        "- Values to remember: \\(\\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}\\), \\(\\tan 45^\\circ = 1\\), \\(\\tan 60^\\circ = \\sqrt{3}\\).\n" +
        "- A line making an **acute** angle with the X-axis has a positive slope; an **obtuse** angle gives a negative slope.\n" +
        "- The slope of the X-axis and of any line parallel to it is **zero**.\n" +
        "- The slope of the Y-axis and of any line parallel to it **cannot be determined** (\\(x_2 - x_1 = 0\\)).\n" +
        "- Every point of the Y-axis has \\(x = 0\\), so the Y-axis is the line \\(x = 0\\); the X-axis is the line \\(y = 0\\) (asked as an MCQ in 2026).",
      formula: {
        label: "Slope from the angle",
        latex: "m = \\tan\\theta",
      },
      authoredExample: {
        prompt: "A line makes an angle of \\(60^\\circ\\) with the positive direction of the X-axis. Find its slope.",
        steps: [
          "\\(m = \\tan\\theta\\)",
          "\\(m = \\tan 60^\\circ = \\sqrt{3}\\)",
        ],
        answer: "Slope = √3",
      },
      selfCheckExample: {
        prompt: "What is the slope of a line parallel to the Y-axis, and why?",
        steps: [
          "Any two of its points have the same \\(x\\) co-ordinate, so \\(x_2 - x_1 = 0\\).",
          "Division by 0 is not possible.",
        ],
        answer: "It cannot be determined",
      },
      practiceSet: [
        { prompt: "What is the slope of a line parallel to the X-axis?", answer: "0" },
        { prompt: "A line has slope 1. What angle does it make with the positive direction of the X-axis?", answer: "\\(45^\\circ\\), since \\(\\tan 45^\\circ = 1\\)" },
        { prompt: "Write the equation of the X-axis.", answer: "\\(y = 0\\)" },
        { prompt: "Find the slope of the line making an angle of \\(90^\\circ\\) with the X-axis.", answer: "It cannot be determined (\\(\\tan 90^\\circ\\) is not defined)" },
      ],
      pyqExampleId: "9f6de765-555e-4f4e-98eb-a6397488c789",
      traps: [
        {
          title: "Using sin or cos for the slope",
          body: "The slope is the tan of the angle. Options such as 1/2 and √3/2 in the board MCQs are sine and cosine values, so they are wrong.",
        },
        {
          title: "Calling the slope of the Y-axis zero",
          body: "The X-axis has slope 0. The Y-axis has a slope that cannot be determined, because \\(x_2 - x_1 = 0\\) in the denominator.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgcg-slope-points",
      name: "Slope through two points, and finding an unknown",
      intuition:
        "Rise over run: how much y changes divided by how much x changes. Keep the same point first on top and at the bottom.",
      definition:
        "- For any two points \\((x_1, y_1)\\) and \\((x_2, y_2)\\) on a line, the ratio \\(\\dfrac{y_2 - y_1}{x_2 - x_1}\\) is the same: it is the **slope** \\(m\\) (\\(x_1 \\neq x_2\\)).\n" +
        "- Taking the points in the other order gives the same slope: \\(\\dfrac{y_1 - y_2}{x_1 - x_2} = \\dfrac{y_2 - y_1}{x_2 - x_1}\\).\n" +
        "- **Unknown co-ordinate:** write the slope with the unknown, set it equal to the given slope and solve (book Ex. 3: P(k, 0), Q(−3, −2), slope \\(\\dfrac{2}{7}\\) gives \\(k = 4\\)).",
      formula: {
        label: "Slope through two points",
        latex: "m = \\frac{y_2 - y_1}{x_2 - x_1}",
      },
      authoredExample: {
        prompt: "Find the slope of the line passing through A(−2, 4) and B(6, −2).",
        steps: [
          "\\(x_1 = -2,\\; y_1 = 4,\\; x_2 = 6,\\; y_2 = -2\\)",
          "\\(m = \\dfrac{-2 - 4}{6 - (-2)} = \\dfrac{-6}{8} = -\\dfrac{3}{4}\\)",
        ],
        answer: "Slope = −3/4",
      },
      selfCheckExample: {
        prompt: "Find \\(k\\) if the slope of the line through P(\\(k\\), 3) and Q(5, −1) is 2.",
        steps: [
          "\\(\\dfrac{-1 - 3}{5 - k} = 2\\)",
          "\\(-4 = 10 - 2k\\), so \\(2k = 14\\) and \\(k = 7\\).",
        ],
        answer: "k = 7",
      },
      practiceSet: [
        { prompt: "Find the slope of the line through C(1, −4) and D(4, 5).", answer: "\\(\\dfrac{9}{3} = 3\\)" },
        { prompt: "Find the slope of the line through E(−3, −1) and F(2, −1).", answer: "\\(\\dfrac{0}{5} = 0\\)" },
        { prompt: "Find \\(k\\) if R(2, \\(k\\)), S(−1, 5) and the slope of line RS is \\(-3\\).", answer: "\\(\\dfrac{5 - k}{-3} = -3\\), so \\(k = -4\\)" },
      ],
      pyqExampleId: "3253c50d-b164-4d2c-aaad-236b8e31a374",
      traps: [
        {
          title: "Mixing the order of the points",
          body: "\\(\\dfrac{y_2 - y_1}{x_1 - x_2}\\) flips the sign of the answer. Subtract in the same order on top and at the bottom.",
        },
        {
          title: "x over y",
          body: "Slope is the change in y divided by the change in x. Writing it upside down gives the wrong value for every line except slope 1 or −1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgcg-parallel-collinear",
      name: "Parallel lines, collinear points and parallelograms by slopes",
      intuition:
        "Equal slopes mean equal angles with the X-axis, so the lines are parallel. If two such lines also share a point, they are the same line.",
      definition:
        "- Lines with the **same slope** make equal angles with the positive direction of the X-axis, so they are **parallel**.\n" +
        "- **Collinear points:** if slope of line PQ = slope of line QR **and point Q lies on both lines**, then P, Q, R are collinear.\n" +
        "- **Parallelogram:** if slope AB = slope CD and slope BC = slope DA, both pairs of opposite sides are parallel, so \\(\\square ABCD\\) is a parallelogram.\n" +
        "- **Unknown from parallel lines:** set the two slopes equal and solve.",
      formula: {
        label: "Parallel lines",
        latex: "m_1 = m_2 \\;\\Rightarrow\\; \\text{the lines are parallel}",
      },
      authoredExample: {
        prompt: "Show that P(1, 2), Q(3, 6) and R(4, 8) are collinear.",
        steps: [
          "Slope of line PQ \\(= \\dfrac{6 - 2}{3 - 1} = \\dfrac{4}{2} = 2\\)",
          "Slope of line QR \\(= \\dfrac{8 - 6}{4 - 3} = \\dfrac{2}{1} = 2\\)",
          "Slope of PQ = slope of QR, and point Q lies on both lines.",
          "\\(\\therefore\\) points P, Q, R are collinear.",
        ],
        answer: "Collinear",
      },
      selfCheckExample: {
        prompt: "Is the line through A(0, 1) and B(2, 5) parallel to the line through C(−1, −3) and D(1, 1)?",
        steps: [
          "Slope of AB \\(= \\dfrac{5 - 1}{2 - 0} = 2\\).",
          "Slope of CD \\(= \\dfrac{1 - (-3)}{1 - (-1)} = \\dfrac{4}{2} = 2\\).",
        ],
        answer: "Yes, the slopes are equal",
      },
      practiceSet: [
        { prompt: "Find \\(k\\) if PQ \\(\\parallel\\) RS, with P(0, 0), Q(2, 6), R(1, 1) and S(3, \\(k\\)).", answer: "\\(3 = \\dfrac{k - 1}{2}\\), so \\(k = 7\\)" },
        { prompt: "Are L(1, 1), M(2, 3) and N(4, 6) collinear?", answer: "Slope LM = 2, slope MN = \\(\\dfrac{3}{2}\\): not collinear" },
        { prompt: "Show that A(0, 0), B(4, 0), C(5, 2) and D(1, 2) are the vertices of a parallelogram.", answer: "Slopes AB = CD = 0 and BC = DA = 2, so both pairs of opposite sides are parallel" },
      ],
      pyqExampleId: "1a5e5bc7-69cf-40dc-b057-964c92f59a34",
      traps: [
        {
          title: "Equal slopes without the common point",
          body: "Equal slopes of PQ and QR alone only show the lines are parallel. Write 'and point Q lies on both lines' to conclude that P, Q, R are collinear.",
        },
        {
          title: "Checking only one pair of sides",
          body: "For a parallelogram both pairs of opposite sides must be parallel. Find all four slopes and compare AB with CD and BC with DA.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssgcg-line-equation",
      name: "Equation of a line (2017 and 2018 papers only)",
      intuition:
        "A line is fixed by its slope and one point on it. The equation is the rule every point (x, y) of the line obeys.",
      definition:
        "- The 2017 and 2018 board papers asked for equations of lines. **The present Balbharati book does not teach them**, so give this topic less time.\n" +
        "- **Slope and y-intercept:** \\(y = mx + c\\), where \\(m\\) is the slope and \\(c\\) the y-intercept.\n" +
        "- **Slope and one point** \\((x_1, y_1)\\): \\(y - y_1 = m(x - x_1)\\).\n" +
        "- **Two points:** find the slope first, then use either point.",
      formula: {
        label: "Point and slope",
        latex: "y - y_1 = m(x - x_1)",
      },
      authoredExample: {
        prompt: "Find the equation of the line with slope 2 passing through \\((1, 3)\\).",
        steps: [
          "\\(y - 3 = 2(x - 1)\\)",
          "\\(y - 3 = 2x - 2\\)",
          "\\(y = 2x + 1\\)",
        ],
        answer: "y = 2x + 1",
      },
      selfCheckExample: {
        prompt: "Write the slope and y-intercept of the line \\(y = -4x + 6\\).",
        steps: [
          "Compare with \\(y = mx + c\\).",
        ],
        answer: "Slope −4, y-intercept 6",
      },
      practiceSet: [
        { prompt: "Write the equation of the line with slope 5 and y-intercept 2.", answer: "\\(y = 5x + 2\\)" },
        { prompt: "Find the equation of the line through \\((1, 4)\\) and \\((3, 10)\\).", answer: "Slope 3; \\(y - 4 = 3(x - 1)\\), so \\(y = 3x + 1\\)" },
      ],
      pyqExampleId: "67d4e91b-6b72-47e7-b99a-458c7153f0a7",
      traps: [
        {
          title: "Swapping the signs in the point form",
          body: "Through \\((-1, 5)\\) the form is \\(y - 5 = m(x + 1)\\). The co-ordinates enter with their signs changed.",
        },
      ],
    },
  ],
};
