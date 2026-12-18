import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_LE_GRAPH_NOTE: SubtopicNote = {
  subtopicName: "Graph of Linear Equations",
  title: "Graphs of Linear Equations and the Graphical Method",
  oneLineDefinition:
    "The graph of a linear equation in two variables is a straight line; every point on it is a solution, and the point where the graphs of two equations intersect gives their common solution.",
  whyItMatters:
    "32 questions, seventeen of them from board papers between 2017 and 2026. The board asks you to complete a table of ordered pairs (2020, 2024, 2025 and 2026), to find y when x = 1 for 4x + 5y = 19 or x when y = 1 (2022, 2023, 2024 and 2026), to solve two equations graphically (2019, 2022 and 2025), and to find the area of the triangle a line makes with the axes (2023, 2024 and 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssale-table",
      name: "Ordered pairs and the table of values",
      intuition:
        "Pick a value for one variable, put it in the equation and work out the other. Each pair you get is one point on the line.",
      definition:
        "- The graph of a linear equation in two variables is a **straight line**. Every ordered pair that satisfies the equation is a point on that line.\n" +
        "- To fill a table, put the given value of \\(x\\) (or of \\(y\\)) in the equation and solve for the other variable.\n" +
        "- The quickest pairs come from \\(x = 0\\) and then \\(y = 0\\).\n" +
        "- Choose values that give whole numbers, so that the points are easy to plot.\n" +
        "- Two points are enough for a line, but write **at least four**: if one point is plotted wrongly, it will not lie on the line with the others.\n" +
        "- \\(y = 2\\) is \\(0x + y = 2\\): its graph is parallel to the X-axis. \\(x = 2\\) is \\(x + 0y = 2\\): its graph is parallel to the Y-axis.",
      formula: {
        label: "Points on the axes",
        latex: "ax + by = c: \\quad x = 0 \\Rightarrow y = \\frac{c}{b}, \\qquad y = 0 \\Rightarrow x = \\frac{c}{a}",
      },
      authoredExample: {
        prompt: "Write four ordered pairs for \\(3x - 2y = 6\\).",
        steps: [
          "\\(x = 0\\): \\(-2y = 6\\), so \\(y = -3\\). Point \\((0, -3)\\).",
          "\\(y = 0\\): \\(3x = 6\\), so \\(x = 2\\). Point \\((2, 0)\\).",
          "\\(x = 4\\): \\(12 - 2y = 6\\), so \\(y = 3\\). Point \\((4, 3)\\).",
          "\\(x = -2\\): \\(-6 - 2y = 6\\), so \\(y = -6\\). Point \\((-2, -6)\\).",
        ],
        answer: "\\((0, -3)\\), \\((2, 0)\\), \\((4, 3)\\), \\((-2, -6)\\)",
      },
      selfCheckExample: {
        prompt: "To draw the graph of \\(3x + 4y = 18\\), find \\(x\\) when \\(y = 3\\).",
        steps: [
          "\\(3x + 12 = 18\\), so \\(3x = 6\\).",
        ],
        answer: "\\(x = 2\\)",
      },
      practiceSet: [
        { prompt: "For \\(x - 2y = 3\\), find \\(y\\) when \\(x = 7\\).", answer: "\\(7 - 2y = 3\\), so \\(y = 2\\)" },
        { prompt: "For \\(2x + y = 5\\), find \\(y\\) when \\(x = -1\\), and \\(x\\) when \\(y = 1\\).", answer: "\\(y = 7\\); \\(x = 2\\)" },
        { prompt: "Write the points where the graph of \\(5x + 2y = 10\\) meets the two axes.", answer: "\\((0, 5)\\) and \\((2, 0)\\)" },
        { prompt: "The graph of \\(y = -3\\) is parallel to which axis?", answer: "The X-axis" },
      ],
      pyqExampleId: "bca1c1cb-a460-4c0e-9dcd-372a42b2f84f",
      traps: [
        {
          title: "A sign slip when moving a term",
          body: "In \\(x - y = 5\\) with \\(x = 0\\), \\(-y = 5\\) gives \\(y = -5\\), not \\(5\\). Write the step \\(-y = 5\\) before you divide.",
        },
        {
          title: "Values that give awkward fractions",
          body: "For an equation like \\(2x - 6y = 3\\) most values of \\(x\\) give fractions. When you choose the values yourself, pick ones that give whole numbers; when the table fixes them, write the fraction exactly.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-graphical",
      name: "Solving two equations graphically",
      intuition:
        "Each equation is a line. The one point that lies on both lines satisfies both equations, so its coordinates are the solution.",
      definition:
        "- Make a table of at least four ordered pairs for each equation.\n" +
        "- Draw the X-axis and Y-axis on graph paper, write the scale (for example 1 cm = 1 unit on both axes), plot the points and draw both lines on the **same** axes.\n" +
        "- Read the **point of intersection** \\((a, b)\\): the solution is \\(x = a\\), \\(y = b\\).\n" +
        "- Check the answer in both equations. The elimination method gives the same solution.\n" +
        "- If the two equations give one and the same line, every point on it is a common solution.",
      formula: {
        label: "Graphical solution",
        latex: "\\text{lines meet at } (a, b) \\;\\Rightarrow\\; x = a,\\; y = b",
      },
      authoredExample: {
        prompt: "Solve graphically: \\(x + y = 7\\); \\(x - y = 1\\).",
        steps: [
          "For \\(x + y = 7\\): \\((0, 7)\\), \\((7, 0)\\), \\((3, 4)\\), \\((5, 2)\\).",
          "For \\(x - y = 1\\): \\((1, 0)\\), \\((0, -1)\\), \\((4, 3)\\), \\((6, 5)\\).",
          "Plot both sets of points on the same axes (1 cm = 1 unit) and draw the two lines.",
          "They intersect at \\((4, 3)\\). Check: \\(4 + 3 = 7\\), \\(4 - 3 = 1\\).",
        ],
        answer: "\\(x = 4\\), \\(y = 3\\)",
      },
      selfCheckExample: {
        prompt: "Solve graphically: \\(x + 2y = 6\\); \\(x - y = 0\\).",
        steps: [
          "For \\(x + 2y = 6\\): \\((0, 3)\\), \\((6, 0)\\), \\((2, 2)\\), \\((4, 1)\\).",
          "For \\(x - y = 0\\): \\((0, 0)\\), \\((1, 1)\\), \\((2, 2)\\), \\((3, 3)\\).",
          "Both lines pass through \\((2, 2)\\).",
        ],
        answer: "\\(x = 2\\), \\(y = 2\\)",
      },
      practiceSet: [
        { prompt: "At which point do the graphs of \\(x + y = 2\\) and \\(2x - y = 7\\) intersect?", answer: "\\((3, -1)\\)" },
        { prompt: "Write four ordered pairs for \\(y = 2x - 1\\). Does \\((3, 5)\\) lie on its graph?", answer: "\\((0, -1)\\), \\((1, 1)\\), \\((2, 3)\\), \\((3, 5)\\); yes" },
        { prompt: "Solve graphically: \\(x = 3\\); \\(y = -2\\).", answer: "The lines (one parallel to the Y-axis, one to the X-axis) meet at \\((3, -2)\\)" },
      ],
      pyqExampleId: "fb5130ce-9caf-46aa-85d9-9f91fec4ac9a",
      traps: [
        {
          title: "No scale and no labels",
          body: "Write the scale on the graph and name each line by its equation. A graph without them loses marks even when the point of intersection is right.",
        },
        {
          title: "Reading the point backwards",
          body: "The x-coordinate comes first. A point 1 unit to the right and 4 units up is \\((1, 4)\\), not \\((4, 1)\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-axes-area",
      name: "A line and the axes: where it cuts them and the triangle it makes",
      intuition:
        "A line crosses the X-axis where \\(y = 0\\) and the Y-axis where \\(x = 0\\). With the origin, those two points make a right-angled triangle.",
      definition:
        "- Every point on the X-axis has \\(y = 0\\), so the equation of the X-axis is \\(y = 0\\); the equation of the Y-axis is \\(x = 0\\).\n" +
        "- Where \\(ax + by = c\\) meets the X-axis, put \\(y = 0\\); where it meets the Y-axis, put \\(x = 0\\).\n" +
        "- The line and the two axes make a right-angled triangle with the right angle at the origin. Its two short sides are the distances from the origin to those two points.\n" +
        "- Area \\(= \\dfrac{1}{2} \\times\\) base \\(\\times\\) height. If the two sides are equal, the triangle is a right-angled isosceles triangle.\n" +
        "- For two lines and the X-axis: the base runs between the points where the lines meet the X-axis, and the height is the y-coordinate of the point where the two lines meet.\n" +
        "- If a point lies on the graph of an equation, its coordinates satisfy the equation: use this to find an unknown coefficient.",
      formula: {
        label: "Triangle made with the axes",
        latex: "A = \\frac{1}{2} \\times OP \\times OQ",
        symbols: [
          { symbol: "\\(P\\)", meaning: "the point where the line meets the X-axis" },
          { symbol: "\\(Q\\)", meaning: "the point where the line meets the Y-axis" },
          { symbol: "\\(O\\)", meaning: "the origin" },
        ],
      },
      authoredExample: {
        prompt: "Draw the graph of \\(2x + 3y = 12\\) and find the area of the triangle it makes with the axes.",
        steps: [
          "\\(y = 0\\): \\(2x = 12\\), so \\(P(6, 0)\\).",
          "\\(x = 0\\): \\(3y = 12\\), so \\(Q(0, 4)\\).",
          "Two more points for the table: \\((3, 2)\\) and \\((-3, 6)\\). Plot all four and draw the line.",
          "\\(OP = 6\\), \\(OQ = 4\\). Area \\(= \\dfrac{1}{2} \\times 6 \\times 4 = 12\\).",
        ],
        answer: "12 square units",
      },
      selfCheckExample: {
        prompt: "What kind of triangle does the graph of \\(x + y = 6\\) make with the axes, and what is its area?",
        steps: [
          "It meets the axes at \\((6, 0)\\) and \\((0, 6)\\), so both sides are 6 units and the angle at the origin is a right angle.",
          "Area \\(= \\dfrac{1}{2} \\times 6 \\times 6 = 18\\).",
        ],
        answer: "Right-angled isosceles triangle, area 18 square units",
      },
      practiceSet: [
        { prompt: "Find the point where the graph of \\(3x - y = 6\\) meets the X-axis.", answer: "\\((2, 0)\\)" },
        { prompt: "If \\((3, 2)\\) lies on the graph of \\(2x + ky = 12\\), find \\(k\\).", answer: "\\(6 + 2k = 12\\), so \\(k = 3\\)" },
        { prompt: "Find the area of the triangle formed by the lines \\(y = x\\), \\(x + y = 8\\) and the X-axis.", answer: "Base 8 (from \\((0, 0)\\) to \\((8, 0)\\)), height 4 (the lines meet at \\((4, 4)\\)): area 16 square units" },
      ],
      pyqExampleId: "e33d94dd-7099-4bf0-ad8e-e29fe54760bd",
      traps: [
        {
          title: "A negative coordinate taken as a negative length",
          body: "\\(2x - y = 4\\) meets the Y-axis at \\((0, -4)\\). The side of the triangle is 4 units long; a length is never negative.",
        },
        {
          title: "The wrong height for two lines",
          body: "For two lines and the X-axis, the height is the y-coordinate of the point where the two lines meet, not where either line cuts the Y-axis (board 2025).",
        },
      ],
    },
  ],
};
