import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_CG_PLANE_NOTE: SubtopicNote = {
  subtopicName: "The Cartesian Plane",
  title: "Quadrants, Abscissa, Ordinate and the Axes",
  oneLineDefinition:
    "Every point is written (x, y): x is its distance from the y-axis (the abscissa), y is its distance from the x-axis (the ordinate), and the two signs name its quadrant.",
  whyItMatters:
    "7 questions, all one-mark MCQs: two in 2024 and five in 2025. Three ask which quadrant a point lies in. The rest ask for an ordinate, a distance from the y-axis, the form of a point on the y-axis, and where the lines x = −2 and y = 3 meet.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btmcg-quadrants",
      name: "Quadrants and the signs of x and y",
      intuition:
        "The two axes cut the plane into four parts called quadrants, numbered I to IV going anticlockwise from the top right. You never need a graph to place a point: the sign of x says left or right, and the sign of y says up or down.",
      definition:
        "- The x-axis and the y-axis meet at the **origin** \\((0, 0)\\) and cut the plane into four **quadrants**.\n" +
        "- Quadrant I is right and above, II is left and above, III is left and below, IV is right and below.\n" +
        "- Look only at the signs. A surd or a fraction does not change a sign: \\(3\\sqrt{2}\\) is positive and \\(-\\tfrac{5}{2}\\) is negative.\n" +
        "- A point with a zero coordinate lies on an axis, not in any quadrant.",
      table: {
        columns: ["Quadrant", "Sign of x, sign of y", "A point there"],
        rows: [
          { cells: ["I", "\\((+, +)\\)", "\\((6, 1)\\)"] },
          {
            cells: ["II", "\\((-, +)\\)", "\\((-7, 4)\\)"],
            noteAmber: "Board 2025 asked which of four points lies in the second quadrant.",
            pyqExampleId: "92a0729c-6682-485c-b87a-65fdbcf17e99",
          },
          { cells: ["III", "\\((-, -)\\)", "\\((-1, -9)\\)"] },
          {
            cells: ["IV", "\\((+, -)\\)", "\\((5, -\\sqrt{3})\\)"],
            noteAmber: "Board 2024 and 2025 each asked for the quadrant of a point like this.",
            pyqExampleId: "b8eccdd3-07ba-4eae-8c65-be9c7f7a8a6c",
          },
          { cells: ["On an axis", "One coordinate is 0", "\\((0, -6)\\) is on the y-axis"] },
        ],
      },
      pyqExampleId: "92a0729c-6682-485c-b87a-65fdbcf17e99",
      practiceSet: [
        { prompt: "In which quadrant does the point \\((-2\\sqrt{5}, 8)\\) lie?", answer: "The second quadrant" },
        {
          prompt: "Which of \\((4, 7)\\), \\((-4, 7)\\), \\((4, -7)\\) and \\((-4, -7)\\) lies in the third quadrant?",
          answer: "\\((-4, -7)\\)",
        },
        {
          prompt: "Does the point \\((0, 5)\\) lie in the first quadrant?",
          answer: "No. Its x-coordinate is 0, so it lies on the y-axis, not in a quadrant.",
        },
        { prompt: "A point has a negative abscissa and a negative ordinate. Name its quadrant.", answer: "The third quadrant" },
      ],
      traps: [
        {
          title: "Counting the quadrants clockwise",
          body: "The quadrants go anticlockwise: I top right, II top left, III bottom left, IV bottom right. So \\((-2, 6)\\) is in II, not IV.",
        },
        {
          title: "Letting a root hide the sign",
          body: "\\(4\\sqrt{2}\\) is a positive number, so \\((4\\sqrt{2}, -1)\\) is in the fourth quadrant, like any point with a positive x and a negative y.",
        },
        {
          title: "Putting an axis point in a quadrant",
          body: "\\((-3, 0)\\) lies on the x-axis. It is in no quadrant, so an option that names a quadrant for it is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btmcg-axes",
      name: "Abscissa, ordinate, axis points and the lines x = a and y = b",
      intuition:
        "The abscissa measures sideways from the y-axis, and the ordinate measures up or down from the x-axis. So each coordinate belongs to the OTHER axis, and that swap is the slip these MCQs test.",
      definition:
        "- The **abscissa** (the x-coordinate) tells how far a point is from the **y-axis**.\n" +
        "- The **ordinate** (the y-coordinate) tells how far a point is from the **x-axis**.\n" +
        "- Any point on the x-axis looks like \\((x, 0)\\), and any point on the y-axis looks like \\((0, y)\\). An option may write it as \\((0, x)\\) or \\((0, k)\\): what matters is the 0 in the first place.\n" +
        "- The line \\(x = a\\) is the vertical line through every point with abscissa \\(a\\). The line \\(y = b\\) is horizontal. The two meet at \\((a, b)\\).\n" +
        "- A distance is never negative: \\((-9, 2)\\) is 9 units from the y-axis.",
      table: {
        columns: ["Asked for", "Rule", "Example"],
        rows: [
          {
            cells: ["The ordinate", "The second number, with its sign", "\\((5, -11)\\) has ordinate \\(-11\\)"],
            noteAmber: "Board 2025 asked the ordinate of a point with both coordinates negative.",
            pyqExampleId: "ce804c1a-f75d-465f-b4e8-b6c2524be92f",
          },
          {
            cells: ["Distance from the y-axis", "The size of the x-coordinate", "\\((-13, 4)\\) is 13 units from the y-axis"],
            noteAmber: "Board 2025 asked this as an MCQ.",
            pyqExampleId: "d76652c6-f42f-408f-8a79-392f844e728c",
          },
          {
            cells: ["Distance from the x-axis", "The size of the y-coordinate", "\\((-13, 4)\\) is 4 units from the x-axis"],
          },
          {
            cells: ["Form of a point on the y-axis", "The x-coordinate is 0", "\\((0, -7)\\)"],
            noteAmber: "Board 2025 asked for this form.",
            pyqExampleId: "989e4fa9-91c6-497c-9089-4c2360b3e971",
          },
          {
            cells: ["Where \\(x = a\\) meets \\(y = b\\)", "Read the point off directly", "\\(x = 5\\) and \\(y = -1\\) meet at \\((5, -1)\\)"],
            noteAmber: "Board 2024 asked where two such lines meet.",
            pyqExampleId: "fb124067-80b9-43ee-94b1-6f1bb0e7153e",
          },
        ],
      },
      pyqExampleId: "d76652c6-f42f-408f-8a79-392f844e728c",
      practiceSet: [
        { prompt: "Write the abscissa of the point \\((-15, 2)\\).", answer: "\\(-15\\)" },
        { prompt: "How far is the point \\((7, -10)\\) from the y-axis?", answer: "7 units" },
        { prompt: "Where do the lines \\(x = 4\\) and \\(y = -6\\) meet?", answer: "At \\((4, -6)\\)" },
        { prompt: "Complete: the ordinate of any point on the x-axis is ________.", answer: "0" },
      ],
      traps: [
        {
          title: "Swapping the axes",
          body: "The distance from the y-axis is the x-coordinate. \\((3, 10)\\) is 3 units from the y-axis and 10 units from the x-axis.",
        },
        {
          title: "Keeping the minus sign on a distance",
          body: "\\((-5, 2)\\) is 5 units from the y-axis, not \\(-5\\). The minus sign only says which side of the axis; a distance is always the positive size.",
        },
        {
          title: "Mixing up the two axis forms",
          body: "\\((k, 0)\\) is on the x-axis and \\((0, k)\\) is on the y-axis. Look at where the 0 sits, not at which letter is used.",
        },
        {
          title: "Reading x = a as a horizontal line",
          body: "\\(x = 2\\) is the vertical line through \\((2, 0)\\), because every point on it has abscissa 2. The horizontal line is \\(y = 2\\).",
        },
      ],
    },
  ],
};
