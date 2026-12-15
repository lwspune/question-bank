import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PL_GRAPHICAL_NOTE: SubtopicNote = {
  subtopicName: "Graphical Method and Nature of Solutions",
  title: "Solving by Graph, and the Three Kinds of Pair",
  oneLineDefinition:
    "Each linear equation in two variables is a straight line; the solution of the pair is the point where the two lines meet, and two lines can meet once, never (parallel) or everywhere (coincident).",
  whyItMatters:
    "47 questions, thirty-six of them from the board papers. A pair of lines to draw and solve was set every year from 2023 to 2026, and in 2026 graphical items grew to twelve, two of them asking for the area of the triangle the lines make with an axis. One-mark items ask where a line meets an axis, or which lines are parallel to an axis.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpl-graph-solve",
      name: "Solving a pair of equations by drawing",
      intuition:
        "Every point on a line satisfies its equation. The one point on both lines satisfies both equations, so it is the solution.",
      definition:
        "- For each equation, make a small **table of values**: at least **two points**, and a **third** as a check.\n" +
        "- Easy points: put \\(x = 0\\) to find where the line meets the y-axis, and \\(y = 0\\) for the x-axis.\n" +
        "- Plot the points, join them, and extend the lines.\n" +
        "- The **point of intersection** \\((x, y)\\) is the solution. **Check** it in both equations.\n" +
        "- \\(x = a\\) is a vertical line and \\(y = b\\) a horizontal line; together they meet at \\((a, b)\\).",
      formula: {
        label: "The solution on the graph",
        latex: "\\text{solution of the pair} = \\text{the point common to both lines}",
      },
      authoredExample: {
        prompt: "Solve graphically: \\(x + y = 6\\) and \\(x - y = 2\\).",
        steps: [
          "\\(x + y = 6\\): points \\((0, 6)\\), \\((6, 0)\\), \\((2, 4)\\).",
          "\\(x - y = 2\\): points \\((0, -2)\\), \\((2, 0)\\), \\((4, 2)\\).",
          "Plot and join each set. The lines meet at \\((4, 2)\\).",
          "Check: \\(4 + 2 = 6\\) and \\(4 - 2 = 2\\).",
        ],
        answer: "x = 4, y = 2",
      },
      selfCheckExample: {
        prompt: "Solve graphically: \\(y = 1\\) and \\(2x + y = 7\\).",
        steps: [
          "\\(y = 1\\) is a horizontal line through \\((0, 1)\\).",
          "\\(2x + y = 7\\) passes through \\((0, 7)\\), \\((2, 3)\\) and \\((3, 1)\\).",
          "They meet at \\((3, 1)\\).",
        ],
        answer: "x = 3, y = 1",
      },
      practiceSet: [
        { prompt: "Solve graphically: \\(x = 2\\) and \\(x + y = 5\\).", answer: "(2, 3)" },
        { prompt: "Solve graphically: \\(2x + y = 8\\) and \\(x - y = 1\\).", answer: "(3, 2)" },
        { prompt: "Where do the lines \\(x = 4\\) and \\(y = -1\\) meet?", answer: "(4, −1)" },
        { prompt: "2 pens and 1 notebook cost ₹40; 1 pen and 2 notebooks cost ₹50. Write the equations and solve.", answer: "2p + n = 40, p + 2n = 50: pen ₹10, notebook ₹20" },
      ],
      pyqExampleId: "3a273345-cede-4991-ac4e-5e155a3da6f0",
      traps: [
        {
          title: "x = a and y = b meeting at (b, a)",
          body: "The vertical line x = a and the horizontal line y = b meet at (a, b): the x-coordinate comes first (board 2023 MCQ).",
        },
        {
          title: "Reading a point off the graph without checking",
          body: "A point read from a rough sketch can be off by a square. Put it into both equations before writing it as the solution.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctmpl-nature",
      name: "Intersecting, parallel or coincident",
      intuition:
        "Two straight lines on a page can only cross once, never meet, or lie one on top of the other. Those three pictures are the three kinds of pair.",
      definition:
        "- **Intersecting** lines: exactly **one** solution; the pair is **consistent**.\n" +
        "- **Parallel** lines: **no** solution; the pair is **inconsistent**.\n" +
        "- **Coincident** lines: **infinitely many** solutions, every point of the line; the pair is **consistent** (and **dependent**).\n" +
        "- So **consistent** means intersecting **or** coincident.\n" +
        "- Two horizontal lines such as \\(y = 0\\) and \\(y = -7\\) are parallel: no solution.",
      table: {
        columns: ["Lines", "Number of solutions", "Pair is"],
        rows: [
          { cells: ["Intersecting", "Exactly one", "Consistent"] },
          { cells: ["Parallel", "None", "Inconsistent"] },
          { cells: ["Coincident", "Infinitely many", "Consistent (dependent)"] },
        ],
      },
      practiceSet: [
        { prompt: "Two lines drawn on a graph never meet. How many solutions has the pair?", answer: "None; the pair is inconsistent" },
        { prompt: "Are \\(x = 3\\) and \\(x = -2\\) consistent?", answer: "No; they are parallel vertical lines" },
        { prompt: "The lines of a pair lie one on top of the other. Describe the pair.", answer: "Consistent and dependent, infinitely many solutions" },
        { prompt: "Is the pair \\(x = 0\\) and \\(y = 5\\) consistent?", answer: "Yes; the lines meet at (0, 5)" },
      ],
      pyqExampleId: "68b78ade-d18b-416a-9fef-18bd25360e8d",
      traps: [
        {
          title: "Consistent taken to mean one solution only",
          body: "Coincident lines are consistent too, with infinitely many solutions (board 2026 MCQ); only parallel lines make a pair inconsistent (board 2025 MCQ).",
        },
        {
          title: "Two horizontal lines given a solution",
          body: "y = 0 and y = −7 never meet, so the pair has no solution (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpl-axes-triangles",
      name: "Where a line meets the axes, and triangles",
      intuition:
        "On the x-axis every point has y = 0, and on the y-axis x = 0. Those two facts give the intercepts, and with the intersection point they give the corners of a triangle.",
      definition:
        "- A line meets the **x-axis** where \\(y = 0\\), and the **y-axis** where \\(x = 0\\).\n" +
        "- \\(y = k\\) is a line **parallel to the x-axis**, \\(k\\) units above it (below if \\(k < 0\\)). \\(x = k\\) is **parallel to the y-axis**.\n" +
        "- \\(x - y = 0\\), that is \\(y = x\\), passes through the **origin**.\n" +
        "- **Triangle formed by two lines and an axis:** its corners are the point where the lines meet and the two points where they meet that axis.\n" +
        "- **Area** \\(= \\dfrac{1}{2} \\times\\) base along the axis \\(\\times\\) height, the height being the distance of the intersection point from that axis.",
      formula: {
        label: "Area of the triangle with an axis",
        latex: "\\text{Area} = \\frac{1}{2} \\times \\text{base on the axis} \\times \\text{distance of the meeting point from the axis}",
      },
      authoredExample: {
        prompt: "Draw \\(x + y = 4\\) and \\(x - y = 0\\). Find the corners and the area of the triangle they form with the x-axis.",
        steps: [
          "\\(x + y = 4\\) meets the x-axis at \\((4, 0)\\); \\(x - y = 0\\) meets it at \\((0, 0)\\).",
          "The lines meet where \\(x = y\\) and \\(2x = 4\\): at \\((2, 2)\\).",
          "Base on the x-axis \\(= 4\\); height \\(= 2\\).",
          "Area \\(= \\dfrac{1}{2} \\times 4 \\times 2 = 4\\) square units.",
        ],
        answer: "Corners (0, 0), (4, 0), (2, 2); area 4 square units",
      },
      selfCheckExample: {
        prompt: "Where does the line \\(2x + 5y = 10\\) meet the two axes?",
        steps: [
          "\\(y = 0\\): \\(2x = 10\\), so \\((5, 0)\\).",
          "\\(x = 0\\): \\(5y = 10\\), so \\((0, 2)\\).",
        ],
        answer: "x-axis at (5, 0), y-axis at (0, 2)",
      },
      practiceSet: [
        { prompt: "Write the equation of the line parallel to the x-axis and 4 units above it.", answer: "y = 4" },
        { prompt: "Write the equation of the line parallel to the y-axis and 2 units to its left.", answer: "x = −2" },
        { prompt: "Find the difference of the y-intercepts of \\(y = 3x - 1\\) and \\(y = -x + 5\\).", answer: "5 − (−1) = 6" },
        { prompt: "Find the area of the triangle formed by \\(x + y = 6\\), \\(y = x\\) and the y-axis.", answer: "Corners (0, 0), (0, 6), (3, 3): area 9 square units" },
      ],
      pyqExampleId: "4a7fe3b0-ca3f-459b-acf7-4c23e688ee75",
      traps: [
        {
          title: "Putting x = 0 to find the x-axis point",
          body: "A line crosses the x-axis where y = 0. For 2y = 4x + 5 that gives (−5/4, 0); x = 0 gives the y-axis point instead (board 2023 MCQ).",
        },
        {
          title: "Parallel to the x-axis written as x = k",
          body: "A line parallel to the x-axis keeps y fixed: 3 units below it is y = −3. A line parallel to the y-axis is x = k (board 2025 MCQs).",
        },
        {
          title: "Wrong base for a triangle on the y-axis",
          body: "When the triangle stands on the y-axis, the base is the gap between the y-intercepts and the height is the x-coordinate of the meeting point (board 2026).",
        },
      ],
    },
  ],
};
