import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PL_GRAPHICAL_NOTE: SubtopicNote = {
  subtopicName: "Graphical Method and Nature of Solutions",
  title: "Two Lines on a Graph: Meet Once, Never or Everywhere",
  oneLineDefinition:
    "Each equation of the pair is a straight line, and the point where the two lines cross is the solution; lines that never meet give none, and lines that lie on each other give infinitely many.",
  whyItMatters:
    "1 question. The 2026 paper gave a true or false item: parallel lines give infinitely many solutions. It is false, and the same idea sits behind the MCQs and the fill in the blank on the next page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmpl-graph-draw",
      name: "Drawing the two lines to find the solution",
      intuition:
        "A point lies on a line only if its x and y make the equation true. So the one point that lies on both lines makes both equations true at once: that point is the answer.",
      definition:
        "- For each equation, find **two points** and a **third point** to check. Putting \\(x = 0\\) and then \\(y = 0\\) gives two easy points.\n" +
        "- Plot the points on graph paper and join them into a straight line. Do the same for the second equation.\n" +
        "- Read the **point where the lines cross**. Its coordinates \\((x, y)\\) are the solution.\n" +
        "- Put the point into **both** equations to make sure it fits.",
      formula: {
        label: "Solution of the pair",
        latex: "(x, y) = \\text{the point lying on both lines}",
      },
      authoredExample: {
        prompt: "Solve graphically: \\(x + y = 5\\) and \\(2x - y = 4\\).",
        steps: [
          "For \\(x + y = 5\\): the points \\((0, 5)\\), \\((5, 0)\\) and \\((2, 3)\\).",
          "For \\(2x - y = 4\\): the points \\((0, -4)\\), \\((2, 0)\\) and \\((3, 2)\\).",
          "Plot both sets and join them. The lines cross at \\((3, 2)\\).",
          "Check: \\(3 + 2 = 5\\) and \\(6 - 2 = 4\\).",
        ],
        answer: "\\(x = 3, y = 2\\)",
      },
      selfCheckExample: {
        prompt: "Solve graphically: \\(x - y = -1\\) and \\(x + y = 7\\).",
        steps: [
          "For \\(x - y = -1\\): the points \\((0, 1)\\), \\((-1, 0)\\) and \\((2, 3)\\).",
          "For \\(x + y = 7\\): the points \\((0, 7)\\), \\((7, 0)\\) and \\((4, 3)\\).",
          "The lines cross at \\((3, 4)\\). Check: \\(3 - 4 = -1\\) and \\(3 + 4 = 7\\).",
        ],
        answer: "\\(x = 3, y = 4\\)",
      },
      practiceSet: [
        { prompt: "Where does the line \\(3x + 2y = 12\\) cross the x-axis?", answer: "At \\((4, 0)\\), found by putting \\(y = 0\\)" },
        { prompt: "Where does the line \\(3x + 2y = 12\\) cross the y-axis?", answer: "At \\((0, 6)\\), found by putting \\(x = 0\\)" },
        { prompt: "Solve graphically: \\(y = 2\\) and \\(x + y = 6\\).", answer: "The lines cross at \\((4, 2)\\)" },
      ],
      traps: [
        {
          title: "Only two points plotted",
          body: "Two points always make a line, even a wrong one. A third point that falls on the same line shows the table of values has no slip.",
        },
        {
          title: "Coordinates written the wrong way round",
          body: "A point is written (x, y): the value along the x-axis comes first. Writing (2, 3) when the lines cross at x = 3, y = 2 loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtmpl-three-lines",
      name: "Intersecting, parallel and coincident lines",
      intuition:
        "Two straight lines drawn on the same graph can do only three things: cross at one point, run side by side and never meet, or lie exactly on top of each other. Each picture fixes how many solutions the pair has.",
      definition:
        "- **Intersecting** lines meet at **one** point: exactly one solution. The pair is **consistent**.\n" +
        "- **Parallel** lines never meet: **no** solution. The pair is **inconsistent**.\n" +
        "- **Coincident** lines are the same line: **infinitely many** solutions, one for every point on it. The pair is **dependent**, and a dependent pair is always consistent.\n" +
        "- Two lines can never meet at exactly two points.",
      table: {
        columns: ["Lines", "Number of solutions", "Name of the pair"],
        rows: [
          { cells: ["Intersecting", "Exactly one", "Consistent"] },
          {
            cells: ["Parallel", "None", "Inconsistent"],
            noteAmber: "Board 2026 asked true or false: parallel lines give infinitely many solutions. Answer: false.",
          },
          { cells: ["Coincident", "Infinitely many", "Dependent (consistent)"] },
        ],
      },
      practiceSet: [
        { prompt: "The two lines of a pair cross at one point. Is the pair consistent?", answer: "Yes. It has exactly one solution." },
        { prompt: "True or false: a pair of linear equations with no solution is called consistent.", answer: "False. It is called inconsistent." },
        { prompt: "How many solutions does a pair of coincident lines have?", answer: "Infinitely many: every point of the line" },
      ],
      pyqExampleId: "64a40371-d2c1-4b2c-bdbd-ab1681452eef",
      traps: [
        {
          title: "Parallel mixed up with coincident",
          body: "Parallel lines never meet, so there is no solution. Only lines lying on each other (coincident) give infinitely many. In a true or false item, say which picture the words describe before you answer.",
        },
        {
          title: "A dependent pair called inconsistent",
          body: "Dependent means the two equations are the same line. Such a pair has solutions, so it is consistent. Only parallel lines make a pair inconsistent.",
        },
      ],
    },
  ],
};
