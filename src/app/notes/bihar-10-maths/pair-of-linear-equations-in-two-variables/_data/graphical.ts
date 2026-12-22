import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PL_GRAPHICAL_NOTE: SubtopicNote = {
  subtopicName: "Graphical Method and Nature of Solutions",
  title: "Solving a Pair by Drawing Two Lines",
  oneLineDefinition:
    "Each linear equation in x and y draws a straight line; the point common to both lines is the solution of the pair, and the way the lines sit tells how many solutions there are.",
  whyItMatters:
    "5 questions. Bihar set a written graph question every year (2024, 2025 and 2026): draw both lines from a table of points and read where they cross. Two 2025 MCQs asked how many solutions parallel lines give and which points lie on the line x = 2.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpl-draw-and-read",
      name: "Drawing both lines and reading the meeting point",
      intuition:
        "Every point on a line makes that line's equation true. The point where two lines cross is on both lines, so it makes both equations true at the same time. That is the solution.",
      definition:
        "- Write each equation as \\(y = \\) something in \\(x\\). Choose values of \\(x\\) that give whole-number values of \\(y\\).\n" +
        "- List **three points** per line in a small table. Two points fix the line; the third catches a slip.\n" +
        "- Plot both tables on the same axes, join each set with a ruler and write its equation beside the line.\n" +
        "- Read the point where the lines cross and write it as \\((x, y)\\).\n" +
        "- End with a check: put the point into both equations.",
      formula: {
        label: "The solution",
        latex: "(x, y) = \\text{point common to both lines}",
      },
      authoredExample: {
        prompt: "Solve graphically: \\(x - 2y + 4 = 0\\) and \\(2x + y - 7 = 0\\).",
        steps: [
          "First line, \\(x = 2y - 4\\): the points \\((-4, 0)\\), \\((0, 2)\\), \\((2, 3)\\).",
          "Second line, \\(y = 7 - 2x\\): the points \\((0, 7)\\), \\((1, 5)\\), \\((3, 1)\\).",
          "Plot both and join them. The lines cross at \\((2, 3)\\).",
          "Check: \\(2 - 6 + 4 = 0\\) and \\(4 + 3 - 7 = 0\\).",
        ],
        answer: "\\(x = 2\\), \\(y = 3\\)",
      },
      selfCheckExample: {
        prompt: "Solve graphically: \\(x + y = 4\\) and \\(3x - y = 0\\).",
        steps: [
          "\\(x + y = 4\\): the points \\((0, 4)\\), \\((2, 2)\\), \\((4, 0)\\).",
          "\\(y = 3x\\): the points \\((0, 0)\\), \\((1, 3)\\), \\((2, 6)\\).",
          "The lines cross at \\((1, 3)\\). Check: \\(1 + 3 = 4\\) and \\(3 - 3 = 0\\).",
        ],
        answer: "\\(x = 1\\), \\(y = 3\\)",
      },
      practiceSet: [
        { prompt: "Write three points on the line \\(x - 3y = 3\\).", answer: "For example \\((0, -1)\\), \\((3, 0)\\), \\((6, 1)\\)" },
        { prompt: "At which point do the graphs of \\(x + y = 6\\) and \\(x - y = 2\\) cross?", answer: "\\((4, 2)\\)" },
        { prompt: "Where does the line \\(4x + 3y = 24\\) cut the y-axis?", answer: "At \\((0, 8)\\), found by putting \\(x = 0\\)" },
      ],
      pyqExampleId: "55f6a26c-2c42-4460-9ad7-85da94d0b9b9",
      traps: [
        {
          title: "Points with awkward fractions",
          body: "For \\(y = \\dfrac{2x + 1}{3}\\), \\(x = 0\\) gives \\(y = \\dfrac{1}{3}\\), which is hard to plot. Pick \\(x = 1\\), \\(4\\), \\(7\\) instead, which give \\(y = 1\\), \\(3\\), \\(5\\).",
        },
        {
          title: "No check in the equations",
          body: "A point read off a hand-drawn graph can be a little out. Substituting it in both equations proves the reading, and that line earns its own mark.",
        },
        {
          title: "x and y swapped",
          body: "A point is written \\((x, y)\\), the across value first. If the lines cross at \\(x = 1\\), \\(y = 3\\), the answer is \\((1, 3)\\), not \\((3, 1)\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btmpl-three-pictures",
      name: "How the lines sit, and how many solutions",
      intuition:
        "Two straight lines on one graph can only cross once, never meet, or be the very same line. The picture alone tells you how many solutions the pair has.",
      definition:
        "- Lines that **cross** share one point: a **unique** solution. NCERT calls the pair **consistent**.\n" +
        "- **Parallel** lines share no point: **no** solution. The pair is **inconsistent**.\n" +
        "- **Coincident** lines lie on each other and share every point: **infinitely many** solutions. The pair is **dependent**, and a dependent pair is still consistent.\n" +
        "- Two different straight lines can never share exactly two points.",
      table: {
        columns: ["Picture on the graph", "Common solutions", "Name of the pair"],
        rows: [
          { cells: ["The lines cross at one point", "Exactly one", "Consistent"] },
          {
            cells: ["The lines are parallel", "None", "Inconsistent"],
            noteAmber: "Bihar 2025 MCQ: parallel graphs give no solution, and with 0 not offered the answer was none of these.",
            pyqExampleId: "08b57916-6b27-4204-a8d6-6635196be395",
          },
          { cells: ["The lines lie on each other (coincident)", "Infinitely many", "Dependent, and so consistent"] },
        ],
      },
      practiceSet: [
        { prompt: "A pair of linear equations has no solution. What do its two graphs look like?", answer: "Two parallel lines" },
        { prompt: "Can two different straight lines meet at exactly two points?", answer: "No. Two different lines meet at one point or not at all" },
        { prompt: "Two equations draw the very same line. How many common solutions do they have?", answer: "Infinitely many, one for each point of the line" },
      ],
      pyqExampleId: "08b57916-6b27-4204-a8d6-6635196be395",
      traps: [
        {
          title: "Looking for 0 among the options",
          body: "When the options are 1, 2, infinitely many and none of these, a pair of parallel lines takes none of these, because the true number, 0, is not listed.",
        },
        {
          title: "Calling a dependent pair inconsistent",
          body: "A dependent pair has infinitely many solutions, and having any solution at all makes a pair consistent. The word inconsistent belongs to parallel lines alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpl-axis-lines",
      name: "The lines x = a and y = b",
      intuition:
        "The equation \\(x = 2\\) says nothing about \\(y\\). So \\(y\\) can be anything, and the points \\((2, 0)\\), \\((2, 1)\\), \\((2, 5)\\) all belong. Together they make a straight up-and-down line.",
      definition:
        "- \\(x = a\\) is a **vertical** line through \\((a, 0)\\), parallel to the y-axis. Every point on it has x-coordinate \\(a\\).\n" +
        "- \\(y = b\\) is a **horizontal** line through \\((0, b)\\), parallel to the x-axis. Every point on it has y-coordinate \\(b\\).\n" +
        "- \\(x = 0\\) is the y-axis itself and \\(y = 0\\) is the x-axis itself.\n" +
        "- A vertical and a horizontal line always cross, at \\((a, b)\\).",
      formula: {
        label: "Lines parallel to the axes",
        latex: "x = a \\ (\\text{vertical}), \\qquad y = b \\ (\\text{horizontal})",
      },
      authoredExample: {
        prompt: "Which of the points \\((-3, 0)\\), \\((-3, 4)\\) and \\((4, -3)\\) lie on the line \\(x = -3\\)?",
        steps: [
          "A point lies on \\(x = -3\\) when its x-coordinate is \\(-3\\).",
          "\\((-3, 0)\\) and \\((-3, 4)\\) have x-coordinate \\(-3\\).",
          "\\((4, -3)\\) has x-coordinate 4; its \\(-3\\) is the y-coordinate.",
        ],
        answer: "\\((-3, 0)\\) and \\((-3, 4)\\)",
      },
      selfCheckExample: {
        prompt: "At which point do the lines \\(x = 4\\) and \\(y = -1\\) meet?",
        steps: [
          "On \\(x = 4\\), the x-coordinate is 4. On \\(y = -1\\), the y-coordinate is \\(-1\\).",
          "The common point has both.",
        ],
        answer: "\\((4, -1)\\)",
      },
      practiceSet: [
        { prompt: "Which line is \\(y = 0\\)?", answer: "The x-axis" },
        { prompt: "Where does the line \\(y = 5\\) cross the y-axis?", answer: "At \\((0, 5)\\)" },
        { prompt: "Is the line \\(x = 6\\) parallel to the x-axis or to the y-axis?", answer: "To the y-axis: it is vertical" },
      ],
      pyqExampleId: "afda7d0b-78bc-4631-abf0-72b0301a4638",
      traps: [
        {
          title: "x = a drawn flat",
          body: "\\(x = 6\\) is a vertical line, parallel to the y-axis. It is \\(y = 6\\) that runs across, parallel to the x-axis.",
        },
        {
          title: "Picking only one point",
          body: "On \\(x = a\\) any value of \\(y\\) is allowed. If every option has x-coordinate \\(a\\), every option lies on the line.",
        },
      ],
    },
  ],
};
