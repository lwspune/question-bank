import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_CG_PLANE_NOTE: SubtopicNote = {
  subtopicName: "The Cartesian Plane",
  title: "Abscissa, Ordinate and the Two Axes",
  oneLineDefinition:
    "The x-coordinate (abscissa) of a point is its distance from the y-axis, and the y-coordinate (ordinate) is its distance from the x-axis.",
  whyItMatters:
    "2 questions, both objective parts: a 2023 fill in the blank on the ordinate and a 2025 true or false on the abscissa. Each one checks which coordinate measures the distance from which axis.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtmcg-axes",
      name: "Abscissa, ordinate and points on the axes",
      intuition:
        "The x-coordinate tells you how far a point is sideways from the y-axis. The y-coordinate tells you how far it is up or down from the x-axis. Each name belongs to the OTHER axis, and that is the slip the board tests.",
      definition:
        "- The **x-coordinate**, also called the **abscissa**, is the distance of a point from the **y-axis**.\n" +
        "- The **y-coordinate**, also called the **ordinate**, is the distance of a point from the **x-axis**.\n" +
        "- A point on the x-axis has the form \\((x, 0)\\). A point on the y-axis has the form \\((0, y)\\). The origin is \\((0, 0)\\).\n" +
        "- Signs in the quadrants: I is \\((+, +)\\), II is \\((-, +)\\), III is \\((-, -)\\) and IV is \\((+, -)\\).\n" +
        "- A distance is never negative: \\((6, -7)\\) is 7 units from the x-axis.",
      table: {
        columns: ["Term", "What it tells you", "For the point (−5, 2)"],
        rows: [
          {
            cells: [
              "Abscissa (x-coordinate)",
              "Distance from the y-axis",
              "\\(-5\\), so the point is 5 units to the left of the y-axis",
            ],
            noteAmber: "Board 2025 asked this as a true or false.",
            pyqExampleId: "573b4a65-b97c-47df-983b-9b91b5cbfad7",
          },
          {
            cells: [
              "Ordinate (y-coordinate)",
              "Distance from the x-axis",
              "\\(2\\), so the point is 2 units above the x-axis",
            ],
            noteAmber: "Board 2023 asked this as a fill in the blank.",
            pyqExampleId: "dd3f9c44-f0df-45de-8a06-79c76810fdac",
          },
          {
            cells: ["Point on the x-axis", "Its ordinate is 0", "\\((-5, 0)\\) lies straight below it, on the x-axis"],
          },
          {
            cells: ["Point on the y-axis", "Its abscissa is 0", "\\((0, 2)\\) lies straight to its right, on the y-axis"],
          },
          {
            cells: ["Quadrant", "Read from the signs of both coordinates", "\\((-, +)\\), so the second quadrant"],
          },
        ],
      },
      pyqExampleId: "573b4a65-b97c-47df-983b-9b91b5cbfad7",
      practiceSet: [
        { prompt: "Write the abscissa and the ordinate of the point \\((7, -4)\\).", answer: "Abscissa \\(7\\), ordinate \\(-4\\)" },
        { prompt: "How far is the point \\((-8, 3)\\) from the x-axis?", answer: "3 units" },
        { prompt: "In which quadrant does the point \\((-2, -9)\\) lie?", answer: "The third quadrant" },
        { prompt: "Fill in the blank: every point on the y-axis has abscissa ________.", answer: "0" },
      ],
      traps: [
        {
          title: "Swapping the axes",
          body: "The distance from the x-axis is the ordinate (the y-coordinate), not the abscissa. \\((1, 9)\\) is 9 units from the x-axis and 1 unit from the y-axis.",
        },
        {
          title: "A negative distance",
          body: "\\((4, -6)\\) is 6 units from the x-axis, not \\(-6\\). The sign only tells you the side; the distance is the size of the coordinate.",
        },
        {
          title: "Wrong form for an axis point",
          body: "A point on the x-axis has y = 0, so it is \\((x, 0)\\). Writing \\((0, x)\\) puts it on the y-axis instead.",
        },
      ],
    },
  ],
};
