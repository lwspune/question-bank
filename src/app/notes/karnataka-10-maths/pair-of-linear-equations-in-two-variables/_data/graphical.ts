import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_PL_GRAPHICAL_NOTE: SubtopicNote = {
  subtopicName: "Graphical Method and Nature of Solutions",
  title: "Solving a Pair by Graph",
  oneLineDefinition:
    "Each linear equation in x and y is a straight line, so drawing both lines on one graph shows the solution as the point where they cross.",
  whyItMatters:
    "4 questions, a four-mark question in every paper from 2023 to 2026: find the solution of a pair by the graphical method. Each year both lines crossed at a point with whole-number coordinates, so a neat graph on a good scale gives the exact answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmpl-plot-line",
      name: "A table of points for each line",
      intuition:
        "Every solution (x, y) of one equation is a point on its line. Choose a few easy values of x, work out y, and you have points to plot. Two points fix a line; the third one catches a slip.",
      definition:
        "- Make the equation give y: from \\(3x + 2y = 12\\), \\(y = \\dfrac{12 - 3x}{2}\\).\n" +
        "- Pick values of x that give whole numbers for y, often \\(x = 0\\) and the value that makes \\(y = 0\\).\n" +
        "- Write the points in a table with an x row and a y row, three points for each line.\n" +
        "- Check every point in the original equation before you plot it.\n" +
        "- Use the same scale on both axes and label each line with its equation.",
      formula: {
        label: "Points where a line meets the axes",
        latex: "ax + by = c: \\quad x = 0 \\Rightarrow y = \\frac{c}{b}, \\quad y = 0 \\Rightarrow x = \\frac{c}{a}",
      },
      authoredExample: {
        prompt: "Make a table of three points for the line \\(3x + 2y = 12\\).",
        steps: [
          "\\(y = \\dfrac{12 - 3x}{2}\\).",
          "\\(x = 0\\): \\(y = 6\\). \\(x = 2\\): \\(y = 3\\). \\(x = 4\\): \\(y = 0\\).",
          "Check \\((2, 3)\\): \\(3(2) + 2(3) = 12\\). It is on the line.",
        ],
        answer: "\\((0, 6)\\), \\((2, 3)\\), \\((4, 0)\\)",
      },
      selfCheckExample: {
        prompt: "Find three points on the line \\(y = 2x - 1\\).",
        steps: [
          "\\(x = 0\\): \\(y = -1\\). \\(x = 1\\): \\(y = 1\\). \\(x = 2\\): \\(y = 3\\).",
        ],
        answer: "\\((0, -1)\\), \\((1, 1)\\), \\((2, 3)\\)",
      },
      practiceSet: [
        { prompt: "Where does the line \\(5x + 2y = 10\\) meet the two axes?", answer: "\\((2, 0)\\) on the x-axis and \\((0, 5)\\) on the y-axis" },
        { prompt: "Which of \\((1, -1)\\), \\((2, 2)\\) and \\((3, 4)\\) lie on \\(3x - y = 4\\)?", answer: "\\((1, -1)\\) and \\((2, 2)\\) do; \\((3, 4)\\) gives \\(9 - 4 = 5\\), so it does not" },
      ],
      pyqExampleId: "b88f21ec-81b4-4816-9fe1-696cb88a522f",
      traps: [
        {
          title: "Plotting a point that is not on the line",
          body: "One wrong y in the table bends the line and moves the crossing point. Put each point back into its equation before you draw.",
        },
        {
          title: "Plotting (x, y) the wrong way round",
          body: "In (0, 5) the 0 is along the x-axis and the 5 is up the y-axis. Swapping them draws a different line.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmpl-read-graph",
      name: "Reading and checking the solution",
      intuition:
        "The crossing point lies on both lines, so its coordinates satisfy both equations at once. That is exactly what a solution of the pair means. Reading it off the graph is the last step; putting it back into both equations proves you read it right.",
      definition:
        "- Draw both lines on the same axes, using the two tables.\n" +
        "- The point where they cross is the solution. Read its x and y from the grid.\n" +
        "- Check the point in BOTH equations and write the check.\n" +
        "- State the answer in words: \"the solution is \\(x = \\dots\\), \\(y = \\dots\\)\".\n" +
        "- If the lines never meet (parallel), the pair has no solution; if they lie on each other (coincident), it has infinitely many.",
      formula: {
        label: "The solution is the crossing point",
        latex: "(x, y) \\text{ on both lines} \\Rightarrow (x, y) \\text{ solves the pair}",
      },
      authoredExample: {
        prompt: "Solve graphically: \\(x + 3y = 7\\) and \\(2x - y = 7\\).",
        steps: [
          "For \\(x + 3y = 7\\): \\((1, 2)\\), \\((4, 1)\\), \\((7, 0)\\).",
          "For \\(2x - y = 7\\): \\((3, -1)\\), \\((4, 1)\\), \\((5, 3)\\).",
          "Plot both lines on the same axes. They cross at \\((4, 1)\\).",
          "Check: \\(4 + 3(1) = 7\\) and \\(2(4) - 1 = 7\\).",
        ],
        answer: "\\(x = 4\\), \\(y = 1\\)",
      },
      selfCheckExample: {
        prompt: "Solve graphically: \\(x - y = 2\\) and \\(x + 2y = 8\\).",
        steps: [
          "For \\(x - y = 2\\): \\((2, 0)\\), \\((4, 2)\\), \\((6, 4)\\).",
          "For \\(x + 2y = 8\\): \\((0, 4)\\), \\((4, 2)\\), \\((8, 0)\\).",
          "The lines cross at \\((4, 2)\\). Check: \\(4 - 2 = 2\\), \\(4 + 4 = 8\\).",
        ],
        answer: "\\(x = 4\\), \\(y = 2\\)",
      },
      practiceSet: [
        { prompt: "Solve graphically: \\(y = 3\\) and \\(x + y = 7\\).", answer: "\\(y = 3\\) is a line parallel to the x-axis; the lines cross at \\((4, 3)\\)" },
        { prompt: "The two lines of a pair both pass through \\((6, 0)\\). What is the solution of the pair?", answer: "\\(x = 6\\), \\(y = 0\\)" },
      ],
      pyqExampleId: "bbb4cc20-1203-4624-a7d3-7fbce3918cad",
      traps: [
        {
          title: "A table point taken as the answer",
          body: "A point that happens to appear in both tables is the crossing point, but a point in only one table is not. If the tables share no point, draw carefully and read the crossing from the grid.",
        },
        {
          title: "No check and no statement",
          body: "Four marks need the tables, the graph, the reading and a check in both equations. Finish with a sentence that gives x and y.",
        },
      ],
    },
  ],
};
